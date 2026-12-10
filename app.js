{
const J = Jyotish, D = KDL;
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const IST = 5.5 * 3600000, YR = 365.25 * 864e5;

const CITIES = [["Agra",27.18,78.01,"आगरा"],["Ahmedabad",23.02,72.57,"अहमदाबाद"],["Ajmer",26.45,74.64,"अजमेर"],["Aligarh",27.88,78.08,"अलीगढ़"],["Amritsar",31.63,74.87,"अमृतसर"],["Aurangabad",19.88,75.34,"औरंगाबाद"],["Ayodhya",26.80,82.20,"अयोध्या"],["Azamgarh",26.07,83.18,"आज़मगढ़"],["Bareilly",28.37,79.43,"बरेली"],["Bengaluru",12.97,77.59,"बेंगलुरु"],["Bhagalpur",25.24,86.97,"भागलपुर"],["Bhopal",23.26,77.41,"भोपाल"],["Bhubaneswar",20.30,85.82,"भुवनेश्वर"],["Bikaner",28.02,73.31,"बीकानेर"],["Chandigarh",30.73,76.78,"चंडीगढ़"],["Chennai",13.08,80.27,"चेन्नई"],["Coimbatore",11.02,76.96,"कोयंबटूर"],["Cuttack",20.46,85.88,"कटक"],["Dehradun",30.32,78.03,"देहरादून"],["Delhi",28.61,77.21,"दिल्ली"],["Dhanbad",23.80,86.43,"धनबाद"],["Faridabad",28.41,77.32,"फ़रीदाबाद"],["Fatehpur",25.93,80.81,"फ़तेहपुर"],["Gangtok",27.33,88.61,"गंगटोक"],["Gaya",24.79,85.00,"गया"],["Ghaziabad",28.67,77.45,"ग़ाज़ियाबाद"],["Gorakhpur",26.76,83.37,"गोरखपुर"],["Gurugram",28.46,77.03,"गुरुग्राम"],["Guwahati",26.14,91.74,"गुवाहाटी"],["Gwalior",26.22,78.18,"ग्वालियर"],["Haridwar",29.95,78.16,"हरिद्वार"],["Hyderabad",17.39,78.49,"हैदराबाद"],["Imphal",24.82,93.94,"इंफाल"],["Indore",22.72,75.86,"इंदौर"],["Jabalpur",23.18,79.99,"जबलपुर"],["Jaipur",26.91,75.79,"जयपुर"],["Jalandhar",31.33,75.58,"जालंधर"],["Jammu",32.73,74.86,"जम्मू"],["Jamshedpur",22.80,86.20,"जमशेदपुर"],["Jaunpur",25.75,82.68,"जौनपुर"],["Jhansi",25.45,78.57,"झांसी"],["Jodhpur",26.24,73.02,"जोधपुर"],["Kanpur",26.45,80.33,"कानपुर"],["Kaushambi",25.53,81.38,"कौशांबी"],["Kochi",9.93,76.27,"कोच्चि"],["Kolkata",22.57,88.36,"कोलकाता"],["Kota",25.21,75.86,"कोटा"],["Kozhikode",11.26,75.78,"कोझिकोड"],["Lucknow",26.85,80.95,"लखनऊ"],["Ludhiana",30.90,75.86,"लुधियाना"],["Madurai",9.93,78.12,"मदुरै"],["Mangaluru",12.91,74.86,"मंगलुरु"],["Mathura",27.49,77.67,"मथुरा"],["Meerut",28.98,77.71,"मेरठ"],["Mirzapur",25.15,82.57,"मिर्ज़ापुर"],["Moradabad",28.84,78.77,"मुरादाबाद"],["Mumbai",19.08,72.88,"मुंबई"],["Muzaffarpur",26.12,85.39,"मुज़फ़्फ़रपुर"],["Mysuru",12.30,76.64,"मैसूरु"],["Nagpur",21.15,79.09,"नागपुर"],["Nashik",20.00,73.79,"नासिक"],["Noida",28.54,77.39,"नोएडा"],["Panaji",15.49,73.83,"पणजी"],["Patna",25.59,85.14,"पटना"],["Pratapgarh (UP)",25.90,81.95,"प्रतापगढ़ (उ.प्र.)"],["Prayagraj (Allahabad)",25.4358,81.8463,"प्रयागराज (इलाहाबाद)"],["Puducherry",11.94,79.81,"पुदुच्चेरी"],["Pune",18.52,73.86,"पुणे"],["Raipur",21.25,81.63,"रायपुर"],["Rajkot",22.30,70.80,"राजकोट"],["Ranchi",23.34,85.31,"रांची"],["Rewa",24.53,81.30,"रीवा"],["Rishikesh",30.09,78.27,"ऋषिकेश"],["Satna",24.60,80.83,"सतना"],["Shillong",25.58,91.89,"शिलांग"],["Shimla",31.10,77.17,"शिमला"],["Siliguri",26.73,88.40,"सिलीगुड़ी"],["Srinagar",34.08,74.80,"श्रीनगर"],["Sultanpur",26.26,82.07,"सुल्तानपुर"],["Surat",21.17,72.83,"सूरत"],["Thiruvananthapuram",8.52,76.94,"तिरुवनंतपुरम"],["Tiruchirappalli",10.79,78.70,"तिरुचिरापल्ली"],["Udaipur",24.59,73.71,"उदयपुर"],["Vadodara",22.31,73.18,"वडोदरा"],["Varanasi",25.32,82.97,"वाराणसी"],["Vijayawada",16.51,80.65,"विजयवाड़ा"],["Visakhapatnam",17.69,83.22,"विशाखापत्तनम"]];
const SIGN_RO = ["Mesha","Vrishabha","Mithuna","Karka","Simha","Kanya","Tula","Vrishchika","Dhanu","Makara","Kumbha","Meena"];
const SIGN_HI = ["मेष","वृषभ","मिथुन","कर्क","सिंह","कन्या","तुला","वृश्चिक","धनु","मकर","कुंभ","मीन"];
const SIGN_EN = ["Aries","Taurus","Gemini","Cancer","Leo","Virgo","Libra","Scorpio","Sagittarius","Capricorn","Aquarius","Pisces"];
const LORD = ["Mars","Venus","Mercury","Moon","Sun","Mercury","Venus","Mars","Jupiter","Saturn","Saturn","Jupiter"];
const NAK_RO = ["Ashwini","Bharani","Krittika","Rohini","Mrigashira","Ardra","Punarvasu","Pushya","Ashlesha","Magha","Purva Phalguni","Uttara Phalguni","Hasta","Chitra","Swati","Vishakha","Anuradha","Jyeshtha","Mula","Purva Ashadha","Uttara Ashadha","Shravana","Dhanishta","Shatabhisha","Purva Bhadrapada","Uttara Bhadrapada","Revati"];
const NAK_HI = ["अश्विनी","भरणी","कृत्तिका","रोहिणी","मृगशिरा","आर्द्रा","पुनर्वसु","पुष्य","आश्लेषा","मघा","पूर्वा फाल्गुनी","उत्तरा फाल्गुनी","हस्त","चित्रा","स्वाति","विशाखा","अनुराधा","ज्येष्ठा","मूल","पूर्वाषाढ़ा","उत्तराषाढ़ा","श्रवण","धनिष्ठा","शतभिषा","पूर्वा भाद्रपद","उत्तरा भाद्रपद","रेवती"];
const MON_EN = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const MON_HI = ["जनवरी","फ़रवरी","मार्च","अप्रैल","मई","जून","जुलाई","अगस्त","सितंबर","अक्टूबर","नवंबर","दिसंबर"];
/* Display tables: swapped in place when the language changes, so every reader sees the right script. */
const SIGN = SIGN_RO.slice(), NAK = NAK_RO.slice(), MON = MON_EN.slice();
const PL = ["Lagna","Sun","Moon","Mars","Mercury","Jupiter","Venus","Saturn","Rahu","Ketu"];
const SEVEN = ["Sun","Moon","Mars","Mercury","Jupiter","Venus","Saturn"];
const PN = {Lagna:["Lagna","लग्न","Asc","ल"],Sun:["Surya","सूर्य","Su","सू"],Moon:["Chandra","चंद्र","Mo","चं"],Mars:["Mangal","मंगल","Ma","मं"],Mercury:["Budh","बुध","Me","बु"],Jupiter:["Guru","गुरु","Ju","गु"],Venus:["Shukra","शुक्र","Ve","शु"],Saturn:["Shani","शनि","Sa","श"],Rahu:["Rahu","राहु","Ra","रा"],Ketu:["Ketu","केतु","Ke","के"]};
const EXALT = {Sun:0,Moon:1,Mars:9,Mercury:5,Jupiter:3,Venus:11,Saturn:6};
const OWN = {Sun:[4],Moon:[3],Mars:[0,7],Mercury:[2,5],Jupiter:[8,11],Venus:[1,6],Saturn:[9,10]};
const COMB = {Moon:12,Mars:17,Mercury:14,Jupiter:11,Venus:10,Saturn:15};
const BEAD = {Sun:["12-mukhi (or 1-mukhi)","12 मुखी (या 1 मुखी)"],Moon:["2-mukhi","2 मुखी"],Mars:["3-mukhi","3 मुखी"],Mercury:["4-mukhi","4 मुखी"],Jupiter:["5-mukhi","5 मुखी"],Venus:["6-mukhi","6 मुखी"],Saturn:["7-mukhi","7 मुखी"],Rahu:["8-mukhi","8 मुखी"],Ketu:["9-mukhi","9 मुखी"]};
const ORD = n => n + (["th","st","nd","rd"][(n % 100 - 20) % 10] || ["th","st","nd","rd"][n % 100] || "th");
const OH = n => n + "वें", OV = n => n + "वां";
const hiOn = () => LANG === "hi";
const nm = k => PN[k][hiOn() ? 1 : 0];
const bead = k => BEAD[k][hiOn() ? 1 : 0];
const list = a => a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + L(" and ", " और ") + a[a.length - 1];
const TAG = {exalted: ["exalted · उच्च", "उच्च"], debilitated: ["debilitated · नीच", "नीच"], own: ["own sign · स्वराशि", "स्वराशि"], retro: ["retrograde · वक्री", "वक्री"], combust: ["combust · अस्त", "अस्त"]};
const VLAB = {"Mostly supportive": "ज़्यादातर अनुकूल", "Mixed": "मिला-जुला", "Needs care": "ध्यान चाहिए"};
const vlab = v => hiOn() ? VLAB[v] : v;
const RIBC = {Sun: "#f7c948", Moon: "#b9d0f2", Mars: "#f4a390", Mercury: "#9fd8b6", Jupiter: "#f2b36b", Venus: "#f5b8cf", Saturn: "#a8b4da", Rahu: "#c6b2e8", Ketu: "#dcc39d"};

let res = null, base = null, offset = 0, chartSel = "D9", mdSel = null;
const PR = Predict({SIGN, PN, LORD, EXALT, OWN, ORD, fmtMon: d => fmtMon(d)});
try { LANG = localStorage.getItem("kundali.lang") || "en"; chartSel = localStorage.getItem("kundali.chart") || "D1"; } catch (e) {}

const cityName = c => hiOn() ? c[3] : c[0];
function fillCities() {
  ["in-city", "m-city"].forEach(id => { const el = $(id), v = el.value; el.innerHTML = CITIES.map((c, i) => `<option value="${i}">${esc(cityName(c))}</option>`).join(""); if (v !== "") el.value = v; });
}
fillCities();

const istParts = d => { const x = new Date(d.getTime() + IST); return {y:x.getUTCFullYear(),m:x.getUTCMonth(),d:x.getUTCDate(),h:x.getUTCHours(),mi:x.getUTCMinutes()}; };
const fmtDate = d => { const p = istParts(d); return `${p.d} ${MON[p.m]} ${p.y}`; };
const fmtMon = d => { const p = istParts(d); return `${MON[p.m]} ${p.y}`; };
const fmtTime = d => {
  const p = istParts(d), hm = `${(p.h % 12) || 12}:${String(p.mi).padStart(2,"0")}`;
  return hiOn() ? `${p.h < 4 ? "रात" : p.h < 12 ? "सुबह" : p.h < 16 ? "दोपहर" : p.h < 20 ? "शाम" : "रात"} ${hm} बजे` : `${hm} ${p.h < 12 ? "AM" : "PM"}`;
};
const deg = l => { const x = l % 30, d = Math.floor(x), m = Math.floor((x - d) * 60); return `${d}°${String(m).padStart(2,"0")}′`; };
const pname = k => hiOn() ? PN[k][1] : `${PN[k][0]}<span class="hi">${PN[k][1]}</span>`;
const pn = k => hiOn() ? PN[k][1] : `${PN[k][0]} (${PN[k][1]})`;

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
      if (s === EXALT[k]) tags.push("exalted");
      if (s === (EXALT[k] + 6) % 12) tags.push("debilitated");
      if (OWN[k].includes(s)) tags.push("own");
    }
    if (["Mars","Mercury","Jupiter","Venus","Saturn"].includes(k) && pos[k].speed < 0) tags.push("retro");
    let comb = false;
    if (k in COMB) { const sep = Math.abs(((l - pos.Sun.lon + 540) % 360) - 180); if (sep < COMB[k]) { tags.push("combust"); comb = true; } }
    return {k, l, s, house: (s - lag + 12) % 12 + 1, nk, pada: Math.floor((l % (360 / 27)) / (360 / 108)) + 1, retro: tags.includes("retro"), comb, tags};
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
  const KEN = [1, 4, 7, 10], moon = sg("Moon"), sun = sg("Sun"), J_ = s => s.map(pn).join(", ");
  const gm = hFrom(sg("Jupiter"), moon);
  if (KEN.includes(gm)) add("gaja", L(`Guru is ${ORD(gm)} from the Moon.`, `गुरु चंद्र से ${OH(gm)} भाव में है।`));
  if (sg("Sun") === sg("Mercury")) add("budh", L(`Both in ${SIGN[sun]}, ${ORD(r.Sun.house)} house` + (r.Mercury.comb ? ". Budh is combust, so tradition rates it weaker." : "."), `दोनों ${SIGN[sun]} राशि में, ${OH(r.Sun.house)} भाव में` + (r.Mercury.comb ? "। बुध अस्त है, इसलिए परंपरा इसे कमज़ोर मानती है।" : "।")));
  [["Mars","ruchaka"],["Mercury","bhadra"],["Jupiter","hamsa"],["Venus","malavya"],["Saturn","shasha"]].forEach(([k, id]) => {
    if (strongSign(k, sg(k)) && KEN.includes(r[k].house)) add(id, L(`${pn(k)} in ${SIGN[sg(k)]}, ${ORD(r[k].house)} house.`, `${pn(k)} ${SIGN[sg(k)]} राशि में, ${OH(r[k].house)} भाव में।`));
  });
  if (sg("Moon") === sg("Mars")) add("chandramangal", L(`Both in ${SIGN[moon]}.`, `दोनों ${SIGN[moon]} राशि में।`));
  const ben = ["Mercury","Jupiter","Venus"].filter(k => [6, 7, 8].includes(hFrom(sg(k), moon)));
  if (ben.length >= 2) add("adhi", L(`${J_(ben)} in the 6th–8th from the Moon` + (ben.length === 3 ? " (full)." : " (partial)."), `${J_(ben)} चंद्र से छठे से आठवें भाव में` + (ben.length === 3 ? " (पूर्ण)।" : " (आंशिक)।")));
  const five = ["Mars","Mercury","Jupiter","Venus","Saturn"];
  const m2 = five.filter(k => hFrom(sg(k), moon) === 2), m12 = five.filter(k => hFrom(sg(k), moon) === 12);
  if (m2.length && m12.length) add("durudhara", L(`${J_(m2)} in the 2nd and ${J_(m12)} in the 12th from the Moon.`, `${J_(m2)} चंद्र से दूसरे भाव में और ${J_(m12)} बारहवें में।`));
  else if (m2.length) add("sunapha", L(`${J_(m2)} in the 2nd from the Moon.`, `${J_(m2)} चंद्र से दूसरे भाव में।`));
  else if (m12.length) add("anapha", L(`${J_(m12)} in the 12th from the Moon.`, `${J_(m12)} चंद्र से बारहवें भाव में।`));
  else {
    const kenM = five.concat(["Sun"]).some(k => KEN.includes(hFrom(sg(k), moon)));
    if (!kenM && !KEN.includes(r.Moon.house)) add("kemadruma", L("Nothing in the 2nd or 12th from the Moon, and no cancellation found.", "चंद्र से दूसरे या बारहवें में कोई ग्रह नहीं, और कोई भंग नहीं मिला।"));
  }
  const s2 = five.filter(k => hFrom(sg(k), sun) === 2), s12 = five.filter(k => hFrom(sg(k), sun) === 12);
  if (s2.length && s12.length) add("ubhaya", L(`${J_(s2)} in the 2nd and ${J_(s12)} in the 12th from the Sun.`, `${J_(s2)} सूर्य से दूसरे भाव में और ${J_(s12)} बारहवें में।`));
  else if (s2.length) add("vesi", L(`${J_(s2)} in the 2nd from the Sun.`, `${J_(s2)} सूर्य से दूसरे भाव में।`));
  else if (s12.length) add("vasi", L(`${J_(s12)} in the 12th from the Sun.`, `${J_(s12)} सूर्य से बारहवें भाव में।`));
  const am = ["Mercury","Jupiter","Venus"].filter(k => r[k].house === 10 || hFrom(sg(k), moon) === 10);
  if (am.length) add("amala", L(`${J_(am)} in the 10th.`, `${J_(am)} दसवें भाव में।`));
  const lords = h => lordOf(R, h), joined = (a, b) => a !== b && (sg(a) === sg(b) || (OWN[a].includes(sg(b)) && OWN[b].includes(sg(a))));
  const pair = x => { const [a, b] = x.split("+"); return L(`${pn(a)} with ${pn(b)}`, `${pn(a)} और ${pn(b)} का मेल`); };
  const rj = new Set();
  [4, 7, 10, 1].forEach(k => [5, 9, 1].forEach(t => { const a = lords(k), b = lords(t); if (k !== t && joined(a, b)) rj.add([a, b].sort().join("+")); }));
  for (let pl of ["Mars","Venus","Saturn","Mercury","Jupiter","Moon","Sun"]) {
    const hs = OWN[pl].map(s => hFromLag(R, s));
    if (pl !== lords(1) && hs.some(h => [4, 7, 10].includes(h)) && hs.some(h => [5, 9].includes(h))) add("raj", L(`${pn(pl)} rules both a kendra and a trikona (houses ${hs.join(" and ")}), so it is your yogakaraka.`, `${pn(pl)} एक केंद्र और एक त्रिकोण, दोनों का स्वामी है (भाव ${hs.join(" और ")}), इसलिए यह आपका योगकारक है।`));
  }
  if (rj.size) add("raj", [...rj].map(pair).join("; ") + L(".", "।"));
  const dh = new Set();
  [2, 11].forEach(w => [1, 5, 9].forEach(t => { const a = lords(w), b = lords(t); if (joined(a, b)) dh.add([a, b].sort().join("+")); }));
  if (dh.size) add("dhana", [...dh].map(pair).join("; ") + L(".", "।"));
  const vp = [6, 8, 12].filter(h => [6, 8, 12].includes(r[lords(h)].house) && !(lords(h) === lords(1)));
  if (vp.length) add("vipreet", vp.map(h => L(`${ORD(h)} lord ${pn(lords(h))} in the ${ORD(r[lords(h)].house)}`, `${OH(h)} भाव का स्वामी ${pn(lords(h))} ${OH(r[lords(h)].house)} भाव में`)).join("; ") + L(".", "।"));
  SEVEN.forEach(k => {
    const s = sg(k);
    if (s === (EXALT[k] + 6) % 12) {
      const disp = LORD[s], exl = LORD[EXALT[k]], ok = [disp, exl].filter(x => KEN.includes(r[x].house) || KEN.includes(hFrom(sg(x), moon)));
      if (ok.length) add("neecha", L(`${pn(k)} is debilitated in ${SIGN[s]}, cancelled by ${ok.map(pn).join(" and ")} in a kendra.`, `${pn(k)} ${SIGN[s]} में नीच का है, पर केंद्र में ${ok.map(pn).join(" और ")} होने से नीचभंग होता है।`));
    }
  });
  const px = [];
  for (let i = 0; i < SEVEN.length; i++) for (let j = i + 1; j < SEVEN.length; j++) { const a = SEVEN[i], b = SEVEN[j]; if (OWN[a].includes(sg(b)) && OWN[b].includes(sg(a))) px.push(`${pn(a)} ↔ ${pn(b)}`); }
  if (px.length) add("pari", px.join("; ") + L(".", "।"));
  const l9 = lords(9), l1 = lords(1);
  if (strongSign(l9, sg(l9)) && [1, 4, 5, 7, 9, 10].includes(r[l9].house) && (strongSign(l1, sg(l1)) || [1, 4, 5, 7, 9, 10].includes(r[l1].house))) add("lakshmi", L(`9th lord ${pn(l9)} strong in the ${ORD(r[l9].house)}.`, `नौवें भाव का स्वामी ${pn(l9)} ${OH(r[l9].house)} भाव में मज़बूत।`));
  const good = [1, 2, 4, 5, 7, 9, 10], js = sg("Jupiter");
  if (["Jupiter","Venus","Mercury"].every(k => good.includes(r[k].house)) && (strongSign("Jupiter", js) || ["Sun","Moon","Mars"].includes(LORD[js]))) add("saraswati", L("Guru, Shukra and Budh are all in good houses.", "गुरु, शुक्र और बुध तीनों अच्छे भावों में हैं।"));
  const gr = ["Sun","Moon"].filter(k => sg(k) === sg("Rahu") || sg(k) === sg("Ketu"));
  if (gr.length) add("grahan", L(`${gr.map(pn).join(" and ")} with Rahu or Ketu.`, `${gr.map(pn).join(" और ")}, राहु या केतु के साथ।`));
  if (js === sg("Rahu") || js === sg("Ketu")) add("chandal", L(`Guru with ${js === sg("Rahu") ? "Rahu" : "Ketu"}.`, `गुरु, ${js === sg("Rahu") ? "राहु" : "केतु"} के साथ।`));
  const sk = hFrom(moon, js);
  if ([6, 8, 12].includes(sk)) add("shakata", L(`The Moon is ${ORD(sk)} from Guru` + (KEN.includes(r.Moon.house) ? ", but it is in a kendra from the Lagna, which cancels it." : "."), `चंद्र गुरु से ${OH(sk)} भाव में है` + (KEN.includes(r.Moon.house) ? ", पर यह लग्न से केंद्र में है, जिससे यह योग भंग हो जाता है।" : "।")));
  return found;
}

