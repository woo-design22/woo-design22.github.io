/* route.js — 경로 탐색 (사양서 6장). **이 서비스의 본체다.**
   브라우저 window.SeatRoute / Node module.exports. 의존: seat-model.js, transfer.js.

   ★ 이 서비스가 남과 다른 단 하나 ★
   찾은 경로를 **빠른 순이 아니라 「서서 가는 시간이 짧은 순」으로** 정렬한다(사양서 5.4).
   41분 서서 가는 지하철보다 52분 앉아 가는 버스를 위에 놓는다. 그게 존재 이유의 전부다.

   그래프(pipeline/build_graph.py 산출)
     nodes  [{name, lat, lon, kinds, members}]           150m 로 묶은 환승 노드
     routes [{id, name, kind, vehicle, minutes, dirs}]   dirs = 노드 번호의 순서 배열
            버스는 왕복이 한 줄(dirs 길이 1) — **순번 i < j 이면 그것이 곧 방향이다.**
            지하철만 상·하행 두 줄.

   탐색 (D-03: 환승 2회까지 BFS)
     앞에서 한 번(F1: 한 번 타서 닿는 곳), 뒤에서 한 번(B1: 한 번 타면 도착하는 곳)을 만들고
     교집합을 본다. 양쪽에서 좁히지 않으면 2회 환승에서 경우의 수가 터진다. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports)
    module.exports = factory(require('./seat-model.js'), require('./transfer.js'), require('./fare.js'));
  else root.SeatRoute = factory(root.SeatModel, root.SeatTransfer, root.SeatFare);
})(typeof self !== 'undefined' ? self : this, function (M, T, F) {
  'use strict';

  var WALK_RADIUS_M = 700;      // 출발·도착 지점에서 걸어갈 만한 거리
  var TRANSFER_WALK_MIN = 5;    // 환승 도보 기본값 (사양서 6.3 — 실측이 없을 때)
  var WAIT_MIN = { subway: 3, trunk: 5, branch: 6, village: 7, express: 10, night: 12 };
  var MAX_RIDE_STOPS = 90;      // 한 번에 이 이상 타는 경로는 후보에서 뺀다
  var MAX_RESULTS = 12;
  /* 「그냥 걸어가기」를 후보에 넣는 기준은 거리가 아니라 **걸리는 시간**이다.
     2.5km 로 잘랐더니 **35분 걷는 길이 1순위**로 올라왔다(서서 가는 시간이 0이라서).
     주 사용자가 어르신·교통약자인데 35분을 걸으라는 것은 답이 아니다.
     시간으로 자르면 걸음 속도 설정이 그대로 반영된다 —
     보통이면 약 1.1km, 「아주 느림」이면 약 550m 까지만 걷기를 권한다. */
  var WALK_ONLY_MAX_MIN = 20;
  var WALK_ONLY_MAX_M = 2500;   // 그래도 아주 먼 것은 계산 전에 걸러 낸다

  // 고속도로 경유 지점은 노선 모양과 거리에만 쓰며 승하차·환승·검색에서 제외한다.
  function passengerStop(n) {
    return n && !n._hole && !/(?:미정차|무정차|비정차|가상정류|[（(]가상[)）]|[（(]통과[)）])/.test(n.name);
  }

  // ── 색인 ────────────────────────────────────────────────────────────────
  /* 노드 → 그 노드를 지나는 [노선번호, 방향번호, 몇 번째] 목록.
     한 노선이 같은 노드를 두 번 지날 수 있다(버스 왕복). 그래서 배열이다. */
  function buildIndex(graph) {
    var byNode = [];
    var i, d, p;
    for (i = 0; i < graph.nodes.length; i++) byNode.push(null);
    for (i = 0; i < graph.routes.length; i++) {
      var dirs = graph.routes[i].dirs;
      for (d = 0; d < dirs.length; d++) {
        var arr = dirs[d];
        for (p = 0; p < arr.length; p++) {
          if (graph.routes[i].loop && p >= graph.routes[i].loop) break;
          var n = arr[p];
          if (!passengerStop(graph.nodes[n])) continue;
          if (!byNode[n]) byNode[n] = [];
          byNode[n].push([i, d, p]);
        }
      }
    }
    /* 근처 도보 환승용 공간 격자 (D-90) — 클러스터(150m) 밖 이웃 정류장을 찾으려면
       좌표 색인이 필요하다. 노선이 지나는 노드만 넣는다(환승 대상이 아니면 소용없다). */
    var cells = Object.create(null);
    for (i = 0; i < graph.nodes.length; i++) {
      if (!byNode[i]) continue;
      var nd0 = graph.nodes[i];
      var ck = Math.floor(nd0.lat / NEAR_CELL) + ',' + Math.floor(nd0.lon / NEAR_CELL);
      (cells[ck] || (cells[ck] = [])).push(i);
    }
    return { byNode: byNode, nodes: graph.nodes, routes: graph.routes,
             cells: cells, near: Object.create(null) };
  }

  /* ★ 조금 더 걸어서 다른 노선 타기 (D-94, 사용자 요청) ★
     「목적지 근처나 출발지 근처 역까지 20분쯤 걷는 게 더 나을 수도 있다」 —
     900m 안에서만 차를 찾으면 조금 더 걸어가면 앉아 갈 수 있는 노선이 아예 안 보인다.
     기본 후보(900m·12곳)에 **그 안에 없는 노선을 새로 물어오는** 먼 정류장을
     1.6km 까지 몇 곳 더 붙인다. 걷는 시간은 「서는 시간」에 그대로 들어가므로(D-77)
     헛되이 먼 곳은 정렬이 알아서 밑으로 내린다 — 후보만 늘리고 판단은 안 바꾼다. */
  function nearbyPlus(nodes, lat, lon, idx, opt) {
    opt = opt || {};
    var core = nearbyMixed(nodes, lat, lon, opt.coreM || 900, opt.coreN || 12);
    if (!idx || !idx.byNode) return core;
    var have = Object.create(null), inCore = Object.create(null), i, k;
    for (i = 0; i < core.length; i++) {
      inCore[core[i].node] = 1;
      var at0 = idx.byNode[core[i].node] || [];
      for (k = 0; k < at0.length; k++) have[idx.routes[at0[k][0]].id] = 1;
    }
    var far = nearby(nodes, lat, lon, opt.farM || 1600, 80);
    var out = core.slice(), added = 0, cap = opt.farN || 4;
    for (i = 0; i < far.length && added < cap; i++) {
      if (inCore[far[i].node]) continue;
      var at = idx.byNode[far[i].node];
      if (!at) continue;
      var news = false;
      for (k = 0; k < at.length; k++) {
        if (!have[idx.routes[at[k][0]].id]) { news = true; break; }
      }
      if (!news) continue;                       // 새 노선을 안 물어오면 더 걸을 이유가 없다
      for (k = 0; k < at.length; k++) have[idx.routes[at[k][0]].id] = 1;
      out.push(far[i]);
      added++;
    }
    return out;
  }

  /* ★ 근처 도보 환승 (D-90, 사용자 지시) ★
     갈아타기가 「같은 노드(150m 클러스터)」에서만 되던 탓에, 95m 떨어진 이웃 정류장으로
     갈아타는 길이 통째로 사라졌다 — 실측: 미아사거리역 ↔ 롯데백화점미아점(성북10) 95m.
     혜화→월곡두산에서 「4호선 + 성북10」이 안 나온 이유가 이것이다.
     이제 환승 자리에서 NEAR_WALK_M 안의 이웃 노드도 후보로 본다(가까운 순 NEAR_LIMIT 개).
     탐색 폭발은 ① 거리·개수 상한 ② 기존 여정 수 상한 ③ 같은 노선 조합 하나만 남기기가 막는다. */
  var NEAR_CELL = 0.005;        // 격자 한 칸 ≈ 위도 555m
  var NEAR_WALK_M = 400;        // 갈아타려고 걸을 만한 거리
  var NEAR_LIMIT = 6;

  function nearNodes(idx, node) {
    if (!idx.cells) return [];
    if (idx.near[node]) return idx.near[node];
    var nd = idx.nodes[node];
    var gx = Math.floor(nd.lat / NEAR_CELL), gy = Math.floor(nd.lon / NEAR_CELL);
    var out = [];
    for (var dx = -1; dx <= 1; dx++) {
      for (var dy = -1; dy <= 1; dy++) {
        var list = idx.cells[(gx + dx) + ',' + (gy + dy)];
        if (!list) continue;
        for (var k = 0; k < list.length; k++) {
          if (list[k] === node) continue;
          var m = T.haversine(nd, idx.nodes[list[k]]);
          if (m <= NEAR_WALK_M) out.push({ node: list[k], meters: m });
        }
      }
    }
    out.sort(function (a, b) { return a.meters - b.meters; });
    out = out.slice(0, NEAR_LIMIT);
    return (idx.near[node] = out);
  }

  /* 이 자리에서 갈 수 있는 다음 구간들 — 같은 노드 먼저, 그 다음 가까운 이웃 순.
     tableOrFn: back 표(객체) 또는 ridesFrom 처럼 노드를 받는 함수. */
  function hopsAt(idx, node, table, excludeRouteId, nearMax) {
    var out = [], i;
    function push(list, walkM) {
      if (!list) return;
      for (var k = 0; k < list.length; k++) {
        var b = list[k];
        out.push({ routeIdx: b.routeIdx, dirIdx: b.dirIdx, fromPos: b.fromPos, toPos: b.toPos,
                   from: b.from, to: b.to, stops: b.stops, walkFromPrev: walkM || 0 });
      }
    }
    push(typeof table === 'function' ? table(idx, node, excludeRouteId) : table[node], 0);
    var near = nearNodes(idx, node);
    var lim = nearMax === undefined ? near.length : Math.min(nearMax, near.length);
    for (i = 0; i < lim; i++)
      push(typeof table === 'function' ? table(idx, near[i].node, excludeRouteId) : table[near[i].node],
           near[i].meters);
    return out;
  }

  // ── 걸어서 닿는 곳 ──────────────────────────────────────────────────────
  /* 걸어갈 만한 거리의 노드를 뽑되 **지하철역 자리를 따로 남겨 둔다.**

     ★ 이걸 안 하면 지하철이 경로에서 통째로 사라진다 ★
     실측: 월곡두산위브아파트에서 월곡역은 741m 로 반경 안인데, 그 반경 안에
     버스정류장이 68곳이나 있어 「가까운 순 12개」에 46번째인 월곡역이 못 든다.
     그래서 6호선이 후보에 아예 오르지 않고 마을버스 두 번 갈아타는 길만 나왔다.

     정류장은 촘촘하고 역은 드물다 — 거리만으로 자르면 **드문 쪽이 늘 진다.**
     역은 수송력도 배차도 정류장과 급이 달라 후보에서 빠지면 안 된다. */
  function nearbyMixed(nodes, lat, lon, radiusM, limit, subLimit) {
    var all = nearby(nodes, lat, lon, radiusM, 1e9);
    var keep = subLimit === undefined ? 3 : subLimit;
    var out = [], taken = Object.create(null), i, n = 0;
    for (i = 0; i < all.length && n < keep; i++) {
      var kinds = nodes[all[i].node].kinds || [];
      if (kinds.indexOf('subway') >= 0) { out.push(all[i]); taken[all[i].node] = 1; n++; }
    }
    var room = (limit || 12) + out.length;
    for (i = 0; i < all.length && out.length < room; i++)
      if (!taken[all[i].node]) out.push(all[i]);
    out.sort(function (a, b) { return a.meters - b.meters; });
    return out;
  }

  function nearby(nodes, lat, lon, radiusM, limit) {
    var R = radiusM || WALK_RADIUS_M, out = [];
    for (var i = 0; i < nodes.length; i++) {
      if (!passengerStop(nodes[i])) continue;
      var m = T.haversine({ lat: lat, lon: lon }, nodes[i]);
      if (m <= R) out.push({ node: i, meters: m });
    }
    out.sort(function (a, b) { return a.meters - b.meters; });
    return out.slice(0, limit || 12);
  }

  /* 이름으로 찾기. 출발지·도착지 입력칸이 쓴다.

     ★ 순서가 중요하다 ★
     그냥 「들어 있으면 맞다」로 하면 「월곡」을 쳤을 때 **상월곡역**이 먼저 나오고,
     「을지로4가」를 쳤을 때 **방산시장.을지로4가** 라는 버스정류장이 먼저 나온다.
     실제로 그렇게 골라져서 엉뚱한 곳에서 길을 찾았다.
     그래서 점수를 매긴다 — 정확히 같은 이름 → 「역」만 뺀 이름 → 앞에서 시작 → 그냥 포함.
     같은 점수면 지하철역을, 그 다음엔 이름이 짧은 쪽을 먼저 준다. */
  /* near 를 주면 **같은 매칭 등급 안에서** 가까운 쪽을 먼저 준다 (D-90).
     실사용 사고: 서울에서 「중구청」을 치면 대전 중구청역이 1위였다(정확일치 + 역 가산점).
     매칭 등급 자체는 안 흔든다 — 이름이 정확히 맞는 것이 여전히 먼저다. */
  /* 그 노드에 서는 노선이 몇 개인가. 한 번 세어 그래프에 붙여 둔다 —
     검색은 자판을 칠 때마다 도는데 노드가 2만 6천 개라 매번 세면 화면이 걸린다. */
  function degreeOf(graph, i) {
    var d = graph._deg;
    if (!d) {
      d = graph._deg = new Int32Array(graph.nodes.length);
      for (var r = 0; r < graph.routes.length; r++) {
        var dirs = graph.routes[r].dirs || [];
        for (var k = 0; k < dirs.length; k++) {
          var arr = dirs[k];
          for (var p = 0; p < arr.length; p++) if (arr[p] < d.length) d[arr[p]]++;
        }
      }
    }
    return d[i] || 0;
  }

  function findNodes(graph, q, limit, near) {
    var text = String(q || '').replace(/\s+/g, '');
    if (!text) return [];
    var bare = text.replace(/역$/, '');
    var scored = [];
    for (var i = 0; i < graph.nodes.length; i++) {
      if (!passengerStop(graph.nodes[i])) continue;
      var nm = graph.nodes[i].name.replace(/\s+/g, '');
      var nb = nm.replace(/역$/, '');
      /* ★ 「역」이 붙고 안 붙고는 차이로 치지 않는다 (D-106) ★
         전국 정류장이 들어오면서 **딴 도시의 정류장 이름이 정확히 맞는** 일이 생겼다.
         「월곡」을 치면 대구의 정류장 「월곡」이 정확히 맞아(0점) 서울 「월곡역」(1점)을
         밀어냈고, 그 바람에 서울 경로가 통째로 안 나왔다. 사람이 「월곡」이라고 칠 때
         찾는 것은 대개 그 역이다. 그래서 둘을 같은 등급으로 놓고, 뒤의 두 가지로 가른다. */
      var s;
      if (nm === text || nb === bare || (bare === '서구청' && nb === '서해구청')
          || (bare === '총신대입구' && nb === '이수') || (bare === '이수' && nb === '총신대입구')) s = 0;
      else if (nm.indexOf(text) === 0 || nb.indexOf(bare) === 0) s = 1;
      else if (nm.indexOf(text) >= 0) s = 2;
      else continue;
      if (graph.nodes[i].kinds.indexOf('subway') >= 0) s -= 0.5;   // 같은 점수면 역이 먼저
      var far = 0;
      if (near) {
        var km = T.haversine(near, graph.nodes[i]) / 1000;
        far = km > 40 ? 2 : (km > 15 ? 1 : 0);   // 딴 권역(40km+)은 등급을 뒤로 민다
      }
      scored.push([s + far, nm.length, -degreeOf(graph, i), i]);
    }
    /* 같은 점수·같은 이름 길이면 **노선이 많이 서는 곳**이 먼저다. 이름이 겹칠 때
       사람이 찾는 곳은 대개 큰 곳이고, 한 노선만 지나는 외딴 정류장이 아니다. */
    scored.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1] || a[2] - b[2]; });
    return scored.slice(0, limit || 30).map(function (x) {
      var n = graph.nodes[x[3]];
      return { node: x[3], name: n.name, kinds: n.kinds, lat: n.lat, lon: n.lon };
    });
  }

  // ── 한 번 타서 닿는 곳 ──────────────────────────────────────────────────
  /* start 노드에서 노선 하나를 타고 갈 수 있는 하류 노드들.
     같은 노선을 두 번 세지 않고(사양서 6.2-①), 몇 정거장인지도 같이 준다. */
  function validSpan(route, dir, start, end) {
    if (route.loop && (start >= route.loop || end - start > Math.ceil(route.loop / 2))) return false;
    if (route.throughOnly && !route.throughOnly[dir].some(function (pair) {
      return start < pair[0] && end > pair[1];
    })) return false;
    if (route.branchFrom) {
      var names = route.stops[dir], branch = names.indexOf(route.branchFrom);
      if (route.line === '5' && (dir === 0 ? end <= branch : start >= branch)) return false;
      if (route.line === '1' && (dir === 0 ? start >= branch : end <= branch)) return false;
    }
    if (route.loopEnd && dir === 0 && start === 0 && end >= route.loopEnd) return false;
    return true;
  }
  function headsign(idx, route, dir, start, end) {
    var arr = route.dirs[dir];
    if (route.id === 'S4') {
      var seq = route.stops[dir];
      if (dir === 0 && start < seq.indexOf('불암산')) return end <= seq.indexOf('사당') ? '사당 방면' : '남태령 방면';
      if (dir === 1 && start <= seq.indexOf('남태령') && end <= seq.indexOf('불암산')) return '불암산 방면';
    }
    if (route.id === 'S1-인천직통') {
      if (dir === 0 && end <= route.stops[dir].indexOf('구로')) return '구로·인천 방면';
      if (dir === 1 && end <= route.stops[dir].indexOf('청량리')) return '청량리·연천 방면';
    }
    if (route.id === 'S7' && route.stops) {
      if (dir === 1 && end !== arr.length - 1) return '도봉산·장암 방면';
      if (dir === 0 && end <= route.stops[dir].indexOf('온수')) return '온수·석남 방면';
    }
    if (route.id === 'S5' && dir === 0 && end <= route.stops[dir].indexOf('강동'))
      return '하남검단산·마천 방면';
    if (route.loop) return idx.nodes[arr[start + 1]].name + ' 방면';
    if (route.loopEnd && dir === 1)
      return start >= route.stops[dir].indexOf('응암') ? idx.nodes[arr[start + 1]].name + ' 방면' : '응암순환 방면';
    if (route.loopEnd && dir === 0 && start < route.loopEnd)
      return idx.nodes[arr[start + 1]].name + ' 방면';
    return idx.nodes[arr[arr.length - 1]].name + ' 방면';
  }
  function ridesFrom(idx, node, excludeRouteId) {
    var at = idx.byNode[node];
    if (!at) return [];
    var out = [];
    for (var a = 0; a < at.length; a++) {
      var ri = at[a][0], di = at[a][1], pos = at[a][2];
      var route = idx.routes[ri];
      if (excludeRouteId !== undefined && route.id === excludeRouteId) continue;   // 버그 ①
      var arr = route.dirs[di];
      var seen = {};
      for (var p = pos + 1; p < arr.length && p - pos <= MAX_RIDE_STOPS; p++) {
        if (!validSpan(route, di, pos, p)) continue;
        var to = arr[p];
        if (to === node || seen[to] || !passengerStop(idx.nodes[to])) continue;
        seen[to] = 1;
        out.push({ routeIdx: ri, dirIdx: di, fromPos: pos, toPos: p, from: node, to: to,
                   stops: p - pos });
      }
    }
    return out;
  }

  /* 뒤에서 한 번: 이 노드에서 타면 dest 에 닿는가? — dest 에 닿는 노드 집합을 만든다. */
  function backOne(idx, destNodes) {
    var reach = Object.create(null);       // 노드 → [{routeIdx,dirIdx,fromPos,toPos,to,stops}]
    var dset = Object.create(null);
    var i;
    for (i = 0; i < destNodes.length; i++) dset[destNodes[i]] = 1;
    for (var ri = 0; ri < idx.routes.length; ri++) {
      var dirs = idx.routes[ri].dirs;
      for (var di = 0; di < dirs.length; di++) {
        var arr = dirs[di];
        // 뒤에서부터 훑으며 「이 뒤에 도착지가 있는 가장 가까운 자리」를 들고 간다
        var nextDest = -1;
        for (var p = arr.length - 1; p >= 0; p--) {
          if (!passengerStop(idx.nodes[arr[p]])) continue;
          if (nextDest >= 0 && nextDest - p <= MAX_RIDE_STOPS && arr[p] !== arr[nextDest]
              && validSpan(idx.routes[ri], di, p, nextDest)) {
            var n = arr[p];
            if (!reach[n]) reach[n] = [];
            reach[n].push({ routeIdx: ri, dirIdx: di, fromPos: p, toPos: nextDest,
                            from: n, to: arr[nextDest], stops: nextDest - p });
          }
          if (dset[arr[p]]) nextDest = p;
        }
      }
    }
    return reach;
  }

  // ── 탐색 ────────────────────────────────────────────────────────────────
  /* opt = {graph, index, fromNodes:[{node,meters}], toNodes:[{node,meters}],
            maxTransfers=2, walkSpeed='normal'}
     돌려주는 것: [{legs:[...], transfers, totalMinutes, walkMinutes}]  (아직 서서 가는 시간은 없다) */
  function search(opt) {
    var idx = opt.index, maxT = opt.maxTransfers === undefined ? 2 : opt.maxTransfers;
    var fromNodes = opt.fromNodes || [], toNodes = opt.toNodes || [];
    var walkOf = {}, i;
    for (i = 0; i < fromNodes.length; i++) walkOf[fromNodes[i].node] = fromNodes[i].meters;
    var destWalk = {}, destSet = [];
    for (i = 0; i < toNodes.length; i++) { destWalk[toNodes[i].node] = toNodes[i].meters; destSet.push(toNodes[i].node); }

    var journeys = [];
    var back = backOne(idx, destSet);

    // 역 구간별로 따로 만든 1호선 자료가 이미 존재하는 직통 경로의 가짜 환승을 만들지 않게 한다.
    function lineOne(r) {
      return r.kind === 'subway' && (r.line === '1' || r.id === 'SX-경원선' || r.id === 'SX-경인선');
    }
    function avoidSplit(a, b) {
      if (!lineOne(idx.routes[a.routeIdx]) || !lineOne(idx.routes[b.routeIdx])) return false;
      return (idx.byNode[a.from] || []).some(function (at) {
        var r = idx.routes[at[0]], di = at[1], p = at[2];
        if (!lineOne(r)) return false;
        var to = r.dirs[di].indexOf(b.to,p+1);
        if (to < 0 || !validSpan(r,di,p,to)) return false;
        var row = T.serviceAt(opt,r,{dirIdx:di,fromPos:p,toPos:to});
        return !row || opt.minutes == null || (opt.minutes >= row[1]-30 && opt.minutes <= row[2]);
      });
    }
    function add(legs) {
      if (legs.length - 1 > maxT) return;
      for (var n = 1; n < legs.length; n++) if (avoidSplit(legs[n-1],legs[n])) return;
      if (T.hasBacktrack(legs.map(function (l) {
        return { routeId: idx.routes[l.routeIdx].id, fromSeq: l.fromPos, toSeq: l.toPos };
      }))) return;                                   // 버그 ①: 같은 노선 재승차 = 되돌아감
      var result = [];
      for (var t = 0; t < legs.length; t++) {
        var leg = legs[t], route = idx.routes[leg.routeIdx];
        var cut = T.changeAt(opt, route, leg);
        if (cut < 0) result.push(leg);
        else {
          var node = route.dirs[leg.dirIdx][cut];
          result.push(Object.assign({},leg,{toPos:cut,to:node,stops:cut-leg.fromPos}));
          result.push(Object.assign({},leg,{fromPos:cut,from:node,stops:leg.toPos-cut,
                                            walkFromPrev:0, samePlatform:true}));
        }
      }
      if (result.length - 1 <= maxT) journeys.push(result);
    }

    // 0회 환승 — 출발 노드에서 바로 도착 노드까지
    var firstLegs = [];
    for (i = 0; i < fromNodes.length; i++) {
      var rides = ridesFrom(idx, fromNodes[i].node);
      for (var r = 0; r < rides.length; r++) {
        firstLegs.push(rides[r]);
        if (destWalk[rides[r].to] !== undefined) add([rides[r]]);
      }
    }

    // 1회 환승 — 첫 구간의 끝에서 도착지로 가는 차가 있으면
    var seenPair = Object.create(null);
    for (i = 0; maxT >= 1 && i < firstLegs.length && journeys.length < 400; i++) {
      var a = firstLegs[i];
      var opts = hopsAt(idx, a.to, back);       // 같은 노드 + 근처 도보 (D-90)
      if (!opts.length) continue;
      for (var j = 0; j < opts.length; j++) {
        var b = opts[j];
        if (idx.routes[b.routeIdx].id === idx.routes[a.routeIdx].id) continue;
        var key = a.routeIdx + ':' + a.to + ':' + b.routeIdx;
        if (seenPair[key]) continue;    // 가까운 것부터 오므로 덜 걷는 쪽이 남는다
        seenPair[key] = 1;
        add([a, b]);
      }
    }

    // 2회 환승 — 첫 구간 끝에서 한 번 더 타고, 거기서 도착지로
    /* 관문 60 → 150 (D-85): 60은 「이미 충분하면 생략」이라는 뜻이었는데, 수도권 확장 뒤
       외곽에서는 버스 1환승 조합만으로 원시 88개가 차서(주엽→시청 실측) 지하철 등뼈
       (일산선→3호선→2호선, 2환승)가 통째로 생략됐다 — 그 결과가 「버스 130분」 1위였다.
       도심 밀집 OD는 원시 수백 개라 여전히 건너뛴다. */
    if (maxT >= 2 && journeys.length < 150) {
      var seen2 = Object.create(null);
      /* 지하철 등뼈부터 (D-85): 200 한도를 버스 잔가지가 먼저 채우면 정작
         일산선→3호선→2호선 같은 사슬이 차례도 못 받는다(주엽→시청 실측 — 버스 130분이
         1위였다). 지하철 먼저, 그 안에서는 길게 타는 것부터 돌린다. */
      var order2 = firstLegs.slice().sort(function (x, y) {
        var xs = idx.routes[x.routeIdx].kind === 'subway' ? 1 : 0;
        var ys = idx.routes[y.routeIdx].kind === 'subway' ? 1 : 0;
        if (xs !== ys) return ys - xs;
        return y.stops - x.stops;
      });
      for (i = 0; i < order2.length && journeys.length < 200; i++) {
        var a2 = order2[i];
        var mid = hopsAt(idx, a2.to, ridesFrom, idx.routes[a2.routeIdx].id, 3);
        for (var m = 0; m < mid.length; m++) {
          var b2 = mid[m];
          var opts2 = hopsAt(idx, b2.to, back, undefined, 3);
          if (!opts2.length) continue;
          for (var k = 0; k < opts2.length; k++) {
            var c2 = opts2[k];
            var ids = [idx.routes[a2.routeIdx].id, idx.routes[b2.routeIdx].id, idx.routes[c2.routeIdx].id];
            if (ids[0] === ids[2] || ids[1] === ids[2]) continue;
            var key2 = ids.join('>') + ':' + a2.to + ':' + b2.to;
            if (seen2[key2]) continue;
            seen2[key2] = 1;
            add([a2, b2, c2]);
            if (journeys.length >= 200) break;
          }
          if (journeys.length >= 200) break;
        }
      }
    }

    /* 가까우면 「그냥 걸어가기」도 답이다 — 네 정거장 타려고 두 번 갈아타는 것보다 낫다.
       서서 가는 시간은 0 이므로 정렬 1순위에 오른다. 그게 맞다(걷는 동안 안 서 있는 건 아니지만,
       이 서비스가 재는 것은 「차 안에서 서 있는 시간」이다 — 그래서 화면에 「걸어서」라고 분명히 쓴다). */
    if (opt.fromPoint && opt.toPoint) {
      var straight = T.haversine(opt.fromPoint, opt.toPoint);
      var wmTest = T.walkMinutes(straight, opt.walkSpeed);
      if (straight <= WALK_ONLY_MAX_M && wmTest <= WALK_ONLY_MAX_MIN) {
        var wm = wmTest;
        journeys.push(null);           // 자리만 맡아 두고 아래에서 따로 만든다
        var walkJourney = {
          legs: [], transfers: 0, walkOnly: true,
          totalMinutes: wm, walkMinutes: wm, rideMinutes: 0,
          standingMinutes: 0, knownLegs: 0,
          startWalkMeters: straight, endWalkMeters: 0,
          walkMeters: T.walkDistance(straight),
          seatPhrase: { tone: 'good', text: '걸어서 갑니다' }
        };
      }
    }

    // 시간 계산
    var out = [];
    if (typeof walkJourney !== 'undefined' && walkJourney) out.push(walkJourney);
    for (i = 0; i < journeys.length; i++) {
      var legs = journeys[i];
      if (!legs) continue;
      var startWalk = walkOf[legs[0].from];
      var endWalk = destWalk[legs[legs.length - 1].to];
      if (startWalk === undefined || endWalk === undefined) continue;
      out.push(describe(idx, legs, startWalk, endWalk, opt.walkSpeed));
    }
    // 같은 노선 조합은 가장 짧은 것만 남긴다
    var best = Object.create(null);
    for (i = 0; i < out.length; i++) {
      var sig = out[i].walkOnly ? 'walk' : out[i].legs.map(function (l) { return l.routeId; }).join('>');
      if (!best[sig] || out[i].totalMinutes < best[sig].totalMinutes) best[sig] = out[i];
    }
    var uniq = Object.keys(best).map(function (k) { return best[k]; });
    uniq.sort(function (a, b) { return a.totalMinutes - b.totalMinutes; });
    return uniq.slice(0, MAX_RESULTS * 3);
  }

  function describe(idx, legs, startWalkM, endWalkM, walkSpeed) {
    var speed = walkSpeed || 'normal';
    var total = T.walkMinutes(startWalkM, speed);
    var walk = total;
    var outLegs = [], i;
    for (i = 0; i < legs.length; i++) {
      var l = legs[i], route = idx.routes[l.routeIdx];
      /* 기다림 = 배차간격의 절반. 노선별 인가 배차(headwayMin, D-57)가 있으면 그것을 쓴다 —
         배차 15분짜리 마을버스를 「7분 기다림」으로 말하면 소요시간이 거짓말이 된다. */
      var wait = route.headwayMin
        ? Math.max(2, Math.round(route.headwayMin / 2))
        : (WAIT_MIN[route.kind] === undefined ? 5 : WAIT_MIN[route.kind]);
      var ride = T.rideMinutes(route, l.dirIdx, l.fromPos, l.toPos);
      /* 환승 도보 (D-90): 같은 역 안이면 기본 5분, 근처 정류장으로 걸어 가면 그 거리로 잰다
         (역을 빠져나오는 시간이 있으므로 기본값보다 짧아지지는 않는다). */
      if (i > 0 && !l.samePlatform) {
        var tw = l.walkFromPrev
          ? Math.max(TRANSFER_WALK_MIN, T.walkMinutes(l.walkFromPrev, speed))
          : TRANSFER_WALK_MIN;
        total += tw; walk += tw;
      }
      total += wait;
      /* ★ 구간마다 **실제로 타는 시각**이 다르다 ★
         출발 시각 하나를 모든 구간에 쓰면, 걷고 갈아타고 한 시간 뒤에 타는 지하철도
         출발 시각의 혼잡도로 계산된다. 아침에는 30분 차이로 혼잡도가 두 배가 된다
         (4호선 미아 하선: 06:00 37% → 07:00 68%). 그래서 여기까지 걸린 시간을 담아 둔다. */
      var offset = total;                 // 출발부터 이 차를 타기까지 걸린 분
      total += ride;
      outLegs.push({
        routeIdx: l.routeIdx, routeId: route.id, routeName: route.name, kind: route.kind,
        vehicle: route.vehicle, dirIdx: l.dirIdx, fromPos: l.fromPos, toPos: l.toPos,
        fromNode: l.from, toNode: l.to,
        fromName: idx.nodes[l.from].name, toName: idx.nodes[l.to].name,
        // 방향 라벨은 배열 끝에서 파생한다 — 저장하면 뒤집힌다(사양서 6.2-④)
        headsign: headsign(idx, route, l.dirIdx, l.fromPos, l.toPos),
        stops: l.stops, stationCount: route.dirs[l.dirIdx].slice(l.fromPos+1,l.toPos+1)
          .filter(function(n){return passengerStop(idx.nodes[n]);}).length,
        rideMinutes: ride, waitMinutes: wait, offsetMinutes: offset,
        walkFromPrev: l.walkFromPrev || 0, samePlatform: !!l.samePlatform
      });
    }
    total += T.walkMinutes(endWalkM, speed);
    walk += T.walkMinutes(endWalkM, speed);
    return {
      legs: outLegs, transfers: legs.length - 1,
      totalMinutes: total, walkMinutes: walk,
      startWalkMeters: startWalkM, endWalkMeters: endWalkM,
      // 화면이 「몇 m 걷는다」를 말하려면 직선거리가 아니라 **실제 걷는 거리**를 줘야 한다
      startWalkWalked: T.walkDistance(startWalkM), endWalkWalked: T.walkDistance(endWalkM)
    };
  }

  // ── 서서 가는 시간 (사양서 5장) ─────────────────────────────────────────
  /* loadFor(leg, ctx) 가 그 구간의 재차인원을 준다. 엔진은 자료를 모른다 —
     지하철은 혼잡도, 버스는 승하차 OD 로 앱이 만들어 넣는다.
     돌려주는 값이 null 이면 그 구간은 「모름」으로 두고 정직하게 표시한다. */
  // 7호선 석남행 등 목적지까지 가는 차량의 배차만 대기 시간에 반영한다.
  // 재평가와 경유 조합에서 앞 대기가 두 번 더해지지 않게 원래 기준을 보관한다.
  function retime(journey, ctx) {
    if (!ctx.service || !ctx.graph) return;
    var delta = 0;
    if (journey.baseTotal == null) journey.baseTotal = journey.totalMinutes;
    journey.legs.forEach(function (leg) {
      if (leg.baseOffset == null) leg.baseOffset = leg.offsetMinutes || 0;
      if (leg.baseWait == null) leg.baseWait = leg.waitMinutes || 0;
      var route = ctx.graph.routes[leg.routeIdx];
      var row = route.kind === 'subway' && T.serviceAt(ctx, route, leg);
      var arrive = (ctx.minutes || 0) + leg.baseOffset - leg.baseWait + delta;
      leg.waitMinutes = T.expectedWait(row, arrive, leg.baseWait);
      leg.scheduledWait = !!row;
      delta += leg.waitMinutes - leg.baseWait;
      leg.offsetMinutes = leg.baseOffset + delta;
    });
    journey.totalMinutes = journey.baseTotal + delta;
  }
  function evaluate(journey, ctx) {
    if (journey.walkOnly) return journey;      // 걸어가는 길엔 탈 차가 없다
    retime(journey, ctx);
    journey.notRunning = false;
    var standing = 0, known = 0, total = 0, i;
    var legs = journey.legs;
    for (i = 0; i < legs.length; i++) {
      var leg = legs[i];
      leg.notRunning = false;
      leg.unknown = false;
      leg.kindAverage = leg.estimated = leg.reserved = false;
      leg.why = leg.direction = leg.boardMinutes = null;
      leg.seatAtStops = leg.seatAtMinutes = leg.emptySeats = leg.pSeatedTime = null;
      leg.seatText = leg.profile = leg.outOfRange = leg.estimateWhy = null;
      leg.bestOffAt = leg.seatAtName = null;
      leg.pLaterCond = 0;
      var veh = M.VEHICLES[leg.vehicle];
      var info = ctx.loadFor ? ctx.loadFor(leg, ctx) : null;
      total += leg.rideMinutes;
      if (info && info.notRunning) {
        // 그 시각에 안 다니는 노선이다. 「텅 비어 있으니 앉는다」가 아니라 아예 탈 수 없다.
        journey.notRunning = true;
        leg.notRunning = true; leg.standingMinutes = leg.rideMinutes;
        leg.pSeated = null; leg.pAnytime = null; leg.pBoard = null; leg.pLater = 0;
        standing += leg.rideMinutes;
        continue;
      }
      if (!info || !info.segments || !info.segments.length) {
        leg.unknown = true;
        /* ★ 모르면 서서 간다고 본다 ★
           반대로 하면 **자료가 없는 노선일수록 정렬에서 유리해진다.**
           실제로 그래서 오전 8시에 심야버스가 1순위로 올라왔었다.
           모르는 것을 유리하게 세지 않는 것이 이 서비스의 정직함이다. */
        standing += leg.rideMinutes;
        leg.standingMinutes = leg.rideMinutes;
        leg.pSeated = null; leg.pAnytime = null; leg.pBoard = null; leg.pLater = 0;
        continue;
      }
      known++;
      var r = info.sd
        ? M.rideSpread({ vehicle: leg.vehicle, alpha: ctx.alpha, segments: info.segments,
                         freeSeats: info.freeSeats, seatBase: info.seatBase,
                         loadSigma: info.loadSigma })
        : M.ride({ vehicle: leg.vehicle, alpha: ctx.alpha, segments: info.segments,
                   freeSeats: info.freeSeats, seatBase: info.seatBase,
                   loadSigma: info.loadSigma });
      /* ★ 「앉을 확률」 = 그 역에서 **탈 때 바로** 앉을 확률 ★
         (2026-09-04 사용자 지시: 「타자마자 앉을 확률을 말한다.
          중간에 가다가 누가 내려서 그 자리에 앉을 확률이 아니라」)

         만원 열차에 타면 이미 서 있는 사람이 백 명이다. 그 사람들이 자리를 먼저 가져가므로
         **지금 타는 나에게는 0% 다.** 「가다가 앉을 확률」을 앉을 확률이라 부르면
         만원인데도 34% 같은 숫자가 나와 앉을 것처럼 읽힌다.

         가다가 앉게 되는 것은 버리지 않는다 — 두 군데에 살아 있다.
           · **서서 가는 시간** (앉으면 그 뒤로 안 쌓인다) — 정렬 1순위 키
           · **pAnytime** — 사람이 많이 빠져 자리가 날 만하면 화면이 따로 알린다 */
      leg.pBoard = r.pBoard;
      leg.pSeated = r.pBoard;                    // 화면에 쓰는 값
      leg.pAnytime = r.pSeated;                  // 가다가라도 앉을 확률
      leg.pLater = Math.max(0, r.pSeated - r.pBoard);   // 타고 나서 새로 생기는 몫
      /* 못 앉고 탔을 때의 조건부와 「어디쯤에서 앉게 되는가」 — 고급 표시(D-66)용.
         이름은 지하철이면 역, 버스면 정류장이다(둘 다 노드 이름). */
      leg.pLaterCond = r.pDuring || 0;
      leg.seatAtName = null;
      leg.seatAtStops = null;          // 타고 몇 정거장째에
      leg.seatAtMinutes = null;        // 타고 몇 분쯤 뒤에
      if (r.seatAtIdx) {
        var dirArr = ctx.graph.routes[leg.routeIdx].dirs[leg.dirIdx];
        var seatNode = ctx.graph.nodes[dirArr[leg.fromPos + r.seatAtIdx]];
        if (seatNode) {
          leg.seatAtName = seatNode.name;
          leg.seatAtStops = r.seatAtIdx;
          leg.seatAtMinutes = Math.max(1, Math.round(r.seatAtMinutes));
        }
      }
      leg.pSeatedTime = leg.rideMinutes > 0 ? 1 - r.standingMinutes / leg.rideMinutes : 1;
      leg.standingMinutes = r.standingMinutes;
      leg.emptySeats = M.emptySeats(info.segments[0].load, veh.seats);
      leg.seats = veh.seats;
      leg.seatText = M.describeSeats(info.segments[0].load, veh.seats);
      /* 지정석은 「몇 자리 비었나」를 말할 수 없다 — 표가 있으면 내 자리가 있고 없으면 못 탄다.
         빈자리 수를 지어내지 말고 화면이 문구로 답하게 표시만 넘긴다(D-107). */
      if (r.reserved) {
        leg.reserved = true;
        leg.seatText = null;
        leg.emptySeats = null;
        /* 도시 간 이동에서 사람이 다음으로 묻는 것은 「얼마인가·자주 있나」다.
           자료에 실려 있으니 화면까지 가져간다 — 안 그러면 굽기만 하고 안 쓰는 값이 된다. */
        var rt = ctx.graph.routes[leg.routeIdx] || {};
        leg.fare = rt.fare || null;
        leg.runsPerDay = rt.runsPerDay || null;
      }
      /* ★ 추정이면 추정이라고 화면까지 가져간다 ★ 여기서 안 실으면 상세 화면의
         「추정입니다」 줄이 영영 안 뜬다 — 실제로 그동안 안 떴다(D-104에서 발견).
         사유(why)도 함께 보낸다: 버스의 「하루 평균」과 부산의 「승하차에서 되짚음」은
         같은 「추정」이 아니라서 한 문구로 뭉뚱그리면 안 된다. */
      leg.estimated = !!info.estimated;
      leg.profile = info.profile || null;
      leg.kindAverage = !!info.kindAverage;
      leg.why = info.why || '';
      standing += r.standingMinutes;
    }
    /* ★ 기다림은 기본적으로 앉아서 보낸다고 가정한다 ★
       정류장·승강장에서 기다리는 시간은 기본적으로 앉는 시간에 든다.
       별도로 서서 기다리는 계산이 필요하면 ctx.waitAsStanding=true 를 지정한다. 차 안에서 서는 몫은 따로 남겨 둔다 —
       「타는 시간의 N%」(D-71)와 「언제쯤 앉나」는 차 안 이야기라 그 값으로 계산해야 한다. */
    var waitSum = 0;
    for (i = 0; i < legs.length; i++) waitSum += legs[i].waitMinutes || 0;
    journey.waitMinutes = waitSum;
    journey.vehicleStandingMinutes = standing;
    journey.standingMinutes = standing + (ctx.waitAsStanding === true ? waitSum : 0);
    journey.knownLegs = known;
    journey.rideMinutes = total;

    /* 여정 전체 값은 구간을 **타는 시간으로 가중평균**한다(2026-09-04 사용자 지시).
       세 구간이 21%·21%·34% 인데 「한 번이라도」로 합치면 58% 가 나와 앉을 것처럼 읽혔다.
       모르는 구간·안 다니는 구간은 0 으로 들어간다 — 모르는 것을 유리하게 세지 않는다(D-25). */
    var wsum = 0, wlater = 0;
    for (i = 0; i < legs.length; i++) {
      var pb = typeof legs[i].pSeated === 'number' && !isNaN(legs[i].pSeated) ? legs[i].pSeated : 0;
      wsum += pb * legs[i].rideMinutes;
      wlater += (legs[i].pLater || 0) * legs[i].rideMinutes;
    }
    journey.pSeated = total > 0 ? wsum / total : 1;
    journey.pLater = total > 0 ? wlater / total : 0;
    journey.pSeatedTime = total > 0 ? 1 - journey.vehicleStandingMinutes / total : 1;   // 차 안 기준(D-71)
    // 여정은 「탈 때」가 여러 번이다 — 구간용 문구(탈 때 앉을 확률)를 그대로 붙이면 거짓말이 된다
    /* ★ 카드의 큰 퍼센트는 머리기사(서서 N분)와 **같은 잣대**여야 한다 (D-71) ★
       탈 때 기준 가중평균(pSeated)을 쓰면 「서서 8분」 옆에 「28%만 앉아 감」이 나와
       한 카드 안에서 산수가 안 맞았다(49분×72% ≠ 8분 — 사용자가 잡아냈다).
       가다가 앉는 것까지 포함한 시간 비율(pSeatedTime = 1 − 서서/타는)로 말한다.
       구간별 「탈 때 앉을 확률」(pBoard)은 확률 그대로 남는다 — 확률과 비율을 섞지 않는다. */
    /* ★ 퍼센트는 화면의 분에서 유도한다 (D-76) ★
       원값 비율(75.3%)과 반올림-유도 분(18분 중 14분 = 78%)이 한 문장에서 딴소리를 했다
       (사용자 검산). 표시용 비율은 「반올림된 타는 분」과 「반올림된 차 안 서는 분」에서
       다시 계산해 괄호와 퍼센트가 항상 같은 것을 말하게 한다. 원값(pSeatedTime)은
       검증·시험용으로 그대로 남는다. */
    var rideShown = Math.round(total), vehShown = Math.round(journey.vehicleStandingMinutes);
    journey.pSeatedShown = rideShown > 0 ? Math.max(0, rideShown - vehShown) / rideShown : 1;
    journey.seatChance = M.seatChanceJourney(journey.knownLegs > 0 ? journey.pSeatedShown : null);
    journey.seatPhrase = M.seatPhrase(journey.pSeated);
    /* 요금(D-111) — 여정 전체를 묶어 통합환승할인으로 계산한다(순수함수 SeatFare).
       ctx.graph 로 노드·노선 좌표를 준다. 라이브러리가 없으면(구버전) 건너뛴다. */
    if (F && F.journeyFare && ctx.graph)
      journey.fare = F.journeyFare(legs, ctx.graph.nodes, ctx.graph.routes);
    return journey;
  }

  /* ── 목적지까지 「앉아 갈 수 있는 승차 위치」 찾기 ────────────────────
     ★ 길찾기와 묻는 것이 다르다 ★
     길찾기: 「A 에서 B 로 어떻게 갈까」 — 출발지가 정해져 있다.
     이것  : 「B 로 가려는데 **어디서 타면 앉아서 갈 수 있나**」 — **출발지가 없다.**

     앉아서 가려고 몇 정거장 거슬러 올라가 타는 것은 실제로 많이 쓰는 요령이다.
     그 「거슬러 올라갈 자리」를 찾아 주는 것이 이 함수다.
     목적지에서 **가까운 순**으로 준다 — 덜 거슬러 올라가는 쪽이 낫기 때문이다.

     opt = {graph, index, toNodes, loadFor, minutes, minP, limit, maxStops}
     돌려주는 것: [{routeName, kind, headsign, boardName, boardNode, stops, rideMinutes,
                    pBoard, metersFromDest, seatText, emptySeats, arriveName}] */
  function boardingPointsTo(opt) {
    var idx = opt.index, nodes = idx.nodes;
    var maxStops = opt.maxStops || 35;
    /* 앉겠다고 100분을 타는 것은 답이 아니다. 실측에서 39정거장 101분짜리 버스가
       「목적지에서 7.6km」라는 이유로 상위에 올라왔다. 타는 시간으로 자른다. */
    var maxRide = opt.maxRideMinutes || 60;
    var minP = opt.minP === undefined ? 0.95 : opt.minP;
    var destSet = Object.create(null), dests = [], i;
    for (i = 0; i < (opt.toNodes || []).length; i++) {
      destSet[opt.toNodes[i].node] = 1; dests.push(opt.toNodes[i].node);
    }
    if (!dests.length) return [];

    var out = [], bestAt = Object.create(null);
    for (var ri = 0; ri < idx.routes.length; ri++) {
      var route = idx.routes[ri];
      if (route.reserved) continue;
      for (var di = 0; di < route.dirs.length; di++) {
        var arr = route.dirs[di];
        // 뒤에서부터 훑으며 「이 뒤에 목적지가 있는 가장 가까운 자리」를 들고 간다
        var nextDest = -1;
        for (var p = arr.length - 1; p >= 0; p--) {
          if (!passengerStop(idx.nodes[arr[p]])) continue;
          if (destSet[arr[p]]) { nextDest = p; continue; }
          if (nextDest < 0 || nextDest - p > maxStops || !validSpan(route, di, p, nextDest)) continue;
          var node = arr[p];
          var leg = { routeIdx: ri, dirIdx: di, fromPos: p, toPos: nextDest,
                      from: node, to: arr[nextDest], stops: nextDest - p,
                      kind: route.kind, vehicle: route.vehicle,
                      rideMinutes: T.rideMinutes(route, di, p, nextDest), offsetMinutes: 0 };
          var info = opt.loadFor ? opt.loadFor(leg) : null;
          if (!info || info.notRunning || info.kindAverage || !info.segments || !info.segments.length) continue;
          var r = M.ride({ vehicle: route.vehicle, alpha: opt.alpha,
                           segments: info.segments, freeSeats: info.freeSeats,
                           seatBase: info.seatBase, loadSigma: info.loadSigma });
          if (r.pBoard < minP) continue;
          if (leg.rideMinutes > maxRide) continue;
          /* 한두 정거장 타려고 자리를 찾아 가는 것은 뜻이 없다 — 그 거리면 걸어간다.
             실제로 「강남역에서 166m 떨어진 정류장에서 1정거장」이 1등으로 올라왔다. */
          if (leg.stops < (opt.minStops || 3)) continue;
          // 목적지에서 얼마나 떨어진 자리인가 — 덜 거슬러 올라가는 쪽이 낫다
          var far = Infinity;
          for (i = 0; i < dests.length; i++) far = Math.min(far, T.haversine(nodes[node], nodes[dests[i]]));
          var veh = M.VEHICLES[route.vehicle];
          var item = {
            routeId: route.id, routeName: route.name, kind: route.kind, dirIdx: di,
            headsign: headsign(idx, route, di, p, nextDest),
            direction: leg.direction || null,
            boardNode: node, boardName: nodes[node].name,
            arriveName: nodes[arr[nextDest]].name,
            stops: leg.stops, rideMinutes: leg.rideMinutes,
            pBoard: r.pBoard, metersFromDest: far,
            seats: veh.seats, emptySeats: M.emptySeats(info.segments[0].load, veh.seats),
            seatText: M.describeSeats(info.segments[0].load, veh.seats),
            boardMinutes: info.boardMinutes, estimated: info.estimated
          };
          // 같은 노선·방향은 **목적지에 가장 가까운 자리** 하나만 (거슬러 더 올라갈 필요가 없다)
          var key = route.id + '|' + di;
          if (!bestAt[key] || far < bestAt[key].metersFromDest) bestAt[key] = item;
        }
      }
    }
    for (var k in bestAt) out.push(bestAt[k]);
    out.sort(function (a, b) { return a.metersFromDest - b.metersFromDest; });
    return out.slice(0, opt.limit || 20);
  }

  /* ── 앉아 가는 차 찾기 (길찾기의 반대) ────────────────────────────────
     길찾기는 「A 에서 B 로」를 묻고 서서 가는 시간으로 줄 세운다.
     이건 반대다 — **「지금 여기서 앉아 갈 수 있는 차가 무엇이냐」**를 묻는다.
     앉아서 가려고 조금 돌아가거나 기다릴 수 있는 사람에게 필요한 화면이다.

     opt = {graph, index, fromNodes, loadFor, walkSpeed, toNodes(선택), minP, limit}
     돌려주는 것: [{routeName, kind, headsign, direction, boardName, walkMeters,
                    pBoard, pLater, seats, emptySeats, stops, toName, reaches}] */
  function seatableRoutes(opt) {
    var idx = opt.index, out = [], seen = Object.create(null);
    var destSet = Object.create(null), hasDest = false, i;
    for (i = 0; i < (opt.toNodes || []).length; i++) { destSet[opt.toNodes[i].node] = 1; hasDest = true; }

    for (i = 0; i < (opt.fromNodes || []).length; i++) {
      var node = opt.fromNodes[i].node, meters = opt.fromNodes[i].meters;
      var at = idx.byNode[node];
      if (!at) continue;
      for (var a = 0; a < at.length; a++) {
        var ri = at[a][0], di = at[a][1], pos = at[a][2];
        var route = idx.routes[ri];
        var key = route.id + '|' + di;
        if (seen[key]) continue;                    // 같은 노선·같은 방향은 한 번만
        var arr = route.dirs[di];
        if (pos + 1 >= arr.length) continue;        // 종점이라 더 갈 데가 없다
        var far = Math.min(arr.length - 1, pos + 12);
        var leg = { routeIdx: ri, dirIdx: di, fromPos: pos, toPos: far,
                    from: node, to: arr[far], stops: far - pos,
                    kind: route.kind, vehicle: route.vehicle,
                    rideMinutes: T.rideMinutes(route, di, pos, far),
                    offsetMinutes: T.walkMinutes(meters, opt.walkSpeed) };
        var info = opt.loadFor ? opt.loadFor(leg) : null;
        if (!info || info.notRunning || !info.segments || !info.segments.length) continue;
        var r = M.ride({ vehicle: route.vehicle, alpha: opt.alpha,
                         segments: info.segments, freeSeats: info.freeSeats,
                         seatBase: info.seatBase, loadSigma: info.loadSigma });
        if (r.pBoard < (opt.minP === undefined ? 0.5 : opt.minP)) continue;
        seen[key] = 1;
        var veh = M.VEHICLES[route.vehicle];
        // 도착지를 정해 뒀으면 그 쪽으로 가는지도 알려 준다(거르지는 않는다 — 고르는 건 사람이다)
        var reaches = false;
        if (hasDest) for (var p = pos + 1; p < arr.length; p++) if (destSet[arr[p]]) { reaches = true; break; }
        out.push({
          routeId: route.id, routeName: route.name, kind: route.kind, dirIdx: di,
          direction: leg.direction || null,
          headsign: headsign(idx, route, di, pos, far),
          boardNode: node, boardName: idx.nodes[node].name,
          walkMeters: meters, walkMinutes: T.walkMinutes(meters, opt.walkSpeed),
          pBoard: r.pBoard, pLater: Math.max(0, r.pSeated - r.pBoard),
          seats: veh.seats, emptySeats: M.emptySeats(info.segments[0].load, veh.seats),
          seatText: M.describeSeats(info.segments[0].load, veh.seats),
          stops: leg.stops, toName: idx.nodes[arr[far]].name,
          boardMinutes: info.boardMinutes, estimated: info.estimated,
          reaches: reaches
        });
      }
    }
    /* 앉을 확률이 1순위. 같으면 덜 걷는 쪽 — 앉으려고 십 분을 더 걷는 것은 답이 아니다.
       도착지 쪽으로 가는 것이 있으면 그것부터 보여 준다. */
    out.sort(function (x, y) {
      if (hasDest && x.reaches !== y.reaches) return x.reaches ? -1 : 1;
      if (Math.abs(y.pBoard - x.pBoard) > 0.02) return y.pBoard - x.pBoard;
      return x.walkMeters - y.walkMeters;
    });
    return out.slice(0, opt.limit || 15);
  }

  /* ── 경유지 ──────────────────────────────────────────────────────────
     「A 들렀다 B 로」는 두 번의 길찾기를 이어 붙인 것이다.
     환승 2회 제한은 **구간마다** 적용된다 — 경유지에서 한 번 내렸다 타는 것은
     사용자가 원해서 내리는 것이지 갈아타는 게 아니기 때문이다.
     경유지에 머무는 시간은 더하지 않는다(얼마나 머물지는 사람마다 다르다).
     화면이 「경유」라고 분명히 표시한다. */
  function joinJourneys(parts, opt) {
    var ok = (parts || []).filter(Boolean);
    if (!ok.length) return null;
    if (ok.length === 1) return ok[0];
    var legs = [], total = 0, base = 0, walk = 0, standing = 0, ride = 0, later = 0, i;
    for (i = 0; i < ok.length; i++) {
      var p = ok[i];
      for (var k = 0; k < p.legs.length; k++) {
        var leg = Object.assign({}, p.legs[k], { partIndex: i });
        if (k === 0 && i > 0) leg.afterVia = true;      // 경유지에서 다시 타는 구간
        // 앞 구간에 쓴 시간만큼 뒤로 민다 — 뒤 구간은 그만큼 늦게 탄다
        leg.offsetMinutes = (leg.offsetMinutes || 0) + total;
        leg.baseOffset = (p.legs[k].baseOffset == null ? p.legs[k].offsetMinutes || 0 : p.legs[k].baseOffset) + base;
        legs.push(leg);
      }
      base += p.baseTotal == null ? p.totalMinutes : p.baseTotal;
      total += p.totalMinutes; walk += p.walkMinutes;
      standing += p.standingMinutes; ride += p.rideMinutes || 0;
      later += (p.pLater || 0) * (p.rideMinutes || 0);
    }
    var wsum = 0;
    for (i = 0; i < legs.length; i++) {
      var pb = typeof legs[i].pSeated === 'number' && !isNaN(legs[i].pSeated) ? legs[i].pSeated : 0;
      wsum += pb * legs[i].rideMinutes;
    }
    var out = {
      legs: legs, parts: ok, via: true,
      transfers: Math.max(0, legs.length - 1), baseTotal: base,
      totalMinutes: total, walkMinutes: walk, rideMinutes: ride,
      standingMinutes: standing,
      startWalkMeters: ok[0].startWalkMeters, endWalkMeters: ok[ok.length - 1].endWalkMeters,
      startWalkWalked: ok[0].startWalkWalked, endWalkWalked: ok[ok.length - 1].endWalkWalked,
      pSeated: ride > 0 ? wsum / ride : 1,
      pLater: ride > 0 ? later / ride : 0,
      notRunning: ok.some(function (p) { return p.notRunning; })
    };
    if (!legs.length) {
      out.walkOnly = true;
      out.walkMeters = ok.reduce(function (s, p) { return s + (p.walkMeters || 0); }, 0);
      out.standingMinutes = out.waitMinutes = out.vehicleStandingMinutes = 0;
      return out;
    }
    if (opt && opt.loadFor) {
      evaluate(out, opt);
      // 경유지 체류와 재승차 요건은 알 수 없으므로 통합 환승 할인을 단정하지 않는다.
      out.fare = null;
      return out;
    }
    // 경유지를 이은 것도 여정이다 — 같은 잣대(시간 비율, D-71)
    var rideSum = 0, vehSum = 0, waitSum2 = 0;
    ok.forEach(function (p) {
      rideSum += p.rideMinutes || 0;
      vehSum += (p.vehicleStandingMinutes !== undefined ? p.vehicleStandingMinutes : p.standingMinutes) || 0;
      waitSum2 += p.waitMinutes || 0;
    });
    out.rideMinutes = rideSum;
    out.waitMinutes = waitSum2;
    out.vehicleStandingMinutes = vehSum;
    // standingMinutes 는 부르는 쪽(rank 전)에서 이미 부분별로 합쳐져 있다 — 기다림 규칙만 다시 맞춘다
    out.standingMinutes = vehSum + (opt && opt.waitAsStanding === true ? waitSum2 : 0);
    out.pSeatedTime = rideSum > 0 ? 1 - vehSum / rideSum : 1;
    var rs = Math.round(rideSum), vs = Math.round(vehSum);
    out.pSeatedShown = rs > 0 ? Math.max(0, rs - vs) / rs : 1;
    out.seatChance = M.seatChanceJourney(out.pSeatedShown);          // 괄호의 분과 같은 잣대(D-76)
    out.seatPhrase = M.seatPhrase(out.pSeated);
    return out;
  }

  // 경유지에 실제로 도착하는 시각으로 다음 구간의 모든 후보를 평가한다.
  // 최종 구간 전에는 덜 서는 길과 빠른 길, 환승이 적은 길을 함께 남긴다.
  function viaChoices(rows, k) {
    var best = rank(rows);
    if (best.length <= k) return best;
    var choices = best.slice(0, k);
    var fast = best.slice().sort(function (a, b) { return a.totalMinutes - b.totalMinutes; });
    var few = fast.slice().sort(function (a, b) { return a.transfers - b.transfers; });
    [fast[0], few[0]].forEach(function (j) { if (choices.indexOf(j) < 0) choices.push(j); });
    return choices;
  }
  function combineVia(lists, topK, ctx) {
    var K = topK || 3;
    if (ctx && ctx.loadFor && lists.length) {
      var rows = lists[0].map(function (j) { return evaluate(j, ctx); });
      for (var li = 1; li < lists.length; li++) {
        var prefixes = viaChoices(rows, K), tails = lists[li];
        rows = [];
        prefixes.forEach(function (prefix) {
          var parts = prefix.parts || [prefix];
          tails.forEach(function (tail) {
            rows.push(joinJourneys(parts.concat([tail]), ctx));
          });
        });
      }
      return rows;
    }
    // 운행 자료가 없는 외부 호출은 받은 순서대로 K개씩 조합한다.
    var acc = [[]];
    for (var i = 0; i < lists.length; i++) {
      var picks = (lists[i] || []).slice(0, K);
      if (!picks.length) return [];
      var next = [];
      for (var a = 0; a < acc.length; a++)
        for (var b = 0; b < picks.length; b++) next.push(acc[a].concat([picks[b]]));
      acc = next;
    }
    return acc.map(function (parts) { return joinJourneys(parts, ctx); }).filter(Boolean);
  }

  /* 정렬 — 1순위 서서 가는 시간, 동점이면 총 소요시간. 문구도 함께 온다. */
  /* 정렬하기 전에 **그 시각에 안 다니는 경로를 뺀다.** 남는 게 없으면 그때는 돌려주되
     notRunning 을 달아 화면이 「지금은 다니지 않습니다」라고 말할 수 있게 한다. */
  /* 「너무 돌아가는 길」의 경계.
     앉아 가는 것이 목적이라도 한계는 있다 — 실측에서 **64분이면 갈 길을 201분**짜리로
     안내하고 있었다(서서 가는 시간 0분이라는 이유로). 사양서 1.2 의 예시도
     41분 대 52분(1.27배)이지 세 배가 아니다.
     짧은 길은 비율만으로 자르면 야박하므로 「+25분」 쪽도 함께 본다. */
  var DETOUR_MAX = 1.6, DETOUR_ADD = 25;

  function prune(journeys) {
    if (journeys.length < 2) return journeys;
    var fastest = Infinity, i;
    for (i = 0; i < journeys.length; i++)
      if (journeys[i].totalMinutes < fastest) fastest = journeys[i].totalMinutes;
    var cap = Math.max(fastest * DETOUR_MAX, fastest + DETOUR_ADD);
    var kept = journeys.filter(function (j) { return j.totalMinutes <= cap; });
    return kept.length ? kept : journeys;
  }

  function rank(journeys) {
    journeys.forEach(function (j) { delete j.badge; delete j.appended; });
    var running = journeys.filter(function (j) { return !j.notRunning; });
    if (running.length) journeys = running;
    journeys = prune(journeys);
    var sorted = M.sortRoutes(journeys);
    if (sorted.length) sorted[0].badge = M.SORT_BADGE;      // 「서는 시간이 가장 짧음」(문구는 사용자 결정)
    var fastest = sorted.slice().sort(function (a, b) { return a.totalMinutes - b.totalMinutes; })[0];
    if (fastest && fastest !== sorted[0]) fastest.badge = '가장 빨리 가는 길';
    var top = sorted.slice(0, MAX_RESULTS);
    /* ★ 걷기 경로는 잘라내지 않는다 (D-81) ★ — 600m 거리에서 차편 12개가 「9분 걷기」를
       밀어냈다. 짧은 거리에서 가장 정직한 답이라, 상한에 걸려도 한 자리를 얹어 준다. */
    /* 뒤에 얹는 카드에는 표지를 단다 (D-90) — 목록은 「서는 시간 짧은 순」이라고 말하는데
       보강 카드가 그 순서를 깨므로, 화면과 검증기 모두 「왜 여기 있는지」를 알아야 한다. */
    function appendExtra(j, why) {
      if (!j || top.indexOf(j) >= 0) return;
      j.appended = why;
      top.push(j);
    }
    if (!top.some(function (j) { return j.walkOnly; }))
      appendExtra(sorted.find(function (j) { return j.walkOnly; }), 'walk');
    /* ★ 출발·도착이 지하철역이면 그 노선을 타는 길을 꼭 남긴다 (D-90, 사용자 지시) ★
       혜화역에서 4호선을 타는 길(39분)이 서는 시간 순 15위라 목록 밖으로 떨어졌다.
       역을 찍은 사람은 그 노선이 목록에 있기를 기대한다 — 노선마다 가장 좋은 하나를 얹는다. */
    var anchored = Object.create(null), akeys = [];
    for (var ai = 0; ai < sorted.length; ai++) {
      var j2 = sorted[ai];
      if (j2.walkOnly || !j2.legs || !j2.legs.length || j2.notRunning) continue;
      var first = j2.legs[0], last = j2.legs[j2.legs.length - 1];
      var k1 = 's' + first.routeId, k2 = 'e' + last.routeId;
      if (first.kind === 'subway' && j2.startWalkMeters <= 300 && !anchored[k1]) { anchored[k1] = j2; akeys.push(k1); }
      if (last.kind === 'subway' && j2.endWalkMeters <= 300 && !anchored[k2]) { anchored[k2] = j2; akeys.push(k2); }
    }
    for (var ak = 0; ak < akeys.length && ak < 4; ak++) appendExtra(anchored[akeys[ak]], 'line');

    /* ★ 빠른 순 상위 5도 잘라내지 않는다 (D-89, 사용자 지시) ★
       정렬은 서는 시간이지만, 「네이버라면 상위였을 빠른 길」이 서는 시간 동률에 밀려
       목록 밖으로 떨어지는 일이 실측됐다(서울대입구→월곡 일 21:40 — 87·88분짜리 둘 탈락).
       빠른 순 5위 안은 상한에 걸려도 뒤에 얹는다. 정렬 순서 자체는 건드리지 않는다. */
    var live = sorted.filter(function (j) { return !j.notRunning; })
      .slice().sort(function (a, b) { return a.totalMinutes - b.totalMinutes; })
      .slice(0, 5);
    for (var fi = 0; fi < live.length; fi++) appendExtra(live[fi], 'fast');
    var fewest = sorted.filter(function (j) { return !j.walkOnly && !j.notRunning; })
      .sort(function (a,b) { return a.transfers-b.transfers || a.totalMinutes-b.totalMinutes; });
    for (var fj = 0; fj < Math.min(3, fewest.length); fj++) appendExtra(fewest[fj], 'few');

    /* ★ 찍은 역의 노선은 맨 위로 (D-91, 사용자 지시) ★
       「서는 시간 가장 짧음」 **바로 다음 자리**에 올린다. 목록 끝에 얹었더니 13~15위라
       사람이 스크롤로는 못 봤다(혜화역→월곡두산 실측 — 4호선 세 카드가 전부 바닥에).
       ★ 문턱 50m → 300m (D-102) ★ — 유상호정형외과는 언주역에서 **77m** 인데 50m 를 못 넘어
       9호선 경로가 5위에 묻혔다(사용자: 「역 바로 옆이면 그 역 경유 경로를 무조건 넣어라」).
       사람이 「역 옆」이라고 느끼는 거리는 몇십 미터가 아니라 걸어서 3~4분까지다.
       D-90 의 「목록에 넣기」와 같은 300m 로 맞춘다. 1위 자리는 여전히 안 건드린다. */
    var pins = [], pinSeen = Object.create(null);
    for (var pi = 0; pi < sorted.length && pins.length < 4; pi++) {
      var j3 = sorted[pi];
      if (j3.walkOnly || !j3.legs || !j3.legs.length || j3.notRunning) continue;
      var f3 = j3.legs[0], l3 = j3.legs[j3.legs.length - 1];
      var atStart = f3.kind === 'subway' && j3.startWalkMeters <= 300;
      var atEnd = l3.kind === 'subway' && j3.endWalkMeters <= 300;
      if (!atStart && !atEnd) continue;
      var pk = (atStart ? 's' + f3.routeId : '') + '|' + (atEnd ? 'e' + l3.routeId : '');
      if (pinSeen[pk]) continue;
      pinSeen[pk] = 1;
      pins.push(j3);
    }
    if (pins.length) {
      var head0 = top[0];
      var moved = pins.filter(function (j) { return j !== head0; });
      moved.forEach(function (j) { if (!j.appended) j.appended = 'line'; });
      var rest0 = top.filter(function (j) { return j !== head0 && moved.indexOf(j) < 0; });
      top = (head0 ? [head0] : []).concat(moved, rest0);
    }
    return top;
  }

  return {
    WALK_RADIUS_M: WALK_RADIUS_M, TRANSFER_WALK_MIN: TRANSFER_WALK_MIN, WAIT_MIN: WAIT_MIN,
    WALK_ONLY_MAX_M: WALK_ONLY_MAX_M, WALK_ONLY_MAX_MIN: WALK_ONLY_MAX_MIN,
    buildIndex: buildIndex, nearby: nearby, nearbyMixed: nearbyMixed, nearbyPlus: nearbyPlus,
    prune: prune, findNodes: findNodes,
    joinJourneys: joinJourneys, combineVia: combineVia, seatableRoutes: seatableRoutes,
    boardingPointsTo: boardingPointsTo,
    ridesFrom: ridesFrom, backOne: backOne,
    search: search, evaluate: evaluate, rank: rank
  };
});
