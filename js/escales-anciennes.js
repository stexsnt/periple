/* PÉRIPLE — escales de l'Antiquité et du Moyen Âge ajoutées après le pilote.
   Même format que js/contenu.js (décrit en tête de ce fichier). L'assemblage dans PARCOURS se fait à la fin de js/escales-modernes.js. */

const ESCALES_ANT = [
{
  id: "babylone", an: -1800, date: "vers 1800 av. J.-C.", lieu: "Mésopotamie", genre: "methode", niveau: "Dès la Seconde",
  titre: "Babylone et la racine de 2", resume: "Une tablette d'argile, six chiffres exacts",
  accroche: "Sur une tablette grande comme la paume, un apprenti scribe a noté √2 avec six chiffres exacts. Mille ans avant Pythagore.",
  etapes: [
    { t: "lecon", titre: "La diagonale du carré",
      texte: `<p>Trace un carré de côté 1. Sa diagonale mesure le nombre dont le carré vaut 2 : on l'écrit aujourd'hui <span class="m">√2</span>. Combien cela fait-il ?</p>
<p>Vers 1800 av. J.-C., en Mésopotamie, un élève scribe trace ce carré dans une boulette d'argile fraîche et note la réponse le long de la diagonale. La tablette existe toujours : elle porte le numéro YBC 7289 et tient dans le creux de la main.</p>
<p>Le nombre qu'il a inscrit vaut 1,414213, alors que <span class="m">√2</span> = 1,4142135… Six chiffres exacts, sans calculatrice et sans écriture décimale.</p>
<p>On ignore comment il a fait. Mais une méthode très simple donne exactement ce résultat, et les scribes avaient tout ce qu'il faut pour l'appliquer. Tu vas la refaire.</p>` },
    { t: "quiz", titre: "Rendre un rectangle carré", widget: "heron",
      intro: "On cherche un carré d'aire 2. On part d'un rectangle d'aire 2 : côtés 1 et 2. Il est trop allongé. On remplace alors un côté par la moyenne des deux côtés, et on calcule l'autre pour que l'aire reste égale à 2. Recommence plusieurs fois.",
      questions: [
        { q: "En partant de 1, quel est le côté après une étape ?", nombre: 1.5, retours: {"1":"C'est le côté de départ. Remplace-le par la moyenne des deux côtés.","2":"2 est l'autre côté du rectangle. Il faut la moyenne de 1 et de 2.","3":"C'est la somme des deux côtés. Il reste à la diviser par 2.","1.3333":"C'est le nouvel autre côté, 2 ÷ 1,5."}, sinon: "Additionne les deux côtés, 1 et 2, puis divise par 2.", expl: "La moyenne de 1 et de 2 est 1,5. L'autre côté devient 2 ÷ 1,5 ≈ 1,3333 pour que l'aire reste 2." },
        { q: "Après deux étapes, combien de chiffres après la virgule sont déjà ceux de √2 ?", nombre: 2, retours: {"1":"Compare 1,416… et 1,414… chiffre par chiffre.","3":"Compte seulement les chiffres placés après la virgule : 1,41…","5":"C'est la précision après trois étapes."}, sinon: "Lis la deuxième étape dans le tableau : les chiffres exacts sont en gras. Compte ceux qui suivent la virgule.", expl: "On obtient 1,41666… et √2 = 1,41421… : les deux premiers chiffres après la virgule sont bons." },
        { q: "Et après trois étapes ?", nombre: 5, retours: {"2":"C'était le cas après deux étapes. Fais une moyenne de plus.","6":"Compte seulement les chiffres placés après la virgule.","11":"C'est la précision après quatre étapes."}, sinon: "Fais une moyenne de plus dans le tableau, puis compte les chiffres en gras après la virgule.", expl: "1,4142156… contre 1,4142135… : cinq chiffres exacts après la virgule. C'est la précision de la tablette." },
        { q: "D'une étape à la suivante, le nombre de chiffres exacts…", choix: ["augmente de 1", "double à peu près", "reste le même", "diminue"], bon: 1, retours: ["De la deuxième à la troisième étape, on passe de deux à cinq chiffres : bien plus d'un.",null,"Compare les chiffres en gras d'une ligne à la suivante.","Au contraire : le rectangle se rapproche d'un carré à chaque étape."], expl: "Deux, puis cinq, puis onze : le nombre de chiffres exacts double à peu près à chaque étape. Archimède, avec ses polygones, devra doubler ses côtés deux fois pour gagner un seul chiffre." },
      ] },
    { t: "lecon", titre: "Compter par soixante",
      texte: `<p>Les scribes de Mésopotamie n'écrivent pas en base dix, mais en base soixante. Sur la tablette, la diagonale porte quatre nombres : 1, 24, 51 et 10. Il faut lire :</p>
<p class="formule">1 + <span class="frac"><span>24</span><span>60</span></span> + <span class="frac"><span>51</span><span>60²</span></span> + <span class="frac"><span>10</span><span>60³</span></span> ≈ 1,414213</p>
<p>Il nous reste quelque chose de cette façon de compter : une heure fait 60 minutes, une minute 60 secondes, et un tour complet 360 degrés.</p>
<aside class="contexte"><strong>Les écoles de scribes.</strong> Au temps du roi Hammurabi, les futurs scribes apprennent à lire, à écrire et à calculer dans des écoles appelées « maisons des tablettes ». Ils recopient des tables de multiplication, d'inverses et de carrés. On a retrouvé des milliers de leurs exercices : l'argile, une fois sèche, traverse les millénaires.</aside>
<aside class="legende"><strong>Histoire ou légende ?</strong> On appelle souvent ce procédé « méthode babylonienne ». Aucune tablette ne le décrit : c'est une reconstitution plausible. La première description écrite date du I<sup>er</sup> siècle de notre ère, chez Héron d'Alexandrie, d'où son autre nom de « méthode de Héron ».</aside>` },
    { t: "qcm", titre: "Lire une tablette",
      q: "Dans l'écriture des scribes, un nombre noté « 1 ; 30 » se lit 1 + 30/60. Combien vaut-il en écriture décimale ?",
      choix: ["1,3", "1,30", "1,5", "90"], bon: 2,
      retours: ["30 soixantièmes ne font pas 3 dixièmes.", "30 soixantièmes ne font pas 30 centièmes.", null, "90 serait la lecture 1 × 60 + 30. Ici, le 30 compte des soixantièmes."],
      expl: "30/60 = 1/2, donc 1 ; 30 = 1,5. La même écriture pouvait aussi se lire 90 : les scribes ne notaient pas la virgule, et c'est le contexte qui tranchait." },
    { t: "code", titre: "La méthode en Python", d: 2,
      caches: ["heron(2, 4)", "heron(16, 6)", "heron(5, 2)"],
      enonce: `<p>Pour approcher <span class="m">√a</span>, on part de 1 et on remplace plusieurs fois <span class="m">x</span> par la moyenne de <span class="m">x</span> et de <span class="m">a</span> ÷ <span class="m">x</span>.</p><p>Écris la fonction <code>heron(a, n)</code> qui renvoie la valeur obtenue après <code>n</code> étapes.</p>`,
      depart: `def heron(a, n):
    x = 1
    # à compléter : répéter n fois la moyenne
    return x
`,
      solution: `def heron(a, n):
    x = 1
    for i in range(n):
        x = (x + a / x) / 2
    return x
`,
      tests: [{ appels: [["heron(2, 0)", "1"], ["heron(2, 1)", "1.5"], ["heron(2, 3)", "1.4142156862745097"], ["heron(9, 4)", "3.00009155413138"]] }],
      indices: ["Une boucle for i in range(n) répète n fois.", "À chaque tour, x est remplacé par la moyenne de deux nombres. Lesquels ?", "Attention aux parenthèses : la somme d'abord, la division par 2 ensuite."] },
    { t: "quiz", numero: 6, titre: "À toi : d'autres nombres d'argile",
      intro: "Prends une feuille ou une calculatrice. La méthode de l'escale sert pour n'importe quelle racine carrée.",
      questions: [
        { q: "On cherche √3 : on part d'un rectangle d'aire 3, de côtés 1 et 3. Que vaut le côté après une étape ?", nombre: 2, retours: { "1.5": "C'est la moyenne de 1 et 2. Ici, l'aire vaut 3 : l'autre côté est 3 ÷ 1.", "4": "C'est la somme. Divise-la par 2." }, sinon: "Fais la moyenne des deux côtés, 1 et 3.", expl: "(1 + 3) ÷ 2 = 2. L'autre côté devient 3 ÷ 2 = 1,5." },
        { q: "Et après deux étapes ?", nombre: 1.75, retours: { "2.5": "L'autre côté n'est plus 3, mais 3 ÷ 2 = 1,5.", "3.5": "C'est la somme des deux côtés. Divise-la par 2." }, sinon: "Les deux côtés sont maintenant 2 et 3 ÷ 2. Fais leur moyenne.", expl: "(2 + 1,5) ÷ 2 = 1,75, déjà proche de √3 ≈ 1,732." },
        { q: "Un scribe note « 2 ; 15 ». Combien cela vaut-il en écriture décimale ?", nombre: 2.25, retours: { "2.15": "15 compte des soixantièmes, pas des centièmes.", "135": "C'est la lecture 2 × 60 + 15. Ici, 15 compte des soixantièmes." }, sinon: "« 2 ; 15 » se lit 2 + 15/60.", expl: "15/60 = 1/4, donc 2 ; 15 vaut 2,25." },
        { q: "Sur la tablette YBC 7289, le côté du carré porte le nombre 30. Quelle est la longueur de la diagonale, arrondie à l'unité ?", nombre: 42, retours: { "60": "C'est le double du côté. La diagonale est le côté multiplié par √2.", "43": "Presque : 30 × 1,41421… = 42,4…, plus proche de 42.", "900": "C'est l'aire du carré." }, sinon: "Multiplie 30 par √2 ≈ 1,414213.", expl: "30 × √2 ≈ 42,43. Le scribe a inscrit ce résultat aussi : 42 ; 25, 35, c'est-à-dire 42 + 25/60 + 35/3600." }] },
    { t: "lecon", synthese: true, titre: "Fiche de l'escale",
      texte: `<p><strong>Le problème.</strong> Trouver la longueur de la diagonale d'un carré de côté 1, c'est-à-dire <span class="m">√2</span>.</p>
<p><strong>La méthode.</strong> Partir d'un rectangle d'aire 2 et remplacer un côté par la moyenne des deux côtés. Le rectangle se rapproche d'un carré, et le nombre de chiffres exacts double à peu près à chaque étape.</p>
<p><strong>Le contexte.</strong> Tablette YBC 7289, Mésopotamie, vers 1800 av. J.-C. Numération en base soixante, dont il nous reste les minutes et les secondes.</p>
<p><strong>Je sais…</strong></p><ul class="je-sais"><li>appliquer la méthode pour approcher une racine carrée</li><li>expliquer pourquoi on garde l'aire égale à 2</li><li>convertir un nombre simple de la base soixante vers l'écriture décimale</li><li>distinguer ce que montre la tablette de ce que l'on suppose</li></ul>` },
  ] },
{
  id: "pythagore", an: -530, date: "vers 530 av. J.-C.", lieu: "Crotone, Grande-Grèce", genre: "figure", niveau: "Dès la Seconde",
  titre: "Pythagore et le scandale des irrationnels", resume: "Un nombre qui n'est le quotient d'aucun entier",
  accroche: "Pour les pythagoriciens, tout est rapport de nombres entiers. Jusqu'au jour où la diagonale du carré refuse d'obéir.",
  etapes: [
    { t: "manip", titre: "La chasse à la fraction", widget: "chasse",
      intro: `<p>À Babylone, on savait approcher <span class="m">√2</span> d'aussi près qu'on voulait. Les Grecs posent une autre question : existe-t-il une fraction qui vaut <em>exactement</em> <span class="m">√2</span> ?</p><p>Une fraction <span class="m">p/q</span> convient si son carré vaut 2, autrement dit si <span class="m">p</span>² = 2 × <span class="m">q</span>². Cherche-la. Teste au moins cinq fractions.</p>`,
      expl: "7/5, 17/12, 41/29, 99/70 : chaque fois, il manque ou il reste une unité. On peut approcher 2 d'aussi près qu'on veut, jamais l'atteindre. Reste à prouver que ce n'est pas une question de patience." },
    { t: "quiz", titre: "La preuve par le pair et l'impair",
      intro: "Supposons qu'une fraction p/q convienne, et qu'on l'ait simplifiée au maximum : p et q ne sont pas tous les deux pairs. On a donc p² = 2 × q².",
      questions: [
        { q: "p² est le double de q². Que peut-on dire de p² ?", choix: ["Il est pair.", "Il est impair.", "On ne peut rien dire."], bon: 0, retours: [null,"Essaie avec q² = 9 : son double est 18.","Un nombre qui s'écrit 2 × (un entier) a toujours la même parité. Laquelle ?"], expl: "Le double d'un entier est toujours pair." },
        { q: "Le carré d'un nombre impair est toujours impair (3² = 9, 5² = 25…). Puisque p² est pair, que peut-on dire de p ?", choix: ["p est impair.", "p est pair.", "p vaut 2."], bon: 1, retours: ["Si p était impair, p² serait impair. Or on vient de voir que p² est pair.",null,"p = 6 donne aussi un carré pair. On connaît sa parité, pas sa valeur."], expl: "Si p était impair, son carré le serait aussi. Donc p est pair : on peut écrire p = 2k." },
        { q: "On remplace p par 2k dans p² = 2 × q². On obtient 4k² = 2 × q², donc q² = 2k². Que peut-on dire de q ?", choix: ["q est impair.", "q est pair.", "q vaut k."], bon: 1, retours: ["q² = 2k² est un double, donc un nombre pair. Reprends le raisonnement fait pour p.",null,"Si q valait k, on aurait k² = 2k² : c'est impossible pour un entier non nul."], expl: "q² est le double d'un entier, donc pair, donc q est pair par le même raisonnement que pour p." },
        { q: "p et q sont tous les deux pairs. Or on avait simplifié la fraction au maximum. Que faut-il en conclure ?", choix: ["Il faut simplifier encore une fois.", "La fraction cherchée n'existe pas.", "Le raisonnement contient une erreur."], bon: 1, retours: ["On avait déjà simplifié au maximum, et on pourrait recommencer sans fin.",null,"Chaque étape est juste. C'est donc la supposition de départ qu'il faut abandonner."], expl: "On arrive à une contradiction : une fraction simplifiée au maximum qui se simplifie encore par 2. L'hypothèse de départ est donc fausse. Aucune fraction n'a pour carré 2 : on dit que √2 est irrationnel." },
      ] },
    { t: "lecon", titre: "Tout est nombre",
      texte: `<p>Vers 530 av. J.-C., <strong>Pythagore</strong> quitte l'île de Samos et s'installe à Crotone, dans le sud de l'Italie. Il y fonde une communauté qui tient à la fois de l'école, de la confrérie religieuse et du parti politique. On y partage ses biens, on y suit des règles de vie strictes, on y étudie les nombres, la musique et les astres.</p>
<p>Les pythagoriciens ont une conviction : le monde s'explique par des rapports de nombres entiers. Deux cordes dont les longueurs sont dans le rapport 2 à 1 sonnent à l'octave ; 3 à 2, à la quinte. Si tout est rapport d'entiers, toute longueur doit s'écrire comme une fraction.</p>
<p>La diagonale du carré ruine cette idée. Elle existe, on peut la tracer, et aucune fraction ne la mesure. Il faudra plus de deux mille ans pour définir proprement ces nombres, que l'on appelle aujourd'hui irrationnels.</p>
<aside class="legende"><strong>Histoire ou légende ?</strong> On raconte que le pythagoricien Hippase de Métaponte fut jeté à la mer pour avoir révélé la découverte. Le récit vient de Jamblique, qui écrit environ huit cents ans après les faits, et il en donne lui-même plusieurs versions. Pythagore n'a laissé aucun écrit, et l'on ne sait pas qui a trouvé la preuve. Quant au théorème qui porte son nom, les scribes de Babylone l'utilisaient déjà mille ans plus tôt.</aside>` },
    { t: "tri", titre: "Fraction ou pas ?",
      q: "Chacun de ces nombres peut-il s'écrire comme le quotient de deux entiers ?",
      categories: ["Rationnel", "Irrationnel"],
      items: [
        { txt: "0,75", cat: 0, expl: "0,75 = 3/4." },
        { txt: "√9", cat: 0, expl: "√9 = 3, un entier." },
        { txt: "√2", cat: 1, expl: "C'est le résultat que tu viens de démontrer." },
        { txt: "22/7", cat: 0, expl: "C'est une fraction. Ce n'est pas π, qui est seulement proche de 22/7." },
        { txt: "π", cat: 1, expl: "π est irrationnel. La preuve est bien plus difficile : elle date de 1761, par Jean-Henri Lambert." },
        { txt: "0,333… (des 3 à l'infini)", cat: 0, expl: "0,333… = 1/3. Une écriture décimale infinie mais périodique correspond toujours à une fraction." },
        { txt: "√5", cat: 1, expl: "La racine carrée d'un entier qui n'est pas un carré parfait est toujours irrationnelle." },
      ] },
    { t: "quiz", numero: 5, titre: "À toi : au plus près de √2",
      intro: "Voici un procédé connu des Grecs : si p/q approche √2, alors (p + 2q)/(p + q) l'approche mieux encore. De 1/1, on passe à 3/2, puis à 7/5, 17/12, 41/29…",
      questions: [
        { q: "Quel est le numérateur de la fraction qui suit 41/29 ?", nombre: 99, retours: { "70": "C'est le dénominateur, 41 + 29.", "111": "Tu as calculé 29 + 2 × 41. C'est le dénominateur qu'il faut doubler." }, sinon: "Le numérateur est p + 2q, avec p = 41 et q = 29.", expl: "41 + 2 × 29 = 99, et 41 + 29 = 70 : la fraction est 99/70 ≈ 1,414286." },
        { q: "Pour cette fraction 99/70, combien vaut p² − 2 × q² ?", nombre: 1, retours: { "0": "Si l'on trouvait 0, 99/70 serait exactement √2 : impossible. Recalcule.", "-1": "Vérifie le sens : 99² = 9 801 et 2 × 70² = 9 800." }, sinon: "Calcule 99², puis 70² que tu multiplies par 2.", expl: "9 801 − 9 800 = 1. Avec ce procédé, l'écart vaut toujours 1 ou −1 : on frôle l'égalité sans jamais l'atteindre." },
        { q: "Parmi les entiers de 1 à 30, combien ont une racine carrée rationnelle ?", nombre: 5, retours: { "4": "N'oublie pas 25.", "6": "36 dépasse 30.", "15": "Être pair ne suffit pas : √2 est irrationnel." }, sinon: "Cherche les carrés parfaits : 1, 4, 9…", expl: "1, 4, 9, 16 et 25. Pour tous les autres entiers, la racine carrée est irrationnelle." },
        { q: "0,121212… est rationnel : c'est une fraction de dénominateur 33. Quel est son numérateur ?", nombre: 4, retours: { "12": "12/99 convient, mais avec le dénominateur 99. Simplifie." }, sinon: "Si x = 0,1212…, alors 100x = 12,1212… : que vaut 99x ?", expl: "99x = 12, donc x = 12/99 = 4/33." }] },
    { t: "lecon", synthese: true, titre: "Fiche de l'escale",
      texte: `<p><strong>Le problème.</strong> La diagonale du carré de côté 1 peut-elle s'écrire comme une fraction ?</p>
<p><strong>La réponse.</strong> Non. Si <span class="m">p</span>² = 2<span class="m">q</span>², alors <span class="m">p</span> est pair, puis <span class="m">q</span> aussi : la fraction ne peut pas être simplifiée au maximum. C'est un raisonnement par l'absurde.</p>
<p><strong>Le vocabulaire.</strong> Un nombre rationnel est le quotient de deux entiers. Les autres sont irrationnels.</p>
<p><strong>Le contexte.</strong> École pythagoricienne, Crotone, VI<sup>e</sup> et V<sup>e</sup> siècles av. J.-C. La preuve par le pair et l'impair est citée par Aristote.</p>
<p><strong>Je sais…</strong></p><ul class="je-sais"><li>refaire la preuve de l'irrationalité de √2</li><li>expliquer ce qu'est un raisonnement par l'absurde</li><li>reconnaître un nombre rationnel</li><li>distinguer une approximation d'une égalité</li></ul>` },
  ] },
{
  id: "zenon", an: -450, date: "vers 450 av. J.-C.", lieu: "Élée, Grande-Grèce", genre: "paradoxe", niveau: "Dès la Seconde, suites en Première",
  titre: "Zénon, Achille et la tortue", resume: "Une infinité d'étapes en un temps fini",
  accroche: "Achille court dix fois plus vite que la tortue. Zénon démontre qu'il ne la rattrapera jamais. Où est l'erreur ?",
  etapes: [
    { t: "pari", titre: "Une infinité de durées",
      q: "On additionne une infinité de durées, toutes strictement positives : une première, puis une deuxième, puis une troisième, sans jamais s'arrêter. Que vaut le total ?",
      choix: ["Il est forcément infini.", "Il peut être fini.", "Cela n'a aucun sens : on ne peut pas additionner une infinité de nombres."] },
    { t: "quiz", titre: "La course, étape par étape", widget: "zenon",
      intro: "Achille court à 10 m/s, la tortue avance à 1 m/s et part avec 100 m d'avance. À chaque étape de Zénon, Achille rejoint l'endroit où se trouvait la tortue. Pendant ce temps, elle a un peu avancé.",
      questions: [
        { q: "Combien de temps dure la première étape ?", nombre: 10, unite: "s", retours: {"1":"C'est la durée de la deuxième étape.","100":"100 est la distance, en mètres. Combien de temps faut-il pour la parcourir à 10 m/s ?"}, sinon: "Durée = distance ÷ vitesse. Achille doit parcourir 100 m.", expl: "Achille doit parcourir 100 m à 10 m/s : 10 secondes. Pendant ce temps, la tortue avance de 10 m." },
        { q: "Et la deuxième étape ?", nombre: 1, unite: "s", retours: {"10":"C'est la durée de la première étape. La tortue n'a plus que 10 m d'avance.","0.1":"C'est la durée de la troisième étape."}, sinon: "Pendant les 10 premières secondes, de combien la tortue a-t-elle avancé ? C'est la distance qu'Achille doit maintenant combler.", expl: "Il reste 10 m à combler : 1 seconde. Chaque étape dure dix fois moins que la précédente." },
        { q: "Quel temps s'est écoulé au bout de quatre étapes ?", nombre: 11.11, unite: "s", retours: {"11":"Ce sont seulement les deux premières étapes.","40":"Les étapes n'ont pas toutes la même durée : chacune est dix fois plus courte que la précédente.","11.1":"Il manque la quatrième étape.","11.111":"Tu as compté une cinquième étape."}, sinon: "Additionne quatre durées : 10 s, 1 s, et les deux suivantes, chacune dix fois plus courte.", expl: "10 + 1 + 0,1 + 0,01 = 11,11 secondes." },
        { q: "En continuant indéfiniment, le temps écoulé dépassera-t-il 12 secondes ?", choix: ["Oui, il suffit d'attendre assez d'étapes.", "Non, jamais.", "On ne peut pas le savoir."], bon: 1, retours: ["Regarde la colonne du temps écoulé : que devient-il après 11,11 ?",null,"Les totaux suivants se devinent : 11,11 puis 11,111 puis 11,1111… Peuvent-ils atteindre 12 ?"], expl: "11,1 puis 11,11 puis 11,111… : le total grandit toujours, mais reste sous 11,12. Une infinité d'étapes tient dans un temps fini, 100/9 de seconde. Passé cet instant, Achille est devant." },
      ] },
    { t: "lecon", titre: "Le philosophe qui niait le mouvement",
      texte: `<p><strong>Zénon</strong> naît vers 490 av. J.-C. à Élée, cité grecque du sud de l'Italie. Il est l'élève de Parménide, qui soutient une thèse radicale : le changement et le mouvement ne sont que des apparences. Pour défendre son maître, Zénon invente des raisonnements qui partent d'une évidence et aboutissent à une absurdité.</p>
<p>Celui d'Achille est le plus célèbre. Zénon a raison sur un point : il y a bien une infinité d'étapes. Son erreur est de croire qu'une infinité d'étapes demande un temps infini.</p>
<p>En notation d'aujourd'hui, les durées forment une suite géométrique : chacune vaut la précédente multipliée par <span class="m">q</span> = 1/10. Quand <span class="m">q</span> est compris entre 0 et 1, la somme de toutes les durées est finie :</p>
<p class="formule"><span class="m">a</span> + <span class="m">aq</span> + <span class="m">aq</span>² + <span class="m">aq</span>³ + … = <span class="frac"><span><span class="m">a</span></span><span>1 − <span class="m">q</span></span></span></p>
<p>Ici : 10 ÷ (1 − 0,1) = 100/9 ≈ 11,11 secondes.</p>
<aside class="contexte"><strong>Deux mille ans d'embarras.</strong> Aristote discute les arguments de Zénon sans parvenir à les réfuter complètement. En 1647, le jésuite Grégoire de Saint-Vincent calcule l'instant du dépassement à l'aide d'une somme infinie. La notion de limite, qui donne un sens rigoureux à ces sommes, est fixée par Augustin Cauchy en 1821.</aside>
<aside class="legende"><strong>Histoire ou légende ?</strong> Aucun texte de Zénon ne nous est parvenu. Nous connaissons ses paradoxes par Aristote, qui les résume un siècle plus tard, et pour les contredire. Aristote oppose Achille au « plus lent » des coureurs ; la tortue n'apparaît que chez des commentateurs plus tardifs.</aside>` },
    { t: "quiz", titre: "Un autre paradoxe : la moitié du chemin",
      intro: "Pour traverser une pièce, il faut d'abord en parcourir la moitié, puis la moitié de ce qui reste, puis encore la moitié du reste… On additionne donc 1/2 + 1/4 + 1/8 + 1/16 + …",
      questions: [
        { q: "Que vaut 1/2 + 1/4 + 1/8 ?", nombre: 0.875, retours: {"1":"Presque : il manque encore 1/8.","0.75":"C'est 1/2 + 1/4. Il reste à ajouter 1/8.","0.2142857143":"On n'additionne pas les numérateurs entre eux et les dénominateurs entre eux. Mets les trois fractions sur 8."}, sinon: "Mets les trois fractions au même dénominateur, 8. Tu peux écrire une fraction, comme 5/8.", expl: "4/8 + 2/8 + 1/8 = 7/8. Il manque 1/8, c'est-à-dire exactement le dernier terme ajouté." },
        { q: "Après avoir ajouté dix termes, que reste-t-il à parcourir ?", choix: ["1/10", "1/20", "1/1024", "Rien"], bon: 2, retours: ["La distance qui reste est divisée par 2 à chaque terme. Après deux termes, il reste 1/4, et non 1/2.","Diviser dix fois par 2, ce n'est pas diviser par 20.",null,"Il reste toujours quelque chose : exactement le dernier terme ajouté."], expl: "Il reste toujours le dernier terme ajouté : 1/2¹⁰ = 1/1024." },
        { q: "Vers quoi la somme se rapproche-t-elle quand on ajoute de plus en plus de termes ?", choix: ["Vers 1", "Vers 2", "Vers l'infini"], bon: 0, retours: [null,"Le total ne dépasse jamais la longueur de la pièce, qui vaut 1.","Une infinité de termes peut avoir une somme finie : c'est ce que montre la course d'Achille."], expl: "La distance qui reste est divisée par 2 à chaque étape : elle devient aussi petite qu'on veut. La somme vaut 1, la longueur de la pièce." },
      ] },
    { t: "code", titre: "Additionner sans fin, ou presque", d: 1,
      caches: ["somme_geometrique(0.5, 5)", "somme_geometrique(0.1, 4)", "somme_geometrique(3, 3)"],
      enonce: `<p>Écris la fonction <code>somme_geometrique(q, n)</code> qui renvoie la somme <span class="m">q</span> + <span class="m">q</span>² + <span class="m">q</span>³ + … + <span class="m">q</span><sup><span class="m">n</span></sup>.</p><p>Essaie ensuite <code>print(somme_geometrique(0.5, 50))</code>, puis remplace 0.5 par 2.</p>`,
      depart: `def somme_geometrique(q, n):
    total = 0
    # à compléter
    return total
`,
      solution: `def somme_geometrique(q, n):
    total = 0
    for k in range(1, n + 1):
        total = total + q ** k
    return total
`,
      tests: [{ appels: [["somme_geometrique(0.5, 3)", "0.875"], ["somme_geometrique(0.5, 10)", "0.9990234375"], ["somme_geometrique(0.1, 2)", "0.11000000000000001"], ["somme_geometrique(2, 4)", "30"]] }],
      indices: ["k doit prendre les valeurs 1, 2, …, n : attention aux deux bornes de range.", "Une puissance s'écrit avec **.", "La somme part de 0. Que lui ajoute-t-on au tour numéro k ?"] },
    { t: "qcm", titre: "Attention aux sommes infinies",
      q: "Les termes de la somme 1 + 1/2 + 1/3 + 1/4 + 1/5 + … deviennent aussi petits qu'on veut. Cette somme est-elle finie ?",
      choix: ["Oui : des termes qui tendent vers 0 donnent toujours une somme finie.", "Non : elle dépasse n'importe quel nombre, à condition d'ajouter assez de termes.", "Elle vaut exactement 2."], bon: 1,
      retours: ["C'est l'intuition naturelle, et elle est fausse. Les termes doivent diminuer assez vite.", null, "C'est la somme 1 + 1/2 + 1/4 + 1/8 + … qui vaut 2."],
      expl: "Vers 1350, Nicole Oresme regroupe les termes : 1/3 + 1/4 dépasse 1/2, 1/5 + 1/6 + 1/7 + 1/8 dépasse 1/2, et ainsi de suite. On ajoute donc une infinité de fois plus de 1/2. Zénon avait tort pour Achille, mais sa méfiance n'était pas absurde : certaines sommes infinies sont bel et bien infinies." },
    { t: "quiz", numero: 7, titre: "À toi : une autre course",
      intro: "Nouveau départ : Achille court à 8 m/s, la tortue, en grande forme, avance à 2 m/s. Elle a 60 m d'avance.",
      questions: [
        { q: "Combien de temps dure la première étape de Zénon ?", nombre: 7.5, unite: "s", retours: { "10": "C'est le temps total pour la rattraper. La première étape s'arrête là où la tortue se trouvait au départ.", "30": "C'est le temps que mettrait la tortue pour faire 60 m." }, sinon: "Achille doit parcourir 60 m à 8 m/s.", expl: "60 ÷ 8 = 7,5 s. Pendant ce temps, la tortue avance de 15 m." },
        { q: "En combien de temps Achille rattrape-t-il la tortue ?", nombre: 10, unite: "s", retours: { "7.5": "Pendant ces 7,5 s, la tortue a avancé.", "6": "C'est la vitesse à laquelle l'écart se réduit, en mètres par seconde.", "30": "L'écart se réduit de 6 m chaque seconde, pas de 2." }, sinon: "Chaque seconde, Achille reprend 8 − 2 = 6 m sur la tortue.", expl: "60 ÷ 6 = 10 s. Avec les étapes de Zénon : 7,5 + 7,5/4 + 7,5/16 + … = 7,5 ÷ (1 − 1/4) = 10." },
        { q: "Que vaut la somme infinie 1 + 1/3 + 1/9 + 1/27 + … ?", nombre: 1.5, retours: { "1.3333333333": "C'est seulement 1 + 1/3.", "3": "Le quotient est 1 ÷ (1 − 1/3). Que vaut 1 − 1/3 ?", "2": "2 est la somme 1 + 1/2 + 1/4 + …" }, sinon: "Utilise la formule a ÷ (1 − q), avec a = 1 et q = 1/3.", expl: "1 ÷ (1 − 1/3) = 1 ÷ (2/3) = 1,5." },
        { q: "Une balle tombe de 1 m et rebondit chaque fois à la moitié de la hauteur précédente. Quelle distance totale parcourt-elle, montées et descentes comprises ?", nombre: 3, unite: "m", retours: { "2": "Chaque rebond compte deux fois : la balle monte, puis redescend.", "4": "La première chute ne compte qu'une fois : rien ne l'a précédée." }, sinon: "Une chute de 1 m, puis des allers-retours de 2 × 1/2, 2 × 1/4, 2 × 1/8…", expl: "1 + 2 × (1/2 + 1/4 + 1/8 + …) = 1 + 2 × 1 = 3 m. Une infinité de rebonds, une distance finie." }] },
    { t: "lecon", synthese: true, titre: "Fiche de l'escale",
      texte: `<p><strong>Le paradoxe.</strong> Achille doit franchir une infinité d'étapes pour rattraper la tortue, donc il ne la rattrape jamais.</p>
<p><strong>L'erreur.</strong> Une infinité de durées peut avoir une somme finie. Ici : 10 + 1 + 0,1 + … = 100/9 secondes.</p>
<p><strong>L'outil.</strong> Somme d'une suite géométrique de raison <span class="m">q</span> entre 0 et 1 : <span class="m">a</span> ÷ (1 − <span class="m">q</span>).</p>
<p><strong>La prudence.</strong> Toutes les sommes infinies ne sont pas finies : 1 + 1/2 + 1/3 + … dépasse tout nombre.</p>
<p><strong>Le contexte.</strong> Zénon d'Élée, vers 450 av. J.-C., connu par Aristote. Notion de limite : Cauchy, 1821.</p>
<p><strong>Je sais…</strong></p><ul class="je-sais"><li>expliquer où le raisonnement de Zénon se trompe</li><li>calculer l'instant où Achille rattrape la tortue</li><li>additionner les premiers termes d'une suite géométrique</li><li>donner un exemple de somme infinie qui n'est pas finie</li></ul>` },
  ] },
{
  id: "euclide", an: -300, date: "vers 300 av. J.-C.", lieu: "Alexandrie, Égypte", genre: "methode", niveau: "Dès la Seconde",
  titre: "L'algorithme d'Euclide", resume: "Le plus vieil algorithme encore en service",
  accroche: "Il a vingt-trois siècles et il sert encore à fabriquer des clés qui protègent les échanges sur Internet. On peut le comprendre avec un rectangle et des carrés.",
  etapes: [
    { t: "lecon", titre: "Le carreleur d'Alexandrie",
      texte: `<p>Tu dois carreler une pièce rectangulaire de 48 sur 18 avec des carreaux carrés, tous identiques, sans en couper un seul. Tu veux les carreaux <strong>les plus grands possible</strong>. Quel côté choisir ?</p>
<p>Le côté du carreau doit tomber juste dans 48 et dans 18 : c'est un diviseur commun aux deux nombres. Le plus grand s'appelle le <strong>PGCD</strong>, plus grand commun diviseur.</p>
<p>On pourrait écrire tous les diviseurs de 48 et tous ceux de 18, puis comparer. Avec de grands nombres, ce serait interminable. Vers 300 av. J.-C., <strong>Euclide</strong> décrit un procédé qui n'a besoin d'aucune liste : retirer du rectangle le plus grand carré possible, et recommencer avec ce qui reste.</p>` },
    { t: "quiz", titre: "Découper en carrés", widget: "euclide",
      intro: "Retire chaque fois le plus grand carré qui tient dans le rectangle restant. Commence par le rectangle 48 × 18, puis essaie les autres.",
      questions: [
        { q: "Rectangle 48 × 18 : combien de carrés de côté 18 peut-on retirer d'abord ?", nombre: 2, retours: {"1":"Après un premier carré, il reste 48 − 18 = 30 : un autre carré de côté 18 tient encore.","3":"3 × 18 = 54 : cela dépasse 48.","12":"12 est ce qui reste, une fois les carrés retirés."}, sinon: "Combien de fois 18 tient-il dans 48 ?", expl: "48 = 2 × 18 + 12 : deux carrés de côté 18, et il reste un rectangle de 18 sur 12." },
        { q: "Quel est le côté du dernier carré, celui qui termine le découpage ?", nombre: 6, retours: {"2":"C'est le nombre de carrés à la dernière étape, pas leur côté.","3":"3 divise bien 48 et 18, mais un carré plus grand convient aussi.","12":"Un carré de côté 12 laisse encore un reste : continue le découpage.","18":"Ce sont les premiers carrés retirés."}, sinon: "Continue à retirer des carrés jusqu'à ce qu'il ne reste rien, puis lis le côté du dernier.", expl: "18 = 1 × 12 + 6, puis 12 = 2 × 6 + 0. Le dernier carré a pour côté 6." },
        { q: "Pourquoi ce dernier carré pave-t-il tout le rectangle de départ ?", choix: ["Parce qu'il est le plus petit.", "Parce que son côté tombe juste dans tous les carrés précédents.", "C'est un hasard propre à cet exemple."], bon: 1, retours: ["Être petit ne suffit pas : un carré de côté 5 est petit, et il ne pave pas ce rectangle.",null,"Essaie les autres rectangles : cela marche à chaque fois."], expl: "6 tombe juste dans 12, donc dans 18 = 12 + 6, donc dans 48 = 2 × 18 + 12. Et aucun carré plus grand ne convient. Le PGCD de 48 et 18 est 6." },
        { q: "Essaie le rectangle 34 × 21. Que vaut le PGCD ?", nombre: 1, retours: {"0":"Le PGCD de deux entiers non nuls vaut au moins 1.","3":"3 divise 21, mais pas 34.","7":"7 divise 21, mais pas 34.","13":"13 est le premier reste. Continue le découpage."}, sinon: "Choisis le rectangle 34 × 21 et découpe jusqu'au bout : quel est le côté du dernier carré ?", expl: "On descend jusqu'au carré de côté 1 : 34 et 21 n'ont aucun diviseur commun à part 1. On dit qu'ils sont premiers entre eux. Ici, on ne retire qu'un carré à chaque fois, sauf à la fin : c'est le cas le plus lent." },
      ] },
    { t: "lecon", titre: "Les Éléments",
      texte: `<p>Retirer deux carrés de côté 18 dans une longueur de 48 et constater qu'il reste 12, c'est faire une division : 48 = 2 × 18 + 12. L'algorithme d'Euclide s'écrit donc comme une suite de divisions, où l'on remplace chaque fois le grand nombre par le petit, et le petit par le reste. Le PGCD est le dernier reste non nul.</p>
<p>Ce procédé ouvre le livre VII des <em>Éléments</em>, treize livres où Euclide rassemble et ordonne les mathématiques grecques. Tout y est démontré à partir de quelques définitions et de quelques principes admis au départ. Pendant plus de deux mille ans, c'est le manuel de référence, et l'ouvrage scientifique le plus recopié puis le plus imprimé.</p>
<aside class="contexte"><strong>Alexandrie.</strong> Fondée par Alexandre le Grand en 331 av. J.-C., la ville devient sous les Ptolémées la capitale savante de la Méditerranée. Le Musée accueille des savants payés pour chercher, et la Bibliothèque veut réunir tous les livres du monde. Euclide, Ératosthène et plus tard Héron y travaillent ; Archimède correspond avec eux.</aside>
<aside class="legende"><strong>Histoire ou légende ?</strong> D'Euclide lui-même, on ne sait presque rien, pas même ses dates. Au roi Ptolémée qui demandait un chemin plus court que les <em>Éléments</em>, il aurait répondu qu'il n'existe pas de voie royale en géométrie. L'anecdote est rapportée par Proclus, sept siècles plus tard.</aside>` },
    { t: "ordre", texte: true, titre: "Dérouler l'algorithme",
      q: "On cherche le PGCD de 1 071 et 462. Remets les lignes du calcul dans l'ordre.",
      lignes: ["1 071 = 2 × 462 + 147", "462 = 3 × 147 + 21", "147 = 7 × 21 + 0", "Le PGCD est 21, le dernier reste non nul."],
      expl: "À chaque ligne, le diviseur devient le nombre à diviser, et le reste devient le diviseur. Trois divisions suffisent, alors que 1 071 a douze diviseurs et 462 en a seize." },
    { t: "code", titre: "Vingt-trois siècles plus tard", d: 2,
      caches: ["pgcd(21, 15)", "pgcd(34, 21)", "pgcd(1000, 360)"],
      enonce: `<p>Écris la fonction <code>pgcd(a, b)</code> avec l'algorithme d'Euclide : tant que <code>b</code> n'est pas nul, on remplace <code>a</code> par <code>b</code>, et <code>b</code> par le reste de la division de <code>a</code> par <code>b</code>.</p><p>En Python, le reste de la division de <code>a</code> par <code>b</code> s'écrit <code>a % b</code>.</p>`,
      depart: `def pgcd(a, b):
    # à compléter
    return a
`,
      solution: `def pgcd(a, b):
    while b != 0:
        a, b = b, a % b
    return a
`,
      tests: [{ appels: [["pgcd(48, 18)", "6"], ["pgcd(1071, 462)", "21"], ["pgcd(17, 5)", "1"], ["pgcd(100, 75)", "25"]] }],
      requis: ["while"], interdit: ["gcd"],
      indices: ["On ne connaît pas d'avance le nombre de divisions : quelle boucle choisir, et avec quelle condition ?", "Les deux remplacements doivent se faire en même temps, comme dans un échange : x, y = y, x échange x et y.", "Quand b vaut 0, le PGCD est dans a."] },
    { t: "qcm", titre: "Encore en service",
      q: "Pourquoi l'algorithme d'Euclide est-il toujours utilisé, notamment pour sécuriser les échanges sur Internet ?",
      choix: ["Parce qu'il reste très rapide même sur des nombres de plusieurs centaines de chiffres.", "Parce qu'aucun autre moyen de calculer un PGCD n'est connu.", "Par tradition."], bon: 0,
      retours: [null, "On peut aussi décomposer les deux nombres en facteurs premiers. Le problème est ailleurs.", "Les ingénieurs ne gardent pas un algorithme par nostalgie."],
      expl: "Décomposer un nombre de 300 chiffres en facteurs premiers est hors de portée des ordinateurs actuels, et c'est même ce qui protège le chiffrement RSA. L'algorithme d'Euclide, lui, traite de tels nombres en une fraction de seconde. Il sert à fabriquer les clés." },
    { t: "quiz", numero: 7, titre: "À toi : bouquets et fractions",
      intro: "Un fleuriste a 252 roses et 198 tulipes. Il veut faire le plus grand nombre possible de bouquets tous identiques, sans qu'il reste une fleur.",
      questions: [
        { q: "Combien de bouquets peut-il faire ?", nombre: 18, retours: { "9": "9 divise bien les deux nombres, mais on peut faire mieux.", "54": "54 est le reste de la première division. Continue.", "36": "36 est le deuxième reste. Continue.", "6": "6 divise les deux nombres, mais on peut faire mieux.", "2": "2 divise les deux nombres, mais on peut faire mieux." }, sinon: "Cherche le PGCD de 252 et 198 par divisions successives : 252 = 1 × 198 + 54.", expl: "252 = 1 × 198 + 54 ; 198 = 3 × 54 + 36 ; 54 = 1 × 36 + 18 ; 36 = 2 × 18 + 0. Le PGCD est 18." },
        { q: "Combien de roses dans chaque bouquet ?", nombre: 14, retours: { "11": "C'est le nombre de tulipes.", "25": "C'est le nombre total de fleurs d'un bouquet." }, sinon: "Partage les 252 roses entre 18 bouquets.", expl: "252 ÷ 18 = 14 roses et 198 ÷ 18 = 11 tulipes." },
        { q: "Combien de divisions l'algorithme demande-t-il pour 252 et 198, jusqu'au reste nul compris ?", nombre: 4, retours: { "3": "Il faut une dernière division pour constater que le reste est nul." }, sinon: "Écris les divisions l'une sous l'autre et compte les lignes.", expl: "Quatre lignes. On aurait dû essayer bien plus de diviseurs sans cette méthode." },
        { q: "La fraction 198/252 se simplifie au maximum. Quel est alors son dénominateur ?", nombre: 14, retours: { "11": "C'est le numérateur.", "126": "Tu as simplifié par 2. On peut continuer.", "28": "Tu as simplifié par 9. On peut continuer." }, sinon: "Divise le numérateur et le dénominateur par leur PGCD.", expl: "198/252 = 11/14. Diviser par le PGCD donne la fraction irréductible du premier coup." }] },
    { t: "lecon", synthese: true, titre: "Fiche de l'escale",
      texte: `<p><strong>Le problème.</strong> Trouver le plus grand diviseur commun à deux entiers, sans dresser la liste de leurs diviseurs.</p>
<p><strong>La méthode.</strong> Diviser le grand par le petit, puis le petit par le reste, et ainsi de suite. Le PGCD est le dernier reste non nul.</p>
<p><strong>L'image.</strong> Retirer d'un rectangle le plus grand carré possible, jusqu'à ce qu'il ne reste rien.</p>
<p><strong>Le contexte.</strong> Euclide, <em>Éléments</em>, livre VII, Alexandrie, vers 300 av. J.-C.</p>
<p><strong>Je sais…</strong></p><ul class="je-sais"><li>calculer un PGCD par divisions successives</li><li>reconnaître deux nombres premiers entre eux</li><li>programmer l'algorithme avec une boucle while</li><li>expliquer pourquoi le dernier carré pave tout le rectangle</li></ul>` },
  ] },
{
  id: "eratosthene", an: -240, date: "vers 240 av. J.-C.", lieu: "Alexandrie, Égypte", genre: "methode", niveau: "Dès la Seconde",
  titre: "Le crible d'Ératosthène", resume: "Tamiser les nombres pour garder les premiers",
  accroche: "Le bibliothécaire d'Alexandrie a mesuré la Terre avec un bâton et une ombre. Il a aussi inventé un tamis à nombres premiers.",
  etapes: [
    { t: "manip", titre: "Passe les nombres au tamis", widget: "crible",
      intro: `<p>Un nombre premier est un entier qui a exactement deux diviseurs : 1 et lui-même. Comment trouver tous ceux qui sont inférieurs à 100 sans tester chaque nombre un par un ?</p><p>Ératosthène propose un tamis. On prend le plus petit nombre encore libre : il est premier. On barre tous ses multiples. Et on recommence.</p>`,
      expl: "Quatre passages ont suffi : 2, 3, 5 et 7. Tout nombre non premier inférieur à 100 a un diviseur premier inférieur à 10, donc il a été barré. Les 25 nombres restants sont premiers." },
    { t: "quiz", titre: "Pourquoi le tamis s'arrête si tôt",
      questions: [
        { q: "Quand on passe au nombre 7, quel est le premier de ses multiples qui n'est pas encore barré ?", nombre: 49, retours: {"7":"7 n'est pas barré : c'est lui qui sert de tamis. On cherche un autre de ses multiples.","14":"14 est pair : il a été barré au premier passage.","21":"21 est un multiple de 3, déjà barré.","28":"28 est pair, déjà barré.","35":"35 est un multiple de 5, déjà barré.","42":"42 est pair, déjà barré."}, sinon: "Passe en revue 14, 21, 28… Lesquels sont déjà barrés comme multiples de 2, de 3 ou de 5 ?", expl: "14 a été barré comme multiple de 2, 21 comme multiple de 3, 35 comme multiple de 5. Le premier multiple de 7 encore libre est 7 × 7 = 49." },
        { q: "Pourquoi est-il inutile de barrer les multiples de 11 quand on s'arrête à 100 ?", choix: ["Parce que 11 n'est pas premier.", "Parce que 11 × 11 dépasse 100 : ses multiples plus petits sont déjà barrés.", "Parce que 11 n'a pas de multiple inférieur à 100."], bon: 1, retours: ["11 n'a que deux diviseurs, 1 et 11 : il est premier.",null,"22, 33, 44… sont des multiples de 11 inférieurs à 100. Mais sont-ils encore libres ?"], expl: "22, 33, 44… sont des multiples de 2, 3, 2… déjà barrés. Le premier multiple de 11 qui ne serait pas barré est 11 × 11 = 121, trop grand." },
        { q: "91 est-il premier ?", choix: ["Oui", "Non"], bon: 1, retours: ["Essaie de le diviser par 7.",null], expl: "91 = 7 × 13. C'est l'un des pièges classiques : il n'est divisible ni par 2, ni par 3, ni par 5, et il « a l'air » premier." },
        { q: "Pour trouver tous les nombres premiers jusqu'à 400, jusqu'à quel nombre premier faut-il aller dans le tamis ?", nombre: 19, retours: {"7":"7 suffit jusqu'à 100, car 11 × 11 dépasse 100. Ici, la limite est 400.","17":"19 × 19 = 361 est inférieur à 400 : 361 ne serait pas barré.","20":"20 est bien la racine carrée de 400, mais il n'est pas premier.","23":"23 × 23 = 529 dépasse 400 : inutile d'aller jusque-là."}, sinon: "Cherche le plus grand nombre premier dont le carré ne dépasse pas 400.", expl: "Il faut barrer les multiples des nombres premiers jusqu'à √400 = 20 : le dernier est 19." },
      ] },
    { t: "lecon", titre: "Le bibliothécaire qui mesura la Terre",
      texte: `<p><strong>Ératosthène</strong> naît vers 276 av. J.-C. à Cyrène, dans l'actuelle Libye. Vers 245 av. J.-C., le roi Ptolémée III l'appelle à Alexandrie pour diriger la Bibliothèque. Il s'occupe de géographie, d'astronomie, de chronologie, de poésie et de mathématiques.</p>
<p>Son exploit le plus célèbre n'est pas le crible. À Syène, dans le sud de l'Égypte, le Soleil éclaire le fond des puits à midi, le jour du solstice d'été : il est à la verticale. Au même moment, à Alexandrie, un bâton planté droit fait une ombre : les rayons y sont inclinés d'un cinquantième de tour. Si les rayons du Soleil sont parallèles, cela signifie que la distance entre les deux villes est le cinquantième du tour de la Terre.</p>
<p>La distance est estimée à 5 000 stades. Le tour de la Terre ferait donc 250 000 stades, soit, selon la longueur que l'on donne au stade, entre 39 000 et 46 000 kilomètres. La vraie valeur est d'environ 40 000 kilomètres.</p>
<aside class="legende"><strong>Histoire ou légende ?</strong> Les livres d'Ératosthène sont perdus. Sa mesure de la Terre est racontée par Cléomède, plusieurs siècles plus tard, et le crible est décrit par Nicomaque de Gérase vers l'an 100. Ses collègues le surnommaient « Bêta », la deuxième lettre de l'alphabet : bon partout, premier nulle part, disaient-ils. La postérité a été plus généreuse.</aside>` },
    { t: "qcm", titre: "Refaire le calcul",
      q: "L'angle mesuré à Alexandrie est de 7,2 degrés. On estime la distance entre Syène et Alexandrie à 800 km. Quelle circonférence obtient-on pour la Terre ?",
      choix: ["5 760 km", "28 800 km", "40 000 km", "57 600 km"], bon: 2,
      retours: ["Tu as multiplié 800 par 7,2. Il faut chercher combien de fois 7,2° tient dans un tour.", "Vérifie combien de fois 7,2° tient dans 360°.", null, "Vérifie combien de fois 7,2° tient dans 360°."],
      expl: "360 ÷ 7,2 = 50 : l'arc entre les deux villes est le cinquantième du tour. 50 × 800 = 40 000 km." },
    { t: "code", titre: "Le tamis en Python", d: 3,
      caches: ["crible(2)", "crible(50)", "len(crible(1000))"],
      enonce: `<p>Écris la fonction <code>crible(n)</code> qui renvoie la liste des nombres premiers inférieurs ou égaux à <code>n</code>, dans l'ordre croissant.</p><p>Le code de départ crée une liste <code>libre</code> : <code>libre[k]</code> vaut <code>True</code> tant que <code>k</code> n'a pas été barré.</p>`,
      depart: `def crible(n):
    libre = [True] * (n + 1)
    premiers = []
    for p in range(2, n + 1):
        if libre[p]:
            premiers.append(p)
            # à compléter : barrer les multiples de p
    return premiers
`,
      solution: `def crible(n):
    libre = [True] * (n + 1)
    premiers = []
    for p in range(2, n + 1):
        if libre[p]:
            premiers.append(p)
            for m in range(2 * p, n + 1, p):
                libre[m] = False
    return premiers
`,
      tests: [{ appels: [["crible(10)", "[2, 3, 5, 7]"], ["crible(30)", "[2, 3, 5, 7, 11, 13, 17, 19, 23, 29]"], ["len(crible(100))", "25"], ["crible(1)", "[]"]] }],
      indices: ["Les multiples de p sont 2p, 3p, 4p… jusqu'à n.", "range accepte un troisième nombre, le pas : range(10, 31, 5) donne 10, 15, 20, 25, 30.", "Barrer un nombre, c'est changer sa case dans la liste libre."] },
    { t: "quiz", numero: 6, titre: "À toi : tamiser et mesurer",
      questions: [
        { q: "On veut tous les nombres premiers jusqu'à 200. Quel est le dernier nombre premier dont il faut barrer les multiples ?", nombre: 13, retours: { "14": "14 est proche de √200, mais il n'est pas premier.", "17": "17 × 17 = 289 dépasse 200.", "11": "13 × 13 = 169 est inférieur à 200 : 169 ne serait pas barré.", "199": "Inutile d'aller si loin : pense à la racine carrée de 200." }, sinon: "Cherche le plus grand nombre premier dont le carré ne dépasse pas 200.", expl: "13² = 169 ≤ 200 et 17² = 289 > 200 : on s'arrête à 13." },
        { q: "143 n'est pas premier. Quel est son plus petit diviseur, à part 1 ?", nombre: 11, retours: { "13": "13 divise 143, mais il y a un diviseur plus petit.", "143": "Il y en a un plus petit, puisque 143 n'est pas premier.", "7": "7 × 20 = 140 : il reste 3." }, sinon: "Essaie les nombres premiers l'un après l'autre : 2, 3, 5, 7…", expl: "143 = 11 × 13. Le premier nombre premier qui tombe juste est 11." },
        { q: "Combien y a-t-il de nombres premiers entre 100 et 120 ?", nombre: 5, retours: { "6": "Vérifie 111 = 3 × 37, 117 = 9 × 13 et 119 = 7 × 17.", "7": "Vérifie 111 = 3 × 37, 117 = 9 × 13 et 119 = 7 × 17.", "4": "Il en manque un. As-tu gardé 101, 103, 107, 109 et 113 ?" }, sinon: "Barre les multiples de 2, 3, 5 et 7 entre 100 et 120.", expl: "101, 103, 107, 109 et 113. Le piège est 119 = 7 × 17." },
        { q: "Sur une autre planète, deux villes sont à 600 km l'une de l'autre, sur un même méridien. Quand le Soleil est à la verticale de l'une, un bâton planté dans l'autre donne un angle de 10°. Quel est le tour de la planète ?", nombre: 21600, unite: "km", retours: { "6000": "Tu as multiplié par 10. Combien de fois 10° tient-il dans un tour complet ?", "216000": "360 ÷ 10 = 36, et non 360." }, sinon: "Combien de fois 10° tient-il dans 360° ?", expl: "360 ÷ 10 = 36, et 36 × 600 = 21 600 km. C'est à peu près la taille de Mars." }] },
    { t: "lecon", synthese: true, titre: "Fiche de l'escale",
      texte: `<p><strong>Le problème.</strong> Dresser la liste des nombres premiers jusqu'à un entier donné.</p>
<p><strong>La méthode.</strong> Prendre le plus petit nombre non barré : il est premier. Barrer ses multiples. Recommencer. On s'arrête dès que le carré du nombre dépasse la limite.</p>
<p><strong>Le résultat.</strong> 25 nombres premiers jusqu'à 100, obtenus avec les seuls multiples de 2, 3, 5 et 7.</p>
<p><strong>Le contexte.</strong> Ératosthène de Cyrène, directeur de la Bibliothèque d'Alexandrie, vers 240 av. J.-C. Il estime aussi le tour de la Terre.</p>
<p><strong>Je sais…</strong></p><ul class="je-sais"><li>appliquer le crible à la main</li><li>expliquer pourquoi on s'arrête à la racine carrée de la limite</li><li>dire si un nombre inférieur à 100 est premier</li><li>refaire le calcul du tour de la Terre</li></ul>` },
  ] },
];

