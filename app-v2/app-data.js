/* =====================================================================
   Noor — maquette de l'application complète
   Contenu de l'application (hors thème « La rencontre », qui est dans data.js).
   Tout est fictif : prénoms, âge, temps passé.
   Pour ajouter un thème à la liste : une ligne de plus dans « themes ».
   ===================================================================== */
window.NOOR = {
  /* Le nom de l'application et de son professeur : à changer ici seulement */
  marque: { nom: 'Noor', ar: 'نُور', prof: 'Oustad Kamal' },

  /* Ce que dit Oustad Kamal sur l'écran d'entrée (ms = durée d'affichage) */
  /* Scène 1 de l'accueil : « Bienvenue dans le monde de Noor ».
     Ce que dit Oustad Kamal, avec le moment (t, en secondes) où chaque phrase commence dans la vidéo. */
/* Oustad Kamal qui parle (scènes 2 et 3) : un petit fichier vidéo par phrase (clip), chargé d'avance */
  /* ACCUEIL V3 — scènes 1 et 2 : une seule vidéo (video/entree4.mp4). Kamal accueille, présente le village,
     puis emmène l'enfant au parc. t = seconde de la vidéo où la phrase s'affiche dans la bulle. */
  intro: [
    { t: 0,    txt: 'As-salāmu ʿalaykum !' },
    { t: 2.15, txt: 'Bienvenue dans {nom} !' },
    { t: 4.1,  txt: 'Moi, c’est Oustad Kamal.' },
    { t: 6.75, txt: 'Et si on apprenait à parler arabe ensemble ?' },
    { t: 10.0, txt: 'À l’école, au marché, en voyage…' },
    { t: 13.9, txt: 'Chaque endroit cache de nouveaux mots et des défis à relever !' },
    { t: 17.2, txt: 'Tiens, regarde… Salma et Adam sont au parc.' },
    { t: 21.15, txt: 'Allons les voir !' }
  ],
  /* Les lieux du village (nom arabe et français) et le moment où chacun s'allume. La place de chaque étiquette
     est dans themes[].pin (x %, y %). « cible » : le parc, qui s'allume seul avant le zoom vers la fontaine. */
  entree: { video: 'video/entree5.mp4', cta: 'C’est parti !', sous: 'Touche pour commencer',
    lieux: {
      ecole:     { ar: 'الْمَدْرَسَةُ', fr: 'L’école',    de: 10.1, pin: [10, 52] },
      marche:    { ar: 'السُّوقُ',     fr: 'Le marché',  de: 11.35, pin: [86, 49] },
      voyage:    { ar: 'الْمَطَارُ',    fr: 'L’aéroport', de: 12.65, pin: [84, 28.5] },
      vacances:  { ar: 'الشَّاطِئُ',    fr: 'La plage',   de: 14.0, pin: [11, 33] },
      hopital:   { ar: 'الْمُسْتَشْفَى', fr: 'L’hôpital',  de: 14.6, pin: [10, 42.5] },
      mosquee:   { ar: 'الْمَسْجِدُ',   fr: 'La mosquée', de: 15.2, pin: [86, 38] },
      famille:   { ar: 'الْبَيْتُ',     fr: 'La maison',  de: 15.8, pin: [84, 65] },
      rencontre: { ar: 'الْحَدِيقَةُ',   fr: 'Le parc',    de: 18.9, cible: true }
    },
    jusqua: 17.1, zoom: 22.6, pinParc: [11, 71] },

  /* Scène 2 de l'accueil : « Ma première conversation », dans le parc.
     Un fichier audio absent ne bloque rien : la scène continue sans cette voix. */
  conv: {
    /* la vidéo du dialogue et, pour chaque réplique, son début et sa fin en secondes */
    video: 'video/conv4.mp4',
    lignes: [
      { q: 'salma', t: [0.50, 2.10],  ar: 'السَّلَامُ عَلَيْكُمْ', tr: 'As-salāmu ʿalaykum', fr: 'Bonjour !' },
      { q: 'adam',  t: [2.75, 4.32],  ar: 'وَعَلَيْكُمُ السَّلَامُ', tr: 'Wa ʿalaykumu s-salām', fr: 'Bonjour à toi aussi !' },
      { q: 'salma', t: [3.70, 4.65],  ar: 'مَا اسْمُكَ؟', tr: 'Mā ismu<u>ka</u> ?', fr: 'Comment t’appelles-tu ? <em>(à un garçon)</em>' },
      { q: 'adam',  t: [5.50, 6.72],  ar: 'أَنَا اسْمِي آدَمُ', tr: 'Anā ismī Ādam', fr: 'Je m’appelle Adam.' },
      { q: 'adam',  t: [7.45, 9.26],  ar: 'وَأَنْتِ؟ مَا اسْمُكِ؟', tr: 'Wa anti ? Mā ismu<u>ki</u> ?', fr: 'Et toi ? Comment t’appelles-tu ? <em>(à une fille)</em>' },
      { q: 'salma', t: [9.70, 11.15], ar: 'أَنَا اسْمِي سَلْمَى', tr: 'Anā ismī Salmā', fr: 'Je m’appelle Salma.' }
    ],
    /* la première conversation s'arrête après « court » répliques (les deux salutations) ; la suite est dans la mission 1 */
    court: 2,
    /* une seule vidéo tournée d'un seul plan (aucun raccord) : les deux salutations, puis Salma se tourne vers l'enfant et pose la question
       (vid = début et fin de ce passage ; le panneau des réponses monte quand elle commence à parler),
       puis les deux enfants fêtent la bonne réponse (joie) */
    question: { txt: 'Et toi, comment dis-tu bonjour en arabe ?', vid: [5.0, 9.0], panneau: 5.5 },
    joie: [9.6, 14.3],
    reponses: [
      { ar: 'السَّلَامُ عَلَيْكُمْ', ligne: 0, ok: true },
      { ar: 'شُكْرًا', audio: 'audio/conv-shukran.mp3', lire: 'شكرا',
        corrige: { ar: 'شُكْرًا', txt: 'veut dire « merci ». Écoute encore comment Salma dit bonjour !', clip: 'video/k-merci.mp4' } }
    ],
    bravo:   { ar: 'أَحْسَنْتْ !', txt: 'Bravo ! Tu viens d’apprendre ta première expression en arabe ! Allez, on continue l’aventure !', clip: 'video/k-bravo2.mp4' },
    bravoApres: 2400, /* millisecondes après le début de la joie des enfants */
    presque: { txt: 'Presque ! Écoute encore une fois, tu vas y arriver !' },
    etoile: 'Ta première étoile de bienvenue',
    suite: 'Je continue l’aventure !'
  },

  /* Choix du compagnon (les six avatars) : retiré de la démonstration le 28/12, Salma et Adam accompagnent l'enfant.
     Mettre true pour le remettre : la scène « Choisis ton compagnon » revient entre le parc et la mission. */
  compagnon: false,

  /* Arrivée sur « Le chemin » après le parc (28/12) : Oustad Kamal présente le chemin des thèmes.
     ecranMission: true remet l'écran « Ma première mission » entre le parc et le chemin.
     aVenir : nombre de cases « à venir » dessinées après les thèmes connus, pour montrer que la liste n'est pas fermée. */
  ecranMission: false,
  chemin: { titre: 'Ton chemin', kamal: { txt: 'Voici ton chemin ! Plusieurs thèmes t’attendent. À toi de jouer !', clip: 'video/k-chemin.mp4' },
    aVenir: 2, aVenirTxt: 'D’autres thèmes à venir' },

  /* Écran « Ma première mission » (après le choix du compagnon) : la réussite de l'accueil est gardée,
     et le bouton ouvre la suite de la conversation (les prénoms), sans tout recommencer. */
  mission: { kick: 'Ma première mission', titre: 'Apprendre à me présenter',
    etapes: ['Je sais dire bonjour', 'Je découvre comment dire mon prénom', 'J’apprends à demander un prénom', 'Je relève mon premier défi'],
    sansEtoile: 'Je découvre comment dire bonjour',
    cta: 'Apprendre à me présenter', revoir: 'Revoir la scène du début', chemin: 'Voir tout le chemin', reprise: 0 },
  /* Scène 3 de l'accueil : « Choisis ton compagnon d'aventure ».
     Les voix d'Oustad Kamal ne sont pas encore enregistrées : sans fichier, le texte s'affiche seul. */
  choix: {
    kamal1: { txt: 'Maintenant, c’est à toi de choisir ! Qui va venir avec toi dans ton aventure ?', clip: 'video/k-choix1.mp4' },
    kamal2: { ar: 'بِسْمِ اللَّهِ', txt: 'Super ! Ton aventure commence maintenant ! Bismillah !', clip: 'video/k-choix2.mp4' },
    atouts: [
      { ic: '🗺️', titre: 'Mon parcours', txt: 'Explore 8 univers et apprends de nouveaux mots.' },
      { ic: '⭐', titre: 'Mes récompenses', txt: 'Gagne des étoiles et progresse chaque jour.' },
      { ic: '⚔️', titre: 'Mes défis en famille', txt: 'Défie tes parents et montre-leur ce que tu as appris !' }
    ],
    choisir: 'Je choisis', suite: 'Je commence mon aventure !'
  },

  eleve: { avatar: 'ibrahim', age: 8, serie: 3, minutesSemaine: 42 },

  /* Les avatars au choix de l'enfant (images dans assets/kid-<id>.webp). Le prénom affiché suit l'avatar choisi. */
  avatars: [
    { id: 'ines', nom: 'Inès' }, { id: 'aya', nom: 'Aya' }, { id: 'maryam', nom: 'Maryam' },
    { id: 'lina', nom: 'Lina' }, { id: 'bilal', nom: 'Bilal' }, { id: 'ibrahim', nom: 'Ibrahim' }
  ],

  /* Présentation de l'application (3 cartes) */
  presentation: [
    { img: 'salma-waving', video: 'video/pres-1.mp4', tempos: [2.6, 4.4, 5.8], qui: 'Salma', titre: 'Bienvenue dans Noor',
      texte: 'Ici, tu apprends l’arabe avec des dialogues de tous les jours.',
      points: [ ['💬', 'Des dialogues, pas des listes de mots'], ['🧒', 'Pensé pour les enfants'], ['👩‍🏫', 'Suivi par les parents et le professeur'] ] },
    { img: 'adam-thinking', video: 'video/pres-2.mp4', tempos: [2.2, 4.0, 5.5, 7.0], qui: 'Adam', titre: 'Tes objectifs',
      texte: 'À la fin de chaque thème, tu sais te débrouiller dans une vraie situation.',
      points: [ ['👂', 'Comprendre ce que tu entends'], ['🗣️', 'Le dire à ton tour'], ['📖', 'Le lire en arabe'], ['🤝', 'T’en servir dans une conversation'] ] },
    { img: 'salma-encouraging', video: 'video/pres-3.mp4', tempos: [6.2, 7.2, 8.3, 9.8, 11.0], qui: 'Salma', titre: 'Comment ça marche',
      texte: 'Chaque thème suit le même chemin, en 5 étapes.',
      points: [ ['🎬', 'La scène : tu écoutes le dialogue'], ['📚', 'Les mots clés'], ['🎧', 'Écouter et répéter'], ['🧩', 'L’exercice'], ['🏆', 'Le bilan : tes étoiles'] ] },
    { img: 'adam-celebrating', video: 'video/pres-4.mp4', tempos: [1.8, 2.6, 3.4, 4.2], qui: 'Adam', titre: 'Des points et des défis',
      texte: 'Plus tu avances, plus tu gagnes de points. Et tu peux même défier tes parents !',
      points: [ ['⭐', '10 points par étape terminée'], ['🎯', 'Un objectif de 20 points par jour'], ['🏅', 'Des récompenses à gagner'], ['⚔️', 'Le défi en famille : 6 questions avec tes parents'] ] }
  ],

  /* Les explications ouvertes par les boutons « ? » */
  aides: {
    points: { ic: '⭐', titre: 'Les points', texte: 'Tu gagnes des points chaque fois que tu travailles.',
      points: [ ['🎬', '<b>+10 points</b> : une étape terminée pour la première fois'], ['🎯', '<b>+5 points</b> : une bonne réponse du premier coup à l’exercice'],
                ['⚔️', '<b>+20 points</b> : ton premier défi gagné, puis +5 à chaque défi'], ['📈', '<b>100 points</b> : tu passes au niveau suivant'] ] },
    objectif: { ic: '🎯', titre: 'L’objectif du jour', texte: 'Un petit effort chaque jour vaut mieux qu’un gros effort une fois par semaine.',
      points: [ ['⭐', '<b>20 points par jour</b>, soit deux étapes : environ 5 minutes'], ['🔥', 'Les <b>jours d’affilée</b> comptent les jours où l’objectif est atteint'] ],
      note: 'Dans la maquette, les jours d’affilée sont un exemple.' },
    defi: { ic: '⚔️', titre: 'Le défi en famille', texte: 'Un défi, c’est 6 questions sur le thème. Il se joue en famille.',
      points: [ ['🎯', '<b>Tes parents te lancent un défi</b> : un nombre de bonnes réponses à atteindre'],
                ['📱', '<b>Tu défies ton parent</b> : il répond aux mêmes questions sur ton téléphone'],
                ['🧮', 'Le score : les bonnes réponses <b>du premier coup</b>'],
                ['⭐', '<b>+20 points</b> pour ton premier défi gagné, +5 pour un défi joué'],
                ['👥', 'Le défi entre amis arrivera plus tard'] ] },
    recompenses: { ic: '🏅', titre: 'Les récompenses', texte: 'Quatre médailles à gagner sur ce thème.' }
  },

  /* Les 5 étapes d'un thème (les mêmes pour tous les thèmes) */
  etapes: [
    { ic: '🎬', nom: 'La scène', sous: 'Salma et Adam se rencontrent' },
    { ic: '📚', nom: 'Les mots clés', sous: '7 expressions à découvrir' },
    { ic: '🎧', nom: 'Écouter et répéter', sous: 'Tu prononces à ton tour' },
    { ic: '🧩', nom: 'L’exercice', sous: '6 questions, 3 jeux' },
    { ic: '🏆', nom: 'Le bilan', sous: 'Tes étoiles et tes progrès' }
  ],

  /* Le chemin des thèmes. Seul le premier est développé dans la maquette. */
  themes: [
    { id: 'rencontre', lieu: [20, 67.5], pin: [17, 68], ic: '👋', fr: 'La rencontre', ar: 'اللِّقَاءُ',
      desc: 'Se dire bonjour, se présenter, tenir une conversation simple.' },
    { id: 'famille', lieu: [77, 62.5], pin: [80, 59], ic: '👨‍👩‍👧', fr: 'La famille', ar: 'الْعَائِلَةُ', bientot: true,
      desc: 'Présenter les personnes de ta famille.',
      buts: ['Présenter tes parents', 'Parler de tes frères et sœurs', 'Dire ton âge'] },
    { id: 'ecole', lieu: [21, 54], pin: [13, 50.5], ic: '🏫', fr: 'L’école', ar: 'الْمَدْرَسَةُ', bientot: true,
      desc: 'Ta première journée en classe.',
      buts: ['Nommer les affaires de ton cartable', 'Parler à ta maîtresse', 'Compter jusqu’à 10'] },
    { id: 'marche', lieu: [79, 52.5], pin: [80, 47.5], ic: '🛒', fr: 'Le marché', ar: 'السُّوقُ', bientot: true,
      desc: 'Faire les courses avec tes parents.',
      buts: ['Nommer les fruits et les légumes', 'Demander un prix', 'Dire merci et s’il te plaît'] },
    { id: 'hopital', lieu: [23, 44.5], pin: [27, 41.5], ic: '🏥', fr: 'L’hôpital', ar: 'الْمُسْتَشْفَى', bientot: true,
      desc: 'Une visite chez le docteur.',
      buts: ['Dire où tu as mal', 'Nommer les parties du corps', 'Comprendre le docteur'] },
    { id: 'mosquee', lieu: [78, 40.5], pin: [82, 36.5], ic: '🕌', fr: 'La mosquée', ar: 'الْمَسْجِدُ', bientot: true,
      desc: 'Une visite à la mosquée.',
      buts: ['Saluer en entrant', 'Nommer ce que tu vois', 'Les mots de la politesse'] },
    { id: 'vacances', lieu: [17, 37.5], pin: [13, 32.5], ic: '🏖️', fr: 'Les vacances', ar: 'الْعُطْلَةُ', bientot: true,
      desc: 'Raconter tes vacances.',
      buts: ['Parler de la mer et de la montagne', 'Dire le temps qu’il fait', 'Raconter ta journée'] },
    { id: 'voyage', lieu: [80, 32], pin: [80, 27], ic: '✈️', fr: 'Le voyage', ar: 'السَّفَرُ', bientot: true,
      desc: 'Un jour de voyage.',
      buts: ['À l’aéroport', 'Demander ton chemin', 'Les moyens de transport'] }
  ],


  /* Récompenses */
  badges: [
    { id: 'salut', ic: '👋', nom: 'Premier salut', comment: 'Regarder la scène en entier' },
    { id: 'oreille', ic: '🎧', nom: 'Bonne oreille', comment: 'Finir « Écouter et répéter »' },
    { id: 'sansfaute', ic: '🎯', nom: 'Sans faute', comment: 'Tout réussir du premier coup à l’exercice' },
    { id: 'defi', ic: '⚔️', nom: 'Champion du défi', comment: 'Gagner un défi' }
  ]
};