/* Saturn around the Moon: Sade Sati blocks with their three phases, and Dhaiya (4th or 8th from the Moon). */
const satCache = {};
function saturnPlan(R) {
  if (satCache[R.moonS]) return satCache[R.moonS];
  const now = Date.now(), step = 5 * 864e5, runs = [];
  for (let t = now - 9 * YR; t <= now + 36 * YR; t += step) {
    const rel = (Math.floor(J.planetSid("Saturn", new Date(t)) / 30) - R.moonS + 12) % 12, last = runs[runs.length - 1];
    if (last && last.rel === rel) last.end = t + step; else runs.push({rel, start: t, end: t + step});
  }
  const blocks = (test, gap) => { const out = []; runs.filter(r => test(r.rel)).forEach(r => { const b = out[out.length - 1]; if (b && r.start - b.end < gap) { b.end = r.end; b.runs.push(r); } else out.push({start: r.start, end: r.end, rel: r.rel, runs: [r]}); }); return out; };
  const ss = blocks(r => r === 11 || r === 0 || r === 1, 400 * 864e5).map(b => ({start: b.start, end: b.end, ph: [11, 0, 1].map(q => { const r = b.runs.find(x => x.rel === q); return r ? r.start : null; })}));
  const dh = [3, 7].flatMap(q => blocks(r => r === q, 400 * 864e5)).sort((a, b) => a.start - b.start);
  const out = {cur: ss.find(b => b.start <= now && now < b.end), next: ss.find(b => b.start > now), dhCur: dh.find(b => b.start <= now && now < b.end), dhNext: dh.find(b => b.start > now)};
  return (satCache[R.moonS] = out);
}

