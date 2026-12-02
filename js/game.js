{
const $=id=>document.getElementById(id);
const svg=$('stage'),box=$('box');
/* every coat belongs to one name, and that name always gets it.
   Tsuki, Bella, Bella Rosa, Hobbes, Sugar, Boots, Waffle and Toby are real cats, drawn from photos. */
const coats=[
 {name:'Biscuit',c:'#e8873a',cd:'#b85d1e',cl:'#f8d7b0',eye:'#b9e05a',wk:'#fff',st:1},
 {name:'Gizmo',c:'#9c9ca3',cd:'#5e5e67',cl:'#e1e1e4',eye:'#f2c230',wk:'#fff',st:1},
 {name:'Sir Fluff',c:'#2b2b31',cd:'#2b2b31',cl:'#f4f4f4',eye:'#9fdc5c',wk:'#fff',st:0,dk:1},
 {name:'Mochi',c:'#f0d9b0',cd:'#d3b27c',cl:'#fff6e6',eye:'#5fb3e8',wk:'#8a7a60',st:1},
 {name:'Muffin',c:'#8a6440',cd:'#4d3620',cl:'#e6cfae',eye:'#c8e04a',wk:'#fff',st:1},
 {name:'Pickles',c:'#f6f1e7',cd:'#f6f1e7',cl:'#fffdf8',eye:'#e8a33a',wk:'#9a948a',st:0,pat:'calico',p1:'#e08a3c',p2:'#2b2b31',ear:'#e08a3c',tail:'#2b2b31'},
 {name:'Tofu',c:'#efe3cf',cd:'#efe3cf',cl:'#fbf5ea',eye:'#5aa9e6',wk:'#fff',st:0,pat:'siamese',pt:'#4a3426',ear:'#4a3426',tail:'#4a3426',paw:'#4a3426'},
 {name:'Tsuki',c:'#7f8792',cd:'#7f8792',cl:'#f7f5f0',eye:'#c6d98a',wk:'#c3c7cc',st:0,pat:'bicolor',paw:'#f7f5f0'},
 /* Bella: a calico (mostly tortie, white underneath). Her face is orange with black down the forehead
    and around one eye, and one dark ear. Bella Rosa (next) is the only all-black cat. */
 {name:'Bella',c:'#7b583b',cd:'#7b583b',cl:'#f7f3ec',eye:'#c9c463',wk:'#fff',st:0,pat:'tortie',p1:'#dc9a52',p2:'#2a2420',ear:'#dc9a52',earL:'#3a2e26',tail:'#6e5c4c',paw:'#f7f3ec'},
 {name:'Bella Rosa',c:'#1f1f24',cd:'#1f1f24',cl:'#34343b',eye:'#e2c35a',wk:'#cfcfd6',st:0,dk:1},
 /* Hobbes: fluffy lynx point, pale body, dark striped mask, dark tail, blue eyes (st:'head' = stripes on the face only) */
 {name:'Hobbes',c:'#b6a58c',cd:'#4a3c34',cl:'#f6f0e6',eye:'#8fbfe0',wk:'#fff',st:'head',pat:'siamese',pt:'#76665a',ear:'#5e4f45',tail:'#4e4038',paw:'#f6f0e6'},
 /* Sugar: pale ginger, close to cream, with faint stripes; white muzzle and chin, with a narrow blaze up to between the eyes */
 {name:'Sugar',c:'#f2cf9f',cd:'#e2b27c',cl:'#fbf4ea',eye:'#b4c29a',wk:'#fff',st:1,pat:'whiteface'},
 /* Boots: black with a white bib on the chest and a white belly (the muzzle and paws stay black) */
 {name:'Boots',c:'#1f1f24',cd:'#1f1f24',cl:'#34343b',eye:'#cdc66a',wk:'#cfcfd6',st:0,dk:1,pat:'locket',p1:'#f4f4f4',belly:'#f4f4f4'},
 /* Waffle: fluffy, mostly white, with black ears and cap, black patches on the back and a black tail */
 {name:'Waffle',c:'#f6f4ef',cd:'#f6f4ef',cl:'#fffdf8',eye:'#b5cf7a',wk:'#9a948a',st:0,pat:'calico',p1:'#26262c',p2:'#26262c',ear:'#26262c',tail:'#26262c',paw:'#fffdf8'},
 /* Toby: ginger and white, same pattern as Tsuki, with white front legs */
 {name:'Toby',c:'#e2a66c',cd:'#e2a66c',cl:'#fbf6ee',eye:'#c9b263',wk:'#fff',st:0,pat:'bicolor',paw:'#fbf6ee',leg:'#fbf6ee'}];
/* ---------- text in English and Danish; follows the site's DA | EN toggle ---------- */
const TXT={
 en:{coat:['ginger tabby','grey tabby','tuxedo','cream cat','brown tabby','calico','Siamese','grey and white cat','calico','black cat','fluffy lynx point','light ginger tabby','black cat with a white bib and belly','white cat with black patches','ginger and white cat'],
  meet:(n,c)=>'Meet '+n+', a '+c+'.',
  unknown:'Temperament: unknown. Every cat is different.',
  temper:(n,p,belly,rand)=>'Temperament: '+n+' puts up with about '+p+' seconds of petting. '+(belly?'The belly is a trap.':'The belly is off limits.')+(rand?' Prone to random bites.':''),
  fur:n=>'Against the fur? '+n+' did not like that.',
  bellyBold:'Belly rubs… bold move.',bellyOk:'Belly rubs… it seems to be allowing it?',bellyNo:'Not a belly cat.',
  tail:'Hands off the tail.',
  randomBite:n=>'Out of nowhere! '+n+' bit you for no reason at all.',bite:n=>'Ow! '+n+' got you.',
  dodge:'Snap! You pulled away just in time.',forgiven:n=>n+' has forgiven you. Probably.',
  awake:n=>n+' is awake. Go ahead, pet it.',
  nap:n=>n+' got bored and fell asleep.',
  chomp:'CHOMP',snap:'snap!',soundOn:'Sound on',soundOff:'Sound off',
  mood:{calm:'Relaxed',annoyed:'Tail twitching',warning:'Ears back, tail lashing',windup:'!!!',strike:'!!!',sulk:'Sulking',purring:'Purring',waiting:'Waiting to be petted',asleep:'Asleep'},
  title:'Pet at Your Own Risk',scene:'A cat lying on a rug, waiting to be petted'},
 da:{coat:['rødstribet kat','gråstribet kat','sort-hvid kat','cremefarvet kat','brunstribet kat','trefarvet kat','siameser','grå og hvid kat','trefarvet kat','sort kat','langhåret lynx point','lys rødstribet kat','sort kat med hvidt bryst og hvid mave','hvid kat med sorte pletter','rød og hvid kat'],
  meet:(n,c)=>'Mød '+n+', en '+c+'.',
  unknown:'Temperament: ukendt. Alle katte er forskellige.',
  temper:(n,p,belly,rand)=>'Temperament: '+n+' finder sig i cirka '+p+' sekunders klap. '+(belly?'Maven er en fælde.':'Maven er forbudt område.')+(rand?' Bider gerne helt uden grund.':''),
  fur:n=>'Mod hårene? Det var '+n+' ikke vild med.',
  bellyBold:'Mavekløe… modigt.',bellyOk:'Mavekløe… den lader til at finde sig i det?',bellyNo:'Ikke en mavekat.',
  tail:'Fingrene væk fra halen.',
  randomBite:n=>'Helt ud af det blå! '+n+' bed dig uden grund.',bite:n=>'Av! '+n+' fik fat i dig.',
  dodge:'Hap! Du trak hånden til dig i sidste sekund.',forgiven:n=>n+' har tilgivet dig. Nok.',
  awake:n=>n+' er vågen. Klap bare løs.',
  nap:n=>n+' kedede sig og faldt i søvn.',
  chomp:'HAPS',snap:'hap!',soundOn:'Lyd til',soundOff:'Lyd fra',
  mood:{calm:'Afslappet',annoyed:'Halen dirrer',warning:'Ørerne tilbage, halen pisker',windup:'!!!',strike:'!!!',sulk:'Surmuler',purring:'Spinder',waiting:'Venter på at blive klappet',asleep:'Sover'},
  title:'Klap på eget ansvar',scene:'En kat, der ligger på et tæppe og venter på at blive klappet'}};
/* seconds as a stopwatch: 75 -> "1:15" */
const clock=t=>{t=Math.floor(t);return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')};
const tx=()=>TXT[document.documentElement.lang==='da'?'da':'en'];
let lastMsg=null;
function say(key,...a){lastMsg=key?[key,a]:null;showMsg()}
function showMsg(){const v=lastMsg&&tx()[lastMsg[0]];$('msg').textContent=!v?'':typeof v==='function'?v(...lastMsg[1]):v}
function showWho(){$('who').textContent=tx().meet(cat.name,tx().coat[coats.indexOf(cat.coat)])}
function showTemper(){$('temper').textContent=cat.revealed?tx().temper(cat.name,Math.round(cat.patience),cat.belly,cat.rand>.03):tx().unknown}
function applyLang(){
  document.title=tx().title+' · Taylor Ulsh';$('stage').setAttribute('aria-label',tx().scene);
  $('snd').textContent=soundOn?tx().soundOn:tx().soundOff;
  if(cat){showWho();showTemper();showMsg()}
}
new MutationObserver(applyLang).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
const names=[...new Set(coats.map(c=>c.name))];
const rnd=(a,b)=>a+Math.random()*(b-a), pick=a=>a[Math.floor(Math.random()*a.length)];
let best=0; try{best=+localStorage.getItem('pyor-best')||0}catch(e){}
const stats={bites:0,dodges:0};
function saveBest(){try{localStorage.setItem('pyor-best',String(best))}catch(e){}}
addEventListener('pagehide',saveBest);
document.addEventListener('visibilitychange',()=>{if(document.hidden)saveBest()});

/* ---------- sound, all synthesized ---------- */
let soundOn=true; try{soundOn=localStorage.getItem('pyor-sound')!=='off'}catch(e){}
let AC=null,master=null,noiseBuf=null,purrOut=null,purrTarget=0,lastGrowl=-9,silentEl=null;
function audio(){
  if(!soundOn) return;
  if(!AC){
    try{
      AC=new (window.AudioContext||window.webkitAudioContext)();
      master=AC.createGain();master.gain.value=.9;master.connect(AC.destination);
      noiseBuf=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);
      const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
      setupPurr();
    }catch(e){AC=null;return}
  }
  if(AC.state!=='running') AC.resume().catch(()=>{});
  /* iOS: play a silent buffer inside the tap to unlock Web Audio */
  try{const b=AC.createBufferSource();b.buffer=AC.createBuffer(1,1,22050);b.connect(AC.destination);b.start(0)}catch(e){}
  /* iOS: a looping silent <audio> element moves the page to the "playback" audio channel,
     so sound still plays when the ringer switch is on silent */
  if(!silentEl){
    try{
      const n=4000,buf=new ArrayBuffer(44+n),v=new DataView(buf);
      const w=(o,s)=>{for(let i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i))};
      w(0,'RIFF');v.setUint32(4,36+n,true);w(8,'WAVE');w(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);
      v.setUint32(24,8000,true);v.setUint32(28,8000,true);v.setUint16(32,1,true);v.setUint16(34,8,true);w(36,'data');v.setUint32(40,n,true);
      for(let i=0;i<n;i++)v.setUint8(44+i,128);
      silentEl=new Audio(URL.createObjectURL(new Blob([buf],{type:'audio/wav'})));
      silentEl.loop=true;silentEl.setAttribute('playsinline','');
    }catch(e){silentEl=null}
  }
  if(silentEl&&silentEl.paused){const p=silentEl.play();if(p&&p.catch)p.catch(()=>{})}
}
const PURR_GAIN=.6; /* about 60% of the first purr's loudness, so it sits under the other sounds */
function noise(){const n=AC.createBufferSource();n.buffer=noiseBuf;n.loop=true;return n}
/* Purr: ~12 s of purring built sample by sample, then looped. Soft "throat taps" ~24/s,
   uneven in strength and spacing. It never stops: a short in-breath, a longer out-breath,
   then a pause of varying length (still purring, quieter) before the next breath. */
