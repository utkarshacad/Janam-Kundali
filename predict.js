var Predict = (function () {
  return function (H) {
    var D = KDL, J = Jyotish;
    var SIGN = H.SIGN, PN = H.PN, LORD = H.LORD, EXALT = H.EXALT, OWN = H.OWN, ORD = H.ORD, fmtMon = H.fmtMon, YR = 365.25 * 864e5;
    var SEVEN = ["Sun","Moon","Mars","Mercury","Jupiter","Venus","Saturn"], NINE = SEVEN.concat(["Rahu","Ketu"]);
    var name = function (k) { return PN[k][LANG === "hi" ? 1 : 0]; };
    var OH = function (n) { return n + "वें"; };
    var DG = {exalted: "उच्च", debilitated: "नीच", "own sign": "स्वराशि", "friend's sign": "मित्र राशि", "enemy's sign": "शत्रु राशि", "neutral sign": "सम राशि"};
    var hFrom = function (s, ref) { return (s - ref + 12) % 12 + 1; };
    var list = function (a) { return a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + L(" and ", " और ") + a[a.length - 1]; };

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
    function dPhrase(d) {
      if (LANG === "hi") return d === "exalted" ? "उच्च का, पूरी ताकत में" : d === "debilitated" ? "नीच का, अपनी सबसे कमज़ोर राशि में" : d === "own sign" ? "अपनी ही राशि में, सहज और मज़बूत" : d === "friend's sign" ? "मित्र की राशि में, अच्छे सहारे के साथ" : d === "enemy's sign" ? "शत्रु की राशि में, कुछ दबाव में" : d ? "सम राशि में" : "";
      return d === "exalted" ? "exalted, at full strength" : d === "debilitated" ? "debilitated, its weakest sign" : d === "own sign" ? "in its own sign, comfortable and strong" : d === "friend's sign" ? "in a friend's sign, well supported" : d === "enemy's sign" ? "in an enemy's sign, under some strain" : d ? "in a neutral sign" : "";
    }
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
      {min: 3, cls: "rise", label: ["A rising period", "उन्नति का समय"], short: ["rising", "उन्नति"], line: ["The chart backs this planet strongly, so its themes tend to open doors rather than close them.", "कुंडली इस ग्रह का पूरा साथ देती है, इसलिए इसके विषय दरवाज़े बंद करने के बजाय खोलते हैं।"]},
      {min: 1, cls: "good", label: ["A mostly good period", "ज़्यादातर अच्छा समय"], short: ["mostly good", "अच्छा"], line: ["The planet is reasonably placed, so effort in its areas tends to pay off.", "ग्रह ठीक-ठाक स्थिति में है, इसलिए इसके क्षेत्रों में की गई मेहनत अक्सर रंग लाती है।"]},
      {min: -1, cls: "mixed", label: ["A mixed period", "मिला-जुला समय"], short: ["mixed", "मिला-जुला"], line: ["Its strengths and weaknesses roughly balance, so results depend on how consciously you use it.", "इसकी ताकत और कमज़ोरी लगभग बराबर हैं, इसलिए नतीजे इस पर निर्भर हैं कि आप इसे कितनी समझदारी से इस्तेमाल करते हैं।"]},
      {min: -99, cls: "test", label: ["A testing period", "परीक्षा का समय"], short: ["testing", "परीक्षा"], line: ["The planet is under strain in your chart, so this is a time to build patience and skill rather than expect easy wins. The lessons pay off later.", "आपकी कुंडली में यह ग्रह दबाव में है, इसलिए यह आसान जीत की उम्मीद का नहीं, धैर्य और हुनर बनाने का समय है। इसके सबक बाद में काम आते हैं।"]}
    ];
    var tone = function (sc) { for (var i = 0; i < TONE.length; i++) if (sc >= TONE[i].min) { var t = TONE[i], j = LANG === "hi" ? 1 : 0; return {cls: t.cls, label: t.label[j], short: t.short[j], line: t.line[j]}; } };
    var age = function (R, d) { return Math.max(0, Math.floor((d - R.birth) / YR)); };
    var dg = function (k, s) { var d = dignity(k, s); return d ? ", " + dPhrase(d) : ""; };

    function dashaReading(R, A, md, yogaList) {
      var k = md.lord, x = R.r[k], h = x.house, d = dignity(k, x.s), sc = score(R, A, k), T = tone(sc), K = D.KAR[k], P = [], nk = name(k);
      var retro = x.retro && k !== "Rahu" && k !== "Ketu";
      P.push(L(nk + " stands for " + K.sig + ". In your chart it sits in your " + ORD(h) + " house, the house of " + D.HT[h] + ", in " + SIGN[x.s] + dg(k, x.s) + (retro ? ". It is also retrograde, so its gifts often arrive on a second attempt or after a delay" : "") + ". So these years turn the spotlight on the " + D.HS[h] + " side of your life.",
        nk + " " + K.sig + " का कारक है। आपकी कुंडली में यह " + OH(h) + " भाव में है, जो " + D.HT[h] + " का भाव है, " + SIGN[x.s] + " राशि में" + dg(k, x.s) + (retro ? "। यह वक्री भी है, इसलिए इसके फल अक्सर दूसरी कोशिश में या कुछ देर से मिलते हैं" : "") + "। इसलिए ये साल आपके जीवन के " + D.HS[h] + " वाले पहलू पर रोशनी डालते हैं।"));
      if (k === "Rahu" || k === "Ketu") {
        var Lr = LORD[x.s], Lh = R.r[Lr].house;
        P.push(L(nk + " has no sign of its own, so it gives the results of " + name(Lr) + ", the lord of " + SIGN[x.s] + ". " + name(Lr) + " sits in your " + ORD(Lh) + " house of " + D.HS[Lh] + ", which colours this whole period. " + (k === "Rahu" ? "Rahu periods are rarely quiet: they bring hunger for more, new worlds and sudden turns, and they reward people who aim high but stay honest." : "Ketu periods turn the gaze inward: they cut away what no longer fits, sometimes abruptly, and reward depth over display."),
          nk + " की अपनी कोई राशि नहीं, इसलिए यह " + SIGN[x.s] + " के स्वामी " + name(Lr) + " जैसा फल देता है। " + name(Lr) + " आपके " + OH(Lh) + " भाव (" + D.HS[Lh] + ") में है, जो इस पूरी दशा का रंग तय करता है। " + (k === "Rahu" ? "राहु की दशा शायद ही शांत होती है: यह और ज़्यादा पाने की भूख, नई दुनिया और अचानक मोड़ लाती है, और उन्हें फल देती है जो ऊंचा लक्ष्य रखते हुए ईमानदार रहते हैं।" : "केतु की दशा नज़र भीतर की ओर मोड़ती है: जो अब ठीक नहीं बैठता उसे काट देती है, कभी-कभी अचानक, और दिखावे से ज़्यादा गहराई को फल देती है।")));
      } else {
        var hs = rules(R, k), extra = "";
        if (yk(R, k)) extra = L(" That makes " + nk + " your yogakaraka, the single most helpful planet for a " + SIGN[R.lag] + " Lagna, so tradition counts this among your best periods.", " इससे " + nk + " आपका योगकारक बनता है, " + SIGN[R.lag] + " लग्न के लिए सबसे मददगार ग्रह, इसलिए परंपरा इसे आपकी सबसे अच्छी दशाओं में गिनती है।");
        else if (k === LORD[R.lag]) extra = L(" As your Lagna lord it speaks for you personally, so this period is about your own growth and health.", " आपके लग्न का स्वामी होने से यह आपकी अपनी बात कहता है, इसलिए यह दशा आपकी अपनी उन्नति और सेहत के बारे में है।");
        else if (hs.indexOf(8) >= 0) extra = L(" Ruling the 8th, it can also bring sudden changes, research or dealings with other people's money.", " आठवें भाव का स्वामी होने से यह अचानक बदलाव, शोध या दूसरों के पैसे से जुड़े मामले भी ला सकता है।");
        else if (hs.every(function (q) { return [6, 8, 12].indexOf(q) >= 0; })) extra = L(" It rules only difficult houses, so some of its results come through effort, service or letting go.", " यह सिर्फ़ कठिन भावों का स्वामी है, इसलिए इसके कुछ फल मेहनत, सेवा या छोड़ देने से मिलते हैं।");
        var hsN = hs.map(function (q) { return D.HS[q]; });
        P.push(L("It also rules your " + list(hs.map(ORD)) + " house" + (hs.length > 1 ? "s" : "") + ", so the themes of " + list(hsN) + " are switched on too." + extra,
          "यह आपके " + list(hs.map(OH)) + " भाव का भी स्वामी है, इसलिए " + list(hsN) + " के विषय भी सक्रिय होते हैं।" + extra));
      }
      var cj = NINE.filter(function (q) { return q !== k && R.r[q].s === x.s && !((k === "Rahu" && q === "Ketu") || (k === "Ketu" && q === "Rahu")); });
      if (cj.length) {
        var th = list(cj.map(function (q) { return D.KAR[q].theme; })), sat = cj.indexOf("Saturn") >= 0, jup = cj.indexOf("Jupiter") >= 0, nod = cj.indexOf("Rahu") >= 0 || cj.indexOf("Ketu") >= 0;
        P.push(L(nk + " shares its house with " + list(cj.map(name)) + ", so " + th + " colour these years as well" + (sat ? ", with Shani adding delay but also staying power" : jup ? ", with Guru adding protection and good counsel" : nod ? ", with the nodes adding an unpredictable, karmic edge" : "") + ".",
          nk + " अपने भाव में " + list(cj.map(name)) + " के साथ है, इसलिए " + th + " भी इन सालों को रंगते हैं" + (sat ? "; शनि देरी के साथ टिके रहने की ताकत भी जोड़ता है" : jup ? "; गुरु रक्षा और अच्छी सलाह जोड़ता है" : nod ? "; राहु-केतु एक अनिश्चित, कर्म से जुड़ी धार जोड़ते हैं" : "") + "।"));
      }
      var bv = k in A.bav ? A.bav[k][x.s] : null, sv = A.sav[x.s];
      P.push(T.line + (bv !== null ? L(" " + nk + " has " + bv + " of 8 Ashtakavarga points where it stands, " + (bv >= 5 ? "a strong score that helps it deliver." : bv <= 2 ? "a low score, so results come slowly and ask for effort." : "an average score."),
          " जहां " + nk + " बैठा है वहां इसे अष्टकवर्ग के 8 में से " + bv + " अंक मिले हैं; " + (bv >= 5 ? "यह मज़बूत स्कोर इसे फल देने में मदद करता है।" : bv <= 2 ? "यह कम स्कोर है, इसलिए फल धीरे आते हैं और मेहनत मांगते हैं।" : "यह औसत स्कोर है।"))
        : L(" The sign it occupies has " + sv + " Ashtakavarga points in total, " + (sv >= 30 ? "which supports it well." : sv <= 24 ? "which is low, so expect to work for results." : "about average."),
          " जिस राशि में यह है उसे कुल " + sv + " अष्टकवर्ग अंक मिले हैं, " + (sv >= 30 ? "जो इसे अच्छा सहारा देते हैं।" : sv <= 24 ? "जो कम हैं, इसलिए नतीजों के लिए मेहनत करनी होगी।" : "लगभग औसत।"))));
      var ys = (yogaList || []).filter(function (y) { return y.detail.indexOf(nk) >= 0; }).map(function (y) { return D.YOGAS[y.id][0]; });
      if (ys.length) P.push(L(nk + " takes part in your " + list(ys) + ", so expect those promises to show up most in this period.", nk + " आपके " + list(ys) + " योग में शामिल है, इसलिए इन योगों के वादे सबसे ज़्यादा इसी दशा में दिखेंगे।"));
      return {title: L(nk + " mahadasha", nk + " महादशा"), hi: PN[k][1] + " महादशा", when: fmtMon(md.start) + " – " + fmtMon(md.end), ages: L("ages ", "उम्र ") + age(R, md.start) + "–" + age(R, md.end), theme: L("Years of " + K.theme, K.theme + " के साल"), tone: T, paras: P, dos: [K.do, D.HDO[h]], watch: [K.watch, L("Also keep an eye on " + D.HW[h] + ".", "इस पर भी नज़र रखें: " + D.HW[h] + "।")],
        basis: L(nk + " in " + SIGN[x.s] + ", " + ORD(h) + " house" + (d ? ", " + d : "") + (bv !== null ? ", " + bv + "/8 points" : "") + ".", nk + " " + SIGN[x.s] + " में, " + OH(h) + " भाव" + (d ? ", " + DG[d] : "") + (bv !== null ? ", " + bv + "/8 अंक" : "") + "।")};
    }
    function adLine(R, A, md, ad) {
      var k = ad.lord, x = R.r[k], h = x.house, rel = hFrom(x.s, R.r[md.lord].s), T = tone(score(R, A, k)), a = name(k), b = name(md.lord);
      var relT = k === md.lord ? L("This opening sub-period gives the purest taste of the whole mahadasha.", "यह पहली अंतर्दशा पूरी महादशा का सबसे शुद्ध स्वाद देती है।")
        : rel === 1 ? L(a + " shares a sign with " + b + ", so the two blend closely and amplify each other.", a + " और " + b + " एक ही राशि में हैं, इसलिए दोनों घुल-मिलकर एक-दूसरे को बढ़ाते हैं।")
        : [1, 4, 7, 10, 5, 9].indexOf(rel) >= 0 ? L(a + " sits " + ORD(rel) + " from " + b + ", an easy angle, so the two work together.", a + ", " + b + " से " + OH(rel) + " स्थान पर है; यह सहज कोण है, इसलिए दोनों मिलकर काम करते हैं।")
        : [6, 8, 12].indexOf(rel) >= 0 ? L(a + " sits " + ORD(rel) + " from " + b + ", an awkward angle, so expect some friction or detours.", a + ", " + b + " से " + OH(rel) + " स्थान पर है; यह कठिन कोण है, इसलिए कुछ खटपट या घुमावदार रास्ते की उम्मीद रखें।")
        : [2, 11].indexOf(rel) >= 0 ? L(a + " sits " + ORD(rel) + " from " + b + ", which classical texts read as gains.", a + ", " + b + " से " + OH(rel) + " स्थान पर है, जिसे पुराने ग्रंथ लाभ मानते हैं।")
        : L(a + " sits 3rd from " + b + ", which asks for effort and initiative.", a + ", " + b + " से तीसरे स्थान पर है, जो मेहनत और पहल मांगता है।");
      var th = D.KAR[k].theme, Th = th.charAt(0).toUpperCase() + th.slice(1), i = md.ads.indexOf(ad) % 3;
      var open = L([Th + " come to the front, played out through your " + ORD(h) + " house of " + D.HS[h] + ".", "The mood turns to " + th + ", with your " + ORD(h) + " house of " + D.HS[h] + " in the spotlight.", a + " brings " + th + " into play, working through your " + ORD(h) + " house of " + D.HS[h] + "."][i],
        [th + " सामने आते हैं, आपके " + OH(h) + " भाव (" + D.HS[h] + ") के ज़रिए।", "मन " + th + " की ओर मुड़ता है, और आपका " + h + "वां भाव (" + D.HS[h] + ") केंद्र में रहता है।", a + " " + th + " को सक्रिय करता है, आपके " + OH(h) + " भाव (" + D.HS[h] + ") के ज़रिए।"][i]);
      var adv = LANG === "hi" ? {rise: "कदम उठाने का अच्छा समय: ", good: "इसका अच्छा इस्तेमाल करें: ", mixed: "धीरे-धीरे चलें: ", test: "नरमी से चलें: "}[T.cls] + D.HDO[h]
        : {rise: "A good window to act: ", good: "Worth using well: ", mixed: "Go steadily: ", test: "Go gently: "}[T.cls] + D.HDO[h].charAt(0).toLowerCase() + D.HDO[h].slice(1);
      return {lord: k, when: fmtMon(ad.start) + " – " + fmtMon(ad.end), tone: T, open: open, rel: relT, adv: adv, text: open + " " + relT + " " + adv};
    }
    function transits(R, A, now) {
      var out = [];
      ["Saturn", "Jupiter", "Rahu", "Ketu"].forEach(function (k) {
        var lon = J.planetSid(k, now), s = Math.floor(lon / 30), hL = hFrom(s, R.lag), hM = hFrom(s, R.moonS), nx = J.nextChange(k, now, 1300);
        var tbl = {Saturn: D.SAT_T, Jupiter: D.JUP_T, Rahu: D.RAHU_T, Ketu: D.KETU_T}[k];
        var good = D.GOOD_T[k].indexOf(hM) >= 0, b = k in A.bav ? A.bav[k][s] : null;
        var t = L("Counted from your Moon, this transit " + tbl[hM] + ". In your own chart it moves through your " + ORD(hL) + " house of " + D.HT[hL] + ", so that is where you will feel it.",
          "चंद्र से गिनें तो यह गोचर " + tbl[hM] + "। आपकी अपनी कुंडली में यह आपके " + OH(hL) + " भाव (" + D.HT[hL] + ") से गुज़र रहा है, इसलिए असर वहीं महसूस होगा।");
        if (b !== null) t += L(" It has " + b + " of 8 Ashtakavarga points there, " + (b >= 5 ? "so its good side shows more." : b <= 3 ? "so expect more of its hard side." : "an average backing."), " वहां इसे अष्टकवर्ग के 8 में से " + b + " अंक मिले हैं, " + (b >= 5 ? "इसलिए इसका अच्छा पक्ष ज़्यादा दिखेगा।" : b <= 3 ? "इसलिए इसका कठिन पक्ष ज़्यादा दिखेगा।" : "यह औसत सहारा है।"));
        else t += L(" That sign holds " + A.sav[s] + " Ashtakavarga points, " + (A.sav[s] >= 30 ? "which softens it." : A.sav[s] <= 24 ? "which makes it heavier." : "about average."), " उस राशि में कुल " + A.sav[s] + " अष्टकवर्ग अंक हैं, " + (A.sav[s] >= 30 ? "जो इसे नरम करते हैं।" : A.sav[s] <= 24 ? "जो इसे भारी बनाते हैं।" : "लगभग औसत।"));
        out.push({k: k, s: s, hL: hL, hM: hM, good: good, text: t, untilDate: nx ? nx.date : null, until: nx ? L("Until " + fmtMon(nx.date) + ", then " + SIGN[nx.sign], fmtMon(nx.date) + " तक, फिर " + SIGN[nx.sign] + " में") : ""});
      });
      return out;
    }
    function windows(R, lords, from, years, max) {
      var res = [], end = from.getTime() + years * YR;
      R.das.forEach(function (md) {
        md.ads.forEach(function (ad) {
          if (ad.end <= from || ad.start.getTime() > end) return;
          var a = lords.indexOf(ad.lord) >= 0, m = lords.indexOf(md.lord) >= 0;
          if (a) res.push({md: md.lord, ad: ad.lord, start: ad.start, end: ad.end, both: a && m, floor: from});
        });
      });
      res.sort(function (x, y) { return (y.both - x.both) || (x.start - y.start); });
      return res.slice(0, max || 4).sort(function (x, y) { return x.start - y.start; });
    }
    var winText = function (R, w) { var s0 = new Date(Math.max(w.start, Date.now(), w.floor || 0)); return L(fmtMon(s0) + " to " + fmtMon(w.end) + ", age " + age(R, s0) + (w.both ? " (the strongest)" : ""), fmtMon(s0) + " से " + fmtMon(w.end) + " तक, उम्र " + age(R, s0) + (w.both ? " (सबसे मज़बूत)" : "")); };
    function area(R, A, h, extraLords) {
      var s = (R.lag + h - 1) % 12, Lr = LORD[s], occ = NINE.filter(function (k) { return R.r[k].house === h; });
      var sc = score(R, A, Lr) + (A.sav[s] >= 30 ? 1 : A.sav[s] <= 24 ? -1 : 0);
      occ.forEach(function (k) { sc += ["Jupiter", "Venus", "Mercury", "Moon"].indexOf(k) >= 0 ? 1 : (h === 6 || h === 3 || h === 11) ? 1 : -1; });
      return {s: s, L: Lr, occ: occ, sc: sc, lords: [Lr].concat(occ).concat(extraLords || [])};
    }
    function verdict(sc) { return sc >= 4 ? "Strong" : sc >= 2 ? "Good" : sc >= 0 ? "Mixed" : "Needs care"; }
    var VL = {Strong: "मज़बूत", Good: "अच्छा", Mixed: "मिला-जुला", "Needs care": "ध्यान चाहिए"};
    var vlabel = function (v) { return LANG === "hi" ? VL[v] : v; };
    function lifeAreas(R, A, yogaList) {
      var now = new Date(), out = [], ids = (yogaList || []).map(function (y) { return y.id; });
      var c = area(R, A, 10, []), cl = R.r[c.L], d10 = J.varga(R.pos.Lagna.lon, 10), d10L = LORD[d10], cL = name(c.L);
      var inf = [c.L].concat(c.occ).concat([d10L]).filter(function (k, i, a) { return a.indexOf(k) === i; }).slice(0, 3);
      var cp = [L("Your 10th house of career is " + SIGN[c.s] + ", ruled by " + cL + ". " + cL + " sits in your " + ORD(cl.house) + " house in " + SIGN[cl.s] + dg(c.L, cl.s) + ". " + D.CAREER[cl.house],
        "आपका दसवां भाव (करियर) " + SIGN[c.s] + " राशि का है, जिसका स्वामी " + cL + " है। " + cL + " आपके " + OH(cl.house) + " भाव में " + SIGN[cl.s] + " राशि में है" + dg(c.L, cl.s) + "। " + D.CAREER[cl.house])];
      if (c.occ.length) { var oth = list(c.occ.map(function (k) { return D.KAR[k].theme; })); cp.push(L(list(c.occ.map(name)) + (c.occ.length > 1 ? " sit" : " sits") + " in your 10th house itself, which adds " + oth + " to your working life.", list(c.occ.map(name)) + " आपके दसवें भाव में ही " + (c.occ.length > 1 ? "बैठे हैं" : "बैठा है") + ", जो आपके काम में " + oth + " जोड़ता है।")); }
      cp.push(L("In the Dasamsa (D10), the career chart, the Lagna is " + SIGN[d10] + ", ruled by " + name(d10L) + ". The planets that shape your work most are " + list(inf.map(name)) + ", which point towards " + list(inf.map(function (k) { return D.FIELD2[k]; })) + ".",
        "दशमांश (D10), यानी करियर की कुंडली में, लग्न " + SIGN[d10] + " है, जिसका स्वामी " + name(d10L) + " है। आपके काम को सबसे ज़्यादा आकार देने वाले ग्रह " + list(inf.map(name)) + " हैं, जो " + list(inf.map(function (k) { return D.FIELD2[k]; })) + " की ओर इशारा करते हैं।"));
      var cy = (yogaList || []).filter(function (y) { return ["raj", "amala", "ruchaka", "bhadra", "hamsa", "malavya", "shasha", "lakshmi"].indexOf(y.id) >= 0; }).map(function (y) { return D.YOGAS[y.id][0]; }).filter(function (v, i, a) { return a.indexOf(v) === i; }), cs = A.sav[c.s];
      cp.push(L("Your 10th house holds " + cs + " Ashtakavarga points (28 is average), " + (cs >= 30 ? "so effort in your career is well rewarded." : cs <= 24 ? "so career progress comes through persistence more than luck." : "a fair, steady score.") + (cy.length ? " Your " + list(cy) + " add weight to status and success." : ""),
        "आपके दसवें भाव को " + cs + " अष्टकवर्ग अंक मिले हैं (28 औसत है), " + (cs >= 30 ? "इसलिए करियर में मेहनत का अच्छा फल मिलता है।" : cs <= 24 ? "इसलिए करियर में तरक्की भाग्य से ज़्यादा लगन से आती है।" : "यह ठीक-ठाक, स्थिर स्कोर है।") + (cy.length ? " आपके " + list(cy) + " योग पद और सफलता को और वज़न देते हैं।" : "")));
      var cw = windows(R, c.lords.concat([d10L]), now, 15, 4), cw0 = cw.length ? fmtMon(cw[0].start > now ? cw[0].start : now) : "";
      cp.unshift(L("In short: " + D.FIELD2[inf[0]] + " suit you best" + (cw.length ? ", and the stretch from " + cw0 + " is a key window for a step up." : "."), "संक्षेप में: " + D.FIELD2[inf[0]] + " आपके लिए सबसे ठीक हैं" + (cw.length ? ", और " + cw0 + " से शुरू होने वाला समय तरक्की के लिए अहम है।" : "।")));
      out.push({id: "career", title: L("Career", "करियर"), hi: "करियर", verdict: verdict(c.sc + (ids.indexOf("raj") >= 0 ? 1 : 0)), paras: cp, wins: cw.map(function (w) { return winText(R, w); }), basis: L("10th lord " + cL + " in the " + ORD(cl.house) + "; D10 Lagna " + SIGN[d10] + "; " + cs + " points in the 10th.", "दसवें का स्वामी " + cL + " " + OH(cl.house) + " भाव में; D10 लग्न " + SIGN[d10] + "; दसवें भाव में " + cs + " अंक।")});

      var m = area(R, A, 7, ["Venus"]), ml = R.r[m.L], v = R.r.Venus, d9 = J.varga(R.pos.Lagna.lon, 9), d9s7 = (d9 + 6) % 12, d9L = LORD[d9s7], ven9 = J.varga(R.pos.Venus.lon, 9), mL = name(m.L), sh = name("Venus");
      var jup7 = J.nextEntry("Jupiter", m.s, new Date(Math.max(now.getTime(), R.birth.getTime() + 21 * YR)), 4400);
      var mp = [L("Your 7th house of marriage is " + SIGN[m.s] + ", ruled by " + mL + ", which sits in your " + ORD(ml.house) + " house" + dg(m.L, ml.s) + ". " + D.MARRY[ml.house], "आपका सातवां भाव (विवाह) " + SIGN[m.s] + " राशि का है, जिसका स्वामी " + mL + " आपके " + OH(ml.house) + " भाव में है" + dg(m.L, ml.s) + "। " + D.MARRY[ml.house])];
      m.occ.forEach(function (k) { mp.push(D.IN7[k]); });
      var v9 = dignity("Venus", ven9), v9s = v9 === "exalted" || v9 === "own sign";
      mp.push(L("Shukra, the natural significator of love, is in " + SIGN[v.s] + " in your " + ORD(v.house) + " house" + dg("Venus", v.s) + ", and in " + SIGN[ven9] + " in the Navamsa" + (v9s ? ", where it is strong, a good sign for married happiness." : v9 === "debilitated" ? ", where it is weak, so love needs patience and maturity." : "."),
        "प्रेम का स्वाभाविक कारक " + sh + " आपके " + OH(v.house) + " भाव में " + SIGN[v.s] + " राशि में है" + dg("Venus", v.s) + ", और नवांश में " + SIGN[ven9] + " राशि में" + (v9s ? ", जहां यह मज़बूत है, जो सुखी वैवाहिक जीवन का अच्छा संकेत है।" : v9 === "debilitated" ? ", जहां यह कमज़ोर है, इसलिए प्रेम में धैर्य और परिपक्वता चाहिए।" : "।")));
      mp.push(L("In the Navamsa, the marriage chart, the 7th house is " + SIGN[d9s7] + ", ruled by " + name(d9L) + ". Tradition reads the spouse's nature from it: " + D.KAR[d9L].theme + ".", "नवांश यानी विवाह की कुंडली में सातवां भाव " + SIGN[d9s7] + " है, जिसका स्वामी " + name(d9L) + " है। परंपरा इससे जीवनसाथी का स्वभाव पढ़ती है: " + D.KAR[d9L].theme + "।"));
      var manL = [1, 4, 7, 8, 12].indexOf(R.r.Mars.house) >= 0;
      mp.push(L("Your 7th house holds " + A.sav[m.s] + " Ashtakavarga points. " + (manL ? "Mars sits in a manglik house from your Lagna, so matching with a similar chart is traditionally advised." : "There is no Mangal dosha from your Lagna."), "आपके सातवें भाव को " + A.sav[m.s] + " अष्टकवर्ग अंक मिले हैं। " + (manL ? "आपके लग्न से मंगल मांगलिक भाव में है, इसलिए परंपरा मिलती-जुलती कुंडली से मिलान की सलाह देती है।" : "आपके लग्न से मंगल दोष नहीं है।")));
      var adult = new Date(R.birth.getTime() + 21 * YR), mFrom = adult > now ? adult : now, mwr = windows(R, [m.L, "Venus", d9L].concat(m.occ), mFrom, 15, 4), mw = mwr.map(function (w) { return winText(R, w); }), mw0 = mwr.length ? fmtMon(mwr[0].start > now ? mwr[0].start : now) : "";
      var first = D.MARRY[ml.house].split(";")[0].replace(/[.।]$/, "");
      mp.unshift(L("In short: " + (function (t) { return t.charAt(0).toLowerCase() + t.slice(1); })(first.split(",")[0]) + (mwr.length ? ". The stretch from " + mw0 + (jup7 ? ", when Jupiter also moves into your house of marriage in " + fmtMon(jup7) : "") + ", is the next strong window for commitment." : "."),
        "संक्षेप में: " + first + (mwr.length ? "। " + mw0 + " से शुरू होने वाला समय" + (jup7 ? ", जब गुरु भी " + fmtMon(jup7) + " में आपके विवाह भाव में आएगा," : "") + " विवाह के लिए अगला मज़बूत समय है।" : "।")));
      if (jup7) mw.push(L("Jupiter, the classic trigger for marriage, enters your house of marriage in " + fmtMon(jup7) + ".", "विवाह का प्रसिद्ध कारक गुरु " + fmtMon(jup7) + " में आपके विवाह भाव में आएगा।"));
      out.push({id: "marriage", title: L("Marriage and love", "विवाह और प्रेम"), hi: "विवाह", verdict: verdict(m.sc + (dignity("Venus", v.s) === "debilitated" ? -1 : 0)), paras: mp, wins: mw, basis: L("7th lord " + mL + " in the " + ORD(ml.house) + "; Shukra in the " + ORD(v.house) + "; D9 7th house " + SIGN[d9s7] + "; " + A.sav[m.s] + " points in the 7th.", "सातवें का स्वामी " + mL + " " + OH(ml.house) + " भाव में; शुक्र " + OH(v.house) + " भाव में; D9 का सातवां भाव " + SIGN[d9s7] + "; सातवें में " + A.sav[m.s] + " अंक।")});

      var w2 = area(R, A, 2, []), w11 = area(R, A, 11, ["Jupiter"]), l2 = R.r[w2.L], l11 = R.r[w11.L], s12 = (R.lag + 11) % 12, a11 = A.sav[w11.s], a12 = A.sav[s12];
      var sunH = SEVEN.filter(function (k) { return J.varga(R.pos[k].lon, 2) === 4; }).length;
      var wp = [L("Your 2nd house of savings is ruled by " + name(w2.L) + ", placed in your " + ORD(l2.house) + " house, so " + D.WEALTH[l2.house] + ". Your 11th house of income is ruled by " + name(w11.L) + ", in your " + ORD(l11.house) + " house, so " + D.WEALTH[l11.house] + ".",
        "आपके दूसरे भाव (बचत) का स्वामी " + name(w2.L) + " आपके " + OH(l2.house) + " भाव में है, इसलिए " + D.WEALTH[l2.house] + "। आपके ग्यारहवें भाव (आमदनी) का स्वामी " + name(w11.L) + " आपके " + OH(l11.house) + " भाव में है, इसलिए " + D.WEALTH[l11.house] + "।")];
      wp.push(L("A classic Ashtakavarga test compares income with spending: your 11th house has " + a11 + " points and your 12th has " + a12 + ". " + (a11 > a12 ? "Income outweighs spending, which tradition reads as the ability to save and grow wealth." : "Spending runs close to income, so wealth grows through conscious saving rather than on its own."),
        "अष्टकवर्ग की एक पुरानी कसौटी आमदनी और खर्च की तुलना करती है: आपके ग्यारहवें भाव में " + a11 + " अंक हैं और बारहवें में " + a12 + "। " + (a11 > a12 ? "आमदनी खर्च से ज़्यादा है, जिसे परंपरा बचत और धन बढ़ाने की क्षमता मानती है।" : "खर्च आमदनी के करीब रहता है, इसलिए धन अपने आप नहीं, सोच-समझकर बचत करने से बढ़ता है।")));
      wp.push(L("Guru, the significator of wealth, is in " + SIGN[R.r.Jupiter.s] + dg("Jupiter", R.r.Jupiter.s) + ". In the Hora (D2) chart " + sunH + " of 7 planets fall in the Sun's hora, " + (sunH >= 4 ? "so money comes mostly through your own effort and enterprise." : "so money comes more through steady accumulation, family and others."),
        "धन का कारक गुरु " + SIGN[R.r.Jupiter.s] + " राशि में है" + dg("Jupiter", R.r.Jupiter.s) + "। होरा (D2) कुंडली में 7 में से " + sunH + " ग्रह सूर्य की होरा में हैं, " + (sunH >= 4 ? "इसलिए पैसा ज़्यादातर आपकी अपनी मेहनत और उद्यम से आता है।" : "इसलिए पैसा ज़्यादातर धीरे-धीरे जोड़ने, परिवार और दूसरों के ज़रिए आता है।")));
      var wy = (yogaList || []).filter(function (y) { return ["dhana", "lakshmi", "chandramangal", "gaja", "malavya"].indexOf(y.id) >= 0; }).map(function (y) { return D.YOGAS[y.id][0]; });
      if (wy.length) wp.push(L("Your " + list(wy) + " " + (wy.length > 1 ? "are" : "is") + " a direct promise of wealth in the classical texts.", "आपके " + list(wy) + " योग पुराने ग्रंथों में धन का सीधा वादा माने जाते हैं।"));
      var ww = windows(R, [w2.L, w11.L, "Jupiter"], now, 15, 4), ww0 = ww.length ? fmtMon(ww[0].start > now ? ww[0].start : now) : "";
      wp.unshift(L("In short: " + (a11 > a12 ? "a chart that earns more than it spends" : "a chart where saving needs discipline") + (sunH >= 4 ? ", with money made through your own effort" : ", with money built steadily over time") + (ww.length ? ". Money gets its next big push from " + ww0 + "." : "."),
        "संक्षेप में: " + (a11 > a12 ? "ऐसी कुंडली जो खर्च से ज़्यादा कमाती है" : "ऐसी कुंडली जिसमें बचत के लिए अनुशासन चाहिए") + (sunH >= 4 ? ", और पैसा आपकी अपनी मेहनत से बनता है" : ", और पैसा समय के साथ धीरे-धीरे बनता है") + (ww.length ? "। पैसे को अगला बड़ा धक्का " + ww0 + " से मिलेगा।" : "।")));
      out.push({id: "wealth", title: L("Money and wealth", "पैसा और धन"), hi: "धन", verdict: verdict(Math.round((w2.sc + w11.sc) / 2) + (a11 > a12 ? 1 : -1) + (wy.length ? 1 : 0)), paras: wp, wins: ww.map(function (w) { return winText(R, w); }), basis: L("2nd lord " + name(w2.L) + " in the " + ORD(l2.house) + "; 11th lord " + name(w11.L) + " in the " + ORD(l11.house) + "; 11th " + a11 + " vs 12th " + a12 + " points.", "दूसरे का स्वामी " + name(w2.L) + " " + OH(l2.house) + " भाव में; ग्यारहवें का स्वामी " + name(w11.L) + " " + OH(l11.house) + " भाव में; ग्यारहवें में " + a11 + " और बारहवें में " + a12 + " अंक।")});
      return out;
    }
    return {vlabel: vlabel, ashtak: ashtak, dashaReading: dashaReading, adLine: adLine, transits: transits, lifeAreas: lifeAreas, score: score, tone: tone};
  };
})();
