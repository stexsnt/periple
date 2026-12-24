/* PÉRIPLE — escales des Temps modernes et de l'Époque contemporaine ajoutées après le pilote,
   puis assemblage de toutes les escales dans PARCOURS (à la fin du fichier). */

const ESCALES_MOD = [
{
  id: "bombelli", an: 1572, date: "1572", lieu: "Bologne", genre: "paradoxe", niveau: "Dès la Seconde ; nombres complexes en Terminale (maths expertes)",
  titre: "Bombelli et les nombres impossibles", resume: "Passer par √−1 pour trouver 4",
  accroche: "Une équation dont la solution est 4, une formule célèbre qui exige la racine carrée d'un nombre négatif. Pour s'en sortir, un ingénieur italien ose calculer avec l'impossible.",
  etapes: [
    { t: "pari", titre: "Deux nombres introuvables",
      q: "En 1545, Jérôme Cardan cherche deux nombres dont la somme vaut 10 et le produit 40. Qu'en penses-tu ?",
      choix: ["5 et 5 conviennent.", "2 et 8 conviennent.", "Il n'en existe pas : deux nombres de somme 10 ont un produit d'au plus 25.", "Il en existe, mais ce ne sont pas des nombres comme les autres."] },
    { t: "quiz", titre: "Calculer avec √−1", widget: "bombelli",
      intro: "Bombelli décide de traiter √−1 comme un nombre ordinaire, avec une seule règle de plus : √−1 × √−1 = −1. Choisis a et b, et élève a + b√−1 au cube. Cherche lequel donne 2 + 11√−1, c'est-à-dire 2 + √−121.",
      questions: [
        { q: "Avec la règle de Bombelli, que vaut (√−1)² ?", choix: ["1", "−1", "0", "On ne peut pas le calculer"], bon: 1, retours: ["Ce serait le carré d'un nombre ordinaire, 1 ou −1. Bombelli pose une autre règle.",null,"Seul 0 a pour carré 0.","C'est justement ce que Bombelli ose faire : relis la règle qu'il pose."], expl: "C'est la règle posée par Bombelli, celle que nous écrivons aujourd'hui i² = −1." },
        { q: "Quel nombre a pour cube 2 + 11√−1 ?", choix: ["1 + 2√−1", "2 + √−1", "11 + 2√−1", "2 + 11√−1"], bon: 1, retours: ["Essaie dans l'outil avec a = 1 et b = 2 : tu obtiens −11 − 2√−1.",null,"Les coefficients cherchés sont petits : 11 au cube dépasse déjà 1000.","Élever au cube change le nombre : (2 + 11√−1)³ est bien plus grand."], expl: "(2 + √−1)² = 4 + 4√−1 − 1 = 3 + 4√−1, puis (3 + 4√−1)(2 + √−1) = 6 + 3√−1 + 8√−1 − 4 = 2 + 11√−1." },
        { q: "Et le cube de 2 − √−1 ?", choix: ["2 + 11√−1", "2 − 11√−1", "−2 − 11√−1", "8"], bon: 1, retours: ["C'est le cube de 2 + √−1. Ici, un signe a changé.",null,"La partie sans √−1 ne change pas de signe.","On ne peut pas oublier √−1 : (2 − √−1)³ n'est pas 2³."], expl: "Tous les termes en √−1 changent de signe : 2 − 11√−1, c'est-à-dire 2 − √−121." },
        { q: "La formule de Cardan donne x = ∛(2 + √−121) + ∛(2 − √−121) pour l'équation x³ = 15x + 4. Que vaut x ?", nombre: 4, retours: {"0":"Les parties en √−1 s'annulent, mais pas les parties ordinaires.","2":"C'est la partie ordinaire de chacune des deux racines cubiques. Il y en a deux à additionner."}, sinon: "Remplace les deux racines cubiques par 2 + √−1 et 2 − √−1, puis additionne.", expl: "(2 + √−1) + (2 − √−1) = 4. Les deux parties « impossibles » s'annulent, et 4 est bien solution : 4³ = 64 = 15 × 4 + 4." },
      ] },
    { t: "lecon", titre: "Une formule secrète et un calcul audacieux",
      texte: `<p>Au début du XVI<sup>e</sup> siècle, l'Italie se passionne pour les équations du troisième degré. Vers 1515, <strong>Scipione del Ferro</strong>, professeur à Bologne, sait résoudre <span class="m">x</span>³ + <span class="m">px</span> = <span class="m">q</span>, mais garde sa méthode pour lui : on gagne alors sa réputation dans des défis publics. En 1535, <strong>Niccolò Tartaglia</strong> la retrouve et remporte un de ces défis.</p>
<p><strong>Jérôme Cardan</strong>, médecin et mathématicien de Milan, obtient la méthode de Tartaglia, l'étend aux autres équations du troisième degré et la publie en 1545 dans son <em>Ars Magna</em>. Il y rencontre aussi des racines de nombres négatifs : pour partager 10 en deux parts de produit 40, il trouve 5 + √−15 et 5 − √−15, vérifie que leur produit fait bien 40… et juge le calcul aussi subtil qu'inutile.</p>
<p>Le vrai problème est ailleurs. Pour <span class="m">x</span>³ = 15<span class="m">x</span> + 4, dont 4 est une solution évidente, la formule de Cardan fait apparaître √−121. Impossible, cette fois, de dire que l'équation n'a pas de solution.</p>
<p>En 1572, <strong>Rafael Bombelli</strong>, ingénieur qui a asséché les marais du Val di Chiana, en Toscane, publie son <em>Algebra</em>. Il pose des règles pour calculer avec ces nouveaux nombres, qu'il appelle « plus de moins » et « moins de moins » : en langage moderne, <span class="m">i</span> × <span class="m">i</span> = −1. Il montre que la racine cubique de 2 + √−121 est 2 + √−1, et retrouve la solution 4. Il prévient que ce calcul paraîtra à beaucoup « plus sophistiqué que réel ».</p>
<aside class="contexte"><strong>Trois siècles pour comprendre.</strong> Descartes les appelle « imaginaires » (1637). Euler note <span class="m">i</span> le nombre tel que <span class="m">i</span>² = −1 (1777). Wessel (1799) puis Argand (1806) les représentent dans le plan ; Gauss les nomme « nombres complexes » (1831) ; Hamilton les définit comme des couples de réels (1833). Le diaporama <a href="https://stexsnt.github.io/tremplin/diaporamas/complexes/" target="_blank" rel="noopener">Des nombres impossibles aux nombres complexes</a> raconte toute l'histoire.</aside>
<aside class="legende"><strong>Histoire ou légende ?</strong> L'histoire de la promesse de secret que Cardan aurait trahie vient de Tartaglia lui-même : c'est sa version. Cardan explique avoir publié après avoir vu les papiers de del Ferro, antérieurs à Tartaglia, et il cite d'ailleurs les deux dans son livre. Autre idée reçue : Cardan n'a pas « inventé » les nombres complexes. Il les rencontre et les écarte ; c'est Bombelli qui ose calculer avec.</aside>` },
    { t: "code", titre: "Le cube de Bombelli en Python", d: 2,
      caches: ["cube(3, 2)", "cube(-1, 1)", "cube(0, 2)"],
      enonce: `<p>Un nombre <span class="m">a</span> + <span class="m">b</span>√−1 est représenté par le couple <code>(a, b)</code>. En développant avec la règle √−1 × √−1 = −1, on trouve :</p><p class="formule">(<span class="m">a</span> + <span class="m">b</span>√−1)³ = (<span class="m">a</span>³ − 3<span class="m">ab</span>²) + (3<span class="m">a</span>²<span class="m">b</span> − <span class="m">b</span>³)√−1</p><p>Écris la fonction <code>cube(a, b)</code> qui renvoie le couple <code>(c, d)</code> tel que (<span class="m">a</span> + <span class="m">b</span>√−1)³ = <span class="m">c</span> + <span class="m">d</span>√−1.</p>`,
      depart: `def cube(a, b):
    c = a ** 3 - 3 * a * b ** 2
    # à compléter : la partie devant √−1
    d = 0
    return (c, d)
`,
      solution: `def cube(a, b):
    c = a ** 3 - 3 * a * b ** 2
    d = 3 * a ** 2 * b - b ** 3
    return (c, d)
`,
      tests: [{ appels: [["cube(2, 1)", "(2, 11)"], ["cube(2, -1)", "(2, -11)"], ["cube(1, 1)", "(-2, 2)"], ["cube(0, 1)", "(0, -1)"]] }],
      indices: ["La partie devant √−1 est 3a²b − b³.", "En Python, a² s'écrit a ** 2, et le signe × ne se sous-entend jamais."] },
    { t: "quiz", titre: "Multiplier par √−1, c'est tourner", widget: "argand",
      intro: "Deux siècles après Bombelli, Wessel et Argand placent a + b√−1 au point de coordonnées (a ; b). Choisis un point, puis multiplie-le plusieurs fois par √−1, que l'on note aujourd'hui i.",
      questions: [
        { q: "Que donne i × (3 + i) ?", choix: ["3i + 1", "−1 + 3i", "3 − i", "−3 + i"], bon: 1, retours: ["i × i ne vaut pas 1, mais −1.",null,"C'est le symétrique par rapport à l'axe des abscisses. Développe i × 3 + i × i.","Développe : i × 3 = 3i et i × i = −1. Quelle est la partie sans i ?"], expl: "i × 3 + i × i = 3i − 1 : le point (3 ; 1) devient (−1 ; 3)." },
        { q: "Quelle transformation du plan correspond à la multiplication par i ?", choix: ["La symétrie par rapport à l'axe des abscisses", "La rotation d'un quart de tour autour de l'origine", "La translation d'une unité vers le haut", "L'agrandissement de rapport 2"], bon: 1, retours: ["Elle enverrait (3 ; 1) sur (3 ; −1). Suis plutôt le point dans l'outil.",null,"Une translation déplacerait aussi l'origine. Or i × 0 = 0.","La distance à l'origine ne change pas : vérifie dans l'outil."], expl: "Le point tourne d'un quart de tour, dans le sens inverse des aiguilles d'une montre, et reste à la même distance de l'origine." },
        { q: "Et la multiplication par i², c'est-à-dire par −1 ?", choix: ["Un demi-tour", "Un tour complet", "Rien ne bouge", "Un quart de tour dans l'autre sens"], bon: 0, retours: [null,"Il faut quatre quarts de tour pour un tour complet. Ici, il n'y en a que deux.","Le point (3 ; 1) devient (−3 ; −1).","Un quart de tour dans l'autre sens, c'est trois multiplications par i."], expl: "Deux quarts de tour font un demi-tour : multiplier par −1, c'est prendre le symétrique par rapport à l'origine. La règle i² = −1 devient une évidence géométrique." },
        { q: "Combien vaut i⁴ ?", choix: ["−1", "i", "1", "−i"], bon: 2, retours: ["C'est i². Il reste deux multiplications par i.","Ce serait i⁵, après un quart de tour de plus.",null,"C'est i³ : il manque un quart de tour."], expl: "Quatre quarts de tour ramènent au point de départ : i⁴ = 1." },
      ] },
    { t: "qcm", titre: "Pourquoi l'impossible était nécessaire",
      q: "La solution cherchée par Bombelli, 4, est un nombre tout à fait ordinaire. Pourquoi a-t-il eu besoin de √−1 ?",
      choix: ["Parce qu'il ne savait pas vérifier que 4 est solution.", "Parce que la formule de Cardan, appliquée à cette équation, passe obligatoirement par la racine carrée d'un nombre négatif.", "Parce que 4 n'est pas un nombre réel."], bon: 1,
      retours: ["Le calcul 4³ = 15 × 4 + 4 était à sa portée. Ce qu'il voulait, c'était comprendre pourquoi la formule semblait échouer.", null, "4 est bien un réel. C'est le chemin pour l'atteindre qui passe par les « impossibles »."],
      expl: "Quand une équation du troisième degré a trois solutions réelles, comme x³ = 15x + 4 (4, −2 + √3 et −2 − √3), la formule de Cardan fait toujours apparaître la racine d'un nombre négatif. Pour se servir de la formule, il fallait donc apprendre à calculer avec ces nombres : c'est de là que viennent les nombres complexes." },
    { t: "quiz", numero: 7, titre: "À toi : calculer avec l'impossible",
      questions: [
        { q: "Combien vaut (3 + 2√−1) × (3 − 2√−1) ?", nombre: 13, retours: { "5": "Le dernier produit est −4 × (−1), donc +4.", "9": "Il reste le produit 2√−1 × (−2√−1).", "-5": "Reprends le développement : 9 d'un côté, −4 × (√−1)² de l'autre." }, sinon: "Développe, puis remplace √−1 × √−1 par −1.", expl: "9 − 4 × (−1) = 9 + 4 = 13 : un produit de deux nombres « impossibles » peut être un nombre ordinaire." },
        { q: "Deux nombres ont pour somme 6 et pour produit 13. Ils s'écrivent 3 + b√−1 et 3 − b√−1, avec b positif. Combien vaut b ?", nombre: 2, retours: { "4": "C'est b². Quel est le nombre positif dont le carré est 4 ?", "13": "C'est le produit. Écris-le en fonction de b." }, sinon: "Leur produit est 9 + b². Il doit valoir 13.", expl: "9 + b² = 13, donc b = 2. C'est le problème de Cardan avec d'autres nombres : aucun couple de réels ne convient, car le plus grand produit possible est 9." },
        { q: "Combien vaut i²⁰²⁶ ?", nombre: -1, retours: { "1": "Ce serait vrai si 2026 était un multiple de 4.", "0": "Une puissance de i n'est jamais nulle : le point reste à la même distance de l'origine." }, sinon: "Les puissances de i reviennent tous les quatre crans. Quel est le reste de 2026 dans la division par 4 ?", expl: "2026 = 4 × 506 + 2 : on fait 506 tours complets, puis un demi-tour. i²⁰²⁶ = i² = −1." }] },
    { t: "lecon", synthese: true, titre: "Fiche de l'escale",
      texte: `<p><strong>Le problème.</strong> La formule de Cardan pour le troisième degré fait apparaître √−121 pour une équation dont la solution, 4, est évidente.</p>
<p><strong>L'idée.</strong> Calculer avec √−1 comme avec un nombre, en posant √−1 × √−1 = −1. Alors (2 + √−1)³ = 2 + √−121, et la formule donne (2 + √−1) + (2 − √−1) = 4.</p>
<p><strong>La suite.</strong> Les « imaginaires » (Descartes), la notation <span class="m">i</span> (Euler), le plan (Wessel, Argand) : multiplier par <span class="m">i</span>, c'est tourner d'un quart de tour.</p>
<p><strong>Le contexte.</strong> Del Ferro (vers 1515), Tartaglia (1535), Cardan, <em>Ars Magna</em> (1545), Bombelli, <em>L'Algebra</em> (1572).</p>
<p><strong>Je sais…</strong></p><ul class="je-sais"><li>calculer avec √−1 en utilisant la règle √−1 × √−1 = −1</li><li>vérifier que (2 + √−1)³ = 2 + 11√−1</li><li>expliquer pourquoi Bombelli avait besoin de ces nombres</li><li>interpréter la multiplication par i comme une rotation</li></ul>` },
  ] },
{
  id: "partis", an: 1654, date: "1654", lieu: "Paris et Toulouse", genre: "figure", niveau: "Dès la Seconde, probabilités en Première",
  titre: "Pascal, Fermat et la partie interrompue", resume: "Un été de lettres, et le hasard devient calculable",
  accroche: "Deux joueurs doivent se séparer avant la fin. Comment partager la mise ? La question traîne depuis cent cinquante ans quand un joueur la pose à Pascal.",
  etapes: [
    { t: "pari", titre: "Partager la mise",
      q: "Deux joueurs misent 32 pistoles chacun. Ils jouent à pile ou face : le premier qui gagne 3 manches emporte les 64 pistoles. La partie est interrompue alors que le premier joueur mène 2 manches à 1. Quel partage te paraît juste ?",
      choix: ["32 chacun : la partie n'est pas finie, donc elle ne compte pas.", "Environ 43 et 21 : proportionnellement aux manches déjà gagnées, deux tiers et un tiers.", "48 et 16.", "64 et 0 : celui qui mène emporte tout."] },
    { t: "quiz", titre: "Finir la partie mille fois", widget: "partis",
      intro: "On ne peut pas finir la vraie partie. Mais on peut imaginer toutes les façons dont elle aurait pu finir. Règle les manches qui manquent à chacun (ici : 1 au premier, 2 au second) et laisse la machine terminer la partie un millier de fois.",
      questions: [
        { q: "Le premier joueur mène 2 à 1 : il lui manque 1 manche, il en manque 2 à son adversaire. Sur un grand nombre de fins de partie, quelle part en gagne-t-il environ ?", choix: ["La moitié", "Les deux tiers", "Les trois quarts", "La totalité"], bon: 2, retours: ["Le premier joueur est tout près du but : lance la simulation.","C'est la part des manches déjà gagnées. Lance plutôt la simulation.",null,"Son adversaire peut encore gagner les deux manches suivantes."], expl: "Environ 0,75. La part proportionnelle aux manches gagnées (deux tiers) le désavantage : ce qui compte, ce sont les manches qui restent à gagner, pas celles déjà jouées." },
        { q: "Combien de pistoles doit-il donc recevoir sur les 64 ?", nombre: 48, unite: "pistoles", retours: {"16":"C'est la part de son adversaire.","24":"C'est les trois quarts d'une seule mise. L'enjeu total est de 64.","32":"C'est la moitié. Il gagne trois fois sur quatre.","43":"C'est le partage selon les manches déjà gagnées, deux tiers."}, sinon: "Calcule les trois quarts de 64.", expl: "Les trois quarts de 64 : 48 pistoles. C'est le résultat de Pascal et de Fermat." },
        { q: "Change les réglages : il manque 1 manche au premier joueur et 3 au second (il mène 2 à 0). Quelle est sa part ?", nombre: 56, unite: "pistoles", retours: {"8":"C'est la part du second joueur.","48":"C'était le partage quand il manquait 2 manches au second joueur. Il lui en manque maintenant 3.","60":"Le second joueur doit gagner trois manches de suite : une chance sur huit, pas une sur seize."}, sinon: "Quelle est la probabilité que le second joueur gagne trois manches de suite ? Le premier l'emporte dans tous les autres cas.", expl: "Il ne perd que si son adversaire gagne trois manches de suite : une chance sur huit. Il lui revient donc les sept huitièmes de 64, soit 56 pistoles." },
        { q: "Et s'il manque autant de manches à chacun ?", choix: ["Le premier joueur reçoit plus.", "Chacun reçoit la moitié.", "On ne peut pas partager."], bon: 1, retours: ["Rien ne distingue les deux joueurs : seules comptent les manches qui restent.",null,"On le peut : essaie avec 2 et 2 dans la simulation."], expl: "La situation est symétrique : 32 pistoles chacun, quel que soit le nombre de manches déjà jouées." },
      ] },
    { t: "lecon", titre: "Deux méthodes pour une réponse",
      texte: `<p>Le problème n'est pas nouveau. En 1494, le moine mathématicien Luca Pacioli propose de partager selon les manches déjà gagnées : c'est la réponse qui te donnait environ 43 et 21. D'autres le contredisent sans convaincre. Personne ne sait raisonner sur ce qui <em>aurait pu</em> arriver.</p>
<p>En 1654, Antoine Gombaud, chevalier de Méré, homme de lettres et joueur, soumet la question à <strong>Blaise Pascal</strong>. Pascal a trente et un ans. Il écrit à <strong>Pierre de Fermat</strong>, magistrat à Toulouse et mathématicien à ses heures. Leurs lettres de l'été 1654 contiennent deux solutions.</p>
<p><strong>Fermat compte.</strong> Il faut au plus deux manches pour finir. Imaginons-les jouées toutes les deux, même si la première suffit. Quatre suites sont possibles, aussi probables les unes que les autres :</p>
<table class="donnees"><thead><tr><th>Manche 4</th><th>Manche 5</th><th>Vainqueur</th></tr></thead><tbody><tr><td>premier joueur</td><td>premier joueur</td><td>premier joueur</td></tr><tr><td>premier joueur</td><td>second joueur</td><td>premier joueur</td></tr><tr><td>second joueur</td><td>premier joueur</td><td>premier joueur</td></tr><tr><td>second joueur</td><td>second joueur</td><td>second joueur</td></tr></tbody></table>
<p>Le premier joueur gagne dans trois cas sur quatre.</p>
<p><strong>Pascal remonte le temps.</strong> Si la manche suivante est gagnée par celui qui mène, il emporte 64 pistoles. Sinon, les joueurs sont à égalité et chacun vaut 32. Il est donc sûr de 32, et l'autre moitié se joue à pile ou face : il lui en revient 16 de plus. Total : 48.</p>
<aside class="contexte"><strong>Une science nouvelle.</strong> Pascal annonce à l'Académie parisienne une « géométrie du hasard ». En 1657, le Hollandais Christiaan Huygens, qui a entendu parler de ces lettres à Paris, publie le premier traité imprimé sur le sujet. En trois ans, le hasard est devenu un objet de calcul.</aside>
<aside class="legende"><strong>Histoire ou légende ?</strong> Le « triangle de Pascal », dont il se sert pour traiter le cas général, n'est pas de lui : on le trouve en Chine chez Yang Hui en 1261, qui l'attribue à un auteur du XI<sup>e</sup> siècle, et dans le monde persan chez al-Karaji vers l'an 1000. Pascal en donne en revanche la première étude systématique.</aside>` },
    { t: "code", titre: "La méthode de Pascal en Python", d: 3,
      caches: ["chance(2, 2)", "chance(1, 4)", "chance(3, 2)"],
      enonce: `<p>On note <code>chance(a, b)</code> la probabilité que le premier joueur l'emporte quand il lui manque <code>a</code> manches et qu'il en manque <code>b</code> à son adversaire.</p><ul><li>S'il ne lui manque rien (<code>a == 0</code>), il a gagné : la probabilité vaut 1.</li><li>S'il ne manque rien à l'adversaire (<code>b == 0</code>), il a perdu : 0.</li><li>Sinon, on joue une manche : une fois sur deux on passe à <code>chance(a - 1, b)</code>, une fois sur deux à <code>chance(a, b - 1)</code>. La probabilité est la moyenne des deux.</li></ul><p>Écris cette fonction. Elle s'appelle elle-même : c'est une fonction récursive.</p>`,
      depart: `def chance(a, b):
    if a == 0:
        return 1
    if b == 0:
        return 0
    # à compléter : la moyenne des deux situations possibles
    return 0
`,
      solution: `def chance(a, b):
    if a == 0:
        return 1
    if b == 0:
        return 0
    return (chance(a - 1, b) + chance(a, b - 1)) / 2
`,
      tests: [{ appels: [["chance(1, 2)", "0.75"], ["chance(1, 3)", "0.875"], ["chance(2, 3)", "0.6875"], ["chance(1, 1)", "0.5"]] }],
      indices: ["Si le premier joueur gagne la manche, il ne lui en manque plus que a − 1.", "Si c'est l'adversaire, il ne lui en manque plus que b − 1.", "Les deux issues sont équiprobables : on renvoie la moyenne de deux appels de la fonction."] },
    { t: "qcm", titre: "Ce qui a changé en 1654",
      q: "Qu'y a-t-il de vraiment nouveau dans le raisonnement de Pascal et de Fermat ?",
      choix: ["Ils sont les premiers à jouer à pile ou face.", "Ils raisonnent sur tous les avenirs possibles, pesés selon leurs chances, au lieu de regarder le passé de la partie.", "Ils prouvent que le hasard n'existe pas."], bon: 1,
      retours: ["Les jeux de hasard sont bien plus anciens que cela.", null, "Au contraire : ils montrent qu'on peut calculer avec le hasard sans le supprimer."],
      expl: "Pacioli regardait les manches jouées. Pascal et Fermat regardent ce qui peut encore arriver, et donnent à chaque issue un poids. Cette idée, que l'on appelle aujourd'hui l'espérance, fonde les assurances, les sondages et une bonne partie de la physique." },
    { t: "quiz", numero: 6, titre: "À toi : une partie plus longue",
      intro: "Les deux joueurs ont misé 32 pistoles chacun. Cette fois, il manque 2 manches au premier joueur et 3 au second quand la partie s'arrête.",
      questions: [
        { q: "Combien de manches faut-il jouer, au plus, pour connaître le vainqueur ?", nombre: 4, retours: { "5": "Cinq manches seraient toujours trop : après quatre, l'un des deux a forcément gagné.", "3": "Avec une victoire du premier et deux du second, rien n'est joué." }, sinon: "Imagine la situation la plus longue : une victoire du premier et deux du second, puis…", expl: "Après une victoire du premier et deux du second, la quatrième manche décide. Donc 4 au plus." },
        { q: "Fermat imagine ces quatre manches jouées jusqu'au bout. Combien de suites de résultats différentes ?", nombre: 16, retours: { "8": "C'est le nombre de suites pour trois manches.", "4": "Chaque manche a deux issues, et les choix se multiplient.", "24": "L'ordre des manches est fixé : ce n'est pas une factorielle." }, sinon: "Deux issues pour chaque manche, quatre manches.", expl: "2 × 2 × 2 × 2 = 16, toutes aussi probables." },
        { q: "Dans combien de ces 16 suites le premier joueur gagne-t-il au moins 2 manches ?", nombre: 11, retours: { "6": "Tu as compté les suites avec exactement 2 victoires. Ajoute celles qui en ont 3 ou 4.", "5": "C'est le nombre de suites où il en gagne 0 ou 1.", "10": "N'oublie pas la suite où il gagne les quatre manches." }, sinon: "Compte plutôt les suites où il en gagne 0 ou 1, puis retranche.", expl: "Aucune victoire : 1 suite ; une seule : 4 suites. Il reste 16 − 5 = 11." },
        { q: "Quelle part des 64 pistoles lui revient ?", nombre: 44, unite: "pistoles", retours: { "20": "C'est la part du second joueur.", "22": "Le partage porte sur les 64 pistoles, pas sur une seule mise." }, sinon: "Multiplie 64 par la proportion de suites gagnantes, 11/16.", expl: "64 × 11/16 = 44 pistoles, et 20 pour son adversaire." }] },
    { t: "lecon", synthese: true, titre: "Fiche de l'escale",
      texte: `<p><strong>Le problème.</strong> Partager équitablement l'enjeu d'un jeu de hasard interrompu avant la fin.</p>
<p><strong>Le principe.</strong> Chacun reçoit une part proportionnelle à ses chances de gagner si la partie continuait.</p>
<p><strong>Deux méthodes.</strong> Fermat dénombre toutes les fins de partie possibles. Pascal raisonne de proche en proche, en partant des situations où le partage est évident.</p>
<p><strong>Le résultat.</strong> À 2 manches contre 1, pour une partie en 3 manches : 48 pistoles et 16.</p>
<p><strong>Le contexte.</strong> Lettres de Pascal et Fermat, été 1654. Traité de Huygens, 1657.</p>
<p><strong>Je sais…</strong></p><ul class="je-sais"><li>dénombrer les fins de partie possibles</li><li>calculer un partage équitable dans un cas simple</li><li>expliquer pourquoi le partage selon les manches gagnées est injuste</li><li>situer la naissance du calcul des probabilités</li></ul>` },
  ] },
{
  id: "newton", an: 1669, date: "1669", lieu: "Cambridge, Angleterre", genre: "methode", niveau: "Première (dérivation)",
  titre: "La méthode de Newton", resume: "Suivre la tangente pour trouver la solution",
  accroche: "Une équation que personne ne sait résoudre exactement, et une méthode qui double le nombre de chiffres exacts à chaque étape. Babylone, en plus général.",
  etapes: [
    { t: "lecon", titre: "Une équation sans formule",
      texte: `<p>En 1669, Isaac <strong>Newton</strong> a vingt-six ans. Dans un manuscrit qu'il fait circuler parmi quelques savants, il prend cet exemple :</p>
<p class="formule"><span class="m">x</span>³ − 2<span class="m">x</span> − 5 = 0</p>
<p>Il existe des formules pour le troisième degré, mais elles sont lourdes, et pour la plupart des équations il n'en existe aucune. Newton cherche autre chose : un procédé qui donne la solution avec autant de chiffres qu'on veut.</p>
<p>On voit vite que la solution est proche de 2 : pour <span class="m">x</span> = 2, le membre de gauche vaut −1, et pour <span class="m">x</span> = 3, il vaut 16. Comment faire mieux ?</p>
<p>L'idée, dans sa version moderne : la courbe de la fonction est compliquée, mais près d'un point, elle ressemble à sa tangente. Et savoir où une droite coupe l'axe est facile.</p>` },
    { t: "quiz", titre: "Suivre la tangente", widget: "newton",
      intro: "La courbe est celle de f(x) = x³ − 2x − 5. On part d'une valeur, on trace la tangente en ce point, et on prend comme nouvelle valeur l'endroit où cette tangente coupe l'axe. Puis on recommence.",
      questions: [
        { q: "En partant de 3, où arrive-t-on après une étape ?", nombre: 2.36, tol: 0.005, retours: {"0.64":"C'est la distance parcourue vers la gauche. D'où part-on ?","3.64":"La tangente coupe l'axe à gauche de 3, pas à droite."}, sinon: "Clique sur « Partir de 3 », puis trace une tangente. Tu peux aussi calculer 3 − 16/25.", expl: "En 3, la courbe est à la hauteur 16 et la pente de la tangente vaut 25. La tangente rejoint l'axe 16/25 = 0,64 plus à gauche : en 2,36." },
        { q: "En partant de 2, où arrive-t-on après une étape ?", nombre: 2.1, retours: {"1.9":"f(2) = −1 est négatif : la courbe passe sous l'axe, et il faut aller vers la droite.","0.1":"C'est le déplacement. Ajoute-le au point de départ."}, sinon: "Clique sur « Partir de 2 », puis trace une tangente. Le calcul : 2 − (−1)/10.", expl: "f(2) = −1 et la pente vaut 10 : on avance de 1/10. C'est le premier calcul de Newton dans son manuscrit." },
        { q: "En partant de 2, combien de chiffres après la virgule sont exacts au bout de deux étapes ?", choix: ["Un", "Deux", "Quatre", "Huit"], bon: 2, retours: ["C'est la précision après une étape.","Compare 2,09456… et 2,09455… chiffre par chiffre.",null,"Il faut une étape de plus pour dépasser huit chiffres."], expl: "2,09456… contre 2,09455… : quatre chiffres exacts. À l'étape suivante, il y en a déjà neuf." },
        { q: "Si la valeur actuelle est x, la pente de la tangente est f'(x). Quelle est la valeur suivante ?", choix: ["x − f(x)", "x − f(x) ÷ f'(x)", "x − f'(x) ÷ f(x)", "f(x) ÷ f'(x)"], bon: 1, retours: ["Il manque la pente : plus la courbe est raide, moins il faut reculer.",null,"Le quotient est à l'envers. Reculer de f(x) ÷ f'(x), c'est une hauteur divisée par une pente.","C'est le déplacement, pas le point d'arrivée."], expl: "Pour descendre de la hauteur f(x) avec une pente f'(x), il faut reculer de f(x) ÷ f'(x). C'est la formule de la méthode." },
      ] },
    { t: "lecon", titre: "L'année de la peste",
      texte: `<p>En 1665, la peste ferme l'université de Cambridge. Newton, étudiant de vingt-deux ans, rentre dans la ferme familiale de Woolsthorpe. En dix-huit mois d'isolement, il pose les bases du calcul des dérivées et des intégrales, de sa théorie de la lumière et de celle de la gravitation.</p>
<p>Il publie très peu. Le manuscrit de 1669 n'est imprimé qu'en 1711. Entre-temps, Leibniz a découvert de son côté le même calcul et l'a publié le premier : la querelle de priorité qui s'ensuit empoisonne la science européenne pendant des décennies.</p>
<aside class="contexte"><strong>Retour à Babylone.</strong> Applique la méthode à l'équation <span class="m">x</span>² − 2 = 0. La dérivée de <span class="m">x</span>² − 2 est 2<span class="m">x</span>, donc la valeur suivante est <span class="m">x</span> − (<span class="m">x</span>² − 2) ÷ (2<span class="m">x</span>), ce qui se simplifie en (<span class="m">x</span> + 2 ÷ <span class="m">x</span>) ÷ 2. C'est exactement la moyenne que l'on prête aux scribes : la méthode de Babylone est un cas particulier de celle de Newton, trente-cinq siècles plus tôt.</aside>
<aside class="legende"><strong>Histoire ou légende ?</strong> Newton n'a jamais dessiné de tangente pour cette méthode : il manipule des développements algébriques, équation par équation. Joseph Raphson la simplifie en 1690, et c'est Thomas Simpson, en 1740, qui lui donne sa forme actuelle avec la dérivée. Quant à la pomme, Newton a bien raconté, à la fin de sa vie, que la chute d'une pomme l'avait fait réfléchir à la gravitation. Rien ne dit qu'elle lui soit tombée sur la tête.</aside>` },
    { t: "code", titre: "Newton en Python", d: 2,
      caches: ["newton(2, 3)", "newton(3, 4)", "newton(2.5, 1)"],
      enonce: `<p>On cherche la solution de <span class="m">x</span>³ − 2<span class="m">x</span> − 5 = 0. La dérivée de <span class="m">f</span>(<span class="m">x</span>) = <span class="m">x</span>³ − 2<span class="m">x</span> − 5 est <span class="m">f</span>′(<span class="m">x</span>) = 3<span class="m">x</span>² − 2.</p><p>Écris la fonction <code>newton(x, n)</code> qui part de la valeur <code>x</code> et applique <code>n</code> fois la méthode.</p>`,
      depart: `def newton(x, n):
    for i in range(n):
        f = x ** 3 - 2 * x - 5
        pente = 3 * x ** 2 - 2
        # à compléter : la nouvelle valeur de x
    return x
`,
      solution: `def newton(x, n):
    for i in range(n):
        f = x ** 3 - 2 * x - 5
        pente = 3 * x ** 2 - 2
        x = x - f / pente
    return x
`,
      tests: [{ appels: [["newton(2, 0)", "2"], ["newton(2, 1)", "2.1"], ["newton(3, 1)", "2.36"], ["newton(2, 5)", "2.0945514815423265"]] }],
      indices: ["Pour descendre de la hauteur f avec une telle pente, de combien faut-il reculer ?", "La nouvelle valeur remplace l'ancienne dans la même variable x."] },
    { t: "qcm", titre: "Quand la méthode déraille",
      q: "Que se passe-t-il si l'on part d'un point où la tangente est horizontale ?",
      choix: ["La méthode donne la solution du premier coup.", "La tangente ne coupe jamais l'axe : la méthode ne peut pas continuer.", "On retombe sur le point de départ."], bon: 1,
      retours: ["Une tangente horizontale reste à la même hauteur : elle ne rejoint pas l'axe.", null, "Il n'y a pas de point suivant du tout."],
      expl: "La pente vaut 0, et la formule demanderait de diviser par 0. Près d'un tel point, la tangente coupe l'axe très loin et la méthode part à la dérive. Il faut donc partir assez près de la solution. Bien employée, elle reste l'une des plus utilisées au monde : quand une calculatrice résout une équation, elle emploie souvent une méthode de cette famille." },
    { t: "quiz", numero: 6, titre: "À toi : d'autres équations",
      questions: [
        { q: "On cherche √10 : on résout x² − 10 = 0 en partant de 3. Quelle est la valeur après une étape ? Arrondis au centième.", nombre: 3.17, tol: 0.0051, retours: { "2.83": "f(3) = 9 − 10 = −1 est négatif : on avance vers la droite.", "0.17": "C'est le déplacement. Ajoute-le à 3.", "3.33": "C'est 10 ÷ 3. Fais la moyenne avec 3." }, sinon: "f(3) = −1 et f′(3) = 6. La valeur suivante est 3 − f(3) ÷ f′(3).", expl: "3 + 1/6 ≈ 3,17, à comparer à √10 ≈ 3,162." },
        { q: "On résout x³ − x − 1 = 0 en partant de 1. Quelle est la valeur après une étape ?", nombre: 1.5, retours: { "0.5": "f(1) = −1 : on avance vers la droite.", "2": "La pente en 1 est 3 × 1² − 1 = 2. Divise.", "3": "Il faut diviser par la pente, pas multiplier." }, sinon: "f(1) = −1. La dérivée est 3x² − 1 : que vaut-elle en 1 ?", expl: "f(1) = −1 et f′(1) = 2, donc 1 + 1/2 = 1,5." },
        { q: "Et après une deuxième étape ? Arrondis au centième.", nombre: 1.35, tol: 0.0051, retours: { "1.65": "f(1,5) est positif : il faut reculer.", "0.15": "C'est le déplacement. Retranche-le de 1,5." }, sinon: "f(1,5) = 0,875 et f′(1,5) = 3 × 2,25 − 1 = 5,75.", expl: "1,5 − 0,875 ÷ 5,75 ≈ 1,35. La solution est 1,3247… : encore deux étapes et l'on a cinq chiffres exacts." }] },
    { t: "lecon", synthese: true, titre: "Fiche de l'escale",
      texte: `<p><strong>Le problème.</strong> Résoudre une équation <span class="m">f</span>(<span class="m">x</span>) = 0 pour laquelle il n'existe pas de formule commode.</p>
<p><strong>La méthode.</strong> Remplacer la courbe par sa tangente et prendre le point où cette tangente coupe l'axe : <span class="m">x</span> − <span class="m">f</span>(<span class="m">x</span>) ÷ <span class="m">f</span>′(<span class="m">x</span>). Recommencer.</p>
<p><strong>La vitesse.</strong> Près de la solution, le nombre de chiffres exacts double à chaque étape.</p>
<p><strong>Le contexte.</strong> Newton, manuscrit de 1669 ; forme actuelle due à Raphson (1690) et Simpson (1740).</p>
<p><strong>Je sais…</strong></p><ul class="je-sais"><li>faire une étape de la méthode à partir de f et de f′</li><li>expliquer le rôle de la tangente</li><li>retrouver la méthode de Babylone comme cas particulier</li><li>dire dans quel cas la méthode échoue</li></ul>` },
  ] },
];

