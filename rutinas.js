/* Las hojas tal cual. Cada renglon: [texto de la hoja, dosis, claves de ejercicio...]. 0 = espacio que la hoja deja entre renglones. */
const AUTO=['Automasaje','','automasaje'];
const FMS=[['HOMBRO F.M.S','5-5 reps','hombrofms'],['ROTACIONES TORAX','3-3 reps','rotrezo'],['PSOAS/ ISQUIO','5-5 reps','psoas'],['PALOMA EN BARRA','3-3 reps','palomabarra']];
const ZM1=[['Puente ventral KB cruzado','5-5 rep','arrastrekb'],['Puente lateral + arranques c/mancuernas','5-5 rep','lateraldb'],['Abd agrupados','10 rep','agrupado']];
const ZM2=[['CV CALAMBRE VENTRAL FITBALL','15 seg','fitplancha'],['ROLL OUT FITBALL','10 reps','rollout'],['SUPERMAN ALTERNADO','5-5 reps','supermanalt'],['LIFT PALL OF','5-5 reps','pallof']];
const GA=[['Gluteo + salida aductor','10 rep','gluteoaductor'],['Cadera rotacion inter-exter 90/90','5-5 rep','noventa'],['carpas','10 rep','carpa'],['psoas isquio','5-5 rep','psoas']];
const MICRO4=[['frecuencia ESCALERA','15 seg','escalera'],['carnavalito 2 APOYOS','5 rep','carioca2'],['4Y4 RODILLA TALON','5-5 rep','rodtalon'],['POP','10 repes','pogo']];
const MACRO4=[['frecuencia vallas','15 seg','vallas'],['carnavalito','5 rep','carioca'],['recobro (marco talon)','5-5 rep','recobro'],['pata de palo','10 repes','patapalo']];
const acel=x=>[[`SALIDA FRONTAL ${x}5 METROS`,'2','salida'],[`GIRO 180 + SALIDA FRONTAL ${x}10 METROS`,'2','giro'],[`SALIDA FRONTAL ${x}15 METROS`,'2','salida'],[`SALIDA LATERAL ${x}10 METROS 1X PERFIL`,'2','salidalat']];
const SB=['SENTADILLAS CON BARRA','3-4 repes','sentbarra'],P1=['PESO MUERTO 1 PIE','3-4 repes','pm1'],BU=['BULGARAS','3-4 repes','bulgara'],HT=['HIP TRUST','3-4 repes','hip'],SC=['SUBIDA AL CAJON','3-4 repes','subida'],P2=['PESO MUERTO BARRA 2 PIES','3-4 repes','pm2'],CN=['CURL NORDICO','3-4 repes','nordico'],SP=['SPLIT CON BARRA','3-4 repes','split'];
const PLANES=[
{n:'Fuerza estructural superior',c:'#f0483e',dias:[
 {id:'estructural-1',t:'Día 1',s:'Empuje',b:[['Bloque 1: Automasaje','5 min',[AUTO]],
  ['Bloque 2: Movilidad','2 rondas',[['Liberación Dorso-lumbar','5-5 reps','dorsorodar'],['rotaciones de torax','3-3 reps','rotrezo'],['Manguito rotador y serrato (SB)','5-5 reps','manguito'],['Movilidad hombro baston','3-3 reps','baston']]],
  ['Bloque 3: Zona media','3 rondas',[['C.V calambre ventral en fitball','15 seg','fitplancha'],['Plancha Alta + toques','20 seg','planchatoques'],['Plancha lateral','20 seg','lateral']]],
  ['Bloque 4: Fuerza estructural tren superior','3 series',[['Press pecho plano / Press mancuernas','10 rep','pressplano','pressmanc'],['fondos entre banco / lagartijas cerradas','10 rep','fondos','lagcerrada'],0,['press pecho inclinado / press inclinado mancuernas','10 rep','pressincl','pressinclmanc'],['Tríceps Disco tras Nuca / fondos entre bancos','10 rep','trasnuca','fondos'],0,['Apertura mancuerna / apertura trx','10 rep','apertura','aperturatrx'],['Press militar barra / press mancuerna (bosu)','10 rep','militar','pressbosu'],0,['Pull over','10 rep','pullover'],['vuelos laterales / remo menton','10 rep','vuelos','menton']]]]},
 {id:'estructural-2',t:'Día 2',s:'Tracción',b:[['Bloque 1: Automasaje','5 min',[AUTO]],
  ['Bloque 2: Movilidad','2 rondas',[['Rodilla al pecho','10 rep','rodpecho'],['Cadera rotacion inter-exter 90/90','10 rep','noventa'],['liberación lumbar','10 rep','tijerainv'],['Cruzo pierna-rotacion','10 rep','cruzo'],['rotaciones de torax','10 rep','rotrezo']]],
  ['Bloque 3: Zona media','3 rondas',[['plancha frontal','20 seg','plancha'],['Superman','15+15 rep','superman'],['Bicho muerto','20 rep','bicho']]],
  ['Bloque 4: Fuerza estructural tren superior','3 series',[['trx remo','10 rep','trxremo'],['dominadas prono','10 rep','domprono'],0,['dominadas supino / dominadas agarre paralelo','10 rep','domsupino','domparalelo'],['curl biceps mancuernas / biceps martillo','10 rep','curl','martillo'],0,['remo (parado con barra) / serrucho','10 rep','remobarra','serrucho'],['Vuelos dorsales / trx T (abro al subir)','10 rep','pajaros','trxt'],0,['Remo (horizontal) mega banda / remo invertido','10 rep','remobanda','remoinv'],['biceps con barra','10 rep','curlbarra']]]]}]},
{n:'Fuerza explosiva 1',c:'#ff9900',dias:[
 {id:'explosiva1-macro',t:'Día 1',s:'Macro dosis',b:[['Bloque 1: Automasajes','5 min',[AUTO]],
  ['Bloque 2: Movilidad','2 rondas',[['LOMO DE GATO','10 rep','gato'],['RANAS/ ROTACIONES DE TORAX','10 rep','ranas'],['DORSI-FLEXION TOBILLO','10 rep','tobillo'],['ADUCTORES SEMIARRODILLADOS','10 rep','aductor']]],
  ['Bloque 3: Zona media','3 rondas',[['ABD cortos','15 rep','crunch'],['Twist Disco','15 reps','twist'],['isométrico Escuadra 1 pie','15 seg x pie','escuadra'],['Isométrico Lumbar','15 seg','isolumbar']]],
  ['Bloque 4: Preparación del movimiento (técnica de carrera)','2 rondas',MACRO4],
  ['Bloque 5: Fuerza explosiva','3 rondas',[['Slam Medicine (lanzamiento vertical)','4 rep','slam'],['Lanzamientos Medicine (lateral)','4 rep','medlat'],['Enviones tijeras (barra olímpica)','4 rep','envion'],['CARGADAS','4 rep','cargada'],['Jalón Mega banda + tijeras alternado','4 rep','jalontijera']]],
  ['Bloque 6: Transferencias, aceleraciones','',acel('2X')]]},
 {id:'explosiva1-micro',t:'Día 2',s:'Micro dosis',b:[['Bloque 1: Automasajes','5 min',[AUTO]],['Bloque 2: Movilidad','2 rondas',[]],['Bloque 3: Zona media','3 rondas',[]],
  ['Bloque 4: Preparación del movimiento (técnica de carrera)','2 rondas',MICRO4],
  ['Bloque 5: Fuerza explosiva','2 rondas',[['SALTO PROFUNDO + REACTIVO A CAJON UNIPODAL','3 c/p','profundo'],['PLIO BAJA FRONTAL Y LATERAL','3','pliobaja'],['DROP JUMP','3','dropjump'],['ARRANQUES UNILATERALES','3','arranquedb']]],
  ['Bloque 6: Transferencias, aceleraciones','',acel('2X')]]}]},
{n:'Fuerza explosiva 2',c:'#3ecb45',dias:[
 {id:'explosiva2-macro',t:'Día 2',s:'Macro dosis',nota:'La hoja dice «Día 2» en las dos columnas de Fuerza explosiva 2. Quedó igual.',b:[['Bloque 1: Automasajes','5 min',[AUTO]],
  ['Bloque 2: Movilidad','2 rondas',[['Liberación Dorso- Lumbar','','dorsoabrazo'],['Cadera 90 90 acostado','','noventatumb'],['Cadera 90 90 sentado','','noventa'],['flexión cadera (est. glúteo) + apertura lateral','','estocada'],['paso + rotación','','pasorot']],'La hoja no indica repeticiones en este bloque.'],
  ['Bloque 3: Zona media','3 rondas',[['plancha frontal + apertura','15 seg','planchaabre'],['plancha lateral + rotación','15','lateralrot'],['Bisagras alternadas','10 c/perfil','bisagra']]],
  ['Bloque 4: Preparación del movimiento (técnica de carrera)','2 rondas',MACRO4],
  ['Bloque 5: Fuerza explosiva','3 rondas',[['LANZAMIENTOS MED VERTICAL','4 rep','medvert'],['ARRANQUE DE PESO MUERTO (cajon)','4 rep','arranquecajon'],['SALTOS LATERALES MED','4 rep','saltolatmed'],['SALIDAS RESISTIDAS 5 METROS (frontal y lateral)','4 rep','salidares'],['Jalón Mega banda + tijeras alternado','4 rep','jalontijera']]],
  ['Bloque 6: Transferencias, aceleraciones','',acel('')]]},
 {id:'explosiva2-micro',t:'Día 2',s:'Micro dosis',nota:'La hoja dice «Día 2» en las dos columnas de Fuerza explosiva 2. Quedó igual.',b:[['Bloque 1: Automasajes','5 min',[AUTO]],['Bloque 2: Movilidad','2 rondas',[]],['Bloque 3: Zona media','3 rondas',[]],
  ['Bloque 4: Preparación del movimiento (técnica de carrera)','2 rondas',MICRO4],
  ['Bloque 5: Fuerza explosiva','2 rondas',[['SALTO PROFUNDO + REACTIVO A CAJON UNIPODAL','3 c/p','profundo'],['PLIO BAJA FRONTAL Y LATERAL','2','pliobaja'],['DROP JUMP','2','dropjump'],['ARRANQUES UNILATERALES','3 c/p','arranquedb']]],
  ['Bloque 6: Transferencias, aceleraciones','',acel('')]]}]},
{n:'Grupo metabólico',c:'#f25cf2',dias:[
 {id:'metabolico-1',t:'Día 1',s:'',b:[['Bloque 1: Automasaje','',[AUTO]],
  ['Bloque 2: Movilidad','2 rondas',[['Flexion codos extendidos','10 rep','codosext'],['Cadera rotacion inter-exter 90/90','5-5 rep','noventa'],['Flexion de codos flexionados','10 rep','codosflex'],['Piegon','5-5 rep','paloma']]],
  ['Bloque 3: Zona media','2 rondas',ZM1],
  ['Bloque 4: Preparación del movimiento','2 rondas',[['frecuencia vallas','15 seg','vallas'],['Paso lateral mini banda','5-5 rep','pasolat'],['Bound + estabilidad','3-3 rep','bound']]],
  ['Bloque 5: Tabata 20" x 20"','3 rondas',[['REMO INVERTIDO O REMO TRX','20 seg','remoinv','trxremo'],['COORDINACION STEP','20 seg','stepcoord'],['TIJERAS / JALON CON SUPERBAND','20 seg','jalontijera'],['TWIST CON DISCO','20 seg','twist'],['SALTOS BIPODALES VERTICALES CAJON','20 seg','cajon'],['LANZAMIENTOS MEDBALL DESDE PULL OVER','20 seg','medpull'],['BICEPS ALTERNADOS MANCUERNAS','20 seg','curlalt']]],
  ['Bloque 6: Cambio de intensidades','',[['BICI INTERMITENTE 15X15','8 min','bici']]]]},
 {id:'metabolico-2',t:'Día 2',s:'',b:[['Bloque 1: Automasaje','',[AUTO]],['Bloque 2: Movilidad','2 rondas',FMS],['Bloque 3: Zona media','2 rondas',ZM2],
  ['Bloque 4: Preparación del movimiento','2 rondas',[['FRECUENCIA PLIOMETRIA BAJA STEP','5 reps','pliostep'],['DROP JUMP','2-2 reps','dropjump'],['DRILLS CON MINI BAND','3-3 reps','drills']]],
  ['Bloque 5: Tabata 20" x 20"','3 rondas',[['ANGELITOS','20 seg','angelitos'],['ENVION TIJERA ALTERNADO','20 seg','enviondb'],['FRECUENCIA DE PASOS','20 seg','frecpasos'],['LANZAMIENTOS VERTICALES MEDBALL','20 seg','medvert'],['SKIPING ALTO RESISTIDOS (SB)','20 seg','skippingsb'],['LAGARTIJAS CON DESPEGUE','20 seg','lagdespegue']]],
  ['Bloque 6: Cambio de intensidades','',[['BICI INTERMITENTE 15X15','8 min','bici']]]]}]},
{n:'Grupo: fuerza tren inferior',c:'#4a86e8',nota:'En la hoja este grupo figura sin nombre.',dias:[
 {id:'inferior-semana1',t:'Semana 1',s:'Principal',b:[['Bloque 1: Automasaje','',[AUTO]],['Bloque 2: Movilidad','2 rondas',GA],
  ['Bloque 3: Zona media','2 rondas',[['Plancha frontal','20 seg','plancha'],['Puente lateral + rotaciones','10-10 rep','lateralrot'],['Abd agrupados','10 rep','agrupado']]],
  ['Bloque 4: Preparación del movimiento','2 rondas',[['Sentadilla dinamica (sin peso)','10 rep','sentadilla'],['Paso lateral mini banda','5-5 rep','pasolat'],['Bound + estabilidad','3-3 rep','bound']]],
  ['Bloque 5: Fuerza tren inferior','4 series',[SB,P1,0,BU,HT]]]},
 {id:'inferior-semana1-micro',t:'Semana 1',s:'Micro dosis',b:[['Micro dosis','2 series',[SC,P2,0,CN,SP]]]},
 {id:'inferior-semana2',t:'Semana 2',s:'Principal',b:[['Bloque 1: Automasaje','',[AUTO]],
  ['Bloque 2: Movilidad','2 rondas',[['pierna recta','3-3 reps','piernarecta'],['psoas/ isquio','5-5 reps','psoas'],['paso al frente + rotacion','3-3 reps','pasorot'],['Movilidad de tobillo en cajon','5-5 reps','tobillocajon']]],
  ['Bloque 3: Zona media','2 rondas',[['C.V calambre ventral en fitball','15 seg','fitplancha'],['Roll out fitball','10 reps','rollout'],['Superman alternado','5-5 reps','supermanalt']]],
  ['Bloque 4: Preparación del movimiento','2 rondas',[['Puente de gluteo','10 reps','puente'],['Paloma estabilizadores','5-5 reps','avion'],['Caminata atrás MB','4 reps','caminaatras']]],
  ['Bloque 5: Fuerza tren inferior','3 series',[SC,P2,0,CN,SP]]]},
 {id:'inferior-semana2-micro',t:'Semana 2',s:'Micro dosis',b:[['Micro dosis','2 series',[SB,P1,0,BU,HT]]]}]},
{n:'Grupo coordinación',c:'#22c9ad',dias:[
 {id:'coordinacion-1',t:'Día 1',s:'',b:[['Bloque 1: Automasaje','',[AUTO]],['Bloque 2: Movilidad','2 rondas',GA],['Bloque 3: Zona media','2 rondas',ZM1],
  ['Bloque 4: Preparación del movimiento','2 rondas',[['frecuencia vallas 2 apoyos (frontal y lateral)','10 seg','vallas2'],['frecuencia lateral sobre 2 step (abajo-arriba)','10 seg','steplat'],['escalerita adentro - afuera + salida','10 seg','escin'],['toques por espacio (ambos perfiles) + salida','10 seg','toques']]]]},
 {id:'coordinacion-2',t:'Día 2',s:'',b:[['Bloque 1: Automasaje','',[AUTO]],['Bloque 2: Movilidad','2 rondas',FMS],['Bloque 3: Zona media','2 rondas',ZM2],
  ['Bloque 4: Dinámicas coordinativas','4 rondas',[['Frecuencia vallas 3 apoyos (frontal)','10 seg','vallas3'],['frecuencia lateral, giro 90, frecuencia lateral ( L )','10 seg','latele'],['frecuencia cuadrado + salida 3 metros','10 seg','cuadrado'],['Escalerita abro-cierro + salida 3 metros','10 seg','escabre']]]]}]}
];
