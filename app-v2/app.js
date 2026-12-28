/* =====================================================================
   Nour — Module « Thèmes » — moteur de la maquette (5 écrans)
   Le contenu vient de data.js ; la comparaison des voix de compare.js.
   Rien n'est envoyé en ligne : voix et résultats restent sur l'appareil.
   ===================================================================== */
(function(){
const T = window.THEME, P = T.personnages;
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const img = (who,pose) => `assets/${who}-${pose}.webp`;
const STEPS = [
  {ic:'🎬', lb:'La scène',  cta:'Étape terminée ✓'},
  {ic:'📚', lb:'Mots clés', cta:'Étape terminée ✓'},
  {ic:'🎧', lb:'Répéter',   cta:'Étape terminée ✓'},
  {ic:'🧩', lb:'Exercice',  cta:'Question suivante'},
  {ic:'🏆', lb:'Bilan',     cta:'Retour à mon chemin'}
];
const st = { screen:0, line:0, auto:false, seen:new Set(), rep:0, repRes:{}, ex:0, exRes:[], exWrong:false, exDone:false, sceneEnd:false, duel:false };

/* ---------------- sons ---------------- */
let actx;
function tone(f,s,d,type,v){const o=actx.createOscillator(),g=actx.createGain();o.type=type;o.frequency.value=f;
  g.gain.setValueAtTime(0,actx.currentTime+s);g.gain.linearRampToValueAtTime(v,actx.currentTime+s+.02);
  g.gain.exponentialRampToValueAtTime(.001,actx.currentTime+s+d);o.connect(g).connect(actx.destination);o.start(actx.currentTime+s);o.stop(actx.currentTime+s+d+.05);}
function sfx(k){try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();if(actx.state==='suspended')actx.resume();
  if(k==='ok')[523,659,784,1047].forEach((f,i)=>tone(f,i*.08,.3,'sine',.18));
  else if(k==='ko'){tone(392,0,.2,'triangle',.22);tone(311,.18,.32,'triangle',.22);}
  else if(k==='flip')tone(660,0,.08,'sine',.12);
  else tone(880,0,.1,'sine',.1);}catch(e){}}
function confetti(n=40){const c=['#ef6f5e','#1fa9a4','#ffc93c','#7a6cf0','#2bb062'];for(let i=0;i<n;i++){const d=document.createElement('div');d.className='confetti';
  d.style.left=Math.random()*100+'vw';d.style.background=c[i%5];d.style.animationDelay=Math.random()*.4+'s';d.style.animationDuration=(1.3+Math.random()*.9)+'s';
  document.body.appendChild(d);setTimeout(()=>d.remove(),2600);}}

/* ---------------- voix (provisoire) ----------------
   Ordre : voix enregistrée par le prof (sur cet appareil) > voix du navigateur > lecture silencieuse.
   Le surlignage des mots suit un minutage estimé.                                   */
const sleep = ms => new Promise(r=>setTimeout(r,ms));
const bare = s => s.replace(/[\u064B-\u0652\u0670\u0640؟،.?!,]/g,'');
const wordMs = w => 260 + 95*bare(w).length;
let arVoice=null, ttsNS=null, tok=0;
function pickVoice(){try{const v=speechSynthesis.getVoices();arVoice=v.find(x=>/^ar/i.test(x.lang))||null;}catch(e){}}
if(window.speechSynthesis){pickVoice();try{speechSynthesis.onvoiceschanged=pickVoice;}catch(e){}}
if(window.claude&&claude.use){claude.use('tts').then(n=>ttsNS=n).catch(()=>{});}
function stopVoice(){tok++;const sv=document.getElementById('scV');if(sv){try{sv.pause();}catch(e){}}try{speechSynthesis.cancel();}catch(e){}try{ttsNS&&ttsNS.stop();}catch(e){}if(curAudio){curAudio.pause();curAudio=null;}}
let curAudio=null;
function playUrl(u){return new Promise(r=>{curAudio=new Audio(u);curAudio.onended=r;curAudio.onerror=r;curAudio.play().catch(r);});}
async function sayText(text,rate=.8){
  if(window.speechSynthesis&&arVoice){return new Promise(r=>{try{const u=new SpeechSynthesisUtterance(text);u.voice=arVoice;u.lang=arVoice.lang;u.rate=rate;u.onend=r;u.onerror=r;speechSynthesis.cancel();speechSynthesis.speak(u);setTimeout(r,8000);}catch(e){r();}});}
  if(ttsNS){try{await ttsNS.speak(text,{language:'ar',rate:Math.max(.7,rate)});}catch(e){}return;}
  if(window.speechSynthesis){return new Promise(r=>{try{const u=new SpeechSynthesisUtterance(text);u.lang='ar-SA';u.rate=rate;u.onend=r;u.onerror=r;speechSynthesis.cancel();speechSynthesis.speak(u);setTimeout(r,8000);}catch(e){r();}});}
}
/* fichier audio enregistré (voix d'Adam ou de Salma) ; null si absent */
function loadClip(src){return new Promise(res=>{if(!src)return res(null);const au=new Audio(src);let done=false;
  const fin=v=>{if(!done){done=true;res(v);}};
  au.onloadedmetadata=()=>fin(isFinite(au.duration)&&au.duration>0?au:null);au.onerror=()=>fin(null);setTimeout(()=>fin(null),2500);au.load();});}
/* joue un fichier audio s'il existe, sinon la voix provisoire */
async function sayClip(src,text){stopVoice();const au=await loadClip(src);
  if(au){curAudio=au;return new Promise(r=>{au.onended=r;au.onerror=r;au.play().catch(r);});}
  return sayText(text);}
/* lit une réplique en surlignant les mots un par un, calés sur la durée réelle de l'audio */
async function speakWords(words,onWord,src){
  const my=++tok; const text=words.map(w=>w.ar).join(' ');
  const au=await loadClip(src); if(my!==tok)return false;
  let est=words.map(w=>wordMs(w.ar)),total=est.reduce((x,y)=>x+y,0),audio;
  if(au){curAudio=au;const lead=120,dur=au.duration*1000-lead-150;est=est.map(e=>e*dur/total);
    audio=new Promise(r=>{au.onended=r;au.onerror=r;au.play().catch(r);});await sleep(lead);}
  else audio=sayText(text);
  for(let i=0;i<words.length;i++){if(my!==tok)return false;onWord&&onWord(i);await sleep(est[i]);}
  if(my!==tok)return false;
  await Promise.race([audio,sleep(1500)]);onWord&&onWord(-1);return my===tok;
}

/* ---------------- voix du prof (stockée sur cet appareil) ---------------- */
const recs={};
function idb(){return new Promise((ok,ko)=>{try{const r=indexedDB.open('nour-themes',1);r.onupgradeneeded=()=>r.result.createObjectStore('voix');r.onsuccess=()=>ok(r.result);r.onerror=()=>ko(r.error);}catch(e){ko(e);}});}
(async()=>{try{const d=await idb(),s=d.transaction('voix').objectStore('voix'),q=s.getAllKeys();q.onsuccess=()=>q.result.forEach(k=>{const g=s.get(k);g.onsuccess=()=>{recs[k]=g.result;if(st.screen===2)renderRep();};});}catch(e){}})();
async function saveRec(k,blob){recs[k]=blob;try{const d=await idb();d.transaction('voix','readwrite').objectStore('voix').put(blob,k);}catch(e){}}
async function record(btn,label){
  let stream;try{stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});}
  catch(e){return {error:'Micro non disponible ici. Autorise le micro, ou ouvre la maquette directement dans ton navigateur.'};}
  return new Promise(res=>{const mr=new MediaRecorder(stream),ch=[];mr.ondataavailable=e=>ch.push(e.data);
    const stop=()=>{if(mr.state==='recording')mr.stop();};
    mr.onstop=()=>{stream.getTracks().forEach(t=>t.stop());btn.classList.remove('on');btn.textContent=label;btn.onclick=null;res({blob:new Blob(ch,{type:mr.mimeType||'audio/webm'})});};
    btn.classList.add('on');btn.textContent='⏹ J’ai fini';btn.onclick=stop;mr.start();setTimeout(stop,4500);});
}