const ESCALES_MOY = [
{
  id: "brahmagupta", an: 628, date: "628", lieu: "Bhinmal, Inde", genre: "figure", niveau: "Dès la Seconde",
  titre: "Brahmagupta et le zéro", resume: "Faire de « rien » un nombre",
  accroche: "Écrire qu'il n'y a rien : l'idée paraît évidente. Il a fallu des siècles pour l'avoir, et un astronome indien pour oser calculer avec.",
  etapes: [
    { t: "lecon", titre: "La colonne vide",
      texte: `<p>Pour écrire deux cent quatre, tu traces trois signes : 2, 0, 4. Le 2 vaut deux centaines parce qu'il est en troisième position. C'est la <strong>numération de position</strong> : la valeur d'un chiffre dépend de sa place.</p>
<p>Ce système a un point faible. Dans deux cent quatre, il n'y a pas de dizaines. Si l'on n'écrit rien à cet endroit, on obtient « 2 4 », que rien ne distingue de vingt-quatre.</p>
<p>Il faut donc un signe pour dire « ici, rien ». Et une fois ce signe inventé, une question plus audacieuse se pose : est-ce seulement une marque de place vide, ou un nombre comme les autres, que l'on peut additionner et multiplier ?</p>` },
    { t: "quiz", titre: "Écrire le vide", widget: "position",
      intro: "Le tableau a trois colonnes : centaines, dizaines, unités. Ajoute ou retire des jetons et compare les deux écritures.",
      questions: [
        { q: "Le tableau montre 2 centaines, aucune dizaine et 4 unités. Sans signe pour la colonne vide, qu'écrit-on ?", choix: ["2 4", "2 0 4", "24 0"], bon: 0, retours: [null,"Il y a ici un signe pour la colonne vide. On demande l'écriture sans ce signe.","Les jetons ne changent pas de colonne : on écrit ce que l'on voit, colonne après colonne."], expl: "On n'écrit que les colonnes occupées : 2, puis 4." },
        { q: "Cette écriture « 2 4 » peut aussi correspondre à d'autres tableaux. Lesquels ?", choix: ["Seulement 2 dizaines et 4 unités.", "2 dizaines et 4 unités, ou 2 centaines et 4 dizaines.", "Aucun autre."], bon: 1, retours: ["Il y a d'autres possibilités : déplace les jetons, en laissant vide une autre colonne.",null,"Essaie avec 24, puis avec 240 : que donne l'écriture sans signe ?"], expl: "24, 204 et 240 s'écrivent tous « 2 4 ». Les scribes de Babylone ont vécu avec cette ambiguïté pendant plus de mille ans : le contexte devait suffire." },
        { q: "Que fait le signe « 0 » dans 204 ?", choix: ["Il ajoute une quantité.", "Il occupe la place des dizaines pour que le 2 reste à la place des centaines.", "Il sert de décoration."], bon: 1, retours: ["204 vaut deux centaines et quatre unités : le zéro n'ajoute rien.",null,"Enlève-le : 204 devient 24. Son rôle n'est donc pas décoratif."], expl: "Le zéro tient la place. Les Babyloniens tardifs, les Mayas et les Indiens ont chacun inventé un tel signe. Les Indiens sont allés plus loin." },
      ] },
    { t: "lecon", titre: "Fortunes, dettes et néant",
      texte: `<p>En 628, à Bhinmal, dans le nord-ouest de l'Inde, l'astronome <strong>Brahmagupta</strong> achève à trente ans un grand traité en vers. Dans un chapitre de calcul, il fait ce que personne n'avait fait avant lui : il donne des règles pour calculer avec le zéro, qu'il appelle <em>śūnya</em>, « le vide ».</p>
<p>Il traite du même coup les nombres négatifs, qu'il appelle des dettes, par opposition aux fortunes. Une dette moins zéro est une dette. Zéro moins une dette est une fortune. Le produit de deux dettes est une fortune. Le produit de zéro par n'importe quoi est zéro.</p>
<p>Le zéro cesse d'être une marque de place vide : c'est un nombre, avec lequel on calcule.</p>
<aside class="contexte"><strong>Un long voyage.</strong> Les chiffres indiens et le zéro gagnent Bagdad au VIII<sup>e</sup> siècle, où al-Khwarizmi leur consacre un livre. Le mot <em>śūnya</em> est traduit en arabe par <em>ṣifr</em>. En passant au latin puis à l'italien, <em>ṣifr</em> donne à la fois « zéro » et « chiffre ».</aside>
<aside class="legende"><strong>Histoire ou légende ?</strong> « Les Indiens ont inventé le zéro » : la phrase mélange deux choses. Un signe pour la place vide existait à Babylone vers 300 av. J.-C. et, indépendamment, chez les Mayas. Ce qui vient d'Inde, c'est le zéro traité comme un nombre. La date des plus anciens zéros écrits en Inde fait encore débat entre spécialistes ; le texte de Brahmagupta, lui, est daté sans ambiguïté.</aside>` },
    { t: "tri", titre: "Brahmagupta avait-il raison ?",
      q: "Voici des règles tirées de son traité. Sont-elles encore justes aujourd'hui ?",
      categories: ["Toujours juste", "Faux aujourd'hui"],
      items: [
        { txt: "Une dette moins zéro est une dette.", cat: 0, expl: "Par exemple : (−5) − 0 = −5." },
        { txt: "Zéro moins une dette est une fortune.", cat: 0, expl: "0 − (−5) = 5." },
        { txt: "Le produit de deux dettes est une fortune.", cat: 0, expl: "(−3) × (−4) = 12 : c'est la règle des signes." },
        { txt: "Zéro divisé par zéro est zéro.", cat: 1, expl: "C'est l'erreur de Brahmagupta. Aujourd'hui, 0 ÷ 0 n'est pas défini : n'importe quel nombre multiplié par 0 donne 0, donc aucun quotient ne s'impose." },
        { txt: "Le produit de zéro par une dette ou une fortune est zéro.", cat: 0, expl: "0 × a = 0 pour tout nombre a." },
        { txt: "Le carré d'une dette est une fortune.", cat: 0, expl: "(−3)² = 9. Un carré n'est jamais négatif." },
      ] },
    { t: "qcm", titre: "Diviser par zéro",
      q: "Pour un nombre divisé par zéro, Brahmagupta se contente de dire qu'on obtient « une fraction qui a zéro pour dénominateur ». Cinq siècles plus tard, Bhaskara affirme que le résultat est infini. Qu'en dit-on aujourd'hui ?",
      choix: ["Le résultat est 0.", "Le résultat est infini.", "La division par zéro n'est pas définie."], bon: 2,
      retours: ["Si 6 ÷ 0 valait 0, on aurait 0 × 0 = 6.", "L'infini n'est pas un nombre avec lequel on calcule comme avec les autres. Et faudrait-il choisir +∞ ou −∞ ?", null],
      expl: "Diviser 6 par 0, ce serait trouver un nombre qui, multiplié par 0, donne 6. Il n'y en a pas. Les fondateurs ont hésité, et leur hésitation montre que la question était loin d'être simple." },
    { t: "quiz", numero: 6, titre: "À toi : dettes et colonnes vides",
      questions: [
        { q: "Une dette de 7, moins une dette de 12. Écris le résultat avec son signe.", nombre: 5, retours: { "-19": "Retirer une dette, c'est s'enrichir : on n'additionne pas les deux dettes.", "-5": "Compare : (−7) − (−12) = −7 + 12.", "19": "Attention aux signes : (−7) − (−12)." }, sinon: "Écris l'opération : (−7) − (−12).", expl: "(−7) − (−12) = −7 + 12 = 5. Si l'on t'enlève une dette de 12 alors que tu dois 7, il te reste une fortune de 5." },
        { q: "Combien vaut (−3) × (−4) × (−5) ?", nombre: -60, retours: { "60": "Compte les facteurs négatifs : il y en a trois.", "-12": "On multiplie, on n'additionne pas." }, sinon: "Multiplie d'abord les deux premiers, puis le résultat par −5.", expl: "Le produit des deux premières dettes est une fortune, 12. Multipliée par une dette, elle devient une dette : −60." },
        { q: "Le tableau a maintenant quatre colonnes, des milliers aux unités. Sans signe pour le vide, combien de nombres différents s'écrivent « 3 5 » ?", nombre: 6, retours: { "3": "C'est vrai avec trois colonnes. Ici, il y en a quatre.", "12": "Le 3 est toujours à gauche du 5 : on ne peut pas les échanger.", "4": "Compte toutes les façons de choisir deux colonnes parmi quatre." }, sinon: "Choisis les deux colonnes occupées. Le 3 va dans celle de gauche, le 5 dans celle de droite.", expl: "35, 305, 350, 3 005, 3 050 et 3 500 : six nombres pour une seule écriture. Le zéro lève l'ambiguïté." }] },
    { t: "lecon", synthese: true, titre: "Fiche de l'escale",
      texte: `<p><strong>Le problème.</strong> Dans une numération de position, comment noter une colonne vide ? Et peut-on calculer avec ce « rien » ?</p>
<p><strong>L'idée.</strong> Faire du zéro un nombre à part entière, avec ses règles : <span class="m">a</span> + 0 = <span class="m">a</span>, <span class="m">a</span> × 0 = 0.</p>
<p><strong>Dans le même texte.</strong> Les nombres négatifs (« dettes ») et la règle des signes.</p>
<p><strong>La limite.</strong> Brahmagupta pose 0 ÷ 0 = 0. La division par zéro n'est pas définie.</p>
<p><strong>Le contexte.</strong> Brahmagupta, Bhinmal, 628. Transmission par Bagdad, puis par l'Italie.</p>
<p><strong>Je sais…</strong></p><ul class="je-sais"><li>expliquer à quoi sert le zéro dans l'écriture d'un nombre</li><li>distinguer le zéro marque de place et le zéro nombre</li><li>appliquer la règle des signes</li><li>expliquer pourquoi on ne divise pas par zéro</li></ul>` },
  ] },
{
  id: "alkhwarizmi", an: 820, date: "vers 820", lieu: "Bagdad", genre: "methode", niveau: "Dès la Seconde, forme canonique en Première",
  titre: "Al-Khwarizmi complète le carré", resume: "Résoudre une équation avec des ciseaux et de la colle",
  accroche: "Son livre a donné le mot « algèbre », son nom a donné le mot « algorithme ». Sa méthode tient dans un dessin.",
  etapes: [
    { t: "lecon", titre: "Un carré et dix racines",
      texte: `<p>Vers 820, à Bagdad, le savant <strong>al-Khwarizmi</strong> pose ce problème :</p>
<p><em>Un carré et dix de ses racines font trente-neuf. Quel est ce carré ?</em></p>
<p>Il n'écrit ni <span class="m">x</span>, ni signe égal, ni signe plus : ces notations n'existent pas encore. Tout est rédigé en phrases. Dans notre écriture, il s'agit de résoudre :</p>
<p class="formule"><span class="m">x</span>² + 10<span class="m">x</span> = 39</p>
<p>Tu peux chercher à tâtons. Al-Khwarizmi veut mieux : une méthode qui marche à tous les coups, et une preuve que la méthode est juste. Sa preuve est une figure.</p>` },
    { t: "quiz", titre: "Compléter le carré", widget: "carre",
      intro: "Avance étape par étape et observe la figure. Essaie ensuite les autres équations.",
      questions: [
        { q: "Pour x² + 10x = 39, quelle est l'aire du petit carré qui manque dans le coin ?", nombre: 25, retours: {"5":"5 est le côté du petit carré. On demande son aire.","10":"Le coin est un carré de côté 5 : son aire n'est pas 5 + 5.","100":"Le côté du coin est la moitié de 10, pas 10."}, sinon: "Les 10x sont partagés en deux rectangles de largeur 5. Le coin est donc un carré de côté 5.", expl: "Les deux rectangles ont pour largeur 5, la moitié de 10. Le coin est un carré de côté 5, d'aire 25." },
        { q: "Quelle est alors l'aire du grand carré complété ?", nombre: 64, retours: {"8":"C'est le côté du grand carré. On demande son aire.","25":"C'est l'aire du coin seul.","39":"C'est l'aire avant d'ajouter le coin.","49":"Le coin a pour aire 25, pas 10."}, sinon: "Le carré et les deux rectangles ont pour aire 39. Ajoute celle du coin.", expl: "39 + 25 = 64. On a ajouté 25 des deux côtés de l'équation." },
        { q: "Le grand carré a pour côté 8, et ce côté mesure x + 5. Combien vaut x ?", nombre: 3, retours: {"5":"5 est la largeur des rectangles. Résous x + 5 = 8.","8":"8 est x + 5, pas x.","13":"Il faut retrancher 5, et non l'ajouter."}, sinon: "Résous x + 5 = 8.", expl: "x + 5 = 8, donc x = 3. Vérification : 3² + 10 × 3 = 9 + 30 = 39." },
        { q: "Pour x² + 6x = 16, quelle aire faut-il ajouter pour compléter le carré ?", nombre: 9, retours: {"3":"3 est le côté du coin. On demande son aire.","6":"Le coin est un carré de côté 3 : son aire est 3 × 3.","25":"C'est l'aire du grand carré, une fois complété.","36":"Prends d'abord la moitié de 6."}, sinon: "Prends la moitié du coefficient de x, puis élève-la au carré.", expl: "La moitié de 6 est 3, et 3² = 9. Le grand carré a pour aire 16 + 9 = 25, son côté vaut 5, donc x = 2." },
      ] },
    { t: "lecon", titre: "La Maison de la sagesse",
      texte: `<p>Bagdad, fondée en 762, est alors l'une des plus grandes villes du monde. Le calife al-Ma'mun y soutient une institution savante, la Maison de la sagesse, où l'on traduit en arabe les textes grecs, indiens et persans, et où l'on fait de l'astronomie, de la géographie et des mathématiques.</p>
<p>Al-Khwarizmi y écrit un <em>Abrégé du calcul par la restauration et la comparaison</em>. « Restauration » se dit <em>al-jabr</em> : c'est l'opération qui fait disparaître un terme retranché, en l'ajoutant des deux côtés de l'égalité. Le mot est devenu <strong>algèbre</strong>.</p>
<p>Son livre vise des usages précis : partager un héritage selon le droit musulman, régler un litige commercial, mesurer un terrain, creuser un canal.</p>
<p>Un autre de ses ouvrages présente le calcul indien avec les dix chiffres. Traduit en latin, il commence par les mots <em>Dixit Algorizmi</em>, « al-Khwarizmi a dit ». De son nom déformé vient le mot <strong>algorithme</strong>.</p>
<aside class="legende"><strong>Histoire ou légende ?</strong> « Al-Khwarizmi a inventé l'algèbre » : il faut nuancer. Les scribes de Babylone, Diophante et Brahmagupta résolvaient déjà des équations de ce genre. La nouveauté est ailleurs : il classe toutes les équations du second degré en six types, donne pour chacun une méthode générale, et la justifie par une figure. C'est la première théorie des équations.</aside>` },
    { t: "qcm", titre: "La solution oubliée",
      q: "L'équation x² + 10x = 39 a une autre solution que 3 : le nombre −13. Pourquoi al-Khwarizmi ne la mentionne-t-il pas ?",
      choix: ["Il s'est trompé dans ses calculs.", "Pour lui, x est une longueur : un nombre négatif n'aurait aucun sens.", "Les nombres négatifs étaient interdits par la religion."], bon: 1,
      retours: ["Sa méthode est juste. Vérifie plutôt ce que représente x dans sa figure.", null, "Rien de tel. Regarde ce que représente x sur la figure."],
      expl: "x est le côté d'un carré. Les nombres négatifs, connus en Inde, ne sont pas admis dans la tradition qu'il fonde. C'est aussi pour cela qu'il a besoin de six types d'équations : x² + 10x = 39 et x² + 39 = 10x sont pour lui deux problèmes différents, puisqu'il ne peut pas écrire de coefficient négatif. Vérifie tout de même : (−13)² + 10 × (−13) = 169 − 130 = 39." },
    { t: "code", titre: "La méthode en une ligne", d: 2,
      caches: ["racine_positive(4, 21)", "racine_positive(12, 13)", "racine_positive(1, 1)"],
      enonce: `<p>La méthode d'al-Khwarizmi pour résoudre <span class="m">x</span>² + <span class="m">bx</span> = <span class="m">c</span> : prendre la moitié de <span class="m">b</span>, la mettre au carré, ajouter <span class="m">c</span>, prendre la racine carrée, puis retrancher la moitié de <span class="m">b</span>.</p><p>Écris la fonction <code>racine_positive(b, c)</code> qui applique cette recette.</p>`,
      depart: `from math import sqrt

def racine_positive(b, c):
    moitie = b / 2
    # à compléter
    return 0
`,
      solution: `from math import sqrt

def racine_positive(b, c):
    moitie = b / 2
    return sqrt(c + moitie ** 2) - moitie
`,
      tests: [{ appels: [["racine_positive(10, 39)", "3.0"], ["racine_positive(6, 16)", "2.0"], ["racine_positive(8, 33)", "3.0"], ["racine_positive(2, 1)", "0.41421356237309515"]] }],
      requis: ["sqrt"],
      indices: ["Quelle est l'aire du grand carré, une fois le coin ajouté ?", "Du côté du grand carré à son aire, on passe par un carré. Et dans l'autre sens ?", "Le côté du grand carré mesure x plus la moitié de b. Comment en déduire x ?"] },
    { t: "quiz", numero: 6, titre: "À toi : compléter d'autres carrés",
      questions: [
        { q: "Résous x² + 14x = 51 avec la méthode d'al-Khwarizmi. Quelle est la solution positive ?", nombre: 3, retours: { "10": "10 est le côté du grand carré, x + 7.", "17": "Il faut retrancher 7, et non l'ajouter.", "49": "C'est l'aire du coin." }, sinon: "Ajoute le carré de la moitié de 14 des deux côtés : 51 + 49.", expl: "(x + 7)² = 51 + 49 = 100, donc x + 7 = 10 et x = 3. Vérification : 9 + 42 = 51." },
        { q: "Quelle est l'autre solution, celle dont al-Khwarizmi ne parle pas ?", nombre: -17, retours: { "17": "Vérifie : 17² + 14 × 17 dépasse largement 51. Quel est le signe ?", "-3": "9 − 42 = −33, pas 51.", "-10": "−10 est la valeur de x + 7." }, sinon: "(x + 7)² = 100 : x + 7 peut aussi valoir −10.", expl: "x + 7 = −10, donc x = −17. Vérification : 289 − 238 = 51." },
        { q: "Un jardin rectangulaire a une aire de 91 m². Sa longueur dépasse sa largeur de 6 m. Quelle est sa largeur ?", nombre: 7, unite: "m", retours: { "13": "C'est la longueur.", "10": "C'est x + 3, le côté du grand carré." }, sinon: "Si x est la largeur, l'aire est x × (x + 6), soit x² + 6x = 91.", expl: "(x + 3)² = 91 + 9 = 100, donc x = 7. Le jardin mesure 7 m sur 13 m." }] },
    { t: "lecon", synthese: true, titre: "Fiche de l'escale",
      texte: `<p><strong>Le problème.</strong> Résoudre <span class="m">x</span>² + 10<span class="m">x</span> = 39 par une méthode générale et démontrée.</p>
<p><strong>La méthode.</strong> Ajouter des deux côtés le carré de la moitié du coefficient de <span class="m">x</span>. Le membre de gauche devient un carré : (<span class="m">x</span> + 5)² = 64.</p>
<p><strong>Le lien avec le lycée.</strong> C'est la mise sous forme canonique d'un trinôme du second degré.</p>
<p><strong>Le contexte.</strong> Al-Khwarizmi, Maison de la sagesse, Bagdad, vers 820. Origine des mots « algèbre » et « algorithme ».</p>
<p><strong>Je sais…</strong></p><ul class="je-sais"><li>compléter un carré sur une figure</li><li>résoudre une équation du type x² + bx = c</li><li>expliquer d'où viennent les mots algèbre et algorithme</li><li>dire pourquoi la solution négative est absente du traité</li></ul>` },
  ] },
{
  id: "fibonacci", an: 1202, date: "1202", lieu: "Pise et Béjaïa", genre: "figure", niveau: "Dès la Seconde",
  titre: "Fibonacci et les chiffres venus d'ailleurs", resume: "Comment l'Europe a appris à compter",
  accroche: "Un fils de marchand apprend à calculer en Algérie et rentre à Pise avec dix signes qui vont remplacer les chiffres romains.",
  etapes: [
    { t: "lecon", titre: "Trente-sept fois vingt-quatre",
      texte: `<p>Tu es marchand à Pise vers 1200. Tu vends 37 pièces de drap à 24 deniers l'une. Combien te doit-on ?</p>
<p>Tes livres de comptes sont en chiffres romains : XXXVII pièces, XXIV deniers. Ces chiffres conviennent pour noter un résultat, pas pour l'obtenir. Personne ne pose une multiplication en chiffres romains : on calcule avec des jetons sur une table à colonnes, l'abaque, puis on recopie le résultat.</p>
<p>De l'autre côté de la Méditerranée, les marchands font autrement. Ils écrivent leurs nombres avec dix signes et calculent directement sur le papier, à la plume.</p>` },
    { t: "quiz", titre: "Compter en romain", widget: "romain",
      intro: "Convertis quelques nombres et observe leur écriture.",
      questions: [
        { q: "Comment s'écrit 1202 en chiffres romains ?", choix: ["MCCII", "MMCII", "MCII", "MCCXX"], bon: 0, retours: [null,"MM vaut 2000.","MCII vaut 1102 : il manque une centaine.","XX vaut 20 : ce serait 1220."], expl: "M pour mille, CC pour deux cents, II pour deux. Rien pour les dizaines : les chiffres romains n'ont pas besoin de zéro, parce que chaque signe porte sa propre valeur." },
        { q: "Combien de signes faut-il pour écrire 888 en chiffres romains ?", nombre: 12, retours: {"3":"C'est le nombre de chiffres dans notre écriture. Compte les signes romains.","9":"Écris les centaines, les dizaines, puis les unités : 800 = DCCC, soit déjà quatre signes."}, sinon: "Écris 888 dans l'outil : 800, puis 80, puis 8.", expl: "DCCCLXXXVIII : douze signes. Un nombre plus grand n'est pas forcément plus long : 1000 s'écrit M." },
        { q: "Pourquoi poser une multiplication est-il impraticable en chiffres romains ?", choix: ["Parce que les Romains ne connaissaient pas la multiplication.", "Parce que la valeur d'un signe ne dépend pas de sa position : on ne peut pas aligner des colonnes d'unités, de dizaines, de centaines.", "Parce qu'il manque un signe pour le nombre 5."], bon: 1, retours: ["Ils multipliaient, mais avec une table à jetons, l'abaque.",null,"Le signe V vaut 5."], expl: "Nos techniques de calcul posé reposent sur la position : on multiplie chiffre par chiffre, on décale d'un rang, on additionne les colonnes. Rien de tel avec XXXVII et XXIV." },
      ] },
    { t: "lecon", titre: "Le Livre du calcul",
      texte: `<p><strong>Léonard de Pise</strong> naît vers 1170. Son père représente les marchands pisans à Béjaïa, sur la côte de l'actuelle Algérie, et l'y fait venir pour qu'il apprenne le métier. Un maître lui enseigne le calcul « à la manière des Indiens ». Léonard voyage ensuite en Égypte, en Syrie, en Sicile, et compare les méthodes de tous les marchands qu'il rencontre.</p>
<p>En 1202, il publie le <em>Liber abaci</em>, le « Livre du calcul ». Dès la première page, il présente les neuf chiffres indiens et le signe 0, qu'il appelle <em>zephirum</em>. Le reste de l'ouvrage est un manuel pratique : conversions de monnaies, calculs d'intérêts, partages de bénéfices, alliages.</p>
<aside class="contexte"><strong>Trois siècles de résistance.</strong> Les nouveaux chiffres ne s'imposent pas tout de suite. En 1299, à Florence, la corporation des changeurs interdit à ses membres de les utiliser dans leurs registres : on juge trop facile de transformer un 0 en 6 ou en 9. Les chiffres romains restent en usage dans les comptes jusqu'au XVI<sup>e</sup> siècle.</aside>
<aside class="legende"><strong>Histoire ou légende ?</strong> Léonard ne s'est jamais appelé Fibonacci. Ce surnom, contraction de <em>filius Bonacci</em>, « fils de Bonaccio », a été popularisé au XIX<sup>e</sup> siècle. Et il n'a pas « introduit » seul les chiffres indo-arabes en Europe : ils y circulaient déjà dans quelques cercles savants. Son livre les a mis entre les mains des marchands.</aside>` },
    { t: "quiz", titre: "Le problème des lapins", widget: "lapins",
      intro: "Au milieu du livre, entre deux problèmes de commerce, se trouve une devinette. Un couple de lapins est placé dans un enclos. Chaque couple adulte donne naissance à un nouveau couple chaque mois, et un jeune couple devient adulte au bout d'un mois. Combien de couples au fil des mois ?",
      questions: [
        { q: "Combien y a-t-il de couples au bout de 5 mois ?", nombre: 13, unite: "couples", retours: {"5":"C'est le total du mois 3.","8":"C'est le total du mois 4. Le tableau commence au mois 0.","21":"C'est le total du mois 6.","32":"Les jeunes couples ne donnent pas naissance tout de suite : le total ne double pas chaque mois."}, sinon: "Avance mois par mois dans l'outil et lis la colonne Total à la ligne du mois 5.", expl: "1, 2, 3, 5, 8, 13 : au cinquième mois, 13 couples." },
        { q: "Comment obtient-on le total d'un mois à partir des précédents ?", choix: ["On double le total du mois précédent.", "On additionne les totaux des deux mois précédents.", "On ajoute 2 au total précédent."], bon: 1, retours: ["De 2 à 3, puis de 3 à 5, le total ne double pas.",null,"On passe de 5 à 8, puis de 8 à 13 : l'augmentation change à chaque fois."], expl: "Les adultes d'un mois sont tous les couples du mois précédent ; les jeunes sont aussi nombreux que les adultes du mois précédent, c'est-à-dire le total d'il y a deux mois." },
        { q: "Regarde la dernière colonne. Le rapport entre un total et le précédent se rapproche de…", choix: ["1,5", "1,618", "2", "3,14"], bon: 1, retours: ["Continue quelques mois : les rapports se stabilisent un peu plus haut.",null,"Le total ne double jamais : le rapport reste sous 2 après le premier mois.","C'est une valeur approchée de π. Regarde la dernière colonne du tableau."], expl: "Environ 1,618 : c'est le nombre d'or, (1 + √5) ÷ 2. Fibonacci ne le remarque pas ; l'observation est faite au XVIIᵉ siècle." },
      ] },
    { t: "qcm", titre: "Une suite plus ancienne que son nom",
      q: "La suite 1, 2, 3, 5, 8, 13… porte le nom de Fibonacci depuis le XIXᵉ siècle. Était-il le premier à l'étudier ?",
      choix: ["Oui, il l'a inventée pour ce problème.", "Non : des savants indiens l'avaient décrite plusieurs siècles avant lui, en étudiant les rythmes de la poésie.", "Non : elle figure déjà dans les Éléments d'Euclide."], bon: 1,
      retours: ["Le problème des lapins est de lui, mais la suite est plus ancienne.", null, "Euclide étudie le partage qui mène au nombre d'or, pas cette suite."],
      expl: "En sanskrit, un vers se compose de syllabes brèves (un temps) et longues (deux temps). Combien de rythmes différents pour une durée totale donnée ? La réponse est cette même suite, décrite par Virahanka vers 700 et par Hemachandra vers 1150. Le nom d'une découverte dit souvent qui l'a fait connaître, pas qui l'a faite." },
    { t: "quiz", numero: 6, titre: "À toi : des Romains aux rythmes",
      questions: [
        { q: "Quel nombre s'écrit MCMXLVIII ?", nombre: 1948, retours: { "2168": "Un signe placé avant un plus grand se retranche : CM vaut 900 et XL vaut 40.", "1968": "XL vaut 40, et non 60.", "2148": "CM vaut 900, et non 1100." }, sinon: "Découpe : M, CM, XL, VIII.", expl: "1000 + 900 + 40 + 8 = 1948." },
        { q: "Un marchand vend XLVI jarres à XIX deniers l'une. Combien de deniers, en chiffres d'aujourd'hui ?", nombre: 874, unite: "deniers", retours: { "65": "Tu as additionné. Il faut multiplier.", "966": "XIX vaut 19, et non 21.", "1254": "XLVI vaut 46, et non 66." }, sinon: "XLVI vaut 46 et XIX vaut 19.", expl: "46 × 19 = 874. Avec les chiffres indo-arabes, l'opération tient en trois lignes." },
        { q: "Combien de couples de lapins au bout de 8 mois ?", nombre: 55, unite: "couples", retours: { "34": "C'est le total du mois 7. Au mois 0, il y a un couple.", "89": "C'est le total du mois 9.", "21": "C'est le total du mois 6." }, sinon: "Prolonge la suite à partir du mois 5, qui compte 13 couples, et du mois 6, qui en compte 21.", expl: "Mois 0 à 8 : 1, 2, 3, 5, 8, 13, 21, 34, 55." },
        { q: "En poésie sanskrite, une syllabe brève dure 1 temps et une longue 2 temps. Combien de rythmes différents pour une durée de 5 temps ?", nombre: 8, retours: { "5": "C'est le nombre de rythmes pour 4 temps.", "13": "C'est le nombre de rythmes pour 6 temps.", "32": "Chaque temps n'est pas un choix libre : une syllabe longue en occupe deux." }, sinon: "Un rythme de 5 temps finit par une brève (il reste 4 temps) ou par une longue (il reste 3 temps).", expl: "Pour 1, 2, 3, 4 et 5 temps : 1, 2, 3, 5 et 8 rythmes. On retrouve la suite, plusieurs siècles avant Fibonacci." }] },
    { t: "lecon", synthese: true, titre: "Fiche de l'escale",
      texte: `<p><strong>Le problème.</strong> Calculer vite et sûrement pour le commerce, alors que les chiffres romains ne permettent pas de poser une opération.</p>
<p><strong>La solution.</strong> Dix signes et la numération de position, venus d'Inde par le monde arabe : chaque chiffre vaut selon sa place, et l'on calcule colonne par colonne.</p>
<p><strong>La devinette.</strong> Les lapins : chaque terme est la somme des deux précédents. Le rapport de deux termes voisins s'approche du nombre d'or.</p>
<p><strong>Le contexte.</strong> Léonard de Pise, <em>Liber abaci</em>, 1202. Adoption lente, sur trois siècles.</p>
<p><strong>Je sais…</strong></p><ul class="je-sais"><li>lire et écrire un nombre en chiffres romains</li><li>expliquer l'avantage de la numération de position pour calculer</li><li>calculer les premiers termes de la suite de Fibonacci</li><li>raconter par où les chiffres indo-arabes sont arrivés en Europe</li></ul>` },
  ] },
];
