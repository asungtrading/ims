/* pur-calc.js — 발주 추천 셈 (pc v1 · 2026-12-30 · 대화 Claude · mcp-purch-2b)
   한 파일을 화면(purchasing.html)과 커넥터(EF ims-mcp)가 함께 쓴다 — 두 곳의 숫자가 갈리지 않게. DOM · 네트워크 · 시계를 읽지 않는다(오늘은 재료의 today · 토론토 날짜).
   EF 쪽은 asung-wms/supabase/functions/_shared/pur-calc.js 에 바이트 그대로 둔다(md5 로 묶는다) — 고칠 때는 두 레포를 함께.
   mode 'old' = pur v6 까지의 셈 그대로(견줌표가 쓴다) · mode 'new' = 판정 2284 · 2285 · 2286:
     2284  이동 중인 트랜스퍼는 받는 지점에 이미 있는 것으로 보고 뺀다 · 주문 중(oo)은 PO 만이라 it 를 빼지 않는다
     2285  계절 = 작년 다음 철 ÷ 작년 이맘때(둘 다 SEASON_MIN 개 이상일 때만 · 아니면 1) — 옛 셈은 지난 90 일 ÷ 작년 다음 철이라 거꾸로였다
     2286  열린 백오더를 날짜와 상관없이 모두 더한다(가용은 백오더를 빼지 않은 값이다)
     그리고  옛 SKU → 새 SKU 이음은 날짜끼리 더한다(옛 셈은 배열 순번) · 영업일의 오늘은 토론토
   mode 'rate' = 'new' + 하루 판매량을 바꾼 것(adu-0 · stockdays-1 실측 · 2026-12-30):
     하루 판매량 = 앞 90 일 판매 ÷ 그중 물건이 있던 날(두 창고 가운데 하나라도 · 적어도 STOCK_FLOOR 일로 나눈다 · 날 수를 모르거나 0 이면 90)
     까닭: 'old' · 'new' 의 일판매량은 영업일 하루 값인데 달력 날(coverDays)을 곱해 높게 나왔다. 많이 팔리는 쪽은 큰 판매를 깎는 식과 상쇄돼 가려졌다
     flat: true 면 계절 · 추세를 곱하지 않는다(사람이 직접 넣은 보정값은 그대로 곱한다 · 자동값은 seaAuto · trdAuto 로 참고만)
   ⭐ 화면 · 커넥터의 기본 = mode 'rate' + flat(판정 2292 · Caleb 2026-12-30 14:51 「좋아 ㄴ으로 가자」) · fewDays = 물건이 있던 날이 FEW_DAYS 일 미만이라 사람이 확인할 줄 */
