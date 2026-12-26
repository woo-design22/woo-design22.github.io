/* 결과에서 쓰는 분 단위 합계와 지하철 구간 비교. 화면과 검증 코드가 같은 계산을 쓴다. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports)
    module.exports = factory(require('./seat-model'), require('./transfer'), require('./loads'));
  else root.SeatInsights = factory(root.SeatModel, root.SeatTransfer, root.SeatLoads);
})(typeof self !== 'undefined' ? self : this, function (M, T, L) {
  'use strict';

  function minutes(j) {
    var total = Math.round(j.totalMinutes);
    var wait = Math.min(total, Math.round(j.waitMinutes || 0));
    var ride = Math.min(total - wait, Math.round(j.rideMinutes || 0));
    var walk = total - wait - ride;
    var onFeet = Math.min(ride, Math.round(j.vehicleStandingMinutes || 0));
    return {total: total, wait: wait, ride: ride, walk: walk, onFeet: onFeet,
            onSeat: ride - onFeet, sit: wait + ride - onFeet, stand: walk + onFeet};
  }

  // 양쪽 모두 같은 출처의 방향별 값이 있는 역에서만 전후를 비교한다.
  function easing(profile) {
    var best = null;
    for (var i = 1; i < profile.length; i++) {
      var a = profile[i-1], b = profile[i];
      if (a.next !== b.name || a.filled || b.filled || a.source !== b.source ||
          a.pct == null || b.pct == null) continue;
      var drop = a.pct - b.pct;
      if (drop >= 5 && (!best || drop > best.drop))
        best = {name: b.name, time: b.time, before: Math.round(a.pct), after: Math.round(b.pct), drop: drop};
    }
    return best;
  }

  function upstream(ctx, leg, limit) {
    if (leg.kind !== 'subway' || leg.pBoard == null || leg.boardMinutes == null) return [];
    var route = ctx.graph.routes[leg.routeIdx], dir = leg.dirIdx, names = route.stops[dir];
    var from = leg.fromPos, rows = [], seen = new Set([names[from]]);
    var dwell = route.dwellSeconds && route.dwellSeconds[dir];
    var ahead = 0;
    for (var distance = 1; distance <= (limit || 8); distance++) {
      var pos = from - distance;
      if (pos < 0 && route.loop) pos += route.loop;
      if (pos < 0 || seen.has(names[pos]) || names[pos] === names[leg.toPos]) break;
      seen.add(names[pos]);
      if (route.loopEnd && dir === 0 && pos === 0 && from >= route.loopEnd) break;
      ahead += T.segmentMinutes(route, dir, pos, pos+1) + (dwell ? (dwell[pos+1] || 0) / 60 : 0);
      var at = leg.boardMinutes - ahead;
      if (at < 0) break;
      var probe = {dirIdx: dir, fromPos: pos, toPos: pos+1, offsetMinutes: at - ctx.minutes};
      var stop = T.serviceAt(ctx, route, {dirIdx:dir, fromPos:pos, toPos:leg.toPos});
      if (stop && (T.serviceTime(at) < stop[1] || T.serviceTime(at) > stop[2])) continue;
      var info = L.subwaySegments(ctx, probe, route);
      if (!info || !info.segments || info.notRunning || info.profile[0].filled) continue;
      var r = M.ride({vehicle:route.vehicle, alpha:ctx.alpha, segments:info.segments,
                      loadSigma:info.loadSigma});
      rows.push({name:names[pos], time:at, stops:distance, earlier:Math.round(ahead),
                 pct:info.profile[0].pct, chance:M.seatChance(r.pBoard).percent,
                 modeled:info.profile[0].modeled});
    }
    return rows;
  }

  // 한국 시각을 사용한다. 자정~새벽 4시대는 앞 운행일의 심야 시간대에 포함한다.
  function nowKorea(utcMs, holidays, roundUp) {
    var ten = 600000;
    var local = new Date((roundUp ? Math.ceil(utcMs / ten) * ten : utcMs) + 9 * 3600000);
    var min = local.getUTCHours() * 60 + local.getUTCMinutes();
    if (min < 300) { min += 1440; local.setUTCDate(local.getUTCDate() - 1); }
    var date = local.toISOString().slice(0,10).replace(/-/g, '');
    var day = local.getUTCDay();
    return {minutes:min, date:date, dayType:day === 0 || (holidays || []).indexOf(date) >= 0
      ? 'sunday' : day === 6 ? 'saturday' : 'weekday'};
  }

  function arrivalQuery(service, route, leg) {
    var line = service && service.arrivals && service.arrivals[route.line];
    if (!line) return null;
    var seq = route.stops[leg.dirIdx], station = line.names[seq[leg.fromPos]];
    if (!station) return null;
    var side = L.dirName(route, leg.dirIdx);
    if (route.loopEnd && leg.dirIdx === 1 && leg.fromPos >= seq.indexOf('응암')) side = '하선';
    var direction = {'상선':'상행', '하선':'하행', '내선':'내선', '외선':'외선'}[side];
    if (!direction) return null;
    var end = seq[seq.length-1], target = '';
    if (route.id === 'S7' && leg.dirIdx === 0 && leg.toPos > seq.indexOf('온수')) target = '석남';
    if (route.id === 'S7' && leg.dirIdx === 1 && leg.toPos === seq.length-1) target = '장암';
    if (route.line === '5' && leg.dirIdx === 0 && leg.toPos > seq.indexOf('강동')) target = end;
    if (route.id === 'S4' && leg.dirIdx === 1 && leg.toPos > seq.indexOf('불암산')) target = '진접';
    if (route.id === 'S1-광명' && leg.dirIdx === 1) target = '광명';
    if (route.id === 'S1-서동탄' && leg.dirIdx === 1) target = '서동탄';
    return {station:station, id:line.id, direction:direction, target:target};
  }

  function matchesArrival(query, train, route, leg) {
    if (!query || String(train.subwayId) !== query.id || train.updnLine !== query.direction) return false;
    if (train.statnNm && train.statnNm !== query.station) return false;
    if (/급행|특급/.test(train.btrainSttus || '')) return false;
    var terminal = String(train.bstatnNm || '').replace(/\(.*?\)|행$/g, '').trim();
    var seq = route.stops[leg.dirIdx];
    if (query.target && terminal !== query.target && !(query.target === '하남검단산'
        && terminal === '상일동' && leg.toPos <= seq.indexOf('상일동'))) return false;
    if (route.id === 'S1-인천직통' && leg.dirIdx === 0 && leg.toPos > seq.indexOf('구로')
        && seq.indexOf(terminal) < leg.toPos) return false;
    if (route.id === 'S1' && leg.dirIdx === 1 && leg.toPos > seq.indexOf('구로')
        && /^(인천|동인천|부평)$/.test(terminal)) return false;
    // 같은 방향의 중간 종착 열차는 도착지까지 가지 않는다.
    var end = seq.indexOf(terminal,leg.fromPos);
    if (end >= leg.fromPos && end < leg.toPos && !route.loopEnd) return false;
    return true;
  }

  return {minutes: minutes, easing: easing, upstream: upstream, nowKorea: nowKorea,
          arrivalQuery: arrivalQuery, matchesArrival: matchesArrival};
});
