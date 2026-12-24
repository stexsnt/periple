/* PÉRIPLE — dix escales de grands noms, seconde partie : Germain, Lovelace, Kovalevskaïa, Noether, Gödel,
   puis le lexique des dix escales. Chargé après escales-grands-noms-1.js et avant escales-modernes.js. */

/* ============================================================ Sophie Germain ============================================================ */
GRANDS_NOMS.cont.push({
  id: "germain", an: 1819, date: "1819", lieu: "Paris", genre: "figure", niveau: "Dès la Seconde, congruences en maths expertes",
  titre: "Sophie Germain, alias Monsieur Le Blanc", resume: "Attaquer Fermat par les restes",
  accroche: "Elle apprend les mathématiques seule, écrit aux plus grands sous un nom d'homme, et conçoit le premier plan d'ensemble contre le théorème de Fermat.",
  etapes: [
    { t: "quiz", titre: "Les restes d'une puissance", widget: "residus",
      intro: "Choisis un nombre premier p. L'outil prend q = 2p + 1, élève chaque entier de 0 à q − 1 à la puissance p, et garde le reste dans la division par q. Observe quels restes apparaissent.",
      questions: [
        { q: "Avec p = 3, donc q = 7, quels restes obtient-on ?", choix: ["0, 1 et 6 seulement", "Tous les restes de 0 à 6", "0 et 1 seulement"], bon: 0, retours: [null, "Regarde la ligne des restes : beaucoup de nombres n'y figurent jamais.", "Regarde le reste de 3³ = 27 dans la division par 7."], expl: "Les cubes ne laissent que trois restes dans la division par 7. Et 6, c'est aussi −1, puisque 6 = 7 − 1." },
        { q: "Avec p = 5, donc q = 11, combien de restes différents apparaissent ?", nombre: 3, retours: { "11": "C'est le nombre de restes possibles. Compte ceux qui apparaissent vraiment.", "2": "N'oublie pas le reste de 0.", "5": "C'est l'exposant. Compte les nombres différents de la seconde ligne." }, sinon: "Compte les nombres différents sur la ligne des restes.", expl: "0, 1 et 10, c'est-à-dire 0, 1 et −1. Tant que q = 2p + 1 est premier, c'est toujours ainsi." },
        { q: "Essaie p = 7 : alors q = 15, qui n'est pas premier. Que se passe-t-il ?", choix: ["On obtient encore trois restes", "On obtient bien plus de trois restes", "On n'obtient que 0"], bon: 1, retours: ["Regarde la ligne des restes : elle est bien plus variée.", null, "Regarde le reste de 1."], expl: "Le miracle disparaît. Il faut que p et 2p + 1 soient premiers tous les deux : on les appelle aujourd'hui des nombres premiers de Sophie Germain." },
        { q: "Suppose x⁵ + y⁵ = z⁵, avec x, y et z non divisibles par 11. Chaque puissance laisse alors le reste 1 ou −1. Pourquoi est-ce impossible ?", choix: ["1 ou −1 ajouté à 1 ou −1 donne 2, 0 ou −2, jamais 1 ou −1", "Parce que 11 est plus grand que 5", "Parce que les puissances cinquièmes sont trop grandes"], bon: 0, retours: [null, "La taille de 11 n'y est pour rien : seuls les restes comptent.", "La taille ne gêne pas : on ne regarde que les restes."], expl: "L'égalité devrait rester vraie pour les restes. Or 1 + 1 = 2, 1 − 1 = 0 et −1 − 1 = −2 : aucun ne vaut 1 ou −1. Dans une solution, l'un des trois nombres est donc divisible par 11." },
      ] },
    { t: "lecon", titre: "Une correspondance sous un faux nom",
      texte: `<p><strong>Sophie Germain</strong> a treize ans en 1789. Pendant que Paris se soulève, elle lit dans la bibliothèque de son père et se prend de passion pour les mathématiques. Quand l'École polytechnique ouvre en 1794, les femmes n'y sont pas admises : elle se procure les cours et remet ses travaux sous le nom d'un élève, <strong>Antoine Auguste Le Blanc</strong>. Le professeur, Lagrange, veut rencontrer ce brillant étudiant. Il découvre une jeune femme, et l'encourage.</p>
<p>C'est encore M. Le Blanc qui écrit à <strong>Gauss</strong>, en novembre 1804. Trois ans plus tard, Gauss apprend la vérité : pendant la guerre, elle avait demandé à un général de veiller sur lui. Il répond qu'il faut un courage exceptionnel pour percer dans cette science quand les préjugés vous opposent tant d'obstacles.</p>
<p>Le 12 mai 1819, elle lui expose son plan contre le <strong>théorème de Fermat</strong>. Euler avait traité l'exposant 3, Fermat l'exposant 4 : un exposant à la fois. Elle cherche une méthode pour une infinité d'exposants d'un seul coup, avec les restes que tu viens d'observer.</p>
<aside class="retenir"><strong>Théorème de Sophie Germain.</strong> Soit p un nombre premier impair tel que 2p + 1 soit premier. Si des entiers vérifient x<sup>p</sup> + y<sup>p</sup> = z<sup>p</sup>, alors l'un des trois est divisible par p.</aside>
<p>Le plan complet n'aboutit pas, mais ce théorème reste pendant des décennies l'une des avancées les plus générales sur la question. Adrien-Marie Legendre le publie et lui en rend hommage… dans une note de bas de page.</p>
<aside class="contexte"><strong>Et des plaques qui vibrent.</strong> En 1809, l'Académie des sciences met au concours l'explication des figures que forme le sable sur une plaque de métal que l'on fait vibrer. Sophie Germain est d'abord la seule à concourir. Un premier mémoire est refusé, un deuxième reçoit une mention, le troisième est couronné en 1816 : elle est la première femme à remporter un prix de l'Académie. Elle meurt en 1831, avant d'avoir pu recevoir le doctorat que Gauss souhaitait pour elle à Göttingen.</aside>
<aside class="legende"><strong>Histoire ou légende ?</strong> Ses parents, dit-on, lui retiraient bougies et vêtements chauds pour l'empêcher d'étudier la nuit : l'histoire vient d'un éloge écrit par son ami Libri, après sa mort. Longtemps, on a cru que son travail sur Fermat se résumait à la note de Legendre. L'étude de ses manuscrits, dans les années 2000, a révélé un vaste plan. Quant à la tour Eiffel, les 72 noms de savants gravés en 1889 ne comptent aucune femme ; en janvier 2026, la Ville de Paris a dévoilé une liste de 72 femmes scientifiques à leur ajouter. Le sien y figure.</aside>` },
    { t: "code", titre: "Les nombres premiers de Sophie Germain", d: 2,
      caches: ["germain(60)", "germain(100)", "germain(3)"],
      enonce: `<p>Un nombre premier <span class="m">p</span> est un <strong>nombre premier de Sophie Germain</strong> si 2<span class="m">p</span> + 1 est premier lui aussi. Ainsi 5 en est un, car 11 est premier, mais 7 n'en est pas un, car 15 ne l'est pas.</p><p>La fonction <code>est_premier</code> est donnée. Complète <code>germain(n)</code>, qui renvoie la liste des nombres premiers de Sophie Germain inférieurs ou égaux à <code>n</code>.</p>`,
      depart: `def est_premier(n):
    if n < 2:
        return False
    for d in range(2, int(n ** 0.5) + 1):
        if n % d == 0:
            return False
    return True

def germain(n):
    liste = []
    for p in range(2, n + 1):
        # à compléter : ajouter p à la liste s'il convient
        pass
    return liste
`,
      solution: `def est_premier(n):
    if n < 2:
        return False
    for d in range(2, int(n ** 0.5) + 1):
        if n % d == 0:
            return False
    return True

def germain(n):
    liste = []
    for p in range(2, n + 1):
        if est_premier(p) and est_premier(2 * p + 1):
            liste.append(p)
    return liste
`,
      tests: [{ appels: [["germain(12)", "[2, 3, 5, 11]"], ["germain(30)", "[2, 3, 5, 11, 23, 29]"], ["germain(1)", "[]"]] }],
      requis: ["est_premier"],
      indices: ["Combien de conditions p doit-il vérifier ?", "Quelle méthode de liste ajoute un élément à la fin ?"] },
    { t: "qcm", titre: "Ce que son théorème change",
      q: "Avant elle, le théorème de Fermat est démontré pour les exposants 3 et 4. Qu'y a-t-il de nouveau dans l'approche de Sophie Germain ?",
      choix: ["Elle démontre le théorème pour tous les exposants.", "Elle obtient un résultat valable d'un coup pour toute une famille d'exposants.", "Elle vérifie l'exposant 5 sur un très grand nombre d'exemples."], bon: 1,
      retours: ["Il faudra attendre Wiles, en 1994. Tu peux suivre cette histoire à l'escale Fermat.", null, "Des exemples, même nombreux, ne démontrent rien. Son raisonnement vaut pour tous les entiers."],
      expl: "Son théorème s'applique à 3, 5, 11, 23, 29, 41… dès que p et 2p + 1 sont premiers. Personne ne sait encore s'il existe une infinité de tels nombres. Passer du cas par cas à la famille entière, c'est changer de stratégie." },
    { t: "quiz", titre: "À toi : chasse aux nombres premiers",
      questions: [
        { q: "Quel est le reste de 5³ dans la division par 7 ?", nombre: 6, retours: { "125": "C'est 5³. Divise-le par 7 et garde le reste.", "17": "C'est le quotient. On demande le reste.", "1": "Vérifie : 7 × 17 = 119." }, sinon: "5³ = 125. Quel est le plus grand multiple de 7 inférieur à 125 ?", expl: "125 = 7 × 17 + 6. Le reste est 6, c'est-à-dire −1." },
        { q: "Quel est le premier nombre premier de Sophie Germain après 29 ?", nombre: 41, retours: { "31": "2 × 31 + 1 = 63 = 7 × 9.", "37": "2 × 37 + 1 = 75, un multiple de 5.", "43": "2 × 43 + 1 = 87 = 3 × 29, et tu as sauté un candidat." }, sinon: "Essaie les nombres premiers dans l'ordre, 31, 37…, et teste 2p + 1.", expl: "31 donne 63 et 37 donne 75, qui ne sont pas premiers. 41 donne 83, qui l'est." },
        { q: "Pars de 2 et applique « doubler et ajouter 1 » tant que le résultat est premier : 2, 5, 11… Combien de nombres premiers cette chaîne compte-t-elle ?", nombre: 5, retours: { "6": "Le sixième nombre est 95 = 5 × 19 : il n'est pas premier.", "4": "47 est premier : la chaîne continue.", "3": "11 donne 23, qui est premier." }, sinon: "Continue après 11 et teste chaque résultat.", expl: "2, 5, 11, 23, 47, puis 95 = 5 × 19 arrête la chaîne : cinq nombres premiers." },
        { q: "Avec p = 11, on a q = 23. Quel est le reste de 2¹¹ = 2 048 dans la division par 23 ?", nombre: 1, retours: { "89": "C'est le quotient.", "0": "2 048 n'est divisible que par des puissances de 2." }, sinon: "23 × 89 = 2 047.", expl: "2 048 = 23 × 89 + 1. Comme prévu, le reste est 1 ou −1." }] },
    { t: "lecon", synthese: true, titre: "Fiche de l'escale",
      texte: `<p><strong>Le problème.</strong> Démontrer le théorème de Fermat pour beaucoup d'exposants à la fois.</p>
<p><strong>L'idée.</strong> Regarder les restes dans la division par <span class="m">q</span> = 2<span class="m">p</span> + 1. Si <span class="m">p</span> et <span class="m">q</span> sont premiers, une puissance <span class="m">p</span>-ième ne laisse que les restes 0, 1 et −1, ce qui limite fortement les solutions possibles.</p>
<p><strong>Le résultat.</strong> Pour ces exposants, dans une solution éventuelle, l'un des trois nombres est divisible par <span class="m">p</span>.</p>
<p><strong>Le contexte.</strong> Lettre à Gauss du 12 mai 1819. Prix de l'Académie des sciences en 1816 pour les plaques vibrantes. Elle a signé Le Blanc pour être lue.</p>
<p><strong>Je sais…</strong></p><ul class="je-sais"><li>calculer le reste d'une puissance</li><li>reconnaître un nombre premier de Sophie Germain</li><li>expliquer pourquoi un raisonnement sur les restes peut prouver une impossibilité</li><li>raconter pourquoi elle écrivait sous un faux nom</li></ul>` },
  ] });

