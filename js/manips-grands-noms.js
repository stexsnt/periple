"use strict";
/* Périple — manipulations des dix escales de grands noms (escales-grands-noms-1.js et -2.js).
   Chargé après manips.js. Mêmes conventions : un widget de questionnaire f(zone) renvoie { reveler() } (WIDGETS_QUIZ) ;
   une manipulation à objectif f(zone, ok) appelle ok(étoiles) quand l'objectif est atteint (MANIPS). */

const nbFr = (x, d = 2) => { const v = +x.toFixed(d); return (Object.is(v, -0) ? 0 : v).toLocaleString("fr-FR", { maximumFractionDigits: d }).replace("-", "−"); };
const curseur = (id, nom, min, max, pas, val) => `<label class="curseur"><span>${nom} <output id="${id}-v"></output></span><input type="range" id="${id}" min="${min}" max="${max}" step="${pas}" value="${val}"></label>`;

/* ---------- Hypatie : couper un cône double par un plan ---------- */
function widgetCone(z) {
  const T = Math.tan(Math.PI / 3), H = 1, D = -0.35;   // côté du cône à 60° ; le plan pivote autour du point (D ; H), hors de l'axe
  z.innerHTML = `<div class="mcarte cone"><div class="mcol"><p class="mtitre">Vu de profil</p><div class="cone-profil"></div></div><div class="mcol"><p class="mtitre">La courbe, vue de face</p><div class="cone-courbe"></div></div>
    <div class="mcol large">${curseur("co-a", "Inclinaison du plan :", 0, 90, 5, 0)}<p class="metat court" id="co-nom" aria-live="polite"></p></div></div>`;
  const maj = () => {
    const deg = +$("#co-a", z).value, a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
    const S = 62, X = x => 130 + x * S, Y = v => 130 - v * S * 0.8, L = 5;
    $("#co-a-v", z).textContent = deg + "°";
    $(".cone-profil", z).innerHTML = `<svg viewBox="0 0 260 260" role="img" aria-label="Cône double vu de profil, coupé par un plan incliné à ${deg} degrés"><g clip-path="url(#co-cl)"><path d="M${X(0)} ${Y(0)}L${X(2.4 / T)} ${Y(2.4)}H${X(-2.4 / T)}Z" class="nappe"/><path d="M${X(0)} ${Y(0)}L${X(2.4 / T)} ${Y(-2.4)}H${X(-2.4 / T)}Z" class="nappe"/><ellipse cx="${X(0)}" cy="${Y(2.4)}" rx="${2.4 / T * S}" ry="9" class="bord"/><ellipse cx="${X(0)}" cy="${Y(-2.4)}" rx="${2.4 / T * S}" ry="9" class="bord"/></g>
      <path d="M${X(D - L * c)} ${Y(H - L * s)}L${X(D + L * c)} ${Y(H + L * s)}" class="plan"/></svg>`;
    // Dans le plan : u le long de la pente, w en travers. w² = (H + u sin)²/T² − (D + u cos)²
    const w2 = u => ((H + u * s) / T) ** 2 - (D + u * c) ** 2, ferme = deg < 60;
    let u0 = -3.4, u1 = 4.6;
    if (ferme) { const A = s * s / (T * T) - c * c, B = 2 * (H * s / (T * T) - D * c), C = H * H / (T * T) - D * D, r = Math.sqrt(B * B - 4 * A * C); const r1 = (-B + r) / (2 * A), r2 = (-B - r) / (2 * A); u0 = Math.min(r1, r2); u1 = Math.max(r1, r2); }
    else if (deg > 60) { const A = s * s / (T * T) - c * c, B = 2 * (H * s / (T * T) - D * c), C = H * H / (T * T) - D * D, r = Math.sqrt(B * B - 4 * A * C), bas = (-B - r) / (2 * A), haut = (-B + r) / (2 * A), marge = 1.6 + 0.35 * (haut - bas); u0 = bas - marge; u1 = haut + marge; }
    const m = (u0 + u1) / 2, E = Math.max(1.6, (u1 - u0) * (ferme ? 1.12 : 1)), k = 240 / E, PX = w => 130 + w * k, PY = u => 130 - (u - m) * k;
    let morceaux = [], cour = [];
    const N = 700; for (let j = 0; j <= N; j++) { const u = u0 + (u1 - u0) * j / N, v = w2(u); if (v >= -1e-9) cour.push([u, Math.sqrt(Math.max(0, v))]); else if (cour.length) { morceaux.push(cour); cour = []; } } if (cour.length) morceaux.push(cour);
    const d = morceaux.map(p => { const haut = p.map(([u, w]) => `${PX(w).toFixed(1)} ${PY(u).toFixed(1)}`), bas = p.map(([u, w]) => `${PX(-w).toFixed(1)} ${PY(u).toFixed(1)}`); const bas1 = Math.abs(p[0][1]) * k < 14, haut1 = Math.abs(p[p.length - 1][1]) * k < 14;
      return bas1 && haut1 ? `M${haut.join("L")}L${bas.reverse().join("L")}Z` : bas1 ? `M${haut.reverse().join("L")}L${bas.join("L")}` : `M${haut.join("L")}L${bas.reverse().join("L")}`; }).join("");
    const nom = deg === 0 ? "Un cercle : le plan est parallèle à la base." : deg < 60 ? "Une ellipse : la courbe se referme." : deg === 60 ? "Une parabole : une seule branche, qui ne se referme pas." : "Une hyperbole : deux branches, une dans chaque cornet.";
    $(".cone-courbe", z).innerHTML = `<svg viewBox="0 0 260 260" role="img" aria-label="${nom}"><path d="${d}" class="section"/></svg>`;
    $("#co-nom", z).textContent = nom;
  };
  $("#co-a", z).oninput = maj; maj(); return { reveler() {} };
}