function milan(boyMoon, girlMoon) {
  const Ln = 360 / 27, bn = Math.floor(boyMoon / Ln), gn = Math.floor(girlMoon / Ln), bs = Math.floor(boyMoon / 30), gs = Math.floor(girlMoon / 30);
  const vash = l => { const s = Math.floor(l / 30), d = l % 30; return [0,0,1,2,3,1,1,4,d < 15 ? 1 : 0,d < 15 ? 0 : 2,1,2][s]; };
  const fr = (a, b) => a === b ? 2 : D.FRIEND[a].f.includes(b) ? 2 : D.FRIEND[a].e.includes(b) ? 0 : 1;
  const tara = (from, to) => { const t = ((to - from + 27) % 27 + 1) % 9; return [3, 5, 7].includes(t) ? 0 : 1.5; };
  const yb = KD.YONI_ORDER.indexOf(KD.YONI[bn]), yg = KD.YONI_ORDER.indexOf(KD.YONI[gn]);
  const la = LORD[bs], lb = LORD[gs], f1 = fr(la, lb), f2 = fr(lb, la);
  const gm = la === lb ? 5 : ({"2,2":5,"2,1":4,"1,2":4,"1,1":3,"2,0":1,"0,2":1,"1,0":0.5,"0,1":0.5,"0,0":0})[f1 + "," + f2];
  const d1 = (gs - bs + 12) % 12 + 1, bh = [2, 12, 5, 9, 6, 8].includes(d1) ? 0 : 7;
  const nadi = n => [0, 1, 2, 2, 1, 0][n % 6];
  const k = [
    ["Varna","वर्ण",1,D.VARNA[bs] >= D.VARNA[gs] ? 1 : 0,`${D.VARNA_N[D.VARNA[bs]]} / ${D.VARNA_N[D.VARNA[gs]]}`,L("Spiritual and working temperament.","आध्यात्मिक और काम करने का स्वभाव।")],
    ["Vashya","वश्य",2,D.VASHYA_M[vash(boyMoon)][vash(girlMoon)],`${D.VASHYA_N[vash(boyMoon)]} / ${D.VASHYA_N[vash(girlMoon)]}`,L("Mutual attraction and influence.","आपसी आकर्षण और प्रभाव।")],
    ["Tara","तारा",3,tara(gn, bn) + tara(bn, gn),`${NAK[bn]} / ${NAK[gn]}`,L("Luck and wellbeing through each other's birth stars.","एक-दूसरे के जन्म नक्षत्र से भाग्य और कुशलता।")],
    ["Yoni","योनि",4,D.YONI_M[yb][yg],`${D.YONI[bn]} / ${D.YONI[gn]}`,L("Physical and intimate compatibility.","शारीरिक और अंतरंग मेल।")],
    ["Graha Maitri","ग्रह मैत्री",5,gm,`${nm(la)} / ${nm(lb)}`,L("Friendship of the Moon-sign lords: mental match.","चंद्र राशि के स्वामियों की मित्रता: मन का मेल।")],
    ["Gana","गण",6,D.GANA_M[D.GANA[bn]][D.GANA[gn]],`${D.GANA_N[D.GANA[bn]]} / ${D.GANA_N[D.GANA[gn]]}`,L("Nature and temperament.","स्वभाव और प्रकृति।")],
    ["Bhakoot","भकूट",7,bh,`${SIGN[bs]} / ${SIGN[gs]}`,L("Moon-sign distance: family welfare, money and love.","चंद्र राशियों की दूरी: परिवार का कल्याण, पैसा और प्रेम।")],
    ["Nadi","नाड़ी",8,nadi(bn) === nadi(gn) ? 0 : 8,`${D.NADI_N[nadi(bn)]} / ${D.NADI_N[nadi(gn)]}`,L("Health and children. The same Nadi is Nadi dosha, the most serious mismatch.","सेहत और संतान। एक ही नाड़ी होना नाड़ी दोष है, जो सबसे गंभीर बेमेल माना जाता है।")]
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
    const [cx, cy, o] = ANCH[h], Lb = items[h], n = Lb.length, g = .062;
    Lb.forEach((t, i) => {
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
  let s = `<svg viewBox="0 0 ${S} ${S}" role="img" aria-label="${L("North Indian chart", "उत्तर भारतीय कुंडली")}">`;
  s += `<polygon points="${X(.5)},${X(0)} ${X(.75)},${X(.25)} ${X(.5)},${X(.5)} ${X(.25)},${X(.25)}" fill="var(--blush)"/>`;
  s += `<rect x="${P}" y="${P}" width="${W}" height="${W}" fill="none" stroke="var(--red)" stroke-width="2"/>`;
  s += LINES.map(l => `<line x1="${X(l[0])}" y1="${X(l[1])}" x2="${X(l[2])}" y2="${X(l[3])}" stroke="var(--red)" stroke-width="1.2"/>`).join("");
  s += texts.map(t => t.num ? `<text x="${X(t.x)}" y="${X(t.y)}" text-anchor="middle" dominant-baseline="central" font-size="14" fill="var(--soft)">${esc(t.t)}</text>` : `<text x="${X(t.x)}" y="${X(t.y)}" text-anchor="middle" dominant-baseline="central" font-size="19" font-weight="600" fill="var(--ink)">${esc(t.t)}</text>`).join("");
  return s + "</svg>";
}
const labelFn = R => k => PN[k][hiOn() ? 3 : 2] + (R.r[k].retro ? "*" : "");
function chartTexts(R, id) {
  const lf = labelFn(R);
  if (id === "D1") return layout(R.lag, k => R.r[k].s, lf);
  if (id === "MOON") return layout(R.moonS, k => R.r[k].s, lf);
  const n = KD.CHARTS.find(c => c.id === id).n;
  return layout(J.varga(R.pos.Lagna.lon, n), k => J.varga(R.pos[k].lon, n), lf);
}

const BENEF = ["Jupiter","Venus","Mercury","Moon"], MALEF = ["Sun","Mars","Saturn","Rahu","Ketu"];
function dignity(k, s) {
  if (!(k in EXALT)) return "";
  if (s === EXALT[k]) return "exalted";
  if (s === (EXALT[k] + 6) % 12) return "debilitated";
  if (OWN[k].includes(s)) return "own sign";
  const Lr = LORD[s];
  return Lr === k ? "own sign" : D.FRIEND[k].f.includes(Lr) ? "friend's sign" : D.FRIEND[k].e.includes(Lr) ? "enemy's sign" : "neutral sign";
}
const dPhrase = d => hiOn()
  ? ({exalted: "उच्च का", debilitated: "नीच का", "own sign": "अपनी राशि में", "friend's sign": "मित्र की राशि में", "enemy's sign": "शत्रु की राशि में", "neutral sign": "सम राशि में"}[d] || "")
  : d === "exalted" || d === "debilitated" ? d : d === "own sign" ? "in its own sign" : d ? `in ${d === "enemy's sign" ? "an" : "a"} ${d}` : "";
function analyze(R, id) {
  const cc = D.CHARTS.find(c => c.id === id), n = cc.n, out = [];
  let good = 0, bad = 0;
  const sOf = k => id === "MOON" ? R.r[k].s : J.varga(R.pos[k].lon, n);
  const lagS = id === "MOON" ? R.moonS : J.varga(R.pos.Lagna.lon, n);
  const hOf = k => (sOf(k) - lagS + 12) % 12 + 1;
  const inH = h => PL.filter(k => k !== "Lagna" && hOf(k) === h);
  const good6 = h => [1, 4, 5, 7, 9, 10].includes(h), dusth = h => [6, 8, 12].includes(h);
  const tally = (pos, neg) => { if (pos) good++; if (neg) bad++; };
  const J_ = a => a.map(pn).join(", ");
  let horaSum = "", meaning = "";
  const describe = k => { const s = sOf(k), d = dignity(k, s); return L(`${pn(k)} is in ${SIGN[s]}, the ${ORD(hOf(k))} house` + (d ? `, ${dPhrase(d)}` : "") + ".", `${pn(k)} ${SIGN[s]} राशि में, ${OH(hOf(k))} भाव में है` + (d ? `, ${dPhrase(d)}` : "") + "।"); };
  if (id === "MOON") {
    out.push(L(`Your Moon is in ${SIGN[R.moonS]}, ${dPhrase(dignity("Moon", R.moonS))}. Every house below is counted from it, which describes how you feel about each area of life.`, `आपका चंद्र ${SIGN[R.moonS]} राशि में है, ${dPhrase(dignity("Moon", R.moonS))}। नीचे हर भाव इसी से गिना गया है, जो बताता है कि जीवन के हर क्षेत्र के बारे में आप कैसा महसूस करते हैं।`));
    for (let h = 1; h <= 12; h++) { const p = inH(h).filter(k => k !== "Moon"); if (p.length) out.push(L(`${ORD(h)} from the Moon (${D.HOUSE[h]}): ${J_(p)}.`, `चंद्र से ${OV(h)} भाव (${D.HOUSE[h]}): ${J_(p)}।`)); }
    const ben = BENEF.filter(k => k !== "Moon" && [1, 4, 7, 10, 5, 9].includes(hOf(k))).length, mal = ["Mars","Saturn","Rahu","Ketu"].filter(k => [6, 3, 11].includes(hOf(k))).length;
    good = ben + mal; bad = BENEF.filter(k => k !== "Moon" && [6, 8, 12].includes(hOf(k))).length + ["Mars","Saturn","Rahu","Ketu"].filter(k => [1, 4, 7, 8].includes(hOf(k))).length;
    out.push(L(`Benefics in kendras or trikonas from the Moon and malefics in the 3rd, 6th or 11th are read as a steady, contented mind. Malefics close to the Moon (1st, 4th, 7th, 8th) are read as worry or restlessness.`, `चंद्र से केंद्र या त्रिकोण में शुभ ग्रह, और तीसरे, छठे या ग्यारहवें में पाप ग्रह, स्थिर और संतोषी मन माने जाते हैं। चंद्र के पास (पहले, चौथे, सातवें, आठवें भाव में) पाप ग्रह चिंता या बेचैनी माने जाते हैं।`));
  } else if (n === 2) {
    const sunH = SEVEN.filter(k => sOf(k) === 4), moonH = SEVEN.filter(k => sOf(k) === 3);
    out.push(L(`In the Hora chart every planet falls in either the Sun's hora (Simha) or the Moon's hora (Karka).`, `होरा कुंडली में हर ग्रह या तो सूर्य की होरा (सिंह) में आता है या चंद्र की होरा (कर्क) में।`));
    out.push(L(`Sun's hora: ${J_(sunH) || "none"}. These are said to bring money through your own effort, authority and enterprise.`, `सूर्य की होरा: ${J_(sunH) || "कोई नहीं"}। माना जाता है कि ये आपकी अपनी मेहनत, अधिकार और उद्यम से पैसा लाते हैं।`));
    out.push(L(`Moon's hora: ${J_(moonH) || "none"}. These are said to bring money through others, family, saving and steady accumulation.`, `चंद्र की होरा: ${J_(moonH) || "कोई नहीं"}। माना जाता है कि ये दूसरों, परिवार, बचत और धीरे-धीरे जोड़ने से पैसा लाते हैं।`));
    out.push(L(`Tradition prefers Guru, Surya and Mangal in the Sun's hora and Chandra, Shukra and Shani in the Moon's hora.`, `परंपरा गुरु, सूर्य और मंगल को सूर्य की होरा में, और चंद्र, शुक्र और शनि को चंद्र की होरा में अच्छा मानती है।`));
    horaSum = sunH.length >= 4 ? L(`${sunH.length} of 7 planets are in the Sun's hora: money through your own effort`, `7 में से ${sunH.length} ग्रह सूर्य की होरा में हैं: अपनी मेहनत से पैसा`) : L(`${moonH.length} of 7 planets are in the Moon's hora: money through saving and steady growth`, `7 में से ${moonH.length} ग्रह चंद्र की होरा में हैं: बचत और धीमी बढ़त से पैसा`);
    good = ["Jupiter","Sun","Mars"].filter(k => sOf(k) === 4).length + ["Moon","Venus","Saturn"].filter(k => sOf(k) === 3).length; bad = 6 - good;
  } else {
    const rd = D.READ[id], ll = LORD[lagS], llh = hOf(ll), lld = dignity(ll, sOf(ll));
    out.push(L(`This chart is read for ${rd.focus}. Its Lagna is ${SIGN[lagS]}, so its Lagna lord is ${pn(ll)}. `, `यह कुंडली ${rd.focus} के लिए पढ़ी जाती है। इसका लग्न ${SIGN[lagS]} है, इसलिए लग्न का स्वामी ${pn(ll)} है। `) + describe(ll) + (good6(llh) ? L(" A Lagna lord in a kendra or trikona is a supportive start.", " केंद्र या त्रिकोण में लग्न का स्वामी अच्छी शुरुआत है।") : dusth(llh) ? L(" A Lagna lord in the 6th, 8th or 12th weakens this area.", " छठे, आठवें या बारहवें भाव में लग्न का स्वामी इस क्षेत्र को कमज़ोर करता है।") : ""));
    tally(good6(llh) || ["exalted", "own sign"].includes(lld), dusth(llh) || lld === "debilitated");
    rd.h.forEach(h => {
      if (h === 1) return;
      const s = (lagS + h - 1) % 12, Lr = LORD[s], occ = inH(h), Lh = hOf(Lr), Ld = dignity(Lr, sOf(Lr));
      const ben = occ.filter(k => BENEF.includes(k)), mal = occ.filter(k => MALEF.includes(k));
      out.push(L(`The key ${ORD(h)} house (${D.HOUSE[h]}) is ${SIGN[s]}` + (occ.length ? `, holding ${J_(occ)}` : ", with no planets") + `. Its lord ${pn(Lr)} sits in the ${ORD(Lh)} house` + (Ld ? `, ${dPhrase(Ld)}` : "") + ".",
        `मुख्य ${OV(h)} भाव (${D.HOUSE[h]}) ${SIGN[s]} राशि का है` + (occ.length ? `, जिसमें ${J_(occ)} हैं` : ", जिसमें कोई ग्रह नहीं") + `। इसका स्वामी ${pn(Lr)} ${OH(Lh)} भाव में है` + (Ld ? `, ${dPhrase(Ld)}` : "") + "।"));
      tally(ben.length > mal.length || good6(Lh) || ["exalted", "own sign"].includes(Ld), (mal.length > ben.length && id !== "D30") || dusth(Lh) || Ld === "debilitated");
    });
    if (rd.k.length) { out.push(L(`Significators: ${rd.kn}.`, `कारक: ${rd.kn}।`)); rd.k.forEach(k => { out.push(describe(k)); const d = dignity(k, sOf(k)); tally(["exalted", "own sign", "friend's sign"].includes(d) || good6(hOf(k)), d === "debilitated" || d === "enemy's sign" || dusth(hOf(k))); }); }
  }
  if (id !== "MOON") {
    const strong = SEVEN.filter(k => ["exalted", "own sign"].includes(dignity(k, sOf(k)))), weak = SEVEN.filter(k => dignity(k, sOf(k)) === "debilitated");
    const varg = id === "D1" ? [] : SEVEN.filter(k => sOf(k) === R.r[k].s);
    if (strong.length) out.push(L(`Strong here (exalted or own sign): ${J_(strong)}.`, `यहां मज़बूत (उच्च या स्वराशि): ${J_(strong)}।`));
    if (weak.length) out.push(L(`Weak here (debilitated): ${J_(weak)}.`, `यहां कमज़ोर (नीच): ${J_(weak)}।`));
    if (varg.length) out.push(L(`Vargottama, in the same sign as in D1, which counts as extra strength: ${J_(varg)}.`, `वर्गोत्तम, यानी D1 जैसी ही राशि में, जो अतिरिक्त ताकत मानी जाती है: ${J_(varg)}।`));
    const sk = strong.concat(varg).filter((k, i, a) => a.indexOf(k) === i), wk = SEVEN.filter(k => !sk.includes(k) && (dignity(k, sOf(k)) === "debilitated" || (id === "D27" && (dignity(k, sOf(k)) === "enemy's sign" || dusth(hOf(k))))));
    if (sk.length || wk.length) {
      meaning = (sk.length ? L(`Your steady strengths are ${list(sk.map(k => `${nm(k)} (${D.PL[k].short})`))}: these come to you with less struggle.`, `आपकी पक्की ताकतें हैं ${list(sk.map(k => `${nm(k)} (${D.PL[k].short})`))}: ये आपको कम संघर्ष में मिलती हैं।`) : "") +
        (wk.length ? (sk.length ? " " : "") + L(`Give extra care to ${list(wk.map(k => `${nm(k)} (${D.PL[k].short})`))}; these ask for patience and practice.`, `${list(wk.map(k => `${nm(k)} (${D.PL[k].short})`))} पर ज़्यादा ध्यान दें; इनमें धैर्य और अभ्यास चाहिए।`) : "");
      out.push(L("What this means for you: ", "आपके लिए इसका मतलब: ") + meaning);
    }
  }
  const verdict = good > bad ? "Mostly supportive" : bad > good ? "Needs care" : "Mixed";
  const CONSEQ = hiOn()
    ? ["", "आपके अपने व्यक्तित्व और मेहनत से", "परिवार और पैसे से गहरे जुड़ाव के साथ", "आपकी अपनी पहल और बातचीत से", "घर और सुख के करीब", "बुद्धि और रचनात्मकता से", "कड़ी, मुकाबले वाली मेहनत से", "साथियों और दूसरे लोगों के ज़रिए", "अचानक मोड़ों और छिपी गहराइयों के साथ", "भाग्य और गुरुओं की मदद से", "दिखने वाली सफलता और पद के साथ", "लाभ और जान-पहचान के सहारे", "विदेश या पर्दे के पीछे से जुड़ाव और कुछ नुकसान के साथ"]
    : ["", "through your own personality and effort", "with close links to family and money", "through your own initiative and communication", "close to home and comfort", "through intelligence and creativity", "through hard, competitive work", "through partners and other people", "with sudden turns and hidden depths", "with luck and the help of mentors", "with visible success and status", "with gains and the support of networks", "with links abroad or behind the scenes, and some loss"];
  const open = {"Mostly supportive": L("Well backed in your chart", "आपकी कुंडली में इसे अच्छा सहारा है"), "Mixed": L("Some ease, some effort", "कुछ आसानी, कुछ मेहनत"), "Needs care": L("Asks for patience and effort", "धैर्य और मेहनत मांगता है")}[verdict];
  let plain = open;
  if (id === "MOON") {
    const md = dignity("Moon", R.moonS);
    plain = L(`${open}. Your Moon is ${md === "exalted" ? "exalted, a sign of a steady, resilient mind" : md === "debilitated" ? "debilitated, so the mind needs calm routines" : "in " + SIGN[R.moonS]}; ${good >= bad ? "most planets sit well from it, so contentment comes fairly easily." : "several planets press on it, so worry needs managing."}`,
      `${open}। आपका चंद्र ${md === "exalted" ? "उच्च का है, जो स्थिर और मज़बूत मन का संकेत है" : md === "debilitated" ? "नीच का है, इसलिए मन को शांत दिनचर्या चाहिए" : SIGN[R.moonS] + " राशि में है"}; ${good >= bad ? "ज़्यादातर ग्रह इससे अच्छी जगह पर हैं, इसलिए संतोष आसानी से मिलता है।" : "कई ग्रह इस पर दबाव डालते हैं, इसलिए चिंता को संभालना होगा।"}`);
  } else if (n === 2) plain = L(`${open}. ${horaSum}.`, `${open}। ${horaSum}।`);
  else if (id === "D27" && meaning) plain = L(`${open}. `, `${open}। `) + meaning;
  else {
    const rd = D.READ[id], kh = id === "D1" ? 1 : (rd.h.find(h => h !== 1) || 1), ks = (lagS + kh - 1) % 12, KL = LORD[ks], KLh = hOf(KL);
    const strongP = SEVEN.filter(k => ["exalted", "own sign"].includes(dignity(k, sOf(k)))).slice(0, 3);
    plain = L(`${open}. The ruler of this area, ${nm(KL)}, sits in the house of ${D.HS[KLh]}, so it works out ${CONSEQ[KLh]}` + (strongP.length ? `; ${strongP.map(nm).join(", ")} ${strongP.length > 1 ? "are" : "is"} strong here.` : "."),
      `${open}। इस क्षेत्र का स्वामी ${nm(KL)} ${D.HS[KLh]} के भाव में है, इसलिए यह ${CONSEQ[KLh]} फल देता है` + (strongP.length ? `; यहां ${strongP.map(nm).join(", ")} मज़बूत ${strongP.length > 1 ? "हैं" : "है"}।` : "।"));
  }
  return {title: hiOn() ? cc.hi : `${cc.en} · ${cc.hi}`, verdict, items: out, short: plain};
}
const RINGS = `<svg viewBox="0 0 64 64" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="25" cy="38" r="14"/><circle cx="39" cy="38" r="14"/><path d="M32 8l3 6 6 1-4.5 4 1 6-5.5-3-5.5 3 1-6-4.5-4 6-1Z" stroke="var(--red)"/></svg>`;
function renderReading(R) {
  const A = analyze(R, chartSel);
  const cta = chartSel === "D9" ? `<div class="mcta">${RINGS}<b>${L("Kundali Milan", "कुंडली मिलान")}</b><button class="btn primary" type="button" data-milan>${L("Match this chart with a partner", "किसी साथी की कुंडली से मिलाएं")}</button></div>` : "";
  $("reading").innerHTML = cta + `<h3>${L("Reading", "फलादेश")}: ${esc(A.title)}</h3><span class="verdict">${vlab(A.verdict)}</span><ul>${A.items.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
<div class="inshort"><b>${L("In short", "संक्षेप में")}</b><p>${esc(A.short)}</p></div><p class="small">${L("Standard textbook rules; a pundit weighs many more factors.", "शास्त्रों के सामान्य नियम; पंडित इससे कहीं ज़्यादा बातें देखते हैं।")}</p>`;
}
function openChart(id, scroll) {
  chartSel = id; try { localStorage.setItem("kundali.chart", id); } catch (e) {}
  if (res) render();
  if (scroll) Story.goTo($("charts"));
}

function render() {
  const R = res, i = R.inp, r = R.r, now = new Date();
  const isSample = i.name === "Sample";
  $("r-title").textContent = isSample ? L("Sample", "नमूना") : (i.name || L("Your kundali", "आपकी कुंडली"));
  $("sample-note").textContent = isSample ? L("A sample chart. Enter your own details above to make yours.", "यह एक नमूना कुंडली है। अपनी कुंडली बनाने के लिए ऊपर अपना विवरण भरें।") : L("Janam kundali · जन्म कुंडली", "जन्म कुंडली");
  $("r-sub").textContent = L(`${fmtDate(R.birth)}, ${fmtTime(R.birth)} IST · ${cityName(R.c)}` + (R.off ? ` (time adjusted ${R.off > 0 ? "+" : ""}${R.off} min)` : ""), `${fmtDate(R.birth)}, ${fmtTime(R.birth)} · ${cityName(R.c)}` + (R.off ? ` (समय ${R.off > 0 ? "+" : ""}${R.off} मिनट बदला गया)` : ""));
  const ak = D.AKSHAR[r.Moon.nk], pi = (r.Moon.pada - 1) * 2;
  const facts = hiOn() ? [
    ["लग्न", SIGN_HI[R.lag], deg(r.Lagna.l)],
    ["राशि", SIGN_HI[R.moonS], "चंद्र राशि"],
    ["नक्षत्र", NAK_HI[r.Moon.nk], `चरण ${r.Moon.pada}`],
    ["नामाक्षर", ak[pi + 1], `${NAK_HI[r.Moon.nk]} के सभी अक्षर: ${[1,3,5,7].map(j => ak[j]).join(", ")}`],
    ["वर्तमान दशा", `${PN[R.md.lord][1]}–${PN[R.ad.lord][1]}`, `${fmtMon(R.ad.end)} तक`]
  ] : [
    ["Lagna · लग्न", `${SIGN_RO[R.lag]} ${SIGN_HI[R.lag]}`, deg(r.Lagna.l)],
    ["Rashi · राशि", `${SIGN_RO[R.moonS]} ${SIGN_HI[R.moonS]}`, SIGN_EN[R.moonS] + " Moon"],
    ["Nakshatra · नक्षत्र", NAK_RO[r.Moon.nk], `${NAK_HI[r.Moon.nk]}, pada ${r.Moon.pada}`],
    ["Name letter · नामाक्षर", `${ak[pi]} · ${ak[pi + 1]}`, `All ${NAK_RO[r.Moon.nk]} letters: ${[0,2,4,6].map(j => ak[j]).join(", ")}`],
    ["Dasha now · वर्तमान दशा", `${PN[R.md.lord][0]}–${PN[R.ad.lord][0]}`, `${PN[R.md.lord][1]}–${PN[R.ad.lord][1]}, to ${fmtMon(R.ad.end)}`]
  ];
  $("facts").innerHTML = facts.map(f => `<div class="fact"><small>${f[0]}</small><b>${esc(f[1])}</b><small>${esc(f[2])}</small></div>`).join("");
  const cc = D.CHARTS.find(c => c.id === chartSel) || D.CHARTS[0];
  $("c-title").innerHTML = hiOn() ? esc(cc.hi) : `${esc(cc.en)} <span class="h3h">${cc.hi}</span>`;
  $("c-topic").textContent = cc.topic;
  $("c-brief").textContent = cc.brief;
  $("c-d2").innerHTML = chartSVG(chartTexts(R, cc.id));
  $("chips").innerHTML = D.CHARTS.map(c => `<button type="button" role="tab" data-chart="${c.id}" aria-selected="${c.id === cc.id}"><b>${esc(c.s)}</b><small>${c.id === "MOON" ? L("Moon", "चंद्र") : c.id}</small></button>`).join("");
  renderReading(R);
  $("slider-v").textContent = `${fmtTime(R.birth)} (${R.off > 0 ? "+" : ""}${R.off} ${L("min", "मिनट")})`;
  $("t-pl").innerHTML = `<thead><tr><th>${L("Planet", "ग्रह")}</th><th>${L("Sign", "राशि")}</th><th>${L("Degree", "अंश")}</th><th>${L("House", "भाव")}</th><th>${L("Nakshatra", "नक्षत्र")}</th><th>${L("Notes", "टिप्पणी")}</th></tr></thead><tbody>` +
    R.rows.map(x => `<tr><td>${pname(x.k)}</td><td>${hiOn() ? SIGN_HI[x.s] : `${SIGN_RO[x.s]}<span class="hi">${SIGN_HI[x.s]}</span>`}</td><td class="n">${deg(x.l)}</td><td class="n">${x.house}</td><td>${hiOn() ? `${NAK_HI[x.nk]} ${x.pada}` : `${NAK_RO[x.nk]} ${x.pada}<span class="hi">${NAK_HI[x.nk]}</span>`}</td><td>${x.tags.map(t => `<span class="tag">${TAG[t][hiOn() ? 1 : 0]}</span>`).join("")}</td></tr>`).join("") + "</tbody>";
  const yg = yogas(R), ids = new Set(yg.map(y => y.id));
  renderPredictions(R, yg);
  R.yg = yg;
  $("yogas").innerHTML = yg.length ? yg.map((y, i) => { const Y = D.YOGAS[y.id]; return `<button type="button" class="yc yb${["kemadruma","grahan","chandal","shakata"].includes(y.id) ? " warn" : ""}" data-yoga="${i}"><b>${esc(Y[0])}</b><span class="yh">${Y[1]}</span><p>${esc(y.detail)}</p><span class="more-link">${L("What this means for you", "आपके लिए इसका मतलब")} →</span></button>`; }).join("") : `<p class="small">${L("No major yogas found.", "कोई बड़ा योग नहीं मिला।")}</p>`;
  $("yogas-all").innerHTML = Object.entries(D.YOGAS).map(([id, Y]) => `<div class="yc"><b>${esc(Y[0])}</b><span class="yh">${Y[1]}</span>${ids.has(id) ? ` <span class="tag">${L("in this chart", "इस कुंडली में")}</span>` : ""}<p class="why">${esc(Y[2])}</p></div>`).join("");
  const pc = R.pc, ti = pc.tithi % 15 === 14 ? (pc.paksha ? 15 : 14) : pc.tithi % 15;
  const prow = [[L("Vaar · वार", "वार"), D.VAAR[pc.vaar]], [L("Paksha · पक्ष", "पक्ष"), hiOn() ? [pc.paksha ? "कृष्ण पक्ष (घटता चंद्र)" : "शुक्ल पक्ष (बढ़ता चंद्र)", ""] : pc.paksha ? ["Krishna (waning)", "कृष्ण"] : ["Shukla (waxing)", "शुक्ल"]], [L("Tithi · तिथि", "तिथि"), D.TITHI[ti]], [L("Nakshatra · नक्षत्र", "नक्षत्र"), hiOn() ? [NAK_HI[r.Moon.nk], ""] : [NAK_RO[r.Moon.nk], NAK_HI[r.Moon.nk]]], [L("Yoga · योग", "योग"), D.YOGA27[pc.yoga]], [L("Karana · करण", "करण"), D.KARANA[pc.karana]], [L("Sunrise · सूर्योदय", "सूर्योदय"), [pc.sunrise ? fmtTime(pc.sunrise) : "—", ""]]];
  $("panchang").innerHTML = prow.map(p => `<dt>${p[0]}</dt><dd>${esc(p[1][0])} <span class="small">${esc(p[1][1])}</span></dd>`).join("") + `<dt></dt><dd class="small">${L("The Vedic day starts at sunrise, so a birth before sunrise counts as the previous vaar.", "वैदिक दिन सूर्योदय से शुरू होता है, इसलिए सूर्योदय से पहले का जन्म पिछले वार में गिना जाता है।")}</dd>`;
  const lagL = LORD[R.lag], rasL = LORD[R.moonS], next = R.das[R.das.indexOf(R.md) + 1];
  const cards = [
    [lagL, L(`For the Lagna lord ${pn(lagL)}. Most pundits treat this as the main bead.`, `लग्न के स्वामी ${pn(lagL)} के लिए। ज़्यादातर पंडित इसे मुख्य रुद्राक्ष मानते हैं।`)],
    [R.md.lord, L(`For the running ${nm(R.md.lord)} mahadasha, until ${fmtMon(R.md.end)}.`, `चल रही ${nm(R.md.lord)} महादशा के लिए, ${fmtMon(R.md.end)} तक।`) + (next && (R.md.end - now) < 3 * YR ? L(` After that, ${nm(next.lord)} mahadasha points to the ${bead(next.lord)}.`, ` उसके बाद ${nm(next.lord)} महादशा के लिए ${bead(next.lord)} ठीक रहेगा।`) : "")],
    [rasL, L(`For the Moon-sign lord ${pn(rasL)}.`, `चंद्र राशि के स्वामी ${pn(rasL)} के लिए।`)]
  ];
  if (R.ss.active || (R.ss.next - now) < 2 * YR) { const c7 = cards.find(c => c[0] === "Saturn"); if (c7) c7[1] += L(" It is also the usual bead for Shani's Sade Sati, which " + (R.ss.active ? "is running now." : "begins about " + fmtMon(R.ss.next) + "."), " यही शनि की साढ़ेसाती का भी सामान्य रुद्राक्ष है, जो " + (R.ss.active ? "अभी चल रही है।" : "लगभग " + fmtMon(R.ss.next) + " में शुरू होगी।")); else cards.push(["Saturn", L("The usual bead for Shani's Sade Sati (see the doshas above).", "शनि की साढ़ेसाती के लिए सामान्य रुद्राक्ष (ऊपर दोष देखें)।")]); }
  const seen = new Set();
  $("rud").innerHTML = cards.filter(c => !seen.has(c[0] + c[1]) && seen.add(c[0] + c[1])).map(c => `<div class="yc"><b>${bead(c[0])}</b><p>${c[1]}</p></div>`).join("");
  const gemFor = [[1, L("Lagna lord", "लग्न का स्वामी")], [5, L("5th lord (luck, intellect)", "पांचवें भाव का स्वामी (भाग्य, बुद्धि)")], [9, L("9th lord (fortune, dharma)", "नौवें भाव का स्वामी (भाग्य, धर्म)")]], gseen = new Set();
  $("gems").innerHTML = gemFor.filter(([h]) => { const p = lordOf(R, h); if (gseen.has(p)) return false; gseen.add(p); return true; }).map(([h, why]) => {
    const p = lordOf(R, h), bad = OWN[p].map(s => hFromLag(R, s)).filter(x => [6, 8, 12].includes(x) && x !== h);
    return `<div class="yc"><b>${D.GEM[p][0]}</b><span class="yh">${D.GEM[p][1]}</span><p>${why}: ${pn(p)}${L(".", "।")}${bad.length ? L(` ${nm(p)} also rules the ${bad.map(ORD).join(" and ")} house, so ask a pundit before wearing it.`, ` ${nm(p)} ${bad.map(OH).join(" और ")} भाव का भी स्वामी है, इसलिए पहनने से पहले किसी पंडित से पूछें।`) : ""}</p><p class="why">${D.GEMNOTE[p]}</p></div>`;
  }).join("");
  const arc = (x, a, b) => ((x - a + 360) % 360) < ((b - a + 360) % 360), pos = R.pos, sv = SEVEN.map(k => pos[k].lon);
  const rS = r.Rahu.s, kS = r.Ketu.s, ss7 = SEVEN.map(k => r[k].s), inArc = (s0, a, b) => { const d = (s0 - a + 12) % 12; return d > 0 && d < (b - a + 12) % 12; };
  const ks = ss7.every(s0 => inArc(s0, rS, kS)) || ss7.every(s0 => inArc(s0, kS, rS));
  const KSN = [["Anant", "अनंत"], ["Kulik", "कुलिक"], ["Vasuki", "वासुकि"], ["Shankhpal", "शंखपाल"], ["Padma", "पद्म"], ["Mahapadma", "महापद्म"], ["Takshak", "तक्षक"], ["Karkotak", "कर्कोटक"], ["Shankhachud", "शंखचूड़"], ["Ghatak", "घातक"], ["Vishdhar", "विषधर"], ["Sheshnag", "शेषनाग"]][r.Rahu.house - 1];
  const MH = [1, 4, 7, 8, 12], mL = r.Mars.house, mM = hFrom(r.Mars.s, R.moonS), strong = [0, 7, 9].includes(r.Mars.s);
  const mStat = MH.includes(mL) ? (strong ? "cancel" : "yes") : MH.includes(mM) ? "mild" : "no";
  const pill = (cls, t) => `<span class="pill ${cls}">${t}</span>`, more = t => `<details><summary>${L("What does this mean?", "इसका क्या मतलब है?")}</summary><p>${t}</p></details>`;
  const mText = mStat === "no" ? L(`Mars is in your ${ORD(mL)} house from the Lagna and ${ORD(mM)} from the Moon, outside the five manglik houses (1, 4, 7, 8, 12).`, `मंगल लग्न से ${OH(mL)} भाव में और चंद्र से ${OH(mM)} भाव में है, पांच मांगलिक भावों (1, 4, 7, 8, 12) से बाहर।`)
    : mStat === "mild" ? L(`Not manglik from your Lagna. Counted from the Moon, Mars falls in the ${ORD(mM)}, which counts as a low (partial) Mangal dosha.`, `लग्न से मांगलिक नहीं। चंद्र से गिनें तो मंगल ${OH(mM)} भाव में आता है, जिसे कुछ पंडित हल्का दोष मानते हैं।`)
    : L(`Mars sits in your ${ORD(mL)} house, one of the five houses (1, 4, 7, 8, 12) that make a chart manglik.`, `मंगल आपके ${OH(mL)} भाव में है, जो उन पांच भावों (1, 4, 7, 8, 12) में से है जो कुंडली को मांगलिक बनाते हैं।`) + (mStat === "cancel" ? L(" But Mars is in its own or exalted sign, which most pundits treat as cancelling it.", " पर मंगल अपनी या उच्च राशि में है, जिसे ज़्यादातर पंडित दोष का भंग मानते हैं।") : "");
  const mCard = `<div class="dc"><header><b>${L("Mangal dosha", "मंगल दोष")}</b>${pill(mStat === "no" ? "no" : mStat === "yes" ? "yes" : "mild", {yes: L("Yes", "हां"), cancel: L("Yes, but cancelled", "हां, पर भंग"), mild: L("Low", "आंशिक"), no: L("No", "नहीं")}[mStat])}</header><p>${mText}</p>${more(L("Mangal dosha is about marriage. Mars is a fiery planet; tradition says that when it sits in houses tied to the home, the partner or the body, it can bring friction or haste into married life. The usual answer is simple: match with another manglik chart so the two balance out, and many pundits say its effect softens after about age 28. Common remedies are Hanuman puja on Tuesdays and a Kumbh vivah before marriage. Many happy marriages have this dosha; it is one factor among many in Kundali Milan. (Some South Indian traditions also count the 2nd house.)", "मंगल दोष विवाह से जुड़ा है। मंगल उग्र ग्रह है; परंपरा कहती है कि जब यह घर, जीवनसाथी या शरीर से जुड़े भावों में बैठता है, तो वैवाहिक जीवन में खटपट या जल्दबाज़ी ला सकता है। आम हल सीधा है: दूसरी मांगलिक कुंडली से मिलान करें, ताकि दोनों का असर संतुलित हो जाए; कई पंडित कहते हैं कि लगभग 28 साल की उम्र के बाद इसका असर नरम पड़ता है। आम उपाय हैं मंगलवार को हनुमान पूजा और विवाह से पहले कुंभ विवाह। बहुत से सुखी विवाहों में यह दोष होता है; कुंडली मिलान में यह कई बातों में से एक है। (कुछ दक्षिण भारतीय परंपराएं दूसरे भाव को भी गिनती हैं।)"))}</div>`;
  const kCard = `<div class="dc"><header><b>${L("Kaal Sarp", "कालसर्प")}</b>${pill(ks ? "yes" : "no", ks ? L("Yes", "हां") : L("No", "नहीं"))}</header><p>${ks ? L(`${KSN[0]} Kaal Sarp: all seven planets sit on one side of the Rahu–Ketu axis, with Rahu in your ${ORD(r.Rahu.house)} house.`, `${KSN[1]} कालसर्प: सातों ग्रह राहु-केतु की धुरी के एक ही ओर हैं, और राहु आपके ${OH(r.Rahu.house)} भाव में है।`) : L("Your planets sit on both sides of the Rahu–Ketu axis, so this yoga is not formed.", "आपके ग्रह राहु-केतु की धुरी के दोनों ओर हैं, इसलिए यह योग नहीं बनता।")}</p>${more(L("Rahu and Ketu always sit exactly opposite each other. When all seven planets fall on one side of that line, the chart is said to have Kaal Sarp yoga: life can feel like it moves in bursts, with delays followed by sudden progress. The classical texts barely mention it and many respected astrologers don't use it, so take it lightly. The traditional remedy is a puja at Trimbakeshwar or on Nag Panchami.", "राहु और केतु हमेशा एक-दूसरे के ठीक सामने रहते हैं। जब सातों ग्रह इस रेखा के एक ही ओर आ जाते हैं, तो कुंडली में कालसर्प योग माना जाता है: जीवन रुक-रुककर चलता लग सकता है, देरी के बाद अचानक तरक्की। पुराने शास्त्रों में इसका ज़िक्र बहुत कम है और कई जाने-माने ज्योतिषी इसे नहीं मानते, इसलिए इसे ज़्यादा गंभीरता से न लें। पारंपरिक उपाय त्र्यंबकेश्वर में या नाग पंचमी पर पूजा है।"))}</div>`;
  const SP = saturnPlan(R), blk = SP.cur || SP.next, nowT = Date.now();
  const phases = blk ? `<div class="phases">${[[L("Rising", "पहला चरण (उदय)"), L("Saturn in the sign before your Moon", "शनि चंद्र से पहले की राशि में")], [L("Peak", "दूसरा चरण (शिखर)"), L("Saturn on your Moon sign", "शनि आपकी चंद्र राशि पर")], [L("Setting", "तीसरा चरण (अस्त)"), L("Saturn in the sign after your Moon", "शनि चंद्र से अगली राशि में")]].map((p, i) => { const a = blk.ph[i], b = i < 2 ? blk.ph[i + 1] : blk.end; return `<span class="${a && a <= nowT && nowT < b ? "on" : ""}"><b>${p[0]}</b>${a ? fmtMon(new Date(a)) + " – " + fmtMon(new Date(b)) : "—"}<br><small>${p[1]}</small></span>`; }).join("")}</div>` : "";
  const dh = SP.dhCur ? L(` Right now Saturn is also in the ${SP.dhCur.rel === 3 ? "4th" : "8th"} from your Moon: a smaller two-and-a-half-year test called ${SP.dhCur.rel === 3 ? "Kantak Shani" : "Ashtam Shani"} (Shani's Dhaiya), until about ${fmtMon(new Date(SP.dhCur.end))}.`, ` अभी शनि आपके चंद्र से ${SP.dhCur.rel === 3 ? "चौथे" : "आठवें"} भाव में भी है: ढाई साल की एक छोटी परीक्षा, जिसे ${SP.dhCur.rel === 3 ? "कंटक शनि" : "अष्टम शनि"} (शनि की ढैया) कहते हैं, लगभग ${fmtMon(new Date(SP.dhCur.end))} तक।`)
    : SP.dhNext && (!SP.next || SP.dhNext.start < SP.next.start) ? L(` Before that comes Shani's Dhaiya, a smaller two-and-a-half-year test (${SP.dhNext.rel === 3 ? "Kantak Shani, 4th from the Moon" : "Ashtam Shani, 8th from the Moon"}), from ${fmtMon(new Date(SP.dhNext.start))} to ${fmtMon(new Date(SP.dhNext.end))}.`, ` उससे पहले शनि की ढैया आएगी, ढाई साल की एक छोटी परीक्षा (${SP.dhNext.rel === 3 ? "कंटक शनि, चंद्र से चौथा भाव" : "अष्टम शनि, चंद्र से आठवां भाव"}), ${fmtMon(new Date(SP.dhNext.start))} से ${fmtMon(new Date(SP.dhNext.end))} तक।`) : "";
  const sText = SP.cur ? L(`Saturn is crossing the three signs around your Moon sign, ${SIGN[R.moonS]}, until about ${fmtMon(new Date(SP.cur.end))}.`, `शनि आपकी चंद्र राशि ${SIGN[R.moonS]} के आसपास की तीन राशियों से गुज़र रहा है, लगभग ${fmtMon(new Date(SP.cur.end))} तक।`)
    : SP.next ? L(`Next one: ${fmtMon(new Date(SP.next.start))} to ${fmtMon(new Date(SP.next.end))}. It is counted from your Moon sign, ${SIGN[R.moonS]}: Saturn crosses the sign before it, the sign itself and the sign after it.`, `अगली साढ़ेसाती: ${fmtMon(new Date(SP.next.start))} से ${fmtMon(new Date(SP.next.end))} तक। यह आपकी चंद्र राशि ${SIGN[R.moonS]} से गिनी जाती है: शनि उससे पहले की राशि, खुद चंद्र राशि और उसके बाद की राशि से गुज़रता है।`) : "";
  const sCard = `<div class="dc"><header><b>${L("Sade Sati", "साढ़ेसाती")}</b>${pill(SP.cur ? "yes" : "no", SP.cur ? L("Running now", "अभी चल रही") : L("Not running", "अभी नहीं"))}</header><p>${sText}${dh}</p>${phases}${more(L("Sade Sati (seven and a half years) is Shani's long lesson. It starts when Saturn enters the sign before your Moon sign, peaks while Saturn sits on your Moon sign, and ends when it leaves the sign after it: three signs, about two and a half years each. It tends to bring responsibility, hard work, tiredness and slow but lasting results. It comes about once every 30 years, so most people live through two or three. Common remedies: Shani puja or a mustard-oil lamp on Saturdays, the Hanuman Chalisa, helping workers and the elderly, and the 7-mukhi rudraksha.", "साढ़ेसाती शनि का लंबा सबक है। यह तब शुरू होती है जब शनि आपकी चंद्र राशि से पहले वाली राशि में आता है, चंद्र राशि पर आने पर अपने शिखर पर होती है, और उसके बाद वाली राशि से निकलने पर खत्म होती है: तीन राशियां, हर एक में लगभग ढाई साल। यह ज़िम्मेदारी, कड़ी मेहनत, थकान और धीमे पर टिकाऊ नतीजे लाती है। यह लगभग हर 30 साल में एक बार आती है, इसलिए ज़्यादातर लोग जीवन में दो या तीन बार इससे गुज़रते हैं। आम उपाय: शनिवार को शनि पूजा या सरसों के तेल का दीया, हनुमान चालीसा, मज़दूरों और बुज़ुर्गों की मदद, और 7 मुखी रुद्राक्ष।"))}</div>`;
  $("dos").innerHTML = mCard + sCard + kCard;
  $("t-varga").innerHTML = `<thead><tr><th>${L("Area of life", "जीवन का क्षेत्र")}</th><th>${L("Your chart in one line", "एक पंक्ति में आपकी कुंडली")}</th><th>${L("Verdict", "नतीजा")}</th></tr></thead><tbody>` +
    D.CHARTS.map(c => { const Z = analyze(R, c.id); return `<tr data-open-chart="${c.id}"><td><b>${esc(c.topic)}</b><span class="hi">${esc(c.en)} · ${c.hi}</span></td><td>${esc(Z.short)}</td><td><span class="vd ${Z.verdict === "Mostly supportive" ? "g" : Z.verdict === "Needs care" ? "b" : "m"}">${vlab(Z.verdict)}</span></td></tr>`; }).join("") + "</tbody>";
  $("print-charts").innerHTML = ["MOON", "D9", "D10", "D7"].map(id => { const c = D.CHARTS.find(x => x.id === id); return `<div class="chart"><h3>${esc(hiOn() ? c.hi : c.en + " · " + c.hi)}</h3>${chartSVG(chartTexts(R, id))}</div>`; }).join("");
  const link = shareLink(R.inp);
  $("b-wa").href = "https://wa.me/?text=" + encodeURIComponent(`${R.inp.name && !isSample ? R.inp.name + L("'s", " की") : L("My", "मेरी")} ${L("Janam Kundali · जन्म कुंडली", "जन्म कुंडली")}: ${link}`);
  renderMilan();
}

function renderStory(R, A, cur, adl, tr, nextAd, yg) {
  const now = new Date(), PLx = D.PL, md = R.md, ad = R.ad, m = PLx[md.lord], hmd = R.r[md.lord].house, age = d => Math.max(0, Math.floor((d - R.birth) / YR));
  const trk = Object.fromEntries(tr.map(t => [t.k, t])), areaScore = {}, LA = PR.lifeAreas(R, A, yg), vmap = {Strong: 1, Good: 0.5, Mixed: 0, "Needs care": -1};
  Object.entries(D.METER).forEach(([id, M]) => {
    let sc = 0;
    tr.forEach(t => { if (M.h.includes(t.hL)) sc += t.good ? 1 : -1; });
    [[ad.lord, adl.tone], [md.lord, cur.tone]].forEach(([k, T]) => { if (M.h.includes(R.r[k].house)) sc += ["rise", "good"].includes(T.cls) ? 1 : -1; });
    const La = LA.find(x => x.id === {money: "wealth", work: "career", love: "marriage"}[id]); if (La) sc += vmap[La.verdict];
    if (id === "calm" && (R.ss.active || (R.ss.next - now) < YR)) sc -= 1;
    if (id === "calm" && trk.Saturn && [4, 8, 1].includes(trk.Saturn.hM)) sc -= 1;
    areaScore[id] = Math.max(0, Math.min(4, Math.round(2 + sc)));
  });
  const dots = v => [0, 1, 2, 3, 4].map(i => `<i class="${i <= v ? "on" : ""}"></i>`).join("");
  $("meters").innerHTML = Object.entries(D.METER).map(([id, M]) => { const v = areaScore[id]; return `<div class="meter">${ART.draw(M.art, ["mint", "blush", "butter", "sky"][Object.keys(D.METER).indexOf(id)], "reveal")}<b>${L(`${M.t}, next 12 months`, `${M.t}, अगले 12 महीने`)}</b><strong>${M.w[v]}</strong><span class="dots" aria-label="${v + 1} / 5">${dots(v)}</span></div>`; }).join("");
  $("meters").setAttribute("aria-label", L("The next twelve months at a glance", "अगले बारह महीने एक नज़र में"));

  /* Life in periods: bands to scale, every period labelled underneath in two staggered rows. */
  const span = 90, bands = [];
  R.das.forEach(d => { const a0 = Math.max(0, (d.start - R.birth) / YR), a1 = Math.min(span, (d.end - R.birth) / YR); if (a1 > a0) bands.push({d, a0, a1}); });
  const ageNow = (now - R.birth) / YR;
  const bar = bands.map(b => `<i class="${b.d === md ? "cur" : ""}" style="width:${((b.a1 - b.a0) / span * 100).toFixed(2)}%;background:${RIBC[b.d.lord]}" title="${esc(PLx[b.d.lord].name)}"></i>`).join("");
  const lab = bands.map((b, i) => { const c = (b.a0 + b.a1) / 2 / span * 100, side = c < 5 ? " l" : c > 95 ? " r" : ""; return `<span class="${i % 2 ? "lo" : ""}${side}${b.d === md ? " cur" : ""}" style="left:${side === " l" ? (b.a0 / span * 100).toFixed(2) : side === " r" ? (b.a1 / span * 100).toFixed(2) : c.toFixed(2)}%;--c:${RIBC[b.d.lord]}"><b>${esc(PLx[b.d.lord].name)}</b>${Math.round(b.a0)}–${Math.round(b.a1)}</span>`; }).join("");
  $("ribbon").innerHTML = `<div class="rbar">${bar}</div><div class="rlab">${lab}</div><em class="pin" style="left:${Math.min(96, Math.max(4, ageNow / span * 100)).toFixed(1)}%">${L(`You are ${Math.floor(ageNow)}`, `आपकी उम्र ${Math.floor(ageNow)}`)}</em>`;

  const rel = k => { if (k === md.lord) return ""; const rr = hFrom(R.r[k].s, R.r[md.lord].s); return [6, 8, 12].includes(rr) ? L("It pulls a little against the bigger period, so expect a few detours.", "यह बड़ी दशा से थोड़ा उल्टा खिंचता है, इसलिए कुछ घुमावदार रास्तों की उम्मीद रखें।") : [2, 11].includes(rr) ? L("Together with the bigger period it favours gains.", "बड़ी दशा के साथ मिलकर यह लाभ के पक्ष में है।") : L("It works smoothly with the bigger period.", "यह बड़ी दशा के साथ आसानी से तालमेल बिठाता है।"); };
  const ch = [], ha = R.r[ad.lord].house, A1 = PLx[ad.lord];
  ch.push({art: ART.house(ha, "mint", "reveal"), when: L(`Now until ${fmtMon(ad.end)}`, `अभी से ${fmtMon(ad.end)} तक`), title: D.AREA_T[ha], text: [L(`Inside the bigger period, ${A1.name}, ${A1.gloss}, sets the mood. It brings ${A1.short} into ${D.AREA[ha]}. ${rel(ad.lord)}`, `बड़ी दशा के भीतर ${A1.name}, ${A1.gloss}, माहौल तय करता है। यह ${D.AREA[ha]} में ${A1.short} लाता है। ${rel(ad.lord)}`), D.HDO[ha]]});
  let hn = 0;
  if (nextAd) { hn = R.r[nextAd.lord].house; const A2 = PLx[nextAd.lord]; ch.push({art: ART.house(hn, "sky", "reveal"), when: L(`From ${fmtMon(nextAd.start)}`, `${fmtMon(nextAd.start)} से`), title: D.AREA_T[hn], text: [L(`Then ${A2.name}, ${A2.gloss}, takes over until ${fmtMon(nextAd.end)}, shifting your attention to ${D.AREA[hn]}. ${D.TONE_P[PR.tone(PR.score(R, A, nextAd.lord)).cls]}`, `फिर ${fmtMon(nextAd.end)} तक ${A2.name}, ${A2.gloss}, कमान संभालता है, और आपका ध्यान ${D.AREA[hn]} की ओर ले जाता है। ${D.TONE_P[PR.tone(PR.score(R, A, nextAd.lord)).cls]}`)]}); }
  const sa = trk.Saturn, ju = trk.Jupiter, ra = trk.Rahu, ke = trk.Ketu, soon = !R.ss.active && (R.ss.next - now) < 2 * YR;
  if (sa) ch.push({art: ART.draw("hourglass", "blush", "reveal"), when: sa.until.split(",")[0], title: R.ss.active ? L("Shani's long lesson", "शनि का लंबा सबक") : soon ? L(`Shani's long lesson begins ${fmtMon(R.ss.next)}`, `शनि का लंबा सबक ${fmtMon(R.ss.next)} में शुरू`) : L("Shani, the slow teacher", "शनि, धीमे शिक्षक"), text: [L(`Shani moves slowly, spending about two and a half years in each sign. ${D.SAT_P[sa.hM]} You will feel it most in ${D.AREA[sa.hL]}.`, `शनि धीरे चलता है, हर राशि में लगभग ढाई साल रहता है। ${D.SAT_P[sa.hM]} इसका असर सबसे ज़्यादा ${D.AREA[sa.hL]} में महसूस होगा।`), soon ? L(`Then comes Sade Sati: seven and a half years of responsibility and slow, solid growth. It is not a curse; many people build their most lasting work in it.`, `फिर साढ़ेसाती आती है: साढ़े सात साल की ज़िम्मेदारी और धीमी पर पक्की बढ़त। यह कोई श्राप नहीं है; बहुत से लोग इसी समय अपना सबसे टिकाऊ काम बनाते हैं।`) : ""]});
  if (ju) ch.push({art: ART.draw("tree", "mint", "reveal"), when: ju.until.split(",")[0], title: L(`Guru's gift: ${D.AREA_T[ju.hL].toLowerCase()}`, `गुरु का उपहार: ${D.AREA_T[ju.hL]}`), text: [L(`Guru, ${PLx.Jupiter.gloss}, changes sign about once a year. ${D.JUP_P[ju.hM]} In your chart it lights up ${D.AREA[ju.hL]}.`, `गुरु, ${PLx.Jupiter.gloss}, लगभग साल में एक बार राशि बदलता है। ${D.JUP_P[ju.hM]} आपकी कुंडली में यह ${D.AREA[ju.hL]} को रोशन करता है।`)]});
  if (ra && ke) ch.push({art: ART.draw("boat", "sky", "reveal"), when: ra.until.split(",")[0], title: L("The restless pair", "बेचैन जोड़ी"), text: [L(`Rahu and Ketu, the two shadow planets, stay about eighteen months in each sign. Rahu is stirring up ${D.NODE_P[ra.hM]}, working through ${D.AREA[ra.hL]}. Ketu, opposite, quietly loosens your grip on ${D.AREA[ke.hL]}.`, `राहु और केतु, दोनों छाया ग्रह, हर राशि में लगभग अठारह महीने रहते हैं। राहु ${D.AREA[ra.hL]} के ज़रिए ${D.NODE_P[ra.hM]} जगा रहा है। सामने बैठा केतु चुपचाप ${D.AREA[ke.hL]} पर आपकी पकड़ ढीली करता है।`)]});
  $("chapters").innerHTML = ch.map((c, i) => `<article class="ch"><div class="ch-art ${i % 2 ? "l" : "r"}">${c.art}</div><p class="when">${esc(c.when)}</p><h3>${esc(c.title)}</h3>${c.text.filter(Boolean).map(t => `<p>${esc(t)}</p>`).join("")}</article>`).join("");
  $("now-dw").innerHTML = `<div><h3>${L("Lean into", "इन पर ध्यान दें")}</h3><ul>${[D.KAR[md.lord].do, D.HDO[ha]].map(x => `<li>${esc(x)}</li>`).join("")}</ul></div><div><h3>${L("Go easy on", "इनसे संभलें")}</h3><ul>${[D.KAR[md.lord].watch, L("Keep an eye on " + D.HW[ha] + ".", "ध्यान रखें: " + D.HW[ha] + "।")].map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>`;

  /* The scroll story: a grand title, then one scene per idea with its dates, meaning and one piece of advice. */
  const split = t => { const w = t.split(" "), k = Math.ceil(w.length / 2); return [w.slice(0, k).join(" "), w.slice(k).join(" ")]; };
  const who = esc(R.inp.name && R.inp.name !== "Sample" ? R.inp.name : L("You", "आप"));
  const tw = hiOn() ? ["आपका", "जीवन,", "अभी"] : ["Your", "life", "right now"];
  $("h-now").innerHTML = tw.map((w, i) => i === 2 ? `<em class="w" style="--i:${i}">${w}<svg class="swash" viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true"><path pathLength="100" d="M6 26C110 6 270 4 394 22"/></svg></em>` : `<span class="w" style="--i:${i}">${w}</span>`).join(" ");
  $("st-kick").textContent = L("Your life right now", "आपका जीवन, अभी");
  $("st-meta").innerHTML = L(`<b>${who}</b>, age ${age(now)}. You are in <b>${esc(m.name)}'s period</b> until ${fmtMon(md.end)}, and inside it, <b>${esc(PLx[ad.lord].name)}</b> until ${fmtMon(ad.end)}.`, `<b>${who}</b>, उम्र ${age(now)}। ${fmtMon(md.end)} तक आप <b>${esc(m.name)} की दशा</b> में हैं, और उसके भीतर ${fmtMon(ad.end)} तक <b>${esc(PLx[ad.lord].name)}</b> की।`) + `<span class="cue">${L("Scroll down to read your next few years ↓", "अपने आने वाले साल पढ़ने के लिए नीचे स्क्रॉल करें ↓")}</span>`;
  const subH = (when, what, tipLabel, tip) => `<b class="when">${esc(when)}</b><p class="what">${what}</p>` + (tip ? `<p class="tip"><i>${tipLabel}</i> ${esc(tip)}</p>` : "");
  const lean = L("Lean into:", "ध्यान दें:"), mind = L("Mind:", "सावधानी:");
  const sc = [{art: `<svg class="art" viewBox="0 0 240 240"></svg>`, tint: "blush", l: "", r: "", sub: ""}];
  const yw = split(m.years), T0 = cur.tone;
  sc.push({art: ART.planet(md.lord, "paper", "st"), tint: "butter", l: esc(yw[0]), r: esc(yw[1]),
    sub: subH(L(`${m.name}'s period · ${fmtMon(md.start)} – ${fmtMon(md.end)} · ages ${age(md.start)}–${age(md.end)}`, `${m.name} की दशा · ${fmtMon(md.start)} – ${fmtMon(md.end)} · उम्र ${age(md.start)}–${age(md.end)}`),
      esc(L(`${m.gist.charAt(0).toUpperCase() + m.gist.slice(1)}. In your chart it plays out mostly in ${D.AREA[hmd]}. ${D.TONE_P[T0.cls]}`, `${m.gist}। आपकी कुंडली में इसका असर ज़्यादातर ${D.AREA[hmd]} में दिखता है। ${D.TONE_P[T0.cls]}`)), lean, D.KAR[md.lord].do)});
  const t1 = split(D.AREA_T[ha]);
  sc.push({art: ART.house(ha, "paper", "st"), tint: "mint", l: esc(t1[0]), r: esc(t1[1]),
    sub: subH(L(`Now until ${fmtMon(ad.end)} · ${A1.name}'s sub-period`, `अभी से ${fmtMon(ad.end)} तक · ${A1.name} की अंतर्दशा`), esc(L(`${A1.name} brings ${A1.short} into ${D.AREA[ha]}. ${rel(ad.lord)}`, `${A1.name} ${D.AREA[ha]} में ${A1.short} लाता है। ${rel(ad.lord)}`)), lean, D.HDO[ha])});
  if (nextAd) { const t2 = split(D.AREA_T[hn]), A2 = PLx[nextAd.lord], T2 = PR.tone(PR.score(R, A, nextAd.lord));
    sc.push({art: ART.house(hn, "paper", "st"), tint: "sky", l: esc(t2[0]), r: esc(t2[1]),
      sub: subH(L(`Next: ${fmtMon(nextAd.start)} – ${fmtMon(nextAd.end)} · ${A2.name}'s sub-period`, `आगे: ${fmtMon(nextAd.start)} – ${fmtMon(nextAd.end)} · ${A2.name} की अंतर्दशा`), esc(L(`${A2.name} turns your attention to ${D.AREA[hn]}. ${D.TONE_P[T2.cls]}`, `${A2.name} आपका ध्यान ${D.AREA[hn]} की ओर ले जाता है। ${D.TONE_P[T2.cls]}`)), lean, D.HDO[hn])}); }
  if (sa) { const big = R.ss.active || soon;
    sc.push({art: ART.draw("hourglass", "paper", "st"), tint: "blush", l: big ? L("Shani's long", "शनि का") : L("Shani, the", "शनि, धीमे"), r: big ? L("lesson", "लंबा सबक") : L("slow teacher", "शिक्षक"),
      sub: subH(soon ? L(`Sade Sati begins ${fmtMon(R.ss.next)} · seven and a half years`, `साढ़ेसाती ${fmtMon(R.ss.next)} में शुरू · साढ़े सात साल`) : R.ss.active ? L(`Sade Sati, until about ${fmtMon(R.ss.until)}`, `साढ़ेसाती, लगभग ${fmtMon(R.ss.until)} तक`) : sa.until.split(",")[0],
        esc(soon ? L(`Until then: ${D.SAT_P[sa.hM].charAt(0).toLowerCase() + D.SAT_P[sa.hM].slice(1)} From ${fmtMon(R.ss.next)}, seven and a half years of responsibility and slow, solid growth begin. It is not a curse; many people build their most lasting work in it.`, `तब तक: ${D.SAT_P[sa.hM]} ${fmtMon(R.ss.next)} से साढ़े सात साल की ज़िम्मेदारी और धीमी पर पक्की बढ़त शुरू होगी। यह कोई श्राप नहीं; बहुत लोग इसी में अपना सबसे टिकाऊ काम बनाते हैं।`)
          : L(`${D.SAT_P[sa.hM]} You will feel it most in ${D.AREA[sa.hL]}.`, `${D.SAT_P[sa.hM]} इसका असर सबसे ज़्यादा ${D.AREA[sa.hL]} में होगा।`)), mind, D.KAR.Saturn.do)}); }
  if (ju) sc.push({art: ART.draw("tree", "paper", "st"), tint: "mint", l: L("Guru's", "गुरु का"), r: L("gift", "उपहार"),
    sub: subH(ju.until.split(",")[0], esc(L(`${D.JUP_P[ju.hM]} In your chart it lights up ${D.AREA[ju.hL]}.`, `${D.JUP_P[ju.hM]} आपकी कुंडली में यह ${D.AREA[ju.hL]} को रोशन करता है।`)), lean, D.HDO[ju.hL])});
  const mini = Object.entries(D.METER).map(([id, M]) => `<span><b>${esc(M.t)}</b>${esc(M.w[areaScore[id]])}</span>`).join("");
  sc.push({art: ART.draw("kundali", "paper", "st"), tint: "butter", l: L("Your next", "आपके अगले"), r: L("12 months", "12 महीने"),
    sub: `<b class="when">${L("At a glance", "एक नज़र में")}</b><div class="mini">${mini}</div><p class="tip">${L("Keep scrolling for the full story: each chapter, your life in periods, and what to lean into.", "पूरी कहानी के लिए नीचे पढ़ते रहें: हर अध्याय, दशाओं में आपका जीवन, और किन बातों पर ध्यान दें।")}</p>`});
  Story.set(sc);
  $("now-tech").innerHTML = `<p><b>${L(`${esc(nm(md.lord))} mahadasha, ${esc(nm(ad.lord))} antardasha.`, `${esc(nm(md.lord))} महादशा, ${esc(nm(ad.lord))} अंतर्दशा।`)}</b> ${esc(cur.paras[0])}</p><p>${esc(adl.text)}</p>` + tr.map(t => `<p><b>${L(`${nm(t.k)} in ${SIGN[t.s]}`, `${nm(t.k)} ${SIGN[t.s]} में`)}</b> ${L(`(${ORD(t.hL)} from Lagna, ${ORD(t.hM)} from Moon).`, `(लग्न से ${OH(t.hL)}, चंद्र से ${OH(t.hM)} भाव में)।`)} ${esc(t.text)} ${esc(t.until)}${L(".", "।")}</p>`).join("");
  revealArt();
}
let artObs = null;
function revealArt() {
  const els = document.querySelectorAll(".art.reveal:not(.in)");
  if (!("IntersectionObserver" in window)) { els.forEach(e => e.classList.add("in")); return; }
  if (!artObs) artObs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); artObs.unobserve(e.target); } }), {threshold: 0.25});
  els.forEach(e => artObs.observe(e));
}