/* ---------------- barre du haut et navigation ---------------- */
$('#steps').innerHTML=STEPS.map((s,i)=>`<button class="step" data-i="${i}"><span>${s.ic}</span><span class="lb">${s.lb}</span></button>`).join('');
$$('.step').forEach(b=>b.onclick=()=>go(+b.dataset.i));
$('#cta').onclick=()=>{
  if(st.screen===3){
    if(st.ex<T.exercice.length-1){st.ex++;renderEx();return;}
    if(st.duel){const f=st.exRes.filter(r=>r&&r.first).length;stopVoice();endDuel();Shell.duelEnd(f,T.exercice.length);return;}
    stopVoice();Shell.stepDone(3);return;
  }
  if(st.screen===4){ stopVoice();Shell.finish(summary());return; }
  stopVoice();Shell.stepDone(st.screen);
};
function go(i){
  stopVoice();st.auto=false;st.screen=i;st.sceneEnd=false;
  $('.bottom').style.display=i===0?'none':'';
  $$('.screen').forEach((s,k)=>s.classList.toggle('on',k===i));
  $$('.step').forEach((s,k)=>{s.classList.toggle('on',k===i);s.classList.toggle('done',k<i);});
  $('#app').classList.toggle('soft',i===1||i===2||i===3);
  $('#cta').textContent=STEPS[i].cta;$('#cta').disabled=false;
  [renderScene,renderCards,renderRep,renderEx,renderRecap][i]();
}
function restart(){st.line=0;st.seen.clear();st.rep=0;st.repRes={};st.ex=0;st.exRes=[];go(0);}