/* ---------- Descartes : le produit de deux segments est un segment ---------- */
function widgetSegments(z) {
  z.innerHTML = `<div class="mcarte"><div class="mcol"><div class="seg-fig"></div>${curseur("sg-a", "a = DB =", 0.5, 4, 0.5, 1.5)}${curseur("sg-b", "b = DC =", 0.5, 3, 0.5, 2)}
    <p class="metat court" id="sg-r" aria-live="polite"></p></div></div>`;
  const maj = () => {
    const a = +$("#sg-a", z).value, b = +$("#sg-b", z).value, e = a * b, k = Math.min(100, 400 / a, 440 / Math.max(e, b)), al = 0.62;
    const D = [24, 236], P = r => [D[0] + r * k, D[1]], Q = r => [D[0] + r * k * Math.cos(al), D[1] - r * k * Math.sin(al)];
    // La seconde demi-droite ne doit pas sortir de la figure : on réduit l'échelle si besoin.
    const h = Math.max(e, b) * k * Math.sin(al), f = h > 205 ? 205 / h : 1, p = r => { const q = P(r * f); return q; }, q = r => Q(r * f), pt = v => v.map(x => x.toFixed(1)).join(" ");
    const B = p(a), A = p(1), C = q(b), E = q(e), proche = Math.abs(a - 1) * k * f < 22;
    $("#sg-a-v", z).textContent = nbFr(a); $("#sg-b-v", z).textContent = nbFr(b);
    $(".seg-fig", z).innerHTML = `<svg viewBox="0 0 480 270" role="img" aria-label="Deux demi-droites issues de D. DA vaut 1, DB vaut ${nbFr(a)}, DC vaut ${nbFr(b)}, et la parallèle à (AC) passant par B donne DE égal à ${nbFr(e)}."><path d="M${pt(D)}H470M${pt(D)}L${D[0] + 440 * Math.cos(al)} ${D[1] - 440 * Math.sin(al)}" class="axe"/>
      <path d="M${pt(D)}L${pt(E)}" class="produit"/><path d="M${pt(D)}L${pt(A)}" class="unite"/><path d="M${pt(A)}L${pt(C)}" class="para un"/><path d="M${pt(B)}L${pt(E)}" class="para deux"/>
      ${[["D", D, -10, 18], ["A", A, 0, a === 1 ? 34 : 18], ["B", B, 0, 18], ["C", C, -10, -8], ["E", E, -10, Math.abs(e - b) * k * f < 16 && a !== 1 ? 18 : a === 1 ? -26 : -8]].map(([n, v, dx, dy]) => `<circle cx="${v[0]}" cy="${v[1]}" r="4.5" class="pt"/><text x="${v[0] + dx}" y="${v[1] + dy}" class="cote">${n}</text>`).join("")}</svg>`;
    $("#sg-r", z).innerHTML = `DA = 1, DB = ${nbFr(a)}, DC = ${nbFr(b)} : on lit <b>DE = ${nbFr(e)}</b>.`;
  };
  $("#sg-a", z).oninput = maj; $("#sg-b", z).oninput = maj; maj(); return { reveler() {} };
}

/* ---------- Leibniz : une somme qui s'effondre ---------- */
function widgetTelescope(z) {
  let n = 1;
  z.innerHTML = `<div class="mcarte"><div class="mcol"><div class="tele-fig"></div>
    <div class="actions"><button class="btn" id="te-1">Ajouter 1 terme</button><button class="btn secondaire" id="te-10">+ 10</button><button class="btn secondaire" id="te-100">+ 100</button><button class="btn secondaire" id="te-0">Recommencer</button></div>
    <table class="donnees mtable"><thead><tr><th>Rang</th><th>Terme</th><th>Différence</th><th>Somme</th><th>Manque</th></tr></thead><tbody></tbody></table></div></div>`;
  const maj = () => {
    const X = v => 10 + v * 250, som = k => 2 - 2 / (k + 1); let g = "";
    for (let k = 1; k <= Math.min(n, 60); k++) g += `<rect x="${X(som(k - 1))}" y="14" width="${Math.max(0.4, 250 * (som(k) - som(k - 1)))}" height="42" class="t${k % 2}"/>`;
    $(".tele-fig", z).innerHTML = `<svg viewBox="0 0 520 88" role="img" aria-label="Après ${n} termes, la somme vaut ${nbFr(som(n), 4)}"><rect x="10" y="14" width="500" height="42" class="vide"/>${g}${n > 60 ? `<rect x="${X(som(60))}" y="14" width="${X(som(n)) - X(som(60))}" height="42" class="t1"/>` : ""}${[0, 0.5, 1, 1.5, 2].map(v => `<path d="M${X(v)} 58v6" class="axe"/><text x="${X(v)}" y="78" class="gradu">${nbFr(v)}</text>`).join("")}</svg>`;
    const lignes = []; for (let k = Math.max(1, n - 4); k <= n; k++) lignes.push(k);
    $("tbody", z).innerHTML = lignes.map(k => `<tr class="${k === n ? "ici" : ""}"><td>${k}</td><td>${k === 1 ? "1" : "1/" + (k * (k + 1) / 2)}</td><td>2/${k} − 2/${k + 1}</td><td>${nbFr(som(k), 4)}</td><td>${nbFr(2 / (k + 1), 4)}</td></tr>`).join("");
    ["#te-1", "#te-10", "#te-100"].forEach(b => { $(b, z).disabled = n >= 2000; });
  };
  $("#te-1", z).onclick = () => { n++; maj(); }; $("#te-10", z).onclick = () => { n += 10; maj(); }; $("#te-100", z).onclick = () => { n += 100; maj(); }; $("#te-0", z).onclick = () => { n = 1; maj(); };
  maj(); return { reveler() {} };
}

