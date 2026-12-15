/* All distances are in metres, times in seconds and speeds in seconds/km. */
(function (root) {
  'use strict';
  function pace(text) {
    const m = /^(\d{1,2})[:：]([0-5]\d)$/.exec(String(text).trim());
    if (!m) return null;
    const n = +m[1] * 60 + +m[2];
    return n > 0 ? n : null;
  }
  function time(s) {
    if (!Number.isFinite(s) || s < 0) return '—';
    s = Math.round(s);
    const pad = n => String(n).padStart(2, '0');
    return (s >= 3600 ? Math.floor(s / 3600) + ':' : '') +
      pad(Math.floor(s / 60) % 60) + ':' + pad(s % 60);
  }
  function number(value, min, max) {
    const s = String(value).trim();
    if (!/^\d+(?:\.\d+)?$/.test(s)) return null;
    const n = Number(s);
    return n >= min && n <= max ? n : null;
  }
  function plan(fields) {
    const km = number(fields.km, 0.1, 100);
    const lap = number(fields.lap, 10, 20000);
    const target = pace(fields.pace);
    const fast = pace(fields.fast), slow = pace(fields.slow);
    if (!km || !Number.isInteger(km * 1000) && Math.abs(km*1000-Math.round(km*1000)) > 1e-6)
      return {error: '距离请填 0.1 到 100 公里，最多保留三位小数。'};
    if (!lap || !Number.isInteger(lap)) return {error: '每圈距离请填 10 到 20000 之间的整数米。'};
    if (!target) return {error: '目标配速按分和秒填写，例如 7:00，秒数小于 60。'};
    if ((String(fields.fast || '').trim() && !fast) || (String(fields.slow || '').trim() && !slow))
      return {error: '配速范围请按 5:30 这样的格式填写，没要求可留空。'};
    if (fast && slow && fast > slow) return {error:'最快配速每公里用时更短，请核对两端的顺序。'};
    const metres = Math.round(km*1000), count = Math.floor(metres / lap);
    const rest = metres % lap;
    const steps = [];
    const step = Math.max(1, Math.ceil(count/20));
    for (let i = step; i <= count; i += step)
      steps.push({metres:lap*i, lap:i, elapsed:target * lap*i/1000});
    if (count && count%step) steps.push({metres:lap*count,lap:count,elapsed:target*lap*count/1000});
    if (rest) steps.push({metres,lap:0,elapsed:km*target});
    const warning = fast && target < fast ? '目标快于所填范围，试试把每公里用时调长。'
      : slow && target > slow ? '目标慢于所填范围，请核对学校要求。' : '';
    return {metres, lap, count, rest, target, elapsed:km*target, split:lap*target/1000,
      minTime:fast ? km*fast : null, maxTime:slow ? km*slow : null, steps, warning};
  }
  function segment(a,b) { return Math.hypot(a.x-b.x,a.y-b.y); }
  function distance(points, scale, closed) {
    if (!Number.isFinite(scale) || scale <= 0 || points.length < 2) return null;
    let length = 0;
    for (let i=1; i<points.length; i++) length += segment(points[i-1],points[i]);
    if (closed && points.length>1) length += segment(points[0],points[points.length-1]);
    return Math.round(length*scale);
  }
  function calibration(points, metres) {
    const v = number(metres,1,50000);
    if (!v || points.length !== 2 || segment(points[0],points[1]) < 3) return null;
    return v/segment(points[0],points[1]);
  }
  function lapsLabel(data) {
    return data.error ? '—' : [data.count ? data.count+' 圈' : '', data.rest ? data.rest+' 米' : ''].filter(Boolean).join(' + ');
  }
  // Locations are image pixels. Use the same whole-metre length as the split
  // table so the marker and the displayed distance agree at every lap.
  function pathLocator(points, lap) {
    if (points.length < 2 || !Number.isFinite(lap) || lap <= 0) return null;
    const legs = [];
    let length = 0;
    for (let i = 0; i < points.length; i++) {
      const a = points[i], b = points[(i + 1) % points.length];
      const len = segment(a, b);
      if (!Number.isFinite(len)) return null;
      if (!len) continue;
      legs.push({a, b, start:length, end:length+len, len});
      length += len;
    }
    if (!length) return null;
    return metres => {
      if (!Number.isFinite(metres) || metres < 0) return null;
      const along = metres % lap * length / lap;
      let lo = 0, hi = legs.length - 1;
      while (lo < hi) {
        const mid = (lo + hi) >>> 1;
        if (legs[mid].end <= along) lo = mid + 1;
        else hi = mid;
      }
      const {a,b,start,len} = legs[lo];
      const f = (along - start) / len;
      return {x:a.x + (b.x - a.x)*f, y:a.y + (b.y - a.y)*f};
    };
  }
  const api={pace, time, plan, segment, distance, calibration, lapsLabel, pathLocator};
  if(typeof module==='object' && typeof module.exports==='object') module.exports=api;
  else root.RunMath=api;
})(typeof window!=='undefined'?window:globalThis);