/* The full report: long, chart-specific chapters built from the RP text library and the reasoning in Predict. */
function renderReport(R, A, yg) {
  const T = RP[hiOn() ? "hi" : "en"], X2 = RPL[hiOn() ? "hi" : "en"], r = R.r, now = new Date(), LA = PR.lifeAreas(R, A, yg), la = id => LA.find(x => x.id === id);
  const age = d => Math.max(0, Math.floor((d - R.birth) / YR)), dP = (k, s0) => { const d = dignity(k, s0); return d ? L(`, ${dPhrase(d)}`, `, ${dPhrase(d)}`) : ""; };
  const occ = h => SEVEN.concat(["Rahu", "Ketu"]).filter(k => r[k].house === h), lordH = h => r[lordOf(R, h)].house, sgn = h => (R.lag + h - 1) % 12;
  const nk = r.Moon.nk, N = T.NAK[nk], LG = T.LAGNA[R.lag], ll = LORD[R.lag];
  const body = x => x.paras.slice(1), lld = dignity(ll, r[ll].s), lh = r[ll].house;
  const LLX = lld === "exalted" ? [" An exalted Lagna lord is a real gift: natural confidence, good health and luck that finds you.", " उच्च का लग्नेश एक बड़ा वरदान है: स्वाभाविक आत्मविश्वास, अच्छी सेहत और ऐसा भाग्य जो खुद आपको ढूंढता है।"]
    : lld === "own sign" ? [" A Lagna lord in its own sign gives you a strong sense of self; you know who you are.", " अपनी राशि में लग्नेश आपको अपनी पहचान का पक्का एहसास देता है; आप जानते हैं कि आप कौन हैं।"]
    : lld === "debilitated" ? [" A debilitated Lagna lord means you start with less backing than you deserve: early confidence and health wobble, and you have to build your own luck. You do build it, and it lasts.", " नीच का लग्नेश बताता है कि शुरुआत में आपको जितना सहारा मिलना चाहिए उतना नहीं मिलता: शुरुआती आत्मविश्वास और सेहत डगमगाते हैं, और भाग्य आपको खुद बनाना पड़ता है। आप बनाते भी हैं, और वह टिकता है।"]
    : [6, 8, 12].includes(lh) ? [" With your Lagna lord in a hard house, your path has more struggle than most, and you grow through it.", " लग्नेश के कठिन भाव में होने से आपकी राह में दूसरों से ज़्यादा संघर्ष है, और आप उसी से आगे बढ़ते हैं।"]
    : [1, 4, 5, 7, 9, 10].includes(lh) ? [" A Lagna lord in a good house is a solid start in life.", " अच्छे भाव में लग्नेश जीवन की मज़बूत शुरुआत है।"] : ["", ""];
  const wins = (x, head) => x.wins.length ? {head, items: x.wins} : null;
  const ch = [];
  ch.push({id: "you", art: "mirror", tint: "blush", title: L("Who you are", "आप कौन हैं"), lead: LG.p, paras: [
    L(`How you look: ${LG.a}`, `आपका रूप: ${LG.a}`),
    L(`Your Lagna lord, ${nm(ll)}, sits in your ${ORD(r[ll].house)} house${dP(ll, r[ll].s)}, so a large part of your life turns around ${D.HT[r[ll].house]}.` + LLX[0], `आपके लग्न का स्वामी ${nm(ll)} आपके ${OH(r[ll].house)} भाव में है${dP(ll, r[ll].s)}, इसलिए आपके जीवन का बड़ा हिस्सा ${D.HT[r[ll].house]} के इर्द-गिर्द घूमता है।` + LLX[1]),
    L(`Your Moon is in ${SIGN[R.moonS]}, in ${NAK[nk]} nakshatra, pada ${r.Moon.pada}. `, `आपका चंद्र ${SIGN[R.moonS]} राशि में, ${NAK[nk]} नक्षत्र के ${r.Moon.pada} चरण में है। `) + N.n,
    L(`Your strongest planets: `, `आपके सबसे मज़बूत ग्रह: `) + (SEVEN.filter(k => ["exalted", "own sign"].includes(dignity(k, r[k].s))).map(k => `${nm(k)} (${D.PL[k].short})`).join(", ") || L("none is exalted or in its own sign, so your strength comes from effort rather than gifts", "कोई ग्रह उच्च या स्वराशि में नहीं, इसलिए आपकी ताकत वरदान से नहीं, मेहनत से आती है")) + L(".", "।")]});
  const m = la("marriage"), h7 = sgn(7), L7 = lordOf(R, 7), d9 = J.varga(R.pos.Lagna.lon, 9), d9s7 = (d9 + 6) % 12;
  ch.push({id: "love", art: "rings", tint: "blush", title: L("Love and marriage", "प्रेम और विवाह"), lead: X2.LOVE[h7], paras: [
    T.VENUS[r.Venus.s],
    L(`Your 7th lord, ${nm(L7)}, sits in your ${ORD(lordH(7))} house. `, `आपके सातवें भाव का स्वामी ${nm(L7)} आपके ${OH(lordH(7))} भाव में है। `) + D.MARRY[lordH(7)],
    ...occ(7).map(k => D.IN7[k]),
    L(`In your Navamsa, the marriage chart, the 7th house is ${SIGN[d9s7]}, ruled by ${nm(LORD[d9s7])}: tradition says your spouse carries ${D.KAR[LORD[d9s7]].theme}.`, `आपके नवांश यानी विवाह की कुंडली में सातवां भाव ${SIGN[d9s7]} है, जिसका स्वामी ${nm(LORD[d9s7])} है: परंपरा कहती है कि आपके जीवनसाथी में ${D.KAR[LORD[d9s7]].theme} की झलक होगी।`),
    L(`Your nakshatra in love: ${N.l}`, `प्रेम में आपका नक्षत्र: ${N.l}`),
    T.VENUS_H[r.Venus.house],
    ...body(m).slice(-1)], box: wins(m, L("When marriage is most likely", "विवाह का सबसे संभावित समय")), verdict: m.verdict, sum: m.paras[0].replace(/^(In short|संक्षेप में): /, "")});
  const c = la("career"), h10 = sgn(10), mdl = R.md.lord, mdH = r[mdl].house, mdRules = OWN[mdl] ? OWN[mdl].map(s0 => hFromLag(R, s0)) : [];
  const curWork = mdH === 10 || mdRules.includes(10) ? L(`Right now you are in ${D.PL[mdl].name}'s period, and ${nm(mdl)} is tied directly to your 10th house, so these are years when your career moves in a big way.`, `अभी आप ${D.PL[mdl].name} की दशा में हैं, और ${nm(mdl)} सीधे आपके दसवें भाव से जुड़ा है, इसलिए ये ऐसे साल हैं जब आपका करियर बड़ी छलांग लेता है।`)
    : L(`Right now you are in ${D.PL[mdl].name}'s period. It works through your ${ORD(mdH)} house of ${D.HS[mdH]}, so your career is shaped by that side of life until ${fmtMon(R.md.end)}.`, `अभी आप ${D.PL[mdl].name} की दशा में हैं। यह आपके ${OH(mdH)} भाव (${D.HS[mdH]}) के ज़रिए काम करती है, इसलिए ${fmtMon(R.md.end)} तक आपका करियर जीवन के उसी पहलू से आकार लेता है।`);
  ch.push({id: "work", art: "stairs", tint: "mint", title: L("Career and work", "करियर और काम"), lead: X2.WORK[h10], paras: [
    L(`Your 10th lord, ${nm(lordOf(R, 10))}, sits in your ${ORD(lordH(10))} house. `, `आपके दसवें भाव का स्वामी ${nm(lordOf(R, 10))} आपके ${OH(lordH(10))} भाव में है। `) + D.CAREER[lordH(10)],
    ...occ(10).map(k => T.IN10[k]),
    ...body(c).slice(1).filter(p => !/10th house itself|दसवें भाव में ही/.test(p)),
    T.SAT_H[r.Saturn.house],
    curWork,
    L(`Fields your nakshatra favours: ${N.w}`, `आपके नक्षत्र के हिसाब से अच्छे क्षेत्र: ${N.w}`)], box: wins(c, L("Your windows for a step up", "तरक्की के आपके समय")), verdict: c.verdict, sum: c.paras[0].replace(/^(In short|संक्षेप में): /, "")});
  const w = la("wealth");
  ch.push({id: "money", art: "coins", tint: "butter", title: L("Money", "पैसा"), lead: X2.MONEY[sgn(2)], verdict: w.verdict, sum: w.paras[0].replace(/^(In short|संक्षेप में): /, ""), paras: [w.paras[1], ...occ(2).map(k => T.IN2[k]), ...w.paras.slice(2), w.paras[0].replace(/^(In short|संक्षेप में): /, L("All in all: ", "कुल मिलाकर: "))], box: wins(w, L("When money grows fastest", "जब पैसा सबसे तेज़ बढ़ता है"))});
  const adsAhead = (lords, minAge, years, max) => { const out = [], from = Math.max(now.getTime(), R.birth.getTime() + minAge * YR), till = now.getTime() + years * YR;
    R.das.forEach(md => md.ads.forEach(ad => { if (ad.end > from && ad.start < till && lords.includes(ad.lord)) out.push(L(`${fmtMon(new Date(Math.max(ad.start, from)))} – ${fmtMon(ad.end)}, age ${age(new Date(Math.max(ad.start, from)))} (${nm(md.lord)}–${nm(ad.lord)})`, `${fmtMon(new Date(Math.max(ad.start, from)))} – ${fmtMon(ad.end)}, उम्र ${age(new Date(Math.max(ad.start, from)))} (${nm(md.lord)}–${nm(ad.lord)})`)); }));
    return out.slice(0, max || 4); };
  const ELEM = [["Fire signs run hot: cooling food, enough water and not overworking protect you.", "अग्नि राशि का शरीर गर्म रहता है: ठंडी तासीर का खाना, भरपूर पानी और ज़रूरत से ज़्यादा काम न करना आपकी रक्षा करते हैं।"], ["Earth signs slow down when they stop moving: daily walks, stretching and a light dinner keep you well.", "पृथ्वी राशि का शरीर रुकने पर सुस्त पड़ता है: रोज़ टहलना, स्ट्रेचिंग और हल्का रात का खाना आपको ठीक रखते हैं।"], ["Air signs burn nervous energy: regular sleep, breathing exercises and fewer screens calm your system.", "वायु राशि का शरीर नसों की ऊर्जा जलाता है: नियमित नींद, प्राणायाम और कम स्क्रीन आपके शरीर को शांत करते हैं।"], ["Water signs absorb stress: calm company, warm meals and time near water or nature restore you.", "जल राशि का शरीर तनाव सोख लेता है: शांत संगत, गर्म खाना और पानी या प्रकृति के पास समय आपको फिर से ताज़ा करते हैं।"]][R.lag % 4];
  const SP = saturnPlan(R), h6 = sgn(6), ill = [6, 8].flatMap(h => occ(h).map(k => L(`${nm(k)} in your ${ORD(h)} house points to ${T.HB[k]}.`, `${OH(h)} भाव में ${nm(k)} ${T.HB[k]} की ओर इशारा करता है।`)));
  const moonHit = dignity("Moon", R.moonS) === "debilitated" || ["Saturn", "Rahu", "Ketu"].some(k => r[k].s === R.moonS);
  const ssB = SP.cur || SP.next;
  ch.push({id: "health", art: "lotus", tint: "mint", title: L("Health", "सेहत"), lead: X2.HEALTH[R.lag], sum: L(`Watch your ${T.BODY[h6]}` + (ill.length ? `, and the areas your 6th and 8th house planets point to.` : "."), `अपने ${T.BODY[h6]} का ध्यान रखें` + (ill.length ? `, और उन बातों का भी जिनकी ओर छठे और आठवें भाव के ग्रह इशारा करते हैं।` : "।")), paras: [
    ["exalted", "own sign"].includes(dignity("Sun", r.Sun.s)) ? L("Your Sun is strong, which gives good vitality and fast recovery.", "आपका सूर्य मज़बूत है, जो अच्छी जीवन-शक्ति और जल्दी ठीक होने की क्षमता देता है।") : dignity("Sun", r.Sun.s) === "debilitated" ? L("Your Sun is weak, so energy dips easily; regular sleep, morning sunlight and checkups matter more for you.", "आपका सूर्य कमज़ोर है, इसलिए ऊर्जा जल्दी गिरती है; नियमित नींद, सुबह की धूप और जांच आपके लिए ज़्यादा ज़रूरी हैं।") : L("Your Sun, the planet of vitality, is moderately placed: your energy is decent but needs looking after.", "आपका सूर्य, यानी जीवन-शक्ति का ग्रह, ठीक-ठाक स्थिति में है: आपकी ऊर्जा अच्छी है पर उसका ध्यान रखना ज़रूरी है।"),
    L(`Your 6th house, the house of illness, falls in ${SIGN[h6]}, so keep an eye on your ${T.BODY[h6]}.`, `आपका छठा भाव, यानी रोग का भाव, ${SIGN[h6]} राशि में है, इसलिए अपने ${T.BODY[h6]} का ध्यान रखें।`),
    ...ill,
    moonHit ? L("Your Moon is under pressure in your chart, so stress shows up in your body quickly; sleep, routine and calm people around you are medicine for you.", "आपकी कुंडली में चंद्र दबाव में है, इसलिए तनाव जल्दी शरीर पर दिखता है; नींद, नियमित दिनचर्या और शांत लोग आपके लिए दवा हैं।") : L("Your Moon is reasonably placed, so your mind recovers well from stress.", "आपका चंद्र ठीक स्थिति में है, इसलिए आपका मन तनाव से अच्छी तरह उबर जाता है।"),
    L(ELEM[0], ELEM[1]),
    (() => { const hw = adsAhead([lordOf(R, 6), lordOf(R, 8)], 0, 12, 3); return hw.length ? L("Periods to be careful about your health (sub-periods of your 6th and 8th lords): ", "सेहत को लेकर सावधानी के समय (छठे और आठवें भाव के स्वामियों की अंतर्दशाएं): ") + hw.join("; ") + L(".", "।") : ""; })(),
    ssB ? L(`Take extra care of your health during Sade Sati, ${fmtMon(new Date(ssB.start))} to ${fmtMon(new Date(ssB.end))} (age ${age(new Date(ssB.start))} to ${age(new Date(ssB.end))}).`, `साढ़ेसाती के दौरान, ${fmtMon(new Date(ssB.start))} से ${fmtMon(new Date(ssB.end))} तक (उम्र ${age(new Date(ssB.start))} से ${age(new Date(ssB.end))}), सेहत का खास ध्यान रखें।`) : ""].filter(Boolean)});
  const L5 = lordOf(R, 5), jd = dignity("Jupiter", r.Jupiter.s), d24 = analyze(R, "D24");
  ch.push({id: "learn", art: "book", tint: "sky", title: L("Education and mind", "शिक्षा और बुद्धि"), lead: X2.LEARN[r.Mercury.s], sum: T.MERC[r.Mercury.s], paras: [
    L(`Subjects that suit you: ${list([D.FIELD2.Mercury, D.FIELD2[L5]].filter((v, i, a) => a.indexOf(v) === i))}.`, `आपके लिए अच्छे विषय: ${list([D.FIELD2.Mercury, D.FIELD2[L5]].filter((v, i, a) => a.indexOf(v) === i))}।`),
    T.EDU5[lordH(5)],
    L(`Guru, the planet of higher learning, is in ${SIGN[r.Jupiter.s]}${dP("Jupiter", r.Jupiter.s)}` + (jd === "exalted" || jd === "own sign" ? ", which gives real depth of knowledge and good teachers." : jd === "debilitated" ? ", so formal learning takes extra effort and the right teacher matters a lot." : "."), `ऊंचे ज्ञान का ग्रह गुरु ${SIGN[r.Jupiter.s]} राशि में है${dP("Jupiter", r.Jupiter.s)}` + (jd === "exalted" || jd === "own sign" ? ", जो ज्ञान की असली गहराई और अच्छे शिक्षक देता है।" : jd === "debilitated" ? ", इसलिए औपचारिक पढ़ाई में ज़्यादा मेहनत लगती है और सही शिक्षक बहुत मायने रखता है।" : "।")),
    L("Your education chart (D24) in one line: ", "एक पंक्ति में आपकी शिक्षा की कुंडली (D24): ") + d24.short,
    L(`Your 4th house, of schooling and early learning, is ruled by ${nm(lordOf(R, 4))}, which sits in your ${ORD(lordH(4))} house: your early education is shaped by ${D.HT[lordH(4)]}.`, `आपके चौथे भाव (स्कूली और शुरुआती पढ़ाई) का स्वामी ${nm(lordOf(R, 4))} आपके ${OH(lordH(4))} भाव में है: आपकी शुरुआती पढ़ाई ${D.HT[lordH(4)]} से आकार लेती है।`),
    L(`Your nakshatra points to these directions: ${N.w}`, `आपका नक्षत्र इन दिशाओं की ओर इशारा करता है: ${N.w}`),
    (() => { const sw = adsAhead(["Mercury", "Jupiter", L5], 0, 12, 4); return sw.length ? L("Good windows for study, exams and new skills: ", "पढ़ाई, परीक्षा और नए हुनर के लिए अच्छे समय: ") + sw.join("; ") + L(".", "।") : ""; })()]});
  ch.push({id: "family", art: "house", tint: "butter", title: L("Family", "परिवार"), lead: X2.FAMILY[sgn(4)], sum: T.MOTHER[lordH(4)], paras: [
    T.MOTHER[lordH(4)],
    L(`Your Moon, which stands for your mother, is in ${SIGN[R.moonS]}${dP("Moon", R.moonS)}` + (["exalted", "own sign"].includes(dignity("Moon", R.moonS)) ? ", a sign of a strong, caring bond with her." : dignity("Moon", R.moonS) === "debilitated" ? ", so your mother's health or happiness may need extra care." : "."), `आपका चंद्र, जो आपकी मां का कारक है, ${SIGN[R.moonS]} राशि में है${dP("Moon", R.moonS)}` + (["exalted", "own sign"].includes(dignity("Moon", R.moonS)) ? ", जो उनसे मज़बूत, स्नेह भरे रिश्ते का संकेत है।" : dignity("Moon", R.moonS) === "debilitated" ? ", इसलिए मां की सेहत या खुशी पर ज़्यादा ध्यान देने की ज़रूरत हो सकती है।" : "।")),
    T.FATHER[r.Sun.house], T.SIB[r.Mars.house], T.CHILD[r.Jupiter.house],
    (() => { const cw = adsAhead(["Jupiter", lordOf(R, 5)], 24, 25, 3); return cw.length ? L("Likely windows for children: ", "संतान के संभावित समय: ") + cw.join("; ") + L(".", "।") : ""; })(),
    (() => { const pw = adsAhead([lordOf(R, 4), "Mars"], 22, 20, 3); return pw.length ? L("Good windows for buying property or a vehicle: ", "संपत्ति या वाहन खरीदने के अच्छे समय: ") + pw.join("; ") + L(".", "।") : ""; })(),
    L(`Your 4th house of home falls in ${SIGN[sgn(4)]}, ruled by ${nm(lordOf(R, 4))}, which sits in your ${ORD(lordH(4))} house: home life is coloured by ${D.HT[lordH(4)]}.`, `घर का आपका चौथा भाव ${SIGN[sgn(4)]} राशि में है, जिसका स्वामी ${nm(lordOf(R, 4))} आपके ${OH(lordH(4))} भाव में है: घर का जीवन ${D.HT[lordH(4)]} से रंगा रहता है।`)]});
  const ahead = R.das.filter(d => d.end > now && age(d.start) < 80), tone = d => PR.tone(PR.score(R, A, d.lord));
  const best = ahead.slice().sort((a, b) => PR.score(R, A, b.lord) - PR.score(R, A, a.lord))[0], worst = ahead.slice().sort((a, b) => PR.score(R, A, a.lord) - PR.score(R, A, b.lord))[0];
  ch.push({id: "ahead", art: "road", tint: "sky", title: L("The years ahead", "आने वाले साल"), sum: L(`Best stretch: ${D.PL[best.lord].name}'s period, age ${age(best.start > now ? best.start : now)}–${age(best.end)}.`, `सबसे अच्छा समय: ${D.PL[best.lord].name} की दशा, उम्र ${age(best.start > now ? best.start : now)}–${age(best.end)}।`),
    lead: L(`Your strongest stretch ahead is ${D.PL[best.lord].name}'s period, from age ${age(best.start > now ? best.start : now)} to ${age(best.end)}. ${tone(worst).cls === "test" ? "The one that will test you most" : "The slowest and most demanding one"} is ${D.PL[worst.lord].name}'s, from age ${age(worst.start > now ? worst.start : now)} to ${age(worst.end)}.`, `आपका सबसे मज़बूत समय ${D.PL[best.lord].name} की दशा है, उम्र ${age(best.start > now ? best.start : now)} से ${age(best.end)} तक। ${tone(worst).cls === "test" ? "सबसे ज़्यादा परीक्षा" : "सबसे धीमी और सबसे ज़्यादा मेहनत"} ${D.PL[worst.lord].name} की दशा ${tone(worst).cls === "test" ? "लेगी" : "मांगेगी"}, उम्र ${age(worst.start > now ? worst.start : now)} से ${age(worst.end)} तक।`) + " " + X2.AHEAD[best.lord],
    paras: ahead.map(d => { const t = tone(d), P = D.PL[d.lord], hh = r[d.lord].house; return `<b>${d === R.md ? L(`Now until age ${age(d.end)}`, `अभी से उम्र ${age(d.end)} तक`) : L(`Age ${age(d.start)}–${age(d.end)}`, `उम्र ${age(d.start)}–${age(d.end)}`)} · ${esc(P.name)}</b> ${esc(L(`${P.years.charAt(0).toUpperCase() + P.years.slice(1)}: ${P.gist}, mostly through ${D.AREA[hh]}. ${D.TONE_P[t.cls]}`, `${P.years}: ${P.gist}, ज़्यादातर ${D.AREA[hh]} के ज़रिए। ${D.TONE_P[t.cls]}`))}`; }), html: true});
  R.report = ch;
  const body2 = x => x.paras.filter(Boolean).map(p => `<p>${x.html ? p : esc(p)}</p>`).join("") + (x.box ? `<div class="wins"><b>${esc(x.box.head)}</b><ul>${x.box.items.map(i => `<li>${esc(i)}</li>`).join("")}</ul></div>` : "");
  const who = ch[0], rest = ch.slice(1), VT = {Strong: "rise", Good: "good", Mixed: "mixed", "Needs care": "test"};
  $("rtoc").innerHTML = "";
  $("rp").innerHTML = `<article class="rch" id="rp-${who.id}"><div class="rch-art">${ART.draw(who.art, who.tint, "reveal")}</div><h3>${esc(who.title)}</h3><p class="rlead">${esc(who.lead)}</p>${body2(who)}</article>
<h3 class="rgrid-h">${L("Your life, area by area", "आपका जीवन, क्षेत्र दर क्षेत्र")}</h3><p class="small rgrid-s">${L("Tap any card to read the full chapter.", "पूरा अध्याय पढ़ने के लिए किसी भी कार्ड पर टैप करें।")}</p>
<div class="rcards">${rest.map((x, i) => `<button type="button" class="rcard" data-rch="${i + 1}">${ART.draw(x.art, x.tint, "reveal")}<b>${esc(x.title)}</b>${x.verdict ? `<span class="tone ${VT[x.verdict]}">${PR.vlabel(x.verdict)}</span>` : ""}<p>${esc(x.sum.charAt(0).toUpperCase() + x.sum.slice(1))}</p><span class="more-link">${L("Read the chapter", "अध्याय पढ़ें")} →</span></button>`).join("")}</div>`;
  R.reportBody = body2;
  revealArt();
}