/* ---------- Bernoulli : cent séries de tirages dans l'urne ---------- */
function widgetUrne(z) {
  const TAILLES = [10, 100, 1000, 5000], P = 0.6, bilan = {}; let n = 10;
  z.innerHTML = `<div class="mcarte"><div class="mcol"><div class="actions" role="group" aria-label="Nombre de tirages par série">${TAILLES.map(t => `<button class="btn secondaire cas" data-n="${t}">${t.toLocaleString("fr-FR")} tirages</button>`).join("")}</div>
    <div class="urne-fig"></div><div class="actions"><button class="btn" id="ur-go">Lancer 100 séries</button></div>
    <p class="metat court" id="ur-r" aria-live="polite">Choisis une taille de série, puis lance.</p>
    <table class="donnees mtable"><thead><tr><th>Tirages par série</th><th>Séries dans la bande, dernier lancer</th></tr></thead><tbody></tbody></table></div></div>`;
  const X = f => 20 + f * 480;
  const dessin = fr => {
    const tas = {}; const pts = (fr || []).map(f => { const c = Math.round(X(f) / 7) * 7; tas[c] = (tas[c] || 0) + 1; return [fr.length && n >= 100 ? c : X(f), tas[c]]; }), hMax = Math.max(1, ...Object.values(tas)), pas = Math.min(8, 150 / hMax);
    $(".urne-fig", z).innerHTML = `<svg viewBox="0 0 520 200" role="img" aria-label="Fréquences de cailloux blancs des 100 séries"><rect x="${X(0.58)}" y="8" width="${X(0.62) - X(0.58)}" height="162" class="bande"/><path d="M20 170H500" class="axe"/>${[0, 0.2, 0.4, 0.6, 0.8, 1].map(v => `<path d="M${X(v)} 170v5" class="axe"/><text x="${X(v)}" y="190" class="gradu">${nbFr(v)}</text>`).join("")}${pts.map(([x, k]) => `<circle cx="${x.toFixed(1)}" cy="${(170 - pas * (k - 0.5)).toFixed(1)}" r="3" class="pt"/>`).join("")}</svg>`;
  };
  const table = () => { $("tbody", z).innerHTML = TAILLES.map(t => `<tr class="${t === n ? "ici" : ""}"><td>${t.toLocaleString("fr-FR")}</td><td>${bilan[t] === undefined ? "à essayer" : bilan[t] + " sur 100"}</td></tr>`).join(""); $$(".cas", z).forEach(b => b.setAttribute("aria-pressed", +b.dataset.n === n)); };
  $$(".cas", z).forEach(b => b.onclick = () => { n = +b.dataset.n; dessin(); table(); $("#ur-r", z).textContent = `Séries de ${n.toLocaleString("fr-FR")} tirages : lance pour voir.`; });
  $("#ur-go", z).onclick = () => {
    const blancs = Array.from({ length: 100 }, () => { let b = 0; for (let k = 0; k < n; k++) if (Math.random() < P) b++; return b; });
    const dans = blancs.filter(b => Math.abs(b * 50 - 30 * n) <= n).length;   // |b/n − 0,6| ≤ 0,02, en entiers
    bilan[n] = dans; dessin(blancs.map(b => b / n)); table();
    $("#ur-r", z).textContent = `${dans} séries sur 100 ont une fréquence entre 0,58 et 0,62. La plus basse : ${nbFr(Math.min(...blancs) / n, 3)} ; la plus haute : ${nbFr(Math.max(...blancs) / n, 3)}.`;
  };
  dessin(); table(); return { reveler() {} };
}

/* ---------- Bayes : mille personnes passent un test ---------- */
function widgetDepistage(z) {
  const PARTS = [1, 5, 10, 30, 50];
  z.innerHTML = `<div class="mcarte"><div class="mcol"><p class="mtitre">Proportion de malades dans la population</p><div class="actions" role="group" aria-label="Proportion de malades">${PARTS.map(p => `<button class="btn secondaire cas" data-p="${p}">${p} %</button>`).join("")}</div>
    <div class="dep-fig"></div>
    <table class="donnees mtable"><thead><tr><th></th><th>Test positif</th><th>Test négatif</th><th>Total</th></tr></thead><tbody></tbody></table>
    <p class="archi-legende dep-leg"><span class="vp">malade, test positif</span><span class="fn">malade, test négatif</span><span class="fp">saine, test positif</span><span class="vn">saine, test négatif</span></p></div></div>`;
  const maj = p => {
    const m = 10 * p, vp = Math.round(0.9 * m), s = 1000 - m, fp = Math.round(0.09 * s), cl = k => k < vp ? "vp" : k < m ? "fn" : k < m + fp ? "fp" : "vn";
    $(".dep-fig", z).innerHTML = `<svg viewBox="0 0 500 250" role="img" aria-label="${m} malades dont ${vp} positifs, ${s} personnes saines dont ${fp} positives">${Array.from({ length: 1000 }, (_, k) => `<circle cx="${5 + 10 * Math.floor(k / 25)}" cy="${5 + 10 * (k % 25)}" r="3.6" class="${cl(k)}"/>`).join("")}</svg>`.replace("0 0 500 250", "0 0 400 250");
    $("tbody", z).innerHTML = `<tr><th>Malades</th><td>${vp}</td><td>${m - vp}</td><td>${m}</td></tr><tr><th>Personnes saines</th><td>${fp}</td><td>${s - fp}</td><td>${s}</td></tr>`;
    $$(".cas", z).forEach(b => b.setAttribute("aria-pressed", +b.dataset.p === p));
  };
  $$(".cas", z).forEach(b => b.onclick = () => maj(+b.dataset.p)); maj(1); return { reveler() {} };
}

