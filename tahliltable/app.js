/* TahlilTable — démo pédagogique. Tout est calculé dans le navigateur ; valeurs indicatives. */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const sleep = ms => new Promise(r => setTimeout(r, ms));
const fr = (n, d = 1) => Number(n).toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d });
const dt = n => fr(n, 2) + " DT";

/* ---------- "RAG" : fiches de connaissances (démonstration) ---------- */
const MARKERS = {
  gly: { name: "Glycémie à jeun", unit: "g/L", step: .01, ref: () => [0.70, 1.00], scale: [0.4, 1.6], src: "Fiche RAG « Valeurs de référence biologiques » (démo)",
    fr: "Elle mesure le sucre dans le sang à jeun.", tn: "T9is es-sokkor fel dam 9bal ma takel.",
    alert: v => v >= 1.26 || v < 0.60 },
  chol: { name: "Cholestérol total", unit: "g/L", step: .01, ref: () => [1.50, 2.00], scale: [1.0, 3.2], src: "Fiche RAG « Bilan lipidique » (démo)",
    fr: "Il se surveille surtout par l'alimentation et l'activité physique.", tn: "Yetsallah b mekla s7i7a w chwaya 7araka.",
    alert: v => v >= 3.0 },
  fer: { name: "Ferritine", unit: "ng/mL", step: 1, ref: s => s === "F" ? [15, 150] : [30, 400], scale: s => s === "F" ? [0, 220] : [0, 500], src: "Fiche RAG « Fer et ferritine » (démo)",
    fr: "Elle reflète les réserves de fer de l'organisme.", tn: "T9is el ma5zoun mta3 el 7did fi badnek.",
    alert: v => v >= 1000 },
  vitd: { name: "Vitamine D (25-OH)", unit: "ng/mL", step: 1, ref: () => [30, 100], scale: [0, 120], src: "Fiche RAG « Vitamine D » (démo)",
    fr: "Elle aide l'organisme à utiliser le calcium ; le soleil et certains poissons en apportent.", tn: "T3awen el 3dham ; echems w el 7out fihom menha.",
    alert: v => v < 10 },
  hb: { name: "Hémoglobine", unit: "g/dL", step: .1, ref: s => s === "F" ? [12, 16] : [13, 17], scale: [7, 20], src: "Fiche RAG « Numération sanguine » (démo)",
    fr: "Elle transporte l'oxygène dans le sang.", tn: "Hiya elli tahez el oxygène fel dam.",
    alert: v => v < 10 || v > 18.5 }
};
const DEMO = { gly: 0.92, chol: 1.85, fer: 9, vitd: 34, hb: 12.4 };