/* ---------------- options d'affichage (scène seulement, éteintes au départ) ---------------- */
function setToggle(cls,btn){const off=$('#s1').classList.toggle(cls);btn.classList.toggle('on',!off);}
$('#tgTr').onclick=e=>setToggle('no-tr',e.currentTarget);
$('#tgFr').onclick=e=>setToggle('no-fr',e.currentTarget);

/* =============== ÉCRAN 1 — LA SCÈNE =============== */
/* ----- scène en vidéo (THEME.sceneVideo) : la vidéo joue, la bulle suit la réplique en cours ----- */
const VID=!!T.sceneVideo;
function scV(){
  let v=$('#scV');
  if(!v){const b=document.createElement('div');b.className='sc-vid';b.innerHTML=`<video id="scV" src="${T.sceneVideo}" poster="${T.sceneVideo.replace('.mp4','.jpg')}" playsinline preload="auto"></video>`;
    $('#s1').prepend(b);$('#s1').classList.add('vid');v=$('#scV');
    seekV(v,Math.max(0,T.scene[st.line].t[0]-.05));try{v.load();}catch(e){}}
  return v;
}
/* saut dans la vidéo : sur iPhone un saut demandé avant le chargement de la vidéo est ignoré, on le refait dès qu'elle est prête */
function seekV(v,t){
  v._but=t;
  if(v.readyState>=1){try{v.currentTime=t;}catch(e){}return;}
  if(!v._att){v._att=true;v.addEventListener('loadedmetadata',()=>{v._att=false;try{v.currentTime=v._but;}catch(e){}},{once:true});}
}
const quiTag=q=>{$('#s1').dataset.qui=q;};
/* joue une seule réplique : du début à la fin de son passage */
async function playLineV(){
  const my=++tok,L=T.scene[st.line],v=scV(),W=L.mots,d=Math.max(.3,L.t[1]-L.t[0]);
  quiTag(L.qui);$('#s1').classList.add('parle');
  seekV(v,Math.max(0,L.t[0]-.08));
  try{await v.play();}catch(e){$('#s1').classList.remove('parle');return false;}
  while(my===tok&&!v.paused&&(v.seeking||v.readyState<1||v.currentTime<L.t[1]+.12)){
    if(v.seeking||v.readyState<1){await sleep(50);continue;}
    hl(Math.min(W.length-1,Math.max(0,Math.floor((v.currentTime-L.t[0])/d*W.length))));await sleep(50);}
  if(my!==tok)return false;
  v.pause();hl(-1);$('#s1').classList.remove('parle');return true;
}
/* joue toute la conversation d'un trait, sans arrêt entre les répliques */
async function playAllV(){
  const my=++tok,v=scV(),S=T.scene;st.auto=true;setPlayBtn();$('#s1').classList.add('parle');
  if(st.line>=S.length-1&&v.currentTime>=S[S.length-1].t[1])st.line=0;
  renderScene();
  seekV(v,Math.max(0,S[st.line].t[0]-.15));
  try{await v.play();}catch(e){st.auto=false;setPlayBtn();$('#s1').classList.remove('parle');return;}
  const fin=S[S.length-1].t[1]+.35;
  while(my===tok&&st.auto&&st.screen===0&&!v.ended&&(v.seeking||v.readyState<1||v.currentTime<fin)){
    if(v.seeking||v.readyState<1){await sleep(50);continue;}
    /* le texte se cale toujours sur ce qu'on entend, même si la vidéo n'est pas partie de l'endroit prévu */
    const t=v.currentTime;let i=0;
    while(i<S.length-1&&t>=S[i+1].t[0]-.12)i++;
    if(i!==st.line){st.line=i;renderScene();setPlayBtn();}
    const L=S[i],W=L.mots,d=Math.max(.3,L.t[1]-L.t[0]);
    if(t>=L.t[0]&&t<=L.t[1]+.15)hl(Math.min(W.length-1,Math.floor((t-L.t[0])/d*W.length)));else if(t>L.t[1])hl(-1);
    await sleep(50);}
  $('#s1').classList.remove('parle');
  if(my!==tok)return;
  v.pause();st.auto=false;
  if(st.screen===0){if(v.ended||v.currentTime>=fin-.05)endScene();else setPlayBtn();}
}
function setChars(sp,pose,other,speaking){
  const o=sp==='salma'?'adam':'salma';
  $('#cSalma img').src=img('salma',sp==='salma'?pose:other);
  $('#cAdam img').src=img('adam',sp==='adam'?pose:other);
  $('#c'+(sp==='salma'?'Salma':'Adam')).classList.toggle('speaking',!!speaking);
  $('#c'+(sp==='salma'?'Salma':'Adam')).classList.add('talker');$('#c'+(o==='salma'?'Salma':'Adam')).classList.remove('talker');
  $('#c'+(o==='salma'?'Salma':'Adam')).classList.remove('speaking');
  $('#c'+(sp==='salma'?'Salma':'Adam')).classList.remove('dim');
  $('#c'+(o==='salma'?'Salma':'Adam')).classList.add('dim');
}
function setPlayBtn(){const b=$('#bPlay');b.classList.toggle('go',st.sceneEnd);b.textContent=st.sceneEnd?'Terminer ✓':st.auto?'⏸ Pause':'▶ Lire';}
function renderScene(){
  const L=T.scene[st.line];
  if(VID){scV();quiTag(L.qui);}else setChars(L.qui,L.pose,L.autre,false);
  $('#bubble').className='bubble from-'+L.qui;
  /* bulle épurée : l'arabe seul ; la prononciation et le sens d'un mot s'affichent quand on le touche */
  $('#bubble').innerHTML=`<div class="words">${L.mots.map((w,i)=>`<span class="w" data-i="${i}"><span class="wa">${w.ar}</span><span class="wt">${w.tr}</span><span class="wf">${w.fr}</span></span>`).join('')}</div>
    <div class="line-fr">${L.fr}</div>`;
  $('#cnt').textContent=`${st.line+1} / ${T.scene.length}`;
  $$('#bubble .w').forEach(w=>w.onclick=()=>{const m=L.mots[+w.dataset.i];w.classList.toggle('open');stopVoice();hl(+w.dataset.i);sayText(m.ar).then(()=>hl(-2));});
  setPlayBtn();
}
function hl(i){$$('#bubble .w').forEach((w,k)=>{w.classList.toggle('on',k===i);if(i===-1)w.classList.add('done');if(i===-2)w.classList.remove('on');});}
async function playLine(){
  if(VID)return playLineV();
  const L=T.scene[st.line];setChars(L.qui,L.pose,L.autre,true);
  const ok=await speakWords(L.mots,hl,L.audio);
  setChars(L.qui,L.pose,L.autre,false);return ok;
}
async function playAll(){
  if(VID)return playAllV();
  st.auto=true;setPlayBtn();
  while(st.auto&&st.screen===0){
    const ok=await playLine(); if(!ok||!st.auto)break;
    if(st.line>=T.scene.length-1){endScene();break;}
    await sleep(650); if(!st.auto)break; st.line++; renderScene();
  }
  st.auto=false;if(st.screen===0)setPlayBtn();
}
function endScene(){$$('.char').forEach(c=>c.classList.add('talker'));st.auto=false;st.sceneEnd=true;if(!VID){$('#cSalma img').src=img('salma','celebrating');$('#cAdam img').src=img('adam','celebrating');}
  $$('.char').forEach(c=>{c.classList.remove('dim','speaking');c.classList.add('jump');setTimeout(()=>c.classList.remove('jump'),1500);});sfx('ok');confetti(30);setPlayBtn();}
