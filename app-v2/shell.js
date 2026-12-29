/* =====================================================================
   Noor — maquette de l'application : entrée, présentation, accueil (chemin
   des thèmes), page du thème, progrès, espace parents, défi.
   La leçon elle-même (5 étapes) reste dans app.js.
   Rien n'est enregistré : recharger la page remet tout à zéro.
   ===================================================================== */
(function(){
const A=window.NOOR, $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const S={xp:0,done:new Set(),sum:null,bilan:false,duel:null,duelWon:false,gate:false,slide:0,etoile:false,son:true,choisi:false,view:'vEntree',avatar:A.eleve.avatar,pick:5,pass:false,fam:{cible:null,cibleOk:false,enfant:null,parent:null,tour:'enfant',gain:0,n:6}};
const TABS=['vAccueil','vProgres','vParents'];
/* Mode démonstration (…/index.html?demo=1) : rien n'est gardé sur l'appareil, et un petit onglet réservé
   au présentateur permet de sauter à une scène, de la rejouer ou de tout remettre à zéro. */
const DEMO=(()=>{try{return new URLSearchParams(location.search).get('demo')==='1';}catch(e){return false;}})();
/* maquette : chaque ouverture repart de zéro (rien n'est gardé d'une visite à l'autre), pour que chacun découvre tout depuis le début */
try{['noor-son','noor-avatar','noor-vu','noor-etoile'].forEach(k=>localStorage.removeItem(k));}catch(e){}
const garde=(k,v)=>{};
const lu=k=>null;
const img=n=>`assets/${n}.webp`;
const moi=()=>A.avatars.find(a=>a.id===S.avatar), adv=()=>A.avatars.find(a=>a.id===(S.avatar==='ines'?'lina':'ines'));
const niveau=()=>({n:1+Math.floor(S.xp/100),reste:S.xp%100});
const badgeOk=id=>id==='salut'?S.done.has(0):id==='oreille'?S.done.has(2):id==='sansfaute'?!!(S.sum&&S.sum.first===S.sum.nEx):S.duelWon;

function show(id){
  if(id!=='vEntree'){clearTimeout(introT);stopK();}
  cvRun++;try{speechSynthesis.cancel();}catch(e){}
  if(id!=='vConv'){const x=$('#cvV');if(x){try{x.pause();}catch(e){}}}
  if(id==='vAccueil')garde('noor-vu','1');
  S.view=id;$$('#shell .view').forEach(v=>v.classList.toggle('on',v.id===id));
  $('#tabs').classList.toggle('on',TABS.includes(id));
  $$('#tabs button').forEach(b=>b.classList.toggle('on',b.dataset.v===id));
  $('#shell').classList.toggle('sharp',id==='vEntree'||id==='vConv'||id==='vChoix'||id==='vMission');
  document.body.classList.remove('lesson');
  ({vEntree:rEntree,vConv:rConv,vChoix:rChoix,vPres:rPres,vMission:rMission,vAccueil:rAccueil,vTheme:rTheme,vProgres:rProgres,vParents:rParents,vDuel:rDuel})[id]();
  $('#'+id).scrollTop=0;
}
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2200);}
function openLesson(fn){document.body.classList.add('lesson');fn();}

/* ---------- 1. entrée : Oustad Kamal arrive par le chemin et présente l'application ----------
   Textes et positions des 8 lieux : app-data.js (intro, themes[].lieu). */
let introT=null,kAud=null;
function stopK(){if(kAud){try{kAud.pause();}catch(e){}kAud=null;}}
/* joue la phrase i ; done(true) à la fin de la voix, done(false) si pas de son (fichier absent ou son bloqué par le navigateur) */
function sayFile(src,done,btnSel){
  stopK();let fin=false;const end=ok=>{if(!fin){fin=true;done(ok);}};
  let a;try{a=new Audio(src);}catch(e){return end(false);}
  kAud=a;a.onended=()=>end(true);a.onerror=()=>end(false);
  const b=()=>btnSel?$(btnSel):null;
  const p=a.play();if(p&&p.then)p.then(()=>{if(b())b().hidden=true;}).catch(()=>{if(b()&&!a.error)b().hidden=false;end(false);});
}
function sayK(i,done){sayFile(`audio/kamal-${i+1}.mp3`,done,'#eSon');}
/* Oustad Kamal qui parle dans un bandeau : chaque phrase est un petit fichier vidéo (o.clip), chargé d'avance
   à l'ouverture de la scène pour qu'il démarre sans attendre. Son coupé : il s'anime quand même, en muet.
   Vidéo absente ou refusée : done(false) et l'appelant retombe sur le fichier audio s'il existe. */
const KFACE=(pose,clips)=>`<span class="kface"><img src="${img(pose)}" alt="">${(clips||[]).filter(Boolean).map(c=>`<video data-k="${c}" src="${c}" playsinline preload="auto"></video>`).join('')}</span>`;
const kVid=(host,o)=>host&&o&&o.clip?host.querySelector(`video[data-k="${o.clip}"]`):null;
function kParle(host,o,done){
  stopK();const v=kVid(host,o);let fin=false;
  const end=ok=>{if(fin)return;fin=true;if(v){v.ontimeupdate=null;v.onended=null;v.onerror=null;try{v.pause();}catch(e){}v.classList.remove('cur');}if(host)host.classList.remove('live');done(ok);};
  if(!v||v.error)return end(false);
  kAud=v;v.muted=!S.son;try{v.currentTime=0;}catch(e){}
  v.ontimeupdate=()=>{if(kAud!==v)end(true);};
  v.onended=()=>end(true);v.onerror=()=>end(false);
  const go=()=>{host.querySelectorAll('video').forEach(x=>x.classList.toggle('cur',x===v));host.classList.add('live');};
  const q=v.play();
  if(q&&q.then)q.then(go).catch(()=>{if(!v.muted){v.muted=true;const r=v.play();if(r&&r.then)r.then(go).catch(()=>end(false));else go();}else end(false);});else go();
}
/* à appeler dans un geste de l'enfant : autorise cette phrase de Kamal à être dite un peu plus tard (iPhone) */
function kPret(host,o){const v=kVid(host,o);if(!v||!S.son||!v.paused)return;try{v.muted=false;const q=v.play();if(q&&q.then)q.then(()=>{if(kAud!==v){v.pause();try{v.currentTime=0;}catch(e){}}}).catch(()=>{});}catch(e){}}
const LOGO=`<img class="lg" src="assets/logo-sabirine-provisoire.png" alt="">`;
let walkT=0,poseT=0;
/* Scènes 1 et 2 de l'accueil V3 : une seule vidéo en plein écran. Kamal accueille (bulle au-dessus de lui),
   présente le village (les lieux s'allument), puis on zoome vers la fontaine pour arriver au parc.
   Un seul bouton au départ : il active le son et lance la vidéo depuis le début. */
