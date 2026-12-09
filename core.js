var Jyotish = (function (A) {
  var R = Math.PI / 180;
  var norm = function (x) { x %= 360; return x < 0 ? x + 360 : x; };
  var NAK_DY = { Ketu: 7, Venus: 20, Sun: 6, Moon: 10, Mars: 7, Rahu: 18, Jupiter: 16, Saturn: 19, Mercury: 17 };
  var DL = ['Ketu', 'Venus', 'Sun', 'Moon', 'Mars', 'Rahu', 'Jupiter', 'Saturn', 'Mercury'];
  var YEAR = 365.25 * 86400000;
  function ayan(t) {
    var T = t.tt / 36525;
    return 23.85709235172507 + 1.3968879573368689 * T + 0.00030709105543503504 * T * T + 3.19199e-9 * T * T * T;
  }
  function ectLon(body, t) {
    var v = A.GeoVector(body, t, true);
    var w = A.RotateVector(A.Rotation_EQJ_ECT(t), v);
    return norm(Math.atan2(w.y, w.x) / R);
  }
  function positions(date, lat, lon) {
    var t = A.MakeTime(date);
    var tilt = A.e_tilt(t);
    var dpsi = tilt.dpsi / 3600;
    var a = ayan(t);
    var off = a + dpsi;
    var out = {};
    var dt = 1 / 24;
    var t2 = A.MakeTime(new Date(date.getTime() + 3600000));
    ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn'].forEach(function (b) {
      var l1 = b === 'Moon' ? A.EclipticGeoMoon(t).lon : ectLon(b, t);
      var l2 = b === 'Moon' ? A.EclipticGeoMoon(t2).lon : ectLon(b, t2);
      var sp = ((l2 - l1 + 540) % 360) - 180;
      out[b] = { lon: norm(l1 - off), speed: sp / dt };
    });
    var T = t.tt / 36525;
    var node = 125.04452 - 1934.136261 * T + 0.0020708 * T * T + T * T * T / 450000;
    out.Rahu = { lon: norm(node - a), speed: -0.053 };
    out.Ketu = { lon: norm(node - a + 180), speed: -0.053 };
    out.Lagna = { lon: ascendant(t, lat, lon, tilt, off), speed: 0 };
    return out;
  }
  function ascendant(t, lat, lon, tilt, off) {
    tilt = tilt || A.e_tilt(t);
    if (off === undefined) off = ayan(t) + tilt.dpsi / 3600;
    var ramc = norm(A.SiderealTime(t) * 15 + lon) * R;
    var e = tilt.tobl * R, f = lat * R;
    var asc = Math.atan2(Math.cos(ramc), -(Math.sin(ramc) * Math.cos(e) + Math.tan(f) * Math.sin(e))) / R;
    return norm(asc - off);
  }
  function lagnaWindow(date, lat, lon) {
    var s0 = Math.floor(ascendant(A.MakeTime(date), lat, lon) / 30);
    var find = function (dir) {
      for (var m = 1; m <= 240; m++) {
        var d = new Date(date.getTime() + dir * m * 60000);
        if (Math.floor(ascendant(A.MakeTime(d), lat, lon) / 30) !== s0) return new Date(date.getTime() + dir * (m - 1) * 60000 + (dir > 0 ? 60000 : 0));
      }
      return null;
    };
    return { start: find(-1), end: find(1) };
  }
  function navamsa(lon) {
    var s = Math.floor(lon / 30), part = Math.floor((lon % 30) / (30 / 9));
    var first = [s, (s + 8) % 12, (s + 4) % 12][s % 3];
    return (first + part) % 12;
  }

  function varga(lon, n) {
    var s = Math.floor(lon / 30), d = lon % 30, p = Math.floor(d / (30 / n)), odd = s % 2 === 0, q = s % 3, el = s % 4;
    switch (n) {
      case 1: return s;
      case 2: return odd ? (d < 15 ? 4 : 3) : (d < 15 ? 3 : 4);
      case 3: return (s + 4 * p) % 12;
      case 4: return (s + 3 * p) % 12;
      case 7: return ((odd ? s : s + 6) + p) % 12;
      case 9: return navamsa(lon);
      case 10: return ((odd ? s : s + 8) + p) % 12;
      case 12: return (s + p) % 12;
      case 16: return ([0, 4, 8][q] + p) % 12;
      case 20: return ([0, 8, 4][q] + p) % 12;
      case 24: return ((odd ? 4 : 3) + p) % 12;
      case 27: return ([0, 3, 6, 9][el] + p) % 12;
      case 30:
        if (odd) return d < 5 ? 0 : d < 10 ? 10 : d < 18 ? 8 : d < 25 ? 2 : 6;
        return d < 5 ? 1 : d < 12 ? 5 : d < 20 ? 11 : d < 25 ? 9 : 7;
      case 40: return ((odd ? 0 : 6) + p) % 12;
      case 45: return ([0, 4, 8][q] + p) % 12;
      case 60: return (s + p) % 12;
    }
    return s;
  }
  function panchang(pos, birth, lat, lon) {
    var el = norm(pos.Moon.lon - pos.Sun.lon);
    var tithi = Math.floor(el / 12), yoga = Math.floor(norm(pos.Moon.lon + pos.Sun.lon) / (360 / 27)), k = Math.floor(el / 6);
    var ist = new Date(birth.getTime() + 19800000);
    var y = ist.getUTCFullYear(), m = ist.getUTCMonth(), d = ist.getUTCDate();
    var mid = new Date(Date.UTC(y, m, d) - 19800000);
    var rise = null;
    try { var r = A.SearchRiseSet(A.Body.Sun, new A.Observer(lat, lon, 0), +1, mid, 1); rise = r ? r.date : null; } catch (e) {}
    var wd = new Date(Date.UTC(y, m, d)).getUTCDay();
    if (rise && birth < rise) wd = (wd + 6) % 7;
    return { tithi: tithi, paksha: tithi < 15 ? 0 : 1, yoga: yoga, karana: k === 0 ? 10 : k >= 57 ? 7 + (k - 57) : (k - 1) % 7, vaar: wd, sunrise: rise };
  }

  function planetSid(body, date) {
    var t = A.MakeTime(date), a = ayan(t);
    if (body === 'Rahu' || body === 'Ketu') {
      var T = t.tt / 36525, node = 125.04452 - 1934.136261 * T + 0.0020708 * T * T + T * T * T / 450000;
      return norm(node - a + (body === 'Ketu' ? 180 : 0));
    }
    var l = body === 'Moon' ? A.EclipticGeoMoon(t).lon : ectLon(body, t);
    return norm(l - a - A.e_tilt(t).dpsi / 3600);
  }
  function nextChange(body, date, maxDays) {
    var s0 = Math.floor(planetSid(body, date) / 30), d = date.getTime(), step = body === 'Moon' ? 3600000 : 86400000;
    for (var i = 1; i < (maxDays || 1200) * 86400000 / step; i++) {
      var dd = new Date(d + i * step), s = Math.floor(planetSid(body, dd) / 30);
      if (s !== s0) return {date: dd, sign: s};
    }
    return null;
  }
  function nextEntry(body, sign, date, maxDays) {
    var d = date.getTime();
    for (var i = 0; i < (maxDays || 4400); i += 3) {
      var dd = new Date(d + i * 86400000);
      if (Math.floor(planetSid(body, dd) / 30) === sign) return dd;
    }
    return null;
  }
  function dashas(birth, moonLon) {
    var L = 360 / 27, n = Math.floor(moonLon / L), done = (moonLon % L) / L, i0 = n % 9;
    var start = birth.getTime() - done * NAK_DY[DL[i0]] * YEAR, list = [];
    for (var k = 0; k < 10; k++) {
      var lord = DL[(i0 + k) % 9], end = start + NAK_DY[lord] * YEAR, ads = [], as = start;
      var j0 = DL.indexOf(lord);
      for (var j = 0; j < 9; j++) {
        var al = DL[(j0 + j) % 9], ae = as + NAK_DY[lord] * NAK_DY[al] / 120 * YEAR;
        ads.push({ lord: al, start: new Date(as), end: new Date(ae) }); as = ae;
      }
      list.push({ lord: lord, start: new Date(Math.max(start, birth.getTime())), end: new Date(end), ads: ads });
      start = end;
    }
    return list;
  }
  function saturnSign(date) {
    var t = A.MakeTime(date);
    return Math.floor(norm(ectLon('Saturn', t) - ayan(t) - A.e_tilt(t).dpsi / 3600) / 30);
  }
  function sadeSati(moonSign, from) {
    var rel = function (d) { return (saturnSign(d) - moonSign + 12) % 12; };
    var inSS = function (r) { return r === 11 || r === 0 || r === 1; };
    var now = rel(from), step = 86400000 * 5, d = from.getTime(), lim = d + 40 * YEAR;
    if (inSS(now)) {
      while (d < lim && rel(new Date(d)) !== 2) d += step;
      return { active: true, phase: now === 11 ? 1 : now === 0 ? 2 : 3, until: new Date(d) };
    }
    while (d < lim && !inSS(rel(new Date(d)))) d += step;
    return { active: false, next: new Date(d) };
  }
  return { planetSid: planetSid, nextChange: nextChange, nextEntry: nextEntry, varga: varga, panchang: panchang, positions: positions, lagnaWindow: lagnaWindow, navamsa: navamsa, dashas: dashas, sadeSati: sadeSati, DL: DL };
})(typeof Astronomy !== 'undefined' ? Astronomy : require('astronomy-engine'));
if (typeof module !== 'undefined') module.exports = Jyotish;
