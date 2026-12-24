/* PÉRIPLE — dix escales de grands noms, première partie : Hypatie, Descartes, Leibniz, Bernoulli, Bayes.
   La seconde partie (Germain, Lovelace, Kovalevskaïa, Noether, Gödel) est dans escales-grands-noms-2.js.
   Les escales sont rangées par époque dans GRANDS_NOMS ; l'assemblage se fait à la fin d'escales-modernes.js.
   Leurs manipulations sont dans manips-grands-noms.js. */

const GRANDS_NOMS = { ant: [], moy: [], mod: [], cont: [] };

/* ============================================================ Hypatie ============================================================ */
GRANDS_NOMS.ant.push({
  id: "hypatie", an: 400, date: "vers 400", lieu: "Alexandrie, Égypte", genre: "figure", niveau: "Dès la Seconde",
  titre: "Hypatie et les sections du cône", resume: "Relire les anciens pour les transmettre",
  accroche: "Un cône, un plan qui le coupe, et des courbes qu'on retrouvera dans le ciel. À Alexandrie, une savante commente le grand traité qui les décrit, six siècles après son auteur.",
  etapes: [
    { t: "quiz", titre: "Couper un cône", widget: "cone",
      intro: "Voici un cône double : deux cornets posés pointe contre pointe. Vus de profil, ses côtés font un angle de 60° avec l'horizontale. Incline le plan qui le coupe, de 0° (horizontal) à 90° (vertical), et observe la courbe obtenue.",
      questions: [
        { q: "Le plan est horizontal (0°). Quelle courbe obtient-on ?", choix: ["Un cercle", "Une ellipse allongée", "Une parabole", "Deux droites"], bon: 0, retours: [null, "L'ellipse s'allonge dès que le plan s'incline. À 0°, il est parallèle à la base.", "Il faut incliner le plan bien davantage.", "Il faudrait que le plan passe par la pointe du cône."], expl: "Parallèle à la base, le plan découpe un cercle. Dès qu'on l'incline un peu, le cercle s'étire : c'est une ellipse." },
        { q: "Pour quelle inclinaison exactement obtient-on une parabole ?", nombre: 60, unite: "degrés", retours: { "45": "À 45°, la courbe est encore fermée : c'est une ellipse.", "90": "Un plan vertical coupe les deux cornets : la courbe a deux branches.", "55": "À 55°, la courbe est très longue, mais elle se referme : c'est encore une ellipse.", "65": "À 65°, le plan coupe déjà le cornet du bas." }, sinon: "Cherche l'inclinaison où la courbe cesse de se refermer, sans couper encore l'autre cornet.", expl: "À 60°, le plan est parallèle au côté du cône. C'est la frontière entre les courbes qui se referment et celles qui ont deux branches : une seule inclinaison convient." },
        { q: "Au-delà de 60°, la courbe a…", choix: ["une seule branche, fermée", "deux branches séparées", "une seule branche, ouverte"], bon: 1, retours: ["Elle est fermée quand le plan est moins incliné que le côté du cône.", null, "C'est le cas de la parabole, à 60° exactement."], expl: "Le plan coupe les deux cornets, celui du haut et celui du bas. Les deux morceaux forment une seule courbe : l'hyperbole." },
        { q: "Une lampe à abat-jour rond est posée près d'un mur. Sa lumière sort en deux cônes d'axe vertical, vers le haut et vers le bas. Quelle courbe borde la lumière sur le mur ?", choix: ["Un cercle", "Une ellipse", "Une parabole", "Une hyperbole"], bon: 3, retours: ["C'est ce qu'on voit au plafond, qui est horizontal. Le mur, lui, est vertical.", "Il faudrait un plan moins incliné que le côté du cône.", "Il faudrait un mur incliné exactement comme le côté du cône.", null], expl: "Le mur est un plan vertical : il coupe les deux cônes, chacun donnant une branche. Regarde chez toi ce soir : c'est une hyperbole." },
      ] },
    { t: "lecon", titre: "Commenter, c'est transmettre",
      texte: `<p>Vers 200 av. J.-C., <strong>Apollonios de Perga</strong> consacre huit livres aux courbes que tu viens d'obtenir. C'est lui qui leur donne les noms d'ellipse, de parabole et d'hyperbole. Ses <em>Coniques</em> sont un sommet des mathématiques grecques, et un texte redoutable.</p>
<p>Six siècles plus tard, <strong>Hypatie</strong> enseigne la philosophie, l'astronomie et les mathématiques à Alexandrie. Elle est la fille de Théon, mathématicien lui aussi. Les sources anciennes citent d'elle un commentaire des <em>Coniques</em>, un commentaire de l'<em>Arithmétique</em> de Diophante et un travail sur des tables astronomiques. En tête d'un livre de Théon sur l'astronomie de Ptolémée, on lit que l'édition a été revue par « la philosophe Hypatie, ma fille ».</p>
<p>Que fait une commentatrice ? À cette époque, un livre n'existe que recopié à la main. À chaque copie, des erreurs s'ajoutent et des pages se perdent. Commenter, c'est comparer les copies, corriger, compléter les étapes sautées, ajouter des cas et des vérifications. Un traité que plus personne ne comprend n'est plus recopié, et disparaît. Les <em>Coniques</em> ont été sauvées en partie : quatre livres en grec, trois autres grâce à leur traduction en arabe. Le huitième est perdu.</p>
<p>Le détour en valait la peine. En 1609, Kepler reconnaît une ellipse dans l'orbite de Mars. Peu après, Galilée trouve une parabole dans le trajet d'un projectile. Ces courbes, étudiées pour elles-mêmes dix-huit siècles plus tôt, étaient prêtes.</p>
<aside class="contexte"><strong>Alexandrie, vers 400.</strong> La ville appartient à l'Empire romain d'Orient. Hypatie y a des élèves venus de loin ; les lettres de l'un d'eux, Synésios de Cyrène, disent son admiration. En 415, dans un conflit entre le préfet Oreste, qui la consulte, et l'évêque Cyrille, elle est assassinée par une foule. Un historien de son temps, Socrate de Constantinople, raconte le drame et le condamne.</aside>
<aside class="legende"><strong>Histoire ou légende ?</strong> Aucun texte signé d'Hypatie ne nous est parvenu : on discute encore pour savoir quels passages, dans les copies de Diophante, pourraient venir d'elle. On la montre souvent au milieu de la grande Bibliothèque, qui avait sans doute disparu bien avant sa naissance. Quant aux belles citations qu'on lui prête, elles ont été écrites au XX<sup>e</sup> siècle. Elle n'est pas non plus la première mathématicienne connue : Pappus cite une certaine Pandrosion, à Alexandrie déjà.</aside>` },
    { t: "tri", titre: "Trois courbes, partout",
      q: "Quelle courbe se cache dans chaque situation ?", categories: ["Ellipse", "Parabole", "Hyperbole"],
      items: [
        { txt: "L'orbite de la Terre autour du Soleil", cat: 0, expl: "Une ellipse, si peu allongée qu'elle ressemble à un cercle." },
        { txt: "Le trajet d'un ballon lancé, si l'on néglige l'air", cat: 1, expl: "Une parabole, comme Galilée l'a montré." },
        { txt: "La courbe d'équation y = 1/x", cat: 2, expl: "Elle a deux branches, une pour x > 0 et une pour x < 0." },
        { txt: "La surface de l'eau dans un verre cylindrique penché", cat: 0, expl: "Un plan incliné qui traverse un cylindre découpe une ellipse." },
        { txt: "La courbe d'équation y = x²", cat: 1, expl: "Une seule branche, qui ne se referme pas." },
        { txt: "Le bord de la lumière d'un abat-jour sur un mur", cat: 2, expl: "Le mur, vertical, coupe les deux cônes de lumière." },
      ], expl: "Une même famille de courbes, obtenue en coupant un cône, décrit des planètes, des ballons et des fonctions." },
    { t: "code", titre: "Partager un carré, avec Diophante", d: 2,
      caches: ["partage(4)", "partage(5)", "partage(1.5)"],
      enonce: `<p>Dans l'<em>Arithmétique</em>, commentée par Hypatie, Diophante demande de partager 16 en une somme de deux carrés. Avec des entiers, c'est impossible, sauf 16 = 4² + 0². Il accepte donc les fractions.</p><p>Son idée : appeler <span class="m">x</span> le premier nombre et prendre pour le second <span class="m">m</span> × <span class="m">x</span> − 4, où <span class="m">m</span> est un nombre qu'il choisit. Le terme 16 se simplifie et il reste :</p><p class="formule"><span class="m">x</span> = <span class="frac"><span>8 × <span class="m">m</span></span><span><span class="m">m</span>² + 1</span></span></p><p>Écris la fonction <code>partage(m)</code> qui renvoie les deux nombres, <code>x</code> puis <code>m * x - 4</code>.</p>`,
      depart: `def partage(m):
    x = 0    # à remplacer
    y = m * x - 4
    return x, y
`,
      solution: `def partage(m):
    x = 8 * m / (m ** 2 + 1)
    y = m * x - 4
    return x, y
`,
      tests: [{ appels: [["partage(2)", "(3.2, 2.4)"], ["partage(3)", "(2.4, 3.2)"], ["partage(1)", "(4.0, 0.0)"]] }],
      indices: ["Le numérateur et le dénominateur sont des calculs : lequel des deux a besoin de parenthèses ?", "Comment écris-tu m² en Python ?"] },
    { t: "qcm", titre: "À quoi sert un commentaire ?",
      q: "Rien n'indique qu'Hypatie ait démontré un théorème nouveau. Pourquoi les historiens jugent-ils son travail important ?",
      choix: ["Parce qu'elle a inventé les coniques.", "Parce qu'un texte difficile ne survit que s'il est corrigé, expliqué et recopié.", "Parce qu'elle a écrit la version définitive des huit livres d'Apollonios."], bon: 1,
      retours: ["Apollonios les étudie six siècles avant elle, et d'autres avant lui.", null, "Le huitième livre est perdu, et les autres nous sont parvenus par plusieurs mains."],
      expl: "Avant l'imprimerie, une œuvre que l'on ne comprend plus disparaît en quelques copies. Transmettre est un travail mathématique : il faut comprendre pour corriger, et refaire les démonstrations pour les compléter." },
    { t: "quiz", titre: "À toi : ellipse, parabole et corde",
      intro: "Pour tracer une ellipse, un jardinier plante deux piquets et y attache les bouts d'une corde de 10 m. Il tend la corde avec un bâton et le fait glisser.",
      questions: [
        { q: "Le bâton est à 3 m du premier piquet. À quelle distance est-il du second ?", nombre: 7, unite: "m", retours: { "3": "Ce serait vrai seulement si la corde mesurait 6 m.", "13": "La corde ne mesure que 10 m en tout.", "5": "Il serait alors à égale distance des deux piquets." }, sinon: "La corde va du premier piquet au bâton, puis du bâton au second piquet.", expl: "3 + 7 = 10. Sur une ellipse, la somme des distances aux deux piquets, les foyers, est toujours la même." },
        { q: "Les piquets sont à 6 m l'un de l'autre. Le bâton est à égale distance des deux. À quelle distance est-il de la droite qui joint les piquets ?", nombre: 4, unite: "m", retours: { "5": "C'est la distance du bâton à chaque piquet. On cherche la hauteur du triangle.", "16": "C'est le carré de la distance.", "8": "Applique le théorème de Pythagore dans une moitié du triangle : le petit côté mesure 3." }, sinon: "Le bâton est à 5 m de chaque piquet, et le milieu des piquets est à 3 m de chacun. Pense au théorème de Pythagore.", expl: "5² − 3² = 25 − 9 = 16, donc 4 m." },
        { q: "Sur la parabole d'équation y = x²/4, on prend le point M(4 ; 4). Le foyer est F(0 ; 1). Combien vaut la distance FM ?", nombre: 5, retours: { "25": "C'est FM². Il reste une racine carrée à prendre.", "7": "Tu as ajouté 4 et 3. La distance se calcule avec le théorème de Pythagore.", "3": "C'est l'écart des ordonnées seulement." }, sinon: "Les abscisses diffèrent de 4 et les ordonnées de 3.", expl: "16 + 9 = 25, donc FM = 5. C'est aussi la distance de M à la droite d'équation y = −1 : cette égalité, vraie pour tous les points, définit la parabole." }] },
    { t: "lecon", synthese: true, titre: "Fiche de l'escale",
      texte: `<p><strong>Le problème.</strong> Quelles courbes obtient-on en coupant un cône par un plan ?</p>
<p><strong>La réponse.</strong> Tout dépend de l'inclinaison du plan : moins incliné que le côté du cône, il donne une ellipse (un cercle s'il est horizontal) ; parallèle au côté, une parabole ; plus incliné, une hyperbole à deux branches.</p>
<p><strong>Transmettre.</strong> Les commentaires d'Hypatie sur Apollonios et Diophante sont perdus sous leur forme d'origine, mais c'est ce travail de correction et d'explication qui a permis aux textes de survivre.</p>
<p><strong>Le contexte.</strong> Alexandrie, vers 400. Apollonios, <em>Coniques</em>, vers 200 av. J.-C. Kepler et l'ellipse de Mars, 1609.</p>
<p><strong>Je sais…</strong></p><ul class="je-sais"><li>reconnaître une ellipse, une parabole et une hyperbole</li><li>expliquer comment le plan de coupe les produit</li><li>dire ce qu'on sait d'Hypatie, et ce qu'on ne sait pas</li><li>expliquer le rôle des copies et des commentaires</li></ul>` },
  ] });