function rEntree(){
  clearTimeout(introT);clearTimeout(walkT);stopK();
  const V=$('#vEntree'),M=A.marque,I=A.intro,E=A.entree,run=++cvRun;let cur=-1,parti=false,lance=false;
  const vif=()=>run===cvRun&&S.view==='vEntree';
  const pos=p=>`left:clamp(calc(50% - 50vw + 46px),${p[0]}%,calc(50% + 50vw - 46px));top:${p[1]}%`;
  V.className='view on v3';
  V.innerHTML=`<div class="e-blur"></div>
    <div class="n-stage" id="eS"><video class="n-vid" id="eV" src="${E.video}" poster="${E.video.replace('.mp4','.jpg')}" playsinline preload="auto"></video>
      ${A.themes.map(t=>{const l=E.lieux[t.id];return l?`<button class="pin2 ${l.cible?'cible':''}" data-id="${t.id}" data-ar="${l.ar}" style="${pos(l.cible?E.pinParc:(l.pin||t.pin||t.lieu))}"><b class="ar">${l.ar}</b><span>${l.fr}</span></button>`:'';}).join('')}
      <div class="n-bub" id="eBub"><p id="eTxt"></p></div>
      <div class="n-start" id="eStart"><button class="e-cta" id="eGo">${E.cta} <span>→</span></button><small>${E.sous}</small></div></div>
    <header class="n-top"><div class="n-logo">${LOGO}<b>${M.nom}</b><span class="ar">${M.ar}</span></div>
      <button id="eSon" class="n-ic" aria-label="Son">${S.son?'🔊':'🔇'}</button><button id="eSkip" class="n-skip">Passer ›</button></header>
    <div class="n-mq">Maquette · données fictives · rien n’est enregistré en ligne</div>`;
  const v=$('#eV');
  function etat(t){
    let i=0;I.forEach((p,k)=>{if(t>=p.t)i=k;});
    if(i!==cur){cur=i;const x=$('#eTxt');x.textContent=I[i].txt.replace('{nom}',M.nom);x.classList.remove('in');void x.offsetWidth;x.classList.add('in');}
    $$('#eS .pin2').forEach(p=>{const l=E.lieux[p.dataset.id];
      const on=l.cible?t>=l.de:(t>=l.de&&t<E.jusqua);p.classList.toggle('on',on);p.classList.toggle('hot',!l.cible&&t>=l.de&&t<l.de+1.1);});
    if(t>=E.zoom)part();
  }
  /* la fin : on avance vers la fontaine, puis on arrive dans le parc */
  function part(){if(parti||!vif())return;parti=true;V.classList.add('zoom');walkT=setTimeout(()=>{if(vif()){stopK();S.vPorte=v;show('vConv');}},900);}
  v.ontimeupdate=()=>{if(vif()&&lance&&!parti)etat(v.currentTime);};
  v.onended=()=>part();
  v.onerror=()=>{if(lance)part();};
  $('#eGo').onclick=()=>{if(lance)return;lance=true;V.classList.add('joue');
    kAud=v;v.muted=!S.son;try{v.currentTime=0;}catch(e){}etat(0);
    const q=v.play();if(q&&q.then)q.catch(()=>{v.muted=true;v.play().catch(()=>part());});};
  $('#eSkip').onclick=()=>{parti=true;stopK();
    try{v.pause();v.src=A.conv.video;v.muted=!S.son;const q=v.play();if(q&&q.then)q.catch(()=>{});}catch(e){}
    S.vPorte=v;show('vConv');};
  $('#eSon').onclick=()=>{S.son=!S.son;garde('noor-son',S.son?'1':'0');$('#eSon').textContent=S.son?'🔊':'🔇';v.muted=!S.son;};
  $$('#eS .pin2').forEach(p=>p.onclick=()=>{if(!S.son||!window.speechSynthesis)return;
    try{const u=new SpeechSynthesisUtterance(p.dataset.ar);u.lang='ar-SA';u.rate=.8;speechSynthesis.cancel();speechSynthesis.speak(u);}catch(e){}});
}

/* ---------- 2. « Ma première conversation » : Salma et Adam se saluent dans le parc,
   puis l'enfant répond à une question. Textes et voix : app-data.js (conv). ---------- */