(function (root) {
'use strict';
const VERSION = 'pc v5', SEASON_MIN = 30, ADJ_CAP = 1.2, STOCK_FLOOR = 14, FEW_DAYS = 30;
const num = v => (v === null || v === undefined || v === '') ? 0 : (parseFloat(v) || 0);

function winsorize(days, pct=0.95) {
  if(!days||days.length<4) return days;
  const sorted = [...days].sort((a,b)=>a-b);
  const hi = sorted[Math.floor(sorted.length*pct)];
  const lo = sorted[Math.floor(sorted.length*(1-pct))];
  return days.map(v => Math.min(Math.max(v, lo), hi));
}

function imputeStockouts(days) {
  if(!days||!days.length) return {values:days, flags:[]};
  const values = [...days];
  const flags = new Array(days.length).fill(0);
  for(let i=0; i<values.length; i++){
    if(values[i] === 0){
      // 직전 14일 비영 값의 중앙값으로 대체 (평균보다 이상치에 강건)
      const prev = values.slice(Math.max(0,i-14),i).filter(v=>v>0).sort((a,b)=>a-b);
      if(prev.length > 0){
        values[i] = prev[Math.floor(prev.length/2)];
        flags[i] = 1;  // 품절 보정 발생
      }
      // prev가 없으면 0 유지 (진짜 비수요 제품)
    }
  }
  return {values, flags};
}

function calcHuberADU(days, delta=1.345, maxIter=30, tol=1e-5) {
  if(!days||!days.length) return 0;
  // 초기값: 중앙값
  const sorted = [...days].sort((a,b)=>a-b);
  const n = sorted.length;
  let mu = n%2 ? sorted[(n-1)/2] : (sorted[n/2-1]+sorted[n/2])/2;
  // scale: MAD × 1.4826 (정규분포 가정하 sigma의 일관추정량)
  const absDev = sorted.map(v=>Math.abs(v-mu)).sort((a,b)=>a-b);
  const mad = absDev[Math.floor(n/2)];
  const scale = Math.max(mad * 1.4826, 1e-6);
  // IRLS 반복
  for(let it=0; it<maxIter; it++){
    let wSum=0, wTot=0;
    for(let i=0; i<n; i++){
      const r = days[i] - mu;
      const u = Math.abs(r)/scale;
      // Huber ψ-가중치: |u|<=δ 이면 1, 초과시 δ/|u|
      const w = u <= delta ? 1 : delta/Math.max(u, 1e-9);
      wSum += days[i]*w;
      wTot += w;
    }
    const newMu = wTot>0 ? wSum/wTot : mu;
    if(Math.abs(newMu - mu) < tol){ mu = newMu; break; }
    mu = newMu;
  }
  return Math.max(0, mu);  // ADU 음수 방지
}

function calcHuberRegression(days, delta=1.345, lambda=0.1, maxIter=30, tol=1e-5) {
  const n = days ? days.length : 0;
  if(n < 4) return {slope:0, intercept:n?days.reduce((a,b)=>a+b,0)/n:0};
  // OLS 초기값 (L2 릿지 포함)
  const ts = days.map((_,i)=>i);
  const tMean = (n-1)/2;
  const yMean = days.reduce((a,b)=>a+b,0)/n;
  let sxy=0, sxx=0;
  for(let i=0;i<n;i++){ sxy += (ts[i]-tMean)*(days[i]-yMean); sxx += (ts[i]-tMean)**2; }
  // 릿지: β1 = Σ(x-x̄)(y-ȳ) / (Σ(x-x̄)² + λ·n)
  let slope = sxy / (sxx + lambda * n);
  let intercept = yMean - slope * tMean;
  // scale 초기화: OLS 잔차 MAD
  const res0 = days.map((y,i) => y - (intercept + slope*ts[i])).map(Math.abs).sort((a,b)=>a-b);
  const scale = Math.max(res0[Math.floor(n/2)] * 1.4826, 1e-6);
  // IRLS
  for(let it=0; it<maxIter; it++){
    let sw=0, swx=0, swy=0, swxx=0, swxy=0;
    for(let i=0;i<n;i++){
      const pred = intercept + slope*ts[i];
      const r = days[i] - pred;
      const u = Math.abs(r)/scale;
      const w = u <= delta ? 1 : delta/Math.max(u, 1e-9);
      sw  += w;
      swx += w*ts[i];
      swy += w*days[i];
      swxx+= w*ts[i]*ts[i];
      swxy+= w*ts[i]*days[i];
    }
    // 가중 릿지 정규방정식: (X'WX + λI)β = X'Wy
    // 2×2 폐식해: a·b - c² + λ 대각 추가
    const a = sw + lambda;      // Σw + λ (절편 규제는 약하게 λ)
    const b = swxx + lambda;    // Σw·t² + λ
    const c = swx;              // Σw·t
    const det = a*b - c*c;
    if(Math.abs(det) < 1e-12) break;
    const newIntercept = (b*swy - c*swxy)/det;
    const newSlope     = (a*swxy - c*swy)/det;
    if(Math.abs(newSlope-slope)<tol && Math.abs(newIntercept-intercept)<tol){
      slope = newSlope; intercept = newIntercept; break;
    }
    slope = newSlope; intercept = newIntercept;
  }
  return {slope, intercept};
}

function calcWMAWeighted(days, w1, w2, w3) {
  if(!days||!days.length) return 0;
  const n = days.length;
  const seg = Math.floor(n/3)||1;
  let wSum=0, wTot=0;
  days.forEach((v,i)=>{
    const w = i >= n-seg ? w1 : i >= n-seg*2 ? w2 : w3;
    wSum += v*w; wTot += w;
  });
  return wTot>0 ? wSum/wTot : 0;
}

function calcSafetyStock(days, lt, adu, ltSigma=0) {
  if(!days||days.length<7) return 0;
  // 극단값 제외: 상위 10% winsorize 후 최댓값/평균 산출
  const winsorized = winsorize(days, 0.90);
  const maxDay = Math.max(...winsorized);
  const avgDay = winsorized.reduce((a,b)=>a+b,0) / winsorized.length;
  const ss_demand = Math.max(0, (maxDay - avgDay) * lt);

  // CV(변동계수) 계산: 원본 데이터 기준
  const mean = days.reduce((a,b)=>a+b,0) / days.length;
  if(mean <= 0) return 0;
  const sigma = Math.sqrt(days.reduce((a,b)=>a+(b-mean)**2,0) / days.length);
  const cv = sigma / mean;

  // 들쑥날쑥 제품 (CV > 0.7): ADU × LT × 0.7 으로 상한 캡
  const effectiveAdu = (adu && adu > 0) ? adu : avgDay;
  const ss_cap = cv > 0.5 ? effectiveAdu * lt * 0.7 : Infinity;
  const ss_base = Math.min(ss_demand, ss_cap);

  // LT 변동성 항: Z × ADU × σ_lt  (σ_lt > 0인 경우만 가산)
  // 수요가 일정해도 납기가 불규칙하면 ADU × σ_lt 만큼 추가 버퍼 필요
  const Z = 1.65; // 95% 서비스 레벨
  const ss_lt = (ltSigma > 0 && effectiveAdu > 0)
    ? Z * effectiveAdu * ltSigma
    : 0;

  return Math.round(ss_base + ss_lt);
}

function calcEaster(y) {
  const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4;
  const f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3);
  const h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4;
  const l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451);
  return new Date(y,Math.floor((h+l-7*m+114)/31)-1,((h+l-7*m+114)%31)+1);
}

