/* 공개 집계본을 읽어 화면과 같은 시각·경로·혼잡도 계산을 검증한다. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const R = require('../engine/route'), L = require('../engine/loads');
const M = require('../engine/seat-model'), T = require('../engine/transfer');
const I = require('../engine/insights'), F = require('../engine/fare');
const G = {nodes: require('../data/graph/nodes.json').nodes,
           routes: require('../data/graph/routes.json').routes};
const index = R.buildIndex(G);
const route = id => G.routes.find(r => r.id === id);
function ctx(minutes = 540, dayType = 'saturday') {
  const c = {graph: G, minutes, dayType, alpha: M.ALPHA_DEFAULT,
    service: require('../data/subway/service.json'),
    congestion: require('../data/subway/congestion.json'),
    ride: require('../data/subway/ride.json'),
    firstLast: require('../data/subway/firstlast.json')};
  c.loadFor = L.makeLoadFor(c);
  return c;
}
function point(id, name) {
  const r = route(id), p = r.stops[0].indexOf(name);
  assert.ok(p >= 0, id + ' ' + name);
  return [{node:r.dirs[0][p],meters:0}];
}
function direct(id, from, to, context = ctx()) {
  const found = R.search({index, fromNodes:point(id, from), toNodes:point(id, to), maxTransfers:0});
  const j = found.find(x => x.legs[0].routeId === id);
  assert.ok(j, id + ' ' + from + ' → ' + to);
  return R.evaluate(j, context);
}

test('대기 8분과 차 안 13분, 걷기 7분을 한 번씩만 합산한다', () => {
  assert.deepEqual(I.minutes({totalMinutes:28, waitMinutes:8, rideMinutes:13, vehicleStandingMinutes:0}),
    {total:28, wait:8, ride:13, walk:7, onFeet:0, onSeat:13, sit:21, stand:7});
  for (let i = 0; i <= 50; i++) {
    const j = {totalMinutes:11 + i/10, waitMinutes:3.4, rideMinutes:7.5, vehicleStandingMinutes:i/10};
    const t = I.minutes(j);
    assert.equal(t.total, t.stand + t.sit);
    assert.equal(t.total, t.walk + t.wait + t.ride);
    assert.ok(t.walk >= 0);
  }
});

test('토요일 태릉입구에서 신중동은 온수에서 갈아타지 않고 석남행 한 번', () => {
  const c = ctx(), j = direct('S7','태릉입구','신중동',c), l = j.legs[0];
  assert.equal(j.transfers,0);
  assert.equal(l.stops,37);
  assert.match(l.headsign,/석남/);
  assert.equal(l.boardMinutes,547);
  assert.equal(l.profile.length,37);
  assert.equal(l.profile[0].source,'seoul');
  assert.equal(l.profile.at(-1).source,'incheon');
  assert.equal(l.profile.at(-1).next,'신중동');
  assert.ok(l.profile.every((p,i) => !i || p.time > l.profile[i-1].time));
  assert.deepEqual(I.minutes(j), {total:83, wait:7, ride:76, walk:0, onFeet:31, onSeat:45, sit:52, stand:31});
  assert.equal(M.seatChance(l.pBoard).percent,5);
  assert.equal(I.easing(l.profile).name,'건대입구');
  const prior = I.upstream(c,l);
  assert.equal(prior[4].name,'마들');
  assert.equal(prior[4].stops,5);
  assert.equal(prior[4].time,538);
  assert.equal(prior[4].chance,71);
  assert.ok(prior.every(x => x.time < l.boardMinutes));
});

test('7호선은 목적지에 닿는 열차만 대기에 포함한다', () => {
  const before = direct('S7','태릉입구','온수'), after = direct('S7','태릉입구','신중동');
  assert.equal(before.waitMinutes,3);
  assert.ok(after.waitMinutes > before.waitMinutes);
  assert.equal(I.minutes(direct('S7','태릉입구','이수')).total,40);
  assert.equal(I.minutes(direct('S7','태릉입구','신풍')).total,54);
  const c = ctx(1360);
  assert.equal(direct('S7','태릉입구','온수',c).notRunning,false);
  assert.equal(direct('S7','태릉입구','신중동',c).notRunning,true);
});

test('신중동 출발은 인천 구간 상선 통계로 시간대별 계산', () => {
  const trips = [840,1020,1320].map(m => direct('S7','신중동','태릉입구',ctx(m)));
  for (const j of trips) {
    assert.equal(j.notRunning,false);
    assert.equal(j.legs[0].dirIdx,1);
    assert.equal(j.legs[0].profile[0].source,'incheon');
    assert.equal(j.legs[0].profile.at(-1).source,'seoul');
    assert.doesNotMatch(j.legs[0].headsign,/석남/);
  }
  assert.equal(new Set(trips.map(j => j.legs[0].profile[0].pct)).size,3);
  assert.ok(trips[2].legs[0].pBoard > trips[1].legs[0].pBoard);
});

test('시각을 바꾸고 같은 경로를 계산해도 대기 시간이 누적되거나 이전 정보가 남지 않는다', () => {
  const c = ctx(), j = direct('S7','태릉입구','신중동',c);
  const first = I.minutes(j);
  assert.ok(j.legs[0].seatAtName);
  c.minutes = 1390;
  R.evaluate(j,c);
  assert.equal(j.notRunning,true);
  for (const k of ['profile','seatAtStops','seatAtName','seatAtMinutes','emptySeats','pBoard'])
    assert.equal(j.legs[0][k],null,k);
  c.minutes = 540;
  assert.deepEqual(I.minutes(R.evaluate(j,c)),first);
});

test('혼잡도 감소는 같은 출처의 연속 실측 구간에서만 비교한다', () => {
  const row = {name:'가', next:'나', pct:110, source:'seoul'};
  const next = {name:'나', next:'다', pct:70, source:'seoul'};
  for (const x of [{name:'라'}, {filled:true}, {source:'incheon'}, {pct:108}, {pct:null}])
    assert.equal(I.easing([row,{...next,...x}]),null);
  assert.equal(I.easing([row,next]).drop,40);
});

test('시청을 지나는 2호선 두 방향은 모두 두 정거장이다', () => {
  const pairs = [['충정로','을지로입구'],['을지로입구','충정로']];
  const a = pairs.map(([f,t]) => direct('S2',f,t).legs[0]);
  assert.deepEqual(a.map(l => l.dirIdx),[0,1]);
  assert.ok(a.every(l => l.stops===2 && l.profile[1].name==='시청'));
});

test('5호선 두 지선의 직통 경로와 공통 구간을 구별한다', () => {
  const a = direct('S5','여의도','하남검단산'), b = direct('S5-b2','여의도','마천');
  assert.equal(a.transfers+b.transfers,0);
  assert.match(a.legs[0].headsign,/하남검단산/);
  assert.match(b.legs[0].headsign,/마천/);
  const common = R.search({index, fromNodes:point('S5','여의도'), toNodes:point('S5','강동'), maxTransfers:0});
  assert.equal(common.filter(j => j.legs[0].routeId.startsWith('S5')).length,1);
});

test('6호선 응암순환은 한 방향으로만 통과한다', () => {
  assert.equal(direct('S6','응암','새절').legs[0].stops,1);
  assert.equal(direct('S6','구산','새절').legs[0].stops,2);
  assert.equal(direct('S6','새절','구산').legs[0].stops,6);
});

test('8호선 별내 연장은 경로를 찾되 통계가 비는 구간은 확률을 꾸며내지 않는다', () => {
  const j = direct('S8','별내','잠실');
  assert.equal(j.notRunning,false);
  assert.equal(j.legs[0].unknown,true);
  assert.equal(j.legs[0].pBoard,null);
  assert.equal(j.vehicleStandingMinutes,j.rideMinutes);
});

test('경유지 도착 후에야 운행하는 후보도 놓치지 않고 원래 구간의 시각을 보존한다', () => {
  const context = ctx();
  const a = direct('S7','태릉입구','이수',context);
  const b = direct('S7','이수','신중동',context);
  const old = b.legs[0].boardMinutes;
  const joined = R.combineVia([[a],[b]],3,context)[0];
  const l = joined.legs[1];
  assert.ok(l.boardMinutes > old);
  assert.equal(l.afterVia,true);
  assert.equal(l.profile[0].time,l.boardMinutes);
  assert.equal(b.legs[0].boardMinutes,old);
  assert.equal(joined.waitMinutes,joined.legs.reduce((s,x) => s+x.waitMinutes,0));
  assert.equal(joined.fare,null);
  const mock = {graph:G,minutes:540,loadFor(leg) {
    if (leg.fromPos === b.legs[0].fromPos && leg.offsetMinutes < 30) return {notRunning:true};
    return {segments:[{minutes:leg.rideMinutes,load:50,alightAtEnd:0,boardAtEnd:0}]};
  }};
  R.evaluate(b,mock);
  assert.ok(b.notRunning);
  assert.equal(R.combineVia([[a],[b]],1,mock)[0].notRunning,false);
});

test('두 도보 구간을 경유지에서 이으면 걷는 거리와 분 수만 더한다', () => {
  const walk = {walkOnly:true,legs:[],totalMinutes:3,walkMinutes:3,walkMeters:211,standingMinutes:0};
  const j = R.joinJourneys([walk,walk],ctx());
  assert.equal(j.walkOnly,true);
  assert.equal(j.walkMeters,422);
  assert.equal(I.minutes(j).stand,6);
  assert.equal(I.minutes(j).sit,0);
});

test('대중교통은 한국 시각을 쓰며 공휴일과 자정 이후 운행일을 처리한다', () => {
  const days = require('../data/holidays.json');
  assert.equal(I.nowKorea(Date.parse('2026-12-25T08:00:00+09:00'),days,true).dayType,'sunday');
  assert.deepEqual(I.nowKorea(Date.parse('2026-12-26T23:59:50+09:00'),days,true),
    {date:'20261226',minutes:1440,dayType:'saturday'});
  assert.equal(I.nowKorea(Date.parse('2026-12-28T05:01:00+09:00'),days,true).minutes,310);
  assert.equal(T.serviceTime(30),1470);
  assert.equal(T.serviceTime(1470),1470);
});

test('가상·미정차 지점은 승차 위치 검색에서 제외한다', () => {
  const n = G.nodes.findIndex(x => x.name==='영동대교(가상)');
  assert.ok(n>=0);
  assert.equal(index.byNode[n],null);
  assert.equal(R.findNodes(G,G.nodes[n].name,10).length,0);
  assert.ok(!R.nearbyPlus(G.nodes,G.nodes[n].lat,G.nodes[n].lon,index).some(x => x.node===n));
});

test('서울 단독 버스는 장거리라도 균일 운임이고 타 지역 시내버스는 서울 요금을 붙이지 않는다', () => {
  const nodes = [{lat:37,lon:127},{lat:37.35,lon:127}];
  const bus = {kind:'branch',stopsList:[0,1]};
  assert.equal(F.journeyFare([bus],nodes).total,1500);
  assert.equal(F.journeyFare([{...bus,kind:'circular'}],nodes).total,1400);
  assert.equal(F.journeyFare([{...bus,routeId:'CB-XYZ'}],nodes).total,null);
  assert.doesNotMatch(F.fareText(F.journeyFare([bus],nodes)),/[<>]/);
  assert.ok(F.journeyFare([bus,{kind:'subway',stopsList:[1,0]}],nodes).distanceExtra > 0);
});

test('경기·인천 광역버스는 직행좌석과 광역급행의 거리 요금 규칙이 다르다', () => {
  const nodes = [{lat:37,lon:127},{lat:37.55,lon:127}];
  const cost = (routeId,routeName) => F.journeyFare([
    {kind:'express',routeId,routeName,stopsList:[0,1]}
  ], nodes).total;
  assert.equal(cost('GG-GGB1','경기 3200(시흥)'),3200);
  assert.equal(cost('GG-GGB2','경기 M7731'),3900);
  assert.equal(cost('CB-ICB1','인천 1300'),3700);
  assert.equal(cost('CB-ICB2','인천 M6450'),3900);
  assert.equal(cost('CB-ICB3','인천 6770'),null);
});

test('앱의 버스 목록과 개별 노선 파일이 일치하고 서울과 경기 파일 이름이 겹치지 않는다', () => {
  const data = require('../data/bus/available.json');
  const names = data.routes.concat(G.routes.filter(r => /^GG-/.test(r.id)).map(r => r.name));
  const filenames = new Set();
  for (const name of names) {
    const filename = name.replace(/[^0-9A-Za-z가-힣_-]/g,'_')+'.json';
    assert.ok(!filenames.has(filename),filename);
    filenames.add(filename);
    const doc = JSON.parse(fs.readFileSync(path.join(__dirname,'../data/bus/routes',filename),'utf8'));
    assert.equal(doc.route,name);
    if (!name.startsWith('경기 ')) assert.deepEqual(doc.months,data.months);
    else assert.equal(/^경기 M\d/.test(name),doc.routeName.includes('광역급행버스'));
  }
});


test('실시간 조회는 표시용 역명 대신 역명 표를 쓰고 목적지까지 가지 않는 열차를 거른다', () => {
  const c = ctx(), r = route('S7'), l = direct('S7','태릉입구','신중동',c).legs[0];
  const q = I.arrivalQuery(c.service,r,l);
  assert.deepEqual(q,{station:'태릉입구',id:'1007',direction:'하행',target:'석남'});
  const row = {statnNm:'태릉입구',subwayId:'1007',updnLine:'하행',bstatnNm:'석남'};
  assert.ok(I.matchesArrival(q,row,r,l));
  for (const x of [{bstatnNm:'온수'}, {bstatnNm:'보라매'}, {updnLine:'상행'},
      {subwayId:1006}, {statnNm:'마들'}]) assert.equal(I.matchesArrival(q,{...row,...x},r,l),false);
  const names = c.service.arrivals['7'].names;
  assert.equal(names['공릉'],'공릉(서울산업대입구)');
  assert.equal(names['이수'],'총신대입구(이수)');
  assert.equal(c.service.arrivals['1'].names['서울역'],'서울');
  assert.equal(Object.keys(names).length,53);
});

test('1호선 직통 열차는 구로와 청량리를 지나도 환승·도보를 더하지 않는다', () => {
  const c = ctx(), ext = require('../data/subway/rail.json');
  for(const k of ['congestion','ride']) c[k] = {...c[k],grid:{...ext[k].grid,...c[k].grid}};
  Object.assign(c.congestion,{estimatedLines:ext.estimatedLines,estimatedStations:ext.estimatedStations});
  for(const [id,a,b] of [['S1-인천직통','서울역','부평'],['S1-인천직통','의정부','서울역'],
         ['S1-인천직통','연천','인천'],['S1-광운대직통','수원','광운대']]) {
    for(const [from,to] of [[a,b],[b,a]]) {
      const j = direct(id,from,to,c);
      assert.equal(j.transfers,0);
      assert.equal(j.walkMinutes,0);
      assert.equal(j.notRunning,false);
      assert.equal(j.legs[0].unknown,false);
      assert.equal(j.legs[0].profile.length,j.legs[0].stops);
      assert.equal(j.legs[0].scheduledWait,true);
    }
  }
  const j = direct('S1-인천직통','서울역','부평',c);
  assert.equal(j.legs[0].profile[0].source,'seoul');
  assert.equal(j.legs[0].profile.at(-1).source,'model');
  const q = I.arrivalQuery(c.service,route('S1-인천직통'),j.legs[0]);
  assert.equal(I.matchesArrival(q,{subwayId:'1001',updnLine:'하행',bstatnNm:'신창'},
      route('S1-인천직통'),j.legs[0]),false);
});

test('4호선 진접선에서 안산선까지는 같은 방향 열차로 한 번 갈아탄다', () => {
  const c = ctx();
  for (const [a,b] of [['진접','오이도'],['오이도','진접'],['오남','남태령']]) {
    const options = {index,fromNodes:point('S4',a),toNodes:point('S4',b),
      service:c.service,minutes:c.minutes,dayType:c.dayType};
    assert.equal(R.search({...options,maxTransfers:0}).filter(j=>j.legs[0].routeId==='S4').length,0);
    const j = R.search({...options,maxTransfers:1}).find(j=>j.legs.every(l=>l.routeId==='S4'));
    assert.ok(j);
    R.evaluate(j,c);
    assert.ok(!j.notRunning);
    assert.equal(j.transfers,1);
    assert.equal(j.walkMinutes,0);
    assert.equal(j.legs[0].toName,'사당역');
    assert.equal(j.legs[1].fromName,'사당역');
    assert.equal(j.legs[1].samePlatform,true);
    assert.ok(j.legs[1].waitMinutes>0);
  }
});

test('홈과 자료 화면의 엔진 파일은 같은 배포 버전을 쓴다', () => {
  const pages = ['index.html','explore.html'].map(name => fs.readFileSync(path.join(__dirname,'..',name),'utf8'));
  const version = pages[0].match(/var RELEASE='([^']+)'/)[1];
  for(const html of pages) {
    const engines = [...html.matchAll(/src="(engine\/[^"]+)"/g)].map(x=>x[1]);
    assert.ok(engines.length>=3);
    for (const src of engines) assert.ok(src.endsWith('?v='+version),src);
    assert.doesNotThrow(()=>new Function(html.split('<script>').at(-1).split('</script>')[0]));
  }
});
