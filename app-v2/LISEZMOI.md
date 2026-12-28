# Noor — maquette, accueil V2 (en cours)

Ce dossier est la **nouvelle version en construction** ; la version de référence (v7) reste dans `maquette-noor-app/` et dans `_versions/maquette-noor-app-v7-2026-12-27/`.

## Accueil V2 — état au 27/12/2026 (22 h)
- **Après le parc, on arrive sur « Le chemin » (28/12, 20 h)** : l'écran « Ma première mission » est retiré du parcours (`ecranMission: true` dans `app-data.js` le remet). En tête du chemin, Oustad Kamal dit « Voici ton chemin ! Plusieurs thèmes t'attendent. À toi de jouer ! » (`chemin.kamal`), puis viennent les thèmes avec leur avancement et deux cases « D'autres thèmes à venir » (`chemin.aVenir`), pour montrer que la liste n'est pas fermée. Plus aucun nombre de thèmes n'est affiché (compteur des progrès, PDF).
- **Kamal annonce la suite (28/12, 17 h 10)** : après « Ahsant ! Bravo !… », il ajoute « Allez, on continue l'aventure ! » (fichier `video/k-bravo2.mp4`, 11 s ; nouveau nom pour que les téléphones ne gardent pas l’ancien en mémoire), pour amener l'enfant vers le bouton « Je continue l'aventure ! ».
- **Démonstration sans choix du compagnon (28/12, 16 h 50)** : après le parc, on arrive directement sur « Ma première mission » avec Salma et Adam. Les six avatars et la scène « Choisis ton compagnon » restent dans le code : `compagnon: true` dans `app-data.js` les remet. La carte « Mon avatar » des progrès est masquée. Le « ? » des règles du défi est ajouté sur la carte « Défi de tes parents » et sur les écrans de résultat du défi.
- **Leçon « La rencontre » : la scène est maintenant une vidéo (28/12, 16 h 15)** : `video/lecon1.mp4` (27 s) = le clip du bonjour et des prénoms, suivi du clip « comment vas-tu » et « au revoir ». 12 répliques dans `data.js` (`scene`), chacune avec son passage `t: [début, fin]`. « Lire » joue toute la conversation d'un trait ; ◀ et ▶ jouent une réplique ; la bulle suit et on peut toujours toucher un mot. Les anciennes voix `audio/l01` à `l10.mp3` ne servent plus à la scène (elles servent encore aux mots clés et aux exercices). Sans `sceneVideo`, l'ancienne scène en images fonctionne toujours.
- **ACCUEIL V3 (28/12, 15 h) — nouveau storyboard validé par Ahmed** :
  1. *Ouverture* : Kamal au premier plan dans le village, un seul bouton « C'est parti ! » (il active le son).
  2. *Bienvenue puis village* : une seule vidéo `video/entree4.mp4` (22 s). Kamal parle dans une bulle au-dessus de lui (plus de panneau blanc), les 8 lieux s'allument avec leur nom arabe et français (`entree.lieux` dans `app-data.js`), puis on zoome vers la fontaine.
  3. *Au parc* : seulement les deux salutations (`conv.court`), puis la question. Erreur : Kamal explique « shukran veut dire merci ». Réussite : l'ancien message disparaît, étoile au compteur, « Ahsant ! » de Kamal.
  4. *Compagnon* : inchangé.
  5. *Ma première mission* (`vMission`, textes dans `mission`) : village, compagnon choisi, étoile gardée, « Je sais dire bonjour » coché ; le bouton ouvre la leçon directement à la 3ᵉ réplique (les prénoms). Sur le chemin : « Bonjour appris · 8 % » et « Continuer le cours » au lieu de 0 %.
  - Vidéo de Kamal des bandeaux : `video/kamal6.mp4`. Mode démonstration : scènes 1 à 5.
  - Fin du clip d'accueil refaite (28/12, 16 h) : `video/entree5.mp4` (24 s). Kamal dit « Tiens, regarde… Salma et Adam sont au parc. Allons les voir ! » (il roulait le « r » de « parc » et disait « rejoindré »). `entree4.mp4` ne sert plus.
  - Bandeaux de Kamal plus rapides (28/12, 15 h 55) : un petit fichier vidéo par phrase (`video/k-bravo.mp4`, `k-merci.mp4`, `k-choix1.mp4`, `k-choix2.mp4`, champ `clip` dans `app-data.js`), chargé à l'ouverture de la scène. « Ahsant ! » arrive pendant la joie des enfants (`conv.bravoApres`), plus après. `kamal4` à `kamal7.mp4` ne servent plus.
  - Scène du parc en un seul plan (28/12, 15 h 40) : `video/conv4.mp4` est un clip continu (salutations puis question de Salma, sans raccord), suivi de la joie des enfants. Phrase de Kamal pour le choix du compagnon refaite (`video/kamal7.mp4`). `conv3.mp4` et `kamal6.mp4` ne servent plus. Les répliques 3 à 6 de `conv.lignes` (les prénoms) ne sont plus dans cette vidéo.
  - Scène du parc sans coupure (28/12, 15 h 30) : `video/conv3.mp4` enchaîne en fondu les deux salutations et la question de Salma ; le panneau des réponses monte pendant qu'elle parle (`conv.question.panneau`). Tout saut dans la vidéo se fait en fondu. `conv2.mp4` ne sert plus.
  - Scène du parc (28/12, 15 h 15) : `video/conv2.mp4` contient le dialogue (0 à 12 s), la question de Salma (`conv.question.vid`) et la joie des deux enfants (`conv.joie`). Le « shukran » du bouton Écouter est la voix de Salma (`audio/conv-shukran.mp3`). `entree3.mp4`, `entree2.mp4`, `kamal4.mp4`, `kamal5.mp4` ne servent plus.