function nthWeekday(y,mo,wd,nth){ // wd: 0=Sun…6=Sat
  const d=new Date(y,mo-1,1); let n=0;
  while(n<nth){ if(d.getDay()===wd)n++; if(n<nth)d.setDate(d.getDate()+1); }
  return d.getDate();
}

function isCanadianHoliday(date) {
  const y=date.getFullYear(),m=date.getMonth()+1,d=date.getDate();
  if(m===1&&d===1) return true;                                    // New Year's Day
  if(m===2&&d===nthWeekday(y,2,1,3)) return true;                  // Family Day (3rd Mon Feb)
  const easter=calcEaster(y);
  const gf=new Date(easter); gf.setDate(gf.getDate()-2);
  if(m===gf.getMonth()+1&&d===gf.getDate()) return true;           // Good Friday
  if(m===5){                                                        // Victoria Day (last Mon before May 25)
    const vm=new Date(y,4,24); while(vm.getDay()!==1)vm.setDate(vm.getDate()-1);
    if(d===vm.getDate()) return true;
  }
  if(m===7&&d===1) return true;                                    // Canada Day
  if(m===7&&d===2&&new Date(y,6,1).getDay()===0) return true;      // Canada Day observed
  if(m===9&&d===nthWeekday(y,9,1,1)) return true;                  // Labour Day (1st Mon Sep)
  if(m===10&&d===nthWeekday(y,10,1,2)) return true;                // Thanksgiving (2nd Mon Oct)
  if(m===11&&d===11) return true;                                  // Remembrance Day
  if(m===12&&d===25) return true;                                  // Christmas
  if(m===12&&d===26) return true;                                  // Boxing Day
  return false;
}

// 지난 n 일의 영업일 — today = 'YYYY-MM-DD'
function workingDays(n, today) {
  const p = String(today).split('-').map(Number), t = new Date(p[0], p[1] - 1, p[2]);
  let count = 0;
  for (let i = 1; i <= n; i++) {
    const d = new Date(t); d.setDate(t.getDate() - i);
    const dow = d.getDay();
    if (dow !== 0 && dow !== 6 && !isCanadianHoliday(d)) count++;
  }
  return count;
}

function abcOf(data, thresholds, sku) {
  const sd = data[sku];
  if (!sd || !sd.adu || !thresholds) return 'C';
  return sd.adu >= thresholds.a ? 'A' : sd.adu >= thresholds.b ? 'B' : 'C';
}

/* 판매 재료 → SKU 마다 { adu, sea, trd, adj, days, linkedFrom, orderAdu, lySame, lyNext } 와 ABC 문턱
   mat = { daily:[{sku, sale_date, qty}], sea:[{sku, qty_ly}](old), season:[{sku, ly_same, ly_next}](new), orderAdu:{sku:…}, links:[{oldSku, newSku}] } */