/* ============================================================ Ada Lovelace ============================================================ */
GRANDS_NOMS.cont.push({
  id: "lovelace", an: 1843, date: "1843", lieu: "Londres", genre: "methode", niveau: "Dès la Seconde, avec Python",
  titre: "Ada Lovelace programme une machine qui n'existe pas", resume: "Le premier programme publié",
  accroche: "En 1843, l'ordinateur n'est qu'un plan sur du papier. Une traductrice y ajoute ses notes, trois fois plus longues que l'article, et un programme que personne ne pourra lancer.",
  etapes: [
    { t: "pari", titre: "Que peut faire une machine ?",
      q: "Nous sommes en 1843. On te décrit une machine à engrenages, commandée par des cartes perforées, capable d'enchaîner toutes sortes de calculs. Jusqu'où pourrait-elle aller, selon toi ?",
      choix: ["Elle ne fera jamais que des additions et des multiplications.", "Elle pourrait traiter autre chose que des nombres, des notes de musique par exemple.", "Elle pourrait avoir des idées nouvelles.", "Elle ne servira à rien : un bon calculateur va plus vite."] },
    { t: "quiz", titre: "Un tour de manivelle", widget: "differences",
      intro: "Avant sa grande machine, Charles Babbage en conçoit une plus simple, qui ne sait qu'additionner. Elle calcule pourtant des tableaux entiers. À chaque tour de manivelle, la valeur augmente de la première différence, puis la première différence augmente de la seconde. Choisis une formule et tourne.",
      questions: [
        { q: "Avec n² + n + 41, la machine affiche d'abord 41. Quelle valeur affiche-t-elle après un tour de manivelle ?", nombre: 43, retours: { "42": "La première différence est 2, pas 1.", "47": "C'est la valeur après deux tours.", "45": "Vérifie : pour n = 1, la formule donne 1 + 1 + 41." }, sinon: "Tourne une fois et lis la colonne « valeur ».", expl: "41 + 2 = 43. C'est bien 1² + 1 + 41." },
        { q: "Quelle opération la machine effectue-t-elle pour calculer un tableau de carrés ?", choix: ["Uniquement des additions", "Des multiplications", "Des additions et des divisions"], bon: 0, retours: [null, "Observe les colonnes : chaque nombre est obtenu en ajoutant son voisin.", "Aucune division n'apparaît dans les colonnes."], expl: "La seconde différence est constante. Deux additions par tour suffisent, et une addition se fait avec des roues dentées." },
        { q: "Avec la formule n², quelle est la valeur constante de la seconde différence ?", nombre: 2, retours: { "1": "Les carrés vont de 1, 3, 5, 7… en différences premières. De combien augmentent-elles ?", "0": "Les différences premières augmentent : la seconde n'est pas nulle." }, sinon: "Choisis n² et lis la dernière colonne.", expl: "Les différences premières sont 1, 3, 5, 7… : elles augmentent toujours de 2." },
        { q: "Pour n de 0 à 39, n² + n + 41 est toujours un nombre premier. Pour n = 40, il vaut 1 681, c'est-à-dire 41 × …", nombre: 41, retours: { "40": "41 × 40 = 1 640.", "1": "1 681 n'est pas premier. Divise-le par 41." }, sinon: "Divise 1 681 par 41.", expl: "1 681 = 41 × 41. Quarante réussites de suite, puis un échec : une série d'exemples ne remplace pas une démonstration." },
      ] },
    { t: "lecon", titre: "Les notes d'une traductrice",
      texte: `<p>À partir de 1834, <strong>Charles Babbage</strong> imagine une machine bien plus ambitieuse que sa machine à différences. Sa <em>machine analytique</em> aurait un « magasin » pour garder les nombres, un « moulin » pour les calculs et des cartes perforées, comme celles des métiers à tisser de Jacquard, pour donner les ordres. Mémoire, processeur, programme : il ne manque que l'électricité. Elle ne sera jamais construite.</p>
<p>En 1842, l'ingénieur italien Luigi Menabrea publie en français un article sur ce projet. <strong>Ada Lovelace</strong>, vingt-sept ans, le traduit en anglais. Babbage lui suggère d'ajouter ses propres remarques. Elle en écrit sept, de A à G, trois fois plus longues que l'article. Elles paraissent en 1843, signées de ses seules initiales, A. A. L.</p>
<p>La <strong>note G</strong> décrit, opération par opération, comment la machine calculerait les nombres de Bernoulli, une suite étudiée par Jacques Bernoulli où chaque terme se déduit des précédents. Un groupe d'opérations y est répété : c'est ce que nous appelons une boucle.</p>
<p>Elle voit surtout plus loin que le calcul. Si l'on sait traduire les sons en nombres et les règles de l'harmonie en opérations, écrit-elle, la machine pourrait composer de la musique. Elle fixe aussitôt une limite : la machine n'a pas la prétention de créer quoi que ce soit ; elle fait ce que nous savons lui ordonner de faire.</p>
<aside class="contexte"><strong>Une éducation peu commune.</strong> Née en 1815, Ada est la fille du poète Lord Byron, qui quitte l'Angleterre quand elle a quelques mois et qu'elle ne reverra pas. Sa mère, férue de sciences, lui donne des professeurs de mathématiques. La savante Mary Somerville lui fait rencontrer Babbage en 1833. Elle meurt en 1852, à trente-six ans. Un langage de programmation porte son prénom : Ada.</aside>
<aside class="legende"><strong>Histoire ou légende ?</strong> « La première programmeuse » : l'expression se discute. Babbage avait déjà esquissé des programmes entre 1837 et 1840, plus simples et restés dans ses papiers, et il lui a fourni les formules de la note G. Mais le premier programme de cette ampleur jamais publié est le sien, et c'est elle qui a écrit noir sur blanc que la machine pourrait manier autre chose que des nombres. Autre première : le tableau imprimé contient une erreur, une division écrite à l'envers. Un bug, un siècle avant les ordinateurs.</aside>` },
    { t: "predire", titre: "Lire un programme sans machine",
      code: `valeur = 41
difference = 2
for tour in range(4):
    print(valeur)
    valeur = valeur + difference
    difference = difference + 2`,
      attendu: "41\n43\n47\n53",
      expl: "C'est la machine à différences de Babbage : à chaque tour, deux additions. Ada Lovelace devait raisonner ainsi, crayon en main, puisqu'aucune machine ne pouvait vérifier." },
    { t: "code", titre: "Le programme de la note G", d: 3,
      caches: ["suivant([1, -1/2, 1/6, 0, -1/30])", "suivant([1, -1/2, 1/6, 0, -1/30, 0])", "suivant([1, -1/2, 1/6, 0, -1/30, 0, 1/42, 0])"],
      enonce: `<p>Les nombres de Bernoulli commencent par 1, −1/2, 1/6, 0, −1/30… Chacun se calcule avec tous les précédents. Si la liste <code>B</code> contient déjà <span class="m">n</span> nombres, numérotés de 0 à <span class="m">n</span> − 1, le suivant est :</p><p class="formule">B<sub><span class="m">n</span></sub> = − <span class="frac"><span>S</span><span><span class="m">n</span> + 1</span></span></p><p>où S est la somme, pour <span class="m">k</span> allant de 0 à <span class="m">n</span> − 1, des produits <code>comb(n + 1, k) * B[k]</code>. La fonction <code>comb</code>, fournie par Python, donne les nombres du triangle de Pascal.</p><p>Complète <code>suivant(B)</code>, qui renvoie le nombre de Bernoulli suivant. (Lovelace suit une formule un peu différente, mais le principe est le même.)</p>`,
      depart: `from math import comb

def suivant(B):
    n = len(B)
    S = 0
    # à compléter : une boucle qui calcule la somme S
    return -S / (n + 1)
`,
      solution: `from math import comb

def suivant(B):
    n = len(B)
    S = 0
    for k in range(n):
        S = S + comb(n + 1, k) * B[k]
    return -S / (n + 1)
`,
      tests: [{ appels: [["suivant([1])", "-0.5"], ["suivant([1, -1/2])", "0.16666666666666666"], ["suivant([1, -1/2, 1/6])", "0.0"], ["suivant([1, -1/2, 1/6, 0])", "-0.03333333333333333"]] }],
      requis: ["for", "comb"],
      indices: ["Pour B = [1, -1/2], quelles valeurs k doit-il prendre ?", "À chaque tour de boucle, que faut-il ajouter à S ?"] },
    { t: "qcm", titre: "L'objection de Lady Lovelace",
      q: "« La machine n'a pas la prétention de créer quoi que ce soit : elle fait ce que nous savons lui ordonner. » Que discute Alan Turing, en 1950, sous le nom d'« objection de Lady Lovelace » ?",
      choix: ["La question de savoir si une machine peut nous surprendre ou apprendre par elle-même", "La vitesse de calcul des premiers ordinateurs", "L'erreur du tableau de la note G"], bon: 0,
      retours: [null, "La vitesse n'est pas en cause : l'objection porte sur la nature de ce que fait la machine.", "Cette erreur est réelle, mais ce n'est pas le sujet de l'objection."],
      expl: "Turing répond que les machines le surprennent souvent, et qu'on pourrait leur apprendre des choses plutôt que tout leur dicter. Avec les intelligences artificielles d'aujourd'hui, entraînées sur des exemples, la discussion ouverte en 1843 n'est pas close." },
    { t: "quiz", titre: "À toi : à la main, comme en 1843",
      questions: [
        { q: "Une formule du second degré donne 5, 8 et 15 pour n = 0, 1 et 2. Sa seconde différence est constante. Que donne-t-elle pour n = 3 ?", nombre: 26, retours: { "22": "Tu as gardé la même différence. Elle augmente aussi.", "19": "C'est 15 + 4. La première différence passe de 7 à 11.", "23": "La suite 5, 8, 15 n'a pas une différence constante." }, sinon: "Les premières différences sont 3 et 7. De combien augmentent-elles ?", expl: "Premières différences 3 et 7, seconde différence 4. La suivante est 11 : 15 + 11 = 26. (C'est 2n² + n + 5.)" },
        { q: "La machine part de la valeur pour n = 0. Chaque tour demande 2 additions. Combien d'additions faut-il pour aller jusqu'à n = 50 ?", nombre: 100, retours: { "50": "C'est le nombre de tours. Il y a deux additions par tour.", "102": "La valeur pour n = 0 est donnée : il ne faut que 50 tours." }, sinon: "Combien de tours de n = 0 à n = 50 ?", expl: "50 tours, 2 additions chacun : 100 additions, sans une seule multiplication." },
        { q: "Dans la note G, avec n = 4, la quatrième opération devait calculer (2n − 1) ÷ (2n + 1). L'imprimé donne la division à l'envers. Quel nombre faux obtient-on ? Arrondis au centième.", nombre: 1.29, tol: 0.006, retours: { "0.78": "C'est le résultat correct, 7/9. On demande celui de la division inversée.", "1": "Calcule d'abord 2n − 1 et 2n + 1 pour n = 4." }, sinon: "Pour n = 4, les deux nombres sont 7 et 9. Dans quel ordre les divise-t-on ici ?", expl: "9 ÷ 7 ≈ 1,29 au lieu de 7 ÷ 9 ≈ 0,78. Tous les calculs suivants sont faussés : c'est le propre d'un bug." }] },
    { t: "lecon", synthese: true, titre: "Fiche de l'escale",
      texte: `<p><strong>Le problème.</strong> Faire exécuter un long calcul par une machine, sans intervenir.</p>
<p><strong>La méthode.</strong> Décomposer en opérations simples, garder les résultats intermédiaires, répéter un groupe d'opérations. La machine à différences calcule ainsi des tableaux avec de simples additions.</p>
<p><strong>La note G.</strong> Un programme pour les nombres de Bernoulli, publié en 1843 pour la machine analytique de Babbage, qui ne fut jamais construite.</p>
<p><strong>L'intuition.</strong> Une machine à calculer peut traiter tout ce qui se code en nombres, par exemple la musique.</p>
<p><strong>Le contexte.</strong> Londres, 1843. Traduction d'un article de Menabrea, avec sept notes signées A. A. L.</p>
<p><strong>Je sais…</strong></p><ul class="je-sais"><li>calculer un tableau de valeurs avec des différences</li><li>suivre un programme à la main</li><li>dire ce qui revient à Babbage et ce qui revient à Lovelace</li><li>expliquer l'« objection de Lady Lovelace »</li></ul>` },
  ] });

