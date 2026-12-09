{
const J = Jyotish;
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const IST = 5.5 * 3600000;

const CITIES = [["Agra",27.18,78.01],["Ahmedabad",23.02,72.57],["Ajmer",26.45,74.64],["Aligarh",27.88,78.08],["Amritsar",31.63,74.87],["Aurangabad",19.88,75.34],["Ayodhya",26.80,82.20],["Azamgarh",26.07,83.18],["Bareilly",28.37,79.43],["Bengaluru",12.97,77.59],["Bhagalpur",25.24,86.97],["Bhopal",23.26,77.41],["Bhubaneswar",20.30,85.82],["Bikaner",28.02,73.31],["Chandigarh",30.73,76.78],["Chennai",13.08,80.27],["Coimbatore",11.02,76.96],["Cuttack",20.46,85.88],["Dehradun",30.32,78.03],["Delhi",28.61,77.21],["Dhanbad",23.80,86.43],["Faridabad",28.41,77.32],["Fatehpur",25.93,80.81],["Gangtok",27.33,88.61],["Gaya",24.79,85.00],["Ghaziabad",28.67,77.45],["Gorakhpur",26.76,83.37],["Gurugram",28.46,77.03],["Guwahati",26.14,91.74],["Gwalior",26.22,78.18],["Haridwar",29.95,78.16],["Hyderabad",17.39,78.49],["Imphal",24.82,93.94],["Indore",22.72,75.86],["Jabalpur",23.18,79.99],["Jaipur",26.91,75.79],["Jalandhar",31.33,75.58],["Jammu",32.73,74.86],["Jamshedpur",22.80,86.20],["Jaunpur",25.75,82.68],["Jhansi",25.45,78.57],["Jodhpur",26.24,73.02],["Kanpur",26.45,80.33],["Kaushambi",25.53,81.38],["Kochi",9.93,76.27],["Kolkata",22.57,88.36],["Kota",25.21,75.86],["Kozhikode",11.26,75.78],["Lucknow",26.85,80.95],["Ludhiana",30.90,75.86],["Madurai",9.93,78.12],["Mangaluru",12.91,74.86],["Mathura",27.49,77.67],["Meerut",28.98,77.71],["Mirzapur",25.15,82.57],["Moradabad",28.84,78.77],["Mumbai",19.08,72.88],["Muzaffarpur",26.12,85.39],["Mysuru",12.30,76.64],["Nagpur",21.15,79.09],["Nashik",20.00,73.79],["Noida",28.54,77.39],["Panaji",15.49,73.83],["Patna",25.59,85.14],["Pratapgarh (UP)",25.90,81.95],["Prayagraj (Allahabad)",25.4358,81.8463],["Puducherry",11.94,79.81],["Pune",18.52,73.86],["Raipur",21.25,81.63],["Rajkot",22.30,70.80],["Ranchi",23.34,85.31],["Rewa",24.53,81.30],["Rishikesh",30.09,78.27],["Satna",24.60,80.83],["Shillong",25.58,91.89],["Shimla",31.10,77.17],["Siliguri",26.73,88.40],["Srinagar",34.08,74.80],["Sultanpur",26.26,82.07],["Surat",21.17,72.83],["Thiruvananthapuram",8.52,76.94],["Tiruchirappalli",10.79,78.70],["Udaipur",24.59,73.71],["Vadodara",22.31,73.18],["Varanasi",25.32,82.97],["Vijayawada",16.51,80.65],["Visakhapatnam",17.69,83.22]];

const SIGN = ["Mesha","Vrishabha","Mithuna","Karka","Simha","Kanya","Tula","Vrishchika","Dhanu","Makara","Kumbha","Meena"];
const SIGN_HI = ["मेष","वृषभ","मिथुन","कर्क","सिंह","कन्या","तुला","वृश्चिक","धनु","मकर","कुंभ","मीन"];
const SIGN_EN = ["Aries","Taurus","Gemini","Cancer","Leo","Virgo","Libra","Scorpio","Sagittarius","Capricorn","Aquarius","Pisces"];
const LORD = ["Mars","Venus","Mercury","Moon","Sun","Mercury","Venus","Mars","Jupiter","Saturn","Saturn","Jupiter"];
const NAK = ["Ashwini","Bharani","Krittika","Rohini","Mrigashira","Ardra","Punarvasu","Pushya","Ashlesha","Magha","Purva Phalguni","Uttara Phalguni","Hasta","Chitra","Swati","Vishakha","Anuradha","Jyeshtha","Mula","Purva Ashadha","Uttara Ashadha","Shravana","Dhanishta","Shatabhisha","Purva Bhadrapada","Uttara Bhadrapada","Revati"];
const NAK_HI = ["अश्विनी","भरणी","कृत्तिका","रोहिणी","मृगशिरा","आर्द्रा","पुनर्वसु","पुष्य","आश्लेषा","मघा","पूर्वा फाल्गुनी","उत्तरा फाल्गुनी","हस्त","चित्रा","स्वाति","विशाखा","अनुराधा","ज्येष्ठा","मूल","पूर्वाषाढ़ा","उत्तराषाढ़ा","श्रवण","धनिष्ठा","शतभिषा","पूर्वा भाद्रपद","उत्तरा भाद्रपद","रेवती"];
const PL = ["Lagna","Sun","Moon","Mars","Mercury","Jupiter","Venus","Saturn","Rahu","Ketu"];
const PN = {Lagna:["Lagna","लग्न","Asc","ल"],Sun:["Surya","सूर्य","Su","सू"],Moon:["Chandra","चंद्र","Mo","चं"],Mars:["Mangal","मंगल","Ma","मं"],Mercury:["Budh","बुध","Me","बु"],Jupiter:["Guru","गुरु","Ju","गु"],Venus:["Shukra","शुक्र","Ve","शु"],Saturn:["Shani","शनि","Sa","श"],Rahu:["Rahu","राहु","Ra","रा"],Ketu:["Ketu","केतु","Ke","के"]};
const EXALT = {Sun:0,Moon:1,Mars:9,Mercury:5,Jupiter:3,Venus:11,Saturn:6};
const OWN = {Sun:[4],Moon:[3],Mars:[0,7],Mercury:[2,5],Jupiter:[8,11],Venus:[1,6],Saturn:[9,10]};
const COMB = {Moon:12,Mars:17,Mercury:14,Jupiter:11,Venus:10,Saturn:15};
const BEAD = {Sun:"12-mukhi (or 1-mukhi)",Moon:"2-mukhi",Mars:"3-mukhi",Mercury:"4-mukhi",Jupiter:"5-mukhi",Venus:"6-mukhi",Saturn:"7-mukhi",Rahu:"8-mukhi",Ketu:"9-mukhi"};
const MON = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

let lang = "en", cur = null, res = null;
try { lang = localStorage.getItem("kundali.lang") || "en"; } catch (e) {}

$("in-city").innerHTML = CITIES.map((c, i) => `<option value="${i}">${esc(c[0])}</option>`).join("");

const istParts = d => { const x = new Date(d.getTime() + IST); return {y:x.getUTCFullYear(),m:x.getUTCMonth(),d:x.getUTCDate(),h:x.getUTCHours(),mi:x.getUTCMinutes()}; };
const fmtDate = d => { const p = istParts(d); return `${p.d} ${MON[p.m]} ${p.y}`; };
const fmtMon = d => { const p = istParts(d); return `${MON[p.m]} ${p.y}`; };
const fmtTime = d => { const p = istParts(d); const h12 = (p.h % 12) || 12; return `${h12}:${String(p.mi).padStart(2,"0")} ${p.h < 12 ? "AM" : "PM"}`; };
const deg = l => { const x = l % 30; const d = Math.floor(x); const m = Math.floor((x - d) * 60); return `${d}°${String(m).padStart(2,"0")}′`; };
const pname = k => `${PN[k][0]}<span class="hi">${PN[k][1]}</span>`;

function compute(inp) {
  const [y, m, d] = inp.date.split("-").map(Number);
  const [h, mi] = inp.time.split(":").map(Number);
  const c = CITIES[inp.city];
  const birth = new Date(Date.UTC(y, m - 1, d, h, mi) - IST);
  const pos = J.positions(birth, c[1], c[2]);
  const lag = Math.floor(pos.Lagna.lon / 30), moonS = Math.floor(pos.Moon.lon / 30);
  const rows = PL.map(k => {
    const l = pos[k].lon, s = Math.floor(l / 30), nk = Math.floor(l / (360 / 27));
    const tags = [];
    if (k in EXALT) {
      if (s === EXALT[k]) tags.push("exalted · उच्च");
      if (s === (EXALT[k] + 6) % 12) tags.push("debilitated · नीच");
      if (OWN[k].includes(s)) tags.push("own sign · स्वराशि");
    }
    if (["Mars","Mercury","Jupiter","Venus","Saturn"].includes(k) && pos[k].speed < 0) tags.push("retrograde · वक्री");
    if (k in COMB) { const sep = Math.abs(((l - pos.Sun.lon + 540) % 360) - 180); if (sep < COMB[k]) tags.push("combust · अस्त"); }
    return {k, l, s, house: (s - lag + 12) % 12 + 1, nk, pada: Math.floor((l % (360 / 27)) / (360 / 108)) + 1, retro: tags.some(t => t.startsWith("retro")), tags};
  });
  const das = J.dashas(birth, pos.Moon.lon);
  const now = new Date();
  const md = das.find(x => x.start <= now && now < x.end) || das[0];
  const ad = md.ads.find(x => x.start <= now && now < x.end);
  const r = Object.fromEntries(rows.map(x => [x.k, x]));
  const arc = (x, a, b) => ((x - a + 360) % 360) < ((b - a + 360) % 360);
  const seven = ["Sun","Moon","Mars","Mercury","Jupiter","Venus","Saturn"].map(k => pos[k].lon);
  const ks = seven.every(x => arc(x, pos.Rahu.lon, pos.Ketu.lon)) || seven.every(x => arc(x, pos.Ketu.lon, pos.Rahu.lon));
  const MH = [1,2,4,7,8,12];
  const mFromL = r.Mars.house, mFromM = (r.Mars.s - moonS + 12) % 12 + 1;
  const marsStrong = r.Mars.s === 0 || r.Mars.s === 7 || r.Mars.s === 9;
  return {inp, c, birth, pos, rows, r, lag, moonS, das, md, ad, ks, mFromL, mFromM, marsMan: MH.includes(mFromL) || MH.includes(mFromM), marsStrong, mh: MH, ss: J.sadeSati(moonS, now), win: J.lagnaWindow(birth, c[1], c[2]), nav: Object.fromEntries(PL.map(k => [k, J.navamsa(pos[k].lon)]))};
}

const ANCH = {1:[.5,.25,"k"],2:[.25,.1,"t"],3:[.1,.25,"l"],4:[.25,.5,"k"],5:[.1,.75,"l"],6:[.25,.9,"b"],7:[.5,.75,"k"],8:[.75,.9,"b"],9:[.9,.75,"r"],10:[.75,.5,"k"],11:[.9,.25,"r"],12:[.75,.1,"t"]};
const NUMP = {1:[.5,.445],2:[.25,.195],3:[.195,.25],4:[.43,.5],5:[.195,.75],6:[.25,.805],7:[.5,.565],8:[.75,.805],9:[.805,.75],10:[.57,.5],11:[.805,.25],12:[.75,.195]};

function layout(lagSign, signOf, labelOf) {
  const items = {};
  for (let h = 1; h <= 12; h++) items[h] = [];
  PL.forEach(k => { const s = signOf(k); const h = (s - lagSign + 12) % 12 + 1; items[h].push(labelOf(k)); });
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
const LINES = [[0,0,1,1],[1,0,0,1],[.5,0,1,.5],[1,.5,.5,1],[.5,1,0,.5],[0,.5,.5,0]];

function chartSVG(texts) {
  const S = 400, P = 6, W = S - 2 * P;
  const X = v => (P + v * W).toFixed(1);
  let s = `<svg viewBox="0 0 ${S} ${S}" role="img" aria-label="North Indian chart">`;
  s += `<polygon points="${X(.5)},${X(0)} ${X(.75)},${X(.25)} ${X(.5)},${X(.5)} ${X(.25)},${X(.25)}" fill="var(--goldbg)"/>`;
  s += `<rect x="${P}" y="${P}" width="${W}" height="${W}" fill="none" stroke="var(--red)" stroke-width="2"/>`;
  s += LINES.map(l => `<line x1="${X(l[0])}" y1="${X(l[1])}" x2="${X(l[2])}" y2="${X(l[3])}" stroke="var(--red)" stroke-width="1.2"/>`).join("");
  s += texts.map(t => t.num ? `<text x="${X(t.x)}" y="${X(t.y)}" text-anchor="middle" dominant-baseline="central" font-size="14" fill="var(--soft)">${esc(t.t)}</text>` : `<text x="${X(t.x)}" y="${X(t.y)}" text-anchor="middle" dominant-baseline="central" font-size="19" font-weight="600" fill="var(--ink)">${esc(t.t)}</text>`).join("");
  return s + "</svg>";
}

function labelFn(R) { return k => { const ab = PN[k][lang === "hi" ? 3 : 2]; return ab + (R.r[k].retro ? "*" : ""); }; }

function render() {
  const R = res, i = R.inp;
  $("r-title").textContent = i.name || "Kundali";
  $("r-sub").textContent = `${fmtDate(R.birth)}, ${fmtTime(R.birth)} IST · ${R.c[0]}`;
  const r = R.r;
  const facts = [
    ["Lagna · लग्न", `${SIGN[R.lag]} ${SIGN_HI[R.lag]}`, deg(r.Lagna.l)],
    ["Rashi · राशि", `${SIGN[R.moonS]} ${SIGN_HI[R.moonS]}`, SIGN_EN[R.moonS] + " Moon"],
    ["Nakshatra · नक्षत्र", `${NAK[r.Moon.nk]}`, `${NAK_HI[r.Moon.nk]}, pada ${r.Moon.pada}`],
    ["Dasha now · वर्तमान दशा", `${PN[R.md.lord][0]}–${PN[R.ad.lord][0]}`, `${PN[R.md.lord][1]}–${PN[R.ad.lord][1]}, to ${fmtMon(R.ad.end)}`]
  ];
  $("facts").innerHTML = facts.map(f => `<div class="fact"><small>${f[0]}</small><b>${esc(f[1])}</b><small>${esc(f[2])}</small></div>`).join("");
  const lf = labelFn(R);
  $("c-d1").innerHTML = chartSVG(layout(R.lag, k => r[k].s, lf));
  $("c-d9").innerHTML = chartSVG(layout(R.nav.Lagna, k => R.nav[k], lf));
  const w = R.win, mins = w.start ? Math.round((R.birth - w.start) / 60000) : 999, mins2 = w.end ? Math.round((w.end - R.birth) / 60000) : 999;
  $("win").innerHTML = `<b>Birth time check:</b> this ${esc(SIGN[R.lag])} Lagna holds for births from ${w.start ? fmtTime(w.start) : "—"} to ${w.end ? fmtTime(w.end) : "—"}. ` +
    (Math.min(mins, mins2) < 15 ? `That is only ${Math.min(mins, mins2)} minutes from the time entered, so confirm the exact time before relying on the houses.` : `The time entered has a comfortable margin.`) +
    ` Dasha dates move about a month for every 10 minutes of birth time. * marks a retrograde (vakri) planet.`;
  $("t-pl").innerHTML = `<thead><tr><th>Planet</th><th>Sign</th><th>Degree</th><th>House</th><th>Nakshatra</th><th>Notes</th></tr></thead><tbody>` +
    R.rows.map(x => `<tr><td>${pname(x.k)}</td><td>${SIGN[x.s]}<span class="hi">${SIGN_HI[x.s]}</span></td><td class="n">${deg(x.l)}</td><td class="n">${x.house}</td><td>${NAK[x.nk]} ${x.pada}<span class="hi">${NAK_HI[x.nk]}</span></td><td>${x.tags.map(t => `<span class="tag">${t}</span>`).join("")}</td></tr>`).join("") + "</tbody>";
  const now = new Date();
  $("t-md").innerHTML = `<thead><tr><th>Mahadasha</th><th>From</th><th>To</th></tr></thead><tbody>` +
    R.das.slice(0, 9).map(d => `<tr class="${d === R.md ? "now" : ""}"><td>${pname(d.lord)}</td><td class="n">${fmtMon(d.start)}</td><td class="n">${fmtMon(d.end)}</td></tr>`).join("") + "</tbody>";
  $("ad-h").textContent = `Antardashas in ${PN[R.md.lord][0]} · ${PN[R.md.lord][1]} की अंतर्दशा`;
  $("t-ad").innerHTML = `<thead><tr><th>Antardasha</th><th>From</th><th>To</th></tr></thead><tbody>` +
    R.md.ads.map(d => `<tr class="${d.start <= now && now < d.end ? "now" : ""}"><td>${pname(d.lord)}</td><td class="n">${fmtMon(d.start)}</td><td class="n">${fmtMon(d.end)}</td></tr>`).join("") + "</tbody>";
  const lagL = LORD[R.lag], rasL = LORD[R.moonS];
  const next = R.das[R.das.indexOf(R.md) + 1];
  const cards = [
    [`${BEAD[lagL]}`, `For your Lagna lord ${PN[lagL][0]} (${PN[lagL][1]}). Most pundits treat this as the main bead.`],
    [`${BEAD[R.md.lord]}`, `For the running ${PN[R.md.lord][0]} mahadasha, until ${fmtMon(R.md.end)}.` + (next && (R.md.end - now) < 3 * 365.25 * 864e5 ? ` After that, ${PN[next.lord][0]} mahadasha points to the ${BEAD[next.lord]}.` : "")],
    [`${BEAD[rasL]}`, `For your Moon-sign lord ${PN[rasL][0]} (${PN[rasL][1]}).`]
  ];
  if (R.ss.active || (R.ss.next - now) < 2 * 365.25 * 864e5) cards.push(["7-mukhi", "The usual bead for Shani's Sade Sati (see doshas)."]);
  const seen = new Set();
  $("rud").innerHTML = cards.filter(c => !seen.has(c[0] + c[1]) && seen.add(c[0] + c[1])).map(c => `<div class="card"><b>${c[0]}</b><p>${c[1]}</p></div>`).join("");
  const dl = [];
  dl.push(R.ks ? "<b>Kaal Sarp:</b> yes. All seven planets sit on one side of the Rahu–Ketu axis." : "<b>Kaal Sarp:</b> no. Planets sit on both sides of the Rahu–Ketu axis.");
  let mg = `<b>Mangal dosha:</b> Mars is in house ${R.mFromL} from the Lagna and ${R.mFromM} from the Moon. `;
  mg += R.marsMan ? (R.mh.includes(R.mFromL) ? "That is a manglik position from the Lagna" : "It is manglik only when counted from the Moon") + (R.marsStrong ? ", but Mars in its own or exalted sign is a standard cancellation." : ".") : "Not manglik.";
  dl.push(mg);
  dl.push(R.ss.active ? `<b>Sade Sati:</b> running now (phase ${R.ss.phase} of 3), until about ${fmtMon(R.ss.until)}.` : `<b>Sade Sati:</b> not running. Next begins about ${fmtMon(R.ss.next)}.`);
  $("dos").innerHTML = dl.map(x => `<li>${x}</li>`).join("");
}

function run(inp) {
  try { res = compute(inp); render(); }
  catch (e) { $("win").textContent = "Could not calculate this chart: " + e.message; }
}

function readForm() { return {name: $("in-name").value.trim(), date: $("in-date").value, time: $("in-time").value, city: +$("in-city").value}; }
function fillForm(x) { $("in-name").value = x.name; $("in-date").value = x.date; $("in-time").value = x.time; $("in-city").value = x.city; }

const KEY = "kundali.saved.v1";
const loadSaved = () => { try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) { return []; } };
const storeSaved = a => { try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) {} };
function drawSaved() {
  const a = loadSaved();
  $("saved").innerHTML = a.length ? a.map((x, i) => `<span class="chip"><button type="button" data-open="${i}">${esc(x.name || "Unnamed")} · ${esc(x.date)}</button><button type="button" class="x" data-del="${i}" aria-label="Remove ${esc(x.name)}">✕</button></span>`).join("") : `<span class="small">No saved charts yet. Make one and press Save chart.</span>`;
}
$("saved").addEventListener("click", e => {
  const o = e.target.closest("[data-open]"), d = e.target.closest("[data-del]"), a = loadSaved();
  if (o) { const x = a[+o.dataset.open]; fillForm(x); run(x); window.scrollTo({top: 0, behavior: "smooth"}); }
  if (d) { a.splice(+d.dataset.del, 1); storeSaved(a); drawSaved(); }
});
$("b-save").addEventListener("click", () => {
  if (!res) return;
  const a = loadSaved().filter(x => !(x.name === res.inp.name && x.date === res.inp.date && x.time === res.inp.time));
  a.unshift(res.inp); storeSaved(a.slice(0, 40)); drawSaved();
  $("b-save").textContent = "Saved ✓"; setTimeout(() => { $("b-save").textContent = "Save chart"; }, 1600);
});
$("f").addEventListener("submit", e => { e.preventDefault(); const x = readForm(); if (!x.date || !x.time) return; run(x); try { localStorage.setItem("kundali.last", JSON.stringify(x)); } catch (err) {} });
function setLang(l) {
  lang = l; try { localStorage.setItem("kundali.lang", l); } catch (e) {}
  $("lang-en").setAttribute("aria-pressed", l === "en"); $("lang-hi").setAttribute("aria-pressed", l === "hi");
  if (res) render();
}
$("lang-en").addEventListener("click", () => setLang("en"));
$("lang-hi").addEventListener("click", () => setLang("hi"));