function purrBuffer(){
  const sr=AC.sampleRate,sch=[];let T=0;
  while(T<12){
    for(const [dur,l,r,b] of [[rnd(.3,1),.28,rnd(23,25),.1],[rnd(.4,.6),.5,rnd(25.5,27.5),.35],[rnd(1.4,2.1),1,rnd(23.5,25.5),.15]]){
      sch.push([dur,l*rnd(.85,1.05),r,b]);T+=dur;
    }
  }
  sch.push([.4,.28,24,.1]);
  const len=Math.round(sch.reduce((n,g)=>n+g[0],0)*sr),buf=AC.createBuffer(1,len,sr),d=buf.getChannelData(0);
  const a=1-Math.exp(-1/(sr*.09));
  let i=0,ph=1,rate=24,amp=1,w=.008,L=.28,R=24,B=.1;
  for(const [dur,tl,tr,tb] of sch){
    const n=Math.round(dur*sr);
    for(let j=0;j<n&&i<len;j++,i++){
      L+=(tl-L)*a;R+=(tr-R)*a*.5;B+=(tb-B)*a;
      ph+=rate/sr; if(ph>=1){ph-=1;rate=R*rnd(.9,1.1);amp=rnd(.6,1);w=rnd(.006,.011)}
      const tt=ph/rate,pulse=tt<w?.5-.5*Math.cos(2*Math.PI*tt/w):0;
      const br=(Math.random()*2-1)*Math.sin(Math.PI*Math.min(ph,.5)/.5)**2;
      d[i]=(pulse*(1-B)+br*B)*amp*L;
    }
  }
  return buf;
}
function setupPurr(){
  const src=AC.createBufferSource();src.buffer=purrBuffer();src.loop=true;
  const f=(type,freq,Q,gain=0)=>{const n=AC.createBiquadFilter();n.type=type;n.frequency.value=freq;n.Q.value=Q;n.gain.value=gain;return n};
  const chain=[f('highpass',60,0),f('peaking',150,3,9),f('peaking',380,2.5,6),f('lowpass',900,0)];
  const amp=AC.createGain();amp.gain.value=PURR_GAIN;
  purrOut=AC.createGain();purrOut.gain.value=0;
  let n=src;for(const c of chain){n.connect(c);n=c}
  n.connect(amp);amp.connect(purrOut);purrOut.connect(master);
  src.start();
}
function setPurr(v){
  if(!AC||!purrOut) return;
  if(!soundOn) v=0;
  if(Math.abs(v-purrTarget)>.01){purrTarget=v;purrOut.gain.setTargetAtTime(v,AC.currentTime,.2)}
}
function env(g,t,peak,a,dur){g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(.001,t+dur)}
function ok(){return soundOn&&AC}
function hiss(len=.6){
  if(!ok()) return; const t=AC.currentTime;
  const n=noise(),hp=AC.createBiquadFilter();hp.type='highpass';hp.frequency.value=2800;
  const bp=AC.createBiquadFilter();bp.type='peaking';bp.frequency.value=5500;bp.gain.value=8;
  const g=AC.createGain();env(g,t,.55,.04,len);
  n.connect(hp);hp.connect(bp);bp.connect(g);g.connect(master);n.start(t);n.stop(t+len+.05);
}
function meow(pitch=1,len=.55){
  if(!ok()) return; const t=AC.currentTime;
  const o=AC.createOscillator();o.type='sawtooth';
  o.frequency.setValueAtTime(480*pitch,t);o.frequency.linearRampToValueAtTime(820*pitch,t+len*.35);o.frequency.linearRampToValueAtTime(420*pitch,t+len);
  const f=AC.createBiquadFilter();f.type='bandpass';f.Q.value=4;
  f.frequency.setValueAtTime(900,t);f.frequency.linearRampToValueAtTime(1900,t+len*.4);f.frequency.linearRampToValueAtTime(750,t+len);
  const g=AC.createGain();env(g,t,.35,.06,len);
  o.connect(f);f.connect(g);g.connect(master);o.start(t);o.stop(t+len+.05);
}
function growl(){
  if(!ok()||S.t-lastGrowl<1.2) return; lastGrowl=S.t; const t=AC.currentTime,len=.8;
  const o=AC.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(95,t);o.frequency.linearRampToValueAtTime(80,t+len);
  const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=520;
  const trem=AC.createGain();trem.gain.value=.5;
  const l=AC.createOscillator();l.frequency.value=13;const lg=AC.createGain();lg.gain.value=.5;l.connect(lg);lg.connect(trem.gain);
  const g=AC.createGain();env(g,t,.45,.12,len);
  o.connect(lp);lp.connect(trem);trem.connect(g);g.connect(master);o.start(t);l.start(t);o.stop(t+len+.05);l.stop(t+len+.05);
}
function chomp(){
  if(!ok()) return; const t=AC.currentTime;
  for(const dt of [0,.09]){
    const n=noise(),lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1400;
    const g=AC.createGain();env(g,t+dt,.8,.005,.09);n.connect(lp);lp.connect(g);g.connect(master);n.start(t+dt);n.stop(t+dt+.12);
  }
  const o=AC.createOscillator();o.type='sine';o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(45,t+.25);
  const g=AC.createGain();env(g,t,.7,.005,.3);o.connect(g);g.connect(master);o.start(t);o.stop(t+.35);
  setTimeout(()=>meow(1.5,.4),180);
}
function whoosh(){
  if(!ok()) return; const t=AC.currentTime,len=.35;
  const n=noise(),bp=AC.createBiquadFilter();bp.type='bandpass';bp.Q.value=2;
  bp.frequency.setValueAtTime(400,t);bp.frequency.exponentialRampToValueAtTime(3000,t+len);
  const g=AC.createGain();env(g,t,.4,.05,len);n.connect(bp);bp.connect(g);g.connect(master);n.start(t);n.stop(t+len+.05);
  const c=AC.createOscillator();c.type='square';c.frequency.value=1800;const cg=AC.createGain();env(cg,t,.12,.002,.04);
  c.connect(cg);cg.connect(master);c.start(t);c.stop(t+.06);
}
function setSound(on){
  soundOn=on;try{localStorage.setItem('pyor-sound',on?'on':'off')}catch(e){}
  const b=$('snd');b.textContent=on?tx().soundOn:tx().soundOff;b.setAttribute('aria-pressed',String(on));
  if(!on){setPurr(0);if(silentEl)silentEl.pause()}
}
let cat,S;
const P={x:0,y:0,in:false,last:null};