/* ============================================================ Sofia Kovalevskaïa ============================================================ */
GRANDS_NOMS.cont.push({
  id: "kovalevskaia", an: 1888, date: "1888", lieu: "Stockholm et Paris", genre: "figure", niveau: "Terminale (équations différentielles), lecture dès la Première",
  titre: "Sofia Kovalevskaïa, coefficient par coefficient", resume: "Reconstruire une fonction à partir de sa pente",
  accroche: "On ne connaît d'une fonction que son point de départ et une règle sur sa pente. Peut-on la reconstruire tout entière ? Souvent oui, terme après terme. Parfois, tout explose.",
  etapes: [
    { t: "pari", titre: "Un point de départ et une règle",
      q: "Une fonction vaut 1 en 0. En chaque point, sa pente est égale à sa valeur : y′ = y. Ces deux informations suffisent-elles pour la connaître partout ?",
      choix: ["Oui : une seule fonction convient.", "Non : une infinité de fonctions conviennent.", "Non : on ne la connaît que près de 0.", "Aucune fonction ne peut vérifier cette règle."] },
    { t: "quiz", titre: "Construire la solution terme à terme", widget: "serie",
      intro: "On cherche une solution de la forme y = a₀ + a₁x + a₂x² + a₃x³ + … L'équation fournit les coefficients l'un après l'autre. Ajoute des termes et compare avec la courbe exacte. Passe ensuite à la seconde équation.",
      questions: [
        { q: "Pour y′ = y avec y(0) = 1, quel est le coefficient de x² ?", choix: ["1", "1/2", "1/3", "2"], bon: 1, retours: ["C'est le coefficient de x. La dérivée de a₂x² est 2a₂x.", null, "La dérivée de a₂x² est 2a₂x, qui doit être égal à x.", "Alors la dérivée contiendrait 4x au lieu de x."], expl: "La dérivée de a₂x² est 2a₂x, et elle doit être égale au terme a₁x = x de la fonction. Donc a₂ = 1/2." },
        { q: "En x = 1, jusqu'à quelle puissance de x faut-il aller pour que la somme commence par 2,718 ?", nombre: 6, retours: { "5": "La somme vaut alors 2,7167.", "7": "C'est vrai avec 7, mais aussi avant.", "4": "La somme vaut alors 2,7083." }, sinon: "Ajoute les termes un à un et lis la colonne de la somme en x = 1.", expl: "Avec le terme en x⁶, la somme vaut environ 2,71806. Le nombre e vaut 2,71828… : quelques termes suffisent." },
        { q: "Choisis l'équation x²y′ = y − x. Quels sont ses coefficients, à partir de celui de x ?", choix: ["1, 1, 2, 6, 24…", "1, 1/2, 1/6, 1/24…", "1, 2, 3, 4, 5…"], bon: 0, retours: [null, "Ce sont ceux de l'équation précédente.", "Regarde la colonne des coefficients : ils grandissent bien plus vite."], expl: "Chaque coefficient se déduit du précédent par une multiplication : par 1, puis 2, puis 3, puis 4. Ce sont les factorielles." },
        { q: "Pour cette seconde équation, que devient la somme en x = 1/2 quand on ajoute des termes ?", choix: ["Elle se rapproche d'un nombre", "Elle grandit sans limite", "Elle reste égale à 1/2"], bon: 1, retours: ["Ajoute quelques termes de plus : le mouvement ne ralentit pas, il s'accélère.", null, "Le premier terme vaut 1/2, mais les suivants s'ajoutent."], expl: "Les coefficients grandissent si vite que la somme finit toujours par exploser, même pour x très petit. La recette donne des coefficients, mais pas de fonction." },
      ] },
    { t: "lecon", titre: "Du papier peint au prix Bordin",
      texte: `<p>Trouver une fonction à partir d'une relation sur sa pente, c'est résoudre une <strong>équation différentielle</strong>. Presque toute la physique s'écrit ainsi : refroidissement, vibration, orbites. La méthode que tu viens d'essayer fonctionne pour la première équation et échoue pour la seconde. À quelles conditions la somme obtenue est-elle une vraie solution ?</p>
<p>En 1874, une jeune Russe de vingt-quatre ans répond pour une large classe d'équations à plusieurs variables. Elle précise la forme que doit avoir l'équation et montre, sur l'exemple de la chaleur, que si on la modifie, la série explose. C'est le <strong>théorème de Cauchy-Kovalevskaïa</strong>, toujours enseigné à l'université.</p>
<p>En Russie, les femmes n'ont pas accès à l'université, et partir demande l'accord d'un père ou d'un mari. <strong>Sofia Kovalevskaïa</strong> conclut en 1868 un mariage de façade avec un étudiant, Vladimir Kovalevski, et gagne l'Allemagne. À Berlin, les cours lui sont fermés : le grand Karl Weierstrass lui enseigne chez lui, gratuitement, pendant quatre ans. Göttingen lui accorde en 1874 un doctorat sans qu'elle ait à s'y présenter.</p>
<p>Pas de poste, pourtant, pendant près de dix ans. Il faut attendre 1884 pour que Gösta Mittag-Leffler la fasse venir à Stockholm. Elle y devient professeure titulaire en 1889.</p>
<aside class="contexte"><strong>La toupie.</strong> Le 24 décembre 1888, l'Académie des sciences de Paris lui remet le prix Bordin. Le sujet : le mouvement d'un solide qui tourne autour d'un point fixe, comme une toupie. Euler et Lagrange avaient résolu chacun un cas ; elle en découvre un troisième, et il n'y en a pas d'autre de ce genre. Les mémoires étaient anonymes. Le jury trouva celui-ci si remarquable qu'il porta le prix de 3 000 à 5 000 francs. Elle meurt en 1891, à quarante et un ans. Elle a aussi écrit un roman et ses souvenirs d'enfance.</aside>
<aside class="legende"><strong>Histoire ou légende ?</strong> Faute de papier peint, sa chambre d'enfant aurait été tapissée avec un cours de calcul différentiel, dont elle aurait appris les formules sans les comprendre. C'est elle qui le raconte, dans ses souvenirs. Autre histoire, fausse celle-là : il n'y aurait pas de prix Nobel de mathématiques parce que Mittag-Leffler aurait séduit la femme de Nobel. Nobel n'a jamais été marié.</aside>` },
    { t: "code", titre: "Additionner les termes", d: 2,
      caches: ["somme(1, 6)", "somme(-1, 4)", "somme(3, 0)", "somme(0.5, 8)"],
      enonce: `<p>Pour <span class="m">y</span>′ = <span class="m">y</span> avec <span class="m">y</span>(0) = 1, la solution est la somme :</p><p class="formule">1 + <span class="m">x</span> + <span class="frac"><span><span class="m">x</span>²</span><span>2</span></span> + <span class="frac"><span><span class="m">x</span>³</span><span>6</span></span> + <span class="frac"><span><span class="m">x</span>⁴</span><span>24</span></span> + …</p><p>Chaque terme se déduit du précédent : on passe du terme de rang <span class="m">k</span> − 1 au terme de rang <span class="m">k</span> en multipliant par <span class="m">x</span> et en divisant par <span class="m">k</span>.</p><p>Complète <code>somme(x, n)</code>, qui additionne les termes jusqu'à celui en <span class="m">x</span><sup><span class="m">n</span></sup>.</p>`,
      depart: `def somme(x, n):
    terme = 1
    s = 1
    for k in range(1, n + 1):
        # à compléter : calculer le nouveau terme, puis l'ajouter à s
        pass
    return s
`,
      solution: `def somme(x, n):
    terme = 1
    s = 1
    for k in range(1, n + 1):
        terme = terme * x / k
        s = s + terme
    return s
`,
      tests: [{ appels: [["somme(1, 0)", "1"], ["somme(1, 2)", "2.5"], ["somme(2, 3)", "6.333333333333333"], ["somme(0, 5)", "1.0"]] }],
      requis: ["for"],
      indices: ["Le terme de rang 1 est x. Comment l'obtiens-tu à partir de 1 ?", "Dans quel ordre faut-il faire les deux opérations : mettre à jour terme, ou l'ajouter à s ?"] },
    { t: "qcm", titre: "À quoi sert un théorème d'existence ?",
      q: "La recette fournit toujours des coefficients. Pourquoi a-t-on besoin du théorème de Kovalevskaïa ?",
      choix: ["Pour calculer les coefficients plus vite", "Pour savoir quand la somme infinie définit vraiment une fonction, solution de l'équation", "Pour éviter d'avoir à donner une valeur de départ"], bon: 1,
      retours: ["Le calcul des coefficients est la partie facile.", null, "La valeur de départ reste indispensable : c'est elle qui choisit la solution."],
      expl: "Tu as vu une équation dont les coefficients existent mais dont la somme explose. Avant de calculer, il faut savoir que l'on cherche quelque chose qui existe : c'est vrai aussi pour les logiciels qui prévoient le temps ou la résistance d'un pont." },
    { t: "quiz", titre: "À toi : d'autres équations",
      questions: [
        { q: "Pour y′ = 2y avec y(0) = 1, quel est le coefficient de x² ?", nombre: 2, retours: { "4": "Le coefficient de x est 2, donc 2y contient 4x. Mais la dérivée de a₂x² est 2a₂x.", "1": "Le coefficient de x est 2, et non 1.", "0.5": "C'est la réponse pour y′ = y." }, sinon: "Le coefficient de x est 2. Écris que 2a₂ est égal à 2 × a₁.", expl: "a₁ = 2, puis 2a₂ = 2 × 2, donc a₂ = 2. La solution est la fonction qui à x associe l'exponentielle de 2x." },
        { q: "Pour x²y′ = y − x, on passe d'un coefficient au suivant en multipliant par 1, puis 2, puis 3… Le coefficient de x vaut 1. Combien vaut celui de x⁶ ?", nombre: 120, retours: { "720": "C'est celui de x⁷ : tu as fait une multiplication de trop.", "24": "C'est celui de x⁵.", "6": "C'est celui de x⁴." }, sinon: "Coefficients de x, x², x³, x⁴… : 1, 1, 2, 6…", expl: "1, 1, 2, 6, 24, 120 : c'est 5 × 4 × 3 × 2 × 1." },
        { q: "Pour y′ = y avec y(0) = 3, combien vaut y(1) ? Prends e ≈ 2,718 et arrondis au centième.", nombre: 8.15, tol: 0.006, retours: { "5.72": "Tu as ajouté 3. Tous les coefficients sont multipliés par 3.", "2.72": "C'est la valeur quand y(0) = 1.", "20.09": "C'est le cube de e. Ici, on multiplie par 3." }, sinon: "Tous les coefficients sont multipliés par 3, donc la somme aussi.", expl: "3 × 2,718 = 8,154, soit 8,15." }] },
    { t: "lecon", synthese: true, titre: "Fiche de l'escale",
      texte: `<p><strong>Le problème.</strong> Reconstruire une fonction quand on connaît sa valeur de départ et une équation qui la relie à sa dérivée.</p>
<p><strong>La méthode.</strong> Chercher la solution comme une somme de puissances de <span class="m">x</span> : l'équation donne les coefficients l'un après l'autre. Pour <span class="m">y</span>′ = <span class="m">y</span>, on retrouve l'exponentielle.</p>
<p><strong>Le piège.</strong> Les coefficients peuvent exister sans que la somme ait un sens. Le théorème de Cauchy-Kovalevskaïa (1874) dit quand la méthode réussit.</p>
<p><strong>Le contexte.</strong> Prix Bordin de l'Académie des sciences de Paris en 1888, pour un nouveau cas de mouvement de la toupie. Professeure à Stockholm.</p>
<p><strong>Je sais…</strong></p><ul class="je-sais"><li>dire ce qu'est une équation différentielle</li><li>trouver les premiers coefficients d'une solution</li><li>donner un exemple où la somme explose</li><li>raconter les obstacles que Sofia Kovalevskaïa a contournés</li></ul>` },
  ] });

