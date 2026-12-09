{
const J = Jyotish, D = KD;
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const IST = 5.5 * 3600000, YR = 365.25 * 864e5;

const CITIES = [["Agra",27.18,78.01],["Ahmedabad",23.02,72.57],["Ajmer",26.45,74.64],["Aligarh",27.88,78.08],["Amritsar",31.63,74.87],["Aurangabad",19.88,75.34],["Ayodhya",26.80,82.20],["Azamgarh",26.07,83.18],["Bareilly",28.37,79.43],["Bengaluru",12.97,77.59],["Bhagalpur",25.24,86.97],["Bhopal",23.26,77.41],["Bhubaneswar",20.30,85.82],["Bikaner",28.02,73.31],["Chandigarh",30.73,76.78],["Chennai",13.08,80.27],["Coimbatore",11.02,76.96],["Cuttack",20.46,85.88],["Dehradun",30.32,78.03],["Delhi",28.61,77.21],["Dhanbad",23.80,86.43],["Faridabad",28.41,77.32],["Fatehpur",25.93,80.81],["Gangtok",27.33,88.61],["Gaya",24.79,85.00],["Ghaziabad",28.67,77.45],["Gorakhpur",26.76,83.37],["Gurugram",28.46,77.03],["Guwahati",26.14,91.74],["Gwalior",26.22,78.18],["Haridwar",29.95,78.16],["Hyderabad",17.39,78.49],["Imphal",24.82,93.94],["Indore",22.72,75.86],["Jabalpur",23.18,79.99],["Jaipur",26.91,75.79],["Jalandhar",31.33,75.58],["Jammu",32.73,74.86],["Jamshedpur",22.80,86.20],["Jaunpur",25.75,82.68],["Jhansi",25.45,78.57],["Jodhpur",26.24,73.02],["Kanpur",26.45,80.33],["Kaushambi",25.53,81.38],["Kochi",9.93,76.27],["Kolkata",22.57,88.36],["Kota",25.21,75.86],["Kozhikode",11.26,75.78],["Lucknow",26.85,80.95],["Ludhiana",30.90,75.86],["Madurai",9.93,78.12],["Mangaluru",12.91,74.86],["Mathura",27.49,77.67],["Meerut",28.98,77.71],["Mirzapur",25.15,82.57],["Moradabad",28.84,78.77],["Mumbai",19.08,72.88],["Muzaffarpur",26.12,85.39],["Mysuru",12.30,76.64],["Nagpur",21.15,79.09],["Nashik",20.00,73.79],["Noida",28.54,77.39],["Panaji",15.49,73.83],["Patna",25.59,85.14],["Pratapgarh (UP)",25.90,81.95],["Prayagraj (Allahabad)",25.4358,81.8463],["Puducherry",11.94,79.81],["Pune",18.52,73.86],["Raipur",21.25,81.63],["Rajkot",22.30,70.80],["Ranchi",23.34,85.31],["Rewa",24.53,81.30],["Rishikesh",30.09,78.27],["Satna",24.60,80.83],["Shillong",25.58,91.89],["Shimla",31.10,77.17],["Siliguri",26.73,88.40],["Srinagar",34.08,74.80],["Sultanpur",26.26,82.07],["Surat",21.17,72.83],["Thiruvananthapuram",8.52,76.94],["Tiruchirappalli",10.79,78.70],["Udaipur",24.59,73.71],["Vadodara",22.31,73.18],["Varanasi",25.32,82.97],["Vijayawada",16.51,80.65],["Visakhapatnam",17.69,83.22]];
const SIGN = ["Mesha","Vrishabha","Mithuna","Karka","Simha","Kanya","Tula","Vrishchika","Dhanu","Makara","Kumbha","Meena"];
const SIGN_HI = ["मेष","वृषभ","मिथुन","कर्क","सिंह","कन्या","तुला","वृश्चिक","धनु","मकर","कुंभ","मीन"];
const SIGN_EN = ["Aries","Taurus","Gemini","Cancer","Leo","Virgo","Libra","Scorpio","Sagittarius","Capricorn","Aquarius","Pisces"];
const LORD = ["Mars","Venus","Mercury","Moon","Sun","Mercury","Venus","Mars","Jupiter","Saturn","Saturn","Jupiter"];
const NAK = ["Ashwini","Bharani","Krittika","Rohini","Mrigashira","Ardra","Punarvasu","Pushya","Ashlesha","Magha","Purva Phalguni","Uttara Phalguni","Hasta","Chitra","Swati","Vishakha","Anuradha","Jyeshtha","Mula","Purva Ashadha","Uttara Ashadha","Shravana","Dhanishta","Shatabhisha","Purva Bhadrapada","Uttara Bhadrapada","Revati"];
const NAK_HI = ["अश्विनी","भरणी","कृत्तिका","रोहिणी","मृगशिरा","आर्द्रा","पुनर्वसु","पुष्य","आश्लेषा","मघा","पूर्वा फाल्गुनी","उत्तरा फाल्गुनी","हस्त","चित्रा","स्वाति","विशाखा","अनुराधा","ज्येष्ठा","मूल","पूर्वाषाढ़ा","उत्तराषाढ़ा","श्रवण","धनिष्ठा","शतभिषा","पूर्वा भाद्रपद","उत्तरा भाद्रपद","रेवती"];
const PL = ["Lagna","Sun","Moon","Mars","Mercury","Jupiter","Venus","Saturn","Rahu","Ketu"];
const SEVEN = ["Sun","Moon","Mars","Mercury","Jupiter","Venus","Saturn"];
const PN = {Lagna:["Lagna","लग्न","Asc","ल"],Sun:["Surya","सूर्य","Su","सू"],Moon:["Chandra","चंद्र","Mo","चं"],Mars:["Mangal","मंगल","Ma","मं"],Mercury:["Budh","बुध","Me","बु"],Jupiter:["Guru","गुरु","Ju","गु"],Venus:["Shukra","शुक्र","Ve","शु"],Saturn:["Shani","शनि","Sa","श"],Rahu:["Rahu","राहु","Ra","रा"],Ketu:["Ketu","केतु","Ke","के"]};
const EXALT = {Sun:0,Moon:1,Mars:9,Mercury:5,Jupiter:3,Venus:11,Saturn:6};
const OWN = {Sun:[4],Moon:[3],Mars:[0,7],Mercury:[2,5],Jupiter:[8,11],Venus:[1,6],Saturn:[9,10]};
const COMB = {Moon:12,Mars:17,Mercury:14,Jupiter:11,Venus:10,Saturn:15};
const BEAD = {Sun:"12-mukhi (or 1-mukhi)",Moon:"2-mukhi",Mars:"3-mukhi",Mercury:"4-mukhi",Jupiter:"5-mukhi",Venus:"6-mukhi",Saturn:"7-mukhi",Rahu:"8-mukhi",Ketu:"9-mukhi"};
const MON = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const ORD = n => n + (["th","st","nd","rd"][(n % 100 - 20) % 10] || ["th","st","nd","rd"][n % 100] || "th");

let lang = "en", res = null, base = null, offset = 0, chartSel = "D9", mdSel = null;
const PR = Predict({SIGN, PN, LORD, EXALT, OWN, ORD, fmtMon: d => fmtMon(d)});
try { lang = localStorage.getItem("kundali.lang") || "en"; chartSel = localStorage.getItem("kundali.chart") || "D1"; } catch (e) {}

const cityOpts = CITIES.map((c, i) => `<option value="${i}">${esc(c[0])}</option>`).join("");
$("in-city").innerHTML = cityOpts; $("m-city").innerHTML = cityOpts;

const istParts = d => { const x = new Date(d.getTime() + IST); return {y:x.getUTCFullYear(),m:x.getUTCMonth(),d:x.getUTCDate(),h:x.getUTCHours(),mi:x.getUTCMinutes()}; };
const fmtDate = d => { const p = istParts(d); return `${p.d} ${MON[p.m]} ${p.y}`; };
const fmtMon = d => { const p = istParts(d); return `${MON[p.m]} ${p.y}`; };
const fmtTime = d => { const p = istParts(d); return `${(p.h % 12) || 12}:${String(p.mi).padStart(2,"0")} ${p.h < 12 ? "AM" : "PM"}`; };
const deg = l => { const x = l % 30, d = Math.floor(x), m = Math.floor((x - d) * 60); return `${d}°${String(m).padStart(2,"0")}′`; };
const pname = k => `${PN[k][0]}<span class="hi">${PN[k][1]}</span>`;
const pn = k => `${PN[k][0]} (${PN[k][1]})`;

function birthOf(inp, off) {
  const [y, m, d] = inp.date.split("-").map(Number), [h, mi] = inp.time.split(":").map(Number);
  return new Date(Date.UTC(y, m - 1, d, h, mi) - IST + (off || 0) * 60000);
}

function compute(inp, off) {
  const c = CITIES[inp.city], birth = birthOf(inp, off);
  const pos = J.positions(birth, c[1], c[2]);
  const lag = Math.floor(pos.Lagna.lon / 30), moonS = Math.floor(pos.Moon.lon / 30);
  const rows = PL.map(k => {
    const l = pos[k].lon, s = Math.floor(l / 30), nk = Math.floor(l / (360 / 27)), tags = [];
    if (k in EXALT) {
      if (s === EXALT[k]) tags.push("exalted · उच्च");
      if (s === (EXALT[k] + 6) % 12) tags.push("debilitated · नीच");
      if (OWN[k].includes(s)) tags.push("own sign · स्वराशि");
    }
    if (["Mars","Mercury","Jupiter","Venus","Saturn"].includes(k) && pos[k].speed < 0) tags.push("retrograde · वक्री");
    let comb = false;
    if (k in COMB) { const sep = Math.abs(((l - pos.Sun.lon + 540) % 360) - 180); if (sep < COMB[k]) { tags.push("combust · अस्त"); comb = true; } }
    return {k, l, s, house: (s - lag + 12) % 12 + 1, nk, pada: Math.floor((l % (360 / 27)) / (360 / 108)) + 1, retro: tags.some(t => t.startsWith("retro")), comb, tags};
  });
  const r = Object.fromEntries(rows.map(x => [x.k, x]));
  const das = J.dashas(birth, pos.Moon.lon), now = new Date();
  const md = das.find(x => x.start <= now && now < x.end) || das[das.length - 1];
  const ad = md.ads.find(x => x.start <= now && now < x.end) || md.ads[0];
  return {inp, off: off || 0, c, birth, pos, rows, r, lag, moonS, das, md, ad,
    pc: J.panchang(pos, birth, c[1], c[2]), ss: J.sadeSati(moonS, now), win: J.lagnaWindow(birth, c[1], c[2])};
}

const hFromLag = (R, s) => (s - R.lag + 12) % 12 + 1;
const hFrom = (s, ref) => (s - ref + 12) % 12 + 1;
const lordOf = (R, h) => LORD[(R.lag + h - 1) % 12];
const strongSign = (k, s) => k in EXALT && (s === EXALT[k] || OWN[k].includes(s));

function yogas(R) {
  const r = R.r, sg = k => r[k].s, found = [], add = (id, detail) => found.push({id, detail});
  const KEN = [1, 4, 7, 10], TRI = [1, 5, 9], moon = sg("Moon"), sun = sg("Sun");
  if (KEN.includes(hFrom(sg("Jupiter"), moon))) add("gaja", `Guru is ${ORD(hFrom(sg("Jupiter"), moon))} from the Moon.`);
  if (sg("Sun") === sg("Mercury")) add("budh", `Both in ${SIGN[sun]}, ${ORD(r.Sun.house)} house` + (r.Mercury.comb ? ". Budh is combust, so tradition rates it weaker." : "."));
  [["Mars","ruchaka"],["Mercury","bhadra"],["Jupiter","hamsa"],["Venus","malavya"],["Saturn","shasha"]].forEach(([k, id]) => {
    if (strongSign(k, sg(k)) && KEN.includes(r[k].house)) add(id, `${pn(k)} in ${SIGN[sg(k)]}, ${ORD(r[k].house)} house.`);
  });
  if (sg("Moon") === sg("Mars")) add("chandramangal", `Both in ${SIGN[moon]}.`);
  const ben = ["Mercury","Jupiter","Venus"].filter(k => [6, 7, 8].includes(hFrom(sg(k), moon)));
  if (ben.length >= 2) add("adhi", `${ben.map(pn).join(", ")} in the 6th–8th from the Moon` + (ben.length === 3 ? " (full)." : " (partial)."));
  const five = ["Mars","Mercury","Jupiter","Venus","Saturn"];
  const m2 = five.filter(k => hFrom(sg(k), moon) === 2), m12 = five.filter(k => hFrom(sg(k), moon) === 12);
  if (m2.length && m12.length) add("durudhara", `${m2.map(pn).join(", ")} in the 2nd and ${m12.map(pn).join(", ")} in the 12th from the Moon.`);
  else if (m2.length) add("sunapha", `${m2.map(pn).join(", ")} in the 2nd from the Moon.`);
  else if (m12.length) add("anapha", `${m12.map(pn).join(", ")} in the 12th from the Moon.`);
  else {
    const kenM = five.concat(["Sun"]).some(k => KEN.includes(hFrom(sg(k), moon)));
    if (!kenM && !KEN.includes(r.Moon.house)) add("kemadruma", "Nothing in the 2nd or 12th from the Moon, and no cancellation found.");
  }
  const s2 = five.filter(k => hFrom(sg(k), sun) === 2), s12 = five.filter(k => hFrom(sg(k), sun) === 12);
  if (s2.length && s12.length) add("ubhaya", `${s2.map(pn).join(", ")} in the 2nd and ${s12.map(pn).join(", ")} in the 12th from the Sun.`);
  else if (s2.length) add("vesi", `${s2.map(pn).join(", ")} in the 2nd from the Sun.`);
  else if (s12.length) add("vasi", `${s12.map(pn).join(", ")} in the 12th from the Sun.`);
  const am = ["Mercury","Jupiter","Venus"].filter(k => r[k].house === 10 || hFrom(sg(k), moon) === 10);
  if (am.length) add("amala", `${am.map(pn).join(", ")} in the 10th.`);
  const lords = h => lordOf(R, h), joined = (a, b) => a !== b && (sg(a) === sg(b) || (OWN[a].includes(sg(b)) && OWN[b].includes(sg(a))));
  const rj = new Set();
  [4, 7, 10, 1].forEach(k => [5, 9, 1].forEach(t => { const a = lords(k), b = lords(t); if (k !== t && joined(a, b)) rj.add([a, b].sort().join("+")); }));
  for (let pl of ["Mars","Venus","Saturn","Mercury","Jupiter","Moon","Sun"]) {
    const hs = OWN[pl].map(s => hFromLag(R, s));
    if (pl !== lords(1) && hs.some(h => [4, 7, 10].includes(h)) && hs.some(h => [5, 9].includes(h))) add("raj", `${pn(pl)} rules both a kendra and a trikona (houses ${hs.join(" and ")}), so it is your yogakaraka.`);
  }
  if (rj.size) add("raj", `${[...rj].map(x => x.split("+").map(pn).join(" with ")).join("; ")}.`);
  const dh = new Set();
  [2, 11].forEach(w => [1, 5, 9].forEach(t => { const a = lords(w), b = lords(t); if (joined(a, b)) dh.add([a, b].sort().join("+")); }));
  if (dh.size) add("dhana", `${[...dh].map(x => x.split("+").map(pn).join(" with ")).join("; ")}.`);
  const vp = [6, 8, 12].filter(h => [6, 8, 12].includes(r[lords(h)].house) && !(lords(h) === lords(1)));
  if (vp.length) add("vipreet", vp.map(h => `${ORD(h)} lord ${pn(lords(h))} in the ${ORD(r[lords(h)].house)}`).join("; ") + ".");
  SEVEN.forEach(k => {
    const s = sg(k);
    if (s === (EXALT[k] + 6) % 12) {
      const disp = LORD[s], exl = LORD[EXALT[k]], ok = [disp, exl].filter(x => KEN.includes(r[x].house) || KEN.includes(hFrom(sg(x), moon)));
      if (ok.length) add("neecha", `${pn(k)} is debilitated in ${SIGN[s]}, cancelled by ${ok.map(pn).join(" and ")} in a kendra.`);
    }
  });
  const px = [];
  for (let i = 0; i < SEVEN.length; i++) for (let j = i + 1; j < SEVEN.length; j++) { const a = SEVEN[i], b = SEVEN[j]; if (OWN[a].includes(sg(b)) && OWN[b].includes(sg(a))) px.push(`${pn(a)} ↔ ${pn(b)}`); }
  if (px.length) add("pari", px.join("; ") + ".");
  const l9 = lords(9), l1 = lords(1);
  if (strongSign(l9, sg(l9)) && [1, 4, 5, 7, 9, 10].includes(r[l9].house) && (strongSign(l1, sg(l1)) || [1, 4, 5, 7, 9, 10].includes(r[l1].house))) add("lakshmi", `9th lord ${pn(l9)} strong in the ${ORD(r[l9].house)}.`);
  const good = [1, 2, 4, 5, 7, 9, 10], js = sg("Jupiter");
  if (["Jupiter","Venus","Mercury"].every(k => good.includes(r[k].house)) && (strongSign("Jupiter", js) || ["Sun","Moon","Mars"].includes(LORD[js]))) add("saraswati", "Guru, Shukra and Budh are all in good houses.");
  const gr = ["Sun","Moon"].filter(k => sg(k) === sg("Rahu") || sg(k) === sg("Ketu"));
  if (gr.length) add("grahan", `${gr.map(pn).join(" and ")} with Rahu or Ketu.`);
  if (js === sg("Rahu") || js === sg("Ketu")) add("chandal", `Guru with ${js === sg("Rahu") ? "Rahu" : "Ketu"}.`);
  if ([6, 8, 12].includes(hFrom(moon, js))) add("shakata", `The Moon is ${ORD(hFrom(moon, js))} from Guru` + (KEN.includes(r.Moon.house) ? ", but it is in a kendra from the Lagna, which cancels it." : "."));
  return found;
}

function milan(boyMoon, girlMoon) {
  const L = 360 / 27, bn = Math.floor(boyMoon / L), gn = Math.floor(girlMoon / L), bs = Math.floor(boyMoon / 30), gs = Math.floor(girlMoon / 30);
  const vash = l => { const s = Math.floor(l / 30), d = l % 30; return [0,0,1,2,3,1,1,4,d < 15 ? 1 : 0,d < 15 ? 0 : 2,1,2][s]; };
  const fr = (a, b) => a === b ? 2 : D.FRIEND[a].f.includes(b) ? 2 : D.FRIEND[a].e.includes(b) ? 0 : 1;
  const tara = (from, to) => { const t = ((to - from + 27) % 27 + 1) % 9; return [3, 5, 7].includes(t) ? 0 : 1.5; };
  const yb = D.YONI_ORDER.indexOf(D.YONI[bn]), yg = D.YONI_ORDER.indexOf(D.YONI[gn]);
  const la = LORD[bs], lb = LORD[gs], f1 = fr(la, lb), f2 = fr(lb, la);
  const gm = la === lb ? 5 : ({"2,2":5,"2,1":4,"1,2":4,"1,1":3,"2,0":1,"0,2":1,"1,0":0.5,"0,1":0.5,"0,0":0})[f1 + "," + f2];
  const d1 = (gs - bs + 12) % 12 + 1, bh = [2, 12, 5, 9, 6, 8].includes(d1) ? 0 : 7;
  const nadi = n => [0, 1, 2, 2, 1, 0][n % 6];
  const k = [
    ["Varna","वर्ण",1,D.VARNA[bs] >= D.VARNA[gs] ? 1 : 0,`${D.VARNA_N[D.VARNA[bs]]} / ${D.VARNA_N[D.VARNA[gs]]}`,"Spiritual and working temperament."],
    ["Vashya","वश्य",2,D.VASHYA_M[vash(boyMoon)][vash(girlMoon)],`${D.VASHYA_N[vash(boyMoon)]} / ${D.VASHYA_N[vash(girlMoon)]}`,"Mutual attraction and influence."],
    ["Tara","तारा",3,tara(gn, bn) + tara(bn, gn),`${NAK[bn]} / ${NAK[gn]}`,"Luck and wellbeing through each other's birth stars."],
    ["Yoni","योनि",4,D.YONI_M[yb][yg],`${D.YONI[bn]} / ${D.YONI[gn]}`,"Physical and intimate compatibility."],
    ["Graha Maitri","ग्रह मैत्री",5,gm,`${PN[la][0]} / ${PN[lb][0]}`,"Friendship of the Moon-sign lords: mental match."],
    ["Gana","गण",6,D.GANA_M[D.GANA[bn]][D.GANA[gn]],`${D.GANA_N[D.GANA[bn]]} / ${D.GANA_N[D.GANA[gn]]}`,"Nature and temperament."],
    ["Bhakoot","भकूट",7,bh,`${SIGN[bs]} / ${SIGN[gs]}`,"Moon-sign distance: family welfare, money and love."],
    ["Nadi","नाड़ी",8,nadi(bn) === nadi(gn) ? 0 : 8,`${D.NADI_N[nadi(bn)]} / ${D.NADI_N[nadi(gn)]}`,"Health and children. The same Nadi is Nadi dosha, the most serious mismatch."]
  ];
  return {k, total: k.reduce((a, x) => a + x[3], 0)};
}

const ANCH = {1:[.5,.25,"k"],2:[.25,.1,"t"],3:[.1,.25,"l"],4:[.25,.5,"k"],5:[.1,.75,"l"],6:[.25,.9,"b"],7:[.5,.75,"k"],8:[.75,.9,"b"],9:[.9,.75,"r"],10:[.75,.5,"k"],11:[.9,.25,"r"],12:[.75,.1,"t"]};
const NUMP = {1:[.5,.445],2:[.25,.195],3:[.195,.25],4:[.43,.5],5:[.195,.75],6:[.25,.805],7:[.5,.565],8:[.75,.805],9:[.805,.75],10:[.57,.5],11:[.805,.25],12:[.75,.195]};
const LINES = [[0,0,1,1],[1,0,0,1],[.5,0,1,.5],[1,.5,.5,1],[.5,1,0,.5],[0,.5,.5,0]];

function layout(lagSign, signOf, labelOf) {
  const items = {};
  for (let h = 1; h <= 12; h++) items[h] = [];
  PL.forEach(k => { const h = (signOf(k) - lagSign + 12) % 12 + 1; items[h].push(labelOf(k)); });
  const texts = [];
  for (let h = 1; h <= 12; h++) {
    texts.push({x: NUMP[h][0], y: NUMP[h][1], t: String((lagSign + h - 1) % 12 + 1), num: true});
    const [cx, cy, o] = ANCH[h], L = items[h], n = L.length, g = .062;
    L.forEach((t, i) => {
      let x = cx, y = cy;
      if (o === "k") { const cols = n > 4 ? 2 : 1, per = Math.ceil(n / cols), col = Math.floor(i / per), row = i % per; x = cx + (cols === 2 ? (col ? .07 : -.07) : 0); y = cy + (row - (per - 1) / 2) * g; if (h === 1) y += .01; }
      else if (o === "t" || o === "b") { const row = Math.floor(i / 3), inRow = Math.min(3, n - row * 3), j = i % 3; x = cx + (j - (inRow - 1) / 2) * .085; y = (o === "t" ? .06 : .94) + (o === "t" ? 1 : -1) * row * .06; }
      else { const col = Math.floor(i / 3), inCol = Math.min(3, n - col * 3), j = i % 3; x = (o === "l" ? .065 : .935) + (o === "l" ? 1 : -1) * col * .075; y = cy + (j - (inCol - 1) / 2) * g; }
      texts.push({x, y, t});
    });
  }
  return texts;
}
function chartSVG(texts) {
  const S = 400, P = 6, W = S - 2 * P, X = v => (P + v * W).toFixed(1);
  let s = `<svg viewBox="0 0 ${S} ${S}" role="img" aria-label="North Indian chart">`;
  s += `<polygon points="${X(.5)},${X(0)} ${X(.75)},${X(.25)} ${X(.5)},${X(.5)} ${X(.25)},${X(.25)}" fill="var(--blush)"/>`;
  s += `<rect x="${P}" y="${P}" width="${W}" height="${W}" fill="none" stroke="var(--red)" stroke-width="2"/>`;
  s += LINES.map(l => `<line x1="${X(l[0])}" y1="${X(l[1])}" x2="${X(l[2])}" y2="${X(l[3])}" stroke="var(--red)" stroke-width="1.2"/>`).join("");
  s += texts.map(t => t.num ? `<text x="${X(t.x)}" y="${X(t.y)}" text-anchor="middle" dominant-baseline="central" font-size="14" fill="var(--soft)">${esc(t.t)}</text>` : `<text x="${X(t.x)}" y="${X(t.y)}" text-anchor="middle" dominant-baseline="central" font-size="19" font-weight="600" fill="var(--ink)">${esc(t.t)}</text>`).join("");
  return s + "</svg>";
}
const labelFn = R => k => PN[k][lang === "hi" ? 3 : 2] + (R.r[k].retro ? "*" : "");
function chartTexts(R, id) {
  const lf = labelFn(R);
  if (id === "D1") return layout(R.lag, k => R.r[k].s, lf);
  if (id === "MOON") return layout(R.moonS, k => R.r[k].s, lf);
  const n = D.CHARTS.find(c => c.id === id).n;
  return layout(J.varga(R.pos.Lagna.lon, n), k => J.varga(R.pos[k].lon, n), lf);
}


const BENEF = ["Jupiter","Venus","Mercury","Moon"], MALEF = ["Sun","Mars","Saturn","Rahu","Ketu"];
function dignity(k, s) {
  if (!(k in EXALT)) return "";
  if (s === EXALT[k]) return "exalted";
  if (s === (EXALT[k] + 6) % 12) return "debilitated";
  if (OWN[k].includes(s)) return "own sign";
  const L = LORD[s];
  return L === k ? "own sign" : D.FRIEND[k].f.includes(L) ? "friend's sign" : D.FRIEND[k].e.includes(L) ? "enemy's sign" : "neutral sign";
}
const dPhrase = d => d === "exalted" || d === "debilitated" ? d : d === "own sign" ? "in its own sign" : d ? `in ${d === "enemy's sign" ? "an" : "a"} ${d}` : "";
function analyze(R, id) {
  const cc = D.CHARTS.find(c => c.id === id), n = cc.n, out = [];
  let good = 0, bad = 0;
  const sOf = k => id === "MOON" ? R.r[k].s : J.varga(R.pos[k].lon, n);
  const lagS = id === "MOON" ? R.moonS : J.varga(R.pos.Lagna.lon, n);
  const hOf = k => (sOf(k) - lagS + 12) % 12 + 1;
  const inH = h => PL.filter(k => k !== "Lagna" && hOf(k) === h);
  const good6 = h => [1, 4, 5, 7, 9, 10].includes(h), dusth = h => [6, 8, 12].includes(h);
  const tally = (pos, neg) => { if (pos) good++; if (neg) bad++; };
  const sum = [];
  const describe = k => { const s = sOf(k), d = dignity(k, s); return `${pn(k)} is in ${SIGN[s]}, the ${ORD(hOf(k))} house` + (d ? `, ${dPhrase(d)}` : "") + "."; };
  if (id === "MOON") {
    out.push(`Your Moon is in ${SIGN[R.moonS]}, ${dPhrase(dignity("Moon", R.moonS))}. Every house below is counted from it, which describes how you feel about each area of life.`);
    for (let h = 1; h <= 12; h++) { const p = inH(h).filter(k => k !== "Moon"); if (p.length) out.push(`${ORD(h)} from the Moon (${D.HOUSE[h]}): ${p.map(pn).join(", ")}.`); }
    const ben = BENEF.filter(k => k !== "Moon" && [1, 4, 7, 10, 5, 9].includes(hOf(k))).length, mal = ["Mars","Saturn","Rahu","Ketu"].filter(k => [6, 3, 11].includes(hOf(k))).length;
    good = ben + mal; bad = BENEF.filter(k => k !== "Moon" && [6, 8, 12].includes(hOf(k))).length + ["Mars","Saturn","Rahu","Ketu"].filter(k => [1, 4, 7, 8].includes(hOf(k))).length;
    sum.push(`Moon ${dignity("Moon", R.moonS)} in ${SIGN[R.moonS]}`, `${ben} benefic${ben === 1 ? "" : "s"} in good houses from it`);
    out.push(`Benefics in kendras or trikonas from the Moon and malefics in the 3rd, 6th or 11th are read as a steady, contented mind. Malefics close to the Moon (1st, 4th, 7th, 8th) are read as worry or restlessness.`);
  } else if (n === 2) {
    const sunH = SEVEN.filter(k => sOf(k) === 4), moonH = SEVEN.filter(k => sOf(k) === 3);
    out.push(`In the Hora chart every planet falls in either the Sun's hora (Simha) or the Moon's hora (Karka).`);
    out.push(`Sun's hora: ${sunH.map(pn).join(", ") || "none"}. These are said to bring money through your own effort, authority and enterprise.`);
    out.push(`Moon's hora: ${moonH.map(pn).join(", ") || "none"}. These are said to bring money through others, family, saving and steady accumulation.`);
    out.push(`Tradition prefers Guru, Surya and Mangal in the Sun's hora and Chandra, Shukra and Shani in the Moon's hora.`);
    sum.push(sunH.length >= 4 ? `${sunH.length} of 7 planets in the Sun's hora: money through your own effort` : `${moonH.length} of 7 planets in the Moon's hora: money through saving and steady growth`);
    good = ["Jupiter","Sun","Mars"].filter(k => sOf(k) === 4).length + ["Moon","Venus","Saturn"].filter(k => sOf(k) === 3).length; bad = 6 - good;
  } else {
    const rd = D.READ[id], ll = LORD[lagS], llh = hOf(ll), lld = dignity(ll, sOf(ll));
    out.push(`This chart is read for ${rd.focus}. Its Lagna is ${SIGN[lagS]}, so its Lagna lord is ${pn(ll)}. ` + describe(ll) + (good6(llh) ? " A Lagna lord in a kendra or trikona is a supportive start." : dusth(llh) ? " A Lagna lord in the 6th, 8th or 12th weakens this area." : ""));
    tally(good6(llh) || ["exalted", "own sign"].includes(lld), dusth(llh) || lld === "debilitated");
    sum.push(`Lagna lord ${PN[ll][0]}${["exalted", "own sign", "debilitated"].includes(lld) ? " " + (lld === "own sign" ? "in own sign" : lld) : ""} in the ${ORD(llh)}`);
    rd.h.forEach(h => {
      if (h === 1) return;
      const s = (lagS + h - 1) % 12, L = LORD[s], occ = inH(h), Lh = hOf(L), Ld = dignity(L, sOf(L));
      const ben = occ.filter(k => BENEF.includes(k)), mal = occ.filter(k => MALEF.includes(k));
      out.push(`The key ${ORD(h)} house (${D.HOUSE[h]}) is ${SIGN[s]}` + (occ.length ? `, holding ${occ.map(pn).join(", ")}` : ", with no planets") + `. Its lord ${pn(L)} sits in the ${ORD(Lh)} house` + (Ld ? `, ${dPhrase(Ld)}` : "") + ".");
      tally(ben.length > mal.length || good6(Lh) || ["exalted", "own sign"].includes(Ld), (mal.length > ben.length && id !== "D30") || dusth(Lh) || Ld === "debilitated");
      sum.push(`${ORD(h)} lord ${PN[L][0]} in the ${ORD(Lh)}` + (occ.length ? `, ${occ.map(k => PN[k][0]).join(" and ")} in the ${ORD(h)}` : ""));
    });
    if (rd.k.length) { out.push(`Significators: ${rd.kn}.`); rd.k.forEach(k => { out.push(describe(k)); const d = dignity(k, sOf(k)); tally(["exalted", "own sign", "friend's sign"].includes(d) || good6(hOf(k)), d === "debilitated" || d === "enemy's sign" || dusth(hOf(k))); }); }
  }
  if (id !== "MOON") {
    const strong = SEVEN.filter(k => ["exalted", "own sign"].includes(dignity(k, sOf(k)))), weak = SEVEN.filter(k => dignity(k, sOf(k)) === "debilitated");
    const varg = id === "D1" ? [] : SEVEN.filter(k => sOf(k) === R.r[k].s);
    if (strong.length) sum.push(`strong: ${strong.map(k => PN[k][0]).join(", ")}`);
    if (strong.length) out.push(`Strong here (exalted or own sign): ${strong.map(pn).join(", ")}.`);
    if (weak.length) out.push(`Weak here (debilitated): ${weak.map(pn).join(", ")}.`);
    if (varg.length) out.push(`Vargottama, in the same sign as in D1, which counts as extra strength: ${varg.map(pn).join(", ")}.`);
  }
  const verdict = good > bad ? "Mostly supportive" : bad > good ? "Needs care" : "Mixed";
  const CONSEQ = ["", "through your own personality and effort", "with close links to family and money", "through your own initiative and communication", "close to home and comfort", "through intelligence and creativity", "through hard, competitive work", "through partners and other people", "with sudden turns and hidden depths", "with luck and the help of mentors", "with visible success and status", "with gains and the support of networks", "with links abroad or behind the scenes, and some loss"];
  const open = {"Mostly supportive": "Well backed in your chart", "Mixed": "Some ease, some effort", "Needs care": "Asks for patience and effort"}[verdict];
  let plain = open;
  if (id === "MOON") plain = `${open}. Your Moon is ${dignity("Moon", R.moonS) === "exalted" ? "exalted, a sign of a steady, resilient mind" : dignity("Moon", R.moonS) === "debilitated" ? "debilitated, so the mind needs calm routines" : "in " + SIGN[R.moonS]}; ${good >= bad ? "most planets sit well from it, so contentment comes fairly easily." : "several planets press on it, so worry needs managing."}`;
  else if (n === 2) plain = `${open}. ${sum[0].charAt(0).toUpperCase() + sum[0].slice(1)}.`;
  else {
    const rd = D.READ[id], kh = id === "D1" ? 1 : (rd.h.find(h => h !== 1) || 1), ks = (lagS + kh - 1) % 12, KL = LORD[ks], KLh = hOf(KL);
    const strongP = SEVEN.filter(k => ["exalted", "own sign"].includes(dignity(k, sOf(k))));
    plain += `. The ruler of this area, ${PN[KL][0]}, sits in the house of ${D.HS[KLh]}, so it works out ${CONSEQ[KLh]}` + (strongP.length ? `; ${strongP.slice(0, 3).map(k => PN[k][0]).join(", ")} ${strongP.length > 1 ? "are" : "is"} strong here.` : ".");
  }
  return {title: `${cc.en} · ${cc.hi}`, verdict, items: out, short: plain};
}
function renderReading(R) {
  const A = analyze(R, chartSel);
  $("reading").innerHTML = `<h3>Reading: ${esc(A.title)}</h3><span class="verdict">${A.verdict}</span><ul>${A.items.map(x => `<li>${esc(x)}</li>`).join("")}</ul><p class="small">Standard textbook rules; a pundit weighs many more factors.</p>`;
}
function openChart(id, scroll) {
  chartSel = id; try { localStorage.setItem("kundali.chart", id); } catch (e) {}
  if (res) render();
  if (scroll) Story.goTo($("charts"));
}

function render() {
  const R = res, i = R.inp, r = R.r;
  $("r-title").textContent = i.name || "Your kundali";
  $("sample-note").textContent = i.name === "Sample" ? "A sample chart. Enter your own details above to make yours." : "Janam kundali · जन्म कुंडली";
  $("r-sub").textContent = `${fmtDate(R.birth)}, ${fmtTime(R.birth)} IST · ${R.c[0]}` + (R.off ? ` (time adjusted ${R.off > 0 ? "+" : ""}${R.off} min)` : "");
  const ak = D.AKSHAR[r.Moon.nk], pi = (r.Moon.pada - 1) * 2;
  const facts = [
    ["Lagna · लग्न", `${SIGN[R.lag]} ${SIGN_HI[R.lag]}`, deg(r.Lagna.l)],
    ["Rashi · राशि", `${SIGN[R.moonS]} ${SIGN_HI[R.moonS]}`, SIGN_EN[R.moonS] + " Moon"],
    ["Nakshatra · नक्षत्र", NAK[r.Moon.nk], `${NAK_HI[r.Moon.nk]}, pada ${r.Moon.pada}`],
    ["Name letter · नामाक्षर", `${ak[pi]} · ${ak[pi + 1]}`, `All ${NAK[r.Moon.nk]} letters: ${[0,2,4,6].map(j => ak[j]).join(", ")}`],
    ["Dasha now · वर्तमान दशा", `${PN[R.md.lord][0]}–${PN[R.ad.lord][0]}`, `${PN[R.md.lord][1]}–${PN[R.ad.lord][1]}, to ${fmtMon(R.ad.end)}`]
  ];
  $("facts").innerHTML = facts.map(f => `<div class="fact"><small>${f[0]}</small><b>${esc(f[1])}</b><small>${esc(f[2])}</small></div>`).join("");
  const cc = D.CHARTS.find(c => c.id === chartSel) || D.CHARTS[0];
  $("c-title").innerHTML = `${esc(cc.en)} <span class="h3h">${cc.hi}</span>`;
  $("c-topic").textContent = cc.topic;
  $("c-brief").textContent = cc.brief;
  $("c-d2").innerHTML = chartSVG(chartTexts(R, cc.id));
  $("chips").innerHTML = D.CHARTS.map(c => `<button type="button" role="tab" data-chart="${c.id}" aria-selected="${c.id === cc.id}"><b>${esc(c.topic)}</b><small>${c.id === "MOON" ? "Moon chart" : c.id}</small></button>`).join("");
  renderReading(R);
  $("slider-v").textContent = `${fmtTime(R.birth)} (${R.off > 0 ? "+" : ""}${R.off} min)`;
  $("t-pl").innerHTML = `<thead><tr><th>Planet</th><th>Sign</th><th>Degree</th><th>House</th><th>Nakshatra</th><th>Notes</th></tr></thead><tbody>` +
    R.rows.map(x => `<tr><td>${pname(x.k)}</td><td>${SIGN[x.s]}<span class="hi">${SIGN_HI[x.s]}</span></td><td class="n">${deg(x.l)}</td><td class="n">${x.house}</td><td>${NAK[x.nk]} ${x.pada}<span class="hi">${NAK_HI[x.nk]}</span></td><td>${x.tags.map(t => `<span class="tag">${t}</span>`).join("")}</td></tr>`).join("") + "</tbody>";
  const yg = yogas(R), ids = new Set(yg.map(y => y.id));
  renderPredictions(R, yg);
  $("yogas").innerHTML = yg.length ? yg.map(y => { const Y = D.YOGAS[y.id]; return `<div class="yc${["kemadruma","grahan","chandal","shakata"].includes(y.id) ? " warn" : ""}"><b>${esc(Y[0])}</b><span class="yh">${Y[1]}</span><p>${esc(y.detail)}</p><p class="why">${esc(Y[2])}</p></div>`; }).join("") : `<p class="small">No major yogas found.</p>`;
  $("yogas-all").innerHTML = Object.entries(D.YOGAS).map(([id, Y]) => `<div class="yc"><b>${esc(Y[0])}</b><span class="yh">${Y[1]}</span>${ids.has(id) ? ' <span class="tag">in this chart</span>' : ""}<p class="why">${esc(Y[2])}</p></div>`).join("");
  const now = new Date();
  const pc = R.pc, ti = pc.tithi % 15 === 14 ? (pc.paksha ? 15 : 14) : pc.tithi % 15;
  const prow = [["Vaar · वार", D.VAAR[pc.vaar]], ["Paksha · पक्ष", pc.paksha ? ["Krishna (waning)", "कृष्ण"] : ["Shukla (waxing)", "शुक्ल"]], ["Tithi · तिथि", D.TITHI[ti]], ["Nakshatra · नक्षत्र", [NAK[r.Moon.nk], NAK_HI[r.Moon.nk]]], ["Yoga · योग", D.YOGA27[pc.yoga]], ["Karana · करण", D.KARANA[pc.karana]], ["Sunrise · सूर्योदय", [pc.sunrise ? fmtTime(pc.sunrise) : "—", ""]]];
  $("panchang").innerHTML = prow.map(p => `<dt>${p[0]}</dt><dd>${esc(p[1][0])} <span class="small">${esc(p[1][1])}</span></dd>`).join("") + `<dt></dt><dd class="small">The Vedic day starts at sunrise, so a birth before sunrise counts as the previous vaar.</dd>`;
  const lagL = LORD[R.lag], rasL = LORD[R.moonS], next = R.das[R.das.indexOf(R.md) + 1];
  const cards = [
    [BEAD[lagL], `For the Lagna lord ${pn(lagL)}. Most pundits treat this as the main bead.`],
    [BEAD[R.md.lord], `For the running ${PN[R.md.lord][0]} mahadasha, until ${fmtMon(R.md.end)}.` + (next && (R.md.end - now) < 3 * YR ? ` After that, ${PN[next.lord][0]} mahadasha points to the ${BEAD[next.lord]}.` : "")],
    [BEAD[rasL], `For the Moon-sign lord ${pn(rasL)}.`]
  ];
  if (R.ss.active || (R.ss.next - now) < 2 * YR) { const c7 = cards.find(c => c[0] === "7-mukhi"); if (c7) c7[1] += " It is also the usual bead for Shani's Sade Sati, which " + (R.ss.active ? "is running now." : "begins about " + fmtMon(R.ss.next) + "."); else cards.push(["7-mukhi", "The usual bead for Shani's Sade Sati (see the doshas above)."]); }
  const seen = new Set();
  $("rud").innerHTML = cards.filter(c => !seen.has(c[0] + c[1]) && seen.add(c[0] + c[1])).map(c => `<div class="yc"><b>${c[0]}</b><p>${c[1]}</p></div>`).join("");
  const gemFor = [[1, "Lagna lord"], [5, "5th lord (luck, intellect)"], [9, "9th lord (fortune, dharma)"]], gseen = new Set();
  $("gems").innerHTML = gemFor.filter(([h]) => { const p = lordOf(R, h); if (gseen.has(p)) return false; gseen.add(p); return true; }).map(([h, why]) => {
    const p = lordOf(R, h), bad = OWN[p].map(s => hFromLag(R, s)).filter(x => [6, 8, 12].includes(x) && x !== h);
    return `<div class="yc"><b>${D.GEM[p][0]}</b><span class="yh">${D.GEM[p][1]}</span><p>${why}: ${pn(p)}.${bad.length ? ` ${PN[p][0]} also rules the ${bad.map(ORD).join(" and ")} house, so ask a pundit before wearing it.` : ""}</p><p class="why">${D.GEMNOTE[p]}</p></div>`;
  }).join("");
  const arc = (x, a, b) => ((x - a + 360) % 360) < ((b - a + 360) % 360), pos = R.pos, sv = SEVEN.map(k => pos[k].lon);
  const ks = sv.every(x => arc(x, pos.Rahu.lon, pos.Ketu.lon)) || sv.every(x => arc(x, pos.Ketu.lon, pos.Rahu.lon));
  const MH = [1, 2, 4, 7, 8, 12], mL = r.Mars.house, mM = hFrom(r.Mars.s, R.moonS), strong = [0, 7, 9].includes(r.Mars.s);
  let mg = `<b>Mangal dosha:</b> Mars is in house ${mL} from the Lagna and ${mM} from the Moon. `;
  mg += MH.includes(mL) || MH.includes(mM) ? (MH.includes(mL) ? "That is a manglik position from the Lagna" : "It is manglik only when counted from the Moon") + (strong ? ", but Mars in its own or exalted sign is a standard cancellation." : ".") : "Not manglik.";
  $("dos").innerHTML = [ks ? "<b>Kaal Sarp:</b> yes. All seven planets sit on one side of the Rahu–Ketu axis." : "<b>Kaal Sarp:</b> no. Planets sit on both sides of the Rahu–Ketu axis.", mg,
    R.ss.active ? `<b>Sade Sati:</b> running now (phase ${R.ss.phase} of 3), until about ${fmtMon(R.ss.until)}.` : `<b>Sade Sati:</b> not running. Next begins about ${fmtMon(R.ss.next)}.`].map(x => `<li>${x}</li>`).join("");
  $("t-varga").innerHTML = `<thead><tr><th>Area of life</th><th>Your chart in one line</th><th>Verdict</th></tr></thead><tbody>` +
    D.CHARTS.map(c => { const Z = analyze(R, c.id); return `<tr data-open-chart="${c.id}"><td><b>${esc(c.topic)}</b><span class="hi">${esc(c.en)} · ${c.hi}</span></td><td>${esc(Z.short)}</td><td><span class="vd ${Z.verdict === "Mostly supportive" ? "g" : Z.verdict === "Needs care" ? "b" : "m"}">${Z.verdict}</span></td></tr>`; }).join("") + "</tbody>";
  $("print-charts").innerHTML = ["MOON", "D9", "D10", "D7"].map(id => { const c = D.CHARTS.find(x => x.id === id); return `<div class="chart"><h3>${esc(c.en)} · ${c.hi}</h3>${chartSVG(chartTexts(R, id))}</div>`; }).join("");
  const link = shareLink(R.inp);
  $("b-wa").href = "https://wa.me/?text=" + encodeURIComponent(`${R.inp.name || "My"} Janam Kundali · जन्म कुंडली: ${link}`);
  renderMilan();
}


function readingHTML(X, big) {
  return `<p class="meta">${esc(X.when)} · ${esc(X.ages)}</p><h3>${esc(X.title)} <span class="h3h">${X.hi}</span></h3>
<span class="tone ${X.tone.cls}">${X.tone.label}</span><span class="tag">${esc(X.theme)}</span>
<p class="lead">${esc(X.paras[0])}</p>${X.paras.slice(1, big ? 9 : 2).map(p => `<p>${esc(p)}</p>`).join("")}
<div class="dw"><div class="do"><b>Make the most of it</b><ul>${X.dos.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div><div class="wt"><b>Watch for</b><ul>${X.watch.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div></div>
<p class="basis">Based on: ${esc(X.basis)}</p>`;
}
function renderStory(R, A, cur, adl, tr, nextAd, yg) {
  const now = new Date(), PLx = KD.PL, md = R.md, ad = R.ad, m = PLx[md.lord], hmd = R.r[md.lord].house, age = d => Math.max(0, Math.floor((d - R.birth) / YR));
  const nextMd = R.das[R.das.indexOf(md) + 1], left = Math.max(1, Math.round((md.end - now) / (YR / 12)));
  const trk = Object.fromEntries(tr.map(t => [t.k, t])), areaScore = {}, LA = PR.lifeAreas(R, A, yg), vmap = {Strong: 1, Good: 0.5, Mixed: 0, "Needs care": -1};
  Object.entries(KD.METER).forEach(([id, M]) => {
    let sc = 0;
    tr.forEach(t => { if (M.h.includes(t.hL)) sc += t.good ? 1 : -1; });
    [[ad.lord, adl.tone], [md.lord, cur.tone]].forEach(([k, T]) => { if (M.h.includes(R.r[k].house)) sc += ["rise", "good"].includes(T.cls) ? 1 : -1; });
    const L = LA.find(x => x.id === {money: "wealth", work: "career", love: "marriage"}[id]); if (L) sc += vmap[L.verdict];
    if (id === "calm" && (R.ss.active || (R.ss.next - now) < YR)) sc -= 1;
    if (id === "calm" && trk.Saturn && [4, 8, 1].includes(trk.Saturn.hM)) sc -= 1;
    areaScore[id] = Math.max(0, Math.min(4, Math.round(2 + sc)));
  });
  $("meters").innerHTML = Object.entries(KD.METER).map(([id, M]) => { const v = areaScore[id]; return `<div class="meter">${ART.draw(M.art, ["mint", "blush", "butter", "sky"][Object.keys(KD.METER).indexOf(id)], "reveal")}<b>${M.t}, next 12 months</b><strong>${M.w[v]}</strong><span class="dots" aria-label="${v + 1} of 5">${[0, 1, 2, 3, 4].map(i => `<i class="${i <= v ? "on" : ""}"></i>`).join("")}</span></div>`; }).join("");
  const span = 90, tint = {Sun: "butter", Moon: "sky", Mars: "blush", Mercury: "mint", Jupiter: "butter", Venus: "blush", Saturn: "sky", Rahu: "mint", Ketu: "sky"};
  let rib = "", acc = 0;
  R.das.forEach(d => { const a0 = Math.max(0, (d.start - R.birth) / YR), a1 = Math.min(span, (d.end - R.birth) / YR); if (a1 <= a0) return; const w = (a1 - a0) / span * 100; rib += `<span class="${d === md ? "cur" : ""}" style="width:${w.toFixed(2)}%;background:var(--${tint[d.lord]})" title="${PLx[d.lord].name}, ages ${Math.round(a0)}–${Math.round(a1)}">${w > 8.5 ? PLx[d.lord].name : ""}</span>`; acc += w; });
  const ageNow = (now - R.birth) / YR;
  $("ribbon").innerHTML = rib + `<em class="pin" style="left:${Math.min(96, Math.max(4, ageNow / span * 100)).toFixed(1)}%">You are ${Math.floor(ageNow)}</em>`;
  const rel = k => { if (k === md.lord) return ""; const r = hFrom(R.r[k].s, R.r[md.lord].s); return [6, 8, 12].includes(r) ? "It pulls a little against the bigger period, so expect a few detours." : [2, 11].includes(r) ? "Together with the bigger period it favours gains." : "It works smoothly with the bigger period."; };
  const ch = [], ha = R.r[ad.lord].house;
  ch.push({art: ART.house(ha, "mint", "reveal"), when: `Now until ${fmtMon(ad.end)}`, title: KD.AREA_T[ha], text: [`Inside the bigger period, ${PLx[ad.lord].name}, ${PLx[ad.lord].gloss}, sets the mood. It brings ${PLx[ad.lord].short} into ${KD.AREA[ha]}. ${rel(ad.lord)}`, KD.HDO[ha]]});
  if (nextAd) { const hn = R.r[nextAd.lord].house; ch.push({art: ART.house(hn, "sky", "reveal"), when: `From ${fmtMon(nextAd.start)}`, title: KD.AREA_T[hn], text: [`Then ${PLx[nextAd.lord].name}, ${PLx[nextAd.lord].gloss}, takes over until ${fmtMon(nextAd.end)}, shifting your attention to ${KD.AREA[hn]}. ${KD.TONE_P[PR.tone(PR.score(R, A, nextAd.lord)).cls]}`]}); }
  const sa = trk.Saturn, ju = trk.Jupiter, ra = trk.Rahu, ke = trk.Ketu;
  if (sa) ch.push({art: ART.draw("hourglass", "blush", "reveal"), when: sa.until.split(",")[0], title: R.ss.active ? "Shani's long lesson" : (R.ss.next - now) < 2 * YR ? `Shani's long lesson begins ${fmtMon(R.ss.next)}` : "Shani, the slow teacher", text: [`Shani moves slowly, spending about two and a half years in each sign. ${KD.SAT_P[sa.hM]} You will feel it most in ${KD.AREA[sa.hL]}.`, !R.ss.active && (R.ss.next - now) < 2 * YR ? `Then comes Sade Sati: seven and a half years of responsibility and slow, solid growth. It is not a curse; many people build their most lasting work in it.` : ""]});
  if (ju) ch.push({art: ART.draw("tree", "mint", "reveal"), when: ju.until.split(",")[0], title: `Guru's gift: ${KD.AREA_T[ju.hL].toLowerCase()}`, text: [`Guru, ${PLx.Jupiter.gloss}, changes sign about once a year. ${KD.JUP_P[ju.hM]} In your chart it lights up ${KD.AREA[ju.hL]}.`]});
  if (ra && ke) ch.push({art: ART.draw("boat", "sky", "reveal"), when: ra.until.split(",")[0], title: "The restless pair", text: [`Rahu and Ketu, the two shadow planets, stay about eighteen months in each sign. Rahu is stirring up ${KD.NODE_P[ra.hM]}, working through ${KD.AREA[ra.hL]}. Ketu, opposite, quietly loosens your grip on ${KD.AREA[ke.hL]}.`]});
  $("chapters").innerHTML = ch.map((c, i) => `<article class="ch"><div class="ch-art ${i % 2 ? "l" : "r"}">${c.art}</div><p class="when">${esc(c.when)}</p><h3>${esc(c.title)}</h3>${c.text.filter(Boolean).map(t => `<p>${esc(t)}</p>`).join("")}</article>`).join("");
  $("now-dw").innerHTML = `<div><h3>Lean into</h3><ul>${[KD.KAR[md.lord].do, KD.HDO[ha]].map(x => `<li>${esc(x)}</li>`).join("")}</ul></div><div><h3>Go easy on</h3><ul>${[KD.KAR[md.lord].watch, "Keep an eye on " + KD.HW[ha] + "."].map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>`;
  const tn = {Saturn: "Shani", Jupiter: "Guru", Rahu: "Rahu", Ketu: "Ketu"};
  const split = t => { const w = t.split(" "), k = Math.ceil(w.length / 2); return [w.slice(0, k).join(" "), w.slice(k).join(" ")]; };
  const sc = [], who = esc(R.inp.name && R.inp.name !== "Sample" ? R.inp.name : "You");
  sc.push({art: ART.draw("kundali", "blush", "st"), tint: "blush", l: "Your story,", r: "right now", sub: `${who} · age ${Math.floor((now - R.birth) / YR)}. Scroll to see what your chart says about the next few years.`});
  const yw = split(m.years);
  sc.push({art: ART.planet(md.lord, "butter", "st"), tint: "butter", l: esc(yw[0]), r: esc(yw[1]), sub: `${m.name}'s period, ${istParts(md.start).y} to ${fmtMon(md.end)}. ${esc(m.gist.charAt(0).toUpperCase() + m.gist.slice(1))}.`});
  const t1 = split(KD.AREA_T[ha]);
  sc.push({art: ART.house(ha, "mint", "st"), tint: "mint", l: esc(t1[0]), r: esc(t1[1]), sub: `Now until ${fmtMon(ad.end)}: ${PLx[ad.lord].name} brings ${PLx[ad.lord].short} into ${esc(KD.AREA[ha])}.`});
  if (nextAd) { const hn = R.r[nextAd.lord].house, t2 = split(KD.AREA_T[hn]); sc.push({art: ART.house(hn, "sky", "st"), tint: "sky", l: esc(t2[0]), r: esc(t2[1]), sub: `From ${fmtMon(nextAd.start)}: ${PLx[nextAd.lord].name} brings ${PLx[nextAd.lord].short} into ${esc(KD.AREA[hn])}.`}); }
  if (sa) { const soon = !R.ss.active && (R.ss.next - now) < 2 * YR; sc.push({art: ART.draw("hourglass", "blush", "st"), tint: "blush", l: R.ss.active || soon ? "Shani's long" : "Shani, the", r: R.ss.active || soon ? "lesson" : "slow teacher", sub: soon ? `Sade Sati begins ${fmtMon(R.ss.next)}: seven and a half years of responsibility and slow, solid growth.` : R.ss.active ? `Sade Sati runs until about ${fmtMon(R.ss.until)}. Patience now builds what lasts.` : esc(KD.SAT_P[sa.hM])}); }
  if (ju) sc.push({art: ART.draw("tree", "mint", "st"), tint: "mint", l: "Guru's", r: "gift", sub: `${esc(KD.JUP_P[ju.hM])} ${ju.until.split(",")[0]}.`});
  sc.push({art: ART.draw("kundali", "butter", "st"), tint: "butter", l: "Read the", r: "full story", sub: "Your next twelve months, your life in periods, and what to lean into, just below."});
  Story.set(sc);
  $("now-tech").innerHTML = `<p><b>${esc(PN[md.lord][0])} mahadasha, ${esc(PN[ad.lord][0])} antardasha.</b> ${esc(cur.paras[0])}</p><p>${esc(adl.text)}</p>` + tr.map(t => `<p><b>${tn[t.k]} in ${SIGN[t.s]}</b> (${ORD(t.hL)} from Lagna, ${ORD(t.hM)} from Moon). ${esc(t.text)} ${esc(t.until)}.</p>`).join("");
  revealArt();
}
let artObs = null;
function revealArt() {
  const els = document.querySelectorAll(".art.reveal:not(.in)");
  if (!("IntersectionObserver" in window)) { els.forEach(e => e.classList.add("in")); return; }
  if (!artObs) artObs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); artObs.unobserve(e.target); } }), {threshold: 0.25});
  els.forEach(e => artObs.observe(e));
}