/* Plats tunisiens : apports par portion, approximatifs (base de démo). */
const DISHES = [
  { id: "lablabi", n: "Lablabi", d: "pois chiches, cumin, citron", fe: 4.5, fib: 10, kcal: 480, tags: ["fe", "leg"], ing: { pchiche: 100, pain: .25, citron: .5, oeuf: 1 } },
  { id: "lentilles", n: "Salade de lentilles", d: "persil, tomate, citron", fe: 6, fib: 12, kcal: 380, tags: ["fe", "leg"], ing: { lentille: 100, persil: .25, citron: .5, tomate: 150 } },
  { id: "sabanekh", n: "Marqa sabanekh", d: "épinards et pois chiches", fe: 6, fib: 11, kcal: 420, tags: ["fe", "leg"], ing: { epinard: .5, pchiche: 60, persil: .25, oignon: 100 } },
  { id: "loubia", n: "Loubia", d: "haricots blancs en sauce", fe: 4.5, fib: 13, kcal: 420, tags: ["fe", "leg"], ing: { haricot: 100, tomate: 100, persil: .25, oignon: 80 } },
  { id: "frik", n: "Chorba frik", d: "blé vert, tomate, pois chiches", fe: 3, fib: 8, kcal: 350, tags: ["fib"], ing: { frik: 60, tomate: 100, pchiche: 30, citron: .5 } },
  { id: "tchich", n: "Tchich aux légumes", d: "soupe d'orge", fe: 2.5, fib: 9, kcal: 300, tags: ["fib"], ing: { orge: 60, tomate: 100, legumes: 150 } },
  { id: "sardines", n: "Sardines grillées", d: "+ salade méchouia", fe: 3, fib: 4, kcal: 450, tags: ["fish", "vd"], ing: { sardine: 200, poivron: 200, tomate: 150, citron: .5 } },
  { id: "couscous", n: "Couscous au poisson", d: "semoule complète, légumes", fe: 2.5, fib: 7, kcal: 520, tags: ["fish", "vd"], ing: { poisson: 150, couscous: 80, legumes: 250 } },
  { id: "thon", n: "Salade tunisienne au thon", d: "tomate, concombre, œuf", fe: 2, fib: 4, kcal: 380, tags: ["fish", "vd"], ing: { thon: 1, tomate: 150, concombre: 1, oeuf: 1, citron: .5 } },
  { id: "ojja", n: "Ojja aux légumes", d: "œufs, poivrons, tomate", fe: 2.5, fib: 5, kcal: 380, tags: ["vd"], ing: { oeuf: 2, poivron: 150, tomate: 150 } },
  { id: "maakouda", n: "Maakouda au four", d: "œufs, persil, pomme de terre", fe: 3, fib: 3, kcal: 360, tags: ["vd"], ing: { oeuf: 2, pdt: 150, persil: .25 } },
  { id: "poulet", n: "Poulet rôti aux légumes", d: "pois chiches, carottes", fe: 2.5, fib: 7, kcal: 480, tags: ["meat"], ing: { poulet: 150, legumes: 250, pchiche: 40 } },
  { id: "kebda", n: "Kebda mchermla", d: "foie aux épices, citron", fe: 6, fib: 2, kcal: 350, tags: ["fe", "liver", "meat"], ing: { foie: 120, citron: .5, persil: .25 } }
];
/* Prix estimatifs (DT) par unité de vente, à vérifier. */
const SHOP = {
  pchiche: { n: "Pois chiches secs", per: "kg", p: 4.5, unit: "g", pack: 500 }, lentille: { n: "Lentilles", per: "kg", p: 5, unit: "g", pack: 500 },
  haricot: { n: "Haricots blancs", per: "kg", p: 5.5, unit: "g", pack: 500 }, frik: { n: "Frik (blé vert)", per: "kg", p: 6, unit: "g", pack: 500 },
  orge: { n: "Orge concassée (tchich)", per: "kg", p: 3, unit: "g", pack: 500 }, couscous: { n: "Couscous complet", per: "kg", p: 3.5, unit: "g", pack: 500 },
  tomate: { n: "Tomates", per: "kg", p: 2, unit: "g", pack: 500 }, poivron: { n: "Poivrons", per: "kg", p: 3, unit: "g", pack: 500 },
  oignon: { n: "Oignons", per: "kg", p: 1.8, unit: "g", pack: 500 }, pdt: { n: "Pommes de terre", per: "kg", p: 1.6, unit: "g", pack: 500 },
  legumes: { n: "Carottes, courgettes", per: "kg", p: 2, unit: "g", pack: 500 }, sardine: { n: "Sardines", per: "kg", p: 7, unit: "g", pack: 250 },
  poisson: { n: "Poisson du jour", per: "kg", p: 18, unit: "g", pack: 250 }, poulet: { n: "Poulet", per: "kg", p: 10, unit: "g", pack: 250 },
  foie: { n: "Foie de veau", per: "kg", p: 45, unit: "g", pack: 125 }, epinard: { n: "Épinards", per: "botte", p: 1.5, unit: "botte", pack: 1 },
  persil: { n: "Persil", per: "botte", p: .6, unit: "botte", pack: 1 }, citron: { n: "Citrons", per: "pièce", p: .3, unit: "pièce", pack: 1 },
  oeuf: { n: "Œufs", per: "pièce", p: .45, unit: "pièce", pack: 1 }, thon: { n: "Thon (boîte)", per: "boîte", p: 3.8, unit: "boîte", pack: 1 },
  concombre: { n: "Concombres", per: "pièce", p: .5, unit: "pièce", pack: 1 }, pain: { n: "Pain complet", per: "pièce", p: .6, unit: "pièce", pack: 1 }
};
const DAYS = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];

/* ---------- état ---------- */
let S, RUN = 0;
function reset() { S = { lang: "fr", habits: new Set(), res: {}, needs: [], menu: null, seed: 1, eco: false, got: new Set() }; }
const T = (frTxt, tnTxt) => S.lang === "tn" ? tnTxt : frTxt;

