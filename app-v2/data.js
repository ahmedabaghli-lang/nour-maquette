/* =====================================================================
   Nour — Module « Thèmes » — contenu du thème « La rencontre »
   Tout le contenu pédagogique est ici, séparé du code : pour créer un
   nouveau thème, on copie ce fichier et on change les textes.
   Données fictives (maquette).
   ===================================================================== */
window.THEME = {
  id: 'rencontre',
  titre: 'La rencontre',
  titreAr: 'اللِّقَاءُ',
  personnages: {
    salma: { nom: 'Salma', nomAr: 'سَلْمَى', icone: '👧', couleur: '#ef6f5e' },
    adam:  { nom: 'Adam',  nomAr: 'آدَمُ',  icone: '👦', couleur: '#1fa9a4' }
  },

  /* Écran 1 — la scène. qui = celui qui parle ; pose = sa pose ; autre = pose de l'autre */
  /* La scène est une vidéo (sceneVideo) : chaque réplique a son passage t = [début, fin] en secondes.
     Répliques 1 à 6 : le clip du bonjour et des prénoms ; 7 à 12 : le clip « comment vas-tu » et « au revoir ». */
  sceneVideo: 'video/lecon1.mp4',
  scene: [
    { qui: 'salma', t: [0.30, 1.65], cle: 'k1',
      fr: 'Bonjour ! (Que la paix soit sur vous)',
      mots: [ { ar: 'السَّلَامُ', tr: 'as-salāmu', fr: 'la paix', ic: '🕊️' },
              { ar: 'عَلَيْكُمْ', tr: 'ʿalaykum', fr: 'sur vous', ic: '👥' } ] },
    { qui: 'adam', t: [2.00, 3.28],
      fr: 'Bonjour ! (Et sur vous la paix)',
      mots: [ { ar: 'وَعَلَيْكُمُ', tr: 'wa-ʿalaykumu', fr: 'et sur vous', ic: '👥' },
              { ar: 'السَّلَامُ', tr: 's-salām', fr: 'la paix', ic: '🕊️' } ] },
    { qui: 'salma', t: [3.70, 4.65], cle: 'k2',
      fr: 'Comment t’appelles-tu ?',
      note: 'À un garçon, on dit اسْمُكَ (ismuka) ; à une fille, اسْمُكِ (ismuki).',
      mots: [ { ar: 'مَا', tr: 'mā', fr: 'quel', ic: '❓' },
              { ar: 'اسْمُكَ؟', tr: 'ismuka', fr: 'ton nom (garçon)', ic: '🏷️' } ] },
    { qui: 'adam', t: [5.50, 6.72], cle: 'k3',
      fr: 'Je m’appelle Adam.',
      mots: [ { ar: 'أَنَا', tr: 'anā', fr: 'moi', ic: '🙋‍♂️' },
              { ar: 'اسْمِي', tr: 'ismī', fr: 'mon nom', ic: '🏷️' },
              { ar: 'آدَمُ', tr: 'Ādam', fr: 'Adam', ic: '👦' } ] },
    { qui: 'adam', t: [7.45, 9.26],
      fr: 'Et toi ? Comment t’appelles-tu ?',
      mots: [ { ar: 'وَأَنْتِ؟', tr: 'wa-anti', fr: 'et toi ? (fille)', ic: '👉' },
              { ar: 'مَا', tr: 'mā', fr: 'quel', ic: '❓' },
              { ar: 'اسْمُكِ؟', tr: 'ismuki', fr: 'ton nom (fille)', ic: '🏷️' } ] },
    { qui: 'salma', t: [9.70, 11.15],
      fr: 'Je m’appelle Salma.',
      mots: [ { ar: 'أَنَا', tr: 'anā', fr: 'moi', ic: '🙋‍♀️' },
              { ar: 'اسْمِي', tr: 'ismī', fr: 'mon nom', ic: '🏷️' },
              { ar: 'سَلْمَى', tr: 'Salmā', fr: 'Salma', ic: '👧' } ] },
    { qui: 'adam', t: [12.73, 13.64], cle: 'k4f',
      fr: 'Comment vas-tu ?',
      note: 'À une fille, on dit حَالُكِ (ḥāluki) ; à un garçon, حَالُكَ (ḥāluka).',
      mots: [ { ar: 'كَيْفَ', tr: 'kayfa', fr: 'comment', ic: '❓' },
              { ar: 'حَالُكِ؟', tr: 'ḥāluki', fr: 'ton état (fille)', ic: '💬' } ] },
    { qui: 'salma', t: [14.88, 17.10], cle: 'k5',
      fr: 'Bien, Dieu merci !',
      mots: [ { ar: 'بِخَيْرٍ،', tr: 'bi-khayrin', fr: 'bien', ic: '👍' },
              { ar: 'وَالْحَمْدُ', tr: 'wa-l-ḥamdu', fr: 'et la louange', ic: '🤲' },
              { ar: 'لِلَّهِ', tr: 'lillāh', fr: 'à Dieu', ic: '✨' } ] },
    { qui: 'salma', t: [17.86, 20.17], cle: 'k4',
      fr: 'Et toi ? Comment vas-tu ?',
      mots: [ { ar: 'وَأَنْتَ؟', tr: 'wa-anta', fr: 'et toi ? (garçon)', ic: '👉' },
              { ar: 'كَيْفَ', tr: 'kayfa', fr: 'comment', ic: '❓' },
              { ar: 'حَالُكَ؟', tr: 'ḥāluka', fr: 'ton état (garçon)', ic: '💬' } ] },
    { qui: 'adam', t: [20.92, 22.90],
      fr: 'Bien, Dieu merci !',
      mots: [ { ar: 'بِخَيْرٍ،', tr: 'bi-khayrin', fr: 'bien', ic: '👍' },
              { ar: 'وَالْحَمْدُ', tr: 'wa-l-ḥamdu', fr: 'et la louange', ic: '🤲' },
              { ar: 'لِلَّهِ', tr: 'lillāh', fr: 'à Dieu', ic: '✨' } ] },
    { qui: 'salma', t: [23.81, 24.74], cle: 'k6',
      fr: 'Au revoir !',
      mots: [ { ar: 'مَعَ', tr: 'maʿa', fr: 'avec', ic: '🤝' },
              { ar: 'السَّلَامَةِ', tr: 's-salāma', fr: 'la sécurité', ic: '🛡️' } ] },
    { qui: 'adam', t: [25.42, 26.26],
      fr: 'Au revoir !',
      mots: [ { ar: 'مَعَ', tr: 'maʿa', fr: 'avec', ic: '🤝' },
              { ar: 'السَّلَامَةِ', tr: 's-salāma', fr: 'la sécurité', ic: '🛡️' } ] }
  ],

  /* Écrans 2 et 3 — les expressions clés */
  cles: [
    { id: 'k1', audio: 'audio/l01.mp3', ar: 'السَّلَامُ عَلَيْكُمْ', tr: 'as-salāmu ʿalaykum', fr: 'Bonjour', note: 'Mot à mot : la paix soit sur vous', ic: '👋' },
    { id: 'k2', audio: 'audio/l03.mp3', ar: 'مَا اسْمُكَ؟', tr: 'mā ismuka ?', fr: 'Comment t’appelles-tu ?', note: 'Mot à mot : quel est ton nom ?', ic: '❓' },
    { id: 'k3', audio: 'audio/k3.mp3', ar: 'اسْمِي آدَمُ', tr: 'ismī Ādam', fr: 'Je m’appelle Adam', note: 'Mot à mot : mon nom (est) Adam', ic: '🏷️' },
    { id: 'k4', audio: 'audio/k4.mp3', ar: 'كَيْفَ حَالُكَ؟', tr: 'kayfa ḥāluka ?', fr: 'Comment vas-tu ? (à un garçon)', note: 'À une fille : كَيْفَ حَالُكِ؟ (ḥāluki)', ic: '💬' },
    { id: 'k5', audio: 'audio/l06.mp3', ar: 'بِخَيْرٍ، الْحَمْدُ لِلَّهِ', tr: 'bi-khayrin, al-ḥamdu lillāh', fr: 'Bien, Dieu merci', note: 'La réponse habituelle', ic: '😊' },
    { id: 'k4f', audio: 'audio/l07.mp3', ar: 'كَيْفَ حَالُكِ؟', tr: 'kayfa ḥāluki ?', fr: 'Comment vas-tu ? (à une fille)', note: 'À un garçon : كَيْفَ حَالُكَ؟ (ḥāluka)', ic: '💬' },
    { id: 'k6', audio: 'audio/k6.mp3', ar: 'مَعَ السَّلَامَةِ', tr: 'maʿa s-salāma', fr: 'Au revoir', note: 'Mot à mot : avec la sécurité', ic: '🚶' }
  ],

  /* Écran 4 — l'exercice : 6 questions, 3 types.
     type 'choix'  : l'élève joue Adam et choisit la bonne réponse à Salma (type par défaut)
     type 'ecoute' : l'élève écoute Salma (texte caché) et choisit ce qu'elle a dit, en français
     type 'ordre'  : l'élève remet les mots dans l'ordre ; « mots » est écrit dans le BON ordre */
  exercice: [
    { type: 'choix', qui: 'salma', question: { audio: 'audio/l01.mp3', ar: 'السَّلَامُ عَلَيْكُمْ', tr: 'as-salāmu ʿalaykum', fr: 'Bonjour' }, cle: 'k1',
      choix: [ { ar: 'وَعَلَيْكُمُ السَّلَامُ', ic: '🕊️', ok: true, audio: 'audio/l02.mp3' },
               { ar: 'مَعَ السَّلَامَةِ', ic: '🚶' },
               { ar: 'بِخَيْرٍ', ic: '👍' } ],
      indice: 'Pour répondre au salut, on reprend « la paix » : « et sur vous la paix ».' },
    { type: 'ecoute', qui: 'salma', question: { audio: 'audio/l03.mp3', ar: 'مَا اسْمُكَ؟', tr: 'mā ismuka ?', fr: 'Comment t’appelles-tu ?' }, cle: 'k2',
      choix: [ { fr: 'Comment vas-tu ?', ic: '💬' },
               { fr: 'Comment t’appelles-tu ?', ic: '🏷️', ok: true },
               { fr: 'Au revoir', ic: '🚶' } ],
      indice: 'Écoute bien : tu entends « ism », le nom.' },
    { type: 'choix', qui: 'salma', question: { audio: 'audio/l03.mp3', ar: 'مَا اسْمُكَ؟', tr: 'mā ismuka ?', fr: 'Comment t’appelles-tu ?' }, cle: 'k3',
      choix: [ { ar: 'كَيْفَ حَالُكَ؟', ic: '💬' },
               { ar: 'اسْمِي آدَمُ', ic: '🏷️', ok: true, audio: 'audio/k3.mp3' },
               { ar: 'الْحَمْدُ لِلَّهِ', ic: '🤲' } ],
      indice: 'On te demande ton nom : commence par « اسْمِي », « mon nom ».' },
    { type: 'ecoute', qui: 'salma', question: { audio: 'audio/k4.mp3', ar: 'كَيْفَ حَالُكَ؟', tr: 'kayfa ḥāluka ?', fr: 'Comment vas-tu ?' }, cle: 'k4',
      choix: [ { fr: 'Comment vas-tu ?', ic: '💬', ok: true },
               { fr: 'Bonjour', ic: '👋' },
               { fr: 'Comment t’appelles-tu ?', ic: '🏷️' } ],
      indice: 'Écoute bien : tu entends « kayfa », comment, puis « ḥāl », l’état.' },
    { type: 'ordre', qui: 'salma', question: { audio: 'audio/k4.mp3', ar: 'كَيْفَ حَالُكَ؟', tr: 'kayfa ḥāluka ?', fr: 'Comment vas-tu ?' }, cle: 'k5',
      but: 'Réponds : « Bien, Dieu merci »', audio: 'audio/l06.mp3',
      mots: [ { ar: 'بِخَيْرٍ', tr: 'bi-khayrin', ic: '👍' },
              { ar: 'الْحَمْدُ', tr: 'al-ḥamdu', ic: '🤲' },
              { ar: 'لِلَّهِ', tr: 'lillāh', ic: '✨' } ],
      indice: 'Commence par « bien » : بِخَيْرٍ. Puis « la louange », puis « à Dieu ».' },
    { type: 'ordre', qui: 'salma', question: { audio: 'audio/l09.mp3', ar: 'مَعَ السَّلَامَةِ يَا آدَمُ', tr: 'maʿa s-salāma yā Ādam', fr: 'Au revoir, Adam !' }, cle: 'k6',
      but: 'Réponds : « Au revoir, Salma ! »', audio: 'audio/l10.mp3',
      mots: [ { ar: 'مَعَ', tr: 'maʿa', ic: '🤝' },
              { ar: 'السَّلَامَةِ', tr: 's-salāmati', ic: '🛡️' },
              { ar: 'يَا', tr: 'yā', ic: '📣' },
              { ar: 'سَلْمَى', tr: 'Salmā', ic: '👧' } ],
      indice: 'Comme Salma : « avec », « la sécurité », puis on appelle : يَا et le prénom.' }
  ]
};