function prepare(mat, mode) {
  const isNew = mode !== 'old', isRate = mode === 'rate', inDays = Object.assign({}, mat.instock || {}), daily = {}, links = {}, data = {};
  (mat.links || []).forEach(l => { (links[l.newSku] = links[l.newSku] || []).push(l.oldSku); });
  const sum = (o, k, v) => { o[k] = (o[k] || 0) + v; };
  const seaMap = {}, same = {}, next = {};
  if (isNew) {
    const by = {};
    (mat.daily || []).forEach(r => { const m = by[r.sku] = by[r.sku] || {}; sum(m, String(r.sale_date).slice(0, 10), num(r.qty)); });
    Object.keys(links).forEach(nw => links[nw].forEach(old => { if (!by[old]) return; const m = by[nw] = by[nw] || {}; Object.keys(by[old]).forEach(d => sum(m, d, by[old][d])); }));
    Object.keys(by).forEach(k => { daily[k] = Object.keys(by[k]).sort().map(d => by[k][d]); });
    (mat.season || []).forEach(r => { same[r.sku] = num(r.ly_same); next[r.sku] = num(r.ly_next); });
    Object.keys(links).forEach(nw => links[nw].forEach(old => { if (same[old]) sum(same, nw, same[old]); if (next[old]) sum(next, nw, next[old]); }));
  } else {
    (mat.daily || []).forEach(r => { (daily[r.sku] = daily[r.sku] || []).push(num(r.qty)); });
    (mat.sea || []).forEach(r => { seaMap[r.sku] = num(r.qty_ly); });
    Object.keys(links).forEach(nw => links[nw].forEach(old => {
      if (daily[old] && daily[old].length) {
        const o = daily[old], c = daily[nw] || [], m = [];
        for (let i = 0; i < Math.max(o.length, c.length); i++) m.push((c[i] || 0) + (o[i] || 0));
        daily[nw] = m;
      }
      if (seaMap[old]) sum(seaMap, nw, seaMap[old]);
    }));
  }
  if (isRate) Object.keys(links).forEach(nw => links[nw].forEach(old => { if (inDays[old] !== undefined) inDays[nw] = Math.min(90, num(inDays[nw]) + num(inDays[old])); }));   // 이은 SKU: 옛것이 있던 날도 물건이 있던 날
  Object.keys(mat.orderAdu || {}).forEach(sku => { data[sku] = { adu: 0, sea: 1, trd: 1, adj: 1, days: [], orderAdu: mat.orderAdu[sku] }; });
  Object.keys(daily).forEach(sku => {
    const days = daily[sku]; if (!days.length) return;
    const cleaned = winsorize(imputeStockouts(days).values, 0.95), adu = calcHuberADU(cleaned);
    let sea = 1;
    if (isNew) { const a = same[sku] || 0, b = next[sku] || 0; if (a >= SEASON_MIN && b >= SEASON_MIN) sea = Math.min(2.0, Math.max(0.5, b / a)); }
    else { const cur = winsorize(days, 0.95).reduce((x, y) => x + y, 0), ly = seaMap[sku] || 0; sea = ly > 0 ? Math.min(2.0, Math.max(0.5, cur / ly)) : 1; }
    const trd = Math.min(1.5, Math.max(0.7, 1 + calcHuberRegression(cleaned, 1.345, 0.1).slope * 30 / Math.max(0.01, adu)));
    data[sku] = Object.assign({}, data[sku], { adu, sea, trd, adj: sea * trd, days, linkedFrom: links[sku] || [] });
    if (isNew) { data[sku].lySame = same[sku] || 0; data[sku].lyNext = next[sku] || 0; }
    if (isRate) { const sold = days.reduce((x, y) => x + y, 0), d = inDays[sku]; data[sku].sold = sold; data[sku].inDays = d; data[sku].rate = Math.max(0, sold) / (d > 0 ? Math.max(STOCK_FLOOR, d) : 90); }
  });
  const adus = Object.keys(data).map(k => data[k].adu).filter(v => v > 0).sort((a, b) => b - a);
  return { mode: isRate ? 'rate' : isNew ? 'new' : 'old', data, thresholds: adus.length ? { a: adus[Math.floor(adus.length * 0.2)] || 0, b: adus[Math.floor(adus.length * 0.5)] || 0 } : null };
}