/* ============================================================ Descartes ============================================================ */
const FIG_RACINE_DESCARTES = `<figure class="figure"><svg viewBox="0 0 520 250" role="img" aria-label="Un demi-cercle dont le diamètre est formé d'un segment de longueur 1 et d'un segment de longueur a. À leur jonction s'élève une perpendiculaire de hauteur h.">
<g class="construction">
  <path d="M60 210A200 200 0 0 1 460 210" class="cercle"/>
  <path d="M60 210H460" class="rayon"/>
  <path d="M100 210V90" class="inscrit"/><path d="M260 210L100 90" class="rayon"/>
  <path d="M100 198h12v12" class="rayon"/>
  <text x="80" y="234" class="cote">1</text><text x="280" y="234" class="cote">a</text><text x="86" y="156" class="cote">h</text><text x="196" y="146" class="cote">rayon</text>
</g></svg><figcaption>Le diamètre du demi-cercle est formé de deux segments mis bout à bout, l'unité et <em>a</em>. À leur jonction, on élève une perpendiculaire.</figcaption></figure>`;

GRANDS_NOMS.mod.push({
  id: "descartes", an: 1637, date: "1637", lieu: "Leyde, Pays-Bas", genre: "methode", niveau: "Dès la Seconde",
  titre: "Descartes calcule avec des segments", resume: "L'algèbre entre dans la géométrie",
  accroche: "Multiplie deux longueurs, tu obtiens une aire. Multiplies-en quatre, tu n'obtiens rien. Descartes fait sauter ce verrou avec un théorème de collège.",
  etapes: [
    { t: "pari", titre: "Une longueur fois une longueur",
      q: "Un segment mesure 2, un autre mesure 3. En géométrie, que peut représenter leur produit ?",
      choix: ["L'aire d'un rectangle, forcément.", "Un segment, plus long que les deux autres.", "L'un ou l'autre, selon ce que l'on décide.", "Rien : on ne multiplie que des nombres."] },
    { t: "quiz", titre: "Multiplier avec une parallèle", widget: "segments",
      intro: "Descartes choisit un segment et décide qu'il vaut 1. Deux demi-droites partent de D. Sur la première, DA = 1 et DB = a. Sur la seconde, DC = b. Il joint A et C, puis trace par B la parallèle à (AC) : elle coupe la seconde demi-droite en E. Règle a et b, et lis la longueur DE.",
      questions: [
        { q: "Avec a = 2 et b = 3, combien vaut DE ?", nombre: 6, retours: { "5": "C'est la somme. Lis la longueur DE sur la figure.", "3": "C'est DC. E est plus loin sur la même demi-droite.", "1.5": "Tu as divisé 3 par 2. Vérifie que a = 2 et b = 3." }, sinon: "Règle a = 2 et b = 3, puis lis DE sous la figure.", expl: "DE = 6, c'est-à-dire 2 × 3. Le produit de deux segments est un segment." },
        { q: "Quel théorème assure que DE = a × b ?", choix: ["Le théorème de Pythagore", "Le théorème de Thalès", "Le théorème de l'angle inscrit"], bon: 1, retours: ["Il demande un angle droit, et la figure n'en a pas besoin.", null, "Il n'y a pas de cercle ici."], expl: "Les droites (AC) et (BE) sont parallèles, donc DE/DC = DB/DA, c'est-à-dire DE/b = a/1." },
        { q: "Avec a = 0,5 et b = 3, combien vaut DE ?", nombre: 1.5, retours: { "6": "Tu as multiplié par 2. Ici, a est plus petit que l'unité.", "3.5": "C'est la somme.", "2.5": "C'est la différence." }, sinon: "Règle a = 0,5 et b = 3, puis lis DE.", expl: "1,5 : quand a est plus petit que l'unité, le produit est plus court que b. Multiplier n'agrandit pas toujours." },
        { q: "On connaît DB = 2 et DE = 6. On trace (BE), puis par A la parallèle à (BE) : elle coupe la seconde demi-droite en C. Quelle opération vient-on de faire ?", choix: ["Une division", "Une soustraction", "Une racine carrée"], bon: 0, retours: [null, "Retirer 2 à 6 donnerait 4. Combien vaut DC ici ?", "La racine carrée demande un cercle : tu la verras plus loin."], expl: "DC = 6 ÷ 2 = 3. La même figure, lue dans l'autre sens, divise les segments." },
      ] },
    { t: "lecon", titre: "Un livre en français, sans nom d'auteur",
      texte: `<p>En juin 1637, à Leyde, l'imprimeur Jan Maire publie le <em>Discours de la méthode</em>. Le livre ne porte pas le nom de son auteur, <strong>René Descartes</strong>, un Français de quarante et un ans installé aux Pays-Bas. Il est écrit en français, et non dans le latin des savants. Trois essais l'accompagnent pour montrer ce que vaut la méthode : l'optique, les météores et <em>La Géométrie</em>.</p>
<p>Le verrou à faire sauter est ancien. Chez les Grecs, le produit de deux longueurs est une aire, celui de trois longueurs un volume. Celui de quatre longueurs n'est rien, puisqu'il n'y a pas de quatrième dimension. Impossible donc d'ajouter <span class="m">x</span>² et <span class="m">x</span> : on n'additionne pas une surface et une ligne.</p>
<p>Descartes choisit un segment et l'appelle <em>l'unité</em>. Avec la construction que tu viens de faire, un produit de segments redevient un segment. Alors <span class="m">x</span>², <span class="m">x</span>³ ou <span class="m">x</span>⁴ sont de simples longueurs, que l'on peut ajouter et comparer. Une relation entre deux longueurs <span class="m">x</span> et <span class="m">y</span> devient une équation, et une équation décrit une courbe.</p>
<p>Le livre fixe aussi une écriture qui est restée la nôtre : <span class="m">a</span>, <span class="m">b</span>, <span class="m">c</span> pour les quantités connues, <span class="m">x</span>, <span class="m">y</span>, <span class="m">z</span> pour les inconnues, et des exposants comme dans <span class="m">x</span>³.</p>
<aside class="contexte"><strong>Au même moment, à Toulouse.</strong> Pierre de Fermat a la même idée : une équation à deux inconnues représente une courbe. Son manuscrit circule à Paris en 1637, mais il n'est imprimé qu'en 1679, après sa mort. C'est surtout par <em>La Géométrie</em>, traduite en latin et longuement commentée par Frans van Schooten, que la méthode se répand. Newton l'apprendra dans cette traduction.</aside>
<aside class="legende"><strong>Histoire ou légende ?</strong> On raconte que Descartes, couché, aurait inventé les coordonnées en suivant une mouche au plafond : aucun texte de son temps n'en parle. On chercherait aussi en vain un « repère cartésien » dans son livre : il n'y a ni axes perpendiculaires tracés d'avance, ni coordonnées négatives. Ce repère a été mis au point par ses successeurs. « Je pense, donc je suis », en revanche, se trouve bien dans ce livre-là.</aside>` },
    { t: "code", titre: "La règle des signes", d: 2,
      caches: ["changements([1, -1, -1, 1])", "changements([-1, -2])", "changements([3])", "changements([-2, 5, -1, 4, -8])"],
      enonce: `<p>Dans <em>La Géométrie</em>, Descartes énonce une règle étonnante : une équation n'a jamais plus de solutions positives que de <strong>changements de signe</strong> entre ses coefficients.</p><p>Exemple : <span class="m">x</span>³ − 6<span class="m">x</span>² + 11<span class="m">x</span> − 6 = 0 a pour coefficients 1, −6, 11, −6. Le signe change trois fois, et l'équation a bien trois solutions positives : 1, 2 et 3.</p><p>Écris <code>changements(coefs)</code>, qui reçoit la liste des coefficients (aucun n'est nul) et renvoie le nombre de changements de signe entre voisins.</p>`,
      depart: `def changements(coefs):
    n = 0
    for i in range(len(coefs) - 1):
        # à compléter : coefs[i] et coefs[i + 1] sont-ils de signes contraires ?
        pass
    return n
`,
      solution: `def changements(coefs):
    n = 0
    for i in range(len(coefs) - 1):
        if coefs[i] * coefs[i + 1] < 0:
            n = n + 1
    return n
`,
      tests: [{ appels: [["changements([1, -6, 11, -6])", "3"], ["changements([1, 5, -6])", "1"], ["changements([1, 2, 3])", "0"], ["changements([2, -3, 1])", "2"]] }],
      indices: ["Que peux-tu dire du produit de deux nombres de signes contraires ?", "Que doit devenir n quand le signe change ?"] },
    { t: "qcm", titre: "Ce qui change en 1637",
      q: "Qu'apporte vraiment La Géométrie de Descartes ?",
      choix: ["La découverte des équations du second degré", "Un dictionnaire entre courbes et équations : on résout par le calcul ce que l'on cherchait à la règle et au compas", "Le quadrillage avec deux axes perpendiculaires gradués"], bon: 1,
      retours: ["Babylone et al-Khwarizmi les résolvaient déjà.", null, "Ce repère n'est pas dans le livre : il viendra plus tard."],
      expl: "Une question de géométrie devient un calcul, et un calcul se dessine. Tangente, intersection de deux courbes, distance : tout ce que tu fais avec un repère et des équations repose sur cette traduction." },
    { t: "quiz", titre: "À toi : une racine carrée à la règle et au compas",
      intro: "Descartes construit aussi les racines carrées. Il met bout à bout l'unité et un segment de longueur a, puis trace le demi-cercle qui a l'ensemble pour diamètre.",
      doc: FIG_RACINE_DESCARTES,
      questions: [
        { q: "On prend a = 9. Quel est le rayon du demi-cercle ?", nombre: 5, retours: { "10": "C'est le diamètre.", "4.5": "Le diamètre est formé de a et de l'unité.", "9": "C'est la longueur a." }, sinon: "Le diamètre mesure 1 + 9.", expl: "Le diamètre mesure 1 + 9 = 10, le rayon 5." },
        { q: "Toujours avec a = 9, quelle est la hauteur h de la perpendiculaire ?", nombre: 3, retours: { "9": "C'est h². Prends la racine carrée.", "4": "C'est la distance du centre au pied de la perpendiculaire.", "5": "C'est le rayon." }, sinon: "Le centre est à 5 du bord, donc à 4 du pied de la perpendiculaire. Utilise le théorème de Pythagore.", expl: "h² = 5² − 4² = 9, donc h = 3 : la racine carrée de 9. Dans tous les cas, h = √a." },
        { q: "Quelle longueur a faut-il prendre pour que h mesure 5 ?", nombre: 25, retours: { "10": "Le double de 5 n'est pas son carré.", "5": "On obtiendrait √5, environ 2,24.", "24": "Vérifie : √24 est un peu plus petit que 5." }, sinon: "La hauteur vaut √a. De quel nombre 5 est-il la racine carrée ?", expl: "√25 = 5. Le demi-cercle a alors pour diamètre 26 et pour rayon 13, et 13² − 12² = 25." },
        { q: "Combien de solutions positives, au plus, la règle des signes laisse-t-elle à x³ + 2x² + 5x − 8 = 0 ?", nombre: 1, retours: { "3": "3 est le degré. Compte les changements de signe.", "0": "Il y a un signe − dans la liste des coefficients." }, sinon: "Les coefficients sont 1, 2, 5 et −8. Combien de fois le signe change-t-il ?", expl: "Le signe ne change qu'entre 5 et −8. L'équation a donc au plus une solution positive, et c'est 1 : 1 + 2 + 5 − 8 = 0." }] },
    { t: "lecon", synthese: true, titre: "Fiche de l'escale",
      texte: `<p><strong>Le problème.</strong> Chez les Grecs, le produit de deux longueurs est une aire : on ne peut pas ajouter <span class="m">x</span>² et <span class="m">x</span>.</p>
<p><strong>L'idée.</strong> Choisir un segment unité. Avec le théorème de Thalès, le produit et le quotient de deux segments sont des segments ; avec un demi-cercle, la racine carrée aussi.</p>
<p><strong>La conséquence.</strong> Une courbe se décrit par une équation. Géométrie et algèbre se traduisent l'une dans l'autre.</p>
<p><strong>Le contexte.</strong> <em>La Géométrie</em>, essai joint au <em>Discours de la méthode</em>, Leyde, 1637. Fermat a la même idée au même moment.</p>
<p><strong>Je sais…</strong></p><ul class="je-sais"><li>construire le produit de deux segments avec une parallèle</li><li>construire √a avec un demi-cercle</li><li>compter les changements de signe d'une équation</li><li>dire ce qui est dans le livre de Descartes, et ce qui n'y est pas</li></ul>` },
  ] });

