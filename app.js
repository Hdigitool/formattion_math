// Moteur du parcours : navigation, graphiques, exercices, progression.
const ESSAIS_MAX = 3;
const $ = s => document.querySelector(s);
const etat = { annee: null, chap: null, vig: null, onglet: "theorie" };

/* ── Progression (stockée sur l'appareil de l'élève) ── */
let eleve = (() => { try { return localStorage.getItem("fm-eleve") || ""; } catch { return ""; } })();
const cleProg = () => "fm-prog-" + eleve.toLowerCase();
function lireProg() { try { return JSON.parse(localStorage.getItem(cleProg()) || "{}"); } catch { return {}; } }
function ecrireProg(p) { try { localStorage.setItem(cleProg(), JSON.stringify(p)); } catch {} }
function connexion() { const v = $("#prenom").value.trim(); if (!v) return; eleve = v; try { localStorage.setItem("fm-eleve", v); } catch {} rendre(); }
function deconnexion() { eleve = ""; try { localStorage.removeItem("fm-eleve"); } catch {} aller(); }
function marquerReussi(vigId, i) { const p = lireProg(); p[vigId] = p[vigId] || []; if (!p[vigId].includes(i)) p[vigId].push(i); ecrireProg(p); }
function pourcent(v) { const p = lireProg()[v.id] || []; return Math.round(100 * p.length / v.exercices.length); }

/* ── Taille de police réglable ── */
function taille(d) { let t = parseInt(localStorage.getItem("fm-taille") || "16") + d; t = Math.max(13, Math.min(22, t));
  try { localStorage.setItem("fm-taille", t); } catch {} document.documentElement.style.setProperty("--taille", t + "px"); }

/* ── Navigation ── */
function aller(annee, chap, vig) { Object.assign(etat, { annee, chap, vig, onglet: "theorie" }); rendre(); window.scrollTo(0, 0); }
function rendre() {
  $("#qui").innerHTML = eleve ? `Bonjour <b>${eleve.replace(/</g, "&lt;")}</b> · <a onclick="deconnexion()">changer</a>` : "";
  if (!eleve) { $("#fil").innerHTML = ""; $("main").innerHTML = `<div class="bloc" style="max-width:420px;margin:3rem auto;text-align:center">
    <h2>Bienvenue 👋</h2><p>Indique ton prénom pour retrouver ta progression sur cet appareil.</p>
    <input id="prenom" placeholder="Ton prénom" style="padding:.5rem;font-size:1rem;border-radius:6px;border:1px solid #bfc5cf;width:100%"
      onkeydown="if(event.key==='Enter')connexion()"><br><button class="btn jaune" onclick="connexion()" style="margin-top:.8rem">Commencer</button></div>`; return; }
  const A = PARCOURS.annees.find(a => a.id === etat.annee), Ch = A && A.chapitres.find(c => c.id === etat.chap),
        V = Ch && Ch.vignettes.find(v => v.id === etat.vig);
  let fil = `<a onclick="aller()">Accueil</a>`;
  if (A) fil += ` › <a onclick="aller('${A.id}')">${A.titre}</a>`;
  if (Ch) fil += ` › <a onclick="aller('${A.id}','${Ch.id}')">${Ch.titre.split(":")[0]}</a>`;
  if (V) fil += ` › ${V.titre}`;
  $("#fil").innerHTML = fil;
  const m = $("main");
  if (!A) m.innerHTML = `<h2>Choisis ton année</h2><div class="grille">${PARCOURS.annees.map(a =>
      `<div class="vignette" onclick="aller('${a.id}')"><h3>${a.titre}</h3><div class="meta">${a.sousTitre}</div></div>`).join("")}</div>`;
  else if (!Ch) m.innerHTML = `<h2>${A.titre}</h2><p>${A.sousTitre}</p><div class="grille">${A.chapitres.map(c =>
      `<div class="vignette" onclick="aller('${A.id}','${c.id}')"><h3>${c.titre}</h3><div class="meta">${c.sousTitre}</div>${barreChap(c)}</div>`).join("")}
      <div class="vignette bientot"><h3>Autres UAA</h3><div class="meta">Bientôt disponibles</div></div></div>`;
  else if (!V) m.innerHTML = `<h2>${Ch.titre}</h2><p>${Ch.sousTitre}</p><p><a class="btn" href="theorie.html" target="_blank">📄 Théorie complète (PDF)</a>
      <a class="btn" href="correctif.html" target="_blank">📄 Correctif du syllabus (PDF)</a></p><div class="grille">${Ch.vignettes.map(v =>
      `<div class="vignette" onclick="aller('${A.id}','${Ch.id}','${v.id}')"><h3>${v.titre}</h3><div class="meta">${v.semaine} · ${v.exercices.length} exercices</div>
       <div class="barre"><i style="width:${pourcent(v)}%"></i></div></div>`).join("")}</div>`;
  else rendreVignette(V);
}
function barreChap(c) { const t = c.vignettes.reduce((s, v) => s + pourcent(v), 0) / c.vignettes.length;
  return `<div class="barre"><i style="width:${t}%"></i></div>`; }