/* ---------- interface ---------- */
function go(n) {
  $$(".pane").forEach(p => p.hidden = +p.dataset.p !== n);
  $$("#steps li").forEach(li => { const s = +li.dataset.s; li.classList.toggle("on", s === n); li.classList.toggle("done", s < n); });
}
function log(kind, html) {
  const ol = $("#trace"); ol.querySelector(".idle")?.remove();
  const li = document.createElement("li"); li.className = kind; li.innerHTML = html; ol.append(li); ol.parentElement.scrollTop = 1e6;
}
function renderLabs() {
  const sex = $("#sex").value;
  $("#labs").innerHTML = Object.entries(MARKERS).map(([k, m]) => { const [a, b] = m.ref(sex);
    return `<div class="lab"><div><b>${m.name}</b><small>${m.fr}</small></div><span class="unit"><input type="number" step="${m.step}" min="0" id="v-${k}" aria-label="${m.name} en ${m.unit}" value="${S.res[k] ?? ""}"><em>${m.unit}</em></span><span class="ref">Référence indicative : ${fr(a, m.step < 1 ? (m.step < .1 ? 2 : 1) : 0)} – ${fr(b, m.step < 1 ? (m.step < .1 ? 2 : 1) : 0)} ${m.unit}<br>la référence de ton laboratoire reste prioritaire</span></div>`; }).join("");
  $$("#labs input").forEach(i => i.oninput = () => { $("#confirm").checked = false; $("#analyse").disabled = true; });
}
function readLabs() { S.res = {}; Object.keys(MARKERS).forEach(k => { const v = $("#v-" + k).value; if (v !== "") S.res[k] = +v; }); }