/* ---------- Bayes : retrouver la position du trait caché ---------- */
function manipTable(z, ok) {
  let trait = 0.12 + 0.76 * Math.random(), g = 0, d = 0, faux = 0, fini = false;
  z.innerHTML = `<div class="mcarte"><div class="mcol"><div class="table-fig"></div>
    <div class="actions"><button class="btn" id="tb-1">Lancer une boule</button><button class="btn" id="tb-10">Lancer 10 boules</button></div>
    <p class="metat" id="tb-r" aria-live="polite">Aucune boule lancée : le trait peut être n'importe où.</p>
    ${curseur("tb-c", "Je place le trait à", 0, 1, 0.01, 0.5)}<div class="actions"><button class="btn secondaire" id="tb-ok">Vérifier ma position</button></div></div></div>`;
  const X = x => 20 + 480 * x;
  const maj = () => {
    const n = g + d, dens = Array.from({ length: 121 }, (_, k) => { const x = k / 120; return n === 0 ? 0 : (g ? g * Math.log(Math.max(x, 1e-9)) : 0) + (d ? d * Math.log(Math.max(1 - x, 1e-9)) : 0); }), M = Math.max(...dens), c = +$("#tb-c", z).value;
    const h = n === 0 ? 40 : 110;
    $("#tb-c-v", z).textContent = nbFr(c);
    $(".table-fig", z).innerHTML = `<svg viewBox="0 0 520 170" role="img" aria-label="Positions plausibles du trait après ${n} boules"><path d="M20 140${dens.map((v, k) => `L${X(k / 120).toFixed(1)} ${(140 - h * Math.exp(v - M)).toFixed(1)}`).join("")}L500 140Z" class="plausible"/><path d="M20 140H500" class="axe"/>${[0, 0.25, 0.5, 0.75, 1].map(v => `<path d="M${X(v)} 140v5" class="axe"/><text x="${X(v)}" y="160" class="gradu">${nbFr(v)}</text>`).join("")}<path d="M${X(c)} 12V140" class="mon-trait"/>${fini ? `<path d="M${X(trait)} 12V140" class="vrai-trait"/>` : ""}</svg>`;
  };
  const lancer = k => { for (let j = 0; j < k; j++) if (Math.random() < trait) g++; else d++; $("#tb-r", z).textContent = `${g + d} boule${g + d > 1 ? "s" : ""} : ${g} à gauche du trait, ${d} à droite.`; maj(); };
  $("#tb-1", z).onclick = () => lancer(1); $("#tb-10", z).onclick = () => lancer(10); $("#tb-c", z).oninput = maj;
  $("#tb-ok", z).onclick = () => {
    if (fini) return; const n = g + d;
    if (n < 10) { $("#tb-r", z).textContent = `${n} boule${n > 1 ? "s" : ""} seulement : lances-en au moins 10 avant de te prononcer.`; return; }
    if (Math.abs(+$("#tb-c", z).value - trait) < 0.08) { fini = true; $("#tb-r", z).textContent = `Bien placé : le trait était à ${nbFr(trait)}. Observé : ${g} boules à gauche sur ${n}, soit ${nbFr(g / n)}.`; $$("button, input", z).forEach(b => { b.disabled = true; }); maj(); ok(faux === 0 ? 3 : faux <= 2 ? 2 : 1); }
    else { faux++; $("#tb-r", z).textContent = `Pas tout à fait. Sur ${n} boules, ${g} sont à gauche du trait. Lance d'autres boules, puis demande-toi quelle position rend ce résultat le plus naturel.`; }
  };
  maj();
}

