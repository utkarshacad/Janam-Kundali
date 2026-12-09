var Predict = (function () {
  return function (H) {
    var D = KD, J = Jyotish;
    var SIGN = H.SIGN, PN = H.PN, LORD = H.LORD, EXALT = H.EXALT, OWN = H.OWN, ORD = H.ORD, fmtMon = H.fmtMon, YR = 365.25 * 864e5;
    var SEVEN = ["Sun","Moon","Mars","Mercury","Jupiter","Venus","Saturn"], NINE = SEVEN.concat(["Rahu","Ketu"]);
    var name = function (k) { return PN[k][0]; };
    var hFrom = function (s, ref) { return (s - ref + 12) % 12 + 1; };
    var list = function (a) { return a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a[a.length - 1]; };

    function ashtak(R) {
      var refs = SEVEN.map(function (k) { return R.r[k].s; }).concat([R.lag]), bav = {}, sav = new Array(12).fill(0);
      SEVEN.forEach(function (P) {
        var b = new Array(12).fill(0);
        D.AV[P].forEach(function (houses, i) { houses.forEach(function (h) { b[(refs[i] + h - 1) % 12]++; }); });
        bav[P] = b; b.forEach(function (v, i) { sav[i] += v; });
      });
      return {bav: bav, sav: sav};
    }
    function dignity(k, s) {
      if (!(k in EXALT)) return "";
      if (s === EXALT[k]) return "exalted";
      if (s === (EXALT[k] + 6) % 12) return "debilitated";
      if (OWN[k].indexOf(s) >= 0) return "own sign";
      var L = LORD[s];
      return D.FRIEND[k].f.indexOf(L) >= 0 ? "friend's sign" : D.FRIEND[k].e.indexOf(L) >= 0 ? "enemy's sign" : "neutral sign";
    }
    function dPhrase(d) { return d === "exalted" ? "exalted, at full strength" : d === "debilitated" ? "debilitated, its weakest sign" : d === "own sign" ? "in its own sign, comfortable and strong" : d === "friend's sign" ? "in a friend's sign, well supported" : d === "enemy's sign" ? "in an enemy's sign, under some strain" : d ? "in a neutral sign" : ""; }
    function rules(R, k) { return (OWN[k] || []).map(function (s) { return hFrom(s, R.lag); }).sort(function (a, b) { return a - b; }); }
    function nbhanga(R, k) {
      var s = R.r[k].s; if (!(k in EXALT) || s !== (EXALT[k] + 6) % 12) return false;
      return [LORD[s], LORD[EXALT[k]]].some(function (x) { return [1, 4, 7, 10].indexOf(R.r[x].house) >= 0 || [1, 4, 7, 10].indexOf(hFrom(R.r[x].s, R.moonS)) >= 0; });
    }
    function yk(R, k) { var hs = rules(R, k); return k !== LORD[R.lag] && hs.some(function (h) { return [4, 7, 10].indexOf(h) >= 0; }) && hs.some(function (h) { return [5, 9].indexOf(h) >= 0; }); }
    function score(R, A, k, depth) {
      var x = R.r[k], h = x.house, sc = 0;
      if (k === "Rahu" || k === "Ketu") {
        sc += [3, 6, 11].indexOf(h) >= 0 ? 2 : [1, 4, 5, 7, 9, 10].indexOf(h) >= 0 ? 1 : [8, 12].indexOf(h) >= 0 ? -1 : 0;
        if (!depth) sc += Math.round(score(R, A, LORD[x.s], 1) / 2);
        if ((A.sav[x.s] || 0) >= 30) sc += 1; else if (A.sav[x.s] <= 24) sc -= 1;
        return sc;
      }
      var d = dignity(k, x.s);
      sc += {exalted: 2, "own sign": 2, "friend's sign": 1, "enemy's sign": -1, debilitated: -2}[d] || 0;
      if (nbhanga(R, k)) sc += 1;
      var hs = rules(R, k), dus = hs.every(function (q) { return [6, 8, 12].indexOf(q) >= 0; });
      if ([1, 4, 5, 7, 9, 10].indexOf(h) >= 0) sc += 1;
      else if (h === 11 || (h === 3 && ["Sun","Mars","Saturn"].indexOf(k) >= 0) || (h === 6 && ["Sun","Mars","Saturn"].indexOf(k) >= 0)) sc += 1;
      else if ([6, 8, 12].indexOf(h) >= 0) sc += hs.some(function (q) { return [6, 8, 12].indexOf(q) >= 0; }) ? 1 : -1;
      if (yk(R, k)) sc += 2; else if (hs.indexOf(5) >= 0 || hs.indexOf(9) >= 0) sc += 1;
      if (k === LORD[R.lag]) sc += 1;
      if (dus || (hs.indexOf(8) >= 0 && k !== LORD[R.lag])) sc -= 1;
      if (x.comb) sc -= 1;
      var b = A.bav[k][x.s]; if (b >= 5) sc += 1; else if (b <= 2) sc -= 1;
      return sc;
    }
    var TONE = [
      {min: 3, label: "A rising period", cls: "rise", line: "The chart backs this planet strongly, so its themes tend to open doors rather than close them."},
      {min: 1, label: "A mostly good period", cls: "good", line: "The planet is reasonably placed, so effort in its areas tends to pay off."},
      {min: -1, label: "A mixed period", cls: "mixed", line: "Its strengths and weaknesses roughly balance, so results depend on how consciously you use it."},
      {min: -99, label: "A testing period", cls: "test", line: "The planet is under strain in your chart, so this is a time to build patience and skill rather than expect easy wins. The lessons pay off later."}
    ];
    var tone = function (sc) { for (var i = 0; i < TONE.length; i++) if (sc >= TONE[i].min) return TONE[i]; };
    var age = function (R, d) { return Math.max(0, Math.floor((d - R.birth) / YR)); };

    function dashaReading(R, A, md, yogaList) {
      var k = md.lord, x = R.r[k], h = x.house, d = dignity(k, x.s), sc = score(R, A, k), T = tone(sc), K = D.KAR[k], P = [];
      P.push(name(k) + " stands for " + K.sig + ". In your chart it sits in your " + ORD(h) + " house, the house of " + D.HT[h] + ", in " + SIGN[x.s] + (d ? ", " + dPhrase(d) : "") + (x.retro && k !== "Rahu" && k !== "Ketu" ? ". It is also retrograde, so its gifts often arrive on a second attempt or after a delay" : "") + ". So these years turn the spotlight on the " + D.HS[h] + " side of your life.");
      if (k === "Rahu" || k === "Ketu") {
        var L = LORD[x.s], Lh = R.r[L].house;
        P.push(name(k) + " has no sign of its own, so it gives the results of " + name(L) + ", the lord of " + SIGN[x.s] + ". " + name(L) + " sits in your " + ORD(Lh) + " house of " + D.HS[Lh] + ", which colours this whole period. " + (k === "Rahu" ? "Rahu periods are rarely quiet: they bring hunger for more, new worlds and sudden turns, and they reward people who aim high but stay honest." : "Ketu periods turn the gaze inward: they cut away what no longer fits, sometimes abruptly, and reward depth over display."));
      } else {
        var hs = rules(R, k), extra = "";
        if (yk(R, k)) extra = " That makes " + name(k) + " your yogakaraka, the single most helpful planet for a " + SIGN[R.lag] + " Lagna, so tradition counts this among your best periods.";
        else if (k === LORD[R.lag]) extra = " As your Lagna lord it speaks for you personally, so this period is about your own growth and health.";
        else if (hs.indexOf(8) >= 0) extra = " Ruling the 8th, it can also bring sudden changes, research or dealings with other people's money.";
        else if (hs.every(function (q) { return [6, 8, 12].indexOf(q) >= 0; })) extra = " It rules only difficult houses, so some of its results come through effort, service or letting go.";
        P.push("It also rules your " + list(hs.map(ORD)) + " house" + (hs.length > 1 ? "s" : "") + ", so the themes of " + list(hs.map(function (q) { return D.HS[q]; })) + " are switched on too." + extra);
      }
      var cj = NINE.filter(function (q) { return q !== k && R.r[q].s === x.s && !((k === "Rahu" && q === "Ketu") || (k === "Ketu" && q === "Rahu")); });
      if (cj.length) P.push(name(k) + " shares its house with " + list(cj.map(name)) + ", so " + list(cj.map(function (q) { return D.KAR[q].theme; })) + " colour these years as well" + (cj.indexOf("Saturn") >= 0 ? ", with Shani adding delay but also staying power" : cj.indexOf("Jupiter") >= 0 ? ", with Guru adding protection and good counsel" : cj.indexOf("Rahu") >= 0 || cj.indexOf("Ketu") >= 0 ? ", with the nodes adding an unpredictable, karmic edge" : "") + ".");
      var bv = k in A.bav ? A.bav[k][x.s] : null;
      P.push(T.line + (bv !== null ? " " + name(k) + " has " + bv + " of 8 Ashtakavarga points where it stands, " + (bv >= 5 ? "a strong score that helps it deliver." : bv <= 2 ? "a low score, so results come slowly and ask for effort." : "an average score.") : " The sign it occupies has " + A.sav[x.s] + " Ashtakavarga points in total, " + (A.sav[x.s] >= 30 ? "which supports it well." : A.sav[x.s] <= 24 ? "which is low, so expect to work for results." : "about average.")));
      var ys = (yogaList || []).filter(function (y) { return y.detail.indexOf(PN[k][0]) >= 0; }).map(function (y) { return D.YOGAS[y.id][0]; });
      if (ys.length) P.push(name(k) + " takes part in your " + list(ys) + ", so expect those promises to show up most in this period.");
      return {title: name(k) + " mahadasha", hi: PN[k][1] + " महादशा", when: fmtMon(md.start) + " – " + fmtMon(md.end), ages: "ages " + age(R, md.start) + "–" + age(R, md.end), theme: "Years of " + K.theme, tone: T, paras: P, dos: [K.do, D.HDO[h]], watch: [K.watch, "Also keep an eye on " + D.HW[h] + "."], basis: name(k) + " in " + SIGN[x.s] + ", " + ORD(h) + " house" + (d ? ", " + d : "") + (bv !== null ? ", " + bv + "/8 points" : "") + "."};
    }
    function adLine(R, A, md, ad) {
      var k = ad.lord, x = R.r[k], h = x.house, rel = hFrom(x.s, R.r[md.lord].s), T = tone(score(R, A, k));
      var relT = k === md.lord ? "This opening sub-period gives the purest taste of the whole mahadasha." : rel === 1 ? name(k) + " shares a sign with " + name(md.lord) + ", so the two blend closely and amplify each other." : [1, 4, 7, 10, 5, 9].indexOf(rel) >= 0 ? name(k) + " sits " + ORD(rel) + " from " + name(md.lord) + ", an easy angle, so the two work together." : [6, 8, 12].indexOf(rel) >= 0 ? name(k) + " sits " + ORD(rel) + " from " + name(md.lord) + ", an awkward angle, so expect some friction or detours." : [2, 11].indexOf(rel) >= 0 ? name(k) + " sits " + ORD(rel) + " from " + name(md.lord) + ", which classical texts read as gains." : name(k) + " sits 3rd from " + name(md.lord) + ", which asks for effort and initiative.";
      var th = D.KAR[k].theme, Th = th.charAt(0).toUpperCase() + th.slice(1), i = md.ads.indexOf(ad) % 3;
      var open = [Th + " come to the front, played out through your " + ORD(h) + " house of " + D.HS[h] + ".", "The mood turns to " + th + ", with your " + ORD(h) + " house of " + D.HS[h] + " in the spotlight.", name(k) + " brings " + th + " into play, working through your " + ORD(h) + " house of " + D.HS[h] + "."][i];
      var adv = {rise: "A good window to act: ", good: "Worth using well: ", mixed: "Go steadily: ", test: "Go gently: "}[T.cls] + D.HDO[h].charAt(0).toLowerCase() + D.HDO[h].slice(1);
      return {lord: k, when: fmtMon(ad.start) + " – " + fmtMon(ad.end), tone: T, text: open + " " + relT + " " + adv};
    }
    function transits(R, A, now) {
      var out = [];
      ["Saturn", "Jupiter", "Rahu", "Ketu"].forEach(function (k) {
        var lon = J.planetSid(k, now), s = Math.floor(lon / 30), hL = hFrom(s, R.lag), hM = hFrom(s, R.moonS), nx = J.nextChange(k, now, 1300);
        var tbl = {Saturn: D.SAT_T, Jupiter: D.JUP_T, Rahu: D.RAHU_T, Ketu: D.KETU_T}[k];
        var good = D.GOOD_T[k].indexOf(hM) >= 0, b = k in A.bav ? A.bav[k][s] : null;
        var t = "Counted from your Moon, this transit " + tbl[hM] + ". In your own chart it moves through your " + ORD(hL) + " house of " + D.HT[hL] + ", so that is where you will feel it.";
        if (b !== null) t += " It has " + b + " of 8 Ashtakavarga points there, " + (b >= 5 ? "so its good side shows more." : b <= 3 ? "so expect more of its hard side." : "an average backing.");
        else t += " That sign holds " + A.sav[s] + " Ashtakavarga points, " + (A.sav[s] >= 30 ? "which softens it." : A.sav[s] <= 24 ? "which makes it heavier." : "about average.");
        out.push({k: k, s: s, hL: hL, hM: hM, good: good, text: t, until: nx ? "Until " + fmtMon(nx.date) + ", then " + SIGN[nx.sign] : ""});
      });
      return out;
    }
    function windows(R, lords, from, years, max) {
      var res = [], end = from.getTime() + years * YR;
      R.das.forEach(function (md) {
        md.ads.forEach(function (ad) {
          if (ad.end <= from || ad.start.getTime() > end) return;
          var a = lords.indexOf(ad.lord) >= 0, m = lords.indexOf(md.lord) >= 0;
          if (a) res.push({md: md.lord, ad: ad.lord, start: ad.start, end: ad.end, both: a && m});
        });
      });
      res.sort(function (x, y) { return (y.both - x.both) || (x.start - y.start); });
      return res.slice(0, max || 4).sort(function (x, y) { return x.start - y.start; });
    }
    var winText = function (R, w) { return name(w.md) + "–" + name(w.ad) + ", " + fmtMon(w.start > new Date() ? w.start : new Date()) + " to " + fmtMon(w.end) + " (age " + age(R, w.start > new Date() ? w.start : new Date()) + ")" + (w.both ? ", the strongest" : ""); };
    function area(R, A, h, extraLords) {
      var s = (R.lag + h - 1) % 12, L = LORD[s], occ = NINE.filter(function (k) { return R.r[k].house === h; });
      var sc = score(R, A, L) + (A.sav[s] >= 30 ? 1 : A.sav[s] <= 24 ? -1 : 0);
      occ.forEach(function (k) { sc += ["Jupiter", "Venus", "Mercury", "Moon"].indexOf(k) >= 0 ? 1 : (h === 6 || h === 3 || h === 11) ? 1 : -1; });
      return {s: s, L: L, occ: occ, sc: sc, lords: [L].concat(occ).concat(extraLords || [])};
    }
    function verdict(sc) { return sc >= 4 ? "Strong" : sc >= 2 ? "Good" : sc >= 0 ? "Mixed" : "Needs care"; }
    function lifeAreas(R, A, yogaList) {
      var now = new Date(), out = [], ids = (yogaList || []).map(function (y) { return y.id; });
      var c = area(R, A, 10, []), cl = R.r[c.L], d10 = J.varga(R.pos.Lagna.lon, 10), d10L = LORD[d10];
      var inf = [c.L].concat(c.occ).concat([d10L]).filter(function (k, i, a) { return a.indexOf(k) === i; }).slice(0, 3);
      var cp = ["Your 10th house of career is " + SIGN[c.s] + ", ruled by " + name(c.L) + ". " + name(c.L) + " sits in your " + ORD(cl.house) + " house in " + SIGN[cl.s] + (dignity(c.L, cl.s) ? ", " + dPhrase(dignity(c.L, cl.s)) : "") + ". " + D.CAREER[cl.house]];
      if (c.occ.length) cp.push(list(c.occ.map(name)) + (c.occ.length > 1 ? " sit" : " sits") + " in your 10th house itself, which adds " + list(c.occ.map(function (k) { return D.KAR[k].theme; })) + " to your working life.");
      cp.push("In the Dasamsa (D10), the career chart, the Lagna is " + SIGN[d10] + ", ruled by " + name(d10L) + ". The planets that shape your work most are " + list(inf.map(name)) + ", which point towards " + list(inf.map(function (k) { return D.FIELD2[k]; })) + ".");
      cp.push("Your 10th house holds " + A.sav[c.s] + " Ashtakavarga points (28 is average), " + (A.sav[c.s] >= 30 ? "so effort in your career is well rewarded." : A.sav[c.s] <= 24 ? "so career progress comes through persistence more than luck." : "a fair, steady score.") + (ids.some(function (i) { return ["raj", "amala", "ruchaka", "bhadra", "hamsa", "malavya", "shasha", "lakshmi"].indexOf(i) >= 0; }) ? " Your " + list((yogaList || []).filter(function (y) { return ["raj", "amala", "ruchaka", "bhadra", "hamsa", "malavya", "shasha", "lakshmi"].indexOf(y.id) >= 0; }).map(function (y) { return D.YOGAS[y.id][0]; }).filter(function (v, i, a) { return a.indexOf(v) === i; })) + " add weight to status and success." : ""));
      var cw = windows(R, c.lords.concat([d10L]), now, 15, 4);
      cp.unshift("In short: " + D.FIELD2[inf[0]] + " suit you best" + (cw.length ? ", and the " + name(cw[0].md) + "–" + name(cw[0].ad) + " period from " + fmtMon(cw[0].start > now ? cw[0].start : now) + " is a key window for a step up." : "."));
      out.push({id: "career", title: "Career", hi: "करियर", verdict: verdict(c.sc + (ids.indexOf("raj") >= 0 ? 1 : 0)), paras: cp, wins: cw.map(function (w) { return winText(R, w); }), basis: "10th lord " + name(c.L) + " in the " + ORD(cl.house) + "; D10 Lagna " + SIGN[d10] + "; " + A.sav[c.s] + " points in the 10th."});
      var m = area(R, A, 7, ["Venus"]), ml = R.r[m.L], v = R.r.Venus, d9 = J.varga(R.pos.Lagna.lon, 9), d9s7 = (d9 + 6) % 12, d9L = LORD[d9s7], ven9 = J.varga(R.pos.Venus.lon, 9);
      var jup7 = J.nextEntry("Jupiter", m.s, now, 4400);
      var mp = ["Your 7th house of marriage is " + SIGN[m.s] + ", ruled by " + name(m.L) + ", which sits in your " + ORD(ml.house) + " house" + (dignity(m.L, ml.s) ? ", " + dPhrase(dignity(m.L, ml.s)) : "") + ". " + D.MARRY[ml.house]];
      m.occ.forEach(function (k) { mp.push(D.IN7[k]); });
      mp.push("Shukra, the natural significator of love, is in " + SIGN[v.s] + " in your " + ORD(v.house) + " house" + (dignity("Venus", v.s) ? ", " + dPhrase(dignity("Venus", v.s)) : "") + ", and in " + SIGN[ven9] + " in the Navamsa" + (dignity("Venus", ven9) === "exalted" || dignity("Venus", ven9) === "own sign" ? ", where it is strong, a good sign for married happiness." : dignity("Venus", ven9) === "debilitated" ? ", where it is weak, so love needs patience and maturity." : "."));
      mp.push("In the Navamsa, the marriage chart, the 7th house is " + SIGN[d9s7] + ", ruled by " + name(d9L) + ". Tradition reads the spouse's nature from it: " + D.KAR[d9L].theme + ".");
      var manL = [1, 2, 4, 7, 8, 12].indexOf(R.r.Mars.house) >= 0;
      mp.push("Your 7th house holds " + A.sav[m.s] + " Ashtakavarga points. " + (manL ? "Mars sits in a manglik house from your Lagna, so matching with a similar chart is traditionally advised." : "There is no Mangal dosha from your Lagna."));
      var mwr = windows(R, [m.L, "Venus", d9L].concat(m.occ), now, 15, 4), mw = mwr.map(function (w) { return winText(R, w); });
      mp.unshift("In short: " + (function (t) { return t.charAt(0).toLowerCase() + t.slice(1); })(D.MARRY[ml.house].split(";")[0].split(",")[0].replace(/\.$/, "")) + (mwr.length ? ". The " + name(mwr[0].md) + "–" + name(mwr[0].ad) + " period" + (jup7 ? ", with Guru entering your 7th sign in " + fmtMon(jup7) : "") + ", is the next strong window for commitment." : "."));
      if (jup7) mw.push("Guru, the classic trigger for marriage, next enters your 7th house sign in " + fmtMon(jup7) + ".");
      out.push({id: "marriage", title: "Marriage and love", hi: "विवाह", verdict: verdict(m.sc + (dignity("Venus", v.s) === "debilitated" ? -1 : 0)), paras: mp, wins: mw, basis: "7th lord " + name(m.L) + " in the " + ORD(ml.house) + "; Shukra in the " + ORD(v.house) + "; D9 7th house " + SIGN[d9s7] + "; " + A.sav[m.s] + " points in the 7th."});
      var w2 = area(R, A, 2, []), w11 = area(R, A, 11, ["Jupiter"]), l2 = R.r[w2.L], l11 = R.r[w11.L], s12 = (R.lag + 11) % 12;
      var sunH = SEVEN.filter(function (k) { return J.varga(R.pos[k].lon, 2) === 4; }).length;
      var wp = ["Your 2nd house of savings is ruled by " + name(w2.L) + ", placed in your " + ORD(l2.house) + " house, so " + D.WEALTH[l2.house] + ". Your 11th house of income is ruled by " + name(w11.L) + ", in your " + ORD(l11.house) + " house, so " + D.WEALTH[l11.house] + "."];
      wp.push("A classic Ashtakavarga test compares income with spending: your 11th house has " + A.sav[w11.s] + " points and your 12th has " + A.sav[s12] + ". " + (A.sav[w11.s] > A.sav[s12] ? "Income outweighs spending, which tradition reads as the ability to save and grow wealth." : "Spending runs close to income, so wealth grows through conscious saving rather than on its own."));
      wp.push("Guru, the significator of wealth, is in " + SIGN[R.r.Jupiter.s] + (dignity("Jupiter", R.r.Jupiter.s) ? ", " + dPhrase(dignity("Jupiter", R.r.Jupiter.s)) : "") + ". In the Hora (D2) chart " + sunH + " of 7 planets fall in the Sun's hora, " + (sunH >= 4 ? "so money comes mostly through your own effort and enterprise." : "so money comes more through steady accumulation, family and others."));
      var wy = (yogaList || []).filter(function (y) { return ["dhana", "lakshmi", "chandramangal", "gaja", "malavya"].indexOf(y.id) >= 0; }).map(function (y) { return D.YOGAS[y.id][0]; });
      if (wy.length) wp.push("Your " + list(wy) + " " + (wy.length > 1 ? "are" : "is") + " a direct promise of wealth in the classical texts.");
      var ww = windows(R, [w2.L, w11.L, "Jupiter"], now, 15, 4);
      wp.unshift("In short: " + (A.sav[w11.s] > A.sav[s12] ? "a chart that earns more than it spends" : "a chart where saving needs discipline") + (sunH >= 4 ? ", with money made through your own effort" : ", with money built steadily over time") + (ww.length ? ". Wealth gets its biggest push in the " + name(ww[0].md) + "–" + name(ww[0].ad) + " period from " + fmtMon(ww[0].start > now ? ww[0].start : now) + "." : "."));
      out.push({id: "wealth", title: "Money and wealth", hi: "धन", verdict: verdict(Math.round((w2.sc + w11.sc) / 2) + (A.sav[w11.s] > A.sav[s12] ? 1 : -1) + (wy.length ? 1 : 0)), paras: wp, wins: ww.map(function (w) { return winText(R, w); }), basis: "2nd lord " + name(w2.L) + " in the " + ORD(l2.house) + "; 11th lord " + name(w11.L) + " in the " + ORD(l11.house) + "; 11th " + A.sav[w11.s] + " vs 12th " + A.sav[s12] + " points."});
      return out;
    }
    return {ashtak: ashtak, dashaReading: dashaReading, adLine: adLine, transits: transits, lifeAreas: lifeAreas, score: score, tone: tone};
  };
})();