function renderPredictions(R, yg) {
  const A = PR.ashtak(R), now = new Date();
  R.A = A;
  const cur = PR.dashaReading(R, A, R.md, yg), adl = PR.adLine(R, A, R.md, R.ad), tr = PR.transits(R, A, now);
  const nextAd = R.md.ads[R.md.ads.indexOf(R.ad) + 1] || (R.das[R.das.indexOf(R.md) + 1] || {}).ads?.[0];
  renderStory(R, A, cur, adl, tr, nextAd, yg);
  renderReport(R, A, yg);
  if (!mdSel || !R.das.some(d => d.lord === mdSel && (d.start - R.birth) / YR < 90)) mdSel = R.md.lord;
  const yrs = d => (d.end - d.start) / YR;
  const ageAt = d => (d - R.birth) / YR, life = R.das.filter(d => ageAt(d.start) < 90);
  $("md-legend").innerHTML = L("Bar length shows how many years each period lasts. Colour shows how it tends to go for you:", "पट्टी की लंबाई बताती है कि दशा कितने साल चलती है। रंग बताता है कि आपके लिए वह कैसी रहती है:") + [["rise", L("rising", "उन्नति"), "#6fbf8f"], ["good", L("mostly good", "अच्छी"), "#8fb5e6"], ["mixed", L("mixed", "मिली-जुली"), "#f0c45a"], ["test", L("testing", "परीक्षा"), "#ee8f7a"]].map(x => `<i style="background:${x[2]}"></i>${x[1]}`).join("");
  $("t-md").innerHTML = life.map(d => { const tc = PR.tone(PR.score(R, A, d.lord)).cls, late = ageAt(d.start) >= 70; return `<button type="button" class="tr${d === R.md ? " now" : ""}${late ? " late" : ""}" role="tab" aria-selected="${d.lord === mdSel}" data-md="${d.lord}"><span><b>${nm(d.lord)}</b>${hiOn() ? "" : `<span class="hi">${PN[d.lord][1]}</span>`}</span><span class="bar" title="${Math.round(yrs(d))} ${L("years", "साल")}"><i class="${tc}" style="width:${Math.max(4, yrs(d) / 20 * 100).toFixed(1)}%"></i></span><span class="n">${fmtMon(d.start)} – ${fmtMon(d.end)}<span class="yrs">${Math.round(yrs(d))} ${L("yrs", "साल")}</span></span></button>`; }).join("");
  const md = R.das.find(d => d.lord === mdSel), X = PR.dashaReading(R, A, md, yg);
  const PLm = D.PL[md.lord], hmd = R.r[md.lord].house;
  let lastSep = "";
  const mdAge = Math.floor((md.start - R.birth) / YR), ageNow = (now - R.birth) / YR;
  const stretches = []; R.das.forEach(o => { if (o === md) return; o.ads.forEach(a => { if (a.lord === md.lord && a.end > now && (a.start - R.birth) / YR < 90) stretches.push({a, o}); }); });
  const soonHTML = stretches.length && md !== R.md ? `<div class="soon"><b>${L(`${PLm.name}'s themes, sooner`, `${PLm.name} के विषय, पहले भी`)}</b><p>${mdAge > ageNow + 15 ? L(`${PLm.name}'s own period only starts at age ${mdAge}. You will meet its themes much sooner, in these shorter stretches inside other periods:`, `${PLm.name} की अपनी दशा ${mdAge} साल की उम्र में शुरू होती है। पर इसके विषय आपको बहुत पहले, दूसरी दशाओं के भीतर इन छोटे समयों में मिलेंगे:`) : L(`Outside its own period, ${PLm.name} also colours these shorter stretches ahead:`, `अपनी दशा के बाहर भी ${PLm.name} आगे इन छोटे समयों को रंग देता है:`)}</p><ul>${stretches.slice(0, 4).map(x => `<li>${fmtMon(x.a.start > now ? x.a.start : now)} – ${fmtMon(x.a.end)} · ${L("age", "उम्र")} ${Math.floor(((x.a.start > now ? x.a.start : now) - R.birth) / YR)} · ${L(`inside ${D.PL[x.o.lord].name}'s period`, `${D.PL[x.o.lord].name} की दशा में`)}</li>`).join("")}</ul></div>` : "";
  const sepFor = ad => ad.end <= now ? "past" : ad.start <= now ? "now" : "next";
  const adHTML = md.ads.map(ad => {
    const Ln = PR.adLine(R, A, md, ad), st = sepFor(ad), c = st === "now";
    let sep = "";
    if (md === R.md && st !== lastSep) { sep = `<p class="adsep ${st}">${{past: L("Earlier", "पहले"), now: L("Now", "अभी"), next: L("Ahead", "आगे")}[st]}</p>`; lastSep = st; }
    const ak = ad.lord, ah = R.r[ak].house, aR = OWN[ak] ? OWN[ak].map(s0 => hFromLag(R, s0)) : [], K = D.KAR[ak], months = Math.max(1, Math.round((ad.end - ad.start) / (YR / 12)));
    const more = [L(`For about ${months} months, ${nm(ak)} (${D.PL[ak].short}) takes the wheel inside ${nm(md.lord)}'s bigger period. In your chart ${nm(ak)} sits in your ${ORD(ah)} house, so ${D.HT[ah]} come into sharp focus.` + (aR.length ? ` It also rules your ${list(aR.map(ORD))} house, so ${list(aR.map(q => D.HS[q]))} get stirred up too.` : ""), `लगभग ${months} महीनों के लिए ${nm(md.lord)} की बड़ी दशा के भीतर ${nm(ak)} (${D.PL[ak].short}) कमान संभालता है। आपकी कुंडली में ${nm(ak)} आपके ${OH(ah)} भाव में है, इसलिए ${D.HT[ah]} पर खास ध्यान रहता है।` + (aR.length ? ` यह आपके ${list(aR.map(OH))} भाव का भी स्वामी है, इसलिए ${list(aR.map(q => D.HS[q]))} के मामले भी हिलते-डुलते हैं।` : "")),
      Ln.rel + " " + Ln.tone.line,
      L(`Do: ${K.do} ${D.HDO[ah]}`, `क्या करें: ${K.do} ${D.HDO[ah]}`),
      L(`Avoid: ${K.watch.charAt(0).toLowerCase() + K.watch.slice(1)} Keep an eye on ${D.HW[ah]}.`, `किनसे बचें: ${K.watch} ${D.HW[ah]} का ध्यान रखें।`)];
    return sep + `<details class="ad${c ? " cur" : ""}${md === R.md && st === "past" ? " past" : ""}"${c ? " open" : ""}><summary><header><b>${nm(md.lord)}–${nm(ak)}</b><span>${esc(Ln.when)} · ${L("age", "उम्र")} ${Math.max(0, Math.floor((ad.start - R.birth) / YR))}</span><span class="tag">${Ln.tone.short}</span>${c ? `<span class="tag">${L("now", "अभी")}</span>` : ""}</header><p>${esc(Ln.open)}</p></summary>${more.map(p => `<p>${esc(p)}</p>`).join("")}</details>`;
  }).join("");
  $("md-read").innerHTML = `<div class="ch-art r">${ART.planet(md.lord, "butter", "reveal")}</div><p class="meta">${esc(X.when)} · ${esc(X.ages)}</p><h3>${esc(hiOn() ? PLm.years : PLm.years.replace("Your ", "The "))} <span class="h3h">${X.hi}</span></h3><span class="tone ${X.tone.cls}">${X.tone.label}</span>
<p class="lead">${esc(L(`During ${PLm.name}'s period, ${PLm.gist}. In your chart it plays out mostly in ${D.AREA[hmd]}. ${D.TONE_P[X.tone.cls]}`, `${PLm.name} की दशा में ${PLm.gist}। आपकी कुंडली में इसका असर ज़्यादातर ${D.AREA[hmd]} में दिखता है। ${D.TONE_P[X.tone.cls]}`))}</p>
<div class="mdstory">${X.paras.map(p => `<p>${esc(p)}</p>`).join("")}<p>${esc(L(`What to expect: ${D.KAR[md.lord].theme} will be the theme of these ${Math.round((md.end - md.start) / YR)} years. ${D.HDO[hmd]} At the same time, ${D.KAR[md.lord].watch.charAt(0).toLowerCase() + D.KAR[md.lord].watch.slice(1)}`, `क्या उम्मीद रखें: इन ${Math.round((md.end - md.start) / YR)} सालों का विषय ${D.KAR[md.lord].theme} रहेगा। ${D.HDO[hmd]} साथ ही, इनसे बचें: ${D.KAR[md.lord].watch}`))}</p></div>
<div class="dw"><div class="do"><b>${L("Make the most of it", "इसका पूरा लाभ लें")}</b><ul>${X.dos.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div><div class="wt"><b>${L("Watch for", "इनसे सावधान")}</b><ul>${X.watch.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div></div>
${soonHTML}<p class="basis">${L("Based on", "आधार")}: ${esc(X.basis)}</p>` + `<h3 style="font-size:28px;margin-top:22px">${L("Sub-periods", "अंतर्दशाएं")} <span class="h3h">अंतर्दशा</span></h3><p class="small" style="margin:0 0 6px">${L("Tap any sub-period to read it in full.", "पूरा पढ़ने के लिए किसी भी अंतर्दशा पर टैप करें।")}</p><div class="ads adscroll" id="ads" data-lenis-prevent>` + adHTML + "</div>";
  const box = $("ads"), curAd = box.querySelector(".ad.cur");
  if (curAd) requestAnimationFrame(() => { box.style.scrollBehavior = "auto"; box.scrollTop = curAd.offsetTop - box.offsetTop - (box.clientHeight - curAd.offsetHeight) / 2; box.style.scrollBehavior = ""; });
  revealArt();
  const T = J.positions(now, R.c[1], R.c[2]);
  const lf = k => PN[k][hiOn() ? 3 : 2] + (["Mars","Mercury","Jupiter","Venus","Saturn"].includes(k) && T[k].speed < 0 ? "*" : "");
  const tt = layout(R.lag, k => k === "Lagna" ? R.lag : Math.floor(T[k].lon / 30), k => k === "Lagna" ? (hiOn() ? "ल" : "Asc") : lf(k));
  $("c-tr").innerHTML = chartSVG(tt);
  $("tr-intro").textContent = L("Gochar means where the slow-moving planets are today. Each one stays months or years in one area of your life, and that area gets busy while it is there. Pundits count this from your Moon sign. Here is where the four slow movers sit for you right now, and what to do about it.", "गोचर का मतलब है कि धीमे चलने वाले ग्रह आज कहां हैं। हर ग्रह महीनों या सालों तक आपके जीवन के एक क्षेत्र में रहता है, और जब तक वह वहां है, वह क्षेत्र सक्रिय रहता है। पंडित इसे आपकी चंद्र राशि से गिनते हैं। नीचे देखें कि चारों धीमे ग्रह अभी आपके लिए कहां हैं, और आपको क्या करना चाहिए।");
  const TART = {Saturn: "hourglass", Jupiter: "tree", Rahu: "kite", Ketu: "lotus"}, TTI = {Saturn: "blush", Jupiter: "mint", Rahu: "sky", Ketu: "butter"};
  $("tr-cards").innerHTML = tr.map(t => {
    const eff = t.k === "Saturn" ? D.SAT_P[t.hM] : t.k === "Jupiter" ? D.JUP_P[t.hM] : L(`${nm(t.k)} ${(t.k === "Rahu" ? D.RAHU_T : D.KETU_T)[t.hM]}.`, `${nm(t.k)} ${(t.k === "Rahu" ? D.RAHU_T : D.KETU_T)[t.hM]}।`);
    const act = t.good ? L("<b>What to do:</b> ", "<b>क्या करें:</b> ") + esc(D.HDO[t.hM]) : L(`<b>Go gently:</b> watch out for ${esc(D.HW[t.hM])}.`, `<b>संभलकर चलें:</b> ${esc(D.HW[t.hM])} का ध्यान रखें।`);
    return `<article class="tc">${ART.draw(TART[t.k], TTI[t.k], "reveal")}<span class="tone ${t.good ? "rise" : "test"}" style="justify-self:start;margin:0">${t.good ? L("Helping you", "आपकी मदद कर रहा") : L("Testing you", "आपकी परीक्षा ले रहा")}</span><h4>${nm(t.k)} · ${esc(D.AREA_T[t.hM])}</h4><span class="until">${esc(t.until)}</span><p>${esc(eff)}</p><p class="do">${act}</p></article>`;
  }).join("");
  revealArt();
  $("tr-sub").textContent = L(`Planets as they stand on ${fmtDate(now)}, placed in your houses from your ${SIGN[R.lag]} Lagna. * means retrograde.`, `${fmtDate(now)} को ग्रहों की स्थिति, आपके ${SIGN[R.lag]} लग्न से भावों में। * का मतलब वक्री।`);
  const mx = Math.max(...A.sav), hs = [...Array(12).keys()].map(i => ({h: i + 1, s: (R.lag + i) % 12, v: A.sav[(R.lag + i) % 12]}));
  const SH = hiOn() ? ["", "आप", "धन", "मेहनत", "घर", "प्रेम", "काम", "साथी", "बदलाव", "भाग्य", "करियर", "आमदनी", "खर्च"] : ["", "You", "Money", "Effort", "Home", "Love", "Work", "Partner", "Change", "Luck", "Career", "Gains", "Costs"];
  $("sav").innerHTML = `<div class="savg" role="img" aria-label="${L("Support for each area of life", "जीवन के हर क्षेत्र को मिला सहारा")}">${hs.map(x => `<div class="${x.v >= 30 ? "hiv" : x.v <= 24 ? "lov" : ""}"><span>${x.v}</span><i style="height:${(x.v / mx * 72).toFixed(0)}%"></i><small><b>${x.h}</b><em>${SH[x.h]}</em></small></div>`).join("")}</div><p class="small" style="margin:0">${L("Green: strong support. Red: needs effort. 28 is average.", "हरा: मज़बूत सहारा। लाल: मेहनत चाहिए। 28 औसत है।")}</p>`;
  const srt = hs.slice().sort((p, q) => q.v - p.v), s12 = hs[11].v, s11 = hs[10].v, top = srt.slice(0, 3), low = srt.slice(-2).reverse();
  $("sav-notes").innerHTML = `<div class="avn"><div class="up"><b>${L("Where life flows easily", "जहां काम आसानी से बनते हैं")}</b><p class="chips2">${top.map(x => `<span>${esc(D.AREA_T[x.h])}</span>`).join("")}</p><p>${L("Put your energy here first; effort pays back quickly.", "अपनी ऊर्जा पहले यहां लगाएं; मेहनत जल्दी रंग लाती है।")} ${esc(D.HDO[top[0].h])}</p></div>
<div class="dn"><b>${L("Where it takes more effort", "जहां ज़्यादा मेहनत लगती है")}</b><p class="chips2">${low.map(x => `<span>${esc(D.AREA_T[x.h])}</span>`).join("")}</p><p>${L("Results come slower here, so plan ahead and don't take big risks.", "यहां नतीजे धीरे आते हैं, इसलिए पहले से योजना बनाएं और बड़े जोखिम न लें।")} ${L("Watch out for", "ध्यान रखें:")} ${esc(D.HW[low[0].h])}${L(".", "।")}</p></div>
<div class="mo"><b>${L("Money and energy", "पैसा और ऊर्जा")}</b><p>${s11 > s12 ? L("You tend to earn more than you spend, so saving comes fairly naturally.", "आप आमतौर पर खर्च से ज़्यादा कमाते हैं, इसलिए बचत आसानी से हो जाती है।") : L("Spending runs close to income, so set money aside first, before you spend.", "खर्च आमदनी के करीब रहता है, इसलिए खर्च करने से पहले ही कुछ पैसे अलग रख दें।")} ${hs[0].v >= 25 ? L("Your energy and health have good backing.", "आपकी ऊर्जा और सेहत को अच्छा सहारा है।") : L("Your energy needs looking after: regular sleep and exercise help a lot.", "आपकी ऊर्जा का ध्यान रखना ज़रूरी है: नियमित नींद और कसरत बहुत मदद करती है।")}</p></div></div>`;
  $("bav").innerHTML = `<thead><tr><th>${L("Planet", "ग्रह")}</th>${hs.map(x => `<th>${x.h}</th>`).join("")}<th>${L("Total", "कुल")}</th></tr></thead><tbody>` + SEVEN.map(k => `<tr><td>${pname(k)}</td>${hs.map(x => { const v = A.bav[k][x.s]; return `<td${v >= 5 ? ' style="font-weight:600"' : ""}>${v}</td>`; }).join("")}<td>${A.bav[k].reduce((p, q) => p + q, 0)}</td></tr>`).join("") + `<tr><td><b>${L("Total", "कुल")}</b></td>${hs.map(x => `<td><b>${x.v}</b></td>`).join("")}<td><b>337</b></td></tr></tbody>`;
}

function shareLink(inp) {
  const q = new URLSearchParams({n: inp.name || "", d: inp.date, t: inp.time, c: CITIES[inp.city][0]});
  return location.origin + location.pathname + "#" + q.toString();
}

let mInp = null;
function renderMilan() {
  if (!res || !mInp) { $("milan").innerHTML = `<div class="score"><div class="dial">?<small>/36</small></div><p>${L("Add the other person's birth details to see the score, koota by koota.", "दूसरे व्यक्ति का जन्म विवरण भरें, फिर हर कूट का स्कोर देखें।")}</p></div>`; return; }
  let other;
  try { other = compute(mInp, 0); } catch (e) { $("milan").textContent = L("Could not calculate the second chart.", "दूसरी कुंडली नहीं बन सकी।"); return; }
  const meBoy = $("m-role").value === "boy", boy = meBoy ? res : other, girl = meBoy ? other : res;
  const M = milan(boy.pos.Moon.lon, girl.pos.Moon.lon), t = M.total;
  const verdict = t < 18 ? L("Below 18: traditionally not recommended.", "18 से कम: परंपरा के अनुसार सलाह नहीं दी जाती।") : t < 25 ? L("18–24: an average match, acceptable to many families.", "18–24: औसत मिलान, जिसे कई परिवार स्वीकार करते हैं।") : t < 33 ? L("25–32: a good match.", "25–32: अच्छा मिलान।") : L("33 or more: an excellent match.", "33 या ज़्यादा: बहुत अच्छा मिलान।");
  const man = R => { const h1 = R.r.Mars.house, h2 = hFrom(R.r.Mars.s, R.moonS), MH = [1, 4, 7, 8, 12]; return MH.includes(h1) ? L("manglik (from Lagna)", "मांगलिक (लग्न से)") : MH.includes(h2) ? L("manglik from the Moon only", "सिर्फ़ चंद्र से मांगलिक") : L("not manglik", "मांगलिक नहीं"); };
  const nadiZero = M.k[7][3] === 0, bhZero = M.k[6][3] === 0;
  $("milan").innerHTML = `<div class="score"><div class="dial">${t}<small>/36</small></div><div><b>${esc(boy.inp.name || L("Groom", "वर"))} & ${esc(girl.inp.name || L("Bride", "वधू"))}</b><p style="margin:4px 0">${verdict}${nadiZero ? L(" Nadi dosha is present, which many pundits treat as serious unless cancelled.", " नाड़ी दोष है, जिसे कई पंडित भंग न होने पर गंभीर मानते हैं।") : ""}${bhZero ? L(" Bhakoot dosha is present.", " भकूट दोष है।") : ""}</p>
<p class="small" style="margin:0">${L(`Mangal: groom ${man(boy)}, bride ${man(girl)}. Pundits usually accept a match when both or neither are manglik.`, `मंगल: वर ${man(boy)}, वधू ${man(girl)}। जब दोनों मांगलिक हों या दोनों न हों, तो पंडित आमतौर पर मिलान स्वीकार करते हैं।`)}</p></div></div>
<div class="scroll"><table><thead><tr><th>${L("Koota", "कूट")}</th><th>${L("Groom / Bride", "वर / वधू")}</th><th>${L("Score", "अंक")}</th><th>${L("What it checks", "क्या देखता है")}</th></tr></thead><tbody>` +
    M.k.map(x => `<tr><td>${hiOn() ? x[1] : `${x[0]}<span class="hi">${x[1]}</span>`}</td><td>${esc(x[4])}</td><td class="n">${x[3]} / ${x[2]}<div class="bar"><i style="width:${x[3] / x[2] * 100}%"></i></div></td><td>${x[5]}</td></tr>`).join("") + `</tbody></table></div>`;
}
function openMilan() {
  if (chartSel !== "D9") openChart("D9", false);
  const d = $("milan-dlg"); if (!d.open) { d.showModal(); const ln = Story.lenis(); if (ln) ln.stop(); }
}
$("milan-dlg").addEventListener("close", () => { const ln = Story.lenis(); if (ln) ln.start(); });
$("milan-x").addEventListener("click", () => $("milan-dlg").close());
$("milan-dlg").addEventListener("click", e => { if (e.target === $("milan-dlg")) $("milan-dlg").close(); });
document.addEventListener("click", e => { const b = e.target.closest && e.target.closest("[data-milan]"); if (b) { e.preventDefault(); if (b.tagName === "A") Story.goTo($("charts")); setTimeout(openMilan, b.tagName === "A" ? 700 : 0); } });

/* One shared pop-up for yogas and report chapters. */
function openPop(html) {
  $("pop-body").innerHTML = html;
  const d = $("pop"); if (!d.open) { d.showModal(); const ln = Story.lenis(); if (ln) ln.stop(); }
  d.scrollTop = 0; revealArt();
}
$("pop").addEventListener("close", () => { const ln = Story.lenis(); if (ln) ln.start(); });
$("pop-x").addEventListener("click", () => $("pop").close());
$("pop").addEventListener("click", e => { if (e.target === $("pop")) $("pop").close(); });
function yogaPop(y) {
  const R = res, Y = D.YOGAS[y.id], now = new Date(), age = d => Math.max(0, Math.floor((d - R.birth) / YR));
  const YPL = {gaja: ["Moon", "Jupiter"], budh: ["Sun", "Mercury"], ruchaka: ["Mars"], bhadra: ["Mercury"], hamsa: ["Jupiter"], malavya: ["Venus"], shasha: ["Saturn"], chandramangal: ["Moon", "Mars"], kemadruma: ["Moon"], saraswati: ["Jupiter", "Venus", "Mercury"], chandal: ["Jupiter"], shakata: ["Moon", "Jupiter"]}[y.id] || [];
  const ks = SEVEN.concat(["Rahu", "Ketu"]).filter(k => YPL.includes(k) || y.detail.includes(PN[k][0]) || y.detail.includes(PN[k][1]) || (k === "Sun" && /\bSun\b|सूर्य/.test(y.detail)) || (k === "Moon" && /\bMoon\b|चंद्र/.test(y.detail)));
  const pl = ks.map(k => `<li><b>${nm(k)}</b>: ${SIGN[R.r[k].s]}, ${L(`${ORD(R.r[k].house)} house`, `${OH(R.r[k].house)} भाव`)}${dignity(k, R.r[k].s) ? ", " + dPhrase(dignity(k, R.r[k].s)) : ""}</li>`).join("");
  const win = [];
  R.das.forEach(md => { if (md.end <= now) return; if (ks.includes(md.lord)) win.push({s: md.start, t: L(`${D.PL[md.lord].name}'s main period: ${fmtMon(md.start > now ? md.start : now)} – ${fmtMon(md.end)}, age ${age(md.start > now ? md.start : now)}–${age(md.end)}`, `${D.PL[md.lord].name} की महादशा: ${fmtMon(md.start > now ? md.start : now)} – ${fmtMon(md.end)}, उम्र ${age(md.start > now ? md.start : now)}–${age(md.end)}`)});
    md.ads.forEach(ad => { if (ad.end > now && ks.includes(ad.lord) && !ks.includes(md.lord)) win.push({s: ad.start, t: L(`${nm(md.lord)}–${nm(ad.lord)} sub-period: ${fmtMon(ad.start > now ? ad.start : now)} – ${fmtMon(ad.end)}, age ${age(ad.start > now ? ad.start : now)}`, `${nm(md.lord)}–${nm(ad.lord)} अंतर्दशा: ${fmtMon(ad.start > now ? ad.start : now)} – ${fmtMon(ad.end)}, उम्र ${age(ad.start > now ? ad.start : now)}`)}); }); });
  win.sort((a, b) => a.s - b.s);
  const warn = ["kemadruma", "grahan", "chandal", "shakata"].includes(y.id);
  return `<p class="pop-kick">${L("Yoga in your chart", "आपकी कुंडली का योग")}</p><h2>${esc(Y[0])} ${hiOn() ? "" : `<span class="h">${Y[1]}</span>`}</h2>
<span class="tone ${warn ? "test" : "rise"}">${warn ? L("A challenging yoga", "चुनौती भरा योग") : L("A helpful yoga", "शुभ योग")}</span>
<h3>${L("What it is and how it works", "यह क्या है और कैसे काम करता है")}</h3><p>${esc(YDET[hiOn() ? "hi" : "en"][y.id])}</p>
<h3>${L("How it forms in your chart", "आपकी कुंडली में यह कैसे बनता है")}</h3><p>${esc(y.detail)}</p>${pl ? `<ul>${pl}</ul>` : ""}
${win.length ? `<h3>${L("When you will feel it most", "इसका असर सबसे ज़्यादा कब होगा")}</h3><p>${L("A yoga gives its results in the periods of the planets that form it. Your coming windows:", "योग अपने फल उन्हीं ग्रहों की दशाओं में देता है जो इसे बनाते हैं। आपके आने वाले समय:")}</p><ul>${win.slice(0, 5).map(w => `<li>${esc(w.t)}</li>`).join("")}</ul>` : ""}`;
}
document.addEventListener("click", e => {
  const yb = e.target.closest && e.target.closest("[data-yoga]");
  if (yb && res && res.yg) { openPop(yogaPop(res.yg[+yb.dataset.yoga])); return; }
  const rc = e.target.closest && e.target.closest("[data-rch]");
  if (rc && res && res.report) { const x = res.report[+rc.dataset.rch]; openPop(`<div class="pop-art">${ART.draw(x.art, x.tint, "reveal")}</div><p class="pop-kick">${L("Your full report", "आपका पूरा फलादेश")}</p><h2>${esc(x.title)}</h2><p class="rlead">${esc(x.lead)}</p>${res.reportBody(x)}`); }
});