/* Bite marks: five spots on the hand, used in turn (after the fifth, the oldest is reused).
   Each mark stays for MARK_STAY seconds, then fades out over MARK_FADE seconds. */
const MARK_STAY=10,MARK_FADE=3;
const MARK_SPOTS=[ // [x, y, rotation, size] in the hand's own coordinates
  [4,7,0,1],       // middle of the palm
  [-12,23,-12,.75],// lower palm
  [-7,-17,8,.85],  // across the first two fingers
  [15,-15,-8,.85], // across the last two fingers
  [36,5,-35,.7]];  // thumb
const marks=MARK_SPOTS.map(([x,y,r,k])=>{
  const g=document.createElementNS('http://www.w3.org/2000/svg','g');
  g.setAttribute('transform','translate('+x+' '+y+') rotate('+r+') scale('+k+')');
  g.innerHTML='<circle cx="-8" cy="-5" r="4"/><circle cx="8" cy="-5" r="4"/><circle cx="-5" cy="5" r="3"/><circle cx="5" cy="5" r="3"/>';
  g.style.opacity=0;$('marks').appendChild(g);
  return {g,life:0};
});
let nextMark=0;
function addBiteMark(){marks[nextMark].life=MARK_STAY+MARK_FADE;nextMark=(nextMark+1)%marks.length}
const parts=[];
let awake=false;