const ESCALES_CONT = [
{
  id: "galois", an: 1832, date: "1832", lieu: "Paris", genre: "figure", niveau: "Dès la Seconde",
  titre: "Évariste Galois", resume: "Vingt ans, une théorie, un duel",
  accroche: "Recalé deux fois à Polytechnique, emprisonné pour ses idées, mort à vingt ans. Ses soixante pages ont changé la façon de faire de l'algèbre.",
  etapes: [
    { t: "lecon", titre: "L'équation qui résiste",
      texte: `<p>Tu connais, ou tu connaîtras bientôt, la formule qui résout toute équation du second degré avec une racine carrée. Les scribes de Babylone résolvaient déjà de tels problèmes, sans formule, et al-Khwarizmi en a fait une théorie.</p>
<p>Au XVI<sup>e</sup> siècle, des mathématiciens italiens trouvent des formules pour le troisième et le quatrième degré. Elles sont longues, elles empilent racines carrées et racines cubiques, mais elles existent. Jérôme Cardan les publie en 1545.</p>
<p>Tout le monde s'attend à ce que le cinquième degré suive. Pendant près de trois siècles, les meilleurs s'y essaient. Aucun n'y parvient.</p>
<p>En 1824, un Norvégien de vingt-deux ans, Niels Abel, démontre l'impensable : <strong>il n'existe aucune formule générale pour le cinquième degré</strong>. Reste une question. Certaines équations de degré 5 se résolvent quand même. Lesquelles, et pourquoi celles-là ? La réponse vient d'un lycéen parisien.</p>` },
    { t: "quiz", titre: "Échanger les racines", widget: "permutations",
      intro: "L'idée de Galois : au lieu de chercher les solutions, regarder de quelles façons on peut les échanger entre elles. Voici trois solutions, notées x₁, x₂ et x₃, et deux mouvements. Explore.",
      questions: [
        { q: "De combien de façons différentes peut-on ranger trois objets ?", nombre: 6, retours: {"3":"C'est le nombre d'objets, ou de rotations. L'échange donne d'autres dispositions.","8":"Ce serait 2 × 2 × 2. Ici, le nombre de choix diminue à chaque place.","9":"Un même objet ne peut pas occuper deux places : on ne multiplie pas 3 par 3."}, sinon: "Combien de choix pour la première place ? Puis pour la deuxième ? Les dispositions rencontrées s'affichent dans l'outil.", expl: "Trois choix pour la première place, deux pour la deuxième, un pour la dernière : 3 × 2 × 1 = 6. Avec les deux mouvements proposés, on peut toutes les atteindre." },
        { q: "Combien de fois faut-il faire tourner les trois objets pour revenir à la disposition de départ ?", nombre: 3, retours: {"1":"Une rotation déplace les trois objets.","2":"Après deux rotations, chaque objet est encore déplacé.","6":"Six rotations conviennent, mais on revient au départ avant."}, sinon: "Clique sur « Faire tourner les trois » et compte jusqu'au retour à la disposition de départ.", expl: "Trois rotations ramènent chacun à sa place. Pour l'échange, deux suffisent." },
        { q: "Repars du début. Fais « échange puis rotation », note le résultat, recommence et fais « rotation puis échange ». Obtient-on la même disposition ?", choix: ["Oui", "Non"], bon: 1, retours: ["Recommence en notant la disposition obtenue dans chaque cas : elles diffèrent.",null], expl: "Non : l'ordre des mouvements compte. C'est la grande différence avec l'addition ou la multiplication des nombres, où 2 × 3 = 3 × 2." },
        { q: "Une équation de degré 5 a cinq solutions. De combien de façons peut-on les ranger ?", nombre: 120, retours: {"15":"Il faut multiplier les nombres de choix, pas les additionner.","24":"C'est 4 × 3 × 2 × 1. Il y a cinq choix pour la première place.","25":"5 × 5 compte les façons de choisir deux solutions, avec répétition.","32":"2⁵ compterait des réponses par oui ou non.","3125":"Une solution déjà placée ne peut plus servir : 5, puis 4, puis 3 choix…"}, sinon: "Cinq choix pour la première place, quatre pour la suivante, et ainsi de suite.", expl: "5 × 4 × 3 × 2 × 1 = 120. Galois montre que la façon dont ces 120 dispositions se combinent entre elles décide de tout : pour 2, 3 ou 4 solutions, leur structure permet une formule ; pour 5, elle l'interdit." },
      ] },
    { t: "lecon", titre: "Une vie de vingt ans",
      texte: `<p><strong>Évariste Galois</strong> naît en 1811 à Bourg-la-Reine, près de Paris. Au lycée Louis-le-Grand, il découvre les mathématiques à quinze ans et lit en quelques jours des traités destinés aux savants. Ses professeurs le trouvent brillant et insupportable.</p>
<p>Il échoue deux fois au concours de l'École polytechnique. En 1829, son père, maire de Bourg-la-Reine, se suicide après une campagne de calomnies. Évariste entre à l'École préparatoire, la future École normale ; il en est renvoyé après la révolution de 1830 pour avoir attaqué son directeur dans un journal.</p>
<p>Il envoie trois fois ses résultats à l'Académie des sciences. En 1829, le rapporteur est Cauchy, qui ne présente jamais le travail. Le deuxième mémoire, en 1830, est confié à Fourier, qui meurt peu après ; on ne le retrouve pas. Le troisième est rejeté en 1831 : le rapporteur, Poisson, le juge incompréhensible.</p>
<p>Républicain ardent sous le règne de Louis-Philippe, Galois est arrêté deux fois et passe plusieurs mois en prison. Le 30 mai 1832, peu après sa libération, il est blessé au ventre dans un duel au pistolet. Il meurt le lendemain. Il a vingt ans.</p>
<aside class="contexte"><strong>Quatorze ans d'attente.</strong> La veille du duel, Galois écrit à son ami Auguste Chevalier une lettre où il résume ses découvertes et demande qu'on les soumette aux grands mathématiciens d'Allemagne. Ses papiers sont publiés par Joseph Liouville en 1846. Il faut encore une génération pour qu'ils soient compris. La notion de groupe, qu'il a introduite, sert aujourd'hui en chimie, en physique des particules et en cryptographie.</aside>
<aside class="legende"><strong>Histoire ou légende ?</strong> On lit partout qu'il a rédigé toute sa théorie en une nuit, avant le duel. C'est faux : ses mémoires étaient écrits depuis des mois. Cette nuit-là, il les relit, les annote et rédige sa lettre. Dans une marge, il écrit bien qu'il n'a pas le temps : la phrase est authentique. On lit aussi que Cauchy aurait perdu ou méprisé son premier travail. Une lettre de 1830, retrouvée par l'historien René Taton, montre au contraire qu'il comptait le présenter ; il a sans doute conseillé à Galois de le remanier. Les raisons du duel restent obscures. Une histoire d'amour malheureuse est attestée par ses lettres ; la thèse d'un complot politique, souvent reprise, ne repose sur aucune preuve.</aside>` },
    { t: "code", titre: "Compter les dispositions", d: 1,
      caches: ["factorielle(4)", "factorielle(6)", "factorielle(10)"],
      enonce: `<p>Le nombre de façons de ranger <span class="m">n</span> objets est le produit 1 × 2 × 3 × … × <span class="m">n</span>. On l'appelle la factorielle de <span class="m">n</span>.</p><p>Écris la fonction <code>factorielle(n)</code>. Regarde ensuite à quelle vitesse elle grandit : combien de façons de ranger les 35 élèves d'une classe ?</p>`,
      depart: `def factorielle(n):
    produit = 1
    # à compléter
    return produit
`,
      solution: `def factorielle(n):
    produit = 1
    for k in range(1, n + 1):
        produit = produit * k
    return produit
`,
      tests: [{ appels: [["factorielle(1)", "1"], ["factorielle(3)", "6"], ["factorielle(5)", "120"], ["factorielle(20)", "2432902008176640000"]] }],
      interdit: ["import"],
      indices: ["k doit prendre les valeurs 1, 2, …, n : attention aux deux bornes de range.", "Même schéma que pour une somme, avec un produit. Pourquoi part-on de 1, et non de 0 ?"] },
    { t: "qcm", titre: "Ce que Galois a changé",
      q: "Pourquoi dit-on que Galois a transformé l'algèbre, au-delà du problème du cinquième degré ?",
      choix: ["Il a trouvé la formule du cinquième degré.", "Il a montré qu'on peut étudier un problème par la structure de ses symétries, sans jamais calculer ses solutions.", "Il a résolu toutes les équations par ordinateur."], bon: 1,
      retours: ["Cette formule n'existe pas : Abel l'a démontré, et Galois explique pourquoi.", null, "Il meurt plus d'un siècle avant le premier ordinateur."],
      expl: "Avant lui, faire de l'algèbre, c'est calculer des solutions. Après lui, c'est étudier des structures : ici, la façon dont les échanges de solutions se combinent. Ce changement de regard gagne ensuite toutes les mathématiques." },
    { t: "quiz", numero: 6, titre: "À toi : ranger des lettres",
      questions: [
        { q: "Combien de « mots » de six lettres, avec ou sans sens, peut-on écrire avec les six lettres de GALOIS ?", nombre: 720, retours: { "36": "Une lettre déjà placée ne peut plus servir : 6 × 5 × 4 × …", "120": "C'est le nombre de rangements de cinq lettres.", "21": "Il faut multiplier les nombres de choix, pas les additionner." }, sinon: "Six choix pour la première lettre, cinq pour la deuxième…", expl: "6 × 5 × 4 × 3 × 2 × 1 = 720." },
        { q: "Parmi eux, combien commencent par G et finissent par S ?", nombre: 24, retours: { "120": "Deux lettres sont fixées, pas une seule.", "48": "G est à gauche et S à droite : on ne peut pas les échanger.", "4": "Ces quatre lettres se rangent de plusieurs façons." }, sinon: "Il reste quatre lettres à ranger au milieu.", expl: "A, L, O et I se rangent de 4 × 3 × 2 × 1 = 24 façons." },
        { q: "On appelle M le mouvement « échanger les deux premières, puis faire tourner les trois ». Combien de fois faut-il faire M pour revenir au départ ? La manipulation de la deuxième étape peut t'aider.", nombre: 2, retours: { "6": "On revient au départ bien avant.", "3": "C'est le cas de la rotation seule.", "1": "Après un seul M, x₁ et x₃ sont échangées." }, sinon: "Pars de x₁ x₂ x₃ : l'échange donne x₂ x₁ x₃, puis la rotation donne x₃ x₂ x₁. Recommence.", expl: "M échange la première et la dernière. Le faire deux fois ramène au départ : un échange suivi d'une rotation est encore un échange." }] },
    { t: "lecon", synthese: true, titre: "Fiche de l'escale",
      texte: `<p><strong>Le problème.</strong> Il existe des formules pour résoudre les équations de degré 2, 3 et 4. Pourquoi pas de degré 5 ?</p>
<p><strong>La réponse.</strong> Abel (1824) prouve qu'il n'y a pas de formule générale. Galois explique pourquoi, en étudiant les façons d'échanger les solutions entre elles.</p>
<p><strong>À retenir.</strong> <span class="m">n</span> objets se rangent de 1 × 2 × … × <span class="m">n</span> façons. L'ordre dans lequel on enchaîne deux échanges compte.</p>
<p><strong>Le contexte.</strong> Évariste Galois (1811-1832). Mémoires rejetés de son vivant, publiés en 1846.</p>
<p><strong>Je sais…</strong></p><ul class="je-sais"><li>compter les façons de ranger n objets</li><li>montrer sur un exemple que l'ordre de deux échanges compte</li><li>raconter la vie de Galois en séparant les faits de la légende</li><li>dire ce qu'Abel et Galois ont démontré</li></ul>` },
  ] },
{
  id: "cantor", an: 1874, date: "1874", lieu: "Halle, Allemagne", genre: "figure", niveau: "Dès la Seconde",
  titre: "Cantor et les infinis", resume: "Il y a plusieurs tailles d'infini",
  accroche: "Y a-t-il plus de nombres entiers que de nombres pairs ? Cantor prend la question au sérieux, et découvre que certains infinis sont plus grands que d'autres.",
  etapes: [
    { t: "pari", titre: "Pairs et entiers",
      q: "On compare deux collections infinies : tous les entiers 1, 2, 3, 4… et tous les nombres pairs 2, 4, 6, 8… Laquelle contient le plus de nombres ?",
      choix: ["Les entiers : il y en a deux fois plus.", "Autant dans les deux.", "La question n'a pas de sens pour des collections infinies."] },
    { t: "quiz", titre: "Compter sans compter",
      intro: "Pour savoir s'il y a autant de chaises que d'élèves dans une salle, inutile de compter : il suffit de demander à chacun de s'asseoir. S'il ne reste ni chaise vide ni élève debout, il y en a autant. Cantor applique cette idée aux collections infinies.",
      doc: `<table class="donnees"><thead><tr><th>Entier</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>…</td><td><span class="m">n</span></td></tr></thead><tbody><tr><th>Nombre pair associé</th><td>2</td><td>4</td><td>6</td><td>8</td><td>10</td><td>…</td><td>2<span class="m">n</span></td></tr></tbody></table>`,
      questions: [
        { q: "Dans ce tableau, quel nombre pair est associé à l'entier 50 ?", nombre: 100, retours: {"25":"C'est la moitié. Le tableau associe à chaque entier son double.","50":"50 est l'entier de départ. Quel nombre pair est écrit au-dessous ?"}, sinon: "À l'entier n, le tableau associe 2n.", expl: "À chaque entier n, on associe son double 2n." },
        { q: "Y a-t-il un nombre pair qui n'est associé à aucun entier ?", choix: ["Oui, les très grands.", "Non : tout nombre pair est le double d'un entier.", "Oui, le nombre 2."], bon: 1, retours: ["Prends un très grand nombre pair, comme 2 000 000 : sa moitié est un entier.",null,"2 est associé à l'entier 1."], expl: "1 000 000 est associé à 500 000, et ainsi de suite. Aucun nombre pair ne reste seul, aucun entier non plus." },
        { q: "Que faut-il en conclure ?", choix: ["Il y a autant de nombres pairs que d'entiers.", "Il y a deux fois moins de nombres pairs.", "Le tableau est truqué."], bon: 0, retours: [null,"C'est l'intuition du fini. Le critère des chaises dit autre chose : personne ne reste seul.","Vérifie : chaque entier a un double, et chaque nombre pair a une moitié entière."], expl: "Chaque entier a son nombre pair, chaque nombre pair a son entier. Selon le critère des chaises, il y en a autant. Pour l'infini, une partie peut être aussi grande que le tout." },
      ] },
    { t: "manip", titre: "La suite qui n'est jamais dans la liste", widget: "diagonale",
      intro: `<p>Tous les infinis ont-ils alors la même taille ? Cantor montre que non. Voici une liste de suites de 0 et de 1. Chacune continue sans fin, la liste aussi.</p><p>On fabrique une nouvelle suite en descendant la diagonale : à chaque rang, on prend le <strong>contraire</strong> du terme encadré. Clique sur les cases pour modifier la liste, et essaie de faire en sorte que la suite fabriquée y figure.</p>`,
      expl: "La suite fabriquée diffère de la suite n° 1 au rang 1, de la suite n° 2 au rang 2, et ainsi de suite. Elle ne peut être égale à aucune. Quelle que soit la liste, même infinie, il manque toujours au moins une suite : on ne peut pas numéroter toutes les suites de 0 et de 1. Il y en a strictement plus que d'entiers." },
    { t: "lecon", titre: "Un paradis contesté",
      texte: `<p>Georg <strong>Cantor</strong> naît en 1845 à Saint-Pétersbourg et fait toute sa carrière à l'université de Halle, en Allemagne. En 1874, il publie le résultat qui change tout : on peut numéroter les fractions, 1<sup>re</sup>, 2<sup>e</sup>, 3<sup>e</sup>… sans en oublier une seule, mais on ne peut pas numéroter tous les nombres réels. Il existe donc au moins deux infinis de tailles différentes.</p>
<p>L'argument de la diagonale, que tu viens de manipuler, est une seconde preuve, plus simple, qu'il donne en 1891. Elle s'applique aux nombres réels parce qu'un nombre entre 0 et 1 s'écrit comme une suite infinie de chiffres.</p>
<p>Cantor va plus loin : il construit une échelle sans fin d'infinis de plus en plus grands, et apprend à calculer avec eux.</p>
<aside class="contexte"><strong>Une réception violente.</strong> L'infini « achevé » est alors suspect : depuis Aristote, on admet seulement que l'on peut toujours continuer, pas qu'une collection infinie existe d'un seul bloc. Leopold Kronecker, mathématicien influent de Berlin, combat les idées de Cantor et lui barre l'accès aux postes prestigieux. Cantor traverse à partir de 1884 de graves épisodes de dépression et meurt en 1918 dans une clinique de Halle. À cette date, sa théorie des ensembles est en passe de devenir le langage commun des mathématiques. David Hilbert parle du paradis que Cantor a créé, et dont nul ne doit pouvoir chasser les mathématiciens.</aside>
<aside class="legende"><strong>Histoire ou légende ?</strong> On répète que « les mathématiques ont rendu Cantor fou ». Rien ne l'établit. Les historiens décrivent une maladie dépressive récurrente, que l'hostilité de ses collègues et des deuils familiaux ont sans doute aggravée, mais qu'ils n'expliquent pas. Galilée, dès 1638, avait remarqué qu'il y a autant de carrés parfaits que d'entiers ; il en avait conclu qu'on ne peut pas comparer les infinis. Cantor a osé conclure le contraire.</aside>` },
    { t: "qcm", titre: "Et les fractions ?",
      q: "Entre deux entiers, il y a une infinité de fractions. Y a-t-il plus de fractions que d'entiers ?",
      choix: ["Oui, infiniment plus.", "Non : on peut numéroter toutes les fractions, il y en a autant que d'entiers.", "On ne sait pas."], bon: 1,
      retours: ["C'est ce que l'on croit d'abord. Mais peut-on les numéroter ?", null, "On le sait depuis 1874."],
      expl: "On range les fractions par « taille » : d'abord celles dont numérateur et dénominateur ont pour somme 2, puis 3, puis 4… Chaque groupe est fini, donc on peut les numéroter l'une après l'autre sans en oublier. Les fractions ne sont pas plus nombreuses que les entiers. Les nombres réels, eux, le sont : ce sont les irrationnels, comme √2 et π, qui font la différence." },
    { t: "quiz", numero: 6, titre: "À toi : numéroter l'infini",
      questions: [
        { q: "On numérote les multiples de 5 : au numéro 1, on associe 5 ; au numéro 2, 10 ; au numéro 3, 15… Quel est le numéro de 135 ?", nombre: 27, retours: { "675": "C'est 135 × 5. On cherche le numéro n tel que 5n = 135.", "26": "La numérotation commence à 1, avec 5." }, sinon: "Au numéro n, on associe 5n.", expl: "135 = 5 × 27. Tout multiple de 5 a son numéro : il y en a autant que d'entiers." },
        { q: "On numérote les entiers relatifs dans cet ordre : 0, 1, −1, 2, −2, 3, −3… Le premier, 0, porte le numéro 1. Quel est le numéro de −50 ?", nombre: 101, retours: { "100": "C'est le numéro de 50. Le nombre −50 vient juste après.", "51": "Entre 0 et −50, on passe aussi par les nombres positifs.", "50": "On passe par deux nombres à chaque fois, un positif et un négatif." }, sinon: "Cherche d'abord le numéro de −1, de −2, de −3 : que remarques-tu ?", expl: "−1, −2, −3 portent les numéros 3, 5, 7 : −n porte le numéro 2n + 1. Donc −50 porte le numéro 101. Il y a autant de relatifs que d'entiers positifs !" },
        { q: "Pour numéroter les fractions, on les groupe selon la somme du numérateur et du dénominateur : d'abord 1/1 (somme 2), puis 1/2 et 2/1 (somme 3), et ainsi de suite. Combien de fractions dans les groupes de somme 2, 3, 4 et 5 réunis ?", nombre: 10, retours: { "14": "C'est 2 + 3 + 4 + 5. Le groupe de somme 2 ne contient qu'une fraction.", "4": "C'est le nombre de groupes, ou de fractions du dernier groupe." }, sinon: "Compte le nombre de fractions de chaque groupe : 1, puis 2, puis…", expl: "1 + 2 + 3 + 4 = 10. Chaque groupe est fini : en les parcourant l'un après l'autre, on n'oublie aucune fraction." }] },
    { t: "lecon", synthese: true, titre: "Fiche de l'escale",
      texte: `<p><strong>Le problème.</strong> Peut-on comparer la taille de deux collections infinies ?</p>
<p><strong>L'idée.</strong> Deux collections ont la même taille si l'on peut associer chaque élément de l'une à un élément de l'autre, sans oubli ni répétition.</p>
<p><strong>Les surprises.</strong> Il y a autant de nombres pairs, et autant de fractions, que d'entiers. Mais il y a strictement plus de nombres réels : aucune liste ne les contient tous.</p>
<p><strong>La preuve.</strong> L'argument de la diagonale fabrique un élément absent de n'importe quelle liste.</p>
<p><strong>Le contexte.</strong> Georg Cantor, Halle, 1874 et 1891.</p>
<p><strong>Je sais…</strong></p><ul class="je-sais"><li>montrer qu'il y a autant de nombres pairs que d'entiers</li><li>refaire l'argument de la diagonale sur une liste</li><li>dire quels ensembles de nombres on peut numéroter</li><li>raconter pourquoi les idées de Cantor ont été combattues</li></ul>` },
  ] },
{
  id: "hilbert", an: 1924, date: "1924", lieu: "Göttingen, Allemagne", genre: "paradoxe", niveau: "Dès la Seconde",
  titre: "L'hôtel de Hilbert", resume: "Complet, mais toujours une chambre libre",
  accroche: "Un hôtel affiche complet. Un client arrive, puis un car, puis une infinité de voyageurs. Le réceptionniste trouve une chambre pour chacun.",
  etapes: [
    { t: "pari", titre: "Complet",
      q: "Un hôtel possède une infinité de chambres, numérotées 1, 2, 3, 4… Toutes sont occupées. Un voyageur se présente à la réception. Peut-on le loger sans mettre personne dehors ?",
      choix: ["Non : l'hôtel est complet.", "Oui, dans la dernière chambre.", "Oui, en déplaçant les clients."] },
    { t: "quiz", titre: "À la réception", widget: "hotel",
      intro: "Tu tiens la réception. Fais arriver un client, puis un car qui transporte une infinité de passagers, et regarde où chacun se retrouve.",
      questions: [
        { q: "Un client arrive. Où va le client qui occupait la chambre 7 ?", nombre: 8, retours: {"1":"La chambre 1 est pour le nouveau client.","6":"La chambre 6 est encore occupée, et il faut libérer la chambre 1.","14":"Ce serait pour un car infini. Pour un seul client, un décalage d'une chambre suffit."}, sinon: "Clique sur « Un client arrive » et cherche le client de la chambre 7.", expl: "Chacun passe de sa chambre n à la chambre n + 1. Tout le monde a une chambre suivante, puisque les numéros ne s'arrêtent jamais. La chambre 1 est libre." },
        { q: "Pourquoi la réponse « dans la dernière chambre » ne marche-t-elle pas ?", choix: ["Parce qu'elle est trop loin.", "Parce qu'il n'y a pas de dernière chambre.", "Parce qu'elle est réservée."], bon: 1, retours: ["Il n'est pas question de distance. Quel serait le numéro de cette chambre ?",null,"Rien ne le dit. Quel serait le numéro de cette chambre ?"], expl: "Après chaque chambre, il y en a une autre. C'est précisément ce qui rend le déplacement possible : personne ne se retrouve au bout du couloir." },
        { q: "Recommence, puis fais arriver un car infini. Où va le client qui occupait la chambre 7 ?", nombre: 14, retours: {"8":"Décaler d'une chambre ne libère qu'une place. Il en faut une infinité.","15":"As-tu bien cliqué sur « Recommencer » avant de faire venir le car ?","49":"Le numéro est doublé, pas mis au carré."}, sinon: "Recommence, clique sur « Un car infini arrive » et cherche le client de la chambre 7.", expl: "Chacun passe de la chambre n à la chambre 2n. Les anciens clients occupent les chambres paires." },
        { q: "Quelles chambres sont alors libres pour les passagers du car ?", choix: ["Aucune", "La chambre 1 seulement", "Toutes les chambres impaires"], bon: 2, retours: ["Les anciens clients sont dans des chambres aux numéros doublés. Quels numéros ne sont pas des doubles ?","La 1 est libre, mais aussi la 3, la 5…",null], expl: "1, 3, 5, 7… : une infinité de chambres libres. Le premier passager prend la 1, le deuxième la 3, le n-ième la chambre 2n − 1." },
      ] },
    { t: "lecon", titre: "Une leçon à Göttingen",
      texte: `<p>David <strong>Hilbert</strong> est, dans les années 1920, le mathématicien le plus influent du monde. À Göttingen, il a fait de l'université le centre des mathématiques mondiales. Pendant l'hiver 1924-1925, il donne un cours sur l'infini et invente cet hôtel pour faire sentir à ses étudiants ce que Cantor a démontré.</p>
<p>Il n'y a là aucun tour de magie. Dire que l'hôtel est complet, c'est dire que chaque chambre a un client. Dire qu'on peut loger quelqu'un de plus, c'est dire qu'il y a autant d'entiers à partir de 2 que d'entiers à partir de 1. Pour une collection finie, « complet » et « plus de place » veulent dire la même chose. Pour une collection infinie, non.</p>
<p>C'est d'ailleurs une façon de définir l'infini : une collection est infinie quand on peut l'associer, élément par élément, à une partie d'elle-même plus petite que le tout, comme les entiers aux nombres pairs.</p>
<aside class="contexte"><strong>La limite de l'hôtel.</strong> L'hôtel absorbe un client, un car infini, et même une infinité de cars infinis. Mais il ne peut pas loger un voyageur par nombre réel : Cantor a montré qu'il y en a trop pour qu'on puisse leur donner à chacun un numéro de chambre.</aside>
<aside class="legende"><strong>Histoire ou légende ?</strong> Hilbert n'a jamais publié son hôtel. L'histoire est devenue célèbre grâce au physicien George Gamow, qui la raconte en 1947 dans un livre de vulgarisation. Le texte du cours de 1924-1925 n'a été édité qu'en 2013.</aside>` },
    { t: "qcm", titre: "Trois voyageurs d'un coup",
      q: "L'hôtel est de nouveau complet. Trois voyageurs arrivent ensemble. Quelle consigne donner aux clients ?",
      choix: ["Chacun passe de la chambre n à la chambre n + 3.", "Chacun passe de la chambre n à la chambre 3n.", "Les deux consignes conviennent."], bon: 2,
      retours: ["Cela marche, et c'est la consigne la plus économe. Mais l'autre libère aussi assez de chambres.", "Cela marche, mais ce n'est pas la seule possibilité.", null],
      expl: "Avec n + 3, on libère exactement les chambres 1, 2 et 3. Avec 3n, on en libère une infinité, bien plus qu'il n'en faut. Dans les deux cas, personne ne dort dehors." },
    { t: "quiz", numero: 5, titre: "À toi : de garde à la réception",
      questions: [
        { q: "L'hôtel est complet. Un groupe de 5 voyageurs arrive. Tu choisis la consigne la plus économe. Où va le client de la chambre 12 ?", nombre: 17, retours: { "13": "Il faut libérer cinq chambres, pas une.", "24": "Doubler les numéros libère une infinité de chambres : c'est plus qu'il n'en faut.", "60": "Il suffit de décaler, pas de multiplier." }, sinon: "Pour libérer les chambres 1 à 5, chacun avance de cinq numéros.", expl: "Chacun passe de n à n + 5 : le client de la 12 va en 17." },
        { q: "L'hôtel est complet. Un car infini arrive, puis un voyageur seul. Où se retrouve le client qui occupait la chambre 10 ?", nombre: 21, retours: { "20": "C'est sa chambre après l'arrivée du car. Il reste un voyageur à loger.", "22": "Attention à l'ordre : le car d'abord, le voyageur ensuite.", "11": "Il faut aussi tenir compte du car." }, sinon: "Deux déplacements de suite : d'abord n devient 2n, puis on ajoute 1.", expl: "10 → 20 → 21. Dans l'autre ordre, il serait en 22 : comme chez Galois, l'ordre compte." },
        { q: "Deux cars infinis arrivent en même temps. Les clients passent de n à 3n. Les passagers du premier car prennent les chambres 1, 4, 7, 10…, ceux du second les chambres 2, 5, 8, 11… Quelle est la chambre du 20ᵉ passager du second car ?", nombre: 59, retours: { "60": "La chambre 60 est occupée par un ancien client : c'est un multiple de 3.", "58": "C'est la chambre du 20ᵉ passager du premier car.", "40": "Les numéros avancent de 3 en 3." }, sinon: "Le n-ième passager du second car prend la chambre 3n − 1.", expl: "3 × 20 − 1 = 59. Toutes les chambres sont occupées, et personne n'a été refusé." }] },
    { t: "lecon", synthese: true, titre: "Fiche de l'escale",
      texte: `<p><strong>Le paradoxe.</strong> Un hôtel aux chambres en nombre infini, toutes occupées, peut encore accueillir de nouveaux clients.</p>
<p><strong>L'explication.</strong> Un client de plus : chacun passe de <span class="m">n</span> à <span class="m">n</span> + 1. Une infinité de clients : chacun passe de <span class="m">n</span> à 2<span class="m">n</span>, ce qui libère les chambres impaires.</p>
<p><strong>La leçon.</strong> Une collection infinie peut avoir la même taille que l'une de ses parties. Ce qui est vrai du fini ne l'est pas forcément de l'infini.</p>
<p><strong>Le contexte.</strong> David Hilbert, cours de 1924-1925 à Göttingen. Popularisé par George Gamow en 1947.</p>
<p><strong>Je sais…</strong></p><ul class="je-sais"><li>loger un client, puis une infinité de clients, dans l'hôtel complet</li><li>expliquer pourquoi il n'y a pas de dernière chambre</li><li>relier l'hôtel aux résultats de Cantor</li><li>dire ce que l'hôtel ne peut pas accueillir</li></ul>` },
  ] },
{
  id: "turing", an: 1936, date: "1936", lieu: "Cambridge, Angleterre", genre: "figure", niveau: "Dès la Seconde",
  titre: "Turing et la machine universelle", resume: "Un ruban, une tête de lecture, et tous les calculs possibles",
  accroche: "Pour répondre à une question de logique, un chercheur de vingt-trois ans imagine une machine. Elle n'existe que sur le papier. Tu en as une dans la poche.",
  etapes: [
    { t: "lecon", titre: "Qu'est-ce que calculer ?",
      texte: `<p>En 1928, David Hilbert pose une question à tous les mathématiciens : existe-t-il un procédé mécanique, applicable sans réfléchir, qui permette de décider si n'importe quel énoncé mathématique est démontrable ? La question porte un nom allemand : <em>Entscheidungsproblem</em>, le problème de la décision.</p>
<p>Pour y répondre, il faut d'abord dire ce qu'est un « procédé mécanique ». Tout le monde en a une idée vague. Personne n'en a de définition.</p>
<p>En 1936, Alan <strong>Turing</strong>, jeune chercheur à Cambridge, en propose une. Il observe ce que fait une personne qui calcule sur du papier : elle regarde un symbole, elle en écrit un autre, elle déplace son regard, elle change d'état d'esprit selon ce qu'elle vient de lire. Il réduit tout cela à une machine imaginaire d'une simplicité extrême.</p>` },
    { t: "quiz", titre: "Fais tourner la machine", widget: "turing",
      intro: "La machine a un ruban divisé en cases, une tête qui lit une case à la fois, et une table de règles. À chaque pas, elle lit un symbole, en écrit un, se déplace d'une case ou s'arrête. Rien d'autre. Essaie les deux programmes.",
      questions: [
        { q: "Programme « Inverser les chiffres », ruban 1011. Qu'y a-t-il sur le ruban à l'arrêt ?", choix: ["1011", "0100", "1101", "0000"], bon: 1, retours: ["C'est le ruban de départ : chaque chiffre a été changé.",null,"Remplace chaque chiffre par l'autre, un par un, de gauche à droite.","Les 0 deviennent des 1."], expl: "Chaque 1 est remplacé par 0 et chaque 0 par 1. La machine s'arrête quand elle lit une case vide." },
        { q: "Combien de pas la machine a-t-elle effectués ?", nombre: 5, unite: "pas", retours: {"3":"Un pas par chiffre, déjà : le ruban en porte quatre.","4":"Après le quatrième chiffre, la machine doit encore lire une case vide pour savoir qu'elle a fini."}, sinon: "Relance le programme pas à pas et lis le compteur à l'arrêt.", expl: "Quatre pas pour les quatre chiffres, et un cinquième pour lire la case vide et s'arrêter." },
        { q: "Programme « Ajouter 1 en binaire », ruban 1011 (onze en binaire). Quel est le résultat ?", choix: ["1100", "1012", "1010", "0100"], bon: 0, retours: [null,"En binaire, il n'y a que des 0 et des 1.","Onze plus un font douze. 1010 vaut dix.","0100 est le résultat de l'autre programme."], expl: "1100, c'est-à-dire douze. La machine part de la droite, transforme les 1 en 0 tant qu'elle en rencontre (ce sont les retenues), puis transforme le premier 0 en 1 et s'arrête." },
        { q: "Même programme, ruban 111 (sept). Que se passe-t-il ?", choix: ["La machine ne s'arrête jamais.", "Elle écrit 1 dans une case vide à gauche : le ruban porte 1000.", "Elle s'arrête sur 000."], bon: 1, retours: ["Elle s'arrête dès qu'elle a pu écrire un 1.",null,"Il reste une retenue : que fait la machine quand elle lit une case vide ?"], expl: "Les trois 1 deviennent 0, la tête arrive sur une case vide et y écrit 1 : 1000, c'est-à-dire huit. Le ruban s'allonge autant que nécessaire." },
      ] },
    { t: "lecon", titre: "Une machine pour toutes les machines",
      texte: `<p>Avec des tables de règles plus longues, une telle machine peut additionner, multiplier, trier, et faire tout ce que fait un ordinateur d'aujourd'hui. Turing montre davantage : on peut écrire la table d'une machine sur le ruban d'une autre. Il existe donc une machine <strong>universelle</strong>, capable d'imiter toutes les autres pourvu qu'on lui fournisse leur table. Le programme devient une donnée. C'est l'idée de l'ordinateur, dix ans avant sa construction.</p>
<p>Il répond aussi à Hilbert, et la réponse est non. Aucune machine ne peut, en examinant un programme quelconque, dire à coup sûr s'il finira par s'arrêter. Il existe des questions précises qu'aucun calcul ne tranchera jamais. Le logicien américain Alonzo Church arrive la même année à la même conclusion par une autre voie.</p>
<aside class="contexte"><strong>Bletchley Park.</strong> Pendant la Seconde Guerre mondiale, Turing travaille au centre britannique de décryptage. Il y conçoit des machines qui retrouvent chaque jour les réglages d'Enigma, la machine à chiffrer de l'armée allemande, en prolongeant le travail accompli avant-guerre par trois mathématiciens polonais, dont Marian Rejewski. En 1950, il pose une autre question qui n'a pas fini d'occuper le monde : une machine peut-elle penser ?</aside>
<aside class="contexte"><strong>1952.</strong> L'homosexualité est alors un délit au Royaume-Uni. Turing est condamné et contraint à un traitement hormonal. Il meurt en 1954, à quarante et un ans, empoisonné au cyanure ; l'enquête conclut à un suicide. Le gouvernement britannique lui présente des excuses officielles en 2009, et il est gracié à titre posthume en 2013.</aside>
<aside class="legende"><strong>Histoire ou légende ?</strong> La pomme croquée du logo d'Apple serait un hommage à Turing, près duquel on a retrouvé une pomme entamée. Le dessinateur du logo a démenti : la morsure sert seulement à ce qu'on ne prenne pas la pomme pour une cerise. Et Turing n'a pas « cassé Enigma tout seul » : des milliers de personnes travaillaient à Bletchley Park, dont une majorité de femmes.</aside>` },
    { t: "code", titre: "Le premier programme, en Python", d: 1,
      caches: ["inverser('0')", "inverser('1100')", "inverser('')"],
      enonce: `<p>Écris la fonction <code>inverser(ruban)</code> qui fait le travail du premier programme de la machine : elle reçoit une chaîne de 0 et de 1 et renvoie la chaîne où chaque chiffre est remplacé par l'autre.</p>`,
      depart: `def inverser(ruban):
    resultat = ""
    for symbole in ruban:
        # à compléter
        pass
    return resultat
`,
      solution: `def inverser(ruban):
    resultat = ""
    for symbole in ruban:
        if symbole == "0":
            resultat = resultat + "1"
        else:
            resultat = resultat + "0"
    return resultat
`,
      tests: [{ appels: [["inverser('1011')", "'0100'"], ["inverser('000')", "'111'"], ["inverser('1')", "'0'"], ["inverser('0110')", "'1001'"]] }],
      indices: ["La boucle lit le ruban symbole après symbole, comme la tête de la machine.", "Si le symbole est \"0\", on ajoute \"1\" au résultat ; sinon, on ajoute \"0\".", "Le signe + met deux textes bout à bout."] },
    { t: "qcm", titre: "Ce qu'aucune machine ne fera",
      q: "Turing démontre qu'aucun programme ne peut examiner n'importe quel autre programme et dire à coup sûr s'il finira par s'arrêter. Qu'est-ce que cela signifie ?",
      choix: ["Que les ordinateurs de 1936 étaient trop lents.", "Qu'il existe des questions bien posées auxquelles aucun calcul, sur aucune machine, ne peut répondre dans tous les cas.", "Que les programmes ne s'arrêtent jamais."], bon: 1,
      retours: ["Il n'y avait aucun ordinateur en 1936, et le résultat ne dépend pas de la vitesse.", null, "La plupart s'arrêtent très bien. Le problème est de le garantir pour tous à la fois."],
      expl: "Ce n'est pas une question de puissance ou de temps : c'est une impossibilité démontrée, comme l'irrationalité de √2 ou l'absence de formule pour le cinquième degré. En définissant précisément ce qu'est un calcul, Turing a aussi tracé sa frontière." },
    { t: "quiz", numero: 6, titre: "À toi : dans la tête de la machine",
      intro: "Le programme « Ajouter 1 en binaire » part du chiffre de droite. S'il lit 1, il écrit 0 et va à gauche. S'il lit 0 ou une case vide, il écrit 1 et s'arrête. Réponds sans l'outil, puis vérifie.",
      questions: [
        { q: "On lance ce programme sur le ruban 10111, c'est-à-dire vingt-trois. Combien de pas fait la machine, le dernier compris ?", nombre: 4, unite: "pas", retours: { "3": "Ce sont les trois retenues. Il reste à écrire le 1 final.", "5": "Elle s'arrête dès qu'elle lit un 0 : elle ne visite pas toutes les cases." }, sinon: "Suis la tête : elle lit 1, puis 1, puis 1, puis…", expl: "Trois 1 deviennent 0, puis le 0 devient 1 et la machine s'arrête : 4 pas. Le ruban porte 11000, c'est-à-dire vingt-quatre." },
        { q: "On part du ruban 0 et on lance le programme dix fois de suite. Qu'y a-t-il sur le ruban ? Écris la suite de 0 et de 1.", nombre: 1010, retours: { "10": "Écris dix en binaire.", "1011": "Ce serait après onze passages.", "1001": "Ce serait après neuf passages." }, sinon: "Compte en binaire : 1, 10, 11, 100, 101…", expl: "Dix s'écrit 1010 : 8 + 2." },
        { q: "Parmi les rubans de 0 (zéro) à 111 (sept), lequel demande le plus de pas ? Donne ce nombre de pas.", nombre: 4, unite: "pas", retours: { "3": "Après les trois 1, la machine doit encore écrire un 1 dans une case vide." }, sinon: "Plus il y a de 1 à droite, plus la retenue va loin.", expl: "C'est 111 : trois retenues, puis un 1 écrit dans une case vide. Ajouter 1 est parfois plus long qu'il n'y paraît, comme passer de 999 à 1 000." }] },
    { t: "lecon", synthese: true, titre: "Fiche de l'escale",
      texte: `<p><strong>Le problème.</strong> Définir précisément ce qu'est un calcul, pour savoir si tout problème mathématique peut être résolu mécaniquement.</p>
<p><strong>L'idée.</strong> Une machine imaginaire : un ruban, une tête qui lit et écrit un symbole à la fois, une table de règles.</p>
<p><strong>Deux résultats.</strong> Il existe une machine universelle, qui exécute n'importe quelle table qu'on lui fournit. Et il existe des questions qu'aucune machine ne peut trancher, comme celle de l'arrêt des programmes.</p>
<p><strong>Le contexte.</strong> Alan Turing (1912-1954), Cambridge, article de 1936. Décryptage d'Enigma à Bletchley Park.</p>
<p><strong>Je sais…</strong></p><ul class="je-sais"><li>exécuter pas à pas une machine de Turing simple</li><li>expliquer ce qu'est une machine universelle</li><li>dire ce que signifie le problème de l'arrêt</li><li>raconter la vie de Turing en séparant les faits de la légende</li></ul>` },
  ] },
{
  id: "fermat", an: 1995, date: "1637 · 1995", lieu: "De Toulouse à Princeton", genre: "figure", niveau: "Dès la Seconde, congruences en maths expertes",
  titre: "Fermat, la marge et la machine", resume: "Une phrase griffonnée en 1637, une preuve en 1995, une vérification par ordinateur en 2026",
  accroche: "Un magistrat toulousain écrit dans la marge d'un livre qu'il a une démonstration « merveilleuse ». Il faudra 358 ans pour en trouver une, et 31 ans de plus pour qu'une machine la vérifie.",
  etapes: [
    { t: "pari", titre: "Des cubes en deux cubes",
      q: "Pour les carrés, il y a des solutions : 3² + 4² = 5². Fermat affirme qu'avec des cubes, aucun trio d'entiers positifs ne vérifie a³ + b³ = c³. Qu'en penses-tu ?",
      choix: ["Il se trompe : en cherchant assez loin, on finira par en trouver.", "Il a raison, mais ce sera très difficile à prouver.", "Il a raison, et la preuve doit être courte puisqu'il l'a trouvée."] },
    { t: "lecon", titre: "Une note dans une marge",
      texte: `<p>Vers 1637, à Toulouse, <strong>Pierre de Fermat</strong> lit les <em>Arithmétiques</em> de Diophante, un livre grec du III<sup>e</sup> siècle, dans l'édition latine que Bachet de Méziriac a publiée en 1621. Diophante y explique comment écrire un carré comme somme de deux carrés, à la manière de 3² + 4² = 5².</p>
<p>Fermat écrit dans la marge, en latin, qu'il est au contraire impossible de partager un cube en deux cubes, une puissance quatrième en deux puissances quatrièmes, et en général une puissance quelconque au-delà du carré en deux puissances de même degré. Il ajoute qu'il en a découvert une démonstration « véritablement merveilleuse », que la marge est trop étroite pour contenir.</p>
<p>En langage d'aujourd'hui : pour tout entier <span class="m">n</span> ≥ 3, l'équation</p>
<p class="formule"><span class="m">a</span><sup><span class="m">n</span></sup> + <span class="m">b</span><sup><span class="m">n</span></sup> = <span class="m">c</span><sup><span class="m">n</span></sup></p>
<p>n'a aucune solution avec des entiers <span class="m">a</span>, <span class="m">b</span>, <span class="m">c</span> strictement positifs.</p>
<aside class="contexte"><strong>Toulouse, XVII<sup>e</sup> siècle.</strong> Fermat est conseiller au parlement de Toulouse, un magistrat. Les mathématiques sont son loisir, qu'il pratique par lettres avec le père Mersenne, Pascal ou Descartes. Tu l'as déjà croisé à l'escale du problème des partis. Il ne publie presque rien. Après sa mort, en 1665, son fils Samuel réédite le Diophante en 1670 en y imprimant les notes de son père. Le livre annoté par Fermat, lui, est perdu : on ne connaît la célèbre phrase que par cette réédition.</aside>` },
    { t: "quiz", titre: "Chercher, et presque trouver", widget: "fermat",
      intro: "Choisis un exposant, puis deux entiers a et b. La machine calcule aⁿ + bⁿ et cherche la puissance n-ième la plus proche. Le second bouton essaie tous les couples jusqu'à 60.",
      questions: [
        { q: "Exposant 2, a = 5 et b = 12. Quelle valeur de c convient ?", nombre: 13, retours: {"17":"17 est 5 + 12. Ce sont les carrés qu'il faut additionner.","169":"C'est c². Il reste à trouver c."}, sinon: "Calcule 5² + 12², puis cherche le nombre dont c'est le carré.", expl: "25 + 144 = 169 = 13². Avec l'exposant 2, les solutions abondent : ce sont les triplets pythagoriciens, connus des Babyloniens." },
        { q: "Exposant 3, a = 9 et b = 10. Que trouve-t-on ?", choix: ["Une solution : 9³ + 10³ = 12³", "12³ + 1 : on rate d'une seule unité", "Un écart de plusieurs centaines"], bon: 1, retours: ["Compare les deux nombres : 1 729 et 1 728.",null,"Calcule 9³ + 10³ = 729 + 1 000, puis 12³."], expl: "729 + 1 000 = 1 729 et 12³ = 1 728. Si près, et pourtant raté. Ces presque-solutions passionnaient le mathématicien indien Ramanujan." },
        { q: "Lance la recherche complète pour les exposants 3, 4 et 5. Que constates-tu ?", choix: ["Quelques solutions, très rares", "Aucune solution, seulement des presque-solutions", "Des solutions pour 4, aucune pour 3 et 5"], bon: 1, retours: ["Regarde l'écart affiché : il n'est jamais nul.",null,"Pour l'exposant 4 non plus, l'écart n'est jamais nul."], expl: "Aucune solution jusqu'à 60. Les ordinateurs ont poussé la recherche beaucoup plus loin, sans jamais en trouver." },
        { q: "Une recherche qui ne trouve aucune solution jusqu'à un milliard démontre-t-elle le théorème ?", choix: ["Oui, un milliard d'essais suffit", "Non : une solution pourrait exister plus loin", "Oui, si l'ordinateur ne s'est pas trompé"], bon: 1, retours: ["Et après un milliard ? Il reste une infinité d'entiers.",null,"Même sans erreur, l'ordinateur n'a examiné qu'un nombre fini de cas."], expl: "Il y a une infinité d'entiers. Aucune recherche, aussi longue soit-elle, ne remplace une démonstration valable pour tous." },
      ] },
    { t: "lecon", titre: "Trois siècles et demi de cas particuliers",
      texte: `<p>Fermat lui-même ne démontre qu'un cas : celui des puissances quatrièmes. Sa méthode, la <strong>descente infinie</strong>, montre qu'une solution en entraînerait une plus petite, puis une plus petite encore, sans fin. C'est impossible, puisque les entiers positifs ne peuvent pas décroître indéfiniment.</p>
<p>Ensuite, on avance exposant par exposant :</p>
<ul>
<li>en 1770, <strong>Euler</strong> traite les cubes ;</li>
<li>vers 1820, <strong>Sophie Germain</strong> élabore un plan d'attaque pour tous les exposants premiers et obtient le premier résultat général : un cas entier du théorème, pour tous les exposants premiers inférieurs à 100 ; Legendre le publie dans une note de bas de page ;</li>
<li>en 1825, Dirichlet et Legendre règlent l'exposant 5 ; en 1839, Lamé règle l'exposant 7 ;</li>
<li>en 1847, <strong>Kummer</strong> invente de nouveaux nombres et traite d'un coup une grande famille d'exposants, mais pas tous.</li>
</ul>
<p>Au XX<sup>e</sup> siècle, le problème change de visage. En 1984, Gerhard Frey remarque qu'une solution de l'équation de Fermat fabriquerait une courbe très étrange. En 1986, Ken Ribet démontre que cette courbe contredirait une conjecture formulée dans les années 1950 et 1960 par les Japonais Taniyama et Shimura. Démontrer cette conjecture suffirait donc à démontrer Fermat.</p>
<p>Le 23 juin 1993, à Cambridge, le Britannique <strong>Andrew Wiles</strong> annonce qu'il l'a démontrée, assez du moins pour conclure. En relisant son manuscrit, les spécialistes trouvent une faille. Wiles la contourne le 19 septembre 1994, avec son ancien élève Richard Taylor. La démonstration paraît en 1995 : un article de Wiles et un second, plus court, de Taylor et Wiles, soit 129 pages en tout.</p>
<aside class="legende"><strong>Histoire ou légende ?</strong> Fermat avait-il vraiment une démonstration ? Presque sûrement pas. Il n'en reparle jamais, alors qu'il expose plusieurs fois sa preuve du cas des puissances quatrièmes. Et celle de Wiles utilise des outils inventés trois siècles après lui. Wiles, de son côté, a raconté avoir découvert le problème à dix ans, dans un livre de bibliothèque, et s'être promis de le résoudre. Ce récit est le sien : on n'a que son témoignage, mais il n'a jamais été contredit.</aside>` },
    { t: "ordre", texte: true, titre: "Remettre l'histoire dans l'ordre", q: "Range ces événements du plus ancien au plus récent.",
      lignes: ["Fermat écrit sa note dans la marge de Diophante.", "Euler démontre le cas des cubes.", "Sophie Germain s'attaque à tous les exposants premiers.", "Kummer règle une grande famille d'exposants.", "Ribet relie Fermat à la conjecture de Taniyama et Shimura.", "Wiles annonce sa démonstration à Cambridge.", "Wiles et Taylor comblent la faille.", "Un ordinateur vérifie la démonstration ligne à ligne."],
      expl: "1637, 1770, vers 1820, 1847, 1986, 1993, 1994, 2026." },
    { t: "lecon", titre: "Démontrer, puis faire vérifier",
      texte: `<p>Une démonstration de 129 pages, appuyée sur des centaines d'autres articles, peu de gens au monde peuvent la lire en entier. La faille de 1993 a été repérée par des relecteurs humains. Comment être sûr qu'il n'en reste aucune ?</p>
<p>Depuis quelques années, on peut confier la vérification à un <strong>assistant de preuve</strong>, comme le logiciel <strong>Lean</strong>. On y réécrit chaque étape dans un langage si précis qu'un programme peut contrôler qu'elle découle des précédentes, jusqu'aux axiomes. Le programme ne comprend rien et ne devine rien : il refuse tout pas qui n'est pas justifié. C'est un calcul mécanique, au sens de Turing.</p>
<p>Traduire ainsi la preuve de Wiles paraissait un travail de plusieurs années. En 2024, le mathématicien Kevin Buzzard lance à Londres un projet collectif pour y parvenir. En septembre 2026, l'entreprise Anthropic annonce que son IA Claude, organisée en dizaines d'agents travaillant en parallèle, a produit en 11 jours une version complète vérifiée par Lean : environ 13 millions de lignes et près de 30 000 théorèmes intermédiaires. En novembre 2026, la même entreprise annonce que 1 000 agents d'une version plus récente, Claude Fable 5.2, ont refait le travail en une trentaine d'heures, à partir d'un plan et de 47 lemmes déjà démontrés.</p>
<aside class="legende"><strong>Histoire ou légende ?</strong> « L'IA a démontré le théorème de Fermat. » C'est faux. La démonstration est celle de Wiles et Taylor. Ce que les machines ont fait, c'est la <em>traduire</em> dans un langage que Lean peut contrôler. Ce qui est garanti, c'est que la démonstration ne contient aucune faille, et ce n'est pas rien. Mais l'idée vient des humains, et c'est Lean, pas l'IA, qui joue le rôle de juge.</aside>
<aside class="contexte"><strong>Deux machines, deux rôles.</strong> L'IA produit du texte plausible, et peut se tromper. Le vérificateur ne produit rien, mais il ne laisse passer aucune erreur. C'est l'association des deux qui donne un résultat sûr.</aside>` },
    { t: "code", titre: "Chasser les solutions", d: 2,
      caches: ["solutions(2, 20)", "solutions(4, 20)", "solutions(2, 5)"],
      enonce: `<p>Écris la fonction <code>solutions(n, N)</code> qui renvoie la liste de tous les triplets <code>(a, b, c)</code> d'entiers tels que 1 ≤ <span class="m">a</span> ≤ <span class="m">b</span> ≤ <span class="m">c</span> ≤ <span class="m">N</span> et <span class="m">a</span><sup><span class="m">n</span></sup> + <span class="m">b</span><sup><span class="m">n</span></sup> = <span class="m">c</span><sup><span class="m">n</span></sup>, rangés par <span class="m">a</span> croissant, puis par <span class="m">b</span> croissant.</p>
<p>Essaie ensuite <code>solutions(3, 40)</code> : le programme ne trouvera rien. Fermat avait raison, mais ton programme ne le prouve pas.</p>`,
      depart: `def solutions(n, N):
    liste = []
    for a in range(1, N + 1):
        for b in range(a, N + 1):
            for c in range(b, N + 1):
                pass    # à remplacer
    return liste
`,
      solution: `def solutions(n, N):
    liste = []
    for a in range(1, N + 1):
        for b in range(a, N + 1):
            for c in range(b, N + 1):
                if a**n + b**n == c**n:
                    liste.append((a, b, c))
    return liste
`,
      tests: [{ appels: [["solutions(2, 15)", "[(3, 4, 5), (5, 12, 13), (6, 8, 10), (9, 12, 15)]"], ["solutions(2, 10)", "[(3, 4, 5), (6, 8, 10)]"], ["solutions(3, 30)", "[]"]] }],
      indices: ["Les trois boucles parcourent déjà tous les triplets possibles : il reste à tester l'égalité.", "En Python, a puissance n s'écrit a**n.", "Quand l'égalité est vraie, on ajoute un triplet à la liste : append((…, …, …)), avec deux paires de parenthèses."] },
    { t: "qcm", titre: "Le piège des grands nombres",
      q: "En 1769, Euler conjecture qu'il faut au moins cinq puissances cinquièmes pour obtenir une puissance cinquième par addition. En 1966, deux chercheurs américains, Lander et Parkin, lancent une recherche par ordinateur et trouvent quatre puissances cinquièmes dont la somme est une puissance cinquième. Que montre cet épisode ?",
      choix: ["Qu'une conjecture vérifiée sur beaucoup d'exemples peut être fausse.", "Qu'Euler s'est trompé dans un calcul.", "Que le théorème de Fermat est faux pour l'exposant 5."], bon: 0,
      retours: [null, "Euler n'a pas fait d'erreur de calcul : il a généralisé à partir de cas qui marchaient.", "Fermat parle de deux puissances, pas de quatre : son théorème n'est pas touché."],
      expl: "Un seul contre-exemple suffit à réfuter une affirmation générale, et un ordinateur peut le trouver. Mais aucune liste d'exemples, si longue soit-elle, ne démontre qu'une affirmation est toujours vraie. Pour Fermat, il fallait une démonstration : l'ordinateur n'est intervenu qu'ensuite, pour la vérifier. Tu peux retrouver l'égalité de Lander et Parkin dans les Problèmes." },
    { t: "quiz", numero: 9, titre: "À toi : triplets et presque-solutions",
      questions: [
        { q: "20² + 21² est un carré parfait. De quel nombre ?", nombre: 29, retours: { "41": "C'est 20 + 21. Ce sont les carrés qu'il faut additionner.", "841": "C'est la somme des carrés. De quel nombre est-ce le carré ?" }, sinon: "Calcule 400 + 441, puis cherche la racine carrée.", expl: "400 + 441 = 841 = 29². Le triplet (20, 21, 29) est l'un des plus beaux : deux côtés consécutifs." },
        { q: "6³ + 8³ est tout proche d'un cube. De combien d'unités le manque-t-on ?", nombre: 1, retours: { "0": "Fermat dit que c'est impossible. Recalcule 216 + 512.", "728": "C'est la somme. Quel est le cube le plus proche ?" }, sinon: "Calcule 216 + 512, puis compare avec 9³.", expl: "216 + 512 = 728, et 9³ = 729. Une seule unité ! Euler a démontré que l'égalité n'arrive jamais." },
        { q: "Euler règle l'exposant 3. Or une solution pour l'exposant 6, 9 ou 12 en donnerait une pour l'exposant 3. Combien d'exposants, de 3 à 20, sont alors réglés d'un coup ?", nombre: 6, retours: { "5": "N'oublie pas l'exposant 3 lui-même.", "7": "21 dépasse 20." }, sinon: "Compte les multiples de 3 entre 3 et 20.", expl: "3, 6, 9, 12, 15 et 18. Avec les multiples de 4, réglés par Fermat, il ne reste jusqu'à 20 que 5, 7, 10, 11, 13, 14, 17 et 19." }] },
    { t: "lecon", synthese: true, titre: "Fiche de l'escale",
      texte: `<p><strong>L'énoncé.</strong> Pour tout entier <span class="m">n</span> ≥ 3, l'équation <span class="m">a</span><sup><span class="m">n</span></sup> + <span class="m">b</span><sup><span class="m">n</span></sup> = <span class="m">c</span><sup><span class="m">n</span></sup> n'a pas de solution en entiers strictement positifs. Pour <span class="m">n</span> = 2, il y en a une infinité.</p>
<p><strong>L'histoire.</strong> Note de Fermat vers 1637, publiée par son fils en 1670. Cas particuliers : Fermat (4), Euler (3), Sophie Germain, Dirichlet et Legendre (5), Lamé (7), Kummer. Démonstration complète : Wiles et Taylor, publiée en 1995.</p>
<p><strong>La vérification.</strong> En 2026, la démonstration est traduite en Lean par des agents d'IA et contrôlée étape par étape par le logiciel. L'IA n'a rien démontré de nouveau : elle a rendu la preuve vérifiable par une machine.</p>
<p><strong>La leçon.</strong> Des milliards d'essais ne démontrent rien ; un seul contre-exemple réfute. Une démonstration vaut pour tous les cas à la fois.</p>
<p><strong>Je sais…</strong></p><ul class="je-sais"><li>énoncer le théorème de Fermat et donner des triplets pythagoriciens</li><li>expliquer pourquoi une recherche par ordinateur ne suffit pas</li><li>situer les grandes étapes, de Fermat à Wiles</li><li>dire ce qu'une IA et un vérificateur de preuves ont fait en 2026, et ce qu'ils n'ont pas fait</li></ul>` },
  ] },
];