/* ---------- Sophie Germain : restes des puissances p-ièmes modulo 2p + 1 ---------- */
function widgetResidus(z) {
  const PREM = [2, 3, 5, 7, 11, 13], premier = n => { for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return n > 1; };
  z.innerHTML = `<div class="mcarte"><div class="mcol"><div class="actions" role="group" aria-label="Choix de p">${PREM.map(p => `<button class="btn secondaire cas" data-p="${p}">p = ${p}</button>`).join("")}</div>
    <p class="metat court" id="rs-q" aria-live="polite"></p><div class="residus" tabindex="0" role="group" aria-label="Restes des puissances"></div><p class="muet" id="rs-n"></p></div></div>`;
  const maj = p => {
    const q = 2 * p + 1, r = Array.from({ length: q }, (_, x) => { let y = 1; for (let k = 0; k < p; k++) y = y * x % q; return y; }), dif = [...new Set(r)].sort((a, b) => a - b);
    $("#rs-q", z).innerHTML = `p = ${p}, q = 2 × ${p} + 1 = ${q}, qui ${premier(q) ? "est premier" : "n'est pas premier"}.`;
    $(".residus", z).innerHTML = `<table class="donnees"><tbody><tr><th>x</th>${r.map((_, x) => `<td>${x}</td>`).join("")}</tr><tr><th>reste de x<sup>${p}</sup></th>${r.map(v => `<td class="${v === 0 ? "r0" : v === 1 ? "r1" : v === q - 1 ? "rm" : "rx"}">${v}</td>`).join("")}</tr></tbody></table>`;
    $("#rs-n", z).textContent = dif.length > 6 ? `${dif.length} restes différents.` : `${dif.length} restes différents : ${dif.join(", ")}.${premier(q) ? ` Et ${q - 1} = ${q} − 1 se comporte comme −1.` : ""}`;
    $$(".cas", z).forEach(b => b.setAttribute("aria-pressed", +b.dataset.p === p));
  };
  $$(".cas", z).forEach(b => b.onclick = () => maj(+b.dataset.p)); maj(3); return { reveler() {} };
}

/* ---------- Lovelace et Babbage : la machine à différences ---------- */
function widgetDifferences(z) {
  const F = [["n² + n + 41", 41, 2, 2], ["n²", 0, 1, 2], ["3n² − n + 1", 1, 2, 6]]; let lignes = [];
  z.innerHTML = `<div class="mcarte"><div class="mcol"><div class="actions" role="group" aria-label="Choix de la formule">${F.map((f, k) => `<button class="btn secondaire cas" data-k="${k}">${f[0]}</button>`).join("")}</div>
    <table class="donnees mtable diff-t"><thead><tr><th>n</th><th>Valeur</th><th>1<sup>re</sup> différence</th><th>2<sup>de</sup> différence</th></tr></thead><tbody></tbody></table>
    <div class="actions"><button class="btn" id="di-t">Un tour de manivelle</button><button class="btn secondaire" id="di-10">10 tours</button></div><p class="metat court" id="di-r" aria-live="polite"></p></div></div>`;
  const maj = () => {
    const L = lignes.length - 1, u = lignes[L];
    $("tbody", z).innerHTML = lignes.slice(-6).map(l => `<tr class="${l === u ? "ici" : ""}"><td>${l[0]}</td><td>${nbFr(l[1])}</td><td>${l[2]}</td><td>${l[3]}</td></tr>`).join("");
    $("#di-r", z).textContent = L === 0 ? "Les trois roues sont réglées. Tourne la manivelle." : `Dernier tour : ${nbFr(lignes[L - 1][1])} + ${lignes[L - 1][2]} = ${nbFr(u[1])}, puis ${lignes[L - 1][2]} + ${u[3]} = ${u[2]}.`;
    $("#di-t", z).disabled = $("#di-10", z).disabled = L >= 100;
  };
  const tour = () => { const [n, v, a, b] = lignes[lignes.length - 1]; lignes.push([n + 1, v + a, a + b, b]); };
  const init = k => { lignes = [[0, F[k][1], F[k][2], F[k][3]]]; $$(".cas", z).forEach((b, j) => b.setAttribute("aria-pressed", j === k)); maj(); };
  $("#di-t", z).onclick = () => { tour(); maj(); }; $("#di-10", z).onclick = () => { for (let k = 0; k < 10; k++) tour(); maj(); };
  $$(".cas", z).forEach(b => b.onclick = () => init(+b.dataset.k)); init(0); return { reveler() {} };
}

