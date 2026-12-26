/* 요금 계산 (D-111) — 대중교통 여정의 대략 요금.
   브라우저에서는 window.SeatFare, Node 에서는 module.exports 로 같은 코드가 돈다.

   ★ 왜 순수함수 별도 파일인가 ★ 요금은 앉을 확률과 성격이 다르고(거리·수단·환승만 봄),
   seat-model 이 이미 크다. engine 규칙대로 DOM·네트워크·Date 를 안 쓴다.

   서울시 성인 교통카드 일반 운임. 단독 버스는 균일제, 지하철과 통합환승은 거리비례제.
   https://news.seoul.go.kr/traffic/archives/1706
   https://sftc.seoul.go.kr/seoul/mulga/main/contents.do?menuNo=200021
   https://www.gg.go.kr/contents/contents.do?ciIdx=629&menuId=2344
   https://www.incheon.go.kr/eco/ECO020804
   https://www.incheon.go.kr/ml_kr/MLKR030201
   실제 운임거리, 개별 할인·가산금, 타 지역 운임표가 없으므로 추정 범위를 표시한다.
*/
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.SeatFare = factory();
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // 수단별 기본요금(원, 카드). kind → 기본요금·거리비례 여부.
  var BASE = {
    subway: 1550, trunk: 1500, branch: 1500, circular: 1400,
    village: 1200, express: 3000, night: 2500
  };
  var FIRST_KM = 10;          // 이 거리까지는 기본요금
  var STEP1_KM = 5, STEP1_WON = 100;    // 10~50km: 5km 마다 100원
  var STEP2_KM = 8, STEP2_WON = 100;    // 50km 초과: 8km 마다 100원
  // 인천 공항·BRT·특수 노선 등은 운임이 달라 확인된 직행좌석과 M버스만 포함한다.
  var IC_DIRECT = '1000 1100 1101 1200 1300 1301 1302 1400 1500 1601 9100 9200 9201 9300 9500 9501 9802'.split(' ');

  var EARTH = 6371000, RAD = Math.PI / 180;
  function haversine(a, b) {
    var dLat = (b.lat - a.lat) * RAD, dLon = (b.lon - a.lon) * RAD;
    var s = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(a.lat * RAD) * Math.cos(b.lat * RAD) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return 2 * EARTH * Math.asin(Math.min(1, Math.sqrt(s)));
  }

  /* 거리비례 추가요금(원). 총 탄 거리(m)를 받아 10km 초과분을 계단으로 매긴다. */
  function distanceExtra(meters) {
    var km = meters / 1000;
    if (km <= FIRST_KM) return 0;
    var extra = 0, over = Math.min(km, 50) - FIRST_KM;   // 10~50km 구간
    if (over > 0) extra += Math.ceil(over / STEP1_KM) * STEP1_WON;
    if (km > 50) extra += Math.ceil((km - 50) / STEP2_KM) * STEP2_WON;
    return extra;
  }

  /* 한 leg 의 탄 거리(m) — 노드 좌표 직선합 × 우회보정(선로·도로가 곧지 않다).
     지하철은 역이 드물어 보정을 조금만, 버스는 길을 따라 도니 조금 더 준다.
     leg 에 실제 노드열(stopsList)이 있으면 그걸 쓰고, 없으면 그래프의 노선 배열
     dirs[dirIdx][fromPos..toPos] 에서 뽑는다(route.js 를 안 고쳐도 되게). */
  var DETOUR = { subway: 1.15, default: 1.25 };
  function legNodeSeq(leg, routes) {
    if (leg.stopsList && leg.stopsList.length) return leg.stopsList;
    var r = routes && leg.routeIdx != null ? routes[leg.routeIdx] : null;
    var dir = r && r.dirs && r.dirs[leg.dirIdx];
    if (!dir || leg.fromPos == null || leg.toPos == null) return null;
    var a = Math.min(leg.fromPos, leg.toPos), b = Math.max(leg.fromPos, leg.toPos);
    return dir.slice(a, b + 1);
  }
  function legMeters(nodes, leg, routes) {
    var seq = legNodeSeq(leg, routes);
    if (!seq || seq.length < 2) return 0;
    var m = 0;
    for (var i = 0; i + 1 < seq.length; i++) {
      var a = nodes[seq[i]], b = nodes[seq[i + 1]];
      if (a && b && a.lat != null && b.lat != null) m += haversine(a, b);
    }
    return m * (leg.kind === 'subway' ? DETOUR.subway : DETOUR.default);
  }

  /* 여정 요금. legs 는 [{kind, reserved, fare, routeIdx, dirIdx, fromPos, toPos}],
     nodes 는 그래프 노드 배열, routes 는 그래프 노선 배열(거리 뽑기용).
     돌려주는 것: { total(원|null), base, distanceExtra, reservedWon, hasReserved, approx } */
  function journeyFare(legs, nodes, routes) {
    if (!legs || !legs.length) return { total: null };
    var base = 0, meters = 0, reservedWon = 0, hasReserved = false, hasTransit = false, unknown = false;
    var buses = 0, trains = 0, express = false, regional = false, distanceBus = false;
    for (var i = 0; i < legs.length; i++) {
      var l = legs[i];
      if (l.reserved) {
        // 지정석은 노선에 실제 요금이 실려 온다. 통합환승과 섞지 않고 그대로 더한다.
        hasReserved = true;
        if (l.fare) reservedWon += l.fare; else unknown = true;
        continue;
      }
      hasTransit = true;
      var route = (routes && routes[l.routeIdx]) || {};
      var id = String(l.routeId || route.id || '');
      var name = String(l.routeName || route.name || '');
      var incheon = /^CB-ICB/.test(id) && l.kind === 'express', gg = /^GG-/.test(id);
      if ((!incheon && /^CB-/.test(id)) || /^(부산|대구|대전|광주|동해선|대경선)/.test(name))
        return { total: null };  // 서울 요금으로 다른 도시의 운임을 안내하지 않는다.
      if (/^(신분당선|인천국제공항선|에버라인|의정부)/.test(name)) regional = true;
      if (l.kind === 'subway') trains++;
      else buses++;
      if (l.kind === 'express') express = true;
      var b = BASE[l.kind];
      if (gg && l.kind === 'express') {
        b = 3200;
        if (/^경기 M\d/.test(name)) distanceBus = true;
      } else if (incheon) {
        var no = name.replace(/^인천\s*/, '');
        if (/^M\d+$/.test(no)) b = 3200;
        else if (IC_DIRECT.indexOf(no) < 0) return {total:null};
        distanceBus = true;
      }
      if (b === undefined) { unknown = true; continue; }
      if (b > base) base = b;            // 기본요금 = 탄 수단 중 가장 비싼 것
      meters += legMeters(nodes, l, routes);
    }
    var combined = buses > 0 && buses + trains > 1;
    var extra = 0;
    if (combined || distanceBus) {
      extra = Math.max(0, Math.ceil((meters / 1000 - (express ? 30 : 10)) / 5)) * 100;
      if (!combined && distanceBus) extra = Math.min(extra, 700);
    } else if (trains) extra = distanceExtra(meters);
    var transitWon = hasTransit ? base + extra : 0;
    var total = transitWon + reservedWon;
    return {
      total: total > 0 && !unknown ? total : null,
      combined: combined, regional: regional,
      base: base, distanceExtra: extra, meters: Math.round(meters),
      reservedWon: reservedWon, hasReserved: hasReserved, hasTransit: hasTransit,
      // 지정석 요금을 하나라도 모르거나, 통합환승 대상이 섞여 있으면 「약」이다
      approx: hasTransit || unknown
    };
  }

  /* 화면 문구. 「약 1,650원 (환승할인 포함)」 / 지정석이면 합산 방식을 밝힌다. */
  function fareText(f) {
    if (!f || f.total == null) return null;
    var won = f.total.toLocaleString('ko-KR') + '원';
    if (f.hasReserved && f.hasTransit)
      return '약 ' + won + ' (지정석 요금 + 대중교통 예상 요금)';
    if (f.hasReserved)
      return won + ' (지정석 · 예매 기준)';
    return '약 ' + won + ' (성인 교통카드'
      + (f.combined ? ' · 환승 할인 가정' : '')
      + (f.regional ? ' · 노선별 추가 요금 제외' : '') + ')';
  }

  return {
    BASE: BASE, distanceExtra: distanceExtra, legMeters: legMeters,
    journeyFare: journeyFare, fareText: fareText, haversine: haversine
  };
}));