async function png() {
  if (!res) return;
  const R = res, cs = getComputedStyle(document.body);
  try { await Promise.all(["400 40px 'Rozha One'", "600 24px Hind", "400 20px Hind"].map(f => document.fonts.load(f, "अआ Aa"))); } catch (e) {}
  const Wd = 1200, Ht = 1430, cv = document.createElement("canvas"); cv.width = Wd; cv.height = Ht;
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
  const lf = labelFn(R);
  drawChart(60, 280, 520, layout(R.lag, k => R.r[k].s, lf), "Lagna (D1) · लग्न");
  drawChart(620, 280, 520, layout(R.nav.Lagna, k => R.nav[k], lf), "Navamsa (D9) · नवांश");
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
  g.fillStyle = soft; g.font = "400 18px Hind, sans-serif"; g.fillText("Lahiri ayanamsa · whole-sign houses · mean Rahu", 60, Ht - 30);
  cv.toBlob(b => {
    const a = document.createElement("a"); a.href = URL.createObjectURL(b);
    a.download = `kundali-${(R.inp.name || "chart").replace(/[^\wऀ-ॿ-]+/g, "-")}.png`;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }, "image/png");
}
$("b-png").addEventListener("click", png);

let start = {name: "Sample", date: "1995-08-15", time: "10:30", city: CITIES.findIndex(c => c[0] === "Delhi")};
try { const l = JSON.parse(localStorage.getItem("kundali.last") || "null"); if (l && l.date) start = l; } catch (e) {}
fillForm(start); setLang(lang); run(start); drawSaved();
}