/* 한 SKU 의 추천 줄
   c = { prep, sku, stock:{toronto:{avail,qoh,alloc,oo,it}, edmonton:{…}}, branch:'toronto'|'edmonton'|그 밖=합, set:{lt,tg,cycle,ltSigma}, weights:{w1,w2,w3}, supOv:{sea,trd}, skuOv:{sea,trd},
         bo:{bo0_30,…}(화면의 나이별 칸 · old 셈), boOpen:{tor,edm}(new 셈), wd90, ready, cap } */
function row(c) {
  const isNew = c.prep.mode !== 'old', isRate = c.prep.mode === 'rate', tor = (c.stock && c.stock.toronto) || {}, edm = (c.stock && c.stock.edmonton) || {}, br = c.branch, ready = c.ready !== false;
  const bv = f => br === 'toronto' ? (tor[f] ?? 0) : br === 'edmonton' ? (edm[f] ?? 0) : (tor[f] ?? 0) + (edm[f] ?? 0);
  const avail = bv('avail'), qoh = bv('qoh'), alloc = bv('alloc');
  const torOO = tor.oo ?? 0, edmOO = edm.oo ?? 0, edmIT = edm.it ?? 0;
  let inTrans, onOrder, extOO, coming;
  if (isNew) { extOO = bv('oo'); inTrans = bv('it'); onOrder = torOO + edmOO; coming = extOO + inTrans; }
  else { const s = Math.max(0, edmOO - edmIT); inTrans = edmIT; onOrder = torOO + s; extOO = br === 'toronto' ? torOO : br === 'edmonton' ? s : torOO + s; coming = extOO; }
  const { lt, tg, cycle } = c.set, ltSigma = c.set.ltSigma || 0, sd = c.prep.data[c.sku], days = (sd && sd.days) || [], abc = abcOf(c.prep.data, c.prep.thresholds, c.sku);
  let w1 = c.weights.w1 || 3, w2 = c.weights.w2 || 2, w3 = c.weights.w3 || 1;
  if (abc === 'A') { w1 = Math.min(10, w1 * 2); w3 = 1; } else if (abc === 'C') w3 = Math.max(w2, w3);
  let adu = 0;
  if (isRate) adu = (sd && sd.rate) || 0;
  else if (days.length > 0) { const w = winsorize(days, 0.95); adu = (calcHuberADU(w) * 0.7 + calcWMAWeighted(w, w1, w2, w3) * 0.3) * Math.min(1, days.length / (c.wd90 || 64)); }
  const sea = sd?.sea ?? 1, trd = sd?.trd ?? 1, so = c.supOv || {}, ko = c.skuOv || {};
  const finalSea = ko.sea ?? so.sea ?? (c.flat ? 1 : sea), finalTrd = ko.trd ?? so.trd ?? (c.flat ? 1 : trd), adj = Math.min(c.cap || ADJ_CAP, finalSea * finalTrd);
  const ss = ready ? calcSafetyStock(days, lt, adu, ltSigma) : 0;
  const boData = (ready && c.bo) || { bo0_30: 0, bo30_60: 0, bo60_90: 0, total: 0 };
  let bo = 0;
  if (ready) { if (isNew) { const o = c.boOpen || {}; bo = br === 'toronto' ? num(o.tor) : br === 'edmonton' ? num(o.edm) : num(o.tor) + num(o.edm); } else bo = Math.max(0, (boData.bo0_30 || 0) - Math.max(0, tor.avail ?? 0)); }
  const coverDays = Math.max(tg, lt + cycle), maxStock = ready && adu > 0 ? Math.round(adu * coverDays * adj + ss) : null;
  // new: 판매 이력이 없어도 손님이 기다리는 백오더는 사야 한다(old 는 일판매량이 0 이면 추천이 비었다)
  const base = maxStock !== null ? maxStock : (isNew && ready && bo > 0 ? 0 : null);
  const recRaw = base !== null ? base - avail - coming + bo : null, rec = recRaw !== null ? Math.max(0, recRaw) : null;
  const r2 = v => Math.round(v * 100) / 100, od = (sd && sd.orderAdu) || null;
  return { adu: r2(adu), orderAdu: od ? r2(od.adu) : null, orderAduData: od, sea: r2(finalSea), trd: r2(finalTrd), adj: r2(adj), seaAuto: r2(sea), trdAuto: r2(trd),
    seaOv: ko.sea ?? so.sea ?? null, trdOv: ko.trd ?? so.trd ?? null, ss, avail, qoh, alloc, onOrder, inTrans, extOO, bo, boData, rec,
    rop: adu > 0 ? Math.round(adu * coverDays + ss) : null, cov: adu > 0 ? Math.round(isNew ? avail / adu : (avail / adu) / ((c.wd90 || 64) / 90)) : 9999,   // rate 의 일판매량은 달력 하루 값이라 그대로 나눈다
     lt, tg, cycle, ltSigma, abc,
    sold: isRate ? (sd ? sd.sold : 0) || 0 : undefined, inDays: isRate && sd ? sd.inDays : undefined, fewDays: !!(isRate && sd && sd.sold > 0 && sd.inDays > 0 && sd.inDays < FEW_DAYS), flat: !!c.flat, sufficient: recRaw !== null && recRaw <= 0, wmaWeights: { w1, w2, w3 }, _ov: null };
}