function run(inp, off) {
  try { res = compute(inp, off); render(); }
  catch (e) { $("r-sub").textContent = L("Could not calculate this chart: ", "यह कुंडली नहीं बन सकी: ") + e.message; console.error(e); }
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
  const a = loadSaved(), un = L("Unnamed", "बिना नाम"), dd = d => { const [y, m, x] = (d || "").split("-").map(Number); return y ? `${x} ${MON[m - 1]} ${y}` : d; };
  $("saved").innerHTML = a.length ? a.map((x, i) => `<span class="chip"><button type="button" data-open="${i}">${esc(x.name || un)} · ${esc(dd(x.date))}</button><button type="button" class="x" data-del="${i}" aria-label="${L("Remove", "हटाएं")} ${esc(x.name)}">✕</button></span>`).join("") : `<span class="small">${L("No saved charts yet. Make one and press Save chart.", "अभी कोई कुंडली सहेजी नहीं गई। कुंडली बनाकर ‘कुंडली सहेजें’ दबाएं।")}</span>`;
  $("m-saved").innerHTML = `<option value="">${L("Choose…", "चुनें…")}</option>` + a.map((x, i) => `<option value="${i}">${esc(x.name || un)} · ${esc(x.date)}</option>`).join("");
}
$("saved").addEventListener("click", e => {
  const o = e.target.closest("[data-open]"), d = e.target.closest("[data-del]"), a = loadSaved();
  if (o) { const x = a[+o.dataset.open]; fillForm(x); start(x); try { localStorage.setItem("kundali.last", JSON.stringify(x)); } catch (e) {} Story.goTo($("summary")); }
  if (d) { a.splice(+d.dataset.del, 1); storeSaved(a); drawSaved(); }
});
const flash = (id, en, hi, backEn, backHi, ms) => { $(id).textContent = L(en, hi); setTimeout(() => { $(id).textContent = L(backEn, backHi); }, ms); };
$("b-save").addEventListener("click", () => {
  if (!res) return;
  const a = loadSaved().filter(x => !(x.name === base.name && x.date === base.date && x.time === base.time));
  a.unshift(base); storeSaved(a.slice(0, 40)); drawSaved();
  flash("b-save", "Saved ✓", "सहेजी गई ✓", "Save chart", "कुंडली सहेजें", 1600);
});
$("b-link").addEventListener("click", async () => {
  if (!res) return;
  try { await navigator.clipboard.writeText(shareLink(base)); flash("b-link", "Link copied ✓", "लिंक कॉपी हुआ ✓", "Copy link", "लिंक कॉपी करें", 1800); }
  catch (e) { flash("b-link", "Copy failed", "कॉपी नहीं हुआ", "Copy link", "लिंक कॉपी करें", 1800); }
});
$("b-pdf").addEventListener("click", () => window.print());
$("f").addEventListener("submit", e => { e.preventDefault(); const x = readForm(); if (!x.date || !x.time) return; start(x); try { localStorage.setItem("kundali.last", JSON.stringify(x)); } catch (err) {} history.replaceState(null, "", location.pathname); Story.goTo($("summary")); });
$("mf").addEventListener("submit", e => { e.preventDefault(); mInp = {name: $("m-name").value.trim(), date: $("m-date").value, time: $("m-time").value, city: +$("m-city").value}; renderMilan(); });
$("m-saved").addEventListener("change", () => { const x = loadSaved()[+$("m-saved").value]; if (!x) return; $("m-name").value = x.name || ""; $("m-date").value = x.date; $("m-time").value = x.time; $("m-city").value = x.city; mInp = x; renderMilan(); });
$("m-role").addEventListener("change", renderMilan);

