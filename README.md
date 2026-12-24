# Périple — un voyage dans l'histoire des mathématiques

Site statique pour le lycée. Chaque escale part d'un problème que l'élève tente de résoudre, lui fait refaire
le geste du mathématicien (manipulation interactive, parfois Python), puis raconte le contexte historique.
Aucun serveur, aucun compte, aucune donnée transmise. Le moteur est celui des sites Mue et Synapse.

## Contenu

Vingt-neuf escales, réparties en quatre époques. Chacune comporte une manipulation interactive, une leçon de contexte
avec un encadré « Histoire ou légende ? », des questions, une série « À toi » dont les réponses se calculent et s'écrivent, et une fiche ;
vingt-quatre d'entre elles ont un exercice Python. Chaque erreur prévue reçoit son propre message.

| Époque | Escales |
|---|---|
| Antiquité | Babylone et √2, Pythagore et les irrationnels, Zénon, Euclide, Archimède et π, Ératosthène, Hypatie et les coniques |
| Moyen Âge | Brahmagupta et le zéro, al-Khwarizmi, Fibonacci |
| Temps modernes | Bombelli et les nombres impossibles, Descartes, Pascal et Fermat, Newton, Leibniz, Jacques Bernoulli, Euler et Königsberg, Bayes |
| Époque contemporaine | Sophie Germain, Galois, Ada Lovelace, Cantor, Sofia Kovalevskaïa, Emmy Noether, Hilbert, Gödel, Turing, Monty Hall, Fermat et Wiles (1637-1995, vérification par ordinateur en 2026) |

Une section Problèmes propose quatorze énigmes historiques (réponse à saisir ou programme Python), listées dans `DEFIS`.
Chaque époque a sa couleur et son ornement : on les retrouve dès qu'on entre dans une escale ou un problème.

## Organisation

- `js/contenu.js` : les trois escales du pilote et les problèmes ; le format de chaque type d'étape est décrit en tête de fichier.
- `js/escales-anciennes.js`, `js/escales-modernes.js` : les seize autres escales, leur lexique, et l'assemblage par époque.
- `js/escales-grands-noms-1.js`, `js/escales-grands-noms-2.js` : les dix escales de décembre 2026 (d'Hypatie à Gödel) et leur lexique, rangées par époque dans `GRANDS_NOMS` ; leurs manipulations et leurs vignettes sont dans `js/manips-grands-noms.js`.
- `js/periple.js` : l'accueil (figure, frise), les étapes « pari », « manip » et « reponse », les manipulations du pilote.
- `js/manips.js` : les manipulations des autres escales.
- `js/lexique.js` : termes et personnages, repris en fiches de révision.
- `js/app.js`, `js/moteur.js`, `js/bilan.js`, `js/prof.js` : moteur commun avec Mue et Synapse.
- `polices/` : polices servies par le site (Computer Modern Unicode, la police de LaTeX, et JetBrains Mono ; licence OFL).

Chaque leçon historique distingue ce qui est attesté de ce qui relève de la légende (encadré « Histoire ou légende ? »).

## Mise en ligne sur GitHub Pages

Déposer le contenu de ce dossier à la racine d'un dépôt public, puis, dans Settings > Pages,
choisir « Deploy from a branch », branche `main`, dossier `/ (root)`.

## Modifier le contenu

Une nouvelle étape s'ajoute à la fin, ou au milieu avec `numero: n` (règle décrite en tête de `js/contenu.js`). Avant de publier :

    cd tests && npm install pyodide && node verifier.js

## Suivi de classe

Dans sa page Profil, l'élève génère un « code pour mon professeur ». La page `prof.html`
(lien « Espace professeur ») range les codes collés par classe (un onglet par classe, comparaison, progrès, export CSV).

## Confort d'usage

- Choix des QCM mélangés à l'affichage (`ordreChoix` dans `js/app.js`) : la place ne donne pas la réponse. Les nombres rangés et « oui / non » gardent leur ordre.
- Pas de ligatures dans le code (fin de `css/style.css`) : `>=` et `!=` s'affichent comme ils se tapent.
- « Vérifier » ne compte un essai que si le programme a changé.
- Espaces insécables devant « ? ! : ; » et dans les grands nombres, posées à l'affichage, hors code.
- `js/confort.js` (identique sur Mue, Synapse, Périple et Sésame) : message plus clair pendant le chargement de Python,
  bouton « Réessayer » en cas d'échec, et rappel de sauvegarde quand huit étapes ont été validées depuis la dernière sauvegarde.
- `manifest.webmanifest` et `icones/` : le site peut être installé sur l'écran d'accueil d'un téléphone ou d'une tablette.
- Toutes les polices sont dans `polices/` : le site n'appelle aucun service externe.
- Le pied de page renvoie vers le portail https://stexsnt.github.io/ et les trois autres sites.
- `js/prof-plus.js` et `js/qrcode.min.js` (espace professeur) : QR code du lien de classe, à projeter, et impression du tableau de classe.
- Sur téléphone, le profil propose « Envoyer mon code » par le menu de partage.
- Python (Pyodide) est chargé en priorité depuis `https://stexsnt.github.io/pyodide/`, copie partagée par les quatre sites et rangée dans un cache commun : un élève ne le télécharge qu'une fois. Le dossier `pyodide/` du dépôt reste la copie de secours.
- Chaque étape a un numéro stable (voir `numeros` dans `js/bilan.js`) : on peut insérer une étape au milieu d'un chapitre sans décaler la progression des élèves ni les codes déjà reçus par le professeur.
- Python ne démarre que lorsqu'une page affiche un éditeur de code ou lance une exécution (`Moteur.preparer` dans `js/moteur.js`) : les leçons et les questions s'ouvrent sans lui. Le service worker continue de le mettre en cache en arrière-plan pour le mode hors connexion.
- `documents/livret-eleve.pdf` : le livret de l'élève, lié depuis l'accueil et le pied de page. Il ne contient aucun corrigé. Le guide de l'enseignant, qui contient les réponses, n'est volontairement pas publié. Remplacer ce fichier quand le livret est mis à jour.

## Publication automatique

Le site en ligne est servi depuis la branche `gh-pages`. À chaque envoi sur `main`, `.github/workflows/publier.yml` lance
`tests/verifier.js`, puis recopie `main` sur `gh-pages`. Si une vérification échoue, rien n'est publié : le détail
se lit dans l'onglet « Actions » du dépôt. Une modification faite sur GitHub avec l'icône crayon est donc publiée toute seule.
- `documents/guide-prise-en-main.pdf` : guide de prise en main pour l'enseignant, lié depuis l'espace professeur et le pied de page. Il est tiré du guide complet, dont on retire le contenu intégral et tous les corrigés ; le guide complet ne doit pas être publié.
- `apercu.png` : image affichée quand on partage l'adresse du site (balises `og:` de `index.html`). À refaire si l'accueil change beaucoup.
- Contact affiché en pied de page et dans le guide de prise en main : jean-marc.kraeber@ac-poitiers.fr.