/* 품절 전 수요 기준(판정 2288) — r = row() 의 new 답 · x = pur_stockout_ref 의 한 줄(같은 지점)
   대상: 가용 ≤ 0 이고 최근 판매(일판매량 × 90)가 작년 이맘때의 절반 아래(또는 최근 판매 없음). 낼 것이 없으면 null
   수량 = 품절 전 수요 하루(ref_qty ÷ 90) × 채울 일수 + 백오더 − 가용 − 오는 것 · 추천보다 많을 때만 낸다(추천에 더하지 않는다 — 부르는 쪽이 사람에게 보인다) */
/* 어느 지점의 줄을 쓰나 — ref = { toronto:{sku:줄}, edmonton:{…}, all:{…} }
   합산: 토론토가 먼저 품절되면 전체 판매가 그때부터 무너진다. 두 창고 합이 0 이 된 날을 기준으로 흐름을 재면 이미 무너진 판매를 재게 된다(12-30 실측: 한 제품이 토론토 기준 84% · 합산 기준 5%)
         ⇒ 토론토 줄의 품절일 · 흐름을 쓰고, 토론토 줄로 견줄 수 없을 때만 합산 줄 · 새 백오더는 두 창고 합 */
function refPick(ref, sku, branch) {
  if (!ref) return null;
  const at = b => (ref[b] && ref[b][sku]) || null;
  if (branch !== 'all') return at(branch);
  const t = at('toronto'), a = at('all'), e = at('edmonton'), x = t && t.judge === 'ok' ? t : a && a.judge === 'ok' ? a : t || a;
  return x ? Object.assign({}, x, { new_bo_30: a ? a.new_bo_30 : num(t && t.new_bo_30) + num(e && e.new_bo_30) }) : null;
}
function refRow(r, x) {
  if (!x || x.out_since_src === 'on_hand' || (r.avail > 0 && x.branch !== 'toronto')) return null;   // 합산에서 토론토 줄을 쓸 때는 에드먼턴에 조금 남아 있어도 본다(가용은 수량에서 뺀다)
  const recent = r.sold !== undefined ? r.sold : r.adu * 90;   // 'rate' 의 하루 판매량은 품절된 날을 뺀 값이라 실제로 팔린 수로 본다
  if (recent > 0 && !(num(x.ly_same) >= SEASON_MIN && recent < num(x.ly_same) * 0.5)) return null;
  if (x.judge !== 'ok' || x.ref_qty === null || x.ref_qty === undefined) return { state: 'review', ref: x };
  const coverDays = Math.max(r.tg, r.lt + r.cycle), perDay = num(x.ref_qty) / 90, coming = r.extOO + r.inTrans, qty = Math.max(0, Math.round(perDay * coverDays + r.bo - r.avail - coming));
  return qty > (r.rec || 0) ? { state: 'ok', qty, perDay, coverDays, coming, ref: x } : null;
}

root.PurCalc = { VERSION, SEASON_MIN, ADJ_CAP, STOCK_FLOOR, FEW_DAYS, winsorize, imputeStockouts, calcHuberADU, calcHuberRegression, calcWMAWeighted, calcSafetyStock, workingDays, abcOf, prepare, row, refPick, refRow };
})(typeof globalThis !== 'undefined' ? globalThis : this);
