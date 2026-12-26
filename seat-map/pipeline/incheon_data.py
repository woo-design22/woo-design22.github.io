"""인천교통공사 1·2호선과 수도권 7호선 서쪽 11개 역의 공식 방향별 혼잡도."""
from collections import defaultdict
from pathlib import Path
from statistics import mean
import common as C
from build_datasets import canon_station, read_csv_big


def official_grid(selected):
    path = Path(C.RAW) / 'city' / 'incheon_crowding.csv'
    if not path.is_file():
        raise ValueError('인천교통공사 자료가 없습니다. fetch_city.py --only incheon 을 먼저 실행하세요.')
    it = read_csv_big(str(path))
    header = next(it)
    if len(header) != 45 or header[6] != '5시30분' or header[-1] != '00시30분':
        raise ValueError('인천 혼잡도 시간대 구성이 바뀌었습니다.')
    lines = {'인천1호선': '인천지하철 1호선', '인천2호선': '인천지하철 2호선', '인천7호선': '7'}
    days = {'평일': 'weekday', '토요일': 'saturday', '일요일': 'sunday'}
    monthly = defaultdict(dict)
    for row in it:
        if not row or lines.get(row[2]) not in selected:
            continue
        ym, day, line, _, name, side = row[:6]
        if len(row) != 45 or side not in ('상선', '하선'):
            raise ValueError(f'인천 혼잡도 행 형식 오류 {ym} {line} {name}')
        name = canon_station(name)
        if line == '인천2호선' and name == '서구청':
            name = '서해구청'
        key = '|'.join([lines[line], name, days[day], side])
        monthly[ym][key] = [float(v or 0) for v in row[6:]]
    months = sorted(monthly)[-3:]
    if len(months) != 3:
        raise ValueError('인천 혼잡도 3개월 자료가 필요합니다.')
    rows = defaultdict(list)
    for ym in months:
        for key, row in monthly[ym].items():
            if any(row):
                rows[key].append(row)
    # 끝 역의 운행하지 않는 방향은 제외한다. 늦은 시간에 운행이 있었던 달만 평균을 낸다.
    grid = {k: [round(mean(x for x in values if x > 0), 1) if any(values) else 0
                for values in zip(*arr)] for k, arr in sorted(rows.items())}
    for line in selected:
        expected = {'7': 11, '인천지하철 1호선': 33, '인천지하철 2호선': 27}[line]
        for day in days.values():
            names = {k.split('|')[1] for k in grid if k.startswith(line + '|') and '|' + day + '|' in k}
            if len(names) < expected:
                raise ValueError(f'{line} {day} 인천 혼잡도 자료 부족')
    return grid, {'source': '인천교통공사_도시철도 혼잡도 정보', 'months': months,
                  'dataId': '15166174', 'rows': len(grid)}
