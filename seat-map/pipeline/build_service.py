"""요일·방향·실제 도달 구간별로 보통열차의 통상 대기 시간을 집계한다.

노선의 종점 이름으로만 거르면 중간 기점, 회차, 지선을 놓친다. 시간표의 연속된
정차역을 그래프와 맞춰 타는 역에서 내리는 역까지 운행하는 열차만 합산한다.
결과는 원본 열차 시각표나 실시간 예보가 아니다.
"""
from collections import defaultdict
from pathlib import Path
from statistics import median
import re
import common as C
from rail_services import canon, ordinary_trips


def arrival_names(folder, graph):
    """OA-12764가 요구하는 호선별 정확한 검색어. 환승역 노드의 표시명과 다를 수 있다."""
    path = sorted((folder / 'arrivalstations').glob('*.xlsx'))[-1]
    rows = C.read_xlsx_rows(str(path))
    if rows[0][:3] != ['SUBWAY_ID', 'STATN_ID', 'STATN_NM']:
        raise ValueError('실시간 도착 역명 표의 열 구성이 달라졌습니다.')
    # 실시간 API에는 일부 개칭 전 역명과 부역명이 남아 있다.
    aliases = {'서울역': '서울', '평택지제': '지제', '능길': '신길온천', '응암': '응암순환',
               '자양': '뚝섬유원지', '이수': '총신대입구', '세종대왕릉': '세종왕릉'}
    lines = {'경원선': '1호선', '1호선(인천 방면)': '1호선', '인천국제공항선': '공항철도',
             '경의중앙선(청량리~지평)': '경의중앙선'}
    def short(name):
        return re.sub(r'\(.*?\)|\s|[.·]', '', name)
    table = {}
    for sid, _, stop, line, *_ in rows[1:]:
        table[line, short(stop)] = sid, stop
    result = {}
    for r in graph:
        if r['kind'] != 'subway':
            continue
        line = str(r.get('line') or '')
        target = line + '호선' if line.isdigit() else lines.get(line, line)
        for name in r['stops'][0]:
            key = short(name)
            match = table.get((target, key)) or table.get((target, aliases.get(key)))
            if match:
                sid, query = match
                result.setdefault(line, {'id': sid, 'names': {}})['names'][name] = query
    if result['7']['names'].get('태릉입구') != '태릉입구' or len(result['7']['names']) < 53:
        raise ValueError('7호선 실시간 역명 대조 실패')
    return result, path.name


def window(times):
    """영업일 04~25시, 각 시간대의 대표 배차 간격 절반(분)."""
    times = sorted(set(times))
    gaps = defaultdict(list)
    for a, b in zip(times, times[1:]):
        if 50 <= b - a <= 3 * 3600:
            gaps[(a + b) // 7200].append(b - a)
    waits = []
    for hour in range(4, 26):
        values = gaps.get(hour, [])
        if len(values) < 2:
            values = values + gaps.get(hour - 1, []) + gaps.get(hour + 1, [])
        waits.append(max(1, int(median(values) / 120 + 0.5)) if values else 0)
    return [times[0] // 60, times[-1] // 60, waits]


def summarize(reaches):
    # [도달하는 마지막 역 위치, 첫차, 막차, 시간대별 통상 대기]. 같은 역을 지나는
    # 단거리 열차는 실제로 도달할 수 있는 목적지까지만 더한다.
    result, times = [], []
    for end in sorted(reaches, reverse=True):
        times.extend(reaches[end])
        result.append([end, *window(times)])
    return result[::-1]


def main():
    graph = C.load_json(str(Path(C.DATA) / 'graph' / 'routes.json'))['routes']
    folder = Path(C.RAW) / 'open'
    trips = ordinary_trips(folder)
    lines, edge = {}, defaultdict(list)
    for r in graph:
        if not r.get('runSeconds'):
            continue
        rid = r['id']
        line = {'SX-경원선': '1', 'SX-경인선': '1', 'SX-9호선': '9'}.get(rid, r['line'])
        lines[rid] = []
        for di, seq in enumerate(r['stops']):
            n = r.get('loop', len(seq) - 1)
            lines[rid].append([[defaultdict(list) for _ in range(n)] for _ in range(3)])
            names = list(map(canon, seq))
            for p in range(n):
                edge[line, names[p], names[p+1]].append((rid, di, p, names, r.get('loop') or r.get('loopEnd')))
    for (line, day, *_), trip in trips.items():
        trip.sort()
        d = ('DAY', 'SAT', 'END').index(day)
        for i, (at, name, _) in enumerate(trip[:-1]):
            for rid, di, p, names, loop in edge.get((line, name, trip[i+1][1]), ()):
                # 순환 노선은 운행 번호가 도중에 바뀔 수 있어 첫 구간의 배차만 추정한다.
                if loop:
                    end = len(names) - 1
                else:
                    end = p + 1
                    while end + 1 < len(names) and i + end + 1 - p < len(trip):
                        if names[end+1] != trip[i + end + 1 - p][1]:
                            break
                        end += 1
                lines[rid][di][d][p][end].append(at)
    for rid, dirs in lines.items():
        for di, days in enumerate(dirs):
            for d, stops in enumerate(days):
                for p, reaches in enumerate(stops):
                    stops[p] = summarize(reaches)
                if not any(stops):
                    raise ValueError(f'{rid} 방향 {di} 요일 {d} 운행 정보 없음')
    path = Path(C.DATA) / 'subway' / 'service.json'
    arrivals, source = arrival_names(folder, graph)
    C.save_json(str(path), {'source': sorted((folder / 'timetable').glob('*.csv'))[-1].name,
                            'lines': lines, 'arrivalSource': source, 'arrivals': arrivals})
    print(f'보통열차 {len(lines)}개 운행 계통, {path.stat().st_size // 1024} KiB')


if __name__ == '__main__':
    main()