/* ---------- analyse ---------- */
function status(k, v) { const [a, b] = MARKERS[k].ref($("#sex").value); if (v < a) return "low"; if (v > b) return "high"; return (v - a) / (b - a) > .9 || (v - a) / (b - a) < .1 ? "near" : "ok"; }
const LABEL = { low: ["sous la référence", "ta7t el norme"], high: ["au-dessus de la référence", "fou9 el norme"], ok: ["dans la référence", "fel norme"], near: ["dans la référence, près de la limite", "fel norme, 9rib mel 7add"] };
async function analyse() {
  readLabs(); const sex = $("#sex").value;
  if (!Object.keys(S.res).length) return;
  go(2); $("#explain").innerHTML = ""; $("#urgent").hidden = true;
  log("tool", `<b>[outil]</b> lecture de ${Object.keys(S.res).length} valeurs confirmées par l'utilisatrice`);
  await sleep(350);
  const urgent = [];
  S.needs = [];
  for (const [k, v] of Object.entries(S.res)) {
    const m = MARKERS[k], [a, b] = m.ref(sex), st = status(k, v);
    log("rag", `<b>[RAG]</b> « ${m.name.toLowerCase()} référence ${sex === "F" ? "femme" : "homme"} » → ${m.src}`);
    await sleep(260);
    log("", `<b>[agent]</b> ${m.name} ${fr(v, m.step < 1 ? (m.step < .1 ? 2 : 1) : 0)} ${m.unit} : ${LABEL[st][0]}`);
    if (m.alert(v)) urgent.push(m.name);
    if (k === "fer" && st === "low") S.needs.push("fer");
    if (k === "hb" && st === "low" && !S.needs.includes("fer")) S.needs.push("fer");
    if (k === "vitd" && st === "low") S.needs.push("vitd");
    if (k === "chol" && st === "high") S.needs.push("chol");
    if (k === "gly" && st === "high") S.needs.push("gly");
    if (k === "fer" && st === "high") S.needs.push("ferHigh");
    const sc = typeof m.scale === "function" ? m.scale(sex) : m.scale, pos = x => Math.max(0, Math.min(100, (x - sc[0]) / (sc[1] - sc[0]) * 100));
    const card = document.createElement("article"); card.className = "res";
    const dec = m.step < 1 ? (m.step < .1 ? 2 : 1) : 0;
    card.innerHTML = `<div><h4>${m.name}</h4><span class="val">${fr(v, dec)} ${m.unit}</span><br><span class="badge ${st}">${T(LABEL[st][0], LABEL[st][1])}</span></div>
      <div><div class="gauge" style="--a:${pos(a)}%;--b:${pos(b)}%"><i></i></div><div class="gauge-l"><span>${fr(sc[0], dec)}</span><span>réf. ${fr(a, dec)} – ${fr(b, dec)}</span><span>${fr(sc[1], dec)}</span></div></div>
      <p>${explainTxt(k, v, st, a, b, dec)}</p><span class="src">Source : ${m.src}</span>`;
    $("#explain").append(card);
    requestAnimationFrame(() => requestAnimationFrame(() => card.querySelector(".gauge i").style.left = `calc(${pos(v)}% - 2px)`));
    await sleep(220);
  }
  if (urgent.length) {
    $("#urgent").hidden = false;
    $("#urgent").innerHTML = T(`⚠ ${urgent.join(", ")} : valeur nettement éloignée de la référence. Contacte un médecin rapidement. Le menu proposé restera général et ne remplace pas un avis médical.`,
      `⚠ ${urgent.join(", ")} : el valeur b3ida barcha 3al norme. Kallem tbib fissa3. El menu yo93od 3am w ma yo3wedhch ra2y et-tbib.`);
    log("", `<b>[agent]</b> valeur hors seuil d'alerte : orientation vers un médecin`);
  }
  $("#doctorTxt").textContent = T("Ceci n'est pas un diagnostic. Parle de ces résultats à ton médecin.", "Hedha mouch diagnostic. A7ki m3a tbibek 3la el résultats hedhom.");
  log("", `<b>[agent]</b> besoins retenus : ${S.needs.length ? S.needs.map(n => ({ fer: "fer", vitd: "vitamine D", chol: "cholestérol", gly: "glycémie", ferHigh: "ferritine haute (pas de fer en plus)" }[n])).join(", ") : "équilibre général"}`);
}
function explainTxt(k, v, st, a, b, dec) {
  const m = MARKERS[k], ref = `${fr(a, dec)} – ${fr(b, dec)} ${m.unit}`;
  const val = `${fr(v, dec)} ${m.unit}`;
  if (S.lang === "tn") {
    const head = st === "low" ? `${m.name} mte3ek ${val}, ta7t el norme (${ref}).` : st === "high" ? `${m.name} mte3ek ${val}, fou9 el norme (${ref}).` : `${m.name} mte3ek ${val}, fel norme (${ref}).`;
    const add = st === "ok" || st === "near" ? " Mrigel men hedhi el jiha." : k === "fer" && st === "low" ? " Najmou nzidou fel mekla elli fiha 7did." : "";
    return `${head} ${m.tn}${add}`;
  }
  const head = st === "low" ? `Ta valeur (${val}) est sous la référence indicative (${ref}).` : st === "high" ? `Ta valeur (${val}) est au-dessus de la référence indicative (${ref}).` : `Ta valeur (${val}) est dans la référence indicative (${ref}).`;
  let add = "";
  if (st === "ok" || st === "near") add = " Rien de particulier à changer de ce côté.";
  else if (k === "fer" && st === "low") add = " Le menu privilégiera des aliments riches en fer, associés à de la vitamine C.";
  else if (k === "hb" && st === "low") add = " Seul un médecin peut en chercher la cause ; le menu privilégiera le fer en attendant son avis.";
  else if (k === "vitd" && st === "low") add = " Le menu ajoutera des poissons gras et des œufs ; l'exposition au soleil compte aussi.";
  else if (k === "chol" && st === "high") add = " Le menu limitera la friture et privilégiera légumineuses, poisson et huile d'olive avec modération.";
  else if (k === "gly" && st === "high") add = " Le menu privilégiera les fibres (orge, légumineuses) et évitera les sucreries.";
  else if (k === "fer" && st === "high") add = " Le menu n'ajoutera pas de fer ; demande l'avis de ton médecin.";
  return `${head} ${m.fr}${add}`;
}