let cvRun=0;
/* le son est actif d'office à chaque ouverture ; le bouton 🔊 permet de le couper pendant la visite */
if(lu('noor-etoile')==='1')S.etoile=true;
{const av=lu('noor-avatar');if(av&&A.avatars.some(a=>a.id===av)){S.avatar=av;S.choisi=true;}}
function ding(ok){
  if(!S.son)return;
  try{const C=window.AudioContext||window.webkitAudioContext,c=ding.c||(ding.c=new C()),t=c.currentTime;
    (ok?[523,659,784,1047]:[330,262]).forEach((f,i)=>{const o=c.createOscillator(),g=c.createGain();o.type=ok?'triangle':'sine';o.frequency.value=f;
      g.gain.setValueAtTime(0,t+i*.11);g.gain.linearRampToValueAtTime(.16,t+i*.11+.02);g.gain.exponentialRampToValueAtTime(.001,t+i*.11+.4);
      o.connect(g);g.connect(c.destination);o.start(t+i*.11);o.stop(t+i*.11+.45);});}catch(e){}
}
function rConv(){
  const C=A.conv,L=C.lignes,V=$('#vConv'),run=++cvRun;let fini=false,mode='film',segFin=0,segDone=null,curL=-2;
  const NB=C.court||L.length,FIN=NB<L.length?L[NB-1].t[1]+.35:1e9;
  const vif=()=>run===cvRun&&S.view==='vConv';
  const apres=(ms,fn)=>setTimeout(()=>{if(vif())fn();},ms);
  /* une voix à la fois ; si le son est coupé ou le fichier absent, on continue après un court délai */
  const dit=(o,suite,attente)=>{
    let fait=false;const fin=()=>{if(!fait){fait=true;if(vif()&&suite)suite();}};
    if(o.clip)return kParle($('#cvK .kface'),o,ok=>{if(ok)return apres(300,fin);ancien();});
    ancien();
    function ancien(){
    if(!S.son||!o.audio){stopK();return apres(attente||1500,fin);}
    sayFile(o.audio,ok=>{
      if(ok)return apres(350,fin);
      if(o.lire&&window.speechSynthesis){try{const u=new SpeechSynthesisUtterance(o.lire);u.lang='ar-SA';u.rate=.8;speechSynthesis.cancel();speechSynthesis.speak(u);}catch(e){}}
      apres(attente||1500,fin);});}
  };
  V.className='view on';
  V.innerHTML=`<div class="cv-bg"></div>
    <div class="cv-vs" id="cvVs"><video id="cvV" src="${C.video}" poster="${C.video.replace('.mp4','.jpg')}" playsinline preload="auto"></video>
      ${L.slice(0,NB).map((l,i)=>`<button class="bub ${l.q}" data-i="${i}" aria-label="Réécouter"><b class="ar">${l.ar}</b><i>${l.tr}</i><span>${l.fr}</span></button>`).join('')}
      <div class="cv-stars" id="cvSt"></div></div>
    <div class="cv-top"><span class="cv-t">Au parc</span><span class="cv-cnt" id="cvCnt">⭐ <b>${S.etoile?1:0}</b></span><button id="cvSon" aria-label="Son">${S.son?'🔊':'🔇'}</button><button id="cvSkip">Passer ›</button></div>
    <div class="cv-kamal" id="cvK">${KFACE('kamal-waving',[C.bravo.clip].concat(C.reponses.map(r=>r.corrige&&r.corrige.clip)))}<div class="kb"><span class="kick">${A.marque.prof}</span><p id="cvKt"></p></div></div>
    <div class="cv-panel" id="cvP"></div>`;
  let v=$('#cvV');
  if(S.vPorte){const p=S.vPorte;S.vPorte=null;
    try{p.pause();}catch(e){}p.ontimeupdate=p.onended=p.onerror=null;if(kAud===p)kAud=null;
    if(p.getAttribute('src')!==C.video)p.src=C.video;
    p.poster=C.video.replace('.mp4','.jpg');p.id='cvV';p.className='';v.replaceWith(p);v=p;}
  v.muted=!S.son;
  const bulle=i=>{if(i===curL)return;curL=i;$$('#cvVs .bub').forEach((b,k)=>b.classList.toggle('on',k===i));};
  const kamal=(o,ms)=>{const k=$('#cvK');$('#cvKt').innerHTML=(o.ar?`<b class="ar">${o.ar}</b> `:'')+o.txt;k.classList.add('on');clearTimeout(kamal.t);if(ms)kamal.t=apres(ms,()=>k.classList.remove('on'));};
  /* la vidéo mène la scène : la bulle de la réplique en cours s'affiche au-dessus de l'enfant qui parle */
  v.ontimeupdate=()=>{if(!vif())return;const t=v.currentTime;
    if(mode==='seg'){if(t>=segFin){v.pause();mode='pause';const d=segDone;segDone=null;if(d)d();}return;}
    if(mode==='film'){const Q=C.question;
      if(Q.vid){ /* enchaîné : le panneau monte pendant que Salma pose sa question, la vidéo s'arrête à la fin de sa phrase */
        if(t>=Q.panneau&&!V.classList.contains('q'))question(true);
        if(t>=Q.vid[1]){v.pause();mode='pause';return;}
      }else if(t>=FIN){v.pause();mode='pause';apres(250,question);return;}
      let i=-1;L.forEach((l,k)=>{if(k<NB&&t>=l.t[0]-.15&&t<l.t[1]+.45)i=k;});bulle(i);}};
  v.onended=()=>{if(!vif())return;if(mode==='film'){mode='pause';apres(350,question);}else if(mode==='seg'){mode='pause';const d=segDone;segDone=null;if(d)d();}};
  v.onerror=()=>{if(vif()&&mode==='film'){mode='pause';question();}};
  /* un saut dans la vidéo se fait en fondu, pour éviter une coupure brusque */
  const fondu=()=>{const e=$('#cvVs');e.classList.remove('saut');void e.offsetWidth;e.classList.add('saut');};
  /* rejoue une seule réplique de la vidéo (pour réécouter, ou après une erreur) */
  const seg=(i,done)=>{const l=L[i];stopK();try{speechSynthesis.cancel();}catch(e){}
    mode='seg';segFin=l.t[1]+.1;segDone=()=>apres(250,()=>{if(done)done();});bulle(i);v.muted=!S.son;fondu();
    try{v.currentTime=Math.max(0,l.t[0]-.12);}catch(e){}
    const q=v.play();if(q&&q.then)q.catch(()=>{mode='pause';segDone=null;if(done)done();});};
  /* joue un passage [début, fin] de la vidéo (la question de Salma, la joie des enfants) */
  const passage=(t,done)=>{stopK();try{speechSynthesis.cancel();}catch(e){}
    mode='seg';segFin=t[1];segDone=()=>{if(done)done();};bulle(-1);v.muted=!S.son;fondu();
    try{v.currentTime=t[0];}catch(e){}
    const q=v.play();if(q&&q.then)q.catch(()=>{mode='pause';segDone=null;if(done)done();});};
  const film=()=>{fini=false;stopK();V.classList.remove('q','win');$('#cvP').classList.remove('on');$('#cvK').classList.remove('on');$('#cvSt').innerHTML='';
    mode='film';bulle(-1);try{v.currentTime=0;}catch(e){}lance(S.son);};
  function lance(son){v.muted=!son;const q=v.play();
    if(q&&q.then)q.catch(()=>{if(son){$('#cvSon').classList.add('alerte');$('#cvSon').textContent='🔇 Activer le son';lance(false);}else{mode='pause';question();}});}
  function question(enchaine){
    if(!enchaine)mode='pause';bulle(-1);V.classList.add('q');
    $('#cvP').innerHTML=`<div class="cv-q"><img src="${img('salma-talking')}" alt=""><p><span class="kick">Salma te demande</span>${C.question.txt}</p></div>
      <div class="cv-ans">${C.reponses.map((r,i)=>`<div class="acol"><button class="lis" data-i="${i}">🔊 Écouter</button><button class="ans" data-i="${i}"><b class="ar">${r.ar}</b><small>Je choisis</small></button></div>`).join('')}</div>
      <button class="cv-re" id="cvRe">↻ Revoir la conversation</button>`;
    $('#cvP').classList.add('on');
    if(!enchaine){if(C.question.vid)passage(C.question.vid);else dit(C.question,null,10);}
    $('#cvRe').onclick=film;
    $$('#cvP .lis').forEach(b=>b.onclick=()=>{const r=C.reponses[+b.dataset.i],fin=()=>{b.classList.remove('on');bulle(-1);};b.classList.add('on');
      if(r.ligne!=null)seg(r.ligne,fin);else{try{v.pause();}catch(e){}mode='pause';dit(r,fin,1200);}});
    $$('#cvP .ans').forEach(c=>c.onclick=()=>{if(fini)return;const r=C.reponses[+c.dataset.i];if(r.ok)kPret($('#cvK .kface'),C.bravo);r.ok?gagne(c):rate(c);});
  }
  /* erreur : Kamal explique le mot choisi, puis on réécoute Salma */
  function rate(c){
    c.classList.remove('no');void c.offsetWidth;c.classList.add('no');ding(false);
    try{v.pause();}catch(e){}mode='pause';segDone=null;
    const m=C.reponses[+c.dataset.i].corrige||C.presque;
    kamal(m,8200);
    dit(m,()=>{$('#cvK').classList.remove('on');seg(0,()=>bulle(-1));},1700);
  }
  function gagne(c){
    fini=true;S.etoile=true;garde('noor-etoile','1');c.classList.add('yes');
    /* un ancien message d'erreur disparaît tout de suite */
    clearTimeout(kamal.t);$('#cvK').classList.remove('on');stopK();$$('#cvP .ans').forEach(x=>x.classList.remove('no'));
    apres(900,()=>{const n=$('#cvCnt');if(n){n.querySelector('b').textContent='1';n.classList.add('pop');}});$$('#cvP .ans').forEach(x=>{if(x!==c)x.classList.add('out');});
    V.classList.add('win');ding(true);
    $('#cvSt').innerHTML=Array.from({length:14},(_,i)=>`<i style="--x:${Math.round(Math.cos(i/14*6.283)*(70+i%3*28))}px;--y:${Math.round(Math.sin(i/14*6.283)*(60+i%4*22))-40}px;--d:${(i%5*.06).toFixed(2)}s">${i%3?'⭐':'✨'}</i>`).join('');
    /* Salma et Adam fêtent la bonne réponse, puis Oustad Kamal félicite */
    const bravo=()=>{bulle(-1);
      /* un iPhone ne joue qu'une vidéo sonore à la fois : on coupe le son des enfants quand Kamal parle, et la vidéo continue */
      v.muted=true;const tenir=()=>{if(mode==='seg'&&v.paused&&v.currentTime<segFin-.2){v.muted=true;const q=v.play();if(q&&q.then)q.catch(()=>{});}};
      kamal(C.bravo);dit(C.bravo,null,10);[150,450,900].forEach(ms=>apres(ms,tenir));};
    /* Kamal félicite pendant que les enfants fêtent encore, juste après leurs cris de joie */
    if(C.joie){apres(350,()=>passage(C.joie,null));apres(350+(C.bravoApres||2400),bravo);}
    else apres(450,()=>seg(1,bravo));
    apres(1300,()=>{$('#cvP').innerHTML=`<div class="cv-rew"><span class="st">⭐</span><div><span class="kick">Récompense</span><b>${C.etoile}</b></div></div>
      <button class="e-cta" id="cvGo">${C.suite} <span>→</span></button>`;$('#cvGo').onclick=suite;});
  }
  const suite=()=>{stopK();try{v.pause();}catch(e){}S.arrive=true;show(A.compagnon?'vChoix':SUITE);};
  $('#cvSkip').onclick=suite;
  $('#cvSon').onclick=()=>{const b=$('#cvSon'),bloque=b.classList.contains('alerte');S.son=bloque?true:!S.son;b.classList.remove('alerte');
    garde('noor-son',S.son?'1':'0');b.textContent=S.son?'🔊':'🔇';v.muted=!S.son;
    if(!S.son){stopK();try{speechSynthesis.cancel();}catch(e){}}else if(bloque&&mode==='film'){try{v.currentTime=0;}catch(e){}v.play().catch(()=>{});}};
  $$('#cvVs .bub').forEach(b=>b.onclick=()=>{if(mode!=='film')seg(+b.dataset.i,()=>bulle(-1));});
  apres(900,()=>lance(S.son));
}

/* ---------- 3. « Choisis ton compagnon d'aventure » : les 6 avatars dans un carrousel,
   puis les trois atouts de l'application et le départ. Textes : app-data.js (choix). ---------- */