$('#bPlay').onclick=()=>{
  if(st.sceneEnd){stopVoice();Shell.stepDone(0);return;}
  if(st.auto){st.auto=false;stopVoice();renderScene();}else playAll();};
$('#bPrev').onclick=()=>{stopVoice();st.auto=false;st.sceneEnd=false;if(st.line>0)st.line--;renderScene();playLine();};
$('#bNext').onclick=async()=>{stopVoice();st.auto=false;if(st.line<T.scene.length-1){st.line++;renderScene();playLine();}else if(!st.sceneEnd){const ok=await playLine();if(ok)endScene();}};

/* =============== ÉCRAN 2 — LES MOTS CLÉS =============== */
function renderCards(){
  $('#cards').innerHTML=T.cles.map(c=>`<div class="card ${st.seen.has(c.id)?'seen':''}" data-id="${c.id}"><div class="in">
    <div class="face front"><div class="ic">${c.ic}</div><div class="ar">${c.ar}</div></div>
    <div class="face back"><div class="fr">${c.fr}</div><div class="tr tr-opt">${c.tr}</div><div class="note">${c.note}</div></div></div></div>`).join('');
  $$('.card').forEach(el=>el.onclick=()=>{const c=T.cles.find(x=>x.id===el.dataset.id);el.classList.toggle('flip');sfx('flip');
    st.seen.add(c.id);el.classList.add('seen');updSeen();if(recs['prof-'+c.id]){stopVoice();playUrl(URL.createObjectURL(recs['prof-'+c.id]));}else sayClip(c.audio,c.ar);});
  updSeen();
}
function updSeen(){const n=st.seen.size,t=T.cles.length;$('#seenCnt').textContent=`${n} / ${t} cartes découvertes`;
  $('#g2say').textContent=n===t?`Super ! Tu connais les ${t} expressions 🎉`:'Touche chaque carte pour l’écouter !';
  $('#g2img').src=img('adam',n===t?'celebrating':'encouraging');}

