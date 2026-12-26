/* build_kind_load.js — 종류별 「대당 평균 재차」 곡선 (D-86, 2026-09-06 사용자 지시)
   승하차 자료가 없는 버스(일부 마을·앞으로 들어올 경기 버스)를 「알 수 없음」으로만 두지
   말고, **같은 종류 버스들의 같은 시간대 평균**으로 어림하라는 지시.
   자료가 있는 전 노선에 대해 시간대별 대당 평균 재차(엔진과 같은 셈: OD 배분 ÷ 시간당
   대수)를 구해 종류별 중앙값을 저장한다. 요일 계수·승객 가중은 런타임에 늘 하던 대로
   얹으므로 여기서는 평일 원값(계수 1)만 만든다.
   사용: node pipeline/build_kind_load.js  →  data/bus/kind-load.json */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const L = require('../engine/loads.js');

const D = path.join(__dirname, '..', 'data');
const RDIR = path.join(D, 'bus', 'routes');
const graph = JSON.parse(fs.readFileSync(path.join(D, 'graph', 'routes.json'), 'utf8')).routes;
const available = new Set(JSON.parse(fs.readFileSync(path.join(D, 'bus', 'available.json'), 'utf8')).routes);
const acc = {};
let used = 0;
for (const route of graph) {
  if (!/^\d{9}$/.test(route.id) || !route.stops || !available.has(route.name)) continue;
  const file = route.name.replace(/[^0-9A-Za-z가-힣_-]/g,'_') + '.json';
  const doc = JSON.parse(fs.readFileSync(path.join(RDIR, file), 'utf8'));
  if (doc.route !== route.name || !doc.stops || doc.stops.length < 5) continue;
  const kind = route.kind;
  used++;
  // 승하차 파일은 ARS 번호순이다. 노선의 실제 정차 순서로 방향별 승객 수를 추정한다.
  // 대표 시각은 원천 1시간 구간의 가운데이며 앱에서 나중에 곱할 가중치는 제거한다.
  const ctx = {busRoute:doc, dayType:'weekday'};
  L.clearCache();
  for (let h=0; h<24; h++) {
    ctx.minutes = h * 60 + 30;
    let sum=0, n=0;
    route.stops.forEach((seq,dirIdx)=>{
      const info=L.busSegments(ctx,{dirIdx,fromPos:0,toPos:seq.length-1,stops:seq.length-1},route);
      if (!info || !info.segments) return;
      for (const seg of info.segments) {sum+=seg.load / L.RIDER_LOAD_FACTOR; n++;}
    });
    if (!n) continue;
    (acc[kind] ||= {});
    (acc[kind][h] ||= []).push(sum / n);
  }
}
const out = { note: '서울 버스 노선의 방향별 정차 순서를 반영한 차종·시간대별 대당 재차 인원 중앙값. 요일 및 승객 가중치는 검색 시 적용한다.',
              madeFrom: used, kinds: {} };
for (const kind of Object.keys(acc)) {
  const row = [];
  for (let h = 0; h < 24; h++) {
    const v = (acc[kind][h] || []).sort((a, b) => a - b);
    row.push(v.length ? +v[Math.floor(v.length / 2)].toFixed(2) : 0);
  }
  out.kinds[kind] = row;
  console.log(kind.padEnd(9), '표본', (acc[kind][8] || []).length, '· 08시 중앙값',
    row[8], '· 18시', row[18], '· 03시', row[3]);
}
fs.writeFileSync(path.join(D, 'bus', 'kind-load.json'), JSON.stringify(out));
console.log('저장: data/bus/kind-load.json (노선 ' + used + '개 기반)');