/* ---------- Kovalevskaïa : une solution construite coefficient par coefficient ---------- */
function widgetSerie(z) {
  let eq = 0, n = 0;
  const FACT = [1]; for (let k = 1; k <= 12; k++) FACT[k] = FACT[k - 1] * k;
  const EXP = "⁰¹²³⁴⁵⁶⁷⁸⁹", puis = k => k === 0 ? "1" : k === 1 ? "x" : "x" + String(k).split("").map(c => EXP[+c]).join("");
  const coef = k => eq === 0 ? 1 / FACT[k] : k === 0 ? 0 : FACT[k - 1], ecr = k => eq === 0 ? (k < 2 ? "1" : "1/" + nbFr(FACT[k])) : nbFr(coef(k));
  z.innerHTML = `<div class="mcarte"><div class="mcol"><div class="actions" role="group" aria-label="Choix de l'équation"><button class="btn secondaire cas" data-k="0">y′ = y, y(0) = 1</button><button class="btn secondaire cas" data-k="1">x²y′ = y − x</button></div>
    <div class="serie-fig"></div><div class="actions"><button class="btn" id="se-p">Ajouter un terme</button><button class="btn secondaire" id="se-0">Recommencer</button></div>
    <table class="donnees mtable"><thead><tr><th>Terme</th><th>Coefficient</th><th id="se-t"></th></tr></thead><tbody></tbody></table><p class="muet" id="se-l"></p></div></div>`;
  const maj = () => {
    const x0 = eq === 0 ? 1 : 0.5, som = (x, m) => { let s = 0; for (let k = 0; k <= m; k++) s += coef(k) * x ** k; return s; }, deb = eq === 0 ? 0 : 1;
    const [xa, xb, ya, yb] = eq === 0 ? [-2.2, 2.2, -1.5, 8] : [0, 0.8, 0, 8], X = x => 34 + (x - xa) / (xb - xa) * 470, Y = y => 236 - (y - ya) / (yb - ya) * 222;
    const trace = f => { let d = "", leve = true; for (let k = 0; k <= 160; k++) { const x = xa + (xb - xa) * k / 160, y = f(x); if (y > yb + 1 || y < ya - 1) { leve = true; continue; } d += `${leve ? "M" : "L"}${X(x).toFixed(1)} ${Y(y).toFixed(1)}`; leve = false; } return d; };
    const grad = eq === 0 ? [-2, -1, 1, 2] : [0.2, 0.4, 0.6, 0.8];
    $(".serie-fig", z).innerHTML = `<svg viewBox="0 0 520 262" role="img" aria-label="Courbe de la somme des termes jusqu'à ${puis(n)}"><defs><clipPath id="se-cl"><rect x="30" y="8" width="480" height="232"/></clipPath></defs><path d="M30 ${Y(0)}H510M${X(0)} 8V240" class="axe"/>${grad.map(v => `<path d="M${X(v)} ${Y(0) - 3}v6" class="axe"/><text x="${X(v)}" y="${Y(0) + 17}" class="gradu">${nbFr(v)}</text>`).join("")}${[2, 4, 6].map(v => `<path d="M${X(0) - 3} ${Y(v)}h6" class="axe"/><text x="${X(0) - 12}" y="${Y(v) + 4}" class="gradu">${v}</text>`).join("")}
      <g clip-path="url(#se-cl)">${eq === 0 ? `<path d="${trace(Math.exp)}" class="exacte"/>` : ""}<path d="${trace(x => som(x, n))}" class="approche"/></g></svg>`;
    $("#se-t", z).textContent = `Somme en x = ${eq === 0 ? "1" : "1/2"}`;
    const rangs = []; for (let k = Math.max(deb, n - 5); k <= n; k++) rangs.push(k);
    $("tbody", z).innerHTML = rangs.map(k => `<tr class="${k === n ? "ici" : ""}"><td>${puis(k)}</td><td>${ecr(k)}</td><td>${eq === 0 ? chiffresSurs(som(x0, k), Math.E, 6) : nbFr(som(x0, k), 3)}</td></tr>`).join("");
    $("#se-l", z).textContent = eq === 0 ? "En pointillés : la solution exacte, l'exponentielle. En gras : les chiffres déjà exacts de e." : "Aucune courbe exacte à montrer : la somme de tous les termes n'existe pour aucun x non nul.";
    $("#se-p", z).disabled = n >= 12; $$(".cas", z).forEach((b, j) => b.setAttribute("aria-pressed", j === eq));
  };
  $("#se-p", z).onclick = () => { n++; maj(); }; $("#se-0", z).onclick = () => { n = eq; maj(); };
  $$(".cas", z).forEach(b => b.onclick = () => { eq = +b.dataset.k; n = eq; maj(); }); maj(); return { reveler() {} };
}

/* ---------- Noether : quelles grandeurs restent constantes ? ---------- */
function widgetNoether(z) {
  // Chaque scène : état initial, force, énergie de position ; intégration de Verlet à petits pas, masse 1.
  const SC = [
    { nom: "La balle", T: 2, e: [0, 0, 4, 10], a: () => [0, -10], V: (x, y) => 10 * y, vue: [-0.5, 8.7, -0.6, 5.6], txt: "Pesanteur constante, dirigée vers le bas." },
    { nom: "La planète", T: 12, e: [1, 0, 0, 1.2], a: (x, y) => { const r = Math.hypot(x, y); return [-x / r ** 3, -y / r ** 3]; }, V: (x, y) => -1 / Math.hypot(x, y), vue: [-2.9, 1.4, -1.9, 1.9], txt: "Attraction vers l'étoile, au centre, plus forte quand on s'approche.", etoile: true },
    { nom: "La pesanteur qui change", T: 1.48, e: [0, 0, 4, 10], a: (x, y, t) => [0, -10 * (1 + t)], V: (x, y, t) => 10 * (1 + t) * y, vue: [-0.5, 6.5, -2, 4.6], txt: "Un monde imaginaire : la pesanteur augmente avec le temps." },
  ];
  z.innerHTML = `<div class="mcarte"><div class="mcol"><div class="actions" role="group" aria-label="Choix de l'expérience">${SC.map((s, k) => `<button class="btn secondaire cas" data-k="${k}">${s.nom}</button>`).join("")}</div>
    <p class="muet" id="no-t"></p><div class="noe-fig"></div><table class="donnees mtable noe-t"><thead><tr><th>Instant</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr></thead><tbody></tbody></table></div></div>`;
  const maj = i => {
    const s = SC[i], N = 4000, h = s.T / N; let [x, y, u, v] = s.e, t = 0, [ax, ay] = s.a(x, y, t); const tr = [[x, y]], pts = [];
    const noter = () => pts.push([u, v, x * v - y * u, (u * u + v * v) / 2 + s.V(x, y, t), x, y]); noter();
    for (let k = 1; k <= N; k++) { x += u * h + ax * h * h / 2; y += v * h + ay * h * h / 2; t = k * h; const [bx, by] = s.a(x, y, t); u += (ax + bx) * h / 2; v += (ay + by) * h / 2; ax = bx; ay = by; if (k % 40 === 0) tr.push([x, y]); if (k % (N / 4) === 0) noter(); }
    const [xa, xb, ya, yb] = s.vue, k = Math.min(500 / (xb - xa), 250 / (yb - ya)), W = (xb - xa) * k, H = (yb - ya) * k, X = q => (q - xa) * k, Y = q => H - (q - ya) * k;
    $("#no-t", z).textContent = s.txt;
    $(".noe-fig", z).innerHTML = `<svg viewBox="0 0 ${W.toFixed(0)} ${H.toFixed(0)}" role="img" aria-label="${s.nom} : trajet et cinq positions numérotées">${s.etoile ? `<circle cx="${X(0)}" cy="${Y(0)}" r="11" class="etoile"/>` : `<path d="M0 ${Y(0)}H${W}" class="axe"/>`}<path d="M${tr.map(([a, b]) => `${X(a).toFixed(1)} ${Y(b).toFixed(1)}`).join("L")}" class="trajet"/>${pts.map((p, j) => `<circle cx="${X(p[4])}" cy="${Y(p[5])}" r="11" class="pos"/><text x="${X(p[4])}" y="${Y(p[5]) + 5}" class="cc">${j + 1}</text>`).join("")}</svg>`;
    $("tbody", z).innerHTML = [["Vitesse horizontale", 0], ["Vitesse verticale", 1], ["Moment de rotation", 2], ["Énergie", 3]].map(([n, j]) => `<tr><th>${n}</th>${pts.map(p => `<td>${nbFr(p[j], i === 1 ? 2 : 1)}</td>`).join("")}</tr>`).join("");
    $$(".cas", z).forEach((b, j) => b.setAttribute("aria-pressed", j === i));
  };
  $$(".cas", z).forEach(b => b.onclick = () => maj(+b.dataset.k)); maj(0); return { reveler() {} };
}