/* "New cat" deals from a shuffled deck: every cat comes once, in a random order, before the deck is
   reshuffled. So no cat is missing for long, and the same cat never comes twice in a row. */
let deck=[];
function nextName(){
  if(!deck.length){
    deck=names.slice();
    for(let i=deck.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]]}
    if(cat&&deck.length>1&&deck[deck.length-1]===cat.name) deck.unshift(deck.pop()); // not the same cat across a reshuffle
  }
  return deck.pop();
}
function newCat(){
  if(cat) saveBest();
  const name=nextName();
  const coat=pick(coats.filter(c=>c.name===name));
  cat={name,coat,patience:rnd(5,17),touchy:rnd(.7,1.5),rand:rnd(.008,.045),belly:Math.random()<.7,revealed:false};
  const g=svg.style; // coat colours for the cat and its portrait
  g.setProperty('--c',coat.c);g.setProperty('--cd',coat.cd);g.setProperty('--cl',coat.cl);g.setProperty('--eye',coat.eye);g.setProperty('--wk',coat.wk);
  for(const k of ['p1','p2','pt','ear','tail','paw','leg','belly','earL']) coat[k]?g.setProperty('--'+k,coat[k]):g.removeProperty('--'+k);
  for(const p of ['calico','siamese','bicolor','whiteface','locket','tortie']) svg.classList.toggle(p,coat.pat===p);
  $('cat').classList.toggle('dark',!!coat.dk);
  document.querySelectorAll('.stripes').forEach(s=>s.style.display=coat.st&&(coat.st!=='head'||s.closest('#head'))?'':'none');
  S={t:0,happy:15,irr:0,state:'calm',timer:0,petTime:0,lastPet:-9,streak:0,bellyT:0,tp:0,lunge:{x:0,y:0},look:{x:0,y:0},random:false,lastWarn:-9};
  showWho();showTemper();
  say(null);
  if(awake) setTimeout(()=>meow(rnd(.85,1.2)),120);
}