function renderPredictions(R, yg) {
  const A = PR.ashtak(R), now = new Date();
  R.A = A;
  const cur = PR.dashaReading(R, A, R.md, yg), adl = PR.adLine(R, A, R.md, R.ad), tr = PR.transits(R, A, now);
  const nextAd = R.md.ads[R.md.ads.indexOf(R.ad) + 1] || (R.das[R.das.indexOf(R.md) + 1] || {}).ads?.[0];
  renderStory(R, A, cur, adl, tr, nextAd, yg);
  const LART = {career: "stairs", marriage: "rings", wealth: "coins"}, LT = {career: "mint", marriage: "blush", wealth: "butter"};
  $("life-cards").innerHTML = PR.lifeAreas(R, A, yg).map(L => `<article class="lc">${ART.draw(LART[L.id], LT[L.id], "reveal lc-art")}<h3>${esc(L.title)} <span class="hh">${L.hi}</span></h3><span class="tone ${{Strong: "rise", Good: "good", Mixed: "mixed", "Needs care": "test"}[L.verdict]}">${L.verdict}</span>
<p class="lead2">${esc(L.paras[0].replace(/^In short: /, "").replace(/^./, c => c.toUpperCase()))}</p>
${L.wins.length ? `<div class="wins"><b>When it matters most</b><ul>${L.wins.map(w => `<li>${esc(w)}</li>`).join("")}</ul></div>` : ""}
<details class="why"><summary>Why the chart says this</summary>${L.paras.slice(1).map(p => `<p>${esc(p)}</p>`).join("")}<p class="basis">Based on: ${esc(L.basis)}</p></details></article>`).join("");
  if (!mdSel || !R.das.some(d => d.lord === mdSel)) mdSel = R.md.lord;
  const yrs = d => (d.end - d.start) / YR;
  $("t-md").innerHTML = R.das.slice(0, 9).map(d => `<button type="button" class="tr${d === R.md ? " now" : ""}" role="tab" aria-selected="${d.lord === mdSel}" data-md="${d.lord}"><span><b>${PN[d.lord][0]}</b><span class="hi">${PN[d.lord][1]}</span></span><span class="bar"><i style="width:${Math.max(4, yrs(d) / 20 * 100).toFixed(1)}%"></i></span><span class="n">${fmtMon(d.start)} – ${fmtMon(d.end)}</span></button>`).join("");
  const md = R.das.find(d => d.lord === mdSel), X = PR.dashaReading(R, A, md, yg);
  const PLm = KD.PL[md.lord], hmd = R.r[md.lord].house;
  $("md-read").innerHTML = `<div class="ch-art r">${ART.planet(md.lord, "butter", "reveal")}</div><p class="meta">${esc(X.when)} · ${esc(X.ages)}</p><h3>${esc(PLm.years.replace("Your ", "The "))} <span class="h3h">${X.hi}</span></h3><span class="tone ${X.tone.cls}">${X.tone.label}</span>
<p class="lead">During ${PLm.name}'s period, ${esc(PLm.gist)}. In your chart it plays out mostly in ${esc(KD.AREA[hmd])}. ${esc(KD.TONE_P[X.tone.cls])}</p>
<div class="dw"><div class="do"><b>Make the most of it</b><ul>${X.dos.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div><div class="wt"><b>Watch for</b><ul>${X.watch.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div></div>
<details class="why"><summary>The astrology behind this period</summary>${X.paras.map(p => `<p>${esc(p)}</p>`).join("")}<p class="basis">Based on: ${esc(X.basis)}</p></details>` + `<h3 style="font-size:28px;margin-top:22px">Sub-periods <span class="h3h">अंतर्दशा</span></h3><div class="ads">` +
    md.ads.map(ad => { const L = PR.adLine(R, A, md, ad), c = ad.start <= now && now < ad.end; return `<div class="ad${c ? " cur" : ""}"><header><b>${PN[md.lord][0]}–${PN[ad.lord][0]}</b><span>${esc(L.when)} · age ${Math.max(0, Math.floor((ad.start - R.birth) / YR))}</span><span class="tag">${L.tone.label.replace("A ", "").replace(" period", "")}</span>${c ? '<span class="tag">now</span>' : ""}</header><p>${esc(L.text)}</p></div>`; }).join("") + "</div>";
  revealArt();
  const T = J.positions(now, R.c[1], R.c[2]);
  const lf = k => PN[k][lang === "hi" ? 3 : 2] + (["Mars","Mercury","Jupiter","Venus","Saturn"].includes(k) && T[k].speed < 0 ? "*" : "");
  const tt = layout(R.lag, k => k === "Lagna" ? R.lag : Math.floor(T[k].lon / 30), k => k === "Lagna" ? (lang === "hi" ? "ल" : "Asc") : lf(k));
  $("c-tr").innerHTML = chartSVG(tt);
  $("tr-sub").textContent = `Planets as they stand on ${fmtDate(now)}, placed in your houses from your ${SIGN[R.lag]} Lagna. * means retrograde.`;
  const mx = Math.max(...A.sav), hs = [...Array(12).keys()].map(i => ({h: i + 1, s: (R.lag + i) % 12, v: A.sav[(R.lag + i) % 12]}));
  $("sav").innerHTML = `<div class="savg" role="img" aria-label="Ashtakavarga points by house">${hs.map(x => `<div class="${x.v >= 30 ? "hiv" : x.v <= 24 ? "lov" : ""}"><span>${x.v}</span><i style="height:${(x.v / mx * 78).toFixed(0)}%"></i><small>${x.h}</small></div>`).join("")}</div><p class="small" style="margin:0">Houses 1 to 12 from your Lagna. Green is strong, red needs support.</p>`;
  const srt = hs.slice().sort((a, b) => b.v - a.v), s12 = hs[11].v, s11 = hs[10].v;
  $("sav-notes").innerHTML = `<ul><li>Strongest: your ${ORD(srt[0].h)} house of ${KD.HT[srt[0].h]} (${srt[0].v}) and ${ORD(srt[1].h)} house of ${KD.HS[srt[1].h]} (${srt[1].v}). These areas tend to flourish with less effort.</li>
<li>Needs support: your ${ORD(srt[11].h)} house of ${KD.HS[srt[11].h]} (${srt[11].v}) and ${ORD(srt[10].h)} house of ${KD.HS[srt[10].h]} (${srt[10].v}). Results here come through patience and conscious work.</li>
<li>${s11 > s12 ? `Your 11th house (${s11}) beats your 12th (${s12}): tradition reads this as earning more than you spend.` : `Your 12th house (${s12}) is close to or above your 11th (${s11}), so saving takes discipline.`} ${hs[0].v >= 25 ? `Your Lagna has ${hs[0].v} points, a sign of good vitality.` : `Your Lagna has ${hs[0].v} points, so health and confidence need care.`}</li></ul>`;
  $("bav").innerHTML = `<thead><tr><th>Planet</th>${hs.map(x => `<th>${x.h}</th>`).join("")}<th>Total</th></tr></thead><tbody>` + SEVEN.map(k => `<tr><td>${pname(k)}</td>${hs.map(x => { const v = A.bav[k][x.s]; return `<td${v >= 5 ? ' style="font-weight:600"' : ""}>${v}</td>`; }).join("")}<td>${A.bav[k].reduce((a, b) => a + b, 0)}</td></tr>`).join("") + `<tr><td><b>Total</b></td>${hs.map(x => `<td><b>${x.v}</b></td>`).join("")}<td><b>337</b></td></tr></tbody>`;
}

