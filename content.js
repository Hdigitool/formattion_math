// Contenu du parcours. Structure : années > chapitres (UAA) > vignettes.
// Pour ajouter un chapitre : ajouter un objet dans "chapitres" de l'année.

const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));            // entier aléatoire
const RNZ = (a, b) => { let v = 0; while (v === 0) v = R(a, b); return v; }; // non nul
const sgn = v => (v < 0 ? "− " + Math.abs(v) : "+ " + v);
const C = ["#14213d", "#fca311", "#2c6e9b", "#c0392b"];

const PARCOURS = {
  annees: [{
    id: "5info", titre: "5e Info", sousTitre: "5e secondaire technique, option informatique",
    chapitres: [{
      id: "uaa1", titre: "UAA 1 : Modèles de croissance", sousTitre: "Les fonctions puissances (± 8 semaines)",
      vignettes: [

/* ───────────────────────── 1. RAPPELS ───────────────────────── */
{
  id: "rappels", titre: "1. Rappels : 1er et 2e degré", semaine: "Semaine 1",
  theorie: `
<h3>Fonction du 1er degré : f(x) = mx + p</h3>
<p>Son graphique est une <b>droite</b>. <b>m</b> est la pente, <b>p</b> l'ordonnée à l'origine (f(0) = p).</p>
<ul><li>Racine : mx + p = 0 ⇔ x = −p/m</li>
<li>dom f = ℝ, im f = ℝ (si m ≠ 0)</li>
<li>m &gt; 0 : la droite est <b>croissante</b> ; m &lt; 0 : elle est <b>décroissante</b>.</li></ul>
<h3>Fonction du 2e degré : f(x) = ax² + bx + c</h3>
<p>Son graphique est une <b>parabole</b> d'axe de symétrie vertical.</p>
<ul><li>a &gt; 0 : concavité vers le haut, le sommet est un <b>minimum</b>.</li>
<li>a &lt; 0 : concavité vers le bas, le sommet est un <b>maximum</b>.</li>
<li>Ordonnée à l'origine : f(0) = c. Abscisse du sommet : x<sub>s</sub> = −b / 2a.</li></ul>
<div class="encadre"><b>Racines :</b> Δ = b² − 4ac<br>
Δ &gt; 0 : deux racines x<sub>1,2</sub> = (−b ± √Δ) / 2a<br>
Δ = 0 : une racine double x = −b / 2a<br>
Δ &lt; 0 : pas de racine réelle</div>`,
  labo: {
    texte: "Fais varier a, b et c et observe la parabole, son sommet et ses racines.",
    params: [{ id: "a", label: "a", min: -3, max: 3, step: 0.5, val: 1 },
             { id: "b", label: "b", min: -6, max: 6, step: 1, val: -2 },
             { id: "c", label: "c", min: -6, max: 6, step: 1, val: -3 }],
    vue: [-6, 6, -8, 8],
    courbes: p => [{ f: x => p.a * x * x + p.b * x + p.c, coul: C[0], nom: "f(x) = ax² + bx + c" }],
    info: p => {
      if (p.a === 0) return "a = 0 : ce n'est plus une parabole mais une droite.";
      const d = p.b * p.b - 4 * p.a * p.c, xs = -p.b / (2 * p.a);
      let r = `Δ = ${d.toFixed(2)} → `;
      if (d > 0) r += `racines ${((-p.b - Math.sqrt(d)) / (2 * p.a)).toFixed(2)} et ${((-p.b + Math.sqrt(d)) / (2 * p.a)).toFixed(2)}`;
      else if (d === 0) r += `racine double ${xs.toFixed(2)}`; else r += "pas de racine";
      return r + `<br>Sommet : (${xs.toFixed(2)} ; ${(p.a * xs * xs + p.b * xs + p.c).toFixed(2)}) → ${p.a > 0 ? "minimum" : "maximum"}`;
    }
  },
  exercices: [
    () => { const m = RNZ(-5, 5), r = R(-5, 5), p = -m * r;
      return { niv: "A", q: `Calcule la racine de f(x) = ${m}x ${sgn(p)}`, type: "num", rep: [r],
        corr: `${m}x ${sgn(p)} = 0 ⇔ x = ${-p}/${m} = <b>${r}</b>` }; },
    () => { const m = RNZ(-5, 5);
      return { niv: "C", q: `La droite f(x) = ${m}x + 2 est-elle croissante ou décroissante ?`, type: "choix",
        options: ["croissante", "décroissante"], rep: m > 0 ? 0 : 1,
        corr: `m = ${m} ${m > 0 ? "> 0 : croissante" : "< 0 : décroissante"}.` }; },
    () => { const x1 = R(-5, 0), x2 = R(1, 5), b = -(x1 + x2), c = x1 * x2;
      return { niv: "A", q: `Calcule le discriminant Δ de f(x) = x² ${sgn(b)}x ${sgn(c)}`, type: "num", rep: [b * b - 4 * c],
        corr: `Δ = b² − 4ac = ${b}² − 4·1·(${c}) = <b>${b * b - 4 * c}</b>` }; },
    () => { const x1 = R(-6, -1), x2 = R(1, 6), b = -(x1 + x2), c = x1 * x2;
      return { niv: "A", q: `Donne les racines de f(x) = x² ${sgn(b)}x ${sgn(c)} (sépare-les par « ; »)`, type: "liste", rep: [x1, x2],
        corr: `Δ = ${b * b - 4 * c} = ${x2 - x1}². x = (${-b} ± ${x2 - x1}) / 2 → <b>${x1} ; ${x2}</b>` }; },
    () => { const a = RNZ(-3, 3), xs = R(-4, 4), b = -2 * a * xs;
      return { niv: "A", q: `Abscisse du sommet de f(x) = ${a}x² ${sgn(b)}x + 1 ?`, type: "num", rep: [xs],
        corr: `x<sub>s</sub> = −b / 2a = ${-b} / ${2 * a} = <b>${xs}</b>. C'est un ${a > 0 ? "minimum" : "maximum"} car a ${a > 0 ? "> 0" : "< 0"}.` }; }
  ]
},

/* ───────────────────────── 2. TRANSFORMATIONS ───────────────────────── */
{
  id: "transfo", titre: "2. Transformations de fonctions", semaine: "Semaine 2",
  theorie: `
<p>À partir d'une fonction de référence f, on obtient de nouvelles fonctions g en la transformant.</p>
<table class="t"><tr><th>g(x)</th><th>Coordonnées</th><th>Transformation</th></tr>
<tr><td>−f(x)</td><td>(x ; −y)</td><td>symétrie d'axe Ox</td></tr>
<tr><td>f(−x)</td><td>(−x ; y)</td><td>symétrie d'axe Oy</td></tr>
<tr><td>f(x) + k</td><td>(x ; y + k)</td><td>translation verticale de k</td></tr>
<tr><td>f(x + k)</td><td>(x − k ; y)</td><td>translation horizontale de −k</td></tr>
<tr><td>k · f(x)</td><td>(x ; k·y)</td><td>déformation verticale</td></tr>
<tr><td>f(k · x)</td><td>(x/k ; y)</td><td>déformation horizontale</td></tr></table>
<div class="encadre"><b>Piège classique :</b> dans f(x + 3), la courbe part vers la <b>gauche</b> de 3, pas vers la droite.
Exemple : (x + 3)² a son sommet en x = −3.</div>`,
  labo: {
    texte: "Choisis la fonction de référence puis bouge les curseurs : g(x) = a · f(b·(x + h)) + k. La courbe en pointillé est f.",
    params: [{ id: "ref", label: "Référence (1 : x², 2 : x³, 3 : √x, 4 : 1/x)", min: 1, max: 4, step: 1, val: 1 },
             { id: "a", label: "a (déformation verticale, signe = symétrie Ox)", min: -3, max: 3, step: 0.5, val: 1 },
             { id: "b", label: "b (déformation horizontale, signe = symétrie Oy)", min: -3, max: 3, step: 0.5, val: 1 },
             { id: "h", label: "h (translation horizontale)", min: -5, max: 5, step: 1, val: 0 },
             { id: "k", label: "k (translation verticale)", min: -5, max: 5, step: 1, val: 0 }],
    vue: [-8, 8, -8, 8],
    courbes: p => { const f = [null, x => x * x, x => x ** 3, x => (x >= 0 ? Math.sqrt(x) : NaN), x => 1 / x][p.ref];
      return [{ f, coul: "#9aa3b2", nom: "f (référence)", tirets: true },
              { f: x => p.a * f(p.b * (x + p.h)) + p.k, coul: C[1], nom: "g", epais: 3 }]; },
    info: p => `g(x) = ${p.a} · f(${p.b}·(x ${sgn(p.h)})) ${sgn(p.k)}`
  },
  exercices: [
    () => { const k = RNZ(-6, 6);
      return { niv: "C", q: `g(x) = (x ${sgn(k)})². Où se trouve le sommet ? Donne son abscisse.`, type: "num", rep: [-k],
        corr: `f(x + k) : translation horizontale de −k. Sommet en x = <b>${-k}</b>.` }; },
    () => { const k = RNZ(-6, 6);
      return { niv: "C", q: `g(x) = x² ${sgn(k)}. Quelle est l'ordonnée du sommet ?`, type: "num", rep: [k],
        corr: `f(x) + k : translation verticale de ${k}. Sommet (0 ; <b>${k}</b>).` }; },
    () => { const t = R(0, 3), noms = ["−f(x)", "f(−x)", "f(x) + 2", "2·f(x)"],
        rep = ["symétrie d'axe Ox", "symétrie d'axe Oy", "translation verticale", "déformation verticale"];
      return { niv: "C", q: `Quelle transformation donne g(x) = ${noms[t]} ?`, type: "choix",
        options: rep, rep: t, corr: `g(x) = ${noms[t]} : <b>${rep[t]}</b>.` }; },
    () => { const h = RNZ(-4, 4), k = RNZ(-4, 4);
      return { niv: "A", q: `La parabole x² est déplacée pour avoir son sommet en (${h} ; ${k}). Écris g(x).`, type: "expr",
        rep: x => (x - h) ** 2 + k, corr: `g(x) = <b>(x ${sgn(-h)})² ${sgn(k)}</b>` }; },
    () => { const x = R(-3, 3), y = x * x, k = RNZ(-4, 4);
      return { niv: "A", q: `Le point (${x} ; ${y}) est sur f(x) = x². Quelle est l'abscisse du point correspondant sur g(x) = (x ${sgn(k)})² ?`,
        type: "num", rep: [x - k], corr: `(x − k ; y) → abscisse ${x} − (${k}) = <b>${x - k}</b>` }; },
    () => { const h = RNZ(-3, 3), k = RNZ(-3, 3);
      return { niv: "A", q: "Voici une parabole x² déplacée. Écris son équation g(x).", type: "expr", graphe: { f: x => (x - h) ** 2 + k, vue: [-6, 6, -5, 8] },
        rep: x => (x - h) ** 2 + k, corr: `Sommet en (${h} ; ${k}) → g(x) = <b>(x ${sgn(-h)})² ${sgn(k)}</b>` }; },
  ]
},

/* ───────────────────────── 3. xⁿ PAIR ───────────────────────── */
{
  id: "xn-pair", titre: "3. xⁿ avec n pair", semaine: "Semaine 3",
  theorie: `
<h3>Mise en situation : le carton d'invitation</h3>
<p>Un carton carré de côté c (cm) avec des marges de 2 cm en haut et en bas, et 1 cm à gauche et à droite.
Surface imprimable : S(c) = (c − 4)(c − 2) = c² − 6c + 8.</p>
<p>Seule la partie <b>c &gt; 4</b> a du sens : un côté plus petit que les marges ne laisse rien à imprimer.</p>
<h3>Les fonctions x², x⁴, x⁸</h3>
<ul><li>Toutes passent par (−1 ; 1), (0 ; 0) et (1 ; 1).</li>
<li>Elles sont symétriques par rapport à Oy (fonctions <b>paires</b>).</li>
<li>Entre −1 et 1, plus n est grand, plus la courbe est <b>écrasée</b> vers 0. Au-delà, plus n est grand, plus elle monte vite.</li></ul>
<div class="encadre">racine : x = 0 · dom f = ℝ · im f = ℝ⁺ · minimum en (0 ; 0)<br>
Signe : + 0 + · décroissante sur ℝ⁻, croissante sur ℝ⁺</div>`,
  labo: {
    texte: "Compare x², x⁴ et xⁿ. Zoome entre −1 et 1 pour voir l'écrasement.",
    params: [{ id: "n", label: "n (pair)", min: 2, max: 12, step: 2, val: 8 },
             { id: "z", label: "Zoom", min: 1, max: 5, step: 1, val: 2 }],
    vue: p => [-3 / p.z, 3 / p.z, -0.5 / p.z, 4 / p.z],
    courbes: p => [{ f: x => x * x, coul: C[0], nom: "x²" }, { f: x => x ** 4, coul: C[2], nom: "x⁴" },
                   { f: x => x ** p.n, coul: C[1], nom: "x^" + p.n, epais: 3 }],
    info: p => `En x = 0,5 : x² = 0,25 · x⁴ = 0,0625 · x^${p.n} = ${(0.5 ** p.n).toPrecision(3)}`
  },
  exercices: [
    () => { const c = R(6, 15);
      return { niv: "T", q: `Carton d'invitation : calcule la surface imprimable pour un côté c = ${c} cm (S = (c − 4)(c − 2)).`, type: "num",
        rep: [(c - 4) * (c - 2)], corr: `S = (${c} − 4)(${c} − 2) = ${c - 4} · ${c - 2} = <b>${(c - 4) * (c - 2)} cm²</b>` }; },
    () => { const c = R(7, 16), S = (c - 4) * (c - 2);
      return { niv: "T", q: `Quelle longueur de côté donne une surface imprimable de ${S} cm² ?`, type: "num", rep: [c],
        corr: `c² − 6c + 8 = ${S} ⇔ c² − 6c ${sgn(8 - S)} = 0. Les racines sont ${c} et ${6 - c}. On garde <b>${c}</b> car un côté doit être &gt; 4.` }; },
    () => { const x = R(2, 4), n = [2, 4, 6][R(0, 2)];
      return { niv: "A", q: `Calcule (−${x})^${n}`, type: "num", rep: [x ** n],
        corr: `n est pair : le signe disparaît. (−${x})^${n} = <b>${x ** n}</b>` }; },
    () => ({ niv: "C", q: "Pour 0 < x < 1, quelle est la plus grande valeur ?", type: "choix",
      options: ["x²", "x⁴", "x⁸"], rep: 0, corr: "Entre 0 et 1, plus l'exposant est grand, plus le nombre est petit : <b>x²</b> est la plus grande." }),
    () => ({ niv: "C", q: "Quel est l'ensemble image de f(x) = x⁶ ?", type: "choix",
      options: ["ℝ", "ℝ⁺", "ℝ⁻", "ℝ₀"], rep: 1, corr: "Une puissance paire n'est jamais négative : <b>im f = ℝ⁺</b>." })
  ]
},

/* ───────────────────────── 4. xⁿ IMPAIR ───────────────────────── */
{
  id: "xn-impair", titre: "4. xⁿ avec n impair", semaine: "Semaine 3",
  theorie: `
<h3>Mise en situation : le volume du cube</h3>
<p>Un cube de côté c a pour volume <b>V(c) = c³</b>. Seule la partie c ≥ 0 a du sens physiquement.</p>
<h3>Les fonctions x³, x⁵, x⁷</h3>
<ul><li>Toutes passent par (−1 ; −1), (0 ; 0) et (1 ; 1).</li>
<li>Elles sont symétriques par rapport à l'origine (fonctions <b>impaires</b>).</li>
<li>Elles sont toujours <b>croissantes</b> et changent de concavité en 0 : c'est un <b>point d'inflexion</b> (P.I.).</li></ul>
<div class="encadre">racine : x = 0 · dom f = ℝ · im f = ℝ<br>Signe : − 0 + · croissante sur ℝ, P.I. en (0 ; 0)</div>`,
  labo: {
    texte: "Compare x³, x⁵ et xⁿ. Observe le point d'inflexion en 0.",
    params: [{ id: "n", label: "n (impair)", min: 3, max: 11, step: 2, val: 7 }],
    vue: [-2, 2, -4, 4],
    courbes: p => [{ f: x => x ** 3, coul: C[0], nom: "x³" }, { f: x => x ** 5, coul: C[2], nom: "x⁵" },
                   { f: x => x ** p.n, coul: C[1], nom: "x^" + p.n, epais: 3 }],
    info: p => `(−2)^${p.n} = ${(-2) ** p.n} : le signe est conservé car n est impair.`
  },
  exercices: [
    () => { const c = R(2, 9);
      return { niv: "A", q: `Volume d'un cube de ${c} cm de côté ?`, type: "num", rep: [c ** 3], corr: `V = ${c}³ = <b>${c ** 3} cm³</b>` }; },
    () => { const c = R(2, 10);
      return { niv: "T", q: `Un cube a un volume de ${c ** 3} cm³. Longueur du côté ?`, type: "num", rep: [c], corr: `c = ∛${c ** 3} = <b>${c}</b> cm` }; },
    () => { const x = R(2, 4), n = [3, 5][R(0, 1)];
      return { niv: "A", q: `Calcule (−${x})^${n}`, type: "num", rep: [(-x) ** n], corr: `n est impair : le signe reste. <b>${(-x) ** n}</b>` }; },
    () => ({ niv: "C", q: "Quel est l'ensemble image de f(x) = x⁵ ?", type: "choix",
      options: ["ℝ", "ℝ⁺", "ℝ⁻", "ℝ₀"], rep: 0, corr: "Une puissance impaire prend toutes les valeurs réelles : <b>ℝ</b>." }),
    () => ({ niv: "C", q: "Comment appelle-t-on le point (0 ; 0) de x³, où la courbe change de concavité ?", type: "choix",
      options: ["un minimum", "un maximum", "un point d'inflexion", "une asymptote"], rep: 2, corr: "C'est un <b>point d'inflexion</b>." })
  ]
},

/* ───────────────────────── 5. 1/xⁿ ───────────────────────── */
{
  id: "inverse", titre: "5. 1/xⁿ : les hyperboles", semaine: "Semaine 4",
  theorie: `
<p>Rappel : 1/aⁿ = a⁻ⁿ, donc 1/x = x⁻¹ est aussi une fonction puissance (exposant négatif).</p>
<h3>n impair : 1/x, 1/x³, 1/x⁵</h3>
<p>Le graphique s'appelle une <b>hyperbole</b>. Deux branches, symétriques par rapport à l'origine.</p>
<div class="encadre">pas de racine · dom f = ℝ₀ · im f = ℝ₀<br>Signe : − ∄ + · décroissante sur ]−∞ ; 0[ et sur ]0 ; +∞[</div>
<h3>n pair : 1/x², 1/x⁴, 1/x⁸</h3>
<p>Deux branches au-dessus de l'axe Ox, symétriques par rapport à Oy.</p>
<div class="encadre">pas de racine · dom f = ℝ₀ · im f = ℝ₀⁺<br>Signe : + ∄ + · croissante sur ]−∞ ; 0[, décroissante sur ]0 ; +∞[</div>
<p>On ne peut jamais diviser par 0 : x = 0 est <b>exclu du domaine</b> (∄ = n'existe pas).
La courbe s'approche des axes sans les toucher : ce sont des <b>asymptotes</b>.</p>`,
  labo: {
    texte: "Fais varier n : pair ou impair, la forme change complètement.",
    params: [{ id: "n", label: "n", min: 1, max: 8, step: 1, val: 1 }],
    vue: [-4, 4, -4, 4],
    courbes: p => [{ f: x => 1 / x ** p.n, coul: C[1], nom: "1/x^" + p.n, epais: 3 }],
    info: p => p.n % 2 ? "n impair : branches dans les quadrants I et III, im f = ℝ₀." : "n pair : branches dans les quadrants I et II, im f = ℝ₀⁺."
  },
  exercices: [
    () => { const x = [2, 4, 5, 10][R(0, 3)];
      return { niv: "A", q: `f(x) = 1/x. Calcule f(${x}) (en décimal).`, type: "num", rep: [1 / x], corr: `f(${x}) = 1/${x} = <b>${1 / x}</b>` }; },
    () => { const x = R(2, 4);
      return { niv: "A", q: `f(x) = 1/x². Calcule f(−${x}) (fraction ou décimal).`, type: "num", rep: [1 / (x * x)],
        corr: `f(−${x}) = 1/(−${x})² = <b>1/${x * x}</b>` }; },
    () => ({ niv: "C", q: "Quel est le domaine de f(x) = 1/x³ ?", type: "choix", options: ["ℝ", "ℝ⁺", "ℝ₀", "ℝ₀⁺"], rep: 2,
      corr: "On ne divise pas par 0 : <b>dom f = ℝ₀</b>." }),
    () => ({ niv: "C", q: "Quel est l'ensemble image de f(x) = 1/x⁴ ?", type: "choix", options: ["ℝ", "ℝ₀", "ℝ⁺", "ℝ₀⁺"], rep: 3,
      corr: "Toujours strictement positive : <b>im f = ℝ₀⁺</b>." }),
    () => { const T = [0.2, 0.5, 2, 4, 10][R(0, 4)];
      return { niv: "T", q: `La fréquence vaut f = 1/T. Si la période T = ${String(T).replace(".", ",")} s, que vaut f (Hz) ?`, type: "num",
        rep: [1 / T], corr: `f = 1/${String(T).replace(".", ",")} = <b>${String(1 / T).replace(".", ",")} Hz</b>` }; }
  ]
},

/* ───────────────────────── 6. RACINES ───────────────────────── */
{
  id: "racines", titre: "6. √x et ∛x", semaine: "Semaine 5",
  theorie: `
<p>Rappel : <sup>m</sup>√(aᵖ) = a<sup>p/m</sup>. Donc √x = x<sup>1/2</sup> et ∛x = x<sup>1/3</sup>.</p>
<h3>f(x) = √x</h3>
<div class="encadre">racine : x = 0 · dom f = ℝ⁺ · im f = ℝ⁺ · croissante sur ℝ⁺</div>
<p>√x est la <b>réciproque</b> de x² sur ℝ⁺ : sa courbe est le symétrique de celle de x² (partie droite) par rapport à la droite y = x.</p>
<h3>f(x) = ∛x</h3>
<div class="encadre">racine : x = 0 · dom f = ℝ · im f = ℝ · croissante, P.I. en (0 ; 0)</div>
<p>∛x est la réciproque de x³ : on peut prendre la racine cubique d'un nombre négatif (∛−8 = −2).</p>`,
  labo: {
    texte: "Compare une puissance et sa racine : elles sont symétriques par rapport à y = x.",
    params: [{ id: "n", label: "Choix (2 : x² et √x · 3 : x³ et ∛x)", min: 2, max: 3, step: 1, val: 2 }],
    vue: [-4, 4, -4, 4],
    courbes: p => p.n === 2
      ? [{ f: x => x * x, coul: C[0], nom: "x²" }, { f: x => (x >= 0 ? Math.sqrt(x) : NaN), coul: C[1], nom: "√x", epais: 3 }, { f: x => x, coul: "#b8bec9", nom: "y = x", tirets: true }]
      : [{ f: x => x ** 3, coul: C[0], nom: "x³" }, { f: x => Math.cbrt(x), coul: C[1], nom: "∛x", epais: 3 }, { f: x => x, coul: "#b8bec9", nom: "y = x", tirets: true }],
    info: p => p.n === 2 ? "√x n'existe pas pour x < 0." : "∛x existe partout : ∛(−8) = −2."
  },
  exercices: [
    () => { const a = R(2, 12);
      return { niv: "A", q: `Calcule √${a * a}`, type: "num", rep: [a], corr: `${a}² = ${a * a}, donc <b>${a}</b>` }; },
    () => { const a = R(2, 5);
      return { niv: "A", q: `Calcule ∛(−${a ** 3})`, type: "num", rep: [-a], corr: `(−${a})³ = −${a ** 3}, donc <b>−${a}</b>` }; },
    () => ({ niv: "C", q: "Domaine de f(x) = √x ?", type: "choix", options: ["ℝ", "ℝ⁺", "ℝ₀", "ℝ⁻"], rep: 1,
      corr: "Pas de racine carrée d'un nombre négatif : <b>ℝ⁺</b>." }),
    () => { const a = R(2, 5), b = R(1, 3);
      return { niv: "A", q: `Écris ${a}<sup>${b}/${b + 1}</sup> avec un radical : <sup>m</sup>√(aᵖ). Quelle est la valeur de m ?`, type: "num",
        rep: [b + 1], corr: `a<sup>p/m</sup> = <sup>m</sup>√(aᵖ) → m = <b>${b + 1}</b>` }; },
    () => ({ niv: "C", q: "Vrai ou faux : si 1 < x² < 4 alors 1 < x < 2", type: "choix", options: ["Vrai", "Faux"], rep: 1,
      corr: "Faux : x peut aussi être négatif. Correction : <b>1 < |x| < 2</b>, soit −2 < x < −1 ou 1 < x < 2." })
  ]
},

/* ───────────────────────── 7. ESSENTIEL + EXERCICES ───────────────────────── */
{
  id: "essentiel", titre: "7. L'essentiel et exercices", semaine: "Semaines 5–6",
  theorie: `
<table class="t"><tr><th>Fonction</th><th>Racine</th><th>Domaine</th><th>Image</th><th>Signe</th><th>Variation</th></tr>
<tr><td>xⁿ, n pair</td><td>0</td><td>ℝ</td><td>ℝ⁺</td><td>+ 0 +</td><td>↘ min ↗</td></tr>
<tr><td>xⁿ, n impair</td><td>0</td><td>ℝ</td><td>ℝ</td><td>− 0 +</td><td>↗ P.I. ↗</td></tr>
<tr><td>1/xⁿ, n impair</td><td>aucune</td><td>ℝ₀</td><td>ℝ₀</td><td>− ∄ +</td><td>↘ ∄ ↘</td></tr>
<tr><td>1/xⁿ, n pair</td><td>aucune</td><td>ℝ₀</td><td>ℝ₀⁺</td><td>+ ∄ +</td><td>↗ ∄ ↘</td></tr>
<tr><td>√x</td><td>0</td><td>ℝ⁺</td><td>ℝ⁺</td><td>∄ 0 +</td><td>↗</td></tr>
<tr><td>∛x</td><td>0</td><td>ℝ</td><td>ℝ</td><td>− 0 +</td><td>↗ P.I. ↗</td></tr></table>
<h3>Résoudre une équation avec une puissance</h3>
<ol><li>Isoler la puissance : xⁿ = a</li>
<li>n impair : une seule solution x = <sup>n</sup>√a</li>
<li>n pair : a &gt; 0 → deux solutions ±<sup>n</sup>√a ; a = 0 → x = 0 ; a &lt; 0 → pas de solution</li></ol>
<div class="encadre">Exemple : (x − 3)² = 36 ⇔ x − 3 = ±6 ⇔ x = 9 ou x = −3</div>`,
  labo: {
    texte: "Résous graphiquement xⁿ = a : les solutions sont les abscisses des intersections.",
    params: [{ id: "n", label: "n", min: 2, max: 5, step: 1, val: 2 }, { id: "a", label: "a", min: -8, max: 8, step: 1, val: 4 }],
    vue: [-4, 4, -9, 9],
    courbes: p => [{ f: x => x ** p.n, coul: C[0], nom: "x^" + p.n }, { f: () => p.a, coul: C[1], nom: "y = a", epais: 3 }],
    info: p => { if (p.n % 2) return `Une solution : x = ${Math.cbrt ? (Math.sign(p.a) * Math.abs(p.a) ** (1 / p.n)).toFixed(3) : ""}`;
      if (p.a < 0) return "Pas de solution : une puissance paire n'est jamais négative.";
      if (p.a === 0) return "Une solution : x = 0";
      const r = (p.a ** (1 / p.n)).toFixed(3); return `Deux solutions : x = −${r} et x = ${r}`; }
  },
  exercices: [
    () => { const s = R(1, 9), k = R(1, 6);
      return { niv: "A", q: `Résous (x − ${k})² = ${s * s} (sépare les solutions par « ; »)`, type: "liste", rep: [k - s, k + s],
        corr: `x − ${k} = ±${s} → x = <b>${k - s} ; ${k + s}</b>` }; },
    () => { const a = R(2, 5), b = R(1, 20);
      return { niv: "A", q: `Résous −${b} + x³ = ${a ** 3 - b}`, type: "num", rep: [a], corr: `x³ = ${a ** 3} → x = <b>${a}</b>` }; },
    () => { const a = R(2, 6);
      return { niv: "A", q: `Résous x² + ${a * a} = 0. Combien de solutions ?`, type: "num", rep: [0],
        corr: `x² = −${a * a} &lt; 0 : <b>0 solution</b> (un carré n'est jamais négatif).` }; },
    () => { const a = R(2, 4);
      return { niv: "A", q: `Résous x³ + ${a ** 3} = 0`, type: "num", rep: [-a], corr: `x³ = −${a ** 3} → x = <b>−${a}</b>` }; },
    () => { const t = R(0, 3), f = ["x⁴", "x³", "1/x²", "√x"], s = ["+ 0 +", "− 0 +", "+ ∄ +", "∄ 0 +"];
      return { niv: "C", q: `Tableau de signes de f(x) = ${f[t]} (autour de 0) ?`, type: "choix", options: s, rep: t, corr: `<b>${s[t]}</b>` }; },
    () => { const a = R(1, 4), b = a * a * 4;
      return { niv: "A", q: `Résous 4x² − ${b} = 0 (sépare par « ; »)`, type: "liste", rep: [-a, a], corr: `x² = ${a * a} → x = <b>−${a} ; ${a}</b>` }; },
    () => { const L = [["x²", x => x * x], ["x³", x => x ** 3], ["1/x", x => 1 / x], ["1/x²", x => 1 / (x * x)], ["√x", x => (x >= 0 ? Math.sqrt(x) : NaN)], ["∛x", x => Math.cbrt(x)]],
        t = R(0, 5);
      return { niv: "C", q: "Quelle fonction de référence correspond à ce graphique ?", type: "choix", graphe: { f: L[t][1], vue: [-3, 3, -3, 3] },
        options: L.map(l => l[0]), rep: t, corr: `C'est <b>${L[t][0]}</b>.` }; },
    () => { const a = [-2, -1, 2][R(0, 2)], n = R(2, 3);
      return { niv: "C", q: `Ce graphique est de la forme a·x^n. Le coefficient a est-il positif ou négatif ? (n = ${n})`, type: "choix",
        graphe: { f: x => a * x ** n, vue: [-3, 3, -6, 6] }, options: ["positif", "négatif"], rep: a > 0 ? 0 : 1,
        corr: n === 2 ? `Concavité vers le ${a > 0 ? "haut" : "bas"} → a <b>${a > 0 ? "positif" : "négatif"}</b>.` : `Courbe ${a > 0 ? "croissante" : "décroissante"} → a <b>${a > 0 ? "positif" : "négatif"}</b>.` }; },
  ]
},

/* ───────────────────────── 8. TRANSFERT ───────────────────────── */
{
  id: "transfert", titre: "8. Problèmes de transfert", semaine: "Semaines 7–8",
  theorie: `
<h3>La démarche en 5 étapes</h3>
<ol><li><b>Schématiser</b> la situation et nommer l'inconnue x.</li>
<li><b>Exprimer</b> la grandeur à optimiser en fonction de x (une formule).</li>
<li><b>Délimiter</b> les valeurs de x qui ont du sens (longueur positive, etc.).</li>
<li><b>Tableau de valeurs + graphique</b> avec une échelle adaptée.</li>
<li><b>Lire</b> le maximum ou le minimum et répondre avec une unité.</li></ol>
<div class="encadre"><b>Exemple de la boîte :</b> un carré de côté L, on découpe un carré de côté x dans chaque coin et on plie.
Base : (L − 2x)², hauteur : x → V(x) = x(L − 2x)², avec 0 &lt; x &lt; L/2.</div>
<p><b>Lien avec l'informatique :</b> chercher un maximum par balayage, c'est exactement ce que ferait une boucle :
on calcule V(x) pour x = 0 ; 0,5 ; 1 ; … et on garde la plus grande valeur.</p>`,
  labo: {
    texte: "La boîte sans couvercle : carton de côté L. Bouge x et cherche le volume maximal.",
    params: [{ id: "L", label: "Côté du carton L (dm)", min: 6, max: 20, step: 1, val: 12 }, { id: "x", label: "Découpe x (dm)", min: 0, max: 10, step: 0.25, val: 1 }],
    vue: p => [0, p.L / 2, 0, (2 * p.L ** 3) / 27 * 1.15],
    courbes: p => [{ f: x => (x >= 0 && x <= p.L / 2 ? x * (p.L - 2 * x) ** 2 : NaN), coul: C[0], nom: "V(x) = x(L − 2x)²", epais: 3 }],
    point: p => (p.x <= p.L / 2 ? [p.x, p.x * (p.L - 2 * p.x) ** 2] : null),
    info: p => { if (p.x > p.L / 2) return "x trop grand : il ne reste plus de carton !";
      return `V(${p.x}) = ${(p.x * (p.L - 2 * p.x) ** 2).toFixed(2)} dm³ · Maximum théorique en x = L/6 = ${(p.L / 6).toFixed(2)} dm`; }
  },
  exercices: [
    () => { const L = R(6, 15) * 2, x = R(1, Math.floor(L / 2) - 1);
      return { niv: "T", q: `Boîte : carton carré de ${L} cm, découpe x = ${x} cm. Calcule le volume (cm³).`, type: "num",
        rep: [x * (L - 2 * x) ** 2], corr: `V = ${x} · (${L} − ${2 * x})² = ${x} · ${(L - 2 * x) ** 2} = <b>${x * (L - 2 * x) ** 2} cm³</b>` }; },
    () => { const L = R(2, 6) * 6;
      return { niv: "T", q: `Boîte : carton de ${L} cm. Quelle découpe x donne le volume maximal ? (balaye de 1 en 1)`, type: "num",
        rep: [L / 6], corr: `En testant V(x) = x(${L} − 2x)², le maximum est en x = L/6 = <b>${L / 6} cm</b>.` }; },
    () => { const p = R(2, 9) * 10, cu = R(3, 8) * 5, f = R(2, 9) * 100, q = R(10, 60);
      return { niv: "T", q: `Montres : prix de vente ${p} €, coût ${cu} € par montre + ${f} € de frais fixes. Bénéfice pour ${q} montres ?`,
        type: "num", rep: [p * q - cu * q - f], corr: `B = ${p}·${q} − (${cu}·${q} + ${f}) = <b>${p * q - cu * q - f} €</b>` }; },
    () => { const A = [4, 9, 16, 25, 36][R(0, 4)], s = Math.sqrt(A);
      return { niv: "T", q: `Un rectangle a une aire de ${A} m². Quelle longueur donne le périmètre minimum ?`, type: "num", rep: [s],
        corr: `P(L) = 2L + 2·${A}/L. Le minimum est atteint pour un carré : L = √${A} = <b>${s} m</b>.` }; },
    () => { const U = [1.5, 3, 4.5, 6, 9, 12][R(0, 5)];
      return { niv: "T", q: `Pile : P = U²/R avec R = 1 Ω. Calcule P (W) pour U = ${String(U).replace(".", ",")} V.`, type: "num",
        rep: [U * U], corr: `P = ${String(U).replace(".", ",")}² / 1 = <b>${String(U * U).replace(".", ",")} W</b>` }; },
    () => { const L = R(3, 8) * 6;
      return { niv: "T", q: `💻 Défi code (JavaScript) : écris une boucle qui teste x de 0 à ${L / 2} par pas de 0,5 et renvoie (return) le x qui donne le plus grand volume V(x) = x·(${L} − 2x)².`,
        type: "code", modele: `let meilleurX = 0, meilleurV = 0;\nfor (let x = 0; x <= ${L / 2}; x += 0.5) {\n  const V = /* à compléter */;\n  // garder le meilleur\n}\nreturn meilleurX;`,
        test: f => Math.abs(f() - L / 6) < 0.01,
        corr: `<pre>let meilleurX = 0, meilleurV = 0;\nfor (let x = 0; x <= ${L / 2}; x += 0.5) {\n  const V = x * (${L} - 2*x) ** 2;\n  if (V > meilleurV) { meilleurV = V; meilleurX = x; }\n}\nreturn meilleurX;  // → ${L / 6}</pre>` }; },
    () => { const n = R(2, 5);
      return { niv: "A", q: `💻 Défi code : complète pour renvoyer un tableau de valeurs de x^${n} pour x = −3, −2, …, 3 (7 nombres).`,
        type: "code", modele: "const t = [];\nfor (let x = -3; x <= 3; x++) {\n  t.push(/* à compléter */);\n}\nreturn t;",
        test: f => { const t = f(); return Array.isArray(t) && t.length === 7 && t.every((v, i) => v === (i - 3) ** n); },
        corr: `<pre>t.push(x ** ${n});</pre>Résultat : ${[-3, -2, -1, 0, 1, 2, 3].map(x => x ** n).join(" ; ")}` }; },
  ]
}
      ]
    }]
  }]
};