/* ============================================================ Emmy Noether ============================================================ */
GRANDS_NOMS.cont.push({
  id: "noether", an: 1918, date: "1918", lieu: "Göttingen, Allemagne", genre: "figure", niveau: "Dès la Seconde, avec la physique",
  titre: "Emmy Noether : une symétrie, une loi", resume: "Pourquoi l'énergie se conserve",
  accroche: "Pourquoi l'énergie se conserve-t-elle ? Parce que les lois de la physique seront les mêmes demain. C'est un théorème, et son autrice n'a pas encore le droit d'enseigner.",
  etapes: [
    { t: "pari", titre: "Pourquoi l'énergie se conserve",
      q: "Un pendule oscille, une planète tourne, une balle retombe : si rien ne freine, l'énergie totale reste la même. Pourquoi, selon toi ?",
      choix: ["On l'a toujours constaté, il n'y a pas d'explication.", "Parce que les lois de la physique ne changent pas avec le temps.", "Parce que les objets gardent toujours la même vitesse.", "Parce que l'énergie est une matière invisible."] },
    { t: "quiz", titre: "Qu'est-ce qui reste constant ?", widget: "noether",
      intro: "Trois expériences, sans aucun frottement, avec un objet de masse 1. Pour chacune, le tableau donne quatre grandeurs à cinq instants. Cherche les lignes où le nombre ne change pas.",
      questions: [
        { q: "La balle, pesanteur ordinaire : quelles grandeurs restent constantes ?", choix: ["La vitesse horizontale et l'énergie", "La vitesse verticale et l'énergie", "Les deux vitesses", "L'énergie seulement"], bon: 0, retours: [null, "La vitesse verticale diminue, puis change de signe.", "La vitesse verticale change à chaque instant.", "Une autre ligne ne bouge pas non plus."], expl: "La pesanteur agit vers le bas : elle modifie la vitesse verticale, pas l'horizontale. Et l'énergie totale, de mouvement et de hauteur, ne change pas." },
        { q: "La planète autour de son étoile : quelles grandeurs restent constantes ?", choix: ["Les deux vitesses", "Le moment de rotation et l'énergie", "L'énergie seulement", "La vitesse horizontale et le moment de rotation"], bon: 1, retours: ["La planète tourne : ses deux vitesses changent sans cesse.", null, "Une autre ligne ne bouge pas.", "La vitesse horizontale change de signe à chaque demi-tour."], expl: "Le moment de rotation combine la distance à l'étoile et la vitesse. Il explique pourquoi une planète accélère quand elle s'approche." },
        { q: "Un monde imaginaire où la pesanteur augmente avec le temps : quelle grandeur reste seule constante ?", choix: ["L'énergie", "La vitesse horizontale", "La vitesse verticale", "Le moment de rotation"], bon: 1, retours: ["Compare la première et la dernière valeur de cette ligne.", null, "Elle change encore plus vite que sur Terre.", "Cette ligne varie beaucoup."], expl: "L'énergie n'est plus conservée ! La loi n'est plus la même d'un instant à l'autre, et c'est exactement ce que l'énergie paie." },
        { q: "Décale toute l'expérience de la balle de 3 m vers la droite : rien ne change. Quelle grandeur conservée correspond à cette symétrie ?", choix: ["L'énergie", "La vitesse horizontale", "Le moment de rotation"], bon: 1, retours: ["L'énergie correspond à un décalage dans le temps, pas dans l'espace.", null, "Il correspond à une rotation, pas à un glissement."], expl: "Glisser à droite ne change rien, et la vitesse horizontale est conservée. Glisser vers le haut, en revanche, éloigne du sol : la vitesse verticale ne l'est pas. À chaque symétrie sa grandeur : c'est le théorème de Noether." },
      ] },
    { t: "lecon", titre: "Le théorème et le poste refusé",
      texte: `<p>En 1915, Einstein achève sa théorie de la relativité générale. À Göttingen, <strong>David Hilbert</strong> et <strong>Felix Klein</strong>, deux des plus grands mathématiciens du temps, butent sur une question : dans cette théorie, que devient la conservation de l'énergie ? Ils font appel à une spécialiste des quantités qui restent invariantes, <strong>Emmy Noether</strong>.</p>
<p>Elle fait mieux que répondre. Elle démontre un théorème qui vaut pour toute la physique : à chaque transformation continue qui laisse les lois inchangées correspond une grandeur qui se conserve, et réciproquement.</p>
<table class="donnees"><thead><tr><th>Ce que l'on peut changer sans rien modifier</th><th>Ce qui se conserve</th></tr></thead><tbody><tr><td>l'instant de l'expérience</td><td>l'énergie</td></tr><tr><td>le lieu de l'expérience</td><td>la quantité de mouvement (masse × vitesse)</td></tr><tr><td>l'orientation de l'expérience</td><td>le moment cinétique (de rotation)</td></tr></tbody></table>
<p>Felix Klein présente ce travail à l'académie de Göttingen le 26 juillet 1918. Elle n'en est pas membre, et n'a pas même le droit d'enseigner : une partie de la faculté refuse qu'une femme obtienne l'habilitation. Pendant quatre ans, ses cours sont annoncés sous le nom de Hilbert. Elle est habilitée en 1919, et ne touche un modeste salaire qu'à partir de 1923.</p>
<p>Elle bouleverse ensuite l'algèbre. Au lieu de calculer sur des nombres ou des polynômes particuliers, elle étudie les structures qu'ils ont en commun. On parle encore d'anneaux « noethériens ».</p>
<aside class="contexte"><strong>1933.</strong> Dès l'arrivée des nazis au pouvoir, Emmy Noether, d'origine juive, est l'une des premières à perdre son poste. Elle part pour les États-Unis, enseigne au collège de Bryn Mawr et donne des cours à Princeton. Elle meurt en 1935, à cinquante-trois ans, des suites d'une opération. Einstein lui rend hommage dans le <em>New York Times</em>.</aside>
<aside class="legende"><strong>Histoire ou légende ?</strong> Aux professeurs qui refusaient une femme parmi eux, Hilbert aurait répondu qu'une université n'est pas un établissement de bains. La réplique est rapportée par des proches, avec des mots qui varient. On imagine aussi les physiciens saluant aussitôt le théorème : la plupart l'ont ignoré pendant des décennies. Il n'est devenu un outil de tous les jours que dans la seconde moitié du XX<sup>e</sup> siècle.</aside>` },
    { t: "tri", titre: "Quelle grandeur se conserve ?",
      q: "Associe chaque situation à la grandeur conservée qui l'explique.", categories: ["Énergie", "Quantité de mouvement", "Moment cinétique"],
      items: [
        { txt: "L'expérience donne le même résultat aujourd'hui et demain", cat: 0, expl: "Décaler dans le temps : c'est la symétrie liée à l'énergie." },
        { txt: "Dans le vide, l'expérience donne le même résultat ici et dix mètres plus loin", cat: 1, expl: "Décaler dans l'espace : c'est la symétrie liée à la quantité de mouvement." },
        { txt: "L'expérience donne le même résultat, que l'appareil soit tourné vers le nord ou vers l'est", cat: 2, expl: "Tourner : c'est la symétrie liée au moment cinétique." },
        { txt: "Une patineuse ramène les bras contre elle et tourne plus vite", cat: 2, expl: "La distance à l'axe diminue, la vitesse de rotation augmente : leur combinaison reste constante." },
        { txt: "Un pendule sans frottement remonte à sa hauteur de départ", cat: 0, expl: "L'énergie de hauteur se change en vitesse, puis redevient de la hauteur." },
        { txt: "Une boule de billard en heurte une autre, immobile : l'une s'arrête, l'autre part", cat: 1, expl: "Ce que l'une perd en masse × vitesse, l'autre le gagne." },
      ], expl: "Trois symétries, trois lois. Ce que l'on apprenait comme trois principes séparés a une seule explication." },
    { t: "code", titre: "Le moment est-il conservé ?", d: 2,
      caches: ["conserve([(1, 2, 3, 4), (1, 2, 3, 4)])", "conserve([(1, 0, 0, 2), (0, 1, -2, 0), (1, 0, 0, 3)])", "conserve([(5, 5, 1, 1)])", "conserve([(0, 2, -3, 0), (3, 0, 7, 2), (1, 1, 0, 6)])"],
      enonce: `<p>L'état d'une planète à un instant est noté <code>(x, y, vx, vy)</code> : sa position et sa vitesse. Pour une masse 1, son moment de rotation autour de l'étoile vaut :</p><p class="formule"><span class="m">x</span> × <span class="m">v</span><sub><span class="m">y</span></sub> − <span class="m">y</span> × <span class="m">v</span><sub><span class="m">x</span></sub></p><p>Complète <code>conserve(etats)</code>, qui reçoit la liste des états successifs et renvoie <code>True</code> si le moment est le même pour tous, <code>False</code> sinon. Considère que deux valeurs sont égales si leur écart est inférieur à 0,000001.</p>`,
      depart: `def moment(etat):
    x, y, vx, vy = etat
    return x * vy - y * vx

def conserve(etats):
    reference = moment(etats[0])
    for etat in etats:
        # à compléter : que faire si ce moment diffère de la référence ?
        pass
    return True
`,
      solution: `def moment(etat):
    x, y, vx, vy = etat
    return x * vy - y * vx

def conserve(etats):
    reference = moment(etats[0])
    for etat in etats:
        if abs(moment(etat) - reference) > 0.000001:
            return False
    return True
`,
      tests: [{ appels: [["conserve([(1, 0, 0, 1), (0, 1, -1, 0)])", "True"], ["conserve([(1, 0, 0, 1), (2, 0, 0, 1)])", "False"], ["conserve([(2, 0, 0, 3), (3, 0, 5, 2), (0, 1, -6, 4)])", "True"]] }],
      requis: ["moment"],
      indices: ["Un seul état différent suffit pour conclure. Que doit renvoyer la fonction dans ce cas ?", "Comment écrire « l'écart entre les deux nombres dépasse 0,000001 » sans te soucier de son signe ?"] },
    { t: "qcm", titre: "Et si une loi de conservation semblait fausse ?",
      q: "Des physiciens mesurent une énergie qui semble disparaître dans une réaction. Que suggère le théorème de Noether ?",
      choix: ["Que les mesures d'énergie n'ont pas de sens", "Que l'énergie manquante est partie ailleurs, ou bien que les lois changent avec le temps", "Que l'énergie peut disparaître de temps en temps, sans raison"], bon: 1,
      retours: ["Au contraire : elles deviennent un indice.", null, "Ce serait dire que les lois ne sont pas les mêmes d'un instant à l'autre. C'est une affirmation très forte."],
      expl: "En 1930, devant une énergie manquante dans certaines désintégrations, Wolfgang Pauli préfère imaginer une particule invisible qui l'emporte. Le neutrino sera détecté en 1956." },
    { t: "quiz", titre: "À toi : prévoir sans calculer le trajet",
      intro: "Une grandeur conservée permet de comparer deux instants sans s'occuper de ce qui se passe entre les deux. On néglige les frottements.",
      questions: [
        { q: "Une balle est lancée vers le haut à 10 m/s. Au sommet, toute l'énergie de mouvement, v²/2 par kilogramme, est devenue de l'énergie de hauteur, 10 × h. À quelle hauteur monte-t-elle ?", nombre: 5, unite: "m", retours: { "10": "N'oublie pas la division par 2 dans v²/2.", "50": "C'est l'énergie par kilogramme. Il reste à trouver h.", "1": "La vitesse est au carré." }, sinon: "Résous 10²/2 = 10 × h.", expl: "50 = 10 × h, donc h = 5 m, sans avoir calculé la durée ni le trajet." },
        { q: "Une comète passe au plus près du Soleil, à la distance 1, avec une vitesse de 40 km/s. Au plus loin, elle est à la distance 5. En ces deux points, distance × vitesse a la même valeur. Quelle est sa vitesse au plus loin ?", nombre: 8, unite: "km/s", retours: { "200": "Plus loin, la comète va plus lentement.", "35": "C'est le produit qui se conserve, pas la somme.", "40": "La vitesse change : c'est le produit distance × vitesse qui reste le même." }, sinon: "Résous 5 × v = 1 × 40.", expl: "40 ÷ 5 = 8 km/s. Kepler avait constaté cette loi en 1609 ; elle vient de la symétrie par rotation." },
        { q: "Un chariot de 2 kg roule à 3 m/s et s'accroche à un chariot immobile de 1 kg. La quantité de mouvement, masse × vitesse, se conserve. À quelle vitesse roule l'ensemble ?", nombre: 2, unite: "m/s", retours: { "3": "La masse a augmenté : la vitesse doit baisser.", "6": "C'est la quantité de mouvement. Divise-la par la masse totale.", "1.5": "L'ensemble pèse 3 kg, pas 4." }, sinon: "Avant le choc, 2 × 3 = 6. Après, la masse totale est de 3 kg.", expl: "6 = 3 × v, donc v = 2 m/s." },
        { q: "Une bille tourne au bout d'un fil, à 1 m du centre, à raison d'un tour par seconde. On tire sur le fil : la voilà à 0,5 m. Le carré de la distance multiplié par le nombre de tours par seconde se conserve. Combien de tours par seconde fait-elle maintenant ?", nombre: 4, retours: { "2": "C'est le carré de la distance qui compte.", "0.25": "Plus près du centre, elle tourne plus vite.", "1": "La distance a changé, donc le nombre de tours aussi." }, sinon: "Résous 0,5² × n = 1² × 1.", expl: "0,25 × n = 1, donc n = 4. C'est ce que fait la patineuse en ramenant les bras." }] },
    { t: "lecon", synthese: true, titre: "Fiche de l'escale",
      texte: `<p><strong>Le problème.</strong> D'où viennent les lois de conservation de la physique ?</p>
<p><strong>Le théorème de Noether.</strong> À chaque symétrie continue des lois correspond une grandeur conservée : le temps donne l'énergie, le déplacement donne la quantité de mouvement, la rotation donne le moment cinétique.</p>
<p><strong>L'usage.</strong> Comparer deux instants sans calculer ce qui se passe entre eux. Et quand une grandeur semble ne plus se conserver, chercher ce qui manque.</p>
<p><strong>Le contexte.</strong> Göttingen, 1918, à la demande de Hilbert et Klein. Habilitée en 1919, chassée en 1933, elle a aussi fondé l'algèbre moderne.</p>
<p><strong>Je sais…</strong></p><ul class="je-sais"><li>associer une symétrie et une loi de conservation</li><li>repérer une grandeur constante dans un tableau</li><li>utiliser une grandeur conservée pour prévoir un résultat</li><li>raconter le parcours d'Emmy Noether</li></ul>` },
  ] });