/* ----- Assemblage : les escales rejoignent leur époque, dans l'ordre chronologique ----- */
PARCOURS.splice(1, 0, { id: "moy", titre: "Moyen Âge", sous: "De l'Inde à l'Italie, par Bagdad", chapitres: [] });
[["ant", [...ESCALES_ANT, ...GRANDS_NOMS.ant]], ["moy", [...ESCALES_MOY, ...GRANDS_NOMS.moy]], ["mod", [...ESCALES_MOD, ...GRANDS_NOMS.mod]], ["cont", [...ESCALES_CONT, ...GRANDS_NOMS.cont]]].forEach(([id, liste]) => {
  const p = PARCOURS.find(q => q.id === id); p.chapitres.push(...liste); p.chapitres.sort((a, b) => a.an - b.an);
});
const NOMS_COURTS = { ...NOMS_COURTS_GN, bombelli: "Bombelli", babylone: "Babylone et √2", pythagore: "Pythagore", zenon: "Zénon", euclide: "Euclide", archimede: "Archimède", eratosthene: "Ératosthène", brahmagupta: "Brahmagupta", alkhwarizmi: "Al-Khwarizmi", fibonacci: "Fibonacci", partis: "Pascal et Fermat", newton: "Newton", konigsberg: "Euler", galois: "Galois", cantor: "Cantor", hilbert: "Hilbert", turing: "Turing", montyhall: "Monty Hall", fermat: "Fermat" };
PARCOURS.flatMap(p => p.chapitres).forEach((c, k) => { c.num = k + 1; c.court = NOMS_COURTS[c.id] || c.titre; });
A_VENIR.length = 0;