/* ---------- menu ---------- */
function rand(seed) { let x = seed * 9301 + 49297; return () => (x = (x * 9301 + 49297) % 233280) / 233280; }
function allowed(d) {
  const h = S.habits;
  if (h.has("veg") && (d.tags.includes("meat") || d.tags.includes("fish"))) return false;
  if (h.has("nofish") && d.tags.includes("fish")) return false;
  if ((h.has("noliver") || S.needs.includes("chol") || S.needs.includes("ferHigh")) && d.tags.includes("liver")) return false;
  return true;
}
function score(d) {
  let s = 1;
  if (S.needs.includes("fer")) s += d.fe * .6;
  if (S.needs.includes("vitd") && d.tags.includes("vd")) s += 3;
  if (S.needs.includes("chol")) s += d.tags.includes("leg") || d.tags.includes("fish") ? 2 : 0;
  if (S.needs.includes("gly")) s += d.fib * .25;
  if (S.needs.includes("ferHigh")) s -= d.fe * .3;
  if (S.eco) s -= costPortion(d) * .9;
  return s;
}
function costPortion(d) { return Object.entries(d.ing).reduce((t, [k, q]) => { const it = SHOP[k]; return t + (it.unit === "g" ? q / 1000 * it.p : q * it.p); }, 0); }
function buildMenu() {
  const r = rand(S.seed), pool = DISHES.filter(allowed), count = {}, week = [];
  for (let d = 0; d < 7; d++) {
    const day = [];
    for (let m = 0; m < 2; m++) {
      const prev = week.length ? week[week.length - 1] : [];
      const cand = pool.filter(x => (count[x.id] || 0) < (x.tags.includes("liver") ? 1 : 2) && !day.includes(x) && !prev.includes(x))
        .map(x => ({ x, s: score(x) + r() * 2.2 })).sort((a, b) => b.s - a.s);
      const pick = (cand[0] || { x: pool[(d + m) % pool.length] }).x;
      count[pick.id] = (count[pick.id] || 0) + 1; day.push(pick);
    }
    week.push(day);
  }
  S.menu = week;
}
async function showMenu(animate = true) {
  go(3);
  if (animate) { log("tool", `<b>[outil]</b> générateur de menu : ${DISHES.filter(allowed).length} plats compatibles avec tes préférences`); await sleep(300); }
  buildMenu();
  const goals = [];
  if (S.needs.includes("fer")) goals.push("Objectif : plus de fer", "Vitamine C au même repas");
  if (S.needs.includes("vitd")) goals.push("Poissons gras et œufs");
  if (S.needs.includes("chol")) goals.push("Moins de friture");
  if (S.needs.includes("gly")) goals.push("Plus de fibres, pas de sucreries");
  if (S.needs.includes("ferHigh")) goals.push("Pas d'apport de fer en plus");
  if (!goals.length) goals.push("Équilibre général");
  if (S.habits.has("tea") && S.needs.includes("fer")) goals.push("Thé : attendre 1 h après le repas");
  $("#goals").innerHTML = goals.map(g => `<span>${g}</span>`).join("");
  $("#week").innerHTML = S.menu.map((day, i) => `<div class="day" style="animation-delay:${i * 60}ms"><h5>${DAYS[i]}</h5>${day.map((x, j) => `<div class="meal ${x.fe >= 4.5 ? "fe" : ""}"><small>${j ? "Dîner" : "Déjeuner"}</small><b>${x.n}</b><small>${x.d}</small></div>`).join("")}</div>`).join("");
  const days = S.menu.map(d => d.reduce((t, x) => t + x.fe, 0)), avgFe = days.reduce((a, b) => a + b, 0) / 7;
  const fib = S.menu.flat().reduce((t, x) => t + x.fib, 0) / 7, kcal = S.menu.flat().reduce((t, x) => t + x.kcal, 0) / 7;
  const target = $("#sex").value === "F" ? 16 : 11;
  if (animate) { log("tool", `<b>[outil]</b> calculateur d'apports : fer ≈ ${fr(avgFe)} mg/jour sur 2 repas`); }
  $("#intake").innerHTML = `<div class="kpi"><span>Fer, déjeuner + dîner</span><b>≈ ${fr(avgFe)} mg/j</b><small>repère indicatif : ${target} mg/j au total</small></div>
    <div class="kpi"><span>Fibres</span><b>≈ ${fr(fib, 0)} g/j</b><small>légumineuses, orge, légumes</small></div>
    <div class="kpi"><span>Énergie</span><b>≈ ${fr(kcal, 0)} kcal</b><small>2 repas, hors petit-déjeuner</small></div>`;
}