/* =============== ÉCRAN 3 — ÉCOUTER ET RÉPÉTER =============== */
let lastTry=null;
function renderRep(){
  const c=T.cles[st.rep],has=!!recs['prof-'+c.id];lastTry=null;
  $('#dots').innerHTML=T.cles.map((x,i)=>`<span class="dot ${i===st.rep?'cur':''} ${st.repRes[x.id]||''}"></span>`).join('');
  $('#rep').innerHTML=`<div class="ic">${c.ic}</div><div class="ar">${c.ar}</div><div class="tr tr-opt">${c.tr}</div><div class="fr">${c.fr}</div>
    <div class="rep-btns"><button class="pill listen" id="rListen">🔊 Écouter</button><button class="pill rec" id="rRec">🎤 À toi de répéter</button>
      <button class="pill mine" id="rMine" style="display:none">▶ Ma voix</button></div>
    <div class="result" id="rRes"></div>
    <div class="privacy">🔒 Ta voix reste sur cet appareil, elle n’est envoyée nulle part.</div>
    <button class="prof ${has?'has':''}" id="rProf">${has?'✓ Voix du prof enregistrée (réenregistrer)':'🎙 Prof : enregistrer le modèle de cette expression'}</button>`;
  $('#rListen').onclick=()=>{stopVoice();if(recs['prof-'+c.id])playUrl(URL.createObjectURL(recs['prof-'+c.id]));else sayClip(c.audio,c.ar);};
  $('#rRec').onclick=async e=>{stopVoice();const r=await record(e.currentTarget,'🎤 À toi de répéter');if(r.error){showRes('ko',r.error);return;}lastTry=r.blob;$('#rMine').style.display='';judge(c);};
  $('#rMine').onclick=()=>{if(lastTry){stopVoice();playUrl(URL.createObjectURL(lastTry));}};
  $('#rProf').onclick=async e=>{stopVoice();e.currentTarget.textContent='⏺ Enregistrement… clique pour arrêter';const r=await record(e.currentTarget,'');if(r.error){showRes('ko',r.error);renderRep();return;}
    if(r.blob.size>600){await saveRec('prof-'+c.id,r.blob);sfx('ok');}renderRep();};
  $('#g3img').src=img('salma','listening');$('#g3say').textContent='Écoute bien, puis répète !';
}
function showRes(cls,html){const r=$('#rRes');r.className='result show '+cls;r.innerHTML=html;}
async function judge(c){
  let ref=recs['prof-'+c.id];
  if(!ref&&c.audio){try{const r=await fetch(c.audio);if(r.ok){const b=await r.blob();if(b.size>1000)ref=b;}}catch(e){}}
  if(ref&&typeof VC!=='undefined'){
    showRes('','⏳ Je compare avec la voix du modèle…');
    let r;try{r=await VC.compare(ref,lastTry);}catch(e){r={score:0};}
    if(r.silent){showRes('ko','Je n’ai rien entendu : rapproche-toi du micro et recommence.');return;}
    const ok=r.score>=VC.PASS;
    showRes(ok?'ok':'ko',`<div class="score">${r.score}%</div>${ok?'C’est bon ! Bravo 🎉':'Pratique encore, tu vas y arriver 💪'}`);
    mark(c,ok);
  }else{
    showRes('',`Réécoute ta voix (▶ Ma voix) et compare avec le modèle (🔊).<div class="self"><button style="color:#17723f" id="sOk">✓ Je l’ai bien dit</button><button style="color:#9a4f00" id="sKo">↻ Je réessaie</button></div>`);
    $('#sOk').onclick=()=>{showRes('ok','Bravo ! 🎉');mark(c,true);};
    $('#sKo').onclick=()=>{showRes('ko','Écoute encore le modèle, puis réessaie 💪');mark(c,false);};
  }
}
function mark(c,ok){st.repRes[c.id]=ok?'ok':'ko';sfx(ok?'ok':'ko');
  $('#g3img').src=img('salma',ok?'celebrating':'encouraging');$('#g3say').textContent=ok?'Ma shā’ Allāh, bien prononcé !':'Encore une fois, je t’écoute !';
  $$('#dots .dot')[st.rep].className='dot cur '+(ok?'ok':'ko');
  if(ok){confetti(18);if(st.rep<T.cles.length-1)setTimeout(()=>{if(st.screen===2&&st.repRes[c.id]==='ok'){st.rep++;renderRep();}},1800);}}