/* ============================================================ Gödel ============================================================ */
GRANDS_NOMS.cont.push({
  id: "godel", an: 1931, date: "1931", lieu: "Vienne, Autriche", genre: "paradoxe", niveau: "Dès la Seconde",
  titre: "Gödel et la phrase indémontrable", resume: "Du vrai que l'on ne peut pas prouver",
  accroche: "« Je ne suis pas démontrable. » Si une formule de mathématiques pouvait dire cela d'elle-même, que se passerait-il ? À vingt-quatre ans, Gödel trouve comment le lui faire dire.",
  etapes: [
    { t: "manip", titre: "Une machine à produire des nombres", widget: "systeme",
      intro: `<p>Voici un petit système. Un seul nombre au départ, 1, et deux règles :</p><ul><li><strong>doubler</strong> le nombre ;</li><li><strong>retirer 3</strong>, si le nombre est plus grand que 3.</li></ul><p>Un nombre est « démontré » si l'on sait l'obtenir. Démontre 5, puis 7. Essaie enfin de démontrer 6.</p>`,
      expl: "Le nombre 6 est hors d'atteinte. Au départ, 1 n'est pas un multiple de 3. Doubler un nombre qui n'est pas multiple de 3, ou lui retirer 3, ne donne jamais un multiple de 3. Aucune suite de coups ne peut te l'apprendre : tu l'as compris en regardant le système du dehors. Gödel a construit une situation où cette distance entre « vrai » et « démontrable » ne peut pas être supprimée." },
    { t: "quiz", titre: "Changer une formule en nombre", widget: "codage",
      intro: "Une formule parle de nombres. Pour qu'elle puisse parler de formules, Gödel donne un numéro à chacune. Ici, chaque symbole a un code : 0 vaut 1, le signe = vaut 2, le signe + vaut 3, et s, qui veut dire « le suivant de », vaut 4. Le numéro de la formule est un produit de puissances : 2 à la puissance du premier code, 3 à la puissance du deuxième, 5 à la puissance du troisième, puis 7, puis 11.",
      questions: [
        { q: "Quel est le numéro de la formule 0=0 ?", nombre: 90, retours: { "121": "Tu as collé les codes 1, 2 et 1. Il faut des puissances de 2, 3 et 5.", "30": "L'exposant de 3 est le code du signe =, c'est-à-dire 2.", "4": "Tu as additionné les codes." }, sinon: "Les codes sont 1, 2, 1 : calcule 2¹ × 3² × 5¹.", expl: "2 × 9 × 5 = 90." },
        { q: "Quelle formule a pour numéro 270 = 2 × 3³ × 5 ?", choix: ["0=0", "0+0", "s0", "0+s"], bon: 1, retours: ["Son numéro est 90 : l'exposant de 3 serait 2.", null, "Elle n'a que deux symboles, donc pas de facteur 5.", "L'exposant de 5 serait 4."], expl: "Les exposants sont 1, 3 et 1 : les codes de 0, de + et de 0." },
        { q: "Deux formules différentes peuvent-elles avoir le même numéro ?", choix: ["Oui, par hasard", "Non, jamais", "Seulement si elles ont la même longueur"], bon: 1, retours: ["Un entier se décompose d'une seule façon en produit de facteurs premiers.", null, "Même alors, un exposant au moins serait différent."], expl: "La décomposition en facteurs premiers est unique : du numéro, on retrouve la formule, symbole par symbole." },
        { q: "Une phrase comme « telle formule se termine par 0 » devient alors…", choix: ["une phrase sur un nombre entier", "une phrase qui n'a plus de sens", "un programme informatique"], bon: 0, retours: [null, "Elle garde son sens : le numéro permet de retrouver la formule.", "Aucun ordinateur n'existe en 1931. L'idée y ressemble pourtant beaucoup."], expl: "« Se termine par 0 » devient une propriété des exposants d'un entier. Les formules, qui parlent d'entiers, peuvent donc parler de formules, et même de démonstrations." },
      ] },
    { t: "lecon", titre: "La phrase qui parle d'elle-même",
      texte: `<p>Dans les années 1920, <strong>David Hilbert</strong> veut mettre les mathématiques à l'abri de toute contradiction. Son programme : écrire des axiomes et des règles si précis qu'une démonstration se vérifie mécaniquement, puis prouver que ce système répond à toutes les questions sans jamais se contredire.</p>
<p>En septembre 1930, un congrès se tient à Königsberg, la ville des sept ponts. Le 7, pendant une discussion, un Viennois de vingt-quatre ans, <strong>Kurt Gödel</strong>, annonce en quelques mots que c'est impossible. Presque personne ne réagit. Le lendemain, dans la même ville, Hilbert conclut un discours par ces mots : « Nous devons savoir, nous saurons. »</p>
<p>L'article paraît en 1931. Grâce à ses numéros, Gödel fabrique une formule G d'arithmétique qui affirme : <em>« G n'est pas démontrable dans ce système. »</em> Suis bien :</p>
<ul>
<li>si G était démontrable, elle serait fausse, et le système démontrerait une fausseté ;</li>
<li>si le système ne démontre rien de faux, G n'est donc pas démontrable ;</li>
<li>or c'est exactement ce que G affirme. G est donc vraie, et indémontrable.</li>
</ul>
<aside class="retenir"><strong>Théorème d'incomplétude.</strong> Tout système de règles vérifiables mécaniquement, sans contradiction et assez riche pour parler des entiers, laisse des énoncés qu'il ne peut ni démontrer ni réfuter. Et il ne peut pas démontrer lui-même qu'il est sans contradiction.</aside>
<aside class="contexte"><strong>De Vienne à Princeton.</strong> Gödel fuit l'Europe en guerre et s'installe en 1940 à Princeton, où Einstein devient son ami : les deux hommes font chaque jour le trajet à pied ensemble. Cinq ans après l'article de 1931, Alan Turing reprend l'idée du codage pour montrer qu'aucun programme ne peut prévoir l'arrêt de tous les programmes. Gödel meurt en 1978.</aside>
<aside class="legende"><strong>Histoire ou légende ?</strong> « Gödel a prouvé que tout est relatif », « que l'on ne peut rien démontrer », « que l'esprit dépasse la machine » : rien de tout cela n'est dans son théorème, qui porte sur des systèmes formels précis. En 1947, préparant son examen de citoyenneté américaine, Gödel aurait trouvé une faille dans la Constitution : l'anecdote est attestée par son ami Morgenstern, mais personne ne sait avec certitude de quelle faille il s'agissait.</aside>` },
    { t: "tri", titre: "Ce que dit le théorème, et ce qu'il ne dit pas",
      q: "Trie ces affirmations.", categories: ["Gödel l'a démontré", "Le théorème ne dit pas cela"],
      items: [
        { txt: "Dans un système sans contradiction qui parle des entiers, certains énoncés ne sont ni démontrables ni réfutables", cat: 0, expl: "C'est le premier théorème d'incomplétude." },
        { txt: "On ne peut être sûr de rien en mathématiques", cat: 1, expl: "Un théorème démontré le reste. Le théorème de Gödel est lui-même démontré." },
        { txt: "Un tel système ne peut pas prouver qu'il est lui-même sans contradiction", cat: 0, expl: "C'est le second théorème d'incomplétude." },
        { txt: "Il suffit d'ajouter la phrase G aux axiomes pour que tout devienne démontrable", cat: 1, expl: "Le nouveau système a lui aussi sa phrase indémontrable, G′. Et ainsi de suite." },
        { txt: "2 + 2 = 4 est peut-être indémontrable", cat: 1, expl: "Cela se démontre très bien. Seuls certains énoncés échappent au système." },
        { txt: "Il existe des énoncés vrais sur les entiers que le système ne démontre pas", cat: 0, expl: "La phrase G en est un exemple." },
      ], expl: "Le théorème fixe une limite à chaque système de règles, pas à la vérité ni à l'intelligence." },
    { t: "code", titre: "Décoder un numéro", d: 3,
      caches: ["decoder(360)", "decoder(48)", "decoder(1)", "decoder(2 ** 4 * 3 * 5 ** 2 * 7 ** 4 * 11)"],
      enonce: `<p>Écris <code>decoder(numero)</code>, qui retrouve la liste des codes à partir du numéro : l'exposant de 2, puis celui de 3, puis celui de 5, etc.</p><p>Exemple : 90 = 2¹ × 3² × 5¹, donc <code>decoder(90)</code> renvoie <code>[1, 2, 1]</code>. On s'arrête quand il ne reste plus rien à diviser, c'est-à-dire quand <code>numero</code> vaut 1.</p>`,
      depart: `PREMIERS = [2, 3, 5, 7, 11, 13]

def decoder(numero):
    codes = []
    for p in PREMIERS:
        if numero == 1:
            break
        exposant = 0
        # à compléter : combien de fois peut-on diviser numero par p ?
        codes.append(exposant)
    return codes
`,
      solution: `PREMIERS = [2, 3, 5, 7, 11, 13]

def decoder(numero):
    codes = []
    for p in PREMIERS:
        if numero == 1:
            break
        exposant = 0
        while numero % p == 0:
            numero = numero // p
            exposant = exposant + 1
        codes.append(exposant)
    return codes
`,
      tests: [{ appels: [["decoder(90)", "[1, 2, 1]"], ["decoder(270)", "[1, 3, 1]"], ["decoder(16)", "[4]"], ["decoder(12)", "[2, 1]"]] }],
      requis: ["while"],
      indices: ["Comment sais-tu qu'un nombre est divisible par p ?", "Après une division réussie, deux variables doivent changer. Lesquelles ?"] },
    { t: "quiz", titre: "À toi : dedans et dehors",
      questions: [
        { q: "Avec les codes 0 → 1, = → 2, + → 3, s → 4, quel est le numéro de la formule s0 ?", nombre: 48, retours: { "162": "Tu as inversé les deux symboles : 2¹ × 3⁴. L'exposant de 2 est le code du premier symbole, s.", "41": "Tu as collé les codes. Il faut des puissances de 2 et de 3.", "12": "C'est 4 × 3. Le code de s est un exposant." }, sinon: "Le code de s est 4 et celui de 0 est 1 : calcule 2⁴ × 3¹.", expl: "2⁴ × 3 = 48. Cette formule désigne « le suivant de 0 », c'est-à-dire 1." },
        { q: "Dans le système du début (1 au départ, doubler, retirer 3), on admet que tous les entiers qui ne sont pas multiples de 3 sont atteints. Combien d'entiers de 1 à 20 ne le sont pas ?", nombre: 6, retours: { "14": "C'est le nombre d'entiers atteints.", "7": "Vérifie : 21 dépasse 20." }, sinon: "Compte les multiples de 3 de 1 à 20.", expl: "3, 6, 9, 12, 15 et 18 : six entiers." },
        { q: "« Cette phrase contient exactement cinq mots. » Combien en contient-elle vraiment ?", nombre: 6, retours: { "5": "C'est ce qu'elle dit d'elle-même. Compte pour vérifier.", "7": "Recompte : Cette, phrase, contient…" }, sinon: "Compte les mots un à un.", expl: "Six mots : la phrase parle d'elle-même, et elle se trompe. Une phrase peut donc parler d'elle-même sans aucun paradoxe. Celle de Gödel est vraie." },
        { q: "On ajoute à un système sa phrase indémontrable G comme nouvel axiome. On recommence avec la nouvelle phrase indémontrable, dix fois en tout. Combien de phrases indémontrables, au moins, reste-t-il ?", nombre: 1, retours: { "0": "Le nouveau système vérifie encore les hypothèses du théorème.", "10": "Celles que l'on a ajoutées sont devenues des axiomes." }, sinon: "Le système obtenu est toujours sans contradiction et parle toujours des entiers. Que dit le théorème ?", expl: "Au moins une, car le théorème s'applique aussi au nouveau système. On ne rattrape jamais la vérité tout entière en ajoutant des axiomes un à un." }] },
    { t: "lecon", synthese: true, titre: "Fiche de l'escale",
      texte: `<p><strong>Le problème.</strong> Peut-on trouver des axiomes et des règles qui permettent de démontrer tout ce qui est vrai sur les entiers ?</p>
<p><strong>La réponse.</strong> Non. Tout système sans contradiction, à règles vérifiables, assez riche pour parler des entiers, laisse des énoncés vrais qu'il ne démontre pas.</p>
<p><strong>L'idée.</strong> Numéroter les formules avec des puissances de nombres premiers. Une formule peut alors parler de formules, et l'une d'elles affirme sa propre indémontrabilité.</p>
<p><strong>À ne pas confondre.</strong> « Vrai » et « démontrable dans tel système » sont deux choses différentes. Un théorème démontré, lui, reste démontré.</p>
<p><strong>Le contexte.</strong> Annonce à Königsberg en 1930, article en 1931. Fin du programme de Hilbert sous sa première forme. Turing prolonge l'idée en 1936.</p>
<p><strong>Je sais…</strong></p><ul class="je-sais"><li>coder et décoder une formule avec des nombres premiers</li><li>refaire le raisonnement sur la phrase G</li><li>distinguer vrai et démontrable</li><li>dire ce que le théorème ne dit pas</li></ul>` },
  ] });