function toSvg(e){const pt=svg.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;return pt.matrixTransform(svg.getScreenCTM().inverse())}
function zone(p){
  if(Math.hypot(p.x-165,p.y-205)<78) return 'head';
  if(p.x>485&&p.y>168&&p.y<312) return 'tail';
  const inBody=((p.x-325)/175)**2+((p.y-250)/76)**2<=1, inHaunch=((p.x-455)/72)**2+((p.y-262)/58)**2<=1;
  if(inBody||inHaunch) return p.y>276?'belly':'back';
  return null;
}
function spawn(text,x,y,cls){parts.push({text,x,y,cls,life:1.2,vx:rnd(-12,12)})}

function stroke(dx,dy,p){
  const d=Math.hypot(dx,dy); if(d<.5) return;
  const z=zone(p); if(!z) return;
  if(!awake||S.state==='windup'||S.state==='strike') return;
  S.lastPet=S.t;
  const k=cat.touchy;
  if(S.state==='sulk'){S.irr+=d*.28*k; if(Math.random()<.04) spawn('!',p.x,p.y-30,'t-bang'); return}
  if(z==='head'){S.happy+=d*.06;S.irr+=d*.006*k}
  else if(z==='back'){
    if(dx>=-1){S.happy+=d*.05;S.irr+=d*.008*k}
    else{S.irr+=d*.09*k; if(S.t-S.lastWarn>2){say('fur',cat.name);S.lastWarn=S.t;meow(.7,.35)}}
  }
  else if(z==='belly'){
    S.bellyT+=d;
    if(cat.belly&&S.bellyT>140){S.irr+=d*.35*k}
    else{S.happy+=d*.02;S.irr+=d*(cat.belly?.012:.05)*k}
    if(S.t-S.lastWarn>3){say(!cat.revealed?'bellyBold':cat.belly?'bellyOk':'bellyNo');S.lastWarn=S.t}
  }
  else if(z==='tail'){S.irr+=d*.15*k; if(S.t-S.lastWarn>2){say('tail');S.lastWarn=S.t;meow(.75,.4)}}
  if(S.happy>40&&Math.random()<.035) spawn('♥',p.x,p.y-30,'t-heart');
}