/* ---------- Gödel : un petit système formel, et un nombre hors d'atteinte ---------- */
function manipSysteme(z, ok) {
  let n = 1, suite = [1], coups6 = 0, valide = false; const vus = new Set();
  z.innerHTML = `<div class="mcarte"><div class="mcol"><p class="sys-n" aria-live="polite"></p><p class="sys-suite"></p>
    <div class="actions"><button class="btn" id="sy-d">Doubler</button><button class="btn" id="sy-r">Retirer 3</button><button class="btn secondaire" id="sy-0">Repartir de 1</button></div>
    <ul class="sys-buts"><li data-b="5">Démontrer 5</li><li data-b="7">Démontrer 7</li><li data-b="6">Démontrer 6</li></ul>
    <p class="metat" id="sy-m" aria-live="polite"></p><div class="actions"><button class="btn secondaire" id="sy-x" disabled>Je pense que 6 est impossible</button></div></div></div>`;
  const maj = m => {
    if (n === 5 || n === 7) vus.add(n);
    $(".sys-n", z).textContent = nbFr(n); $(".sys-suite", z).textContent = suite.slice(-9).map(x => nbFr(x)).join(" → ");
    $$(".sys-buts li", z).forEach(l => l.classList.toggle("ok", vus.has(+l.dataset.b)));
    const pret = vus.has(5) && vus.has(7) && coups6 >= 8;
    $("#sy-d", z).disabled = n > 2000; $("#sy-r", z).disabled = n <= 3; $("#sy-x", z).disabled = !pret || valide;
    $("#sy-m", z).textContent = m || (!vus.has(5) ? "Cherche d'abord comment arriver à 5." : !vus.has(7) ? "5 est démontré. Cherche maintenant 7." : pret ? "Toujours pas de 6. Continue si tu veux, ou prononce-toi." : `5 et 7 sont démontrés. Cherche 6 : encore ${8 - coups6} coup${8 - coups6 > 1 ? "s" : ""} au moins avant de te prononcer.`);
  };
  const coup = v => { if (vus.has(5) && vus.has(7)) coups6++; n = v; suite.push(n); maj(); };
  $("#sy-d", z).onclick = () => coup(2 * n); $("#sy-r", z).onclick = () => coup(n - 3); $("#sy-0", z).onclick = () => { n = 1; suite = [1]; maj(); };
  $("#sy-x", z).onclick = () => { if (valide) return; valide = true; maj("Tu as raison : 6 est hors d'atteinte."); ok(3); };
  maj();
}

/* ---------- Gödel : le numéro d'une formule ---------- */
function widgetCodage(z) {
  const S = { "0": 1, "=": 2, "+": 3, "s": 4 }, P = [2, 3, 5, 7, 11], E = "⁰¹²³⁴"; let f = ["0", "=", "0"];
  z.innerHTML = `<div class="mcarte"><div class="mcol"><p class="sys-n" id="cg-f" aria-live="polite"></p>
    <div class="actions" role="group" aria-label="Ajouter un symbole">${Object.keys(S).map(s => `<button class="btn secondaire" data-s="${s}">${s} <span class="muet">(${S[s]})</span></button>`).join("")}<button class="btn secondaire" id="cg-x">Effacer le dernier</button></div>
    <table class="donnees mtable cg-t"><tbody></tbody></table><p class="metat court" id="cg-r" aria-live="polite"></p></div></div>`;
  const maj = () => {
    $("#cg-f", z).textContent = f.join("") || "…";
    $(".cg-t tbody", z).innerHTML = f.length ? `<tr><th>Symbole</th>${f.map(s => `<td>${s}</td>`).join("")}</tr><tr><th>Code</th>${f.map(s => `<td>${S[s]}</td>`).join("")}</tr><tr><th>Puissance</th>${f.map((s, k) => `<td>${P[k]}${E[S[s]]}</td>`).join("")}</tr>` : `<tr><td>Ajoute un symbole.</td></tr>`;
    $("#cg-r", z).textContent = f.length ? `Numéro : ${f.map((s, k) => P[k] ** S[s]).map(x => nbFr(x)).join(" × ")}${f.length > 1 ? " = " + nbFr(f.reduce((a, s, k) => a * P[k] ** S[s], 1)) : ""}` : "";
    $$("[data-s]", z).forEach(b => { b.disabled = f.length >= 5; }); $("#cg-x", z).disabled = !f.length;
  };
  $$("[data-s]", z).forEach(b => b.onclick = () => { f.push(b.dataset.s); maj(); }); $("#cg-x", z).onclick = () => { f.pop(); maj(); };
  maj(); return { reveler() {} };
}