function rChoix(){
  const C=A.choix,AV=A.avatars,V=$('#vChoix'),run=++cvRun;let valide=false;
  let sel=S.choisi?Math.max(0,AV.findIndex(a=>a.id===S.avatar)):2;
  const vif=()=>run===cvRun&&S.view==='vChoix';
  const apres=(ms,fn)=>setTimeout(()=>{if(vif())fn();},ms);
  const kamal=o=>{const p=$('#chKt');p.innerHTML=(o.ar?`<b class="ar">${o.ar}</b> `:'')+o.txt;p.classList.remove('in');void p.offsetWidth;p.classList.add('in');
    if(o.clip)kParle($('#vChoix .kface'),o,ok=>{if(!ok&&vif()&&S.son&&o.audio)sayFile(o.audio,()=>{});});
    else if(S.son&&o.audio)sayFile(o.audio,()=>{});else stopK();};
  V.className='view on';
  V.innerHTML=`<div class="ch-bg"></div>
    <div class="cv-top"><span class="cv-t">Mon compagnon d’aventure</span><button id="chSkip">Passer ›</button></div>
    <div class="ch-kamal">${KFACE('kamal-inviting',[C.kamal1.clip,C.kamal2.clip])}<div class="kb"><span class="kick">${A.marque.prof}</span><p id="chKt"></p></div></div>
    <div class="ch-zone"><button class="ch-ar g" id="chPrev" aria-label="Avatar précédent">‹</button><button class="ch-ar d" id="chNext" aria-label="Avatar suivant">›</button>
      <div class="ch-car" id="chCar">${AV.map((a,i)=>`<button class="ch-av" data-i="${i}"><span class="ok">✓</span><img src="${img('kid-'+a.id)}" alt=""><b>${a.nom}</b></button>`).join('')}</div>
      <div class="cv-stars" id="chSt"></div></div>
    <div class="ch-dots" id="chD">${AV.map(()=>'<i></i>').join('')}</div>
    <div class="ch-atouts" id="chA">${C.atouts.map(x=>`<div class="ch-at"><span class="ic">${x.ic}</span><div><b>${x.titre}</b><span>${x.txt}</span></div></div>`).join('')}</div>
    <div class="ch-foot"><button class="e-cta" id="chGo"></button><button class="skip" id="chBack" hidden>↺ Changer de compagnon</button></div>`;
  const car=$('#chCar'),W=()=>car.querySelector('.ch-av').offsetWidth||150;
  const marque=()=>{$$('#chCar .ch-av').forEach((b,k)=>b.classList.toggle('on',k===sel));$$('#chD i').forEach((d,k)=>d.classList.toggle('on',k===sel));
    if(!valide)$('#chGo').innerHTML=`${C.choisir} ${AV[sel].nom} <span>✓</span>`;};
  const va=(i,doux)=>{sel=Math.max(0,Math.min(AV.length-1,i));marque();try{car.scrollTo({left:sel*W(),behavior:doux?'smooth':'auto'});}catch(e){car.scrollLeft=sel*W();}};
  let defile=0;
  car.onscroll=()=>{if(valide)return;clearTimeout(defile);defile=setTimeout(()=>{const i=Math.max(0,Math.min(AV.length-1,Math.round(car.scrollLeft/W())));if(i!==sel){sel=i;marque();}},70);};
  $$('#chCar .ch-av').forEach(b=>b.onclick=()=>{if(!valide)va(+b.dataset.i,true);});
  $('#chPrev').onclick=()=>{if(!valide)va(sel-1,true);};$('#chNext').onclick=()=>{if(!valide)va(sel+1,true);};
  function valider(){
    valide=true;S.avatar=AV[sel].id;S.choisi=true;garde('noor-avatar',S.avatar);
    va(sel,true);V.classList.add('ok');ding(true);
    $('#chSt').innerHTML=Array.from({length:12},(_,i)=>`<i style="--x:${Math.round(Math.cos(i/12*6.283)*(80+i%3*26))}px;--y:${Math.round(Math.sin(i/12*6.283)*(70+i%4*20))-30}px;--d:${(i%5*.06).toFixed(2)}s">${i%3?'⭐':'✨'}</i>`).join('');
    kamal(C.kamal2);$('#chBack').hidden=false;
    $$('#chA .ch-at').forEach((x,i)=>apres(450+i*600,()=>x.classList.add('on')));
    $('#chGo').innerHTML=`${C.suite} <span>→</span>`;
    apres(450+C.atouts.length*600,()=>$('#chGo').classList.add('pret'));
  }
  $('#chGo').onclick=()=>{if(!valide)valider();else{stopK();show(SUITE);}};
  $('#chBack').onclick=()=>{valide=false;V.classList.remove('ok');$('#chBack').hidden=true;$('#chSt').innerHTML='';$('#chGo').classList.remove('pret');
    $$('#chA .ch-at').forEach(x=>x.classList.remove('on'));kamal(C.kamal1);marque();};
  $('#chSkip').onclick=()=>{stopK();show(SUITE);};
  marque();kamal(C.kamal1);requestAnimationFrame(()=>va(sel,false));
}

/* ---------- 4. présentation (les 4 cartes, rangée dans l'espace parents) ---------- */
function rPres(){
  clearTimeout(introT);clearInterval(poseT);
  const me=S.slide,p=A.presentation[me],last=me===A.presentation.length-1;
  $('#vPres').innerHTML=`<div class="col">
    <div class="slide">${p.video?`<video class="pimg pvid" src="${p.video}" poster="${p.video.replace('.mp4','.jpg')}" playsinline preload="auto"></video>`:`<img class="pimg talk" src="${img(p.img)}" alt="">`}<span class="pwho">${p.qui}</span><h2>${p.titre}</h2><p>${p.texte}</p>
      <ul class="pts">${p.points.map((x,i)=>`<li style="--d:${(p.tempos?p.tempos[i]:1.1+i*.95).toFixed(2)}s"><span>${x[0]}</span>${x[1]}</li>`).join('')}</ul></div>
    <div class="dots2">${A.presentation.map((x,i)=>`<i class="${i===me?'on':''}"></i>`).join('')}</div>
    <button class="btn ${last?'coral':''}" id="pNext">${last?'C’EST PARTI !':'SUIVANT'}</button>
    ${last?'':'<button class="skip" id="pSkip">Passer la présentation</button>'}</div>`;
  const who=p.img.split('-')[0],poses=[...new Set([p.img,who+'-talking',who+'-encouraging',who+'-waving'])];
  poses.forEach(x=>{new Image().src=img(x);});let pi=0;
  if(!p.video)poseT=setInterval(()=>{const im=$('#vPres .pimg');if(S.view!=='vPres'||S.slide!==me||!im)return clearInterval(poseT);
    pi=(pi+1)%poses.length;im.src=img(poses[pi]);im.classList.remove('swap');void im.offsetWidth;im.classList.add('swap');},1500);
  const calme=()=>{clearInterval(poseT);const im=$('#vPres .pimg');if(im&&S.view==='vPres'&&S.slide===me){im.classList.remove('talk','swap');if(!p.video)im.src=img(p.img);}};
  const suite=()=>{clearTimeout(introT);clearInterval(poseT);stopK();if(last)show('vAccueil');else{S.slide++;rPres();$('#vPres').scrollTop=0;}};
  $('#pNext').onclick=suite;
  if(!last)$('#pSkip').onclick=()=>{clearTimeout(introT);clearInterval(poseT);stopK();show('vAccueil');};
  /* la voix du personnage (ou sa vidéo) ; à la fin, la carte suivante arrive toute seule */
  const dire=p.video?done=>{stopK();const v=$('#vPres .pvid');let fin=false;const end=ok=>{if(!fin){fin=true;done(ok);}};
      kAud=v;v.onended=()=>end(true);v.onerror=()=>end(false);v.onclick=()=>{if(v.paused)v.play().catch(()=>{});};
      const q=v.play();if(q&&q.then)q.catch(()=>end(false));}
    :done=>sayFile(`audio/pres-${me+1}.mp3`,done);
  dire(ok=>{
    if(S.view!=='vPres'||S.slide!==me)return;
    if(!ok){introT=setTimeout(()=>{calme();if(last&&$('#pNext'))$('#pNext').classList.add('pulse');},7000);return;}
    calme();
    if(last){$('#pNext').classList.add('pulse');return;}
    introT=setTimeout(()=>{if(S.view==='vPres'&&S.slide===me)suite();},1500);
  });
}