svg.addEventListener('pointerdown',e=>{audio();const p=toSvg(e);P.in=true;P.last=p;P.x=p.x;P.y=p.y;if(awake)$('hand').style.display=''});
svg.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'&&e.buttons===0) return;
  const p=toSvg(e); P.in=true; if(awake)$('hand').style.display='';
  if(P.last) stroke(p.x-P.last.x,p.y-P.last.y,p);
  P.last=p;P.x=p.x;P.y=p.y;
});
/* Pulling the hand away. With a mouse, the hand hides when the pointer leaves the scene.
   With a finger, the hand slides off the cat to a resting spot and stays visible,
   so the bite marks can still be seen. */
const REST={x:564,y:384}; // bottom-right corner, below the tail; all five bite-mark spots stay visible
const away=e=>{
  P.in=false;P.last=null;
  if(e&&e.pointerType==='mouse'){P.rest=false;$('hand').style.display='none'}
  else if(awake) P.rest=true;
};
svg.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse') away()});
svg.addEventListener('pointercancel',away);
svg.addEventListener('pointerleave',away);

function windup(t,random){S.state='windup';S.timer=t;S.random=random;spawn('Hsss!',150,105,'t-bang');hiss(t+.25)}
function strike(){
  const near=P.in&&(zone(P)||Math.hypot(P.x-165,P.y-205)<170);
  S.state='strike';S.timer=.35;
  const dx=P.in?P.x-165:40,dy=P.in?P.y-205:0,L=Math.hypot(dx,dy)||1,m=Math.min(L,70);
  S.lunge={x:dx/L*m,y:dy/L*m};
  if(near){
    stats.bites++;addBiteMark();
    box.classList.remove('shake');void box.offsetWidth;box.classList.add('shake');
    // Safari on iPhone tints its top and bottom bars from fixed elements at the screen edges,
    // and keeps that colour while the element exists, even at opacity 0. So the flash is only
    // shown during the bite and hidden again once it has faded.
    const f=$('flash');clearTimeout(f.hideT);f.hidden=false;f.classList.add('on');
    setTimeout(()=>f.classList.remove('on'),60);f.hideT=setTimeout(()=>{f.hidden=true;},450);
    spawn(tx().chomp,P.x,P.y-100,'t-bang'); /* above the fingertips, so the hand doesn't cover it */chomp();    say(S.random?'randomBite':'bite',cat.name);
  }else{
    stats.dodges++;spawn(tx().snap,200,130,'t-grr');whoosh();
    say('dodge');
  }
  saveBest();
  S.streak=0;S.petTime=0;S.bellyT=0;
  if(!cat.revealed){cat.revealed=true;
    showTemper();
  }
}