/* ============================================================ Leibniz ============================================================ */
GRANDS_NOMS.mod.push({
  id: "leibniz", an: 1672, date: "1672", lieu: "Paris", genre: "methode", niveau: "Dès la Seconde ; suites en Première, intégrales en Terminale",
  titre: "Leibniz et la somme qui s'effondre", resume: "Additionner une infinité de fractions",
  accroche: "Huygens met au défi un jeune diplomate allemand d'additionner une infinité de fractions. Sa ruse tient en une ligne, et elle le mènera au calcul intégral.",
  etapes: [
    { t: "pari", titre: "Une addition sans fin",
      q: "1 + 1/3 + 1/6 + 1/10 + 1/15 + … Les dénominateurs sont les nombres triangulaires : 1, puis 1 + 2, puis 1 + 2 + 3, etc. On ajoute sans jamais s'arrêter. Que devient la somme ?",
      choix: ["Elle finit par dépasser n'importe quel nombre.", "Elle se rapproche d'un nombre sans jamais le dépasser.", "Elle finit par ne plus bouger du tout.", "La question n'a pas de sens : on ne finit jamais l'addition."] },
    { t: "quiz", titre: "Remplacer chaque terme par une différence", widget: "telescope",
      intro: "Leibniz remarque que chaque fraction est une différence : 1 = 2/1 − 2/2, puis 1/3 = 2/2 − 2/3, puis 1/6 = 2/3 − 2/4… Ajoute les termes un par un. En bas, chaque morceau colorié est un terme ; la partie vide est ce qui manque pour arriver à 2.",
      questions: [
        { q: "Combien vaut la somme des 4 premiers termes, 1 + 1/3 + 1/6 + 1/10 ?", nombre: 1.6, retours: { "0.4": "C'est ce qui manque pour arriver à 2.", "1.5": "C'est la somme des 3 premiers termes.", "2": "La somme s'en approche, mais après 4 termes, elle en est encore loin." }, sinon: "Ajoute 4 termes dans l'outil et lis la somme.", expl: "1,6. Il manque 0,4, c'est-à-dire 2/5." },
        { q: "Le quatrième terme est 1/10. De quelle différence s'agit-il ?", choix: ["2/4 − 2/5", "2/9 − 2/10", "2/3 − 2/4", "1/4 − 1/5"], bon: 0, retours: [null, "C'est bien plus petit que 1/10. Regarde le rang du terme.", "C'est le troisième terme, 1/6.", "Cela vaut 1/20 : il manque un facteur 2."], expl: "2/4 − 2/5 = 10/20 − 8/20 = 2/20 = 1/10." },
        { q: "On écrit la somme avec ces différences : (2/1 − 2/2) + (2/2 − 2/3) + (2/3 − 2/4) + (2/4 − 2/5). Que reste-t-il après simplification ?", choix: ["2 − 2/5", "2/1 + 2/5", "2/5", "0"], bon: 0, retours: [null, "Le dernier terme porte un signe moins.", "Le premier terme, 2/1, ne se simplifie avec rien.", "Presque tout s'annule, mais pas le premier ni le dernier."], expl: "Chaque terme négatif est annulé par le suivant. Il ne reste que le premier et le dernier : la somme s'est effondrée. On parle de somme télescopique." },
        { q: "Au bout de combien de termes ne manque-t-il plus que 0,01 pour arriver à 2 ?", nombre: 199, unite: "termes", retours: { "200": "Après n termes, il manque 2/(n + 1), et non 2/n.", "100": "Il manque encore environ 0,02.", "99": "Il manque encore 0,02." }, sinon: "Après n termes, il manque 2/(n + 1). Quand cette fraction vaut-elle 0,01 ?", expl: "2/(n + 1) = 0,01 donne n + 1 = 200, donc n = 199. En allant assez loin, on s'approche de 2 autant qu'on veut : la somme infinie vaut 2." },
      ] },
    { t: "lecon", titre: "Sommes et différences",
      texte: `<p>Au printemps 1672, <strong>Gottfried Wilhelm Leibniz</strong> arrive à Paris. Il a vingt-cinq ans, une mission diplomatique, une formation de juriste et de philosophe, et peu de mathématiques. Il rencontre <strong>Christiaan Huygens</strong>, le savant le plus en vue de la ville, et lui parle d'une idée : quand on additionne des différences, presque tout s'annule. Huygens lui propose alors un test, la somme des inverses des nombres triangulaires. À la fin de l'année, Leibniz a la réponse : 2.</p>
<p>Il pousse l'idée plus loin. Si l'on connaît les différences d'une suite de nombres, il suffit de les additionner pour retrouver la suite. <em>Différence</em> et <em>somme</em> sont deux opérations contraires, comme la soustraction et l'addition. Que se passe-t-il si les nombres se suivent de façon continue, comme les points d'une courbe ?</p>
<p>Le 29 octobre 1675, il écrit dans ses notes un S allongé, ∫, première lettre de <em>summa</em>, « somme ». Bientôt vient la lettre <span class="m">d</span>, pour la différence. La somme des petites différences redonne la différence totale : l'intégrale de <span class="m">f</span>′ entre <span class="m">a</span> et <span class="m">b</span> vaut <span class="m">f</span>(<span class="m">b</span>) − <span class="m">f</span>(<span class="m">a</span>).</p>
<p>C'est le lien entre dérivée et intégrale, étudié en Terminale : la ruse de 1672, pour une infinité de termes infiniment petits. Leibniz publie son calcul en 1684. Ses notations, si commodes, sont toujours les nôtres.</p>
<aside class="contexte"><strong>Un esprit à tout faire.</strong> En 1673, Leibniz montre à Londres une machine capable de multiplier. En 1703, il explique à l'Académie des sciences de Paris comment calculer avec les seuls chiffres 0 et 1. Il correspond avec plus d'un millier de personnes, de la Chine à l'Angleterre.</aside>
<aside class="legende"><strong>Histoire ou légende ?</strong> Leibniz a-t-il copié Newton ? En 1712, la Royal Society de Londres le laisse entendre dans un rapport officiel… rédigé en grande partie par Newton lui-même, son président. Les manuscrits ont tranché : Newton a trouvé le premier, vers 1666, Leibniz a trouvé seul, dix ans plus tard, et a publié le premier. Et la somme de 1672 ? L'Italien Pietro Mengoli l'avait calculée en 1650. Leibniz l'ignorait.</aside>` },
    { t: "code", titre: "Vérifier avec une boucle", d: 1,
      caches: ["somme(2)", "somme(19)", "somme(199)"],
      enonce: `<p>Le terme de rang <span class="m">k</span> est l'inverse du nombre triangulaire de rang <span class="m">k</span> :</p><p class="formule"><span class="frac"><span>2</span><span><span class="m">k</span> × (<span class="m">k</span> + 1)</span></span></p><p>Écris <code>somme(n)</code>, qui additionne avec une boucle les <code>n</code> premiers termes et renvoie le résultat. Essaie ensuite de grandes valeurs de <code>n</code>.</p>`,
      depart: `def somme(n):
    s = 0
    for k in range(1, n + 1):
        # à compléter : ajouter à s le terme de rang k
        pass
    return s
`,
      solution: `def somme(n):
    s = 0
    for k in range(1, n + 1):
        s = s + 2 / (k * (k + 1))
    return s
`,
      tests: [{ appels: [["somme(1)", "1.0"], ["somme(4)", "1.6"], ["somme(9)", "1.8"], ["somme(99)", "1.98"]] }],
      requis: ["for"],
      indices: ["Pour k = 1, quel terme dois-tu obtenir ? Teste ta formule.", "Le dénominateur est un produit : Python le calcule-t-il bien en premier ?"] },
    { t: "qcm", titre: "Le compteur kilométrique",
      q: "Chaque soir pendant un mois, un conducteur note de combien de kilomètres son compteur a augmenté dans la journée. À la fin, il additionne toutes ces différences. Qu'obtient-il ?",
      choix: ["Le nombre affiché au compteur le dernier soir", "Le nombre affiché à la fin moins le nombre affiché au début", "Le nombre moyen de kilomètres par jour"], bon: 1,
      retours: ["Le compteur n'était pas à zéro le premier jour.", null, "Il faudrait diviser par le nombre de jours."],
      expl: "Tous les affichages intermédiaires s'annulent. C'est exactement ce que dit une intégrale : la somme des variations donne la variation totale." },
    { t: "quiz", titre: "À toi : d'autres sommes qui s'effondrent",
      questions: [
        { q: "Combien vaut 1/(1×2) + 1/(2×3) + 1/(3×4) + … + 1/(9×10) ?", nombre: 0.9, retours: { "1": "C'est la somme infinie. Ici, on s'arrête au neuvième terme.", "0.1": "C'est ce qui manque pour arriver à 1.", "1.8": "C'est le double : dans la somme de Leibniz, le numérateur était 2." }, sinon: "1/(1×2) = 1 − 1/2, 1/(2×3) = 1/2 − 1/3… Que reste-t-il après simplification ?", expl: "Il reste 1 − 1/10 = 0,9." },
        { q: "Les carrés sont 0, 1, 4, 9, 16… et leurs différences sont 1, 3, 5, 7… Combien vaut 1 + 3 + 5 + … + 19 ?", nombre: 100, retours: { "81": "C'est la somme des 9 premiers nombres impairs. 19 est le dixième.", "361": "C'est le carré de 19. Combien de nombres impairs as-tu ajoutés ?", "190": "C'est 10 × 19. Fais apparaître des différences de carrés." }, sinon: "19 = 100 − 81. Écris chaque nombre impair comme une différence de deux carrés.", expl: "(1 − 0) + (4 − 1) + (9 − 4) + … + (100 − 81) = 100 − 0 = 100." },
        { q: "2/(1×3) + 2/(3×5) + 2/(5×7) + … : on additionne sans fin. De quel nombre la somme s'approche-t-elle ?", nombre: 1, retours: { "2": "Vérifie le premier terme : 2/(1×3) = 1 − 1/3.", "0.5": "Le numérateur est 2, et 2/(1×3) est déjà plus grand que 0,5." }, sinon: "2/(1×3) = 1/1 − 1/3 et 2/(3×5) = 1/3 − 1/5. Que reste-t-il ?", expl: "Après n termes, il reste 1 − 1/(2n + 1), qui s'approche de 1." }] },
    { t: "lecon", synthese: true, titre: "Fiche de l'escale",
      texte: `<p><strong>Le problème.</strong> Additionner une infinité de fractions : 1 + 1/3 + 1/6 + 1/10 + …</p>
<p><strong>La ruse.</strong> Écrire chaque terme comme une différence. Dans la somme, tout s'annule sauf le début et la fin. Après <span class="m">n</span> termes : 2 − <span class="frac"><span>2</span><span><span class="m">n</span> + 1</span></span>, qui s'approche de 2.</p>
<p><strong>La suite.</strong> Somme et différence sont des opérations contraires. Pour des quantités continues, ce sont l'intégrale ∫ et la dérivée.</p>
<p><strong>Le contexte.</strong> Paris, 1672, défi de Huygens. Signe ∫ en 1675, publication en 1684. Newton avait trouvé avant lui, de son côté.</p>
<p><strong>Je sais…</strong></p><ul class="je-sais"><li>simplifier une somme télescopique</li><li>expliquer comment une somme infinie peut donner un nombre fini</li><li>relier somme des variations et intégrale</li><li>raconter la querelle entre Newton et Leibniz</li></ul>` },
  ] });