/* Language: swap display tables, static text and every generated reading. */
function applyStatic() {
  document.querySelectorAll("[data-hi]").forEach(el => { if (el.dataset.en == null) el.dataset.en = el.innerHTML; el.innerHTML = hiOn() ? el.dataset.hi : el.dataset.en; });
}
function setLang(l) {
  LANG = l === "hi" ? "hi" : "en"; try { localStorage.setItem("kundali.lang", LANG); } catch (e) {}
  const hi = hiOn();
  SIGN.splice(0, 12, ...(hi ? SIGN_HI : SIGN_RO)); NAK.splice(0, 27, ...(hi ? NAK_HI : NAK_RO)); MON.splice(0, 12, ...(hi ? MON_HI : MON_EN));
  document.documentElement.lang = LANG;
  document.title = hi ? "जन्म कुंडली: हिंदी और अंग्रेज़ी में मुफ़्त वैदिक कुंडली" : "Janam Kundali: free Vedic birth chart in English and Hindi";
  $("lang-en").setAttribute("aria-pressed", !hi); $("lang-hi").setAttribute("aria-pressed", hi);
  applyStatic(); fillCities(); drawSaved();
  if (res) render();
}
$("lang-en").addEventListener("click", () => setLang("en"));
$("lang-hi").addEventListener("click", () => setLang("hi"));