let last=performance.now();
function frame(now){
  const dt=Math.min(.05,(now-last)/1000);last=now;S.t+=dt;
  const petting=S.t-S.lastPet<.35;
  if(petting){S.petTime+=dt;if(S.state!=='sulk'){S.streak+=dt;if(S.streak>best)best=S.streak}}
  else if(S.t-S.lastPet>1.5){S.petTime=Math.max(0,S.petTime-dt*4)}
  const st=S.state;
  if(st==='calm'||st==='annoyed'||st==='warning'){
    if(petting){
      if(S.petTime>cat.patience) S.irr+=((S.petTime-cat.patience)*1.6+3)*cat.touchy*dt;
      if(Math.random()<cat.rand*dt){windup(.3,true)}
    }else{S.irr=Math.max(0,S.irr-10*dt);S.happy=Math.max(0,S.happy-3*dt);S.bellyT=Math.max(0,S.bellyT-60*dt)}
    S.happy=Math.min(100,S.happy);
    if(S.state!=='windup'){
      if(S.irr>=100) windup(.55,false);
      else S.state=S.irr>70?'warning':S.irr>40?'annoyed':'calm';
    }
    if(S.state==='warning'&&Math.random()<dt*1.4){spawn('grr',rnd(120,210),rnd(100,130),'t-grr');growl()}
    if(S.state==='calm'&&petting&&S.happy>50&&Math.random()<dt*1.3) spawn('prrr',rnd(120,230),rnd(105,140),'t-purr');
  }else if(st==='windup'){S.timer-=dt;if(S.timer<=0)strike()}
  else if(st==='strike'){S.timer-=dt;if(S.timer<=0){S.state='sulk';S.timer=rnd(3,5);S.irr=55}}
  else if(st==='sulk'){
    S.timer-=dt;S.irr=Math.max(40,S.irr-4*dt);
    if(S.irr>=100) windup(.25,false);
    else if(S.timer<=0){S.state='calm';S.irr=25;S.happy=10;say('forgiven',cat.name)}
  }
  const purring=S.state==='calm'&&S.happy>35&&S.t-S.lastPet<1.2;
  setPurr(purring?Math.min(.6,.2+S.happy/200):0);
  render(dt,petting);
  requestAnimationFrame(frame);
}

function render(dt,petting){
  const s=S.state;
  const [sp,amp]={calm:[1.2,5],annoyed:[3.5,12],warning:[8,22],windup:[14,30],strike:[14,30],sulk:[5,15]}[s];
  S.tp+=dt*sp;
  $('tail').setAttribute('transform','rotate('+(Math.sin(S.tp)*amp).toFixed(2)+' 495 282)');
  const ear=(s==='windup'||s==='strike')?42:s==='sulk'?22:Math.min(35,S.irr*.35);
  $('earL').setAttribute('transform','rotate('+(-ear)+' -34 -48)');
  $('earR').setAttribute('transform','rotate('+ear+' 34 -48)');
  let ry=11,prx=4,shut=false;
  if(s==='windup'||s==='strike'){ry=14;prx=10}
  else if(s==='sulk'){shut=true}
  else if(s==='warning'){ry=12.5;prx=7}
  else if(s==='annoyed'){ry=8;prx=3}
  else if(petting&&S.happy>50){shut=true}
  if(!awake){shut=true;if(Math.random()<dt*1.2)spawn('z',rnd(190,220),120,'t-purr')}
  $('openEyes').style.display=shut?'none':'';$('shutEyes').style.display=shut?'':'none';
  const pry=Math.min(9,ry-2);
  /* pupils follow the hand (or drift back to the middle) */
  let lx=0,ly=0;
  if(P.in&&awake&&s!=='sulk'){const dx=P.x-165,dy=P.y-199,L=Math.hypot(dx,dy)||1;lx=dx/L;ly=dy/L}
  const ease=Math.min(1,dt*10);S.look.x+=(lx-S.look.x)*ease;S.look.y+=(ly-S.look.y)*ease;
  const ox=(S.look.x*(15-prx-2)).toFixed(2),oy=(S.look.y*Math.max(0,ry-pry-.5)).toFixed(2);
  for(const i of ['L','R']){$('e'+i).setAttribute('ry',ry);const q=$('p'+i);q.setAttribute('rx',prx);q.setAttribute('ry',pry);q.setAttribute('cx',ox);q.setAttribute('cy',oy)}
  const open=s==='windup'||s==='strike';
  $('openMouth').style.display=open?'':'none';$('mouth').style.display=open?'none':'';
  let hx=0,hy=0,sc=1,rot=0;
  if(s==='windup'){hy=8;hx=Math.sin(S.t*60)*1.5}
  if(s==='strike'){const k=Math.sin(Math.max(0,S.timer)/.35*Math.PI);hx=S.lunge.x*k;hy=S.lunge.y*k;sc=1+.1*k}
  if(s==='sulk'){rot=-12}
  $('headIn').setAttribute('transform','translate('+hx.toFixed(1)+' '+hy.toFixed(1)+') rotate('+rot+') scale('+sc.toFixed(3)+')');
  const br=1+.012*Math.sin(S.t*2.2);
  $('body').setAttribute('transform','translate(325 250) scale(1 '+br.toFixed(4)+') translate(-325 -250)');
  if(!P.in&&P.rest){const k=Math.min(1,dt*8);P.x+=(REST.x-P.x)*k;P.y+=(REST.y-P.y)*k}
  $('hand').setAttribute('transform','translate('+P.x.toFixed(1)+' '+P.y.toFixed(1)+')');
  for(const m of marks) if(m.life>0){m.life=Math.max(0,m.life-dt);m.g.style.opacity=Math.min(1,m.life/MARK_FADE).toFixed(3)}
  let h='';
  for(let i=parts.length-1;i>=0;i--){const q=parts[i];q.life-=dt;q.y-=34*dt;q.x+=q.vx*dt;if(q.life<=0){parts.splice(i,1);continue}
    h+='<text x="'+q.x.toFixed(1)+'" y="'+q.y.toFixed(1)+'" class="'+q.cls+'" opacity="'+Math.min(1,q.life*1.5).toFixed(2)+'" text-anchor="middle">'+q.text+'</text>'}
  $('fx').innerHTML=h;
  let m=s;
  if(s==='calm'&&petting&&S.happy>50) m='purring';
  if(s==='calm'&&!petting&&S.happy<5) m='waiting';
  if(!awake) m='asleep';
  $('mood').textContent=tx().mood[m];
  $('bar').style.width=Math.min(100,S.irr).toFixed(0)+'%';
  $('sBites').textContent=stats.bites;$('sDodges').textContent=stats.dodges;
  $('sStreak').textContent=clock(S.streak);$('sBest').textContent=clock(best);
}