$('#repPrev').onclick=()=>{if(st.rep>0){st.rep--;renderRep();}};
$('#repNext').onclick=()=>{if(st.rep<T.cles.length-1){st.rep++;renderRep();}};

/* =============== ÉCRAN 4 — L'EXERCICE (3 types : choix, ecoute, ordre) =============== */
const EX_ROLE={choix:'Tu es Adam 👦 · Réponds à Salma',ecoute:'👂 Écoute Salma · Que dit-elle ?',ordre:'🧩 Remets les mots dans l’ordre'};
function shuffle(a){a=a.slice();for(let k=0;k<8;k++){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}if(a.some((x,i)=>x!==i))return a;}return a.reverse();}
function renderEx(){
  const q=T.exercice[st.ex],type=q.type||'choix',Q=q.question;st.exWrong=false;st.exDone=false;
  $('#exRole').textContent=(st.duel?Shell.duelLabel()+' · ':'')+EX_ROLE[type];
  $('#exNum').textContent=`Question ${st.ex+1} / ${T.exercice.length}`;
  $('#exImg').src=img(q.qui,'talking');
  $('#exQ').innerHTML=type==='ecoute'
    ?`<button class="big-listen" id="exListen" aria-label="Écouter">🔊</button><div class="qar ar ex-hide" id="exAr">${Q.ar}</div><div class="wt tr-opt ex-tr ex-hide" id="exTr">${Q.tr}</div><div class="ex-tip" id="exTip">Réécouter</div>`
    :`<div class="qar ar">${Q.ar}</div><div class="wt tr-opt ex-tr">${Q.tr}</div><div class="line-fr" style="border:none;padding:0;margin:0">${Q.fr}</div>
    <button class="replay" id="exListen" style="margin:6px auto 0">🔊 Réécouter</button>`;
  const zone=$('#choices');zone.className='choices'+(type==='ordre'?' ordre':'');
  if(type==='ordre')renderOrdre(q,zone);
  else{zone.innerHTML=q.choix.map((c,i)=>`<button class="choice" data-i="${i}"><span class="ic">${c.ic}</span>${c.ar?`<span class="ar">${c.ar}</span>`:`<span class="cfr">${c.fr}</span>`}</button>`).join('');
    $$('.choice').forEach(b=>b.onclick=()=>answer(q,+b.dataset.i,b));}
  $('#hint').className='hint';$('#cta').disabled=true;$('#cta').textContent=st.ex<T.exercice.length-1?'Question suivante':st.duel?'Voir le résultat du défi':'Étape terminée ✓';
  $('#exListen').onclick=()=>sayClip(Q.audio,Q.ar);
  setTimeout(()=>{if(st.screen===3&&T.exercice[st.ex]===q)sayClip(Q.audio,Q.ar);},350);
}
/* bonne réponse : commune aux 3 types */
function exWin(q,audio,text){st.exDone=true;st.exRes[st.ex]={cle:q.cle,first:!st.exWrong};
  $('#hint').className='hint show good';$('#hint').textContent=st.exWrong?'Oui, c’est la bonne réponse !':'Bravo, du premier coup ! 🎉';
  $('#exImg').src=img(q.qui,'celebrating');sfx('ok');confetti(16);if(text)sayClip(audio,text);$('#cta').disabled=false;}
