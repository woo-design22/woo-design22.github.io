"""공개 시간표(OA-22522)의 보통열차 정차 순서와 구간별 소요시간을 길찾기 그래프에 반영한다.

역사 파일에는 운영 기관별 구간 및 지선이 따로 들어 있다. 역 번호나 가까운 거리만으로
직통 운행 여부를 판단할 수 없다. 시간표는 통상적인 소요시간을 구하는 용도이며
해당 열차가 오늘 그 시각에 출발한다고 안내하지 않는다.
"""
from collections import defaultdict
from pathlib import Path
from statistics import median
import re
from build_datasets import read_csv_big


def seconds(s):
    if not s:
        return None
    h, m, sec = map(int, s.split(':'))
    return ((h + 24 if h < 4 else h) * 60 + m) * 60 + sec


def canon(name):
    return {'신길온천': '능길', '서울': '서울역'}.get(name, re.sub(r'\(.*?\)', '', name))


def ordinary_trips(folder):
    files = sorted((Path(folder) / 'timetable').glob('*.csv'))
    if not files:
        raise ValueError('python pipeline/fetch_open_files.py --only timetable 로 시간표를 받아 주세요.')
    it = read_csv_big(str(files[-1]))
    if next(it)[1:10] != ['LINE', 'SI_ID', 'STATION_NM', 'WEEKTAG', 'INOUTTAG', 'GUBHANG',
                           'TRAIN_NO', 'STT', 'EDT']:
        raise ValueError('열차 시각표의 열 구성이 달라졌습니다.')
    trips = defaultdict(list)
    for row in it:
        _, line, _, name, day, side, express, no, arr, dep, src, dst = row[:12]
        if day not in ('DAY', 'SAT', 'END') or express != '0' or not (arr or dep):
            continue
        trips[line, day, side, no, src, dst].append((seconds(dep or arr), canon(name), seconds(arr)))
    return trips


def timetable(folder):
    trips = ordinary_trips(folder)
    hops, dwell, longest = defaultdict(list), defaultdict(list), {}
    for (line, day, side, no, src, dst), trip in trips.items():
        trip.sort()
        key = (line, src, dst)
        if len(trip) > len(longest.get(key, [])):
            longest[key] = [st for _, st, _ in trip]
        for (leave, a, _), (depart, b, arrive) in zip(trip, trip[1:]):
            if arrive and 20 <= arrive - leave <= 900 and a != b:
                hops[line, a, b].append(arrive - leave)
                if 0 < depart - arrive <= 120:
                    dwell[line, b].append(depart - arrive)
    return longest, {k: round(median(v)) for k, v in hops.items() if len(v) >= 3}, {
        k: round(median(v)) for k, v in dwell.items()}


def add_through_trains(routes):
    """운영 구간이 다른 1호선 직통 계통. 기존 구간 내부만 이동하면 원래 노선을 쓴다."""
    rail = {r['id']: r for r in routes if r['kind'] == 'subway'}
    north, main, west = rail['SX-경원선'], rail['S1'], rail['SX-경인선']

    def part(r, direction, first=None, last=None):
        names = r['stops'][direction]
        start = names.index(first) if first else 0
        end = names.index(last) if last else len(names) - 1
        return r, direction, start, end

    def combine(rid, parts, crossings):
        if rid in rail:
            return
        combined = dict(main, id=rid, noCong=[], throughOnly=[], stops=[], dirs=[],
                        gridLines=[], runSeconds=[], dwellSeconds=[])
        first, direction, *_ = parts[0]
        combined['dirLabels'] = [first['dirLabels'][direction], first['dirLabels'][1-direction]]
        for seq in [parts, [(r, 1-d, len(r['stops'][d])-1-b, len(r['stops'][d])-1-a)
                            for r, d, a, b in reversed(parts)]]:
            names, nodes, run, dwell, lines = [], [], [], [], []
            for route, di, i, j in seq:
                if names and (names[-1] != route['stops'][di][i] or nodes[-1] != route['dirs'][di][i]):
                    raise ValueError(f'{rid} 역 연결 확인 필요 {names[-1]}')
                start = i + int(bool(names))
                names.extend(route['stops'][di][start:j+1])
                nodes.extend(route['dirs'][di][start:j+1])
                run.extend(route['runSeconds'][di][i:j])
                dwell.extend(route['dwellSeconds'][di][start:j+1])
                lines.extend([route['line']] * (j-i))
            for attr, value in [('stops', names), ('dirs', nodes), ('runSeconds', run),
                                ('dwellSeconds', dwell), ('gridLines', lines)]:
                combined[attr].append(value)
            combined['throughOnly'].append([sorted(names.index(s) for s in pair) for pair in crossings])
        combined['minutes'] = round((sum(combined['runSeconds'][0]) + sum(combined['dwellSeconds'][0][1:-1]))
                                    / len(combined['runSeconds'][0]) / 60, 2)
        mixed = set(main['noCong']) | set(north['stops'][0]) | set(west['stops'][0])
        combined['noCong'] = sorted((mixed & set(combined['stops'][0])) - {'청량리'})
        routes.append(combined)

    combine('S1-인천직통', [part(north, 1), part(main, 1, last='구로'), part(west, 0)],
            [('청량리', '청량리'), ('구로', '구로')])
    combine('S1-광운대직통', [part(main, 0), part(north, 0, last='광운대')], [('구로', '청량리')])
    spur = rail['S1-서동탄']
    spur['gridLines'] = [['경원선' if a in north['stops'][0] and b in north['stops'][0] else '1'
                          for a, b in zip(names, names[1:])] for names in spur['stops']]


