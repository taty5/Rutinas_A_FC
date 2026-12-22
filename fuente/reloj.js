/* Reloj digital. reloj(elemento, fases, pie): cada fase es [texto, segundos, descanso?]. */
const reloj=(()=>{
let tic=0,luz=null,son=null;
const ANI='<div class="ring"><svg viewBox="0 0 240 240" aria-hidden="true"><circle class="fo" cx="120" cy="120" r="106"/><circle class="ar" cx="120" cy="120" r="106"/></svg><div class="cen"><div class="fase" aria-live="polite"></div><div class="num" role="timer"></div><div class="de"></div></div></div>',L=666;
const mmss=s=>String(s/60|0).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
const pita=(hz,ms)=>{try{const o=son.createOscillator(),g=son.createGain();o.type='square';o.frequency.value=hz;const h=son.currentTime,z=h+ms/1000;g.gain.setValueAtTime(.2,h);g.gain.setValueAtTime(.2,Math.max(h,z-.04));g.gain.linearRampToValueAtTime(0,z);o.connect(g);g.connect(son.destination);o.start();o.stop(son.currentTime+ms/1000)}catch{}};
const prender=async()=>{try{son=son||new(window.AudioContext||window.webkitAudioContext)();son.resume()}catch{}try{luz=await navigator.wakeLock.request('screen');if(!tic){luz.release();luz=null}}catch{}};
const apagar=()=>{clearInterval(tic);tic=0;if(luz){luz.release().catch(()=>{});luz=null}};
const armar=(el,fases,pie='')=>{
 const F=[['Preparate',5,1],...fases];let i=0,queda=F[0][1]*1000,fin=0,ult=0,estado='listo';
 el.className='reloj'+(pie?' con':'');
 el.innerHTML=`${ANI}<div class="pie2"></div><div class="rb"><button class="ini"></button><button class="cero">Reiniciar</button></div>`;
 const q=s=>el.querySelector(s),anda=()=>estado=='anda';
 const pinta=()=>{
  const s=estado=='listo'?F[1][1]:estado=='fin'?0:Math.ceil(queda/1000),t=String(s/60|0).padStart(2,'0')+String(s%60).padStart(2,'0');
  q('.num').textContent=t.slice(0,2)+':'+t.slice(2);q('.num').setAttribute('aria-label',`${t.slice(0,2)}:${t.slice(2)}`);
  const ph=(estado=='anda'||estado=='pausa')&&F[i]?F[i][1]:0;q('.ar').style.strokeDashoffset=estado=='fin'?L:ph?L*Math.min(1,Math.max(0,1-queda/1000/ph)):0;q('.de').textContent=ph?'de '+mmss(ph):'';el.classList.toggle('ya',anda()&&s<=3&&s>0);
  const f=estado=='listo'?F[1][0]:estado=='fin'?'Terminado':F[i][0];if(q('.fase').textContent!=f)q('.fase').textContent=f;
  const sig=F[i+1];q('.pie2').textContent=estado=='fin'?'':estado=='listo'?pie:i&&F[i][2]&&sig?`Sigue: ${sig[0]}`:F[i][3]||'';
  q('.ini').textContent=anda()?'Pausa':estado=='pausa'?'Seguir':estado=='fin'?'Otra vez':'Empezar';
  el.dataset.e=estado=='fin'?'fin':estado!='listo'&&F[i][2]?'desc':'trab'};
 const paso=()=>{
  queda=fin-Date.now();
  while(queda<=0){i++;ult=0;if(i>=F.length){estado='fin';apagar();pita(1320,700);try{navigator.vibrate&&navigator.vibrate([200,100,400])}catch{}pinta();return}
   fin+=F[i][1]*1000;queda=fin-Date.now();if(queda>0){F[i][2]?pita(660,400):pita(1760,800);try{navigator.vibrate&&navigator.vibrate(150)}catch{}}}
  const s=Math.ceil(queda/1000);if(s<=3&&s!=ult){ult=s;pita(880,150)}
  pinta()};
 const cero=()=>{if(anda())apagar();i=0;queda=F[0][1]*1000;ult=0;estado='listo';pinta()};
 q('.ini').onclick=()=>{
  if(anda()){apagar();queda=Math.max(1,fin-Date.now());estado='pausa';pinta();return}
  if(estado=='fin')cero();
  if(tic){apagar();if(armar.otro)armar.otro()}
  armar.otro=()=>{queda=Math.max(1,fin-Date.now());estado='pausa';pinta()};
  estado='anda';fin=Date.now()+queda;tic=setInterval(paso,100);prender();pinta()};
 el.arrancar=()=>{if(tic){apagar();if(armar.otro)armar.otro()}armar.otro=()=>{queda=Math.max(1,fin-Date.now());estado='pausa';pinta()};i=1;ult=0;queda=F[1][1]*1000;estado='anda';fin=Date.now()+queda;tic=setInterval(paso,100);prender();pinta()};
 q('.cero').onclick=cero;pinta()};
armar.parar=()=>{apagar();armar.otro=null};
/* Descanso entre ejercicios: arranca solo, sin preparación, y al terminar llama a alFin. */
armar.descanso=(el,seg,alFin)=>{apagar();if(armar.otro)armar.otro();armar.otro=null;let fin=0,queda=seg*1000,ult=0;
 el.className='reloj gran';el.dataset.e='desc';
 el.innerHTML=ANI;const nu=el.querySelector('.num'),ar=el.querySelector('.ar');el.querySelector('.fase').textContent='Descanso';
 const pinta=()=>{const s=Math.max(0,Math.ceil(queda/1000)),m=mmss(s);nu.textContent=m;nu.setAttribute('aria-label',m);el.querySelector('.de').textContent='de '+mmss(seg);
  ar.style.strokeDashoffset=L*Math.min(1,Math.max(0,1-queda/(seg*1000)));el.classList.toggle('ya',!!tic&&s<=3&&s>0)};
 const paso=()=>{queda=fin-Date.now();if(queda<=0){queda=0;apagar();pinta();pita(1760,800);try{navigator.vibrate&&navigator.vibrate([150,80,150])}catch{}alFin();return}
  const s=Math.ceil(queda/1000);if(s<=3&&s!=ult){ult=s;pita(880,150)}pinta()};
 const arr=()=>{fin=Date.now()+queda;tic=setInterval(paso,100);prender()};
 arr();pita(660,400);pinta();
 return{pausa:()=>{if(tic){apagar();queda=Math.max(1,fin-Date.now());pinta();return false}arr();pinta();return true},mas:x=>{if(tic)queda=fin-Date.now();queda=Math.max(1000,queda+x*1000);seg=Math.max(seg+x,Math.ceil(queda/1000));if(tic)fin=Date.now()+queda;pinta()}}};
return armar})();
