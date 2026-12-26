"""서울 버스 여유 등급과 경기 광역버스 잔여석을 집계한다. 차량 식별자는 저장하지 않는다.

python pipeline/build_observed.py --raw <자료 폴더> --through YYYY-MM-DD [--check-from YYYY-MM-DD]
--check-from 이후는 검증에만 쓴다. 서울의 ‘여유’는 개별 이용자의 착석 여부와 다르다.
"""
import argparse
import gzip
import json
import statistics
from collections import Counter, defaultdict
from datetime import date
from pathlib import Path

import common as C
HOLIDAYS = C.load_holidays()


def bucket(day):
    return C.day_type(day, HOLIDAYS)


def summarize(rows, check_from=None):
    """노선·날짜별 비중을 제한해 수집 빈도가 높은 노선 하나가 종류 전체를 좌우하지 않게 한다."""
    cells = defaultdict(lambda: defaultdict(lambda: [0, 0]))
    dates = defaultdict(set)
    for (day, hour, kind, route), (free, total) in rows.items():
        if check_from and day >= check_from:
            continue
        for key in (f'{kind}|{hour}', f'{kind}|{bucket(day)}|{hour}', f'{route}|{bucket(day)}|{hour}'):
            a = cells[key][route]
            w = min(40, total)
            a[0] += w * free / total
            a[1] += w
            dates[key].add(day)
    result = {}
    for key, groups in cells.items():
        if len(dates[key]) < 4 or sum(n for _, n in groups.values()) < 60:
            continue
        rates = [(f / n, min(n, 200)) for f, n in groups.values()]
        avg = sum(p * n for p, n in rates) / sum(n for p, n in rates)
        result[key] = round(avg, 3)
    return result


def check(rows, start, old):
    trained = summarize(rows, start)
    scores = Counter()
    for (day, hour, kind, route), (free, total) in rows.items():
        k = f'{kind}|{hour}'
        if day < start or k not in old or k not in trained:
            continue
        cls = trained.get(f'{kind}|{bucket(day)}|{hour}', trained[k])
        specific = trained.get(f'{route}|{bucket(day)}|{hour}', cls)
        for label, p in zip(('previous', 'pooled', 'byDay', 'byRoute'), (old[k], trained[k], cls, specific)):
            scores[label] += free * (1 - p) ** 2 + (total - free) * p ** 2
        scores['n'] += total
    n = scores.pop('n')
    if not n:
        raise ValueError('검증 자료가 없습니다.')
    print('서울 여유 등급 검증', start, n, {k: round(v / n, 5) for k, v in scores.items()})


def seoul(raw, through):
    data = defaultdict(lambda: [0, 0])
    seen = set()
    discarded = Counter()
    for path in sorted((raw / 'variance').glob('*.jsonl')):
        if path.stem > through.strftime('%Y%m%d'):
            continue
        for line in path.read_text(encoding='utf-8').splitlines():
            r = json.loads(line)
            day = date.fromisoformat(r['t'][:10])
            hour, minute = map(int, r['t'][11:16].split(':'))
            if day > through:
                continue
            key = (day, hour, r['kind'], r['route'])
            # 이전 수집기 중복 실행 기간에 같은 노선을 5분 안에 여러 번 찍은 경우 한 판만 사용.
            slot = (key, minute // 5)
            if slot in seen:
                discarded['sameSlot'] += 1
                continue
            seen.add(slot)
            for _, congestion, full, _ in r['veh']:
                if congestion not in (3, 4, 5, 6):
                    discarded['nonGrade'] += 1   # 0=미제공, 7 이상은 등급이 아니다.
                    continue
                a = data[key]
                a[0] += int(congestion == 3 and not full)
                a[1] += 1
    return data, discarded


def gg(raw, through):
    # 같은 시간에 같은 차량을 여러 번 보아도 첫 유효 관측 한 건으로 센다.
    # 방향은 일부 관측에서 추정값이고 정류장 순번에는 무정차 지점이 섞인다.
    # 정류장별 잔여석으로 오인하지 않도록 방향별 참고 통계만 제시한다.
    cells, days, seen = defaultdict(list), defaultdict(set), set()
    for folder in sorted((raw / 'ggseats').glob('20??????')):
        if folder.name > through.strftime('%Y%m%d'):
            continue
        seen.clear()
        for path in sorted(folder.glob('*.gz')):
            with gzip.open(path, 'rt', encoding='utf-8') as f:
                data = json.load(f)
            stamp = data['t']
            day = date(int(stamp[:4]), int(stamp[4:6]), int(stamp[6:8]))
            if day > through:
                continue
            hour = int(stamp[9:11])
            for rid, rows in data['r'].items():
                for vehicle, _, direction, seats, *_ in rows:
                    if direction not in (0, 1) or not 0 <= seats <= 100 or not vehicle:
                        continue
                    key = f'{rid}|{direction}|{bucket(day)}|{hour}'
                    if (key, vehicle) in seen:
                        continue
                    seen.add((key, vehicle))
                    cells[key].append(seats)
                    days[key].add(day)
    return {key: [len(lst), len(days[key]), lst.count(0), round(statistics.median(lst), 1)]
            for key, lst in cells.items() if len(lst) >= 30 and len(days[key]) >= 5}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--raw', type=Path, default=Path(C.RAW))
    ap.add_argument('--through', type=date.fromisoformat, required=True)
    ap.add_argument('--check-from', type=date.fromisoformat)
    ap.add_argument('--baseline', type=Path, help='시간 분리 검증용 이전 load-calib.json')
    args = ap.parse_args()
    rows, discarded = seoul(args.raw, args.through)
    dates = sorted({k[0] for k in rows})
    if len(dates) < 14:
        raise ValueError('기존 보정값을 바꿀 만큼 관측일이 충분하지 않습니다.')
    out = Path(C.DATA) / 'bus'
    if args.check_from:
        previous = args.baseline or (out / 'load-calib.json')
        check(rows, args.check_from, json.loads(previous.read_text(encoding='utf-8-sig'))['base'])
        return
    table = summarize(rows)
    prior = {k: v for k, v in table.items() if k.count('|') == 1}
    by_day = {k: v for k, v in table.items() if k.count('|') == 2}
    history = gg(args.raw, args.through)
    if not history or not prior:
        raise ValueError('집계가 비었습니다. 원천 자료를 확인해 주세요.')
    print('서울', len(dates), dates[0], dates[-1], sum(n for _, n in rows.values()), discarded)
    print('기본', len(prior), '요일·노선', len(by_day), '경기', len(history),
          '노선', len({k.split('|')[0] for k in history}))
    C.save_json(str(out / 'load-calib.json'), {
        'note': '서울 대상 노선의 여유 등급 관측 비율. 같은 종류·요일·시간 보정에만 사용.',
        'from': str(dates[0]), 'through': str(dates[-1]), 'days': len(dates),
        'observations': sum(n for _, n in rows.values()), 'base': prior, 'byDay': by_day})
    C.save_json(str(out / 'gg-history.json'), {
        'note': '경기 광역버스 노선·방향·요일·시간별 관측 수, 관측일 수, 만석 수, 잔여석 중앙값.',
        'through': str(args.through), 'cells': history})


if __name__ == '__main__':
    main()