async function png() {
  if (!res) return;
  const R = res;
  try { await Promise.all(["400 40px 'Tiro Devanagari Hindi'", "600 24px Hind", "400 20px Hind"].map(f => document.fonts.load(f, "अआ Aa"))); } catch (e) {}
  const Wd = 1200, Ht = 1500, cv = document.createElement("canvas"); cv.width = Wd; cv.height = Ht;
  const g = cv.getContext("2d"), red = "#c62f1d", ink = "#2b1714", soft = "#72554d", disp = "'Tiro Devanagari Hindi', serif";
  g.fillStyle = "#fff8f3"; g.fillRect(0, 0, Wd, Ht);
  g.fillStyle = "#fde7df"; g.fillRect(0, 0, Wd, 200);
  g.fillStyle = ink; g.font = `400 56px ${disp}`; g.fillText(L("Janam Kundali · जन्म कुंडली", "जन्म कुंडली"), 60, 92);
  g.font = "500 30px Hind, sans-serif"; g.fillStyle = soft;
  g.fillText(`${R.inp.name || L("Kundali", "कुंडली")} · ${fmtDate(R.birth)}, ${fmtTime(R.birth)} · ${cityName(R.c)}`, 60, 150);
  const drawChart = (x0, y0, S, texts, title) => {
    g.fillStyle = "#ffffff"; g.fillRect(x0, y0, S, S);
    g.fillStyle = "#fde7df"; g.beginPath(); g.moveTo(x0 + S / 2, y0); g.lineTo(x0 + S * .75, y0 + S * .25); g.lineTo(x0 + S / 2, y0 + S / 2); g.lineTo(x0 + S * .25, y0 + S * .25); g.closePath(); g.fill();
    g.strokeStyle = red; g.lineWidth = 3; g.strokeRect(x0, y0, S, S); g.lineWidth = 2;
    LINES.forEach(l => { g.beginPath(); g.moveTo(x0 + l[0] * S, y0 + l[1] * S); g.lineTo(x0 + l[2] * S, y0 + l[3] * S); g.stroke(); });
    g.textAlign = "center"; g.textBaseline = "middle";
    texts.forEach(t => { g.fillStyle = t.num ? soft : ink; g.font = t.num ? "400 19px Hind, sans-serif" : "600 26px Hind, sans-serif"; g.fillText(t.t, x0 + t.x * S, y0 + t.y * S); });
    g.textAlign = "left"; g.textBaseline = "alphabetic"; g.fillStyle = ink; g.font = `400 32px ${disp}`; g.fillText(title, x0, y0 - 18);
  };
  const cc = D.CHARTS.find(c => c.id === (chartSel === "D1" ? "D9" : chartSel)) || D.CHARTS[1];
  drawChart(60, 280, 520, chartTexts(R, "D1"), L("Lagna (D1) · लग्न", "लग्न कुंडली"));
  drawChart(620, 280, 520, chartTexts(R, cc.id), hiOn() ? cc.hi : `${cc.en.replace(/ \(.*\)/, "")} · ${cc.hi}`);
  let y = 870; g.fillStyle = ink; g.font = `400 32px ${disp}`; g.fillText(L("Planets · ग्रह", "ग्रह"), 60, y);
  y += 20; const cols = [60, 300, 520, 680, 780];
  g.font = "600 20px Hind, sans-serif"; g.fillStyle = soft; [L("Planet", "ग्रह"), L("Sign", "राशि"), L("Degree", "अंश"), L("House", "भाव"), L("Nakshatra", "नक्षत्र")].forEach((h, i) => g.fillText(h, cols[i], y + 24));
  y += 34;
  R.rows.forEach(x => {
    y += 36; g.fillStyle = ink; g.font = "400 21px Hind, sans-serif";
    g.fillText(hiOn() ? `${PN[x.k][1]}${x.retro ? " (व)" : ""}` : `${PN[x.k][0]} ${PN[x.k][1]}${x.retro ? " (R)" : ""}`, cols[0], y);
    g.fillText(hiOn() ? SIGN_HI[x.s] : `${SIGN_RO[x.s]} ${SIGN_HI[x.s]}`, cols[1], y); g.fillText(deg(x.l), cols[2], y); g.fillText(String(x.house), cols[3], y);
    g.fillText(`${NAK[x.nk]} ${x.pada}`, cols[4], y);
    g.strokeStyle = "#ecdcd3"; g.lineWidth = 1; g.beginPath(); g.moveTo(60, y + 12); g.lineTo(1140, y + 12); g.stroke();
  });
  y += 64; g.fillStyle = ink; g.font = `400 30px ${disp}`;
  g.fillText(L(`Rashi ${SIGN[R.moonS]} · Nakshatra ${NAK[R.r.Moon.nk]} · Dasha ${nm(R.md.lord)}–${nm(R.ad.lord)} to ${fmtMon(R.ad.end)}`, `राशि ${SIGN[R.moonS]} · नक्षत्र ${NAK[R.r.Moon.nk]} · दशा ${nm(R.md.lord)}–${nm(R.ad.lord)}, ${fmtMon(R.ad.end)} तक`), 60, y);
  const ak = D.AKSHAR[R.r.Moon.nk], pi = (R.r.Moon.pada - 1) * 2, tt = R.pc.tithi % 15 === 14 ? (R.pc.paksha ? 15 : 14) : R.pc.tithi % 15;
  y += 46; g.font = "400 24px Hind, sans-serif"; g.fillStyle = ink;
  g.fillText(L(`Name letter · नामाक्षर: ${ak[pi]} · ${ak[pi + 1]}    Tithi: ${KD.TITHI[tt][0]} (${R.pc.paksha ? "Krishna" : "Shukla"})    Vaar: ${KD.VAAR[R.pc.vaar][0]}`, `नामाक्षर: ${ak[pi + 1]}    तिथि: ${KD.TITHI[tt][1]} (${R.pc.paksha ? "कृष्ण" : "शुक्ल"})    वार: ${KD.VAAR[R.pc.vaar][1]}`), 60, y);
  g.fillStyle = soft; g.font = "400 18px Hind, sans-serif"; g.fillText(L("Lahiri ayanamsa · whole-sign houses · mean Rahu · ", "लाहिड़ी अयनांश · ") + location.host + location.pathname, 60, Ht - 30);
  cv.toBlob(b => {
    const a = document.createElement("a"); a.href = URL.createObjectURL(b);
    a.download = `kundali-${(R.inp.name || "chart").replace(/[^\wऀ-ॿ-]+/g, "-")}.png`;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }, "image/png");
}
$("b-png").addEventListener("click", png);
const navLinks = [...document.querySelectorAll(".links a:not([data-milan])")];
const spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) navLinks.forEach(a => { const on = a.getAttribute("href") === "#" + e.target.id; a.setAttribute("aria-current", on); if (on) { const p = a.parentElement; if (p.scrollWidth > p.clientWidth + 2) p.scrollLeft = a.offsetLeft - p.offsetLeft - (p.clientWidth - a.offsetWidth) / 2; } }); }), {rootMargin: "-45% 0px -50% 0px"});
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
fillForm(first); drawSaved(); setLang(LANG); start(first);
window.addEventListener("hashchange", () => { const h = fromHash(); if (h) { fillForm(h); start(h); } });
}
