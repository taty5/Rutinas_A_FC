/* Reloj digital. reloj(elemento, fases, pie): cada fase es [texto, segundos, descanso?]. */
const reloj=(()=>{
let tic=0,luz=null,son=null;
const S=['5,2 21,2 18,6 8,6','22,3 22,22 18,20 18,7','22,24 22,43 18,39 18,26','8,40 18,40 21,44 5,44','4,24 8,26 8,39 4,43','4,3 8,7 8,20 4,22','6,23 9,21 17,21 20,23 17,25 9,25'];
const N=['1111110','0110000','1101101','1111001','0110011','1011011','1011111','1110000','1111111','1111011'];
const cifra=`<svg viewBox="0 0 26 46" aria-hidden="true">${S.map(p=>`<polygon points="${p}"/>`).join('')}</svg>`,dos='<svg class="dp" viewBox="0 0 8 46" aria-hidden="true"><rect x="2" y="13" width="4" height="5"/><rect x="2" y="28" width="4" height="5"/></svg>';
const pita=(hz,ms)=>{try{const o=son.createOscillator(),g=son.createGain();o.type='square';o.frequency.value=hz;const h=son.currentTime,z=h+ms/1000;g.gain.setValueAtTime(.2,h);g.gain.setValueAtTime(.2,Math.max(h,z-.04));g.gain.linearRampToValueAtTime(0,z);o.connect(g);g.connect(son.destination);o.start();o.stop(son.currentTime+ms/1000)}catch{}};
const prender=async()=>{try{son=son||new(window.AudioContext||window.webkitAudioContext)();son.resume()}catch{}try{luz=await navigator.wakeLock.request('screen');if(!tic){luz.release();luz=null}}catch{}};
const apagar=()=>{clearInterval(tic);tic=0;if(luz){luz.release().catch(()=>{});luz=null}};
const armar=(el,fases,pie='',g)=>{
 const F=[['Preparate',5,1],...fases];let pri=g?g.desde+1:1,i=0,queda=F[0][1]*1000,fin=0,ult=0,estado='listo';
 el.className='reloj'+(pie?' con':'');
 el.innerHTML=`<div class="fase" aria-live="polite"></div><div class="num" role="timer">${cifra}${cifra}${dos}${cifra}${cifra}</div><div class="pie2"></div><div class="rb"><button class="ini"></button><button class="cero">Reiniciar</button></div>`;
 const q=s=>el.querySelector(s),C=[...el.querySelectorAll('.num svg:not(.dp)')],anda=()=>estado=='anda';
 const pinta=()=>{
  const s=estado=='listo'?F[pri][1]:estado=='fin'?0:Math.ceil(queda/1000),t=String(s/60|0).padStart(2,'0')+String(s%60).padStart(2,'0');
  C.forEach((c,n)=>[...c.children].forEach((p,m)=>p.classList.toggle('on',N[t[n]][m]=='1')));
  q('.num').setAttribute('aria-label',`${t.slice(0,2)}:${t.slice(2)}`);
  const f=estado=='listo'?F[pri][0]:estado=='fin'?'Terminado':F[i][0];if(q('.fase').textContent!=f)q('.fase').textContent=f;
  const sig=i?F[i+1]:F[pri];q('.pie2').textContent=estado=='fin'?'':estado=='listo'?pie:i&&F[i][2]&&sig?`Sigue: ${sig[0]}`:F[i][3]||'';
  q('.ini').textContent=anda()?'Pausa':estado=='pausa'?'Seguir':estado=='fin'?'Otra vez':'Empezar';
  el.dataset.e=estado=='fin'?'fin':estado!='listo'&&F[i][2]?'desc':'trab';
  if(g)g.al(estado,estado=='fin'?fases.length:i?i-1:pri-1,i?queda/1000:F[pri][1])};
 const paso=()=>{
  queda=fin-Date.now();
  while(queda<=0){if(g&&i)g.fin(i-1);i=i?i+1:pri;ult=0;if(i>=F.length){estado='fin';apagar();pita(1320,700);try{navigator.vibrate&&navigator.vibrate([200,100,400])}catch{}pinta();return}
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
 el.ir=j=>{i=j+1;ult=0;queda=F[i][1]*1000;fin=Date.now()+queda;if(!anda())estado='pausa';pinta()};
 q('.cero').onclick=cero;pinta()};
armar.parar=()=>{apagar();armar.otro=null};
return armar})();