function rendreVignette(V) {
  const o = etat.onglet, b = (id, t) => `<button class="${o === id ? "actif" : ""}" onclick="etat.onglet='${id}';rendre()">${t}</button>`;
  let h = `<h2>${V.titre}</h2><div class="onglets">${b("theorie", "📘 Théorie")}${b("labo", "🔬 Manipuler")}${b("exos", "✏️ Exercices")}</div>`;
  if (o === "theorie") h += `<div class="bloc">${V.theorie}</div><button class="btn jaune" onclick="etat.onglet='labo';rendre()">Passer à la manipulation →</button>`;
  if (o === "labo") h += `<div class="bloc"><p>${V.labo.texte}</p><div class="labo"><canvas id="cv" width="560" height="440"></canvas>
      <div class="commandes" id="cmd"></div></div></div>`;
  if (o === "exos") h += `<div class="bloc"><p>Tu as <b>${ESSAIS_MAX} essais</b> par exercice. Ensuite, le correctif s'affiche et tu peux refaire un exercice similaire.
      Pour les décimaux, la virgule ou le point conviennent ; les fractions (1/4) aussi.</p><div id="exos"></div></div>`;
  $("main").innerHTML = h;
  if (o === "labo") monterLabo(V.labo);
  if (o === "exos") V.exercices.forEach((g, i) => $("#exos").appendChild(carteExo(V, g, i)));
}

/* ── Graphiques ── */
function tracer(cv, vue, courbes, point) {
  const ctx = cv.getContext("2d"), W = cv.width, H = cv.height, [x0, x1, y0, y1] = vue;
  const X = x => (x - x0) / (x1 - x0) * W, Y = y => H - (y - y0) / (y1 - y0) * H;
  ctx.clearRect(0, 0, W, H);
  const pas = v => { const r = v / 8, p = 10 ** Math.floor(Math.log10(r)); return [1, 2, 5, 10].map(k => k * p).find(k => k >= r); };
  const px = pas(x1 - x0), py = pas(y1 - y0);
  ctx.font = "11px sans-serif"; ctx.fillStyle = "#6b7280";
  for (let x = Math.ceil(x0 / px) * px; x <= x1; x += px) { ctx.strokeStyle = "#eef0f3"; ctx.beginPath(); ctx.moveTo(X(x), 0); ctx.lineTo(X(x), H); ctx.stroke();
    if (Math.abs(x) > 1e-9) ctx.fillText(+x.toFixed(3), X(x) + 2, Math.min(H - 3, Math.max(12, Y(0) + 12))); }
  for (let y = Math.ceil(y0 / py) * py; y <= y1; y += py) { ctx.strokeStyle = "#eef0f3"; ctx.beginPath(); ctx.moveTo(0, Y(y)); ctx.lineTo(W, Y(y)); ctx.stroke();
    if (Math.abs(y) > 1e-9) ctx.fillText(+y.toFixed(3), Math.min(W - 30, Math.max(2, X(0) + 3)), Y(y) - 2); }
  ctx.strokeStyle = "#14213d"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(0, Y(0)); ctx.lineTo(W, Y(0)); ctx.moveTo(X(0), 0); ctx.lineTo(X(0), H); ctx.stroke();
  for (const c of courbes) {
    ctx.strokeStyle = c.coul; ctx.lineWidth = c.epais || 2; ctx.setLineDash(c.tirets ? [6, 5] : []); ctx.beginPath();
    let lev = true, prev = null;
    for (let i = 0; i <= W; i++) { const x = x0 + i / W * (x1 - x0), y = c.f(x);
      if (!isFinite(y) || (prev !== null && Math.abs(y - prev) > (y1 - y0) * 3)) { lev = true; prev = isFinite(y) ? y : null; continue; }
      const py2 = Math.max(-H, Math.min(2 * H, Y(y)));
      lev ? ctx.moveTo(i, py2) : ctx.lineTo(i, py2); lev = false; prev = y; }
    ctx.stroke(); ctx.setLineDash([]);
  }
  if (point) { ctx.fillStyle = "#c0392b"; ctx.beginPath(); ctx.arc(X(point[0]), Y(point[1]), 6, 0, 7); ctx.fill(); }
}
function monterLabo(L) {
  const p = {}; L.params.forEach(q => p[q.id] = q.val);
  $("#cmd").innerHTML = L.params.map(q => `<label>${q.label} : <span id="v-${q.id}">${q.val}</span></label>
      <input type="range" min="${q.min}" max="${q.max}" step="${q.step}" value="${q.val}" data-id="${q.id}">`).join("")
    + `<div class="legende" id="leg"></div><div class="encadre" id="info"></div>`;
  const maj = () => { const vue = typeof L.vue === "function" ? L.vue(p) : L.vue, cs = L.courbes(p);
    tracer($("#cv"), vue, cs, L.point && L.point(p));
    $("#leg").innerHTML = cs.map(c => `<span><i style="background:${c.coul}"></i>${c.nom}</span>`).join("");
    $("#info").innerHTML = L.info(p); };
  document.querySelectorAll("#cmd input").forEach(el => el.oninput = () => { p[el.dataset.id] = parseFloat(el.value); $("#v-" + el.dataset.id).textContent = el.value; maj(); });
  maj();
}