/* après le parc (ou le choix du compagnon) : l'écran de mission s'il est activé, sinon le chemin des thèmes */
const SUITE=A.ecranMission?'vMission':'vAccueil';
/* ---------- « Ma première mission » : on retrouve le village, avec le compagnon choisi et l'étoile gagnée.
   La réussite de l'accueil est gardée : le bouton ouvre la suite de la conversation (les prénoms). ---------- */
const debut=()=>S.etoile&&!S.done.has(0)?(A.mission.reprise||0):0;
function rMission(){
  const M=A.mission,V=$('#vMission'),ok=S.etoile;
  garde('noor-vu','1');
  V.className='view on';
  V.innerHTML=`<div class="m-bg"></div>
    <header class="n-top"><div class="n-logo">${LOGO}<b>${A.marque.nom}</b><span class="ar">${A.marque.ar}</span></div><span class="cv-cnt ${ok?'pop':''}">⭐ <b>${ok?1:0}</b></span></header>
    ${A.compagnon?`<div class="m-who"><img src="${img('kid-'+S.avatar)}" alt=""><span>${moi().nom}</span></div>`:`<div class="m-who duo"><div><img src="${img('salma-waving')}" alt=""><img src="${img('adam-waving')}" alt=""></div><span>Salma et Adam</span></div>`}
    <div class="m-card"><span class="kick">${M.kick}</span><h2>${M.titre}</h2>
      <ul class="m-list">${M.etapes.map((e,i)=>`<li class="${i===0&&ok?'ok':i===(ok?1:0)?'now':''}">${i===0&&!ok?M.sansEtoile:e}</li>`).join('')}</ul>
      <button class="e-cta" id="mGo">${M.cta} <span>→</span></button>
      <div class="m-links"><button id="mRe">↻ ${M.revoir}</button><button id="mAll">${M.chemin} ›</button></div></div>`;
  $('#mGo').onclick=()=>openLesson(()=>Lesson.start(0,debut()));
  $('#mRe').onclick=()=>show('vEntree');
  $('#mAll').onclick=()=>show('vAccueil');
}

/* ---------- 3. accueil : le cours en cours, l'objectif du jour, puis le sommaire des thèmes ---------- */
const OFF=[36,88,56,0,-60,-88,-36,24], OBJ=20;
/* l'étoile de bienvenue compte déjà un peu : on n'affiche pas 0 % après l'accueil */
const pct=()=>Math.round((S.done.size+(S.etoile&&!S.done.has(0)?.4:0))/5*100);
function rAccueil(){
  const n=S.done.size,t=A.themes[0],next=[0,1,2,3,4].find(i=>!S.done.has(i)),fin=next===undefined;
  const mot=window.THEME.cles[0],fait=Math.min(S.xp,OBJ);
  const CH=A.chemin,arrive=S.arrive;S.arrive=false;
  $('#vAccueil').innerHTML=`<div class="col">
    <header class="hd"><button class="logo-s" id="hLogo">${LOGO}<b>${A.marque.nom}</b></button>
      <div class="chips"><span class="chipx">🔥 ${A.eleve.serie}</span><button class="chipx hq-chip" data-h="points" aria-label="Comment gagner des points">⭐ ${S.xp} points <em>?</em></button><button class="info" id="hInfo" aria-label="Revoir la présentation">i</button></div></header>
    <div class="ak" id="aK">${KFACE('kamal-waving',[CH.kamal.clip])}<div><span class="kick">Oustad Kamal</span><p>${CH.kamal.txt}</p></div></div>
    <h2 class="sec">${CH.titre}</h2>
    <div class="path" id="path"><svg id="pathSvg" aria-hidden="true"></svg>
      ${A.themes.map((t,i)=>{const open=!t.bientot,x=OFF[i%OFF.length];
        return `<button class="node ${open?'open':'lock'} ${x>=0?'lab-l':'lab-r'}" style="--x:${x}px" data-id="${t.id}">
          <span class="medal"><span class="em">${t.ic}</span>${open?`<span class="ring">${pct()} %</span>`:'<span class="lk">🔒</span>'}</span>
          <span class="lab"><span class="ar">${t.ar}</span><b>${t.fr}</b><i>${open?(n===5?'Terminé ✓':n?'Continuer':S.etoile?'Continuer':'Commencer'):'Bientôt'}</i></span></button>`;}).join('')}
      ${Array.from({length:CH.aVenir||0},(_,k)=>{const x=OFF[(A.themes.length+k)%OFF.length];return `<div class="node lock vide ${x>=0?'lab-l':'lab-r'}" style="--x:${x}px"><span class="medal"><span class="em">…</span></span>${k===0?`<span class="lab"><b>${CH.aVenirTxt}</b></span>`:''}</div>`;}).join('')}
      <img class="path-char" src="${img('adam-waving')}" alt="">
    </div>
    <section class="hero"><div class="htx"><span class="kick">Thème 1 · ${fin?'terminé':'en cours'}</span><h1>${t.fr}</h1><span class="ar">${t.ar}</span>
      <div class="hbar"><i style="width:${pct()}%"></i></div><small>${S.etoile&&!n?'Bonjour appris · ':''}${n} étape${n>1?'s':''} sur 5 · ${pct()} %</small>${S.etoile?'<span class="bienv">🌟 Étoile de bienvenue</span>':''}</div>
      ${A.compagnon?`<button class="hav" id="hAv" aria-label="Changer d’avatar"><img src="${img('kid-'+S.avatar)}" alt=""><span>${moi().nom} · changer</span></button>`:`<div class="hav duo"><div><img src="${img('salma-waving')}" alt=""><img src="${img('adam-waving')}" alt=""></div><span>Salma et Adam</span></div>`}</section>
    ${S.fam.cible&&!S.fam.cibleOk?`<button class="card2 fdefi" id="aDefi"><span class="dic">🎯</span><div><span class="kick">Défi de tes parents <span class="hq" data-h="defi" role="button" aria-label="Les règles du défi">?</span></span><b>Au moins ${S.fam.cible} bonnes réponses sur 6</b></div><span class="go2">RELEVER</span></button>`:''}
    <div class="card2 next"><div class="nx"><span class="tilex ar">${t.ar}</span><div><span class="kick">${fin?'Thème terminé':'Ton prochain cours'}</span><b>${fin?'Bravo, '+moi().nom+' !':A.etapes[next].nom}</b><i>${fin?'Le thème suivant arrive bientôt':'Étape '+(next+1)+' sur 5'}</i></div></div>
      <button class="btn" id="aGo">${fin?'REVOIR LE THÈME':n||S.etoile?'CONTINUER LE COURS':'COMMENCER LE COURS'}</button></div>
    <div class="card2 goal"><div class="ringx" style="--p:${fait/OBJ*100}"><b>${fait}</b><small>/ ${OBJ} points</small></div>
      <div><span class="kick">Objectif du jour</span><b>${fait>=OBJ?'Objectif atteint !':'Encore '+(OBJ-fait)+' points'}</b><i>environ 5 minutes en tout</i></div><button class="hq" data-h="objectif" aria-label="À quoi sert l’objectif du jour">?</button></div>
    <div class="card2 word"><span class="kick">L’expression du jour</span><div class="wd"><img class="km" src="${img('kamal-reading')}" alt=""><span class="ar">${mot.ar}</span><div><b>${mot.fr}</b><i>${mot.tr}</i></div><button class="spk" id="aSpk" aria-label="Écouter">🔊</button></div></div>
    <p class="foot">Chaque thème suit le même chemin, en 5 étapes. De nouveaux thèmes s’ajoutent au sommaire.</p></div>`;
  $('#hLogo').onclick=()=>show('vEntree');
  $('#hInfo').onclick=()=>show('vEntree');
  $('#aGo').onclick=()=>show('vTheme');
  if($('#hAv'))$('#hAv').onclick=()=>show('vProgres');
  if($('#aDefi'))$('#aDefi').onclick=()=>startDuel('enfant');
  $('#aSpk').onclick=()=>{try{new Audio(mot.audio).play().catch(()=>{});}catch(e){}};
  $$('#path .node').forEach(b=>b.onclick=()=>{const t=A.themes.find(x=>x.id===b.dataset.id);if(!t)return;if(t.bientot)sheet(t);else show('vTheme');});
  /* à l'arrivée depuis le parc, Oustad Kamal présente le chemin (une fois) */
  if(arrive){$('#vAccueil').scrollTop=0;const h=$('#aK .kface');$('#aK').classList.add('parle');kParle(h,CH.kamal,()=>{const k=$('#aK');if(k)k.classList.remove('parle');});}
  requestAnimationFrame(()=>drawPath('vAccueil','#path','#path .medal','#pathSvg'));
}
/* trace le chemin qui relie les pastilles (sommaire des thèmes, et étapes d'un thème) */
function drawPath(view,boxSel,nodeSel,svgSel){
  const box=$(boxSel);if(!box||S.view!==view)return;const r=box.getBoundingClientRect();
  const pts=$$(nodeSel).map(m=>{const b=m.getBoundingClientRect();return [b.left-r.left+b.width/2,b.top-r.top+b.height/2];});
  if(!pts.length)return;
  let d=`M${pts[0][0]} ${pts[0][1]}`;
  for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],my=(a[1]+b[1])/2;d+=` C${a[0]} ${my} ${b[0]} ${my} ${b[0]} ${b[1]}`;}
  const s=$(svgSel);s.setAttribute('viewBox',`0 0 ${r.width} ${r.height}`);s.setAttribute('width',r.width);s.setAttribute('height',r.height);
  s.innerHTML=`<path d="${d}" class="p1"/><path d="${d}" class="p2"/>`;
}
function redraw(){drawPath('vAccueil','#path','#path .medal','#pathSvg');drawPath('vTheme','#spath','#spath .stile, #spath .finish','#spathSvg');}
window.addEventListener('resize',()=>requestAnimationFrame(redraw));
/* fiches d'explication ouvertes par les boutons « ? » (textes dans app-data.js) */
function aide(k){
  const h=A.aides[k];if(!h)return;
  const pts=k==='recompenses'?A.badges.map(b=>[b.ic,`<b>${b.nom}</b> : ${b.comment.charAt(0).toLowerCase()+b.comment.slice(1)}`]):h.points;
  $('#sheet').innerHTML=`<div class="sheet-in"><div class="em">${h.ic}</div><h3>${h.titre}</h3><p>${h.texte}</p>
    <ul class="pts">${pts.map(x=>`<li><span>${x[0]}</span><div>${x[1]}</div></li>`).join('')}</ul>${h.note?`<p class="ex">${h.note}</p>`:''}
    <button class="btn ghost" id="shClose">J’ai compris</button></div>`;
  $('#sheet').classList.add('on');$('#shClose').onclick=()=>$('#sheet').classList.remove('on');
  $('#sheet').onclick=e=>{if(e.target.id==='sheet')$('#sheet').classList.remove('on');};
}
$('#shell').addEventListener('click',e=>{const b=e.target.closest('[data-h]');if(b){e.stopPropagation();aide(b.dataset.h);}},true);
function sheet(t){
  $('#sheet').innerHTML=`<div class="sheet-in"><div class="em">${t.ic}</div><h3>${t.fr} <span class="ar">${t.ar}</span></h3><p>${t.desc}</p>
    <div class="soon">Bientôt disponible</div><ul class="pts">${t.buts.map(b=>`<li><span>✨</span>${b}</li>`).join('')}</ul>
    <button class="btn ghost" id="shClose">Fermer</button></div>`;
  $('#sheet').classList.add('on');$('#shClose').onclick=()=>$('#sheet').classList.remove('on');
  $('#sheet').onclick=e=>{if(e.target.id==='sheet')$('#sheet').classList.remove('on');};
}