$('newCat').addEventListener('click',()=>{audio();newCat()});
$('snd').addEventListener('click',()=>{setSound(!soundOn);if(soundOn)audio()});
/* Let go of the sound completely: close the audio and stop the silent <audio> loop.
   A tab left open in the background otherwise keeps holding the phone's audio, and the next
   time the game is opened the sound can fail until it's switched off and on. audio() builds
   everything fresh on the next tap. */
function releaseAudio(){
  if(silentEl){silentEl.pause();URL.revokeObjectURL(silentEl.src);silentEl.removeAttribute('src');silentEl.load();silentEl=null}
  if(AC){AC.close().catch(()=>{});AC=null;master=null;noiseBuf=null;purrOut=null;purrTarget=0}
}
/* The cat falls asleep when the tab is hidden or nobody has touched the game for a while.
   Waking it again is a tap, which also starts the sound fresh. */
const NAP_AFTER=3*60*1000; // 3 minutes
let lastActive=performance.now();
function nap(){
  if(awake){awake=false;box.classList.remove('awake');$('wake').hidden=false;say('nap',cat.name)}
  if(S.state==='windup'||S.state==='strike'){S.state='calm';S.timer=0} // a bite that was coming is called off
  P.in=false;P.rest=false;$('hand').style.display='none';
  releaseAudio();
}
for(const ev of ['pointerdown','pointermove','keydown']) document.addEventListener(ev,()=>{lastActive=performance.now()},{passive:true});
setInterval(()=>{if(awake&&performance.now()-lastActive>NAP_AFTER)nap()},10000);
document.addEventListener('visibilitychange',()=>{if(document.hidden)nap()});
addEventListener('pagehide',nap);
$('wake').addEventListener('click',()=>{lastActive=performance.now();audio();awake=true;box.classList.add('awake');$('wake').hidden=true;S.lastWarn=S.t;say('awake',cat.name);setTimeout(()=>meow(1.05),60)});
setSound(soundOn);
for(const ev of ['pointerdown','touchend','click','keydown']) document.addEventListener(ev,audio,{passive:true});
/* Day or night room, from the visitor's own clock (day = 7:00-19:00).
   For testing, add ?time=day or ?time=night to the address. */
function updateDayNight(){
  const force=new URLSearchParams(location.search).get('time');
  const h=new Date().getHours();
  box.classList.toggle('day',force?force==='day':h>=7&&h<19);
}
updateDayNight();setInterval(updateDayNight,60000);
newCat();
applyLang();
requestAnimationFrame(frame);
}