function shareLink(inp) {
  const q = new URLSearchParams({n: inp.name || "", d: inp.date, t: inp.time, c: CITIES[inp.city][0]});
  return location.origin + location.pathname + "#" + q.toString();
}

let mInp = null;
function renderMilan() {
  if (!res || !mInp) { $("milan").innerHTML = `<div class="score"><div class="dial">?<small>/36</small></div><p>Add the other person's birth details to see the score, koota by koota.</p></div>`; return; }
  let other;
  try { other = compute(mInp, 0); } catch (e) { $("milan").textContent = "Could not calculate the second chart."; return; }
  const meBoy = $("m-role").value === "boy", boy = meBoy ? res : other, girl = meBoy ? other : res;
  const M = milan(boy.pos.Moon.lon, girl.pos.Moon.lon), t = M.total;
  const verdict = t < 18 ? "Below 18: traditionally not recommended." : t < 25 ? "18–24: an average match, acceptable to many families." : t < 33 ? "25–32: a good match." : "33 or more: an excellent match.";
  const man = R => { const h1 = R.r.Mars.house, h2 = hFrom(R.r.Mars.s, R.moonS), MH = [1, 2, 4, 7, 8, 12]; return MH.includes(h1) ? "manglik (from Lagna)" : MH.includes(h2) ? "manglik from the Moon only" : "not manglik"; };
  const nadiZero = M.k[7][3] === 0, bhZero = M.k[6][3] === 0;
  $("milan").innerHTML = `<div class="score"><div class="dial">${t}<small>/36</small></div><div><b>${esc(boy.inp.name || "Groom")} & ${esc(girl.inp.name || "Bride")}</b><p style="margin:4px 0">${verdict}${nadiZero ? " Nadi dosha is present, which many pundits treat as serious unless cancelled." : ""}${bhZero ? " Bhakoot dosha is present." : ""}</p>
<p class="small" style="margin:0">Mangal: groom ${man(boy)}, bride ${man(girl)}. Pundits usually accept a match when both or neither are manglik.</p></div></div>
<div class="scroll"><table><thead><tr><th>Koota</th><th>Groom / Bride</th><th>Score</th><th>What it checks</th></tr></thead><tbody>` +
    M.k.map(x => `<tr><td>${x[0]}<span class="hi">${x[1]}</span></td><td>${esc(x[4])}</td><td class="n">${x[3]} / ${x[2]}<div class="bar"><i style="width:${x[3] / x[2] * 100}%"></i></div></td><td>${x[5]}</td></tr>`).join("") + `</tbody></table></div>`;
}