/* ---------- 4. page du thème « La rencontre » : le chemin des 5 étapes ---------- */
function rTheme(){
  const t=A.themes[0],n=S.done.size,next=[0,1,2,3,4].find(i=>!S.done.has(i));
  $('#vTheme').innerHTML=`<div class="col">
    <button class="sback" id="tBack">← Tous les thèmes</button>
    <div class="banner"><img src="${img('adam-waving')}" alt=""><div class="bt"><span class="ar">${t.ar}</span><b>${t.fr}</b></div><img src="${img('salma-waving')}" alt=""></div>
    <p class="tdesc">${t.desc}</p>
    <div class="tprog"><div class="hbar"><i style="width:${pct()}%"></i></div><b>${pct()} %</b><span>${n} étape${n>1?'s':''} sur 5${S.sum?' · '+'⭐'.repeat(S.sum.stars):''}</span></div>
    <div class="spath" id="spath"><svg id="spathSvg" aria-hidden="true"></svg>
      ${A.etapes.map((e,i)=>{const done=S.done.has(i),isNext=i===next,x=i%2?64:-64;
        return `<button class="snode ${done?'done':isNext?'next':'later'} ${x<0?'lab-r':'lab-l'}" style="--x:${x}px" data-i="${i}">
          <span class="stile"><span class="em">${e.ic}</span>${done?'<span class="ck">✓</span>':`<span class="nb">${i+1}</span>`}${isNext?`<span class="sgo">${n||S.etoile?'CONTINUER':'COMMENCER'}</span>`:''}</span>
          <span class="slab"><b>${e.nom}</b><i>${e.sous}</i><em>${done?'Fait · 10 points gagnés':'+10 points'}</em></span></button>`;}).join('')}
      <div class="finish ${next===undefined?'ok':''}"><img src="${img(next===undefined?'adam-celebrating':'adam-encouraging')}" alt=""><span>${next===undefined?'Thème terminé !':'Arrivée'}</span><img src="${img(next===undefined?'salma-celebrating':'salma-encouraging')}" alt=""></div>
    </div>
    ${next===undefined?'<button class="btn" id="tGo">REJOUER LE THÈME</button>':''}
    ${defiCard()}</div>`;
  $('#tBack').onclick=()=>show('vAccueil');
  $$('#spath .snode').forEach(b=>b.onclick=()=>openLesson(()=>Lesson.start(+b.dataset.i,+b.dataset.i===0?debut():0)));
  if(next===undefined)$('#tGo').onclick=()=>openLesson(()=>Lesson.restart());
  $('#tDuel').onclick=()=>startDuel('enfant');
  if($('#tDuelP'))$('#tDuelP').onclick=()=>{S.pass=true;show('vDuel');};
  requestAnimationFrame(()=>{redraw();const f=S.focus;S.focus=null;const el=f==='top'?null:$('#spath .snode.next')||$('#spath .finish');if(el&&S.done.size)el.scrollIntoView({block:'center'});if(S.just!=null){const j=$(`#spath .snode[data-i="${S.just}"] .stile`);if(j)j.classList.add('justdone');S.just=null;}});
}

/* ---------- le défi en famille ----------
   1. Le parent fixe un objectif à l'enfant depuis l'espace parents.
   2. L'enfant défie son parent : le parent répond aux mêmes questions sur le même appareil.
   Le défi entre amis (entre comptes) est laissé pour plus tard. */
