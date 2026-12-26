"""서울 1~8호선 반기 승객 유형별 자료. 유형을 모두 합해야 전체 승하차가 된다."""
from pathlib import Path
import common as C
from fetch_city import download


if __name__ == '__main__':
    path = Path(C.RAW) / 'open' / 'subwayride'
    path.mkdir(exist_ok=True, parents=True)
    download({'pk': '15099330', 'uddi': 'uddi:5845041d-3a37-4c30-9142-e62d3b8816b8',
              'file': 'seoul_passengers_202606.csv',
              'title': '서울교통공사_1_8호선 역별 일별 시간대별 승객유형별 승하차인원'}, str(path))