function run(inp, off) {
  try { res = compute(inp, off); render(); }
  catch (e) { $("r-sub").textContent = "Could not calculate this chart: " + e.message; console.error(e); }
}
const readForm = () => ({name: $("in-name").value.trim(), date: $("in-date").value, time: $("in-time").value, city: +$("in-city").value});
const fillForm = x => { $("in-name").value = x.name || ""; $("in-date").value = x.date; $("in-time").value = x.time; $("in-city").value = x.city; };
function start(inp) { base = inp; offset = 0; $("slider").value = 0; run(inp, 0); }

let raf = 0;
$("slider").addEventListener("input", () => { offset = +$("slider").value; cancelAnimationFrame(raf); raf = requestAnimationFrame(() => run(base, offset)); });
$("slider-reset").addEventListener("click", () => { offset = 0; $("slider").value = 0; run(base, 0); });
$("t-md").addEventListener("click", e => { const b = e.target.closest("[data-md]"); if (b) { mdSel = b.dataset.md; if (res) render(); } });
$("chips").addEventListener("click", e => { const b = e.target.closest("[data-chart]"); if (b) openChart(b.dataset.chart, false); });
$("t-varga").addEventListener("click", e => { const b = e.target.closest("[data-open-chart]"); if (b) openChart(b.dataset.openChart, true); });