function exMiss(q){st.exWrong=true;$('#hint').className='hint show';$('#hint').textContent='💡 '+q.indice;$('#exImg').src=img(q.qui,'thinking');sfx('ko');}
function answer(q,i,b){
  if(st.exDone)return;const c=q.choix[i];
  if(c.ok){b.classList.add('good');$$('.choice').forEach(x=>x.disabled=true);
    if(q.type==='ecoute'){$('#exAr').classList.remove('ex-hide');$('#exTr').classList.remove('ex-hide');$('#exTip').textContent=q.question.fr;}
    exWin(q,c.audio,c.ar);}
  else{b.classList.add('bad');b.disabled=true;exMiss(q);}
}
/* type « ordre » : l'élève touche les mots pour construire la phrase (q.mots est dans le bon ordre) */
function renderOrdre(q,zone){
  const n=q.mots.length,order=shuffle([...Array(n).keys()]);let picked=[];
  zone.innerHTML=`<div class="ord-goal">${q.but}</div><div class="ord-answer" id="ordA"></div><div class="ord-bank" id="ordB"></div>`;
  const tile=(i,used)=>{const m=q.mots[i];return `<button class="tile${used?' used':''}" data-i="${i}"${used?' disabled':''}><span class="ic">${m.ic}</span><span class="ar">${m.ar}</span><span class="wt tr-opt">${m.tr}</span></button>`;};
  function draw(){
    $('#ordA').innerHTML=picked.map(i=>tile(i)).join('')+'<span class="slot"></span>'.repeat(n-picked.length);
    $('#ordB').innerHTML=order.map(i=>tile(i,picked.includes(i))).join('');
    $$('#ordB .tile:not(.used)').forEach(b=>b.onclick=()=>{if(st.exDone||picked.length>=n)return;picked.push(+b.dataset.i);sfx('flip');draw();if(picked.length===n)check();});
    $$('#ordA .tile').forEach(b=>b.onclick=()=>{if(st.exDone)return;$('#ordA').classList.remove('bad');picked=picked.filter(i=>i!==+b.dataset.i);sfx('flip');draw();});
  }
  function check(){
    const full=q.mots.map(m=>m.ar).join(' ');
    if(picked.map(i=>q.mots[i].ar).join(' ')===full){$('#ordA').classList.add('good');$$('#choices .tile').forEach(b=>b.disabled=true);exWin(q,q.audio,full);}
    else{$('#ordA').classList.add('bad');exMiss(q);const mine=picked;
      setTimeout(()=>{if(T.exercice[st.ex]!==q||st.exDone||picked!==mine||st.screen!==3)return;$('#ordA').classList.remove('bad');picked=[];draw();},1100);}
  }
  draw();
}