const NOMS_COURTS_GN = { hypatie: "Hypatie", descartes: "Descartes", leibniz: "Leibniz", bernoulli: "Bernoulli", bayes: "Bayes", germain: "Sophie Germain", lovelace: "Ada Lovelace", kovalevskaia: "Sofia Kovalevskaïa", noether: "Emmy Noether", godel: "Gödel" };

/* ----- Lexique des dix escales ----- */
if (typeof LEXIQUE !== "undefined") LEXIQUE.push(
  { t: "Coniques", c: "hypatie", d: "Courbes obtenues en coupant un cône par un plan : l'ellipse (et le cercle), la parabole et l'hyperbole." },
  { t: "Ellipse", c: "hypatie", d: "Courbe fermée. La somme des distances d'un de ses points à deux points fixes, les foyers, est constante. Les planètes en décrivent autour du Soleil." },
  { t: "Hyperbole", c: "hypatie", d: "Courbe à deux branches séparées, obtenue quand le plan coupe les deux nappes du cône. La courbe d'équation y = 1/x en est une." },
  { t: "Hypatie", c: "hypatie", d: "Philosophe, astronome et mathématicienne d'Alexandrie (morte en 415), fille de Théon. Elle commente Apollonios et Diophante. Aucun texte signé d'elle ne nous est parvenu." },
  { t: "Apollonios de Perga", c: "hypatie", d: "Mathématicien grec, vers 200 av. J.-C. Ses Coniques, en huit livres, donnent leurs noms à l'ellipse, à la parabole et à l'hyperbole." },
  { t: "Géométrie analytique", c: "descartes", d: "Étude des figures par le calcul : un point devient un couple de nombres, une courbe devient une équation. Née en 1637 chez Descartes et chez Fermat." },
  { t: "Règle des signes", c: "descartes", d: "Une équation polynomiale n'a jamais plus de solutions positives que de changements de signe entre ses coefficients successifs. Énoncée par Descartes en 1637." },
  { t: "René Descartes", c: "descartes", d: "Philosophe et mathématicien français (1596-1650), installé aux Pays-Bas. Sa Géométrie (1637) traite les courbes par les équations et fixe l'usage de x, y, z pour les inconnues." },
  { t: "Somme télescopique", c: "leibniz", d: "Somme dont chaque terme est une différence, si bien que presque tout s'annule : il ne reste que le premier et le dernier morceau." },
  { t: "Nombres triangulaires", c: "leibniz", d: "1, 3, 6, 10, 15… : les sommes 1, 1 + 2, 1 + 2 + 3, etc. Le nombre triangulaire de rang n vaut n(n + 1)/2." },
  { t: "Signe ∫", c: "leibniz", d: "S allongé, première lettre de summa (« somme »), écrit par Leibniz en 1675 pour noter l'intégrale." },
  { t: "Gottfried Wilhelm Leibniz", c: "leibniz", d: "Philosophe et mathématicien allemand (1646-1716). Il invente, indépendamment de Newton, le calcul des dérivées et des intégrales, et ses notations sont restées." },
  { t: "Loi des grands nombres", c: "bernoulli", d: "Quand on répète une expérience, la probabilité que la fréquence observée s'écarte de la probabilité de plus d'une marge fixée devient aussi petite que l'on veut." },
  { t: "Jacques Bernoulli", c: "bernoulli", d: "Mathématicien de Bâle (1654-1705). Son Ars conjectandi, publié en 1713 après sa mort, contient la première démonstration de la loi des grands nombres." },
  { t: "Sophisme du joueur", c: "bernoulli", d: "Croire qu'après une série de piles, face devient plus probable. Les lancers sont indépendants : le hasard ne rattrape pas ses retards." },
  { t: "Probabilité conditionnelle", c: "bayes", d: "Probabilité d'un événement sachant qu'un autre est réalisé. Celle d'être malade sachant le test positif n'est pas celle d'avoir un test positif sachant que l'on est malade." },
  { t: "Formule de Bayes", c: "bayes", d: "Elle inverse une probabilité conditionnelle : la probabilité de M sachant T vaut P(M) × P(T sachant M) ÷ P(T)." },
  { t: "Faux positif", c: "bayes", d: "Test positif chez une personne saine. Si la maladie est rare, les faux positifs peuvent être plus nombreux que les vrais." },
  { t: "Thomas Bayes", c: "bayes", d: "Pasteur et mathématicien anglais (vers 1701 à 1761). Son essai sur la probabilité des causes est lu en 1763, après sa mort, grâce à Richard Price." },
  { t: "Nombre premier de Sophie Germain", c: "germain", d: "Nombre premier p tel que 2p + 1 soit premier aussi : 2, 3, 5, 11, 23, 29, 41… On ignore s'il en existe une infinité." },
  { t: "Monsieur Le Blanc", c: "germain", d: "Nom sous lequel Sophie Germain remettait ses travaux à Lagrange, puis écrivait à Gauss, de peur de ne pas être prise au sérieux." },
  { t: "Machine analytique", c: "lovelace", d: "Machine à calculer programmable par cartes perforées, conçue par Charles Babbage à partir de 1834. Elle prévoyait une mémoire et une unité de calcul, mais n'a jamais été construite." },
  { t: "Nombres de Bernoulli", c: "lovelace", d: "Suite de fractions, 1, −1/2, 1/6, 0, −1/30…, où chaque terme se calcule avec tous les précédents. Le programme de la note G les calcule." },
  { t: "Ada Lovelace", c: "lovelace", d: "Mathématicienne anglaise (1815-1852). Ses notes sur la machine de Babbage (1843) contiennent le premier programme de cette ampleur jamais publié." },
  { t: "Charles Babbage", c: "lovelace", d: "Mathématicien et inventeur anglais (1791-1871). Il conçoit une machine à différences, puis une machine analytique, ancêtre de l'ordinateur." },
  { t: "Équation différentielle", c: "kovalevskaia", d: "Équation dont l'inconnue est une fonction et qui relie cette fonction à sa dérivée. Exemple : y′ = y." },
  { t: "Sofia Kovalevskaïa", c: "kovalevskaia", d: "Mathématicienne russe (1850-1891), docteure de Göttingen en 1874, professeure à Stockholm. Prix Bordin en 1888 pour son travail sur la rotation d'un solide." },
  { t: "Théorème de Cauchy-Kovalevskaïa", c: "kovalevskaia", d: "Il dit à quelles conditions une solution construite coefficient par coefficient existe vraiment et est unique." },
  { t: "Théorème de Noether", c: "noether", d: "À chaque symétrie continue des lois de la physique correspond une grandeur conservée : le temps et l'énergie, le déplacement et la quantité de mouvement, la rotation et le moment cinétique." },
  { t: "Invariant", c: "noether", d: "Ce qui ne change pas quand tout le reste change. Repérer un invariant permet souvent de prévoir un résultat, ou de prouver une impossibilité." },
  { t: "Emmy Noether", c: "noether", d: "Mathématicienne allemande (1882-1935). Elle relie symétries et lois de conservation (1918) et fonde l'algèbre moderne. Chassée de Göttingen en 1933, elle finit sa vie aux États-Unis." },
  { t: "Théorème d'incomplétude", c: "godel", d: "Tout système de règles sans contradiction, vérifiable mécaniquement et assez riche pour parler des entiers, laisse des énoncés qu'il ne peut ni démontrer ni réfuter." },
  { t: "Codage de Gödel", c: "godel", d: "Procédé qui attribue à chaque formule un numéro entier unique, à l'aide de puissances de nombres premiers. Une formule peut alors parler d'autres formules." },
  { t: "Kurt Gödel", c: "godel", d: "Logicien né à Brno (1906-1978), à Vienne puis à Princeton. En 1931, il démontre les théorèmes d'incomplétude." },
);