/* ============================================================ Bernoulli ============================================================ */
GRANDS_NOMS.mod.push({
  id: "bernoulli", an: 1713, date: "1713", lieu: "Bâle, Suisse", genre: "figure", niveau: "Dès la Seconde, loi des grands nombres en Terminale",
  titre: "Jacques Bernoulli et la loi des grands nombres", resume: "Combien de fois faut-il recommencer ?",
  accroche: "Tout le monde devine qu'en répétant une expérience, on s'approche de la vérité. Bernoulli passe vingt ans à le démontrer, et calcule combien de fois il faut recommencer.",
  etapes: [
    { t: "pari", titre: "L'urne mystérieuse",
      q: "Une urne contient des milliers de cailloux blancs et noirs. On en tire un, on note sa couleur, on le remet, et on recommence. Combien de tirages faut-il pour connaître la proportion de blancs à 2 % près, presque à coup sûr ?",
      choix: ["Une centaine", "Un millier", "Plusieurs milliers", "On ne la connaîtra jamais ainsi : c'est du hasard."] },
    { t: "quiz", titre: "Cent séries de tirages", widget: "urne",
      intro: "L'urne de Bernoulli contient 3 000 cailloux blancs et 2 000 noirs : la proportion de blancs est 0,6. Choisis le nombre de tirages d'une série, puis lance 100 séries. Chaque point est la fréquence de blancs d'une série ; la bande va de 0,58 à 0,62.",
      questions: [
        { q: "Avec des séries de 10 tirages, combien de séries, à peu près, tombent dans la bande ?", choix: ["Environ un quart", "Environ les trois quarts", "Presque toutes"], bon: 0, retours: [null, "Relance avec 10 tirages : les points sont bien plus dispersés que cela.", "Avec 10 tirages, il faut exactement 6 blancs pour être dans la bande."], expl: "Avec 10 tirages, seule une série de 6 blancs exactement tombe dans la bande. Cela arrive une fois sur quatre environ." },
        { q: "Parmi ces tailles, à partir de laquelle plus de 95 séries sur 100 tombent-elles dans la bande ?", choix: ["100 tirages", "1 000 tirages", "5 000 tirages"], bon: 2, retours: ["Avec 100 tirages, moins de la moitié des séries y tombent.", "Avec 1 000 tirages, environ 80 séries sur 100 y tombent.", null], expl: "Avec 5 000 tirages, il n'en sort presque aucune. Plus la série est longue, plus les fréquences se resserrent autour de 0,6." },
        { q: "Pour une série de 1 000 tirages, être dans la bande, c'est obtenir entre 580 et combien de cailloux blancs ?", nombre: 620, retours: { "600": "C'est le nombre attendu, au milieu de la bande.", "602": "La bande va jusqu'à 0,62, pas 0,602." }, sinon: "La bande va jusqu'à 0,62. Combien cela fait-il pour 1 000 tirages ?", expl: "0,62 × 1 000 = 620." },
        { q: "Avec 5 000 tirages, une série peut-elle tomber en dehors de la bande ?", choix: ["Oui, mais c'est très rare", "Non, c'est devenu impossible", "Oui, une fois sur deux"], bon: 0, retours: [null, "Même 5 000 cailloux noirs de suite restent possibles en théorie.", "Compte les points hors de la bande : il n'y en a presque pas."], expl: "Environ 4 séries sur 1 000. Bernoulli ne promet jamais la certitude : il montre que la probabilité d'erreur devient aussi petite que l'on veut." },
      ] },
    { t: "lecon", titre: "Vingt ans de réflexion",
      texte: `<p><strong>Jacques Bernoulli</strong> enseigne les mathématiques à Bâle. Pascal, Fermat et Huygens savent calculer les chances aux dés ou aux cartes, parce que les cas y sont égaux et faciles à compter. Mais comment connaître la probabilité qu'un homme de vingt ans vive encore dix ans, ou que le mois de juin soit pluvieux ? Personne ne peut dresser la liste des cas.</p>
<p>Sa réponse : <em>observer, et compter</em>. Si l'on répète l'expérience un grand nombre de fois, la fréquence observée s'approche de la probabilité inconnue. Tout le monde le pressent, dit-il ; encore faut-il le démontrer. Ce problème, il le garde vingt ans.</p>
<p>Il l'écrit dans <em>Ars conjectandi</em>, « l'art de conjecturer ». Pour son urne de 3 blancs contre 2 noirs, il veut que la fréquence tombe à moins de 1/50 de la vraie proportion avec 1 000 chances contre 1. Il démontre que <strong>25 550 tirages</strong> suffisent. Le nombre est énorme, parce que ses calculs prennent de grandes marges : on sait aujourd'hui qu'environ 6 500 tirages suffisent.</p>
<aside class="retenir"><strong>Loi des grands nombres.</strong> Pour toute marge fixée d'avance, aussi petite soit-elle, la probabilité que la fréquence s'écarte de la probabilité de plus que cette marge devient aussi petite que l'on veut, pourvu que l'on répète assez l'expérience.</aside>
<aside class="contexte"><strong>Une famille encombrante.</strong> Jacques meurt en 1705 sans avoir publié son livre. Son neveu Nicolas le fait paraître en 1713. Son frère Jean, son élève devenu son rival, compte parmi les plus grands mathématiciens d'Europe et a formé Euler. Son neveu Daniel donne son nom à la loi qui décrit les fluides. En trois générations, la famille compte huit mathématiciens.</aside>
<aside class="legende"><strong>Histoire ou légende ?</strong> Le nom « loi des grands nombres » n'est pas de lui : Poisson l'invente en 1835. Fasciné par la spirale logarithmique, qui reste semblable à elle-même quand on l'agrandit, Jacques avait demandé qu'on la grave sur sa tombe. On peut voir la pierre à Bâle : le sculpteur s'est trompé et a gravé une spirale ordinaire.</aside>` },
    { t: "code", titre: "Compter les séries dans la bande", d: 2,
      caches: ["part([0.1, 0.2, 0.3], 0.6, 0.02)", "part([0.55, 0.65, 0.6, 0.61, 0.59], 0.6, 0.02)", "part([0.5], 0.5, 0.1)"],
      enonce: `<p>On a noté dans une liste les fréquences obtenues par plusieurs séries de tirages. Écris <code>part(frequences, centre, marge)</code>, qui renvoie la proportion de ces fréquences dont l'écart avec <code>centre</code> est au plus égal à <code>marge</code>.</p><p>Exemple : dans <code>[0.5, 0.6, 0.61, 0.7]</code>, deux fréquences sur quatre sont à moins de 0,02 de 0,6. La fonction renvoie 0,5.</p>`,
      depart: `def part(frequences, centre, marge):
    dedans = 0
    for f in frequences:
        # à compléter : compter f si elle est assez proche de centre
        pass
    return dedans / len(frequences)
`,
      solution: `def part(frequences, centre, marge):
    dedans = 0
    for f in frequences:
        if abs(f - centre) <= marge:
            dedans = dedans + 1
    return dedans / len(frequences)
`,
      tests: [{ appels: [["part([0.5, 0.6, 0.61, 0.7], 0.6, 0.02)", "0.5"], ["part([0.6, 0.6, 0.6], 0.6, 0.02)", "1.0"], ["part([0.3, 0.45, 0.5, 0.52, 0.9], 0.5, 0.06)", "0.6"]] }],
      indices: ["L'écart entre deux nombres ne dépend pas de l'ordre : la fonction abs donne la valeur absolue.", "Dans quel cas dedans doit-il augmenter de 1 ?"] },
    { t: "qcm", titre: "Le hasard a-t-il de la mémoire ?",
      q: "Une pièce équilibrée vient de tomber cinq fois de suite sur pile. Que dit la loi des grands nombres du lancer suivant ?",
      choix: ["Face est plus probable : il faut rattraper le retard.", "Pile est plus probable : la série est lancée.", "Rien : pile et face gardent chacune une chance sur deux."], bon: 2,
      retours: ["La pièce ne se souvient de rien. Les cinq piles ne sont pas compensés : ils sont noyés dans la suite.", "Pour une pièce équilibrée, les lancers passés n'influencent pas le suivant.", null],
      expl: "La loi porte sur la fréquence après un très grand nombre de lancers. Cinq piles d'avance ne comptent presque plus après 10 000 lancers, sans qu'aucune face ne soit venue les rattraper." },
    { t: "quiz", titre: "À toi : écarts et fréquences",
      questions: [
        { q: "Dans l'urne de Bernoulli, 60 % des cailloux sont blancs. Combien de blancs attend-on, en moyenne, sur 25 550 tirages ?", nombre: 15330, retours: { "10220": "C'est le nombre de noirs attendus.", "12775": "C'est la moitié. La proportion de blancs est 0,6." }, sinon: "Calcule 60 % de 25 550.", expl: "0,6 × 25 550 = 15 330." },
        { q: "Sur 100 lancers d'une pièce, on obtient 45 piles : il en manque 5 pour atteindre la moitié. Sur 10 000 lancers, on obtient 4 900 piles. Combien en manque-t-il ?", nombre: 100, retours: { "1": "C'est l'écart en pourcentage.", "5100": "C'est le nombre de faces." }, sinon: "La moitié de 10 000 est 5 000.", expl: "5 000 − 4 900 = 100. L'écart en nombre de piles a grandi, de 5 à 100." },
        { q: "Pour ces 10 000 lancers, de combien de points de pourcentage la fréquence de piles s'écarte-t-elle de 50 % ?", nombre: 1, retours: { "49": "C'est la fréquence elle-même, en pourcentage.", "5": "C'était l'écart pour 100 lancers.", "100": "C'est l'écart en nombre de lancers." }, sinon: "4 900 piles sur 10 000 : quelle fréquence, en pourcentage ?", expl: "49 % au lieu de 50 % : 1 point, contre 5 points pour 100 lancers. L'écart en nombre augmente, l'écart en fréquence diminue. C'est la fréquence que concerne la loi des grands nombres." },
        { q: "Terminale. Pour l'urne, l'inégalité de Bienaymé-Tchebychev majore la probabilité d'un écart d'au moins 0,02 par 0,6 × 0,4 / (n × 0,02²), c'est-à-dire 600/n. À partir de quel n ce majorant vaut-il au plus 0,05 ?", nombre: 12000, retours: { "30": "Tu as multiplié 600 par 0,05. Il faut diviser.", "600": "Le majorant vaut alors 1 : il n'apprend rien.", "1200": "Le majorant vaut alors 0,5." }, sinon: "Résous 600/n ≤ 0,05.", expl: "n ≥ 600/0,05 = 12 000. Cette inégalité, plus simple que la preuve de Bernoulli, est aussi plus généreuse en tirages." }] },
    { t: "lecon", synthese: true, titre: "Fiche de l'escale",
      texte: `<p><strong>Le problème.</strong> Peut-on connaître une probabilité en observant, quand on ne peut pas compter les cas ? Et avec quelle confiance ?</p>
<p><strong>Le théorème.</strong> Quand le nombre de répétitions augmente, la probabilité que la fréquence s'écarte de la probabilité de plus d'une marge donnée devient aussi petite que l'on veut.</p>
<p><strong>L'exemple.</strong> Une urne de 3 blancs pour 2 noirs, une marge de 1/50, 1 000 chances contre 1 : Bernoulli demande 25 550 tirages.</p>
<p><strong>À ne pas confondre.</strong> Le hasard ne rattrape pas ses retards : l'écart en nombre peut grandir pendant que l'écart en fréquence diminue.</p>
<p><strong>Le contexte.</strong> <em>Ars conjectandi</em>, Bâle, 1713, huit ans après la mort de Jacques Bernoulli.</p>
<p><strong>Je sais…</strong></p><ul class="je-sais"><li>énoncer la loi des grands nombres avec mes mots</li><li>interpréter une simulation de plusieurs séries</li><li>expliquer pourquoi le hasard n'a pas de mémoire</li><li>distinguer l'écart en nombre et l'écart en fréquence</li></ul>` },
  ] });