/* ----- Lexique des nouvelles escales ----- */
if (typeof LEXIQUE !== "undefined") LEXIQUE.push(
  { t: "Base soixante", c: "babylone", d: "Façon de compter des scribes de Mésopotamie, par paquets de soixante. Il nous en reste les minutes, les secondes et les degrés." },
  { t: "Méthode de Héron", c: "babylone", d: "Pour approcher √a : remplacer plusieurs fois x par la moyenne de x et de a ÷ x. Le nombre de chiffres exacts double à peu près à chaque étape." },
  { t: "YBC 7289", c: "babylone", d: "Tablette d'argile mésopotamienne, vers 1800 av. J.-C., qui porte un carré, ses diagonales et une valeur de √2 exacte à six chiffres." },
  { t: "Nombre rationnel", c: "pythagore", d: "Nombre qui peut s'écrire comme le quotient de deux entiers. Exemples : 3/4, 5, 0,333…" },
  { t: "Nombre irrationnel", c: "pythagore", d: "Nombre qui ne peut pas s'écrire comme le quotient de deux entiers. Exemples : √2, π." },
  { t: "Raisonnement par l'absurde", c: "pythagore", d: "On suppose vrai le contraire de ce que l'on veut prouver, et on en tire une contradiction. L'hypothèse était donc fausse." },
  { t: "Pythagore", c: "pythagore", d: "Penseur grec installé à Crotone vers 530 av. J.-C., fondateur d'une école pour laquelle tout s'explique par des rapports d'entiers. Il n'a laissé aucun écrit." },
  { t: "Suite géométrique", c: "zenon", d: "Suite où l'on passe d'un terme au suivant en multipliant toujours par le même nombre, la raison." },
  { t: "Somme infinie", c: "zenon", d: "Addition d'une infinité de termes. Elle peut être finie (1/2 + 1/4 + 1/8 + … = 1) ou infinie (1 + 1/2 + 1/3 + …)." },
  { t: "Zénon d'Élée", c: "zenon", d: "Philosophe grec (vers 490 à 430 av. J.-C.), élève de Parménide, auteur de paradoxes sur le mouvement connus par Aristote." },
  { t: "PGCD", c: "euclide", d: "Plus grand commun diviseur de deux entiers : le plus grand entier qui les divise tous les deux." },
  { t: "Algorithme d'Euclide", c: "euclide", d: "Pour trouver le PGCD de deux entiers : diviser le grand par le petit, puis le petit par le reste, et continuer. Le PGCD est le dernier reste non nul." },
  { t: "Nombres premiers entre eux", c: "euclide", d: "Deux entiers dont le PGCD vaut 1 : ils n'ont aucun diviseur commun à part 1." },
  { t: "Euclide", c: "euclide", d: "Mathématicien grec d'Alexandrie, vers 300 av. J.-C., auteur des Éléments, manuel de référence pendant plus de deux mille ans." },
  { t: "Nombre premier", c: "eratosthene", d: "Entier qui a exactement deux diviseurs : 1 et lui-même. Les premiers sont 2, 3, 5, 7, 11, 13…" },
  { t: "Crible d'Ératosthène", c: "eratosthene", d: "Procédé pour lister les nombres premiers : garder le plus petit nombre non barré, barrer ses multiples, recommencer." },
  { t: "Ératosthène", c: "eratosthene", d: "Savant grec (vers 276 à 194 av. J.-C.), directeur de la Bibliothèque d'Alexandrie. Il estime le tour de la Terre à partir de l'ombre d'un bâton." },
  { t: "Numération de position", c: "brahmagupta", d: "Écriture des nombres où la valeur d'un chiffre dépend de sa place : dans 204, le 2 vaut deux centaines." },
  { t: "Zéro", c: "brahmagupta", d: "Signe qui marque une place vide dans l'écriture d'un nombre, et nombre à part entière avec ses règles de calcul depuis Brahmagupta." },
  { t: "Brahmagupta", c: "brahmagupta", d: "Astronome et mathématicien indien (598 à 668 environ). En 628, il donne les premières règles de calcul avec le zéro et les nombres négatifs." },
  { t: "Compléter le carré", c: "alkhwarizmi", d: "Ajouter des deux côtés d'une équation ce qu'il faut pour que x² + bx devienne un carré : (x + b/2)². C'est la forme canonique." },
  { t: "Algèbre", c: "alkhwarizmi", d: "Mot venu de l'arabe al-jabr, « la restauration », opération qui fait disparaître un terme retranché en l'ajoutant des deux côtés d'une égalité, dans le titre du livre d'al-Khwarizmi." },
  { t: "Algorithme", c: "alkhwarizmi", d: "Suite d'instructions précises qui mène au résultat. Le mot vient du nom latinisé d'al-Khwarizmi." },
  { t: "Al-Khwarizmi", c: "alkhwarizmi", d: "Savant de Bagdad (vers 780 à 850). Il classe les équations du second degré, donne une méthode pour chaque type et la justifie par une figure." },
  { t: "Chiffres romains", c: "fibonacci", d: "Écriture des nombres où chaque signe a une valeur fixe (I, V, X, L, C, D, M). Commode pour noter, impraticable pour poser une opération." },
  { t: "Suite de Fibonacci", c: "fibonacci", d: "Suite où chaque terme est la somme des deux précédents : 1, 2, 3, 5, 8, 13… Le rapport de deux termes voisins s'approche du nombre d'or." },
  { t: "Léonard de Pise", c: "fibonacci", d: "Mathématicien italien (vers 1170 à 1250), dit Fibonacci. Son Liber abaci (1202) diffuse en Europe les chiffres indo-arabes et le calcul écrit." },
  { t: "Nombre imaginaire", c: "bombelli", d: "Nom donné par Descartes (1637) aux racines carrées de nombres négatifs, que l'on jugeait impossibles. Aujourd'hui : un nombre de la forme bi, avec i² = −1." },
  { t: "Nombre complexe", c: "bombelli", d: "Nombre qui s'écrit a + bi, où a et b sont réels et i² = −1. On le représente par le point de coordonnées (a ; b). Le nom est de Gauss (1831)." },
  { t: "Formule de Cardan", c: "bombelli", d: "Formule qui résout les équations x³ = px + q. La méthode vient de del Ferro et de Tartaglia, qui traitaient x³ + px = q ; Cardan l'a étendue et publiée en 1545. Elle passe parfois par la racine carrée d'un nombre négatif." },
  { t: "Rafael Bombelli", c: "bombelli", d: "Ingénieur et mathématicien italien (1526-1572). Dans son Algebra (1572), il donne les premières règles de calcul avec les racines de nombres négatifs." },
  { t: "Jérôme Cardan", c: "bombelli", d: "Médecin, mathématicien et astrologue italien (1501-1576). Son Ars Magna (1545) publie la résolution des équations du troisième et du quatrième degré." },
  { t: "Problème des partis", c: "partis", d: "Comment partager équitablement l'enjeu d'un jeu de hasard interrompu ? Réponse de Pascal et Fermat : selon les chances de gagner de chacun." },
  { t: "Blaise Pascal", c: "partis", d: "Mathématicien, physicien et écrivain français (1623-1662). Avec Fermat, il fonde en 1654 le calcul des probabilités." },
  { t: "Pierre de Fermat", c: "partis", d: "Magistrat à Toulouse et mathématicien (vers 1607 à 1665). Il résout le problème des partis en dénombrant les fins de partie possibles." },
  { t: "Tangente", c: "newton", d: "Droite qui frôle une courbe en un point. Près de ce point, la courbe et sa tangente se confondent presque ; la pente de la tangente est le nombre dérivé." },
  { t: "Méthode de Newton", c: "newton", d: "Pour résoudre f(x) = 0 : remplacer plusieurs fois x par x − f(x) ÷ f′(x), le point où la tangente coupe l'axe." },
  { t: "Isaac Newton", c: "newton", d: "Savant anglais (1642-1727). Il invente, indépendamment de Leibniz, le calcul des dérivées et des intégrales, et formule la loi de la gravitation." },
  { t: "Factorielle", c: "galois", d: "Produit 1 × 2 × … × n : le nombre de façons de ranger n objets. La factorielle de 5 vaut 120." },
  { t: "Permutation", c: "galois", d: "Façon de ranger des objets dans un certain ordre, ou mouvement qui les échange entre eux." },
  { t: "Évariste Galois", c: "galois", d: "Mathématicien français (1811-1832). Il explique quelles équations se résolvent par une formule en étudiant les échanges possibles entre leurs solutions." },
  { t: "Ensemble dénombrable", c: "cantor", d: "Collection infinie dont on peut numéroter tous les éléments : 1er, 2e, 3e… Les entiers, les nombres pairs et les fractions le sont ; les réels ne le sont pas." },
  { t: "Argument de la diagonale", c: "cantor", d: "Preuve de Cantor : à partir de n'importe quelle liste de suites, on fabrique une suite qui diffère de la n-ième au rang n, donc absente de la liste." },
  { t: "Georg Cantor", c: "cantor", d: "Mathématicien allemand (1845-1918), créateur de la théorie des ensembles. Il montre qu'il existe plusieurs tailles d'infini." },
  { t: "Hôtel de Hilbert", c: "hilbert", d: "Hôtel imaginaire aux chambres en nombre infini, toutes occupées, qui peut pourtant accueillir de nouveaux clients en décalant les anciens." },
  { t: "David Hilbert", c: "hilbert", d: "Mathématicien allemand (1862-1943), figure dominante de son époque. Sa liste de 23 problèmes, commencée en 1900, a orienté la recherche du XXe siècle." },
  { t: "Machine de Turing", c: "turing", d: "Machine imaginaire : un ruban, une tête qui lit et écrit un symbole à la fois, une table de règles. Elle définit ce qu'est un calcul." },
  { t: "Problème de l'arrêt", c: "turing", d: "Aucun programme ne peut dire, pour tout programme, s'il finira par s'arrêter. Démontré par Turing en 1936." },
  { t: "Alan Turing", c: "turing", d: "Mathématicien britannique (1912-1954). Il définit la notion de calcul, conçoit les machines qui décryptent Enigma et pose la question de l'intelligence des machines." },
  { t: "Dernier théorème de Fermat", c: "fermat", d: "Pour tout entier n ≥ 3, aucun trio d'entiers strictement positifs ne vérifie aⁿ + bⁿ = cⁿ. Énoncé par Fermat vers 1637, démontré par Wiles et Taylor (publication en 1995)." },
  { t: "Triplet pythagoricien", c: "fermat", d: "Trois entiers a, b, c tels que a² + b² = c², comme 3, 4, 5 ou 5, 12, 13. Il en existe une infinité." },
  { t: "Descente infinie", c: "fermat", d: "Raisonnement de Fermat : si une solution entraîne toujours une solution plus petite en entiers positifs, il n'y a aucune solution, car on ne peut pas descendre sans fin." },
  { t: "Contre-exemple", c: "fermat", d: "Un seul cas où une affirmation générale est fausse. Il suffit à la réfuter, alors qu'aucune liste d'exemples ne suffit à la démontrer." },
  { t: "Assistant de preuve", c: "fermat", d: "Logiciel, comme Lean, qui contrôle qu'une démonstration écrite dans son langage ne contient aucune étape injustifiée." },
  { t: "Sophie Germain", c: "germain", d: "Mathématicienne française (1776-1831), autodidacte. Elle écrit à Gauss sous le nom de M. Le Blanc et élabore un plan pour démontrer le théorème de Fermat." },
  { t: "Andrew Wiles", c: "fermat", d: "Mathématicien britannique, né en 1953. Il annonce en 1993 la démonstration du théorème de Fermat et la complète en 1994 avec Richard Taylor." },
);