/* ── Lecture des réponses ── */
function nombre(s) {
  s = String(s).trim().replace(/−/g, "-").replace(/,/g, ".").replace(/\s/g, "");
  if (/^-?\d+(\.\d+)?\/-?\d+(\.\d+)?$/.test(s)) { const [a, b] = s.split("/").map(Number); return a / b; }
  return s === "" ? NaN : Number(s);
}
const egal = (a, b) => Math.abs(a - b) < 1e-6 + 0.005 * Math.abs(b);
function expression(s) {
  let e = s.toLowerCase().replace(/−/g, "-").replace(/,/g, ".").replace(/\s/g, "").replace(/g\(x\)=|f\(x\)=/, "")
    .replace(/²/g, "^2").replace(/³/g, "^3").replace(/\^/g, "**")
    .replace(/(\d)(x|\()/g, "$1*$2").replace(/\)(x|\(|\d)/g, ")*$1").replace(/x\(/g, "x*(");
  if (!/^[0-9x+\-*/().]+$/.test(e)) return null;
  try { const f = new Function("x", "return " + e); f(1); return f; } catch { return null; }
}
function verifier(ex, val) {
  if (ex.type === "num") return ex.rep.some(r => egal(nombre(val), r));
  if (ex.type === "choix") return Number(val) === ex.rep;
  if (ex.type === "liste") { const v = String(val).split(/[;\/]|et/).map(nombre).filter(n => !isNaN(n)).sort((a, b) => a - b);
    const r = [...ex.rep].sort((a, b) => a - b); return v.length === r.length && v.every((x, i) => egal(x, r[i])); }
  if (ex.type === "code") { try { return ex.test(new Function(val)); } catch { return false; } }
  if (ex.type === "expr") { const f = expression(val); if (!f) return false; return [-2, -1, 0, 0.5, 1, 3].every(x => egal(f(x), ex.rep(x))); }
}

/* ── Carte d'exercice ── */
function carteExo(V, gen, i) {
  const d = document.createElement("div"); d.className = "exo";
  let ex = gen(), essais = 0;
  const dessiner = () => {
    const champ = ex.type === "choix"
      ? `<div class="choix">${ex.options.map((o, k) => `<label><input type="radio" name="r${i}" value="${k}"> ${o}</label>`).join("")}</div>`
      : `<input type="text" placeholder="${ex.type === "liste" ? "ex : -2 ; 3" : ex.type === "expr" ? "ex : (x-2)^2+1" : "ta réponse"}">`;
    const graph = ex.graphe ? `<canvas width="360" height="260"></canvas>` : "";
    const zone = ex.type === "code" ? `<textarea rows="8" style="width:100%;font-family:monospace;font-size:.95rem">${ex.modele || ""}</textarea>` : champ;
    d.innerHTML = `<div class="q"><span class="tag ${ex.niv}">${ex.niv}</span>Exercice ${i + 1} — ${ex.q}</div>${graph}${zone}
      <div><button class="ok">Vérifier</button></div><div class="retour"></div>`;
    if (ex.graphe) tracer(d.querySelector("canvas"), ex.graphe.vue, [{ f: ex.graphe.f, coul: "#fca311", epais: 3 }]);
    const lire = () => ex.type === "choix" ? (d.querySelector("input:checked") || {}).value
      : ex.type === "code" ? d.querySelector("textarea").value : d.querySelector("input").value;
    d.querySelector(".ok").onclick = () => {
      const v = lire(), ret = d.querySelector(".retour");
      if (v === undefined || v === "") { ret.className = "retour ko"; ret.textContent = "Donne une réponse."; return; }
      essais++;
      if (verifier(ex, v)) { ret.className = "retour ok"; ret.innerHTML = `✔ Correct ! <div class="correctif">${ex.corr}</div>`; marquerReussi(V.id, i); fin(); }
      else if (essais < ESSAIS_MAX) { ret.className = "retour ko"; ret.textContent = `✘ Pas encore. Essai ${essais}/${ESSAIS_MAX}.`; }
      else { ret.className = "retour ko"; ret.innerHTML = `✘ Voici le correctif : <div class="correctif">${ex.corr}</div>`; fin(); }
    };
    const fin = () => { d.querySelector(".ok").remove();
      const b = document.createElement("button"); b.className = "btn jaune"; b.textContent = "↻ Exercice similaire";
      b.onclick = () => { ex = gen(); essais = 0; dessiner(); }; d.querySelector(".retour").appendChild(b); };
  };
  dessiner(); return d;
}

taille(0); rendre();