- **Liaison scène 1 → scène 2 (28/12, 13 h 40)** : la vidéo d'entrée est maintenant `video/entree3.mp4` (21 s). « On commence ? » est remplacé par « Viens, je te présente Salma et Adam ! Avec eux, tu écoutes, tu répètes… et tu parles arabe ! » ; pendant cette phrase, le lieu « La rencontre » s'allume seul (`entree.cible` dans `app-data.js`), puis le bouton zoome vers le parc. Kamal dit désormais « Ahsant ! Bravo !… » (forme valable pour fille et garçon ; vidéo `video/kamal5.mp4`, qui remplace `kamal4.mp4`).
- **Oustad Kamal parle et bouge dans les scènes 2 et 3 (28/12, 11 h)** : une seule vidéo `video/kamal4.mp4` (26 s, fal.ai), affichée dans un médaillon du bandeau. Chaque phrase est un passage `vid: [début, fin]` dans `app-data.js` (`conv.bravo`, `conv.presque`, `choix.kamal1`, `choix.kamal2`). Son coupé : il s'anime en muet. Provisoire : le mot « Ahsanta » est mal prononcé dans la vidéo, donc le passage « bravo » commence à « Bravo ! » ; à refaire. Restent à intégrer : la question de Salma et la joie des deux enfants en vidéo.
- **Mode démonstration (28/12, 10 h 20)** : ouvrir `index.html?demo=1`. Rien n'est gardé sur l'appareil. Un petit onglet gris sur le bord gauche de l'écran (réservé au présentateur) ouvre un panneau : aller à la scène 1, 2 ou 3 ou au chemin, rejouer la scène en cours, tout recommencer depuis le début. Au clavier : 1, 2, 3, 4, R, 0.
- **Usage normal** : l'introduction complète à la première visite ; ensuite on arrive directement sur le chemin. Pour la revoir : bouton « i » en haut du chemin, ou l'espace parents (« Revoir l'introduction »). Ce qui est gardé sur l'appareil, et seulement là : le réglage du son, l'avatar choisi, le fait d'avoir déjà vu l'introduction.
- **Scène 3 « Choisis ton compagnon d'aventure » (28/12, 9 h 40)** : Oustad Kamal invite à choisir ; carrousel des 6 avatars (glisser au doigt, flèches, ou toucher un avatar), celui du centre est plus grand avec son prénom. « Je choisis … » valide (coche, étoiles), le choix est gardé sur l'appareil, puis trois atouts arrivent un par un (Mon parcours, Mes récompenses, Mes défis en famille), Kamal conclut « Bismillah ! » et le bouton « Je commence mon aventure ! » mène au chemin, où l'avatar choisi et l'étoile de bienvenue apparaissent. Raccourci : `index.html?scene=3`. Textes : `app-data.js`, bloc `choix`. Voix de Kamal absentes pour cette scène (`audio/choix-1.mp3`, `audio/choix-2.mp3`).
- Les étiquettes des lieux de la scène 1 ont chacune leur place (`themes[].pin`) : plus de chevauchement.
- **Scène 1 « Bienvenue dans le monde de Noor » (27/12, 22 h 55)** : `video/entree2.mp4` (16 s, 1,9 Mo). Oustad Kamal, plus petit dans le village, dit le nouveau texte et termine par « On commence ? ». Logo + signature « Écoute. Répète. Parle arabe ! », sous-titres calés sur la voix, bouton du son toujours visible (réglage mémorisé), bouton « Je découvre Noor ! » utilisable dès le début, qui entre dans le village vers le parc. Les 8 lieux apparaissent en deux groupes, en arabe et en français, du côté que Kamal ne cache pas ; toucher un lieu dit son nom en arabe (voix du téléphone). Repères : `app-data.js`, blocs `intro` et `entree`.
- **Scène 2 en vidéo (27/12, 22 h 30)** : `video/conv.mp4` (12 s, 1,6 Mo, fal.ai / Muse Video 2). Dialogue validé par Ahmed : salut, « mā ismuka ? », « anā ismī Ādam. Wa anti ? Mā ismuki ? », « anā ismī Salmā ». Les bulles (arabe, prononciation avec -ka / -ki en couleur, français) suivent les répliques ; repères dans `app-data.js`, bloc `conv.lignes`. « Écouter » et la mauvaise réponse rejouent la réplique dans la vidéo ; après la bonne réponse, Adam répond au salut de l'enfant.
- **Scène 2 « Ma première conversation » : faite.** Dans le parc, Salma salue, Adam répond (bulles arabe / prononciation / français, voix existantes), puis Salma pose une question et l'enfant choisit entre deux réponses, avec un bouton « Écouter » séparé du choix. Bonne réponse : les enfants sautent, étoiles, Oustad Kamal félicite, étoile de bienvenue (hors points). Mauvaise réponse : Kamal encourage, la bonne prononciation est rejouée, nouvelle tentative, aucun point perdu.
- Après l'entrée, « Commencer » mène à cette scène. Les 4 cartes de présentation sont rangées dans l'espace parents (« Revoir la présentation »).
- Raccourci de test : `index.html?scene=2`.
- Textes et voix de la scène : `app-data.js`, bloc `conv`. Voix encore absentes (la scène fonctionne sans) : `audio/conv-question.mp3`, `audio/conv-shukran.mp3`, `audio/conv-bravo.mp3`, `audio/conv-presque.mp3`.
- **Reste à faire** : voix de Kamal et de Salma encore absentes (scènes 2 et 3), dialogue complet du cours « La rencontre » en vidéo, test sur de vrais téléphones.

---

# Noor — maquette de l'application complète (v6, 27/12/2026)

Maquette cliquable (brique M5). Données fictives, aucun compte, rien n'est envoyé ni enregistré en ligne.
Recharger la page remet tout à zéro (pratique pour une démonstration).

## Ouvrir
Ouvrir `index.html` dans Chrome ou Safari. Pour le téléphone : mettre le dossier en ligne (c'est Ahmed qui pousse).

## Le parcours de démonstration
1. **Entrée** : logo, Salma et Adam, « Commencer ».
2. **Présentation** (3 cartes) : à quoi sert l'application, ses objectifs, comment on apprend.
3. **Le chemin** : 8 thèmes. « La rencontre » est ouvert ; les 7 autres sont listés avec une fiche « Bientôt ».
4. **Page du thème** : les 5 étapes, les points gagnés, le défi.
5. **La leçon** : scène, mots clés, écouter et répéter, exercice (6 questions, 3 types), bilan.
6. **Mes progrès** : points, niveau, jours d'affilée, récompenses.
7. **Espace parents et professeur** : question réservée aux adultes (réponse : 12), puis suivi de l'enfant.

## Retours de Kamal intégrés dans la scène (27/12)
- Plus d'icônes au-dessus des mots.
- Bande ◀ Lire ▶ descendue en bas : les personnages sont visibles en entier.
- Arabe seul par défaut ; toucher un mot affiche sa prononciation et son sens ; boutons « abc » et « FR » pour tout afficher.
- Bandeau « Salma parle / Réécouter » et gros bouton « Continuer » retirés de la scène.

## Idées reprises de Baobab (sans copier son graphisme)
- Points, niveau et récompenses.
- Le défi, joué en famille (voir v5.2). Le défi entre amis est annoncé « bientôt ».

## Les fichiers
| Fichier | Rôle |
|---|---|
| `index.html` | Structure |
| `app-data.js` | **Contenu de l'application** : présentation, liste des thèmes, étapes, récompenses, élève fictif |
| `data.js` | **Contenu du thème « La rencontre »** (dialogue, mots, exercice) |
| `shell.js`, `shell.css` | Entrée, présentation, chemin, page du thème, progrès, parents, défi |
| `app.js`, `style.css` | La leçon (5 étapes) |
| `compare.js` | Comparaison locale de deux voix |
| `assets/`, `audio/` | Images allégées, polices embarquées, voix de synthèse |

## Ce qui est fictif ou provisoire
- Élève (prénom de l'avatar choisi, 8 ans), temps passé, jours d'affilée.
- Voix de synthèse ; titres arabes des 7 thèmes à venir et questions de l'exercice : à faire relire par Kamal.
- Réglages de l'espace parents : montrés, non branchés.

## v4 (27/12, midi) — demandes d'Ahmed après les captures de l'application Noor existante
- **Entrée** refaite : nom de l'application en avant, personnage du fondateur (Kamal) à la place de Salma et Adam, couleurs de l'application existante (fond menthe, turquoise, boutons bleu nuit).
- **Accueil** calqué sur celui de l'application existante : thème en cours, « Ton prochain cours », « Objectif du jour », « L'expression du jour », puis le sommaire des thèmes avec le pourcentage fait.
- **Page du thème** : les 5 étapes forment un chemin (pastilles reliées, étape suivante marquée « COMMENCER », arrivée), avec la barre d'avancement en %.

## v5 (27/12, 13 h) — le chemin au centre, les avatars
- « Commencer le cours » ouvre d'abord **le chemin du thème**. Chaque étape terminée ramène au chemin, où elle se coche ; l'étape suivante est marquée « CONTINUER ».
- Dans la leçon, le bouton **« ‹ Chemin »** (en haut à gauche) montre où l'on en est. Le bilan affiche un mini-chemin Départ → Arrivée.
- **Personnage de Kamal** : images nettes fournies par Ahmed (`Personnages images/`) — il salue sur l'entrée, il lit à côté de « L'expression du jour ». L'image provisoire est dans `Projet Noor/_to_delete/`.
- **6 avatars d'enfants** (`Enfants-Salut/`) : au choix dans « Mes progrès » ; l'avatar choisi apparaît sur l'accueil, dans le défi et dans l'espace parents. Le prénom affiché suit l'avatar.
- Corrigé : trois noms de styles en double entre l'application et la leçon (tuiles de l'exercice « remettre dans l'ordre », bouton de fin de scène, dos des cartes « mots clés »).

## v5.1 (27/12, 13 h 30)
- « XP » remplacé partout par « **points** ».
- Boutons « **?** » qui expliquent les points, l'objectif du jour, les récompenses et le défi (textes dans `app-data.js`, rubrique `aides`).
- 4e carte dans la présentation : « Des points et des défis ».

## v5.2 (27/12, 13 h 45) — le défi en famille
- L'adversaire fictif a disparu. Le défi se joue **en famille**, pour de vrai, sur le même appareil :
  1. le parent fixe un objectif depuis l'espace parents (au moins 4, 5 ou 6 bonnes réponses sur 6) ; l'enfant le voit sur son accueil ;
  2. l'enfant peut défier son parent : il passe le téléphone, le parent répond aux mêmes 6 questions, les deux scores sont comparés.
- « Défi entre amis » affiché « bientôt » (à valider avec Kamal : il faut des comptes).

## v6 (27/12, 15 h 20) — nouvel écran d'entrée animé
- Décor « La route des huit lieux » (image d'Ahmed) : un lieu par thème.
- **Oustad Kamal** arrive par le chemin, salue, présente l'application en 4 phrases ; les 8 pastilles des thèmes apparaissent sur les lieux, puis trois vignettes (avatar, parcours, défis). Toucher le décor passe à la phrase suivante ; « Passer » va à la fin ; « Revoir » rejoue.
- Textes de Kamal, nom de l'application et position des pastilles : `app-data.js` (`marque`, `intro`, `themes[].lieu`).
- Sur ordinateur, l'entrée s'affiche en colonne (le décor n'existe qu'en format portrait).

## v6.1 (27/12, 15 h 40)
- Arrivée de Kamal ralentie (5,6 s au lieu de 2,7 s), pas à pas, en suivant le chemin du décor.
- En-tête de l'entrée : le logo seul (soleil et livre + nom) ; la phrase « Parle arabe au quotidien » est retirée. Même logo en haut de l'accueil.

## v6.2 (27/12, 15 h 50)
- Logo : celui de l'Institut Sabirine, **découpé dans une capture d'écran** (`assets/logo-sabirine-provisoire.png`) — à remplacer par le fichier d'origine, sous le même nom.
- Voix d'Oustad Kamal sur l'entrée : `audio/kamal-1.mp3` à `kamal-4.mp3` (voix de synthèse ElevenLabs « Frederick », provisoire, à remplacer par la vraie voix de Kamal sous les mêmes noms). Chaque phrase s'enchaîne à la fin de la voix. Si le navigateur bloque le son au démarrage, un bouton « 🔊 Activer le son » apparaît.

## v6.3 (27/12, 16 h)
- **Présentation parlée** : chaque carte est dite par son personnage (Salma : cartes 1 et 3 ; Adam : cartes 2 et 4). Le personnage bouge quand il parle, les points arrivent un à un, la carte suivante arrive à la fin de la voix. Fichiers attendus : `audio/pres-1.mp3` à `pres-4.mp3` (sans eux, la présentation reste muette et manuelle).
- Mêmes voix que dans la scène : « Zagu » pour Salma, « Salama » (voix d'enfant) pour Adam.

## v6.4 (27/12, 16 h 45)
- **Entrée** : Oustad Kamal parle dès l'ouverture, pendant qu'il marche (plus d'attente muette de 5,6 s).
- **Présentation** : le personnage change de pose toutes les 1,5 s pendant qu'il parle. Voix des cartes 2, 3 et 4 installées ; `audio/pres-1.mp3` (Salma, « Bienvenue ») manque encore.

## v6.5 (27/12, 18 h 20)
- **Carte 1 de la présentation en vidéo** : Salma parle et fait des gestes (`video/pres-1.mp4`, 8 s, 473 Ko, produite avec fal.ai / Muse Video 2 de Meta). Les trois points apparaissent quand elle les dit. Les cartes 2 à 4 restent en images + voix.

## v7 (27/12, 18 h 50) — accueil en vidéo
- **Entrée** : vidéo de 18 s (`video/entree.mp4`, 2,2 Mo) où Oustad Kamal descend le chemin, salue, parle et montre l'école puis la mosquée. La page suit le temps de la vidéo : texte, lieux (l'école et la mosquée s'allument quand il les montre), trois pastilles (avatar, parcours, défis), bouton « Commencer ». Si le navigateur refuse le son à l'ouverture, la vidéo joue en muet avec un bouton « Activer le son ».
- **Présentation** : les 4 cartes sont en vidéo (`video/pres-1.mp4` à `pres-4.mp4`), Salma et Adam parlent et font les gestes de ce qu'ils disent.
- Vidéos produites avec fal.ai (Muse Video 2 de Meta) à partir des images et des voix existantes, puis allégées. Repères de temps réglables dans `app-data.js` (`intro`, `entree`, `tempos`).
- Défaut connu, laissé en l'état pour la maquette : Ahmed entend un doublon de voix au début d'un clip (à corriger si le client valide).

## Versions
- v1 (23/12) et v2 (24/12) : dossier `maquette-theme-rencontre/` (un seul thème, sans accueil).
- v3 (27/12 matin) : copie de `shell.js`, `shell.css`, `index.html` dans `_versions/maquette-noor-app-v3-2026-12-27/`.
- v4 (27/12 midi) : copie dans `_versions/maquette-noor-app-v4-2026-12-27/`.
- v5 (27/12, 13 h) : copie dans `_versions/maquette-noor-app-v5-2026-12-27/`.
- v5.2 (27/12, 13 h 45) : copie dans `_versions/maquette-noor-app-v5.2-2026-12-27/`.
- v7 (27/12, 18 h 50) : ce dossier.