function defiCard(){
  const f=S.fam,att=f.cible&&!f.cibleOk;
  return `<div class="defi"><div class="dh"><span class="dic">⚔️</span><div><b>Le défi en famille <button class="hq" data-h="defi" aria-label="Les règles du défi">?</button></b>
    <i>${att?`Tes parents te lancent un défi : au moins <b>${f.cible} bonnes réponses sur 6</b>, du premier coup.`:'6 questions sur ce thème. Joue-les, puis défie ton papa ou ta maman : qui en réussit le plus ?'}</i></div></div>
    ${f.enfant!=null?`<div class="dlast">Ton dernier score : ${f.enfant}/6${f.parent!=null?' · ton parent : '+f.parent+'/6':''}</div>`:''}
    <button class="btn coral" id="tDuel">${att?'RELEVER LE DÉFI':f.enfant!=null?'REJOUER LE DÉFI':'JOUER LE DÉFI'}</button>
    ${f.enfant!=null?'<button class="btn ghost" id="tDuelP">DÉFIER MON PARENT</button>':''}
    <div class="soonrow">👥 Défi entre amis <span class="ex">bientôt</span></div></div>`;
}
function startDuel(tour){S.fam.tour=tour;S.pass=false;openLesson(()=>Lesson.duel());}
function rDuel(){
  const f=S.fam,me=moi(),V=$('#vDuel');
  if(S.pass){
    V.innerHTML=`<div class="col"><div class="slide"><div class="em2">📱</div><h2>Passe le téléphone à ton parent <button class="hq" data-h="defi" aria-label="Les règles du défi">?</button></h2>
      <p>Il répond aux mêmes 6 questions que toi.</p><div class="bigscore"><img src="${img('kid-'+S.avatar)}" alt=""><div><span class="kick">Ton score à battre</span><b>${f.enfant}/6</b></div></div></div>
      <button class="btn" id="dGo">C’EST PARTI</button><button class="skip" id="dBack">Retour au thème</button></div>`;
    $('#dGo').onclick=()=>startDuel('parent');$('#dBack').onclick=()=>{S.pass=false;show('vTheme');};return;
  }
  if(f.tour==='parent'&&f.parent!=null){
    const w=f.enfant>f.parent,eq=f.enfant===f.parent;
    V.innerHTML=`<div class="col"><div class="slide"><h2>${w?'Gagné ! 🎉':eq?'Égalité !':'Ton parent gagne cette fois'}</h2>
      <div class="versus"><div class="pl ${w?'win':''}"><img class="avi" src="${img('kid-'+S.avatar)}" alt=""><b>${me.nom}</b><em>${f.enfant}/${f.n}</em></div><span class="vs">VS</span>
        <div class="pl ${!w&&!eq?'win':''}"><span class="av2">🧑</span><b>Ton parent</b><em>${f.parent}/${f.n}</em></div></div>
      <p>${w?`Tu es plus fort que ton parent${f.gain?' : +'+f.gain+' points':''}.`:eq?'Match nul. Une revanche ?':'Entraîne-toi, puis demande ta revanche.'}</p></div>
      <button class="btn coral" id="dAgain">REVANCHE</button><button class="skip" id="dBack">Retour au thème</button></div>`;
    $('#dAgain').onclick=()=>startDuel('enfant');$('#dBack').onclick=()=>show('vTheme');return;
  }
  const ok=f.cible&&f.enfant>=f.cible;
  V.innerHTML=`<div class="col"><div class="slide"><h2>${f.cible?(ok?'Défi réussi ! 🎉':'Presque !'):'Ton score'} <button class="hq" data-h="defi" aria-label="Les règles du défi">?</button></h2>
    <div class="bigscore"><img src="${img('kid-'+S.avatar)}" alt=""><div><span class="kick">${me.nom}</span><b>${f.enfant}/${f.n}</b></div></div>
    <p>${f.cible?(ok?`Tes parents demandaient au moins ${f.cible} : bravo ! +${f.gain} points.`:`Tes parents demandent au moins ${f.cible}. Réessaie !`):`+${f.gain} points. Défie ton parent pour savoir qui est le plus fort.`}</p></div>
    <button class="btn coral" id="dPar">DÉFIER MON PARENT</button><button class="btn ghost" id="dAgain">REJOUER</button><button class="skip" id="dBack">Retour au thème</button></div>`;
  $('#dPar').onclick=()=>{S.pass=true;rDuel();};$('#dAgain').onclick=()=>startDuel('enfant');$('#dBack').onclick=()=>show('vTheme');
}

/* ---------- 6. mes progrès ---------- */
function rProgres(){
  const nv=niveau(),s=S.sum,jours=['L','M','M','J','V','S','D'];
  $('#vProgres').innerHTML=`<div class="col"><h1 class="vt">Mes progrès</h1>
    <div class="card2" ${A.compagnon?'':'hidden'}><h3>Mon avatar</h3><div class="avgrid">${A.avatars.map(a=>`<button class="avc ${a.id===S.avatar?'on':''}" data-id="${a.id}"><img src="${img('kid-'+a.id)}" alt=""><b>${a.nom}</b></button>`).join('')}</div></div>
    <div class="card2 lvl"><div class="lv"><b>Niveau ${nv.n} <button class="hq" data-h="points" aria-label="Comment gagner des points">?</button></b><span>⭐ ${S.xp} points</span></div><div class="bar"><i style="width:${nv.reste}%"></i></div><small>Encore ${100-nv.reste} points pour le niveau ${nv.n+1}</small></div>
    <div class="card2"><h3>🔥 ${A.eleve.serie} jours d’affilée <span class="ex">exemple</span> <button class="hq" data-h="objectif" aria-label="À quoi servent les jours d’affilée">?</button></h3><div class="week">${jours.map((j,i)=>`<span class="${i<A.eleve.serie?'on':''}">${j}</span>`).join('')}</div></div>
    <div class="stats3"><div><b>${S.bilan?1:0}</b>thème${S.bilan?'':'s'} terminé${S.bilan?'':'s'}</div><div><b>${s?s.acquis:0}/${s?s.nCles:7}</b>expressions acquises</div><div><b>${s?s.stars:0}/3</b>étoiles du thème</div></div>
    <div class="card2"><h3>Mes récompenses <button class="hq" data-h="recompenses" aria-label="Comment gagner les récompenses">?</button></h3><div class="badges">${A.badges.map(b=>`<div class="bdg ${badgeOk(b.id)?'ok':''}"><span>${b.ic}</span><b>${b.nom}</b><i>${b.comment}</i></div>`).join('')}</div></div>
    ${s&&s.review.length?`<div class="card2"><h3>À revoir</h3><ul class="rev">${s.review.map(x=>`<li><span>${x.fr}</span><span class="ar">${x.ar}</span></li>`).join('')}</ul></div>`:''}
    </div>`;
  $$('#vProgres .avc').forEach(b=>b.onclick=()=>{S.avatar=b.dataset.id;rProgres();toast('Avatar choisi : '+moi().nom);});
}