/* ---------- courses ---------- */
function shoppingList() {
  const ppl = Math.max(1, +$("#people").value || 1), need = {};
  S.menu.flat().forEach(d => Object.entries(d.ing).forEach(([k, q]) => need[k] = (need[k] || 0) + q * ppl));
  return Object.entries(need).map(([k, q]) => {
    const it = SHOP[k];
    if (it.unit === "g") { const buy = Math.ceil(q / it.pack) * it.pack; return { k, n: it.n, qty: buy >= 1000 ? fr(buy / 1000, buy % 1000 ? 2 : 0) + " kg" : buy + " g", cost: buy / 1000 * it.p }; }
    const buy = Math.ceil(q); return { k, n: it.n, qty: `${buy} ${it.unit}${buy > 1 && it.unit !== "pièce" ? "s" : buy > 1 ? "s" : ""}`, cost: buy * it.p };
  }).sort((a, b) => b.cost - a.cost);
}
async function showShop() {
  go(4);
  const list = shoppingList(), total = list.reduce((t, x) => t + x.cost, 0), budget = +$("#budget").value || 0, over = total > budget;
  log("tool", `<b>[outil]</b> liste de courses : ${list.length} articles, total estimé ${dt(total)} pour un budget de ${dt(budget)}`);
  const bb = $("#budgetbar"); bb.classList.toggle("over", over);
  bb.innerHTML = `<div class="bl"><b>Total estimé : ${dt(total)}</b><span>Budget : ${dt(budget)}</span></div><div class="bb"><i style="width:0"></i></div><div class="bl"><span class="fine" style="margin:0">${over ? `Dépassement de ${dt(total - budget)} : essaie la version économique.` : `Il reste ${dt(budget - total)}.`}</span><span class="fine" style="margin:0">${S.eco ? "version économique" : ""}</span></div>`;
  requestAnimationFrame(() => requestAnimationFrame(() => bb.querySelector(".bb i").style.width = Math.min(100, budget ? total / budget * 100 : 100) + "%"));
  $("#shop").innerHTML = list.map(x => `<li class="${S.got.has(x.k) ? "got" : ""}" data-k="${x.k}"><input type="checkbox" ${S.got.has(x.k) ? "checked" : ""} aria-label="${x.n} acheté"><span>${x.n}<br><small>${x.qty}</small></span><em>≈ ${dt(x.cost)}</em></li>`).join("") +
    `<li style="cursor:default;grid-template-columns:1fr"><small>Placard (non compté) : huile d'olive, cumin, harissa, sel.</small></li>`;
  $$("#shop li[data-k]").forEach(li => li.onclick = e => { const k = li.dataset.k; S.got.has(k) ? S.got.delete(k) : S.got.add(k); li.classList.toggle("got"); li.querySelector("input").checked = S.got.has(k); if (e.target.tagName === "INPUT") e.stopPropagation(); });
}