const KEY = "kundali.saved.v1";
const loadSaved = () => { try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) { return []; } };
const storeSaved = a => { try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) {} };
function drawSaved() {
  const a = loadSaved();
  $("saved").innerHTML = a.length ? a.map((x, i) => `<span class="chip"><button type="button" data-open="${i}">${esc(x.name || "Unnamed")} · ${esc(x.date)}</button><button type="button" class="x" data-del="${i}" aria-label="Remove ${esc(x.name)}">✕</button></span>`).join("") : `<span class="small">No saved charts yet. Make one and press Save chart.</span>`;
  $("m-saved").innerHTML = `<option value="">Choose…</option>` + a.map((x, i) => `<option value="${i}">${esc(x.name || "Unnamed")} · ${esc(x.date)}</option>`).join("");
}
$("saved").addEventListener("click", e => {
  const o = e.target.closest("[data-open]"), d = e.target.closest("[data-del]"), a = loadSaved();
  if (o) { const x = a[+o.dataset.open]; fillForm(x); start(x); Story.goTo(document.body, 0); }
  if (d) { a.splice(+d.dataset.del, 1); storeSaved(a); drawSaved(); }
});
$("b-save").addEventListener("click", () => {
  if (!res) return;
  const a = loadSaved().filter(x => !(x.name === base.name && x.date === base.date && x.time === base.time));
  a.unshift(base); storeSaved(a.slice(0, 40)); drawSaved();
  $("b-save").textContent = "Saved ✓"; setTimeout(() => { $("b-save").textContent = "Save chart"; }, 1600);
});
$("b-link").addEventListener("click", async () => {
  if (!res) return;
  try { await navigator.clipboard.writeText(shareLink(base)); $("b-link").textContent = "Link copied ✓"; }
  catch (e) { $("b-link").textContent = "Copy failed"; }
  setTimeout(() => { $("b-link").textContent = "Copy link"; }, 1800);
});
$("b-pdf").addEventListener("click", () => window.print());
$("f").addEventListener("submit", e => { e.preventDefault(); const x = readForm(); if (!x.date || !x.time) return; start(x); try { localStorage.setItem("kundali.last", JSON.stringify(x)); } catch (err) {} history.replaceState(null, "", location.pathname); Story.goTo($("summary")); });
$("mf").addEventListener("submit", e => { e.preventDefault(); mInp = {name: $("m-name").value.trim(), date: $("m-date").value, time: $("m-time").value, city: +$("m-city").value}; renderMilan(); });
$("m-saved").addEventListener("change", () => { const x = loadSaved()[+$("m-saved").value]; if (!x) return; $("m-name").value = x.name || ""; $("m-date").value = x.date; $("m-time").value = x.time; $("m-city").value = x.city; mInp = x; renderMilan(); });
$("m-role").addEventListener("change", renderMilan);
function setLang(l) {
  lang = l; try { localStorage.setItem("kundali.lang", l); } catch (e) {}
  $("lang-en").setAttribute("aria-pressed", l === "en"); $("lang-hi").setAttribute("aria-pressed", l === "hi");
  if (res) render();
}
$("lang-en").addEventListener("click", () => setLang("en"));
$("lang-hi").addEventListener("click", () => setLang("hi"));