/* ============================================================ Bayes ============================================================ */
GRANDS_NOMS.mod.push({
  id: "bayes", an: 1763, date: "1763", lieu: "Tunbridge Wells et Londres", genre: "paradoxe", niveau: "Dès la Seconde, probabilités conditionnelles en Première",
  titre: "Bayes remonte des effets aux causes", resume: "Un test positif ne dit pas ce que l'on croit",
  accroche: "Un test détecte 9 malades sur 10, et le tien est positif. Es-tu malade ? Probablement pas. La clé dormait dans les papiers d'un pasteur anglais.",
  etapes: [
    { t: "pari", titre: "Un test positif",
      q: "Une maladie touche 1 personne sur 100. Un test est positif pour 90 % des malades, mais aussi, par erreur, pour 9 % des personnes saines. Une personne prise au hasard a un test positif. Quelle est la probabilité qu'elle soit malade ?",
      choix: ["Environ 90 %", "Environ 50 %", "Environ 9 %", "Environ 1 %"] },
    { t: "quiz", titre: "Mille personnes à la loupe", widget: "depistage",
      intro: "Au lieu de raisonner sur des pourcentages, imagine mille personnes qui passent le test. Chaque point est une personne. Change la proportion de malades et regarde qui se trouve parmi les tests positifs.",
      questions: [
        { q: "La maladie touche 1 % des gens. Parmi les 1 000 personnes, combien sont malades ?", nombre: 10, retours: { "1": "1 % de 1 000, ce n'est pas 1.", "9": "C'est le nombre de malades dont le test est positif.", "100": "Ce serait 10 %." }, sinon: "Calcule 1 % de 1 000.", expl: "10 malades, dont 9 ont un test positif." },
        { q: "Combien de tests positifs compte-t-on en tout, malades et personnes saines réunis ?", nombre: 98, retours: { "9": "Ce sont les malades positifs. Il faut ajouter les personnes saines dont le test est positif par erreur.", "89": "Ce sont les personnes saines positives. Il faut ajouter les malades positifs.", "90": "Regarde les deux nombres affichés et additionne-les." }, sinon: "Ajoute les malades positifs et les personnes saines positives.", expl: "9 malades et 89 personnes saines : 98 tests positifs." },
        { q: "Parmi les personnes dont le test est positif, quelle proportion est malade ?", choix: ["9 sur 98", "9 sur 10", "98 sur 1 000", "10 sur 98"], bon: 0, retours: [null, "C'est la proportion de tests positifs parmi les malades : la question inverse.", "C'est la proportion de tests positifs dans toute la population.", "Un des 10 malades a un test négatif."], expl: "9 sur 98, soit environ 9 %. Les malades sont si rares que les erreurs sur les personnes saines, pourtant peu fréquentes, sont bien plus nombreuses." },
        { q: "Règle maintenant la proportion de malades à 50 %. Quelle est la proportion de malades parmi les tests positifs, en pourcentage arrondi à l'unité ?", nombre: 91, unite: "%", tol: 0.5, retours: { "9": "C'était pour une maladie rare.", "50": "C'est la proportion de malades avant le test. Que devient-elle parmi les positifs ?" }, sinon: "Lis le nombre de malades positifs et le nombre total de positifs, puis divise.", expl: "450 malades sur 495 tests positifs : environ 91 %. Le test n'a pas changé. C'est ce que l'on savait avant de le faire qui a changé." },
      ] },
    { t: "manip", titre: "La table de Bayes", widget: "table",
      intro: `<p>Voici l'expérience imaginée par Bayes. Une première boule est lancée au hasard sur une table ; un trait marque sa position, mais <strong>on ne te la montre pas</strong>. On lance ensuite d'autres boules, et on te dit seulement si chacune s'arrête à gauche ou à droite du trait.</p><p>Lance des boules, puis place le curseur là où tu penses que se trouve le trait. Il faut tomber à moins de 0,08.</p>`,
      expl: "Chaque boule apporte un peu d'information. La courbe montre les positions encore plausibles : large au début, elle se resserre à mesure que les observations s'accumulent. Bayes remonte ainsi de ce que l'on voit à ce qui l'a produit." },
    { t: "lecon", titre: "Les papiers du pasteur",
      texte: `<p><strong>Thomas Bayes</strong> est pasteur à Tunbridge Wells, au sud de Londres, et membre de la Royal Society. Il meurt en 1761. En triant ses papiers, son ami <strong>Richard Price</strong>, pasteur et mathématicien lui aussi, trouve un manuscrit inachevé. Il le complète et le fait lire à la Royal Society le 23 décembre 1763.</p>
<p>Jusque-là, on calculait dans un seul sens. Si l'on connaît le contenu de l'urne, quelles sont les chances de tirer un caillou blanc ? Bayes pose la question à l'envers : j'ai tiré des cailloux blancs et noirs, que puis-je dire du contenu de l'urne ? On passe de la cause à l'effet, il veut <em>remonter de l'effet à la cause</em>.</p>
<p>Avec les notations d'aujourd'hui, M désigne « être malade » et T « avoir un test positif » :</p>
<p class="formule">P<sub>T</sub>(M) = <span class="frac"><span>P(M) × P<sub>M</sub>(T)</span><span>P(T)</span></span></p>
<p>Tout est là : P<sub>M</sub>(T) = 0,9 et P<sub>T</sub>(M) ≈ 0,09 sont deux probabilités différentes. On passe de l'une à l'autre en tenant compte de P(M), la rareté de la maladie.</p>
<aside class="contexte"><strong>De Laplace aux filtres de messagerie.</strong> En 1774, le Français Pierre-Simon de Laplace retrouve l'idée sans connaître Bayes, lui donne sa forme générale et l'applique partout, des naissances à l'astronomie. Aujourd'hui, le même calcul sert à évaluer un dépistage, à trier les messages indésirables ou à chercher une épave en mer : chaque indice met à jour ce que l'on croyait.</aside>
<aside class="legende"><strong>Histoire ou légende ?</strong> On parle souvent du « billard de Bayes » : son texte décrit une table carrée et des boules, jamais un billard. Le portrait reproduit dans presque tous les livres est douteux : rien ne prouve qu'il s'agisse de lui. Et la formule qui porte son nom ne figure pas sous cette forme dans son essai : elle doit beaucoup à Laplace.</aside>` },
    { t: "code", titre: "La formule en Python", d: 2,
      caches: ["malade_si_positif(0.001, 0.99, 0.01)", "malade_si_positif(0.3, 0.8, 0.1)", "malade_si_positif(1, 0.9, 0.09)"],
      enonce: `<p>Écris <code>malade_si_positif(p, detecte, erreur)</code>, où :</p><ul><li><code>p</code> est la proportion de malades dans la population ;</li><li><code>detecte</code> est la probabilité que le test soit positif pour un malade ;</li><li><code>erreur</code> est la probabilité que le test soit positif pour une personne saine.</li></ul><p>La fonction renvoie la probabilité d'être malade quand le test est positif. Le test est positif de deux façons : on est malade et détecté, ou sain et mal classé.</p>`,
      depart: `def malade_si_positif(p, detecte, erreur):
    malades_positifs = p * detecte
    sains_positifs = 0    # à remplacer
    return malades_positifs    # à corriger
`,
      solution: `def malade_si_positif(p, detecte, erreur):
    malades_positifs = p * detecte
    sains_positifs = (1 - p) * erreur
    return malades_positifs / (malades_positifs + sains_positifs)
`,
      tests: [{ appels: [["malade_si_positif(0.01, 0.9, 0.09)", "0.09174311926605505"], ["malade_si_positif(0.5, 0.9, 0.09)", "0.9090909090909091"], ["malade_si_positif(0.1, 0.9, 0.1)", "0.5"]] }],
      indices: ["Si p est la proportion de malades, quelle est la proportion de personnes saines ?", "Parmi tous les tests positifs, on cherche la part des malades. Que faut-il mettre au dénominateur ?"] },
    { t: "qcm", titre: "Inverser sans se tromper",
      q: "Dans une ville de 500 000 habitants, un expert déclare : « Cette empreinte partielle correspond à une personne sur 10 000. Celle de l'accusé correspond. Il n'a donc qu'une chance sur 10 000 d'être innocent. » Que penses-tu de ce raisonnement ?",
      choix: ["Il est juste : une correspondance aussi rare vaut une preuve.", "Il est faux : une cinquantaine d'habitants ont une empreinte qui correspond, et cet indice seul ne les distingue pas.", "Il est faux : une empreinte n'apporte aucune information."], bon: 1,
      retours: ["Il confond la probabilité de correspondre quand on est innocent et celle d'être innocent quand on correspond.", null, "Elle en apporte : on passe de 500 000 suspects possibles à une cinquantaine."],
      expl: "500 000 ÷ 10 000 = 50. Avec ce seul indice, l'accusé est une personne parmi cinquante environ. L'erreur est assez fréquente dans les tribunaux pour avoir un nom : le sophisme du procureur." },
    { t: "quiz", titre: "À toi : un second test",
      intro: "On reprend la maladie qui touche 1 % des gens et le même test, sur 10 000 personnes : 90 malades et 891 personnes saines ont un premier test positif. On leur fait passer un second test, indépendant du premier.",
      questions: [
        { q: "Combien de ces 90 malades ont encore un test positif ?", nombre: 81, retours: { "90": "Le test ne détecte que 90 % des malades.", "9": "Ce sont ceux que le second test manque.", "8": "Prends 90 % de 90, pas 9 %." }, sinon: "Le test est positif pour 90 % des malades.", expl: "0,9 × 90 = 81." },
        { q: "Combien des 891 personnes saines ont encore un test positif ? Arrondis à l'unité.", nombre: 80, tol: 0.5, retours: { "802": "Tu as pris 90 %. Pour une personne saine, le test se trompe dans 9 % des cas.", "811": "Ce sont celles dont le second test est négatif." }, sinon: "Pour une personne saine, le test est positif dans 9 % des cas.", expl: "0,09 × 891 ≈ 80." },
        { q: "Quelle est maintenant la probabilité d'être malade, en pourcentage arrondi à l'unité ?", nombre: 50, unite: "%", tol: 0.5, retours: { "9": "C'était après un seul test.", "90": "C'est la qualité du test, pas la réponse à la question.", "81": "C'est le nombre de malades positifs, pas un pourcentage." }, sinon: "81 malades parmi 81 + 80 personnes deux fois positives.", expl: "81 sur 161, soit environ 50 %. Un second test positif fait passer de 9 % à 50 % : chaque observation met à jour la précédente. En pratique, deux tests du même type sont rarement tout à fait indépendants." },
        { q: "Dans une messagerie, 40 % des messages sont indésirables. Le mot « gratuit » figure dans la moitié des indésirables et dans 5 % des autres. Sur 1 000 messages, combien contiennent ce mot ?", nombre: 230, retours: { "200": "Ce sont les indésirables qui le contiennent. Ajoute les autres.", "30": "Ce sont les messages légitimes qui le contiennent. Ajoute les indésirables.", "550": "Tu as ajouté les pourcentages sans tenir compte du nombre de messages de chaque sorte." }, sinon: "Compte 400 indésirables et 600 autres, puis applique à chacun son pourcentage.", expl: "200 indésirables et 30 légitimes, soit 230. Un message qui contient ce mot est donc indésirable avec une probabilité de 200/230, environ 87 %." }] },
    { t: "lecon", synthese: true, titre: "Fiche de l'escale",
      texte: `<p><strong>Le problème.</strong> On connaît l'effet (un test positif). Que peut-on dire de la cause (être malade) ?</p>
<p><strong>La méthode.</strong> Compter sur 1 000 personnes : combien de malades positifs, combien de personnes saines positives, puis comparer.</p>
<p><strong>La formule.</strong> P<sub>T</sub>(M) = P(M) × P<sub>M</sub>(T) ÷ P(T). Il ne faut pas confondre P<sub>M</sub>(T) et P<sub>T</sub>(M).</p>
<p><strong>Le résultat.</strong> Pour une maladie qui touche 1 % des gens, avec ce test, un résultat positif ne correspond à un malade que 9 fois sur 100.</p>
<p><strong>Le contexte.</strong> Essai de Bayes lu à la Royal Society en 1763, deux ans après sa mort, grâce à Richard Price. Forme générale chez Laplace, 1774.</p>
<p><strong>Je sais…</strong></p><ul class="je-sais"><li>dresser un tableau d'effectifs à partir de probabilités</li><li>calculer la probabilité d'être malade après un test positif</li><li>expliquer pourquoi la rareté de la maladie compte</li><li>repérer une confusion entre deux probabilités conditionnelles</li></ul>` },
  ] });
