const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const sleep = ms => new Promise(r => setTimeout(r, ms));

/* split the hero title into letters */
$$("[data-split]").forEach(el => {
  let i = 0;
  el.innerHTML = el.innerHTML.split(/(<br>)/).map(part => {
    if (part === "<br>") return part;
    const em = part.match(/^<em>(.*)<\/em>$/);
    const txt = em ? em[1] : part;
    const html = [...txt].map(c => c === " " ? " " : `<span class="ch" style="transition-delay:${(i++) * 35}ms">${c}</span>`).join("");
    return `<span class="ln">${em ? `<em>${html}</em>` : html}</span>`;
  }).join("");
});

/* boot screen */
(async () => {
  const boot = $("#boot"), t = $("#bootText");
  if (reduce || sessionStorage.getItem("booted")) { boot.remove(); document.body.classList.add("ready"); startHero(); return; }
  for (const c of "<chayma.dev />") { t.textContent += c; await sleep(45); }
  await sleep(320);
  boot.classList.add("done"); document.body.classList.add("ready"); sessionStorage.setItem("booted", "1");
  setTimeout(() => boot.remove(), 900);
  startHero();
})();

/* hero: rotating words + typed code */
function startHero() {
  const words = ["boutiques en ligne", "pages web", "fiches produits", "contenus vidéo", "expériences digitales"];
  const r = $("#rotator"); let k = 0;
  setInterval(() => {
    r.classList.add("out");
    setTimeout(() => { k = (k + 1) % words.length; r.textContent = words[k]; r.classList.remove("out"); r.classList.add("in"); setTimeout(() => r.classList.remove("in"), 450); }, 350);
  }, 2600);
  const code = [
    ['c', "// ajouter un article au panier"],
    ['k', "const "], ['', "panier = [];\n"],
    ['k', "function "], ['', "ajouter(produit) {\n  panier.push(produit);\n  afficher("], ['s', "`${panier.length} article(s)`"], ['', ");\n}"]
  ];
  const el = $("#heroCode");
  (async function type() {
    el.innerHTML = "";
    for (const [cls, str] of code) {
      const span = document.createElement("span"); if (cls) span.className = cls; el.append(span);
      if (cls === "c") span.textContent = str + "\n";
      for (const ch of (cls === "c" ? "" : str)) { span.textContent += ch; await sleep(reduce ? 0 : 28); }
    }
    await sleep(4200); type();
  })();
}

/* reveal on scroll + counters */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add("in-view");
  e.target.querySelectorAll("[data-count]").forEach(n => {
    const end = +n.dataset.count; let v = 0;
    const step = () => { v++; n.textContent = v; if (v < end) setTimeout(step, 900 / end); };
    reduce ? n.textContent = end : step();
  });
  io.unobserve(e.target);
}), { threshold: .18 });
$$(".reveal").forEach(el => io.observe(el));

/* progress bar + active nav */
const links = $$(".nav nav a");
addEventListener("scroll", () => {
  const h = document.documentElement;
  $("#progress").style.transform = `scaleX(${h.scrollTop / (h.scrollHeight - innerHeight)})`;
  let cur = "";
  links.forEach(a => { const s = $(a.getAttribute("href")); if (s && s.getBoundingClientRect().top < 160) cur = a.getAttribute("href"); });
  links.forEach(a => a.classList.toggle("on", a.getAttribute("href") === cur));
}, { passive: true });

/* custom cursor + magnetic buttons + tilt cards */
if (matchMedia("(hover:hover)").matches && !reduce) {
  const c = $("#cursor"); let x = 0, y = 0, cx = 0, cy = 0;
  addEventListener("pointermove", e => { x = e.clientX; y = e.clientY; });
  (function loop() { cx += (x - cx) * .2; cy += (y - cy) * .2; c.style.transform = `translate(${cx}px,${cy}px) translate(-50%,-50%)`; requestAnimationFrame(loop); })();
  $$("a,button,input,.card").forEach(el => { el.addEventListener("pointerenter", () => c.classList.add("big")); el.addEventListener("pointerleave", () => c.classList.remove("big")); });
  $$(".magnetic").forEach(b => {
    b.addEventListener("pointermove", e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px,${(e.clientY - r.top - r.height / 2) * .35}px)`; });
    b.addEventListener("pointerleave", () => b.style.transform = "");
  });
  $$(".tilt").forEach(card => {
    card.addEventListener("pointermove", e => { const r = card.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5; card.style.transform = `perspective(900px) rotateY(${px * 7}deg) rotateX(${-py * 7}deg)`; });
    card.addEventListener("pointerleave", () => card.style.transform = "");
  });
} else { $("#cursor").remove(); }

/* live product card */
const L = { name: $("#lName"), price: $("#lPrice"), radius: $("#lRadius"), promo: $("#lPromo") };
let color = "#FF6B57", cartN = 0;
const fmt = n => n.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " DT";
const esc = s => s.replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
function renderLab() {
  const card = $("#lCard"), name = L.name.value.trim() || "Mon produit", p = Math.max(1, +L.price.value || 1), promo = L.promo.checked, r = +L.radius.value;
  card.style.setProperty("--c", color); card.style.setProperty("--r", r + "px");
  $("#pName").textContent = name;
  $("#pPrice").textContent = fmt(promo ? p * .8 : p);
  $("#pOld").textContent = promo ? fmt(p) : "";
  $("#pBadge").hidden = !promo;
  $("#lCode").innerHTML =
`<span class="c">/* style de la fiche */</span>
<span class="k">.produit</span> {
  --couleur: <span class="s">${color}</span>;
  border-radius: <span class="s">${r}px</span>;
}

<span class="c">&lt;!-- contenu --&gt;</span>
<span class="k">&lt;h4&gt;</span>${esc(name)}<span class="k">&lt;/h4&gt;</span>
<span class="k">&lt;p</span> class=<span class="s">"prix"</span><span class="k">&gt;</span>${fmt(promo ? p * .8 : p)}<span class="k">&lt;/p&gt;</span>${promo ? `\n<span class="k">&lt;span</span> class=<span class="s">"promo"</span><span class="k">&gt;</span>−20 %<span class="k">&lt;/span&gt;</span>` : ""}`;
}
["input", "change"].forEach(ev => Object.values(L).forEach(i => i.addEventListener(ev, renderLab)));
$$("#lColors button").forEach(b => b.onclick = () => { color = b.dataset.c; $$("#lColors button").forEach(x => x.classList.toggle("on", x === b)); renderLab(); });
$("#pBtn").onclick = () => { cartN++; const c = $("#cart"); c.textContent = `panier : ${cartN} article${cartN > 1 ? "s" : ""}`; c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump"); };
renderLab();

/* copy e-mail */
$("#copyMail").onclick = async () => {
  try { await navigator.clipboard.writeText("chaymabenahmed003@gmail.com"); toast("E-mail copié ✓"); } catch { toast("chaymabenahmed003@gmail.com"); }
};
function toast(t) { const el = $("#toast"); el.textContent = t; el.classList.add("show"); setTimeout(() => el.classList.remove("show"), 2200); }