/* ---------- rappel ---------- */
function remindDate() { const d = new Date(); d.setMonth(d.getMonth() + 3); return d; }
function showRemind() {
  go(5);
  const d = remindDate();
  log("tool", `<b>[outil]</b> rappel de contrôle programmé le ${d.toLocaleDateString("fr-FR")}`);
  $("#cal").innerHTML = `<div class="m">${d.toLocaleDateString("fr-FR", { month: "long" })}</div><div class="d">${d.getDate()}</div><div class="y">${d.getFullYear()} · dans 3 mois</div>`;
  $("#remindTxt").innerHTML = T(`Un rappel de <b>contrôle dans 3 mois</b> est prêt. La date exacte du prochain bilan est à confirmer avec ton médecin.`, `Rappel <b>contrôle ba3d 3 ech-hor</b> wjed. Ennhar el s7i7 lel bilan ejjey a7ki fih m3a tbibek.`);
  $("#final").innerHTML = `<b>${T("Ton plan est prêt.", "El plan mte3ek wjed.")}</b><br>${T("Explication de tes résultats, menu de 7 jours, liste de courses et rappel de contrôle. ", "Chra7 el résultats, menu 7 ayyem, liste mta3 el 9adhia w rappel. ")}<b>${T("Parle de ces résultats à ton médecin.", "A7ki m3a tbibek 3la el résultats hedhom.")}</b>`;
  log("", `<b>[agent]</b> plan terminé · rappel : « Parle de ces résultats à ton médecin »`);
}
function downloadIcs() {
  const d = remindDate(), p = n => String(n).padStart(2, "0"), ymd = `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}`;
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//TahlilTable//demo//FR", "BEGIN:VEVENT", `UID:${Date.now()}@tahliltable`, `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").slice(0, 15)}Z`, `DTSTART;VALUE=DATE:${ymd}`, "SUMMARY:TahlilTable · contrôle du bilan sanguin", "DESCRIPTION:Prendre rendez-vous pour le bilan de contrôle et en parler à ton médecin.", "BEGIN:VALARM", "TRIGGER:-P1D", "ACTION:DISPLAY", "DESCRIPTION:Contrôle du bilan demain", "END:VALARM", "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" })); a.download = "rappel-controle-tahliltable.ics"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

/* ---------- événements ---------- */
$$("#habits button").forEach(b => b.onclick = () => { const h = b.dataset.h; S.habits.has(h) ? S.habits.delete(h) : S.habits.add(h); b.classList.toggle("on"); });
$$(".lang-toggle button").forEach(b => b.onclick = () => {
  S.lang = b.dataset.l; $$(".lang-toggle button").forEach(x => x.classList.toggle("on", x === b));
  log("", `<b>[agent]</b> langue des explications : ${S.lang === "tn" ? "darija" : "français"}`);
  const vis = +$$(".pane").find(p => !p.hidden).dataset.p;
  if (vis === 2) analyseQuiet(); if (vis === 5) showRemind();
});
async function analyseQuiet() { const t = $("#trace").innerHTML; await analyse(); $("#trace").innerHTML = t; log("", `<b>[agent]</b> explications réécrites en ${S.lang === "tn" ? "darija" : "français"}`); }
$("#toLab").onclick = () => { go(1); renderLabs(); log("", `<b>[agent]</b> profil reçu : ${$("#sex").value === "F" ? "femme" : "homme"}, ${$("#age").value} ans, budget ${$("#budget").value} DT/semaine${S.habits.size ? ", " + S.habits.size + " habitude(s)" : ""}`); };
$("#sex").onchange = () => { if (!$(".pane[data-p='1']").hidden) { readLabs(); renderLabs(); } };
$("#fillDemo").onclick = () => { Object.entries(DEMO).forEach(([k, v]) => $("#v-" + k).value = v); $("#confirm").checked = false; $("#analyse").disabled = true; };
$("#confirm").onchange = e => { readLabs(); $("#analyse").disabled = !e.target.checked || !Object.keys(S.res).length; };
$("#analyse").onclick = analyse;
$("#toMenu").onclick = () => showMenu();
$("#reroll").onclick = () => { S.seed++; log("", `<b>[agent]</b> nouvelle proposition de plats`); showMenu(false); };
$("#toShop").onclick = showShop;
$("#cheaper").onclick = async () => { S.eco = true; log("", `<b>[agent]</b> budget prioritaire : plats les moins chers privilégiés`); await showMenu(false); showShop(); };
$("#toRemind").onclick = showRemind;
$("#ics").onclick = downloadIcs;
$("#print").onclick = () => window.print();
$$("[data-back]").forEach(b => b.onclick = () => go(+b.dataset.back));
function restart() {
  RUN++; reset(); go(0);
  $$("#habits button").forEach(b => b.classList.remove("on")); $$(".lang-toggle button").forEach(b => b.classList.toggle("on", b.dataset.l === "fr"));
  $("#trace").innerHTML = '<li class="idle">En attente du profil…</li>'; $("#age").value = 21; $("#sex").value = "F"; $("#budget").value = 60; $("#people").value = 1;
}
$("#reset").onclick = restart;
$("#autoplay").onclick = async () => {
  restart(); const tok = RUN, w = async ms => { await sleep(ms); if (tok !== RUN) throw "stop"; };
  $("#app").scrollIntoView({ behavior: "smooth", block: "start" });
  try {
    await w(700); $('#habits [data-h="tea"]').click(); await w(500); $('#habits [data-h="noliver"]').click(); await w(600);
    $("#toLab").click(); await w(700); $("#fillDemo").click(); await w(800); $("#confirm").click(); await w(600);
    await analyse(); await w(2600);
    await showMenu(); await w(2600);
    await showShop(); await w(2400);
    showRemind();
  } catch (e) { if (e !== "stop") throw e; }
};
reset(); go(0);