Object.assign(WIDGETS_QUIZ, { cone: widgetCone, segments: widgetSegments, telescope: widgetTelescope, urne: widgetUrne, depistage: widgetDepistage, residus: widgetResidus, differences: widgetDifferences, serie: widgetSerie, noether: widgetNoether, codage: widgetCodage });
Object.assign(MANIPS, { table: manipTable, systeme: manipSysteme });

/* ---------- Vignettes de l'accueil ---------- */
Object.assign(VIGNETTES, {
  hypatie: `<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M60 60L24 14H96ZM60 60L24 106H96Z" class="v0"/><ellipse cx="60" cy="14" rx="36" ry="6" class="v0"/><ellipse cx="60" cy="106" rx="36" ry="6" class="v0"/><ellipse cx="56" cy="36" rx="24" ry="7" transform="rotate(-24 56 36)" class="v2"/></svg>`,
  descartes: `<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M12 100H110M12 100L96 16" class="v0"/><path d="M40 100L46 66M86 100L96 16" class="v1"/><circle cx="12" cy="100" r="4" class="vn"/><circle cx="40" cy="100" r="4" class="vn"/><circle cx="86" cy="100" r="4" class="vn"/><circle cx="46" cy="66" r="4" class="vn"/><circle cx="96" cy="16" r="4" class="vn"/></svg>`,
  leibniz: `<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M84 18C74 6 62 14 60 34L56 86C54 106 42 114 32 102" class="v1" style="stroke-width:5;stroke-linecap:round"/><path d="M76 60H108M76 76H98M76 92H90M14 28H44M22 44H44M30 60H44" class="v0"/></svg>`,
  bernoulli: `<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M34 34H86C104 56 100 104 78 106H42C20 104 16 56 34 34Z" class="v0"/><path d="M40 24H80V34H40Z" class="v1"/>${[[42, 92], [60, 94], [78, 92], [34, 76], [52, 78], [70, 78], [87, 76], [44, 62], [62, 63], [78, 62]].map(([x, y], k) => `<circle cx="${x}" cy="${y}" r="6.5" class="${k % 5 < 3 ? "v1" : "vn"}"/>`).join("")}</svg>`,
  bayes: `<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M10 96H110" class="v0"/><path d="M10 96C40 96 50 26 72 26C90 26 92 96 110 96Z" class="v2"/><path d="M72 14V106" class="v1"/><circle cx="26" cy="106" r="4" class="vn"/><circle cx="44" cy="106" r="4" class="vn"/><circle cx="58" cy="106" r="4" class="vn"/><circle cx="92" cy="106" r="4" class="vp"/></svg>`,
  germain: `<svg viewBox="0 0 120 120" aria-hidden="true"><rect x="12" y="12" width="96" height="96" class="v0"/><path d="M12 60C40 60 60 40 60 12M108 60C80 60 60 80 60 108M12 84C30 84 36 90 36 108M108 36C90 36 84 30 84 12" class="v1"/><path d="M36 12C36 40 40 48 60 60C80 72 84 80 84 108" class="v1"/><circle cx="60" cy="60" r="4" class="vn"/></svg>`,
  lovelace: `<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M22 10H98V110H22Z" class="v0"/><path d="M22 60H98" class="v1"/>${[[36, 24], [52, 24], [84, 24], [36, 40], [68, 40], [52, 76], [68, 76], [84, 92], [36, 92]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" class="vn"/>`).join("")}${[[68, 24], [52, 40], [84, 40], [36, 76], [84, 76], [52, 92], [68, 92]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" class="v0"/>`).join("")}</svg>`,
  kovalevskaia: `<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M60 110L26 56C36 40 84 40 94 56Z" class="v2"/><ellipse cx="60" cy="54" rx="35" ry="11" class="v0"/><path d="M60 54V18" class="v1" style="stroke-width:4"/><path d="M34 24A32 9 0 1 0 86 24" class="v0"/><path d="M86 24l-9 1 7 7z" class="vn"/></svg>`,
  noether: `<svg viewBox="0 0 120 120" aria-hidden="true"><ellipse cx="60" cy="60" rx="48" ry="32" class="v0"/><path d="M38 60L106.500 52A48 32 0 0 0 98 40.500Z" class="v2"/><path d="M38 60L14 50A48 32 0 0 0 16 73Z" class="v2"/><circle cx="38" cy="60" r="6" class="vn"/><circle cx="107" cy="54" r="4" class="vp"/></svg>`,
  godel: `<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="46" class="v0"/><path d="M60 14A46 46 0 0 1 60 106" class="v2"/><path d="M34 60C34 40 52 40 60 60C68 80 86 80 86 60C86 40 68 40 60 60C52 80 34 80 34 60Z" class="v1"/><circle cx="60" cy="60" r="3.500" class="vp"/></svg>`,
});