async function png() {
  if (!res) return;
  const R = res;
  try { await Promise.all(["400 40px 'Rozha One'", "600 24px Hind", "400 20px Hind"].map(f => document.fonts.load(f, "अआ Aa"))); } catch (e) {}
  const Wd = 1200, Ht = 1500, cv = document.createElement("canvas"); cv.width = Wd; cv.height = Ht;
  const g = cv.getContext("2d"), red = "#b81d13", ink = "#2a1410", soft = "#7a5a4f", gold = "#e8a400";
  g.fillStyle = "#ffffff"; g.fillRect(0, 0, Wd, Ht);
  g.fillStyle = red; g.fillRect(0, 0, Wd, 190); g.fillStyle = gold; g.fillRect(0, 190, Wd, 10);
  g.fillStyle = "#fff7ea"; g.font = "400 56px 'Rozha One', serif"; g.fillText("Janam Kundali · जन्म कुंडली", 60, 88);
  g.font = "500 30px Hind, sans-serif"; g.fillStyle = "#ffd77a";
  g.fillText(`${R.inp.name || "Kundali"} · ${fmtDate(R.birth)}, ${fmtTime(R.birth)} IST · ${R.c[0]}`, 60, 148);
  const drawChart = (x0, y0, S, texts, title) => {
    g.fillStyle = "#fff8ec"; g.fillRect(x0, y0, S, S);
    g.fillStyle = "#fdf0cf"; g.beginPath(); g.moveTo(x0 + S / 2, y0); g.lineTo(x0 + S * .75, y0 + S * .25); g.lineTo(x0 + S / 2, y0 + S / 2); g.lineTo(x0 + S * .25, y0 + S * .25); g.closePath(); g.fill();
    g.strokeStyle = red; g.lineWidth = 3; g.strokeRect(x0, y0, S, S); g.lineWidth = 2;
    LINES.forEach(l => { g.beginPath(); g.moveTo(x0 + l[0] * S, y0 + l[1] * S); g.lineTo(x0 + l[2] * S, y0 + l[3] * S); g.stroke(); });
    g.textAlign = "center"; g.textBaseline = "middle";
    texts.forEach(t => { g.fillStyle = t.num ? soft : ink; g.font = t.num ? "400 19px Hind, sans-serif" : "600 26px Hind, sans-serif"; g.fillText(t.t, x0 + t.x * S, y0 + t.y * S); });
    g.textAlign = "left"; g.textBaseline = "alphabetic"; g.fillStyle = ink; g.font = "400 32px 'Rozha One', serif"; g.fillText(title, x0, y0 - 18);
  };
  const cc = D.CHARTS.find(c => c.id === (chartSel === "D1" ? "D9" : chartSel)) || D.CHARTS[1];
  drawChart(60, 280, 520, chartTexts(R, "D1"), "Lagna (D1) · लग्न");
  drawChart(620, 280, 520, chartTexts(R, cc.id), `${cc.en.replace(/ \(.*\)/, "")} · ${cc.hi}`);
  let y = 870; g.fillStyle = ink; g.font = "400 32px 'Rozha One', serif"; g.fillText("Planets · ग्रह", 60, y);
  y += 20; const cols = [60, 300, 520, 680, 780];
  g.font = "600 20px Hind, sans-serif"; g.fillStyle = soft; ["Planet", "Sign", "Degree", "House", "Nakshatra"].forEach((h, i) => g.fillText(h, cols[i], y + 24));
  y += 34;
  R.rows.forEach(x => {
    y += 36; g.fillStyle = ink; g.font = "400 21px Hind, sans-serif";
    g.fillText(`${PN[x.k][0]} ${PN[x.k][1]}${x.retro ? " (R)" : ""}`, cols[0], y);
    g.fillText(`${SIGN[x.s]} ${SIGN_HI[x.s]}`, cols[1], y); g.fillText(deg(x.l), cols[2], y); g.fillText(String(x.house), cols[3], y);
    g.fillText(`${NAK[x.nk]} ${x.pada}`, cols[4], y);
    g.strokeStyle = "#eadbcc"; g.lineWidth = 1; g.beginPath(); g.moveTo(60, y + 12); g.lineTo(1140, y + 12); g.stroke();
  });
  y += 64; g.fillStyle = ink; g.font = "400 30px 'Rozha One', serif";
  g.fillText(`Rashi ${SIGN[R.moonS]} · Nakshatra ${NAK[R.r.Moon.nk]} · Dasha ${PN[R.md.lord][0]}–${PN[R.ad.lord][0]} to ${fmtMon(R.ad.end)}`, 60, y);
  const ak = D.AKSHAR[R.r.Moon.nk], pi = (R.r.Moon.pada - 1) * 2;
  y += 46; g.font = "400 24px Hind, sans-serif"; g.fillStyle = ink;
  g.fillText(`Name letter · नामाक्षर: ${ak[pi]} · ${ak[pi + 1]}    Tithi: ${D.TITHI[R.pc.tithi % 15 === 14 ? (R.pc.paksha ? 15 : 14) : R.pc.tithi % 15][0]} (${R.pc.paksha ? "Krishna" : "Shukla"})    Vaar: ${D.VAAR[R.pc.vaar][0]}`, 60, y);
  g.fillStyle = soft; g.font = "400 18px Hind, sans-serif"; g.fillText("Lahiri ayanamsa · whole-sign houses · mean Rahu · " + location.host + location.pathname, 60, Ht - 30);
  cv.toBlob(b => {
    const a = document.createElement("a"); a.href = URL.createObjectURL(b);
    a.download = `kundali-${(R.inp.name || "chart").replace(/[^\wऀ-ॿ-]+/g, "-")}.png`;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }, "image/png");
}
$("b-png").addEventListener("click", png);
const navLinks = [...document.querySelectorAll(".links a")];
const spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) navLinks.forEach(a => { const on = a.getAttribute("href") === "#" + e.target.id; a.setAttribute("aria-current", on); if (on) a.parentElement.scrollLeft = a.offsetLeft - 24; }); }), {rootMargin: "-45% 0px -50% 0px"});
navLinks.forEach(a => { const t = document.querySelector(a.getAttribute("href")); if (t) spy.observe(t); });
document.addEventListener("click", e => { const m = document.querySelector(".more[open]"); if (m && !m.contains(e.target)) m.open = false; });

function fromHash() {
  const q = new URLSearchParams(location.hash.slice(1));
  if (!q.get("d") || !q.get("t")) return null;
  const ci = CITIES.findIndex(c => c[0] === q.get("c"));
  return {name: q.get("n") || "", date: q.get("d"), time: q.get("t"), city: ci < 0 ? 19 : ci};
}
let first = fromHash() || {name: "Sample", date: "1995-08-15", time: "10:30", city: CITIES.findIndex(c => c[0] === "Delhi")};
if (!location.hash) { try { const l = JSON.parse(localStorage.getItem("kundali.last") || "null"); if (l && l.date) first = l; } catch (e) {} }
fillForm(first); drawSaved(); setLang(lang); start(first);
window.addEventListener("hashchange", () => { const h = fromHash(); if (h) { fillForm(h); start(h); } });
}