/* =============== ÉCRAN 5 — LE BILAN =============== */
function renderRecap(){
  const first=st.exRes.filter(r=>r&&r.first).length,done=st.exRes.filter(Boolean).length,nEx=T.exercice.length;
  const repOk=Object.values(st.repRes).filter(v=>v==='ok').length;
  const stars=done<nEx?1:first===nEx?3:first>=nEx-1?2:1;
  const toReview=id=>st.repRes[id]==='ko'||st.exRes.some(r=>r&&r.cle===id&&!r.first);
  const practiced=id=>st.repRes[id]||st.exRes.some(r=>r&&r.cle===id);
  const tagOf=id=>toReview(id)?['ko','à revoir']:practiced(id)?['ok','acquis']:['','pas encore pratiqué'];
  const dn=window.Shell?Shell.doneSet():new Set();
  const mini=`<div class="mini"><span>Départ</span>${STEPS.map((s,i)=>`<i class="${i===4?'cur':dn.has(i)?'ok':''}">${s.ic}</i>`).join('<b></b>')}<span>Arrivée</span></div>`;
  $('#recap').innerHTML=mini+`<div class="stars">${[1,2,3].map(i=>`<span class="${i<=stars?'':'off'}">⭐</span>`).join('')}</div>
    <h3>${stars===3?'Bravo, thème réussi !':'Bien joué, continue !'}</h3>
    <div class="stats"><div class="stat"><b>${st.seen.size}/${T.cles.length}</b>cartes découvertes</div>
      <div class="stat"><b>${first}/${nEx}</b>réponses du premier coup</div>
      <div class="stat"><b>${repOk}/${T.cles.length}</b>expressions répétées</div></div>
    <ul class="learned">${T.cles.map(c=>{const t=tagOf(c.id);return `<li><span>${c.ic}</span><span>${c.fr}</span><span class="ar">${c.ar}</span>
      <span class="tag ${t[0]}">${t[1]}</span></li>`;}).join('')}</ul>
    <div class="rep-btns"><button class="pill ghost" id="again">🔁 Revoir la scène</button></div>
    <div class="privacy">Ces résultats restent sur cet appareil. Dans l’application, le prof les retrouvera dans le suivi de l’élève.</div>`;
  $('#again').onclick=()=>{st.line=0;go(0);};
  $$('#s5 .char').forEach(c=>{c.classList.add('jump');setTimeout(()=>c.classList.remove('jump'),1500);});
  sfx('ok');confetti(50);
}

/* ---------------- liens avec l'application (shell.js) ---------------- */
function summary(){
  const first=st.exRes.filter(r=>r&&r.first).length,done=st.exRes.filter(Boolean).length,nEx=T.exercice.length;
  const stars=done<nEx?1:first===nEx?3:first>=nEx-1?2:1;
  const bad=c=>st.repRes[c.id]==='ko'||st.exRes.some(r=>r&&r.cle===c.id&&!r.first);
  const good=c=>st.repRes[c.id]==='ok'||st.exRes.some(r=>r&&r.cle===c.id&&r.first);
  return {first,done,nEx,stars,nCles:T.cles.length,review:T.cles.filter(bad).map(c=>({fr:c.fr,ar:c.ar})),acquis:T.cles.filter(c=>good(c)&&!bad(c)).length};
}
function endDuel(){if(st.keep){st.ex=st.keep.ex;st.exRes=st.keep.exRes;st.keep=null;}st.duel=false;document.body.classList.remove('duel');}
window.Lesson={
  start(i,ligne){if(st.duel)endDuel();if(i===0){st.line=Math.min(ligne||0,T.scene.length-1);}
    if(i===3&&st.exRes.filter(Boolean).length===T.exercice.length){st.ex=0;st.exRes=[];}
    go(i);},
  restart(){if(st.duel)endDuel();restart();},
  duel(){if(!st.duel)st.keep={ex:st.ex,exRes:st.exRes};st.duel=true;st.ex=0;st.exRes=[];document.body.classList.add('duel');go(3);},
  stop(){stopVoice();st.auto=false;if(st.duel)endDuel();},
  summary
};
go(0);
})();
