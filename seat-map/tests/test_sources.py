"""원천 파일이나 API 키 없이 실행하는 집계 회귀 시험.

python -m unittest discover -s tests -p "test_*.py"
"""
import gzip
import json
import sys
import tempfile
import unittest
from datetime import date, timedelta
from pathlib import Path
from zipfile import ZipFile

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "pipeline"))
import build_congestion as congestion
import build_observed as observed
import build_service as service
import common
from rail_services import seconds


class SourceTests(unittest.TestCase):
    def test_worksheet_order_and_prefixed_relationships(self):
        with tempfile.TemporaryDirectory() as tmp:
            f = Path(tmp) / "요일.xlsx"
            with ZipFile(f, "w") as z:
                z.writestr("xl/workbook.xml", """
                  <x:workbook xmlns:x="http://schemas.openxmlformats.org/spreadsheetml/2006/main"
                    xmlns:k="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
                    <x:sheets>
                      <x:sheet name="토요일" k:id="rId2"/>
                      <x:sheet name="일요일" k:id="rId1"/>
                    </x:sheets>
                  </x:workbook>""")
                z.writestr("xl/_rels/workbook.xml.rels", """
                  <Relationships>
                    <Relationship Id="rId1" Type="test/worksheet" Target="worksheets/sun.xml"/>
                    <Relationship Id="rId2" Type="test/worksheet" Target="/xl/worksheets/sat.xml"/>
                  </Relationships>""")
                for day, value in [("sat", 42), ("sun", 28)]:
                    z.writestr("xl/worksheets/" + day + ".xml", f"""
                      <worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
                        <sheetData><row r="1"><c r="B1"><v>{value}</v></c></row></sheetData>
                      </worksheet>""")
            self.assertEqual(common.read_tables(str(f)), [
                ("토요일", [["", "42"]]), ("일요일", [["", "28"]])])

    def test_new_and_previous_day_column_formats(self):
        headers = ["호선", "역번호", "출발역", "상하구분", "23시30분", "00시00분", "00시30분"]
        row = ["7호선", "717", "태릉입구", "하선", "30.1", "14.0", "0"]
        new = congestion._load_sheet("", "토요일", [headers, row])
        old = congestion._load_sheet("", "data", [["요일구분"]+headers, ["토요일"]+row])
        self.assertEqual(new, old)
        self.assertEqual(new["rows"][0]["day"], "saturday")
        self.assertEqual(new["slot"], 30)
        self.assertEqual(new["rows"][0]["values"], [30.1, 14.0, 0.0])

    def test_service_filters_short_turns_and_keeps_midnight(self):
        a = [seconds("09:00:00"), seconds("09:10:00"), seconds("09:20:00")]
        b = [seconds("09:05:00"), seconds("09:15:00")]
        rows = service.summarize({12: a, 9: b})
        self.assertEqual([r[0] for r in rows], [9, 12])
        self.assertEqual(rows[0][3][9 - 4], 3)
        self.assertEqual(rows[1][3][9 - 4], 5)
        self.assertEqual(seconds("00:35:00"), seconds("24:35:00"))

    def test_holdout_does_not_enter_training(self):
        start = date(2026, 12, 1)
        rows = {(start - timedelta(days=7*i), 9, "trunk", "111"): [5, 20] for i in range(1, 5)}
        self.assertEqual(observed.summarize(rows, start)["111|weekday|9"], .25)
        rows[(start,9,"trunk","111")] = [40,40]
        self.assertEqual(observed.summarize(rows, start)["111|weekday|9"], .25)
        self.assertGreater(observed.summarize(rows)["111|weekday|9"], .25)
        self.assertEqual(observed.bucket(date(2026,12,25)), "sunday")

    def test_seoul_duplicate_slot_and_unknown_grades(self):
        with tempfile.TemporaryDirectory() as tmp:
            folder = Path(tmp) / "variance"
            folder.mkdir()
            entry = {"t":"2026-12-01T09:02:00", "kind":"trunk", "route":"111",
                     "veh":[[1,3,0,0],[2,4,0,0],[3,3,1,0],[4,0,0,0]]}
            raw = json.dumps(entry)
            (folder / "20261201.jsonl").write_text(raw+"\n"+raw, encoding="utf8")
            rows, skipped = observed.seoul(Path(tmp),date(2026,12,1))
            self.assertEqual(list(rows.values()),[[1,3]])
            self.assertEqual(skipped["nonGrade"],1)
            self.assertEqual(skipped["sameSlot"],1)

    def test_gyeonggi_export_aggregates_without_vehicle_ids(self):
        with tempfile.TemporaryDirectory() as tmp:
            for i in range(5):
                stamp = (date(2026,12,7)+timedelta(days=i)).strftime("%Y%m%d")
                folder = Path(tmp) / "ggseats" / stamp
                folder.mkdir(parents=True)
                bus = [["test-"+str(k), 0, 1, k, 0] for k in range(6)]
                doc = {"t":stamp+"T081500","r":{"111":bus+bus}}
                with gzip.open(folder/"a.gz","wt", encoding="utf8") as f:
                    json.dump(doc,f)
            stats = observed.gg(Path(tmp),date(2026,12,11))
            self.assertEqual(stats,{"111|1|weekday|8":[30,5,5,2.5]})
            self.assertNotIn("test-",json.dumps(stats))


if __name__ == "__main__":
    unittest.main()