def build_services(routes, nodes, folder):
    trips, hops, dwell = timetable(folder)
    rail = {r['id']: r for r in routes if r['kind'] == 'subway'}
    by_line = {}
    for rid, r in rail.items():
        by_line[rid] = {canon(name): (name, node) for name, node in zip(r['stops'][0], r['dirs'][0])}

    def remove(rid):
        routes.remove(rail.pop(rid))

    def set_order(rid, names, others=(), reverse=None):
        pool = {}
        for key in (rid, *others):
            for nm, item in by_line[key].items():
                pool.setdefault(nm, item)
        r = rail[rid]
        seqs = [names, reverse if reverse else names[::-1]]
        r['stops'] = [[pool[canon(x)][0] for x in seq] for seq in seqs]
        r['dirs'] = [[pool[canon(x)][1] for x in seq] for seq in seqs]
        if r.get('noCong'):
            r['noCong'] = sorted(set(r['noCong']) & set(r['stops'][0]))

    def stops(rid):
        return list(by_line[rid])

    # 직결 구간. 운영사 경계를 넘을 때 대기·도보를 더하거나 좌석을 잃지 않는다.
    for line, origin, dest in [('7', '장암', '석남'), ('8', '별내', '모란')]:
        rid, ext = 'S' + line, 'SX-' + line + '호선연장'
        set_order(rid, trips[line, origin, dest], [ext])
        rail[rid]['noCong'] = stops(ext)
        rail[rid]['cars'] = 8 if line == '7' else 6
        remove(ext)

    hanam = next(k for k in rail if k.startswith('S5-b') and '하남검단산' in stops(k))
    macheon = next(k for k in rail if k.startswith('S5-b') and '마천' in stops(k))
    set_order('S5', trips['5', '방화', '하남검단산'], [hanam])
    remove(hanam)
    set_order(macheon, trips['5', '방화', '마천'], ['S5'])
    rail[macheon].update(name='5호선(마천 방면)', branchFrom='강동')
    # 순환선은 경계(충정로~시청)를 한 번 넘어도 된다. 탑승은 첫 바퀴에서만 가능하다.
    ring = stops('S2')
    set_order('S2', ring + ring[:-1], reverse=ring[::-1] + ring[::-1][:-1])
    rail['S2']['loop'] = len(ring)
    # 응암 순환 구간은 응암→역촌→…→구산→응암 한 방향뿐이다.
    direct = trips['6', '응암', '신내']
    loop_end = direct.index('응암', 1)
    inbound = direct[loop_end:][::-1] + direct[1:loop_end]
    set_order('S6', direct, reverse=inbound)
    rail['S6']['loopEnd'] = loop_end
    rail['S6']['dirLabels'] = ['하선', '상선']

    # 1호선 광명·서동탄은 중간역이 아니다. 구로 이북과 경인선의 순서도 시간표를 따른다.
    if 'SX-경원선' in rail:
        main = trips['1', '신창', '광운대']
        set_order('S1', main[:main.index('청량리') + 1])
        main_incheon = trips['1', '연천', '인천']
        set_order('SX-경인선', main_incheon[main_incheon.index('구로'):], ['S1'])
        set_order('SX-경원선', main_incheon[:main_incheon.index('청량리') + 1][::-1], ['S1'])
        rail['SX-경원선']['dirLabels'] = ['상선', '하선']
        # 승하차 모형에서도 본선과 지선을 분리한다.
        for dest, start in [('광명', '영등포'), ('서동탄', '광운대')]:
            rid = 'S1-' + dest
            rail[rid] = dict(rail['S1'], id=rid, name='1호선(' + dest + ' 방면)')
            by_line[rid] = by_line['S1']
            seq = trips['1', start, dest][::-1]
            set_order(rid, seq, ['SX-경원선'])
            rail[rid]['branchFrom'] = seq[1]
            rail[rid]['noCong'] = [dest] + [s for s in seq if s in rail['S1']['noCong']]
            routes.append(rail[rid])

    if 'SX-분당선' in rail:
        names = stops('SX-분당선')
        # KRIC의 분당선과 수인선에 중복 기재된 역과 왕복 꼬리를 제거한다.
        seq = names[:names.index('고색') + 1] + (
            '수원 매교 수원시청 매탄권선 망포 영통 청명 상갈 기흥 신갈 구성 보정 죽전 오리 미금 정자 수내 '
            '서현 이매 야탑 모란 태평 가천대 복정 수서 대모산입구 개포동 구룡 도곡 한티 선릉 선정릉 강남구청 '
            '압구정로데오 서울숲 왕십리').split()
        set_order('SX-분당선', seq)
        rail['SX-분당선']['noCong'] = seq
    if 'SX-서해선' in rail:
        seq = stops('SX-서해선')
        set_order('SX-서해선', seq[:seq.index('대곡')][::-1] + seq[seq.index('대곡'):])
    if 'SX-경의중앙선-b1' in rail:
        seq = stops('SX-경의중앙선')
        east = [s for s in stops('SX-경의중앙선-b1') if s != '광운대']
        west = seq[seq.index('효창공원앞'):seq.index('문산') + 1][::-1]
        conn = '용산 이촌 서빙고 한남 옥수 응봉 왕십리 청량리'.split()
        set_order('SX-경의중앙선', west + conn, ['SX-경원선'])
        set_order('SX-경의중앙선-b1', east)
        set_order('SX-경춘선', ['청량리', '회기'] + stops('SX-경춘선')[1:], ['SX-경의중앙선-b1'])
        for rid, names in [('SX-경의서울', ['서울역', '신촌', '가좌']),
                           ('SX-경의임진강', ['문산', '운천', '임진강'])]:
            rail[rid] = dict(rail['SX-경의중앙선'], id=rid, name='경의중앙선(' + names[-1] + ' 방면)',
                             noCong=names)
            by_line[rid] = by_line['SX-경의중앙선']
            set_order(rid, names)
            routes.append(rail[rid])
    if 'SX-대경선-b1' in rail:
        set_order('SX-대경선', stops('SX-대경선') + stops('SX-대경선-b1'), ['SX-대경선-b1'])
        remove('SX-대경선-b1')

    # 정차시간은 중간역에서만 더한다. 역간 기본값은 표본이 없는 구간에서만 쓰인다.
    for rid, r in rail.items():
        line = {'SX-경원선': '1', 'SX-경인선': '1', 'SX-9호선': '9'}.get(rid, r['line'])
        if line not in list('123456789'):
            continue
        r['runSeconds'], r['dwellSeconds'] = [], []
        for seq in r['stops']:
            names = list(map(canon, seq))
            run = [hops.get((line, a, b), hops.get((line, b, a), 0)) for a, b in zip(names, names[1:])]
            if any(v <= 0 for v in run):
                raise ValueError('%s 시각표에 없는 구간 %s' % (
                    rid, [(a, b) for a, b, t in zip(names, names[1:], run) if not t]))
            r['runSeconds'].append(run)
            r['dwellSeconds'].append([dwell.get((line, s), 30) for s in names])
        r['minutes'] = round((sum(r['runSeconds'][0]) + sum(r['dwellSeconds'][0][1:-1]))
                             / len(r['runSeconds'][0]) / 60, 2)
    if 'SX-경원선' in rail:
        add_through_trains(routes)