/* ---------- 7. espace parents / professeur ---------- */
function rParents(){
  if(!S.gate){
    $('#vParents').innerHTML=`<div class="col"><h1 class="vt">Espace parents et professeur</h1>
      <div class="slide"><div class="em2">🔐</div><h2>Réservé aux adultes</h2><p>Pour entrer, réponds à la question :</p><div class="q">7 + 5 = ?</div>
      <div class="gate">${[11,12,14].map(v=>`<button class="btn ghost" data-v="${v}">${v}</button>`).join('')}</div></div></div>`;
    $$('#vParents .gate button').forEach(b=>b.onclick=()=>{if(+b.dataset.v===12){S.gate=true;rParents();}else toast('Ce n’est pas ça. Demande à un adulte.');});
    return;
  }
  const s=S.sum,E=A.eleve,F=S.fam;
  $('#vParents').innerHTML=`<div class="col"><h1 class="vt">Espace parents et professeur</h1>
    <div class="card2 kid"><img src="${img('kid-'+S.avatar)}" alt=""><div><b>${moi().nom}, ${E.age} ans</b><i>Élève fictif (maquette)</i></div></div>
    <div class="stats3"><div><b>${E.minutesSemaine} min</b>cette semaine <span class="ex">exemple</span></div><div><b>${S.done.size}/5</b>étapes de « La rencontre »</div><div><b>${s?s.first+'/'+s.nEx:'—'}</b>réponses du premier coup</div></div>
    <div class="card2"><h3>À revoir ensemble</h3>${s?(s.review.length?`<ul class="rev">${s.review.map(x=>`<li><span>${x.fr}</span><span class="ar">${x.ar}</span></li>`).join('')}</ul>`:'<p class="mut">Rien à revoir : tout est acquis sur ce thème.</p>'):'<p class="mut">Le bilan du thème n’est pas encore fait.</p>'}</div>
    <div class="card2"><h3>Défi en famille <button class="hq" data-h="defi" aria-label="Les règles du défi">?</button></h3>
      ${F.cible?`<p class="mut">Défi lancé : au moins <b>${F.cible} bonnes réponses sur 6</b> sur « La rencontre ».</p>
        <div class="set"><span>Résultat de ${moi().nom}</span><b>${F.enfant==null?'en attente':F.enfant+'/6 · '+(F.cibleOk?'réussi ✓':'pas encore')}</b></div><button class="skip" id="gCancel">Retirer ce défi</button>`
      :`<p class="mut">Fixez un objectif à ${moi().nom} sur « La rencontre » : combien de bonnes réponses sur 6 ?</p>
        <div class="gate" id="gPick">${[4,5,6].map(v=>`<button class="btn ghost ${v===S.pick?'sel':''}" data-v="${v}">${v}</button>`).join('')}</div><button class="btn" id="gSend">LANCER LE DÉFI</button>`}
      ${F.parent!=null?`<div class="set"><span>Votre dernier duel</span><b>vous ${F.parent} · ${moi().nom} ${F.enfant}</b></div>`:''}
      <p class="mut sm">${moi().nom} peut aussi vous défier : vous répondez aux mêmes questions sur son téléphone.</p></div>
    <div class="card2"><h3>Réglages</h3>
      <div class="set"><span>Rappel chaque jour</span><i class="sw on"></i></div>
      <div class="set"><span>Temps par jour</span><b>15 min</b></div>
      <div class="set"><span>Voix du professeur</span><b>à enregistrer</b></div></div>
    <div class="card2 safe"><h3>🔒 Protection de l’enfant</h3><ul><li>Aucune publicité, aucun achat caché.</li><li>La voix de l’enfant reste sur l’appareil.</li><li>Le suivi n’est visible que des parents et du professeur.</li></ul></div>
    <div class="card2"><h3>Comment ça marche</h3><p class="mut">L’introduction en 3 scènes, ou les 4 cartes d’explication de Salma et Adam.</p><button class="btn ghost" id="gIntro">REVOIR L’INTRODUCTION</button><button class="btn ghost" id="gPres" style="margin-top:8px">LES 4 CARTES D’EXPLICATION</button></div>
    <button class="skip" id="gOut">Fermer l’espace adultes</button></div>`;
  $('#gPres').onclick=()=>{S.slide=0;show('vPres');};
  $('#gIntro').onclick=()=>show('vEntree');
  $('#gOut').onclick=()=>{S.gate=false;show('vAccueil');};
  $$('#gPick button').forEach(b=>b.onclick=()=>{S.pick=+b.dataset.v;rParents();});
  if($('#gSend'))$('#gSend').onclick=()=>{F.cible=S.pick;F.cibleOk=false;F.enfant=null;F.parent=null;rParents();toast('Défi envoyé à '+moi().nom);};
  if($('#gCancel'))$('#gCancel').onclick=()=>{F.cible=null;F.cibleOk=false;rParents();};
  $$('#vParents .sw').forEach(x=>x.onclick=()=>x.classList.toggle('on'));
}

/* ---------- liens avec la leçon (app.js) ---------- */
window.Shell={
  /* une étape vient d'être terminée : on revient au chemin du thème, l'étape se coche */
  stepDone(i){const first=!S.done.has(i);if(first){S.done.add(i);S.xp+=10;}S.just=i;show('vTheme');toast(first?'Étape terminée : +10 points':'Étape revue');},
  doneSet(){return S.done;},
  /* bilan terminé */
  finish(sum){S.sum=sum;if(!S.done.has(4)){S.done.add(4);S.xp+=10;}if(!S.bilan){S.bilan=true;S.xp+=5*sum.first;}S.just=4;show('vTheme');toast('Thème terminé : '+'⭐'.repeat(sum.stars));},
  duelEnd(sc,n){const f=S.fam;let gain=0;f.n=n;
    if(f.tour==='parent'){f.parent=sc;if(f.enfant>sc){gain=S.duelWon?5:20;S.duelWon=true;}}
    else{f.enfant=sc;f.parent=null;gain=5;if(f.cible&&sc>=f.cible&&!f.cibleOk){f.cibleOk=true;gain=S.duelWon?5:20;S.duelWon=true;}}
    S.xp+=gain;f.gain=gain;S.pass=false;show('vDuel');},
  duelLabel(){return S.fam.tour==='parent'?'👨‍👩‍👧 Au tour du parent':'⚔️ Défi';},
  exit(){show('vTheme');}
};
$('#quit').onclick=()=>{Lesson.stop();Shell.exit();};
$$('#tabs button').forEach(b=>b.onclick=()=>show(b.dataset.v));
/* remise à zéro de la progression fictive */
function raz(){
  Object.assign(S,{xp:0,done:new Set(),sum:null,bilan:false,duel:null,duelWon:false,gate:false,slide:0,etoile:false,choisi:false,avatar:A.eleve.avatar,pick:5,pass:false});
  delete S.just;S.fam={cible:null,cibleOk:false,enfant:null,parent:null,tour:'enfant',gain:0,n:6};
  if(!DEMO){try{localStorage.removeItem('noor-avatar');localStorage.removeItem('noor-vu');localStorage.removeItem('noor-etoile');}catch(e){}}
}
if(DEMO){
  const b=document.createElement('button'),p=document.createElement('div');
  b.id='demoBtn';b.setAttribute('aria-label','Mode démonstration');b.textContent='⋮';
  const DEMOV=[['vEntree','Bienvenue'],['vConv','Au parc']].concat(A.compagnon?[['vChoix','Compagnon']]:[],(A.ecranMission?[['vMission','Mission']]:[]),[['vAccueil','Le chemin']]);
  p.id='demoPan';
  p.innerHTML=`<div class="dp-in"><b>Mode démonstration</b><small>Réservé au présentateur · rien n’est enregistré</small>
    <div class="dp-g">${DEMOV.map((x,i)=>`<button data-v="${x[0]}">${i+1} · ${x[1]}</button>`).join('')}</div>
    <button class="dp-w" data-a="rejouer">↻ Rejouer cette scène</button>
    <button class="dp-w dp-r" data-a="raz">⟲ Tout recommencer depuis le début</button>
    <button class="dp-w dp-x" data-a="fermer">Fermer</button>
    <small>Au clavier : 1 à ${DEMOV.length} · R pour rejouer · 0 pour tout recommencer</small></div>`;
  document.body.append(b,p);
  const ferme=()=>p.classList.remove('on');
  const va=id=>{ferme();if(document.body.classList.contains('lesson')){try{Lesson.stop();}catch(e){}}show(id);};
  b.onclick=()=>p.classList.toggle('on');
  p.onclick=e=>{const t=e.target;if(t===p)return ferme();
    if(t.dataset.v)va(t.dataset.v);else if(t.dataset.a==='rejouer')va(S.view);else if(t.dataset.a==='raz'){raz();va('vEntree');}else if(t.dataset.a==='fermer')ferme();};
  document.addEventListener('keydown',e=>{if(/INPUT|TEXTAREA/.test(e.target.tagName))return;const k=e.key;
    if(DEMOV[+k-1])va(DEMOV[+k-1][0]);else if(k==='r'||k==='R')va(S.view);else if(k==='0'){raz();va('vEntree');}});
}
/* première visite : l'introduction complète ; ensuite on arrive sur le chemin (l'introduction se revoit
   avec le bouton « i » du chemin ou depuis l'espace parents). Raccourcis : ?scene=2, ?scene=3, ?demo=1. */
try{const sc=new URLSearchParams(location.search).get('scene');
  show(sc==='1'?'vEntree':sc==='2'?'vConv':sc==='3'?(A.compagnon?'vChoix':'vMission'):sc==='4'?'vMission':'vEntree');}catch(e){show('vEntree');}
})();
