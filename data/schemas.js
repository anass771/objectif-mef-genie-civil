/* Schémas (SVG dessinés pour ce projet) et compléments d'explication ajoutés aux leçons du cours.
   Ce ne sont pas des figures extraites de supports officiels. */
(function(){
var GO=P.parcours.filter(function(p){return p.id==='go';})[0];if(!GO)return;
function L(id,i){var m=GO.modules.filter(function(m){return m.id===id;})[0];return m&&m.lecons&&m.lecons[i];}
function ins(id,i,before,html){var l=L(id,i);if(!l)return;var k=before?l.h.indexOf(before):-1;l.h=k<0?l.h+html:l.h.slice(0,k)+html+l.h.slice(k);}
function set(id,i,html){var l=L(id,i);if(l)l.h=html;}
/* ---------- outils de dessin ---------- */
function r(n){return Math.round(n*10)/10;}
function fig(w,h,body,cap){return '<figure class="fig"><svg viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+cap.replace(/<[^>]+>/g,'').replace(/"/g,'')+'">'+body+'</svg><figcaption>'+cap+'</figcaption></figure>';}
function ln(x1,y1,x2,y2,c){return '<line x1="'+r(x1)+'" y1="'+r(y1)+'" x2="'+r(x2)+'" y2="'+r(y2)+'" class="'+(c||'k')+'"/>';}
function tx(x,y,s,c,a){return '<text x="'+r(x)+'" y="'+r(y)+'" class="'+(c||'')+'" text-anchor="'+(a||'middle')+'">'+s+'</text>';}
function rc(x,y,w,h,c){return '<rect x="'+r(x)+'" y="'+r(y)+'" width="'+r(w)+'" height="'+r(h)+'" class="'+(c||'k')+'"/>';}
function ci(x,y,rd,c){return '<circle cx="'+r(x)+'" cy="'+r(y)+'" r="'+rd+'" class="'+(c||'k')+'"/>';}
function pts(a){return a.map(function(p){return r(p[0])+','+r(p[1]);}).join(' ');}
function pg(a,c){return '<polygon points="'+pts(a)+'" class="'+(c||'k')+'"/>';}
function pl(a,c){return '<polyline points="'+pts(a)+'" class="'+(c||'k')+'"/>';}
function pa(d,c){return '<path d="'+d+'" class="'+(c||'k')+'"/>';}
function ar(x1,y1,x2,y2,c){c=c||'k';var a=Math.atan2(y2-y1,x2-x1),s=8;
  return ln(x1,y1,x2,y2,c)+pg([[x2,y2],[x2-s*Math.cos(a-0.42),y2-s*Math.sin(a-0.42)],[x2-s*Math.cos(a+0.42),y2-s*Math.sin(a+0.42)]],c+' fl');}
function dim(x1,x2,y,lab,below){return ln(x1,y,x2,y,'k1')+ar(x1+9,y,x1,y,'k1')+ar(x2-9,y,x2,y,'k1')+ln(x1,y-5,x1,y+5,'k1')+ln(x2,y-5,x2,y+5,'k1')+tx((x1+x2)/2,below?y+15:y-5,lab,'ts');}
function dimv(x,y1,y2,lab,side){side=side||1;return ln(x,y1,x,y2,'k1')+ar(x,y1+9,x,y1,'k1')+ar(x,y2-9,x,y2,'k1')+ln(x-5,y1,x+5,y1,'k1')+ln(x-5,y2,x+5,y2,'k1')+tx(x+side*8,(y1+y2)/2+4,lab,'ts',side>0?'start':'end');}
function lead(x1,y1,x2,y2,lab,a){return ln(x1,y1,x2,y2,'k1')+ci(x1,y1,2,'k1 fl')+tx(x2+(a==='end'?-4:4),y2+4,lab,'ts',a||'start');}
function ground(x,y,w){var s=ln(x-w/2,y,x+w/2,y,'k');for(var i=-w/2;i<w/2-1;i+=6)s+=ln(x+i,y+6,x+i+6,y,'k1');return s;}
function pin(x,y){return pg([[x,y],[x-10,y+16],[x+10,y+16]],'k wf')+ground(x,y+16,30);}
function rol(x,y){return pg([[x,y],[x-10,y+14],[x+10,y+14]],'k wf')+ci(x-5,y+18,3.5,'k wf')+ci(x+5,y+18,3.5,'k wf')+ground(x,y+22,30);}
function wall(x,y,side){var s=ln(x,y-28,x,y+28,'k');for(var j=-28;j<28;j+=7)s+=ln(x,y+j,x+side*8,y+j+7,'k1');return s;}
function beam(x1,x2,y){return ln(x1,y,x2,y,'kb');}
function udl(x1,x2,y,h,lab,lx){var s=ln(x1,y-h,x2,y-h,'ld'),n=Math.max(2,Math.round((x2-x1)/24));for(var i=0;i<=n;i++){var x=x1+(x2-x1)*i/n;s+=ar(x,y-h,x,y-4,'ld');}return s+(lab?tx(lx||(x1+x2)/2,y-h-6,lab,'tr'):'');}
function pld(x,y,h,lab){return ar(x,y-h,x,y-4,'ld2')+(lab?tx(x,y-h-6,lab,'tr'):'');}
function rea(x,y,lab,a){return ar(x,y+66,x,y+32,'rv')+tx(a==='start'?x-14:(a==='end'?x+14:x),y+81,lab,'tg',a);}
function samp(f,n){var a=[];n=n||40;for(var i=0;i<=n;i++)a.push([i/n,f(i/n)]);return a;}
var X1=70,X2=450,W=X2-X1,YT=235,YM=325;
function top2(loads){return loads+beam(X1,X2,60)+pin(X1,63)+rol(X2,63);}
function topC(loads){return loads+wall(X1,60,-1)+beam(X1,X2,60);}
/* figure à trois étages : chargement, diagramme T, diagramme M (M tracé du côté de la fibre tendue) */
function tri(o){var s=o.top;
  s+=tx(30,YT+5,'T','tb tu')+pg([[X1,YT]].concat(o.T.map(function(p){return [X1+W*p[0],YT-40*p[1]/o.Tm];})).concat([[X2,YT]]),'dT')+ln(X1-8,YT,X2+8,YT,'k1');
  s+=tx(30,YM+5,'M','tb to')+pg([[X1,YM]].concat(o.M.map(function(p){return [X1+W*p[0],YM+50*p[1]/o.Mm];})).concat([[X2,YM]]),'dM')+ln(X1-8,YM,X2+8,YM,'k1');
  return fig(520,o.h||400,s+(o.ex||''),o.cap);}

/* =====================================================================
   RDM — go4
   ===================================================================== */
var F_APPUIS=fig(520,150,
  tx(90,20,'Appui simple (rouleau)','tb')+beam(50,130,50)+rol(90,53)+ar(90,122,90,88,'rv')+tx(98,112,'V','tg','start')+tx(90,142,'1 inconnue','ts')+
  tx(260,20,'Articulation (rotule)','tb')+beam(220,300,50)+pin(260,53)+ar(260,122,260,82,'rv')+tx(268,112,'V','tg','start')+ar(182,50,214,50,'rv')+tx(196,42,'H','tg')+tx(260,142,'2 inconnues','ts')+
  tx(430,20,'Encastrement','tb')+wall(390,50,-1)+beam(390,480,50)+ar(402,112,402,58,'rv')+tx(410,106,'V','tg','start')+ar(344,50,378,50,'rv')+tx(358,42,'H','tg')+pa('M 440 74 A 25 25 0 0 0 440 26','rv')+pg([[440,26],[450,24],[446,35]],'rv fl')+tx(492,36,'M','tg')+tx(430,142,'3 inconnues','ts'),
  'Les trois appuis et les réactions (en vert) qu\'ils peuvent fournir. Le rouleau ne pousse que verticalement ; la rotule empêche aussi de glisser ; l\'encastrement empêche en plus de tourner.');
var F_RESULT=fig(520,268,
  tx(30,30,'Réel','tb','start')+udl(X1,270,70,28,'q (kN/m)')+beam(X1,X2,70)+pin(X1,73)+rol(X2,73)+dim(X1,270,112,'a',true)+
  tx(300,150,'équivaut, pour calculer les réactions, à','ts')+
  tx(30,170,'Équivalent','tb','start')+pld(170,205,36,'R = q × a')+beam(X1,X2,205)+pin(X1,208)+rol(X2,208)+dim(X1,170,240,'a / 2',true),
  'Une charge répartie se remplace par une seule force : sa résultante q × a, placée au milieu de la zone chargée.');
var F_EX2018=fig(520,232,
  udl(70,175,84,22,'q₁ = 10 kN/m')+udl(175,455,84,32,'q₂ = 12 kN/m',400)+pld(315,84,62,'F = 14 kN')+beam(70,455,84)+pin(70,87)+rol(455,87)+
  rea(70,87,'R<tspan baseline-shift="sub" font-size="10">A</tspan> = 35,5 kN','start')+rea(455,87,'R<tspan baseline-shift="sub" font-size="10">B</tspan> = 41,5 kN','end')+
  tx(60,74,'A','tb','end')+tx(466,74,'B','tb','start')+dim(70,175,196,'1,5 m')+dim(175,455,196,'4 m')+dim(70,315,222,'3,5 m'),
  'La poutre de l\'exemple : deux charges réparties et une force concentrée. Les réactions trouvées sont en vert.');
ins('go4',0,'<p>Une poutre est <b>isostatique</b>',F_APPUIS);
ins('go4',0,'<h3>Exemple (concours de 2018)</h3>',F_RESULT+'<p><b>Pourquoi les moments ?</b> Le moment d\'une force par rapport à un point est <b>force × distance</b> (le « bras de levier »). En écrivant que la poutre ne tourne pas autour de A, la réaction en A disparaît de l\'équation (sa distance à A est nulle) : il ne reste qu\'une inconnue, R<sub>B</sub>.</p>');
ins('go4',0,'<ul><li>Résultantes',F_EX2018);

/* ---- Moment fléchissant et effort tranchant : leçon réécrite ---- */
var F_COUPE=fig(520,190,
  udl(X1,250,70,26,'q')+ln(X1,70,250,70,'kb')+ln(262,70,X2,70,'kb ds2')+pin(X1,73)+pg([[X2,73],[X2-10,87],[X2+10,87]],'k1 wf')+
  ln(256,30,256,120,'k1 ds')+tx(256,24,'coupe','ts')+
  ar(250,74,250,118,'dTl')+tx(242,116,'T','tb tu','end')+
  pa('M 278 96 A 28 28 0 0 0 278 44','dMl')+pg([[278,44],[289,43],[284,54]],'dMl fl')+tx(316,74,'M','tb to')+
  rea(X1,73,'R<tspan baseline-shift="sub" font-size="10">A</tspan>')+dim(110,250,150,'x',true)+ln(X1,150,110,150,'k1')+
  tx(380,112,'partie de droite','ts')+tx(380,128,'(enlevée par la pensée)','ts'),
  'On coupe la poutre à la distance x de l\'appui gauche et on garde le morceau de gauche. Pour qu\'il reste en équilibre, la section doit fournir une force T (effort tranchant) et un couple M (moment fléchissant).');
var F_C1=tri({top:top2(udl(X1,X2,60,30,'charge répartie q'))+rea(X1,63,'qL / 2')+rea(X2,63,'qL / 2')+dim(X1,X2,170,'L'),
  T:[[0,1],[1,-1]],Tm:1,M:samp(function(t){return 4*t*(1-t);}),Mm:1,
  ex:tx(X1+6,YT-46,'+ qL/2','tu','start')+tx(X2-6,YT+56,'− qL/2','tu','end')+tx(260,YT-8,'T = 0 au milieu','ts')+ln(260,YT,260,YM+50,'k1 ds')+tx(260,YM+68,'M max = qL² / 8','to tb'),
  cap:'Cas 1 — poutre sur deux appuis, charge répartie. T est une droite qui descend de +qL/2 à −qL/2 ; M est une parabole, maximale au milieu, là où T s\'annule.'});
var F_C2=tri({top:top2(pld(260,60,44,'P'))+rea(X1,63,'P / 2')+rea(X2,63,'P / 2')+dim(X1,260,170,'L / 2')+dim(260,X2,170,'L / 2'),
  T:[[0,1],[.5,1],[.5,-1],[1,-1]],Tm:1,M:[[0,0],[.5,1],[1,0]],Mm:1,
  ex:tx(X1+6,YT-46,'+ P/2','tu','start')+tx(X2-6,YT+56,'− P/2','tu','end')+tx(300,YT-8,'saut = P','ts','start')+ln(260,YT+40,260,YM+50,'k1 ds')+tx(260,YM+68,'M max = PL / 4','to tb'),
  cap:'Cas 2 — charge concentrée P au milieu. T est constant de chaque côté et fait un saut égal à P sous la charge ; M est un triangle dont le sommet est sous la charge.'});
var F_C3=tri({top:topC(pld(X2,60,44,'P'))+dim(X1,X2,110,'L',true),h:345,
  T:[[0,1],[1,1]],Tm:1,M:[[0,-1],[1,0]],Mm:1,
  ex:tx(260,YT-46,'T = P (constant)','tu')+tx(X1+60,YM-52,'M = P × L à l\'encastrement','to tb','start')+tx(X2,YM+16,'M = 0','ts'),
  cap:'Cas 3 — console avec une charge P au bout. Le moment est maximal à l\'encastrement et nul à l\'extrémité libre. Il est dessiné vers le haut parce que c\'est la fibre supérieure qui est tendue.'});
var F_C4=tri({top:topC(udl(X1,X2,60,30,'charge répartie q'))+dim(X1,X2,110,'L',true),h:345,
  T:[[0,1],[1,0]],Tm:1,M:samp(function(t){return -(1-t)*(1-t);}),Mm:1,
  ex:tx(X1+6,YT-46,'qL','tu','start')+tx(X1+70,YM-52,'M = qL² / 2 à l\'encastrement','to tb','start')+tx(X2,YM+16,'M = 0','ts'),
  cap:'Cas 4 — console avec une charge répartie. T descend en droite de qL à 0 ; M est une parabole, maximale à l\'encastrement.'});
var F_ANEP=tri({top:top2(udl(X1,X2,60,26,'q = 2 t/m',160)+pld(260,60,40,'P = 2 t'))+rea(X1,63,'5 t')+rea(X2,63,'5 t')+dim(X1,260,170,'2 m')+dim(260,X2,170,'2 m'),
  T:[[0,5],[.5,1],[.5,-1],[1,-5]],Tm:5,M:samp(function(t){var x=4*t;return x<=2?5*x-x*x:5*x-x*x-2*(x-2);}),Mm:6,
  ex:tx(X1+6,YT-46,'+5 t','tu','start')+tx(252,YT-14,'+1','tu','end')+tx(268,YT+22,'−1','tu','start')+tx(X2-6,YT+56,'−5 t','tu','end')+ln(260,YT+8,260,YM+50,'k1 ds')+tx(260,YM+68,'M max = 6 t·m','to tb'),
  cap:'Exemple ANEP 2021 : charge répartie et charge concentrée sur la même poutre. On additionne les effets.'});
var F_DEF=fig(520,200,
  tx(140,20,'Poutre sur deux appuis','tb')+pa('M 30 70 Q 140 118 250 70 L 250 86 Q 140 134 30 86 Z','bet')+pa('M 36 82 Q 140 128 244 82','ac')+pin(36,88)+rol(244,88)+
  tx(140,62,'haut : comprimé','ts')+tx(140,150,'bas : tendu → aciers en bas','tr')+ar(140,30,140,56,'ld2')+
  tx(400,20,'Console (balcon)','tb')+wall(300,90,-1)+pa('M 300 80 Q 400 82 490 120 L 488 136 Q 400 98 300 96 Z','bet')+pa('M 300 84 Q 400 86 487 123','ac')+
  tx(410,70,'haut : tendu → aciers en haut','tr')+tx(400,150,'bas : comprimé','ts')+ar(484,84,484,112,'ld2'),
  'La déformée dit où placer les aciers : du côté où la poutre s\'allonge. C\'est aussi de ce côté que l\'on trace le diagramme de M.');
set('go4',1,
'<p>Quand une poutre est chargée, chacune de ses sections subit deux efforts internes :</p>'+
'<ul><li>l\'<b>effort tranchant T</b> (noté aussi V) : il cherche à <b>faire glisser</b> un morceau de la poutre par rapport à l\'autre, comme des ciseaux ; unité : N, kN ou t ;</li>'+
'<li>le <b>moment fléchissant M</b> : il cherche à <b>plier</b> la poutre ; unité : N·m, kN·m ou t·m.</li></ul>'+
'<h3>L\'idée : couper la poutre</h3>'+F_COUPE+
'<div class="box f">T(x) = somme des forces verticales situées à gauche de la coupe (vers le haut : + ; vers le bas : −)<br>M(x) = somme des moments de ces mêmes forces par rapport à la coupe (force × distance jusqu\'à la coupe)</div>'+
'<p>Le moment est <b>maximal là où l\'effort tranchant s\'annule</b> ou change de signe.</p>'+
'<h3>Méthode en quatre étapes</h3><ol><li>Calculer les <b>réactions d\'appui</b> (leçon précédente).</li><li>Parcourir la poutre de gauche à droite et calculer <b>T</b> : on part de la réaction de gauche, on retranche les charges rencontrées.</li><li>Calculer <b>M</b> aux points importants : appuis, sous chaque charge concentrée, là où T = 0.</li><li>Repérer <b>M max</b> (là où T = 0) : c\'est lui qui sert à calculer les aciers.</li></ol>'+
'<h3>Cas 1 : deux appuis, charge répartie q</h3>'+F_C1+
'<p>Chaque appui reprend la moitié de la charge totale q × L. À la distance x de l\'appui gauche :</p>'+
'<div class="box f">T(x) = qL/2 − q × x<br>M(x) = (qL/2) × x − (q × x) × (x/2)<br>Au milieu (x = L/2) : T = 0 et M = qL²/4 − qL²/8 = <b>qL²/8</b></div>'+
'<p><b>Application</b> : L = 4 m, q = 10 kN/m. Réactions : 10 × 4 / 2 = 20 kN. T vaut +20 kN à gauche, 0 au milieu, −20 kN à droite. À 1 m de l\'appui : M = 20 × 1 − 10 × 1 × 0,5 = 15 kN·m. Au milieu : M = 20 × 2 − 10 × 2 × 1 = <b>20 kN·m</b>, et on retrouve bien 10 × 4² / 8 = 20.</p>'+
'<h3>Cas 2 : deux appuis, charge P au milieu</h3>'+F_C2+
'<p>Chaque appui reprend P/2. À gauche de la charge, T = +P/2 ; à droite, T = P/2 − P = −P/2. Le moment grandit en ligne droite : M(x) = (P/2) × x, jusqu\'à (P/2) × (L/2) = <b>PL/4</b> sous la charge.</p>'+
'<p><b>Application</b> : L = 6 m, P = 8 kN. Réactions : 4 kN. M max = 8 × 6 / 4 = <b>12 kN·m</b>.</p>'+
'<h3>Cas 3 et 4 : la console</h3>'+F_C3+F_C4+
'<p>Une console n\'a qu\'un appui : l\'encastrement, qui reprend toute la charge et tout le moment. Pour la charge répartie, la résultante qL est au milieu, à L/2 de l\'encastrement : M = qL × L/2 = qL²/2.</p>'+
'<p><b>Application</b> : balcon de 1,5 m, q = 6 kN/m. T max = 6 × 1,5 = 9 kN. M max = 6 × 1,5² / 2 = <b>6,75 kN·m</b>, à l\'encastrement.</p>'+
'<h3>Formules à connaître par cœur</h3><table><tr><th>Cas</th><th>Réactions</th><th>T max</th><th>M max</th></tr><tr><td>Deux appuis, charge répartie q</td><td>qL/2 chacune</td><td>qL/2 (aux appuis)</td><td><b>qL²/8</b> (au milieu)</td></tr><tr><td>Deux appuis, charge P au milieu</td><td>P/2 chacune</td><td>P/2</td><td><b>PL/4</b></td></tr><tr><td>Deux appuis, charge P à la distance a de l\'appui gauche et b de l\'appui droit</td><td>P × b/L à gauche, P × a/L à droite</td><td>la plus grande des deux réactions</td><td>P × a × b / L (sous la charge)</td></tr><tr><td>Console, charge P au bout</td><td>P</td><td>P</td><td>PL (à l\'encastrement)</td></tr><tr><td>Console, charge répartie q</td><td>qL</td><td>qL</td><td>qL²/2 (à l\'encastrement)</td></tr></table>'+
'<h3>Exemple complet : deux charges sur la même poutre (ANEP 2021)</h3>'+F_ANEP+
'<p>L = 4 m, q = 2 t/m sur toute la longueur et P = 2 t au milieu.</p><ol><li>Charge totale : 2 × 4 + 2 = 10 t. Tout est symétrique, donc chaque réaction vaut <b>5 t</b>.</li><li>T part de +5 t, perd 2 t par mètre : +1 t juste avant le milieu. Sous P, saut de 2 t : −1 t. Puis il descend jusqu\'à −5 t.</li><li>M au milieu : on prend les forces à gauche. Réaction : 5 × 2 = 10. Charge répartie sur 2 m : résultante 2 × 2 = 4 t, à 1 m de la coupe : 4 × 1 = 4. M = 10 − 4 = <b>6 t·m</b>.</li><li>Vérification avec les formules : qL²/8 + PL/4 = 2 × 16 / 8 + 2 × 4 / 4 = 4 + 2 = 6 t·m.</li></ol>'+
'<h3>Autre exemple sans calculatrice</h3><ul><li>L = 5 m, q = 5 N/m : M = 5 × 25 / 8 = 15,625 N·m ; T = 5 × 5 / 2 = 12,5 N (concours Intérieur 2023).</li></ul>'+
'<h3>Du diagramme au ferraillage</h3>'+F_DEF+
'<ul><li>Les <b>aciers longitudinaux</b> reprennent M : on en met le plus là où M est grand, et du côté tendu (en bas en travée, en haut sur une console ou sur un appui intermédiaire).</li><li>Les <b>cadres</b> reprennent T : on les resserre là où T est grand, c\'est-à-dire <b>près des appuis</b>.</li></ul>'+
'<h3>Allure des diagrammes</h3><ul><li>Sous une charge répartie : T est une droite inclinée, M une parabole.</li><li>Entre deux charges concentrées : T est constant, M est une droite.</li><li>Sous une charge concentrée : T fait un saut égal à la charge, et M fait un angle.</li><li>Sur un appui simple d\'extrémité, M = 0.</li><li>Là où T = 0, M est maximal.</li></ul>'+
'<div class="box w">Pièges fréquents : écrire qL/8 au lieu de qL²/8 ; donner un moment en kN/m (c\'est kN·m) ; oublier que le moment d\'une console est maximal à l\'encastrement et non au bout ; oublier le carré de L.</div>');

/* ---- Contraintes et déformations ---- */
var F_FLEX=fig(520,240,
  tx(110,20,'Section','tb')+rc(70,40,80,160,'bet')+ln(50,120,170,120,'k1 ds')+dim(70,150,222,'b',true)+dimv(40,40,200,'h',-1)+
  tx(340,20,'Contraintes dans la section','tb')+ln(340,40,340,200,'k')+pg([[340,40],[270,40],[340,120]],'dT')+pg([[340,200],[410,200],[340,120]],'dM')+
  ar(335,52,286,52,'k1')+ar(335,74,304,74,'k1')+ar(345,188,394,188,'k1')+ar(345,166,376,166,'k1')+ln(250,120,505,120,'k1 ds')+
  tx(262,36,'compression','tu','end')+tx(418,216,'traction','to','start')+tx(505,112,'axe neutre : σ = 0','ts','end')+tx(262,56,'σ max = M / W','ts','end'),
  'En flexion, la contrainte varie en ligne droite sur la hauteur : nulle sur l\'axe neutre, maximale sur les fibres extrêmes. C\'est pourquoi une poutre haute résiste beaucoup mieux qu\'une poutre plate (h est au carré dans W).');
var F_HOOKE=fig(520,230,
  ar(70,200,70,24,'k')+ar(70,200,480,200,'k')+tx(60,22,'σ (contrainte)','ts','start')+tx(480,218,'ε (déformation)','ts','end')+
  pl([[70,200],[150,80],[240,80]],'dTl')+pa('M 240 80 Q 340 40 400 46 Q 430 50 440 62','dTl')+ln(70,80,150,80,'k1 ds')+ln(150,80,150,200,'k1 ds')+
  tx(64,84,'fe','tb','end')+tx(160,150,'domaine élastique :','ts','start')+tx(160,166,'σ = E × ε','ts','start')+tx(195,72,'palier plastique','ts')+tx(350,34,'écrouissage','ts')+ci(440,62,4,'ld fl')+tx(448,78,'rupture','tr','start'),
  'Essai de traction d\'un acier. Tant que la contrainte reste sous la limite d\'élasticité fe, la barre revient à sa longueur de départ : c\'est la loi de Hooke. Au-delà, la déformation reste.');
var F_FLAMB=fig(520,210,
  tx(140,20,'Poteau court','tb')+rc(128,50,24,130,'bet')+ground(140,180,70)+ar(140,24,140,48,'ld2')+tx(150,38,'N','tr','start')+tx(140,202,'il s\'écrase : σ = N / S','ts')+
  tx(380,20,'Poteau élancé','tb')+pa('M 374 50 Q 414 115 374 180 L 386 180 Q 426 115 386 50 Z','bet')+ln(380,50,380,180,'k1 ds')+ground(380,180,70)+ar(380,24,380,48,'ld2')+tx(390,38,'N','tr','start')+tx(380,202,'il se dérobe sur le côté : flambement','ts'),
  'Le flambement : une pièce longue et mince comprimée fléchit brusquement de côté, bien avant que le béton ne s\'écrase. On le limite en augmentant la section ou en réduisant la hauteur libre.');
ins('go4',2,'<p>Dans une section en T',F_FLEX);
ins('go4',2,'<h3>Exemple</h3>',F_HOOKE);
ins('go4',2,null,F_FLAMB);

/* =====================================================================
   Béton — go2, go3, go18
   ===================================================================== */
var F_ABRAMS=fig(520,230,
  tx(110,20,'1. Le cône rempli','tb')+ln(30,190,200,190,'k')+pg([[70,190],[150,190],[130,70],[90,70]],'bet')+dim(70,150,212,'Ø 20 cm',true)+dim(90,130,56,'Ø 10 cm')+dimv(176,70,190,'30 cm')+
  tx(370,20,'2. Le cône soulevé','tb')+ln(280,190,490,190,'k')+pg([[300,190],[380,190],[360,70],[320,70]],'k1 ds')+
  pa('M 392 190 Q 400 124 422 118 Q 440 112 458 120 Q 478 128 486 190 Z','bet')+ln(360,70,478,70,'k1 ds')+dimv(470,70,116,'affaissement',-1)+tx(340,140,'moule','ts'),
  'Essai d\'affaissement au cône d\'Abrams. Plus le béton s\'affaisse, plus il est fluide.');
ins('go2',2,'<table><tr><th>Classe</th>',F_ABRAMS);
ins('go18',1,'<h3>Confection des éprouvettes</h3>',F_ABRAMS);

var F_BA=fig(520,250,
  tx(20,24,'Béton seul','tb','start')+rc(60,40,400,44,'bet')+pin(72,86)+rol(448,86)+pld(260,40,26,'charge')+pl([[260,84],[256,72],[263,62],[258,50]],'ld2')+tx(300,76,'fissure puis rupture','tr','start')+
  tx(20,150,'Béton armé','tb','start')+rc(60,166,400,44,'bet')+pin(72,212)+rol(448,212)+pld(260,166,26,'charge')+ln(70,202,450,202,'ac')+
  tx(120,182,'béton comprimé (haut)','ts','start')+lead(330,202,300,236,'acier tendu (bas)')+ln(250,210,250,200,'ld')+ln(262,210,262,201,'ld')+ln(274,210,274,200,'ld'),
  'Sans acier, la poutre casse par le bas, là où le béton est tendu. Avec des barres en bas, l\'acier reprend la traction et le béton la compression.');
var F_DESC=fig(520,250,
  rc(60,40,400,14,'bet')+tx(100,51,'dalle','ts')+rc(60,54,400,26,'bet')+tx(260,72,'poutre','ts')+
  rc(80,80,22,110,'bet')+rc(418,80,22,110,'bet')+tx(112,140,'poteau','ts','start')+
  rc(56,190,70,18,'bet')+rc(394,190,70,18,'bet')+tx(136,204,'semelle','ts','start')+rc(20,208,480,32,'sol')+tx(260,230,'sol','ts')+
  ar(200,10,200,38,'ld')+ar(260,10,260,38,'ld')+ar(320,10,320,38,'ld')+tx(350,22,'charges G et Q','tr','start')+
  ar(170,62,110,62,'ld')+ar(350,62,410,62,'ld')+ar(91,90,91,184,'ld')+ar(429,90,429,184,'ld')+ar(91,210,91,234,'ld')+ar(429,210,429,234,'ld'),
  'Descente de charges : la charge passe de la dalle aux poutres, des poutres aux poteaux, des poteaux aux semelles, puis au sol.');
ins('go3',0,'<h3>Règlements</h3>',F_BA);
ins('go3',0,null,F_DESC);

function cadres(x1,x2,y1,y2){var s='',x=x1,L2=x2-x1;while(x<=x2){s+=ln(x,y1,x,y2,'k1');var t=Math.min(x-x1,x2-x)/L2;x+=t<0.18?8:(t<0.3?13:22);}return s;}
var F_ELEV=fig(520,235,
  rc(40,60,440,50,'bet')+rc(40,110,22,80,'bet')+rc(249,110,22,80,'bet')+rc(458,110,22,80,'bet')+
  cadres(66,246,66,104)+cadres(275,454,66,104)+
  ln(48,102,472,102,'ac')+pl([[48,102],[48,88]],'ac')+pl([[472,102],[472,88]],'ac')+ln(185,68,335,68,'ac')+ln(48,68,472,68,'k1 ds')+
  lead(260,68,260,30,'chapeaux (en haut, sur l\'appui)','start')+lead(150,102,120,150,'aciers principaux (en bas, en travée)','start')+
  lead(72,84,30,36,'cadres serrés près des appuis','start')+lead(360,84,330,150,'cadres plus espacés au milieu','start')+
  tx(260,208,'appui intermédiaire','ts')+tx(51,208,'appui','ts')+tx(469,208,'appui','ts')+tx(260,228,'trait interrompu en haut : aciers de montage','ts'),
  'Ferraillage type d\'une poutre continue sur trois appuis (vue de côté). Les aciers suivent la zone tendue : en bas en travée, en haut sur l\'appui du milieu.');
var F_SECT=fig(520,250,
  rc(60,30,130,190,'bet')+'<rect x="78" y="48" width="94" height="154" rx="8" class="ac2"/>'+ci(92,188,7,'ac fl')+ci(125,188,7,'ac fl')+ci(158,188,7,'ac fl')+ci(92,62,5,'ac fl')+ci(158,62,5,'ac fl')+
  ln(60,224,60,238,'ld')+ln(78,224,78,238,'ld')+ln(60,232,78,232,'ld')+tx(84,242,'enrobage','tr','start')+
  lead(158,188,230,196,'aciers principaux (tendus) : 3 HA 14')+lead(172,120,230,124,'cadre Ø 8 : reprend l\'effort tranchant')+lead(158,62,230,60,'aciers de montage : tiennent les cadres')+lead(130,210,230,226,'cale : garantit l\'enrobage')+rc(120,203,10,17,'k1 wf'),
  'Coupe d\'une poutre. L\'enrobage se mesure entre la surface du béton et l\'acier le plus proche, c\'est-à-dire le cadre.');
var F_RECOUV=fig(520,110,
  ln(30,46,300,46,'ac')+ln(200,58,490,58,'ac')+dim(200,300,84,'longueur de recouvrement = 50 Ø (FeE 500)',true)+tx(60,34,'barre 1','ts')+tx(450,46,'barre 2','ts'),
  'Recouvrement : deux barres se chevauchent pour que l\'effort passe de l\'une à l\'autre à travers le béton.');
ins('go3',1,'<h3>Vocabulaire</h3>',F_ELEV+F_DEF);
ins('go3',1,'<p>On le garantit',F_SECT);
ins('go3',1,null,F_RECOUV);

var F_POT=fig(520,240,
  tx(110,20,'Élévation','tb')+rc(90,30,40,190,'bet')+ln(98,30,98,220,'ac')+ln(122,30,122,220,'ac')+
  (function(){var s='',ys=[38,46,54,62,84,106,128,150,172,188,196,204,212];ys.forEach(function(y){s+=ln(96,y,124,y,'k1');});return s;})()+
  lead(124,46,170,46,'cadres resserrés (nœud)')+lead(124,128,170,128,'cadres : espacement ≤ 15 Ø')+lead(122,170,170,170,'barres longitudinales')+
  tx(410,20,'Coupe','tb')+rc(360,60,100,100,'bet')+'<rect x="376" y="76" width="68" height="68" rx="6" class="ac2"/>'+ci(388,88,6,'ac fl')+ci(432,88,6,'ac fl')+ci(388,132,6,'ac fl')+ci(432,132,6,'ac fl')+tx(410,184,'4 barres + cadre','ts')+tx(410,202,'minimum 25 × 25 en zone sismique','ts'),
  'Un poteau : des barres verticales aux angles, tenues par des cadres. Sans cadres, les barres comprimées flamberaient et feraient éclater le béton.');
var F_HOURDIS=fig(520,200,
  rc(40,50,440,18,'bet')+ln(46,59,474,59,'ac ds')+
  (function(){var s='',xs=[70,210,350];xs.forEach(function(x){s+=rc(x,68,26,62,'bet')+ci(x+8,122,3.5,'ac fl')+ci(x+18,122,3.5,'ac fl');});
    [[96,210],[236,350]].forEach(function(p){s+=rc(p[0],68,p[1]-p[0],62,'k wf')+'<rect x="'+(p[0]+10)+'" y="78" width="40" height="42" rx="6" class="k1"/><rect x="'+(p[0]+64)+'" y="78" width="40" height="42" rx="6" class="k1"/>';});
    s+=rc(40,68,30,62,'k wf')+rc(376,68,104,62,'k wf')+'<rect x="386" y="78" width="40" height="42" rx="6" class="k1"/>';return s;})()+
  dim(83,223,152,'entraxe ≈ 60 cm',true)+dimv(492,50,68,'4',1)+dimv(492,68,130,'16',1)+
  lead(300,59,300,26,'dalle de compression + treillis soudé')+lead(120,112,56,182,'entrevous (hourdis)','start')+lead(363,110,300,186,'poutrelle','start'),
  'Coupe d\'un plancher à corps creux 16+4 : les poutrelles portent, les entrevous servent de coffrage perdu, la dalle de compression relie le tout.');
var F_SEM=fig(520,220,
  tx(130,20,'Semelle centrée','tb')+rc(20,160,220,44,'sol')+rc(60,140,140,26,'bet')+rc(115,40,30,100,'bet')+rc(52,166,156,7,'k1 wf')+ln(68,158,192,158,'ac')+pl([[68,158],[68,148]],'ac')+pl([[192,158],[192,148]],'ac')+ln(122,40,122,156,'ac')+ln(138,40,138,156,'ac')+
  tx(130,196,'béton de propreté sous la semelle','ts')+
  tx(390,20,'Semelle excentrée','tb')+rc(280,160,220,44,'sol')+rc(330,140,140,26,'bet')+rc(440,40,30,100,'bet')+ln(476,30,476,190,'k1 ds')+tx(480,112,'limite','ts','start')+rc(290,100,150,26,'bet')+tx(360,92,'poutre de redressement','ts')+tx(390,196,'poteau au bord de la semelle','ts'),
  'Semelle centrée : le poteau est au milieu. En limite de propriété, le poteau se retrouve au bord ; une poutre de redressement empêche la semelle de basculer.');
ins('go3',2,'<h3>Poutres</h3>',F_POT);
ins('go3',2,'<h3>Semelles</h3>',F_HOURDIS);
ins('go3',2,'<h3>Voiles et murs de refend</h3>',F_SEM);

/* =====================================================================
   Sols et fondations — go5
   ===================================================================== */
var F_FOND=fig(520,270,
  pg([[0,60],[520,60],[520,240],[0,240]],'sol')+pg([[0,104],[200,104],[262,196],[520,196],[520,240],[0,240]],'sol2')+ln(0,60,520,60,'k')+
  tx(300,120,'sol médiocre','ts')+tx(20,226,'bon sol','tb','start')+
  rc(52,20,16,74,'bet')+rc(34,90,52,14,'bet')+tx(60,258,'semelle isolée','ts')+tx(60,14,'poteau','ts')+
  rc(146,20,24,74,'k wf')+rc(132,90,52,14,'bet')+tx(160,258,'semelle filante','ts')+tx(158,14,'mur','ts')+
  rc(236,62,134,14,'bet')+rc(246,20,12,42,'bet')+rc(297,20,12,42,'bet')+rc(348,20,12,42,'bet')+tx(303,258,'radier général','ts')+
  rc(408,62,84,16,'bet')+rc(442,20,16,42,'bet')+rc(418,78,14,136,'bet')+rc(468,78,14,136,'bet')+tx(450,258,'pieux','ts')+
  tx(110,126,'superficielles','ts')+tx(450,232,'profondes','ts'),
  'Le choix dépend de la profondeur du bon sol : semelles s\'il est proche, radier si le sol est faible sur une grande épaisseur, pieux pour aller chercher le bon sol en profondeur.');
var F_COUPEF=fig(520,280,
  rc(0,96,520,184,'sol2')+pg([[110,96],[400,96],[400,246],[110,246]],'sol')+
  rc(150,236,220,10,'k1 wf')+rc(160,202,200,34,'bet')+rc(245,30,30,172,'bet')+ln(252,30,252,228,'ac')+ln(268,30,268,228,'ac')+pl([[252,228],[240,228]],'ac')+pl([[268,228],[280,228]],'ac')+ln(170,230,350,230,'ac')+
  rc(60,120,185,34,'bet')+rc(275,120,120,34,'bet')+
  rc(60,84,185,12,'bet')+rc(275,84,120,12,'bet')+rc(60,96,185,24,'her')+rc(275,96,120,24,'her')+
  lead(380,90,412,60,'dallage')+lead(385,108,412,104,'hérisson')+lead(388,137,412,150,'longrine')+lead(382,180,412,186,'remblai')+lead(340,218,412,222,'semelle')+lead(366,241,412,258,'béton de propreté')+
  lead(260,50,180,40,'poteau et attentes','end')+tx(60,270,'bon sol','tb','start'),
  'Coupe d\'une fondation superficielle. Les attentes (en rouge) partent de la semelle et se prolongent dans le poteau.');
ins('go5',1,'<h3>Composition courante',F_FOND);
ins('go5',1,'<p>Un <b>vide sanitaire</b>',F_COUPEF);

var F_MUR=fig(520,290,
  pg([[225,50],[500,50],[500,240],[225,240]],'sol')+rc(0,200,200,90,'sol2')+rc(200,240,300,50,'sol2')+
  rc(150,220,200,26,'bet')+rc(200,50,25,170,'bet')+
  pg([[225,50],[225,220],[310,220]],'pres')+ar(250,100,227,100,'ld')+ar(270,140,227,140,'ld')+ar(290,180,227,180,'ld')+ar(306,212,227,212,'ld')+
  ar(330,163,264,163,'ld2')+tx(338,154,'P = ½ × Ka × γ × H²','tr','start')+dimv(470,50,220,'H',1)+dimv(420,163,220,'H / 3',1)+
  ln(190,206,238,198,'k')+ci(240,208,7,'her')+lead(236,202,150,150,'drain et barbacane','end')+
  tx(360,80,'terres retenues','ts')+tx(175,264,'patin','ts')+tx(290,264,'talon','ts')+lead(212,90,150,70,'voile','end')+tx(80,220,'terrain aval','ts'),
  'Mur de soutènement en béton armé. La poussée grandit avec la profondeur : le diagramme est un triangle, et sa résultante P s\'applique au tiers de la hauteur depuis la base.');
ins('go5',2,'<h3>Les trois vérifications</h3>',F_MUR);

/* =====================================================================
   Procédés — go6
   ===================================================================== */
var F_BAIE=fig(520,260,
  rc(50,40,420,190,'k wf')+rc(50,40,420,14,'bet')+rc(50,54,16,176,'bet')+
  rc(140,100,90,70,'k wf2')+rc(128,86,114,14,'bet')+ln(134,172,236,172,'kb')+
  rc(330,110,70,120,'k wf2')+rc(318,96,94,14,'bet')+ln(30,230,490,230,'k')+
  lead(185,93,185,22,'linteau')+lead(200,196,240,250,'allège')+lead(232,172,250,190,'appui')+lead(280,150,280,72,'trumeau')+lead(420,47,400,22,'chaînage horizontal','end')+lead(58,190,80,208,'chaînage vertical','start'),
  'Le vocabulaire d\'un mur percé de baies.');
var F_ESC=fig(520,270,
  (function(){var s='',x=70,y=230,g=46,h=28,p=[[x,y]];for(var i=0;i<5;i++){p.push([x+i*g,y-(i+1)*h]);p.push([x+(i+1)*g,y-(i+1)*h]);}
    p.push([440,y-5*h]);p.push([440,y-5*h+18]);p.push([x+5*g+10,y-5*h+18]);p.push([x+34,y]);return pg(p,'bet');})()+
  ln(30,230,150,230,'k')+dim(116,162,160,'g')+dimv(100,174,202,'h',-1)+
  lead(240,150,300,210,'paillasse')+lead(380,99,400,60,'palier')+lead(208,118,170,70,'nez de marche','end')+
  tx(390,236,'2h + g = 60 à 64 cm','tb')+tx(390,254,'ex. : 2 × 17 + 28 = 62 cm','ts'),
  'Un escalier en coupe : h est la hauteur de marche, g le giron (mesuré de nez à nez).');
ins('go6',1,'<h3>Enduits</h3>',F_BAIE);
ins('go6',1,'<div class="box f">Relation de Blondel',F_ESC);

var F_TERR=fig(520,250,
  rc(210,180,230,40,'bet')+pg([[210,180],[440,180],[440,152],[210,166]],'bet2')+pg([[210,166],[440,152],[440,149],[210,163]],'k fl')+
  pg([[210,163],[440,149],[440,127],[210,141]],'iso')+pl([[210,139],[438,125],[438,74]],'kb')+pg([[210,138],[434,124],[434,112],[210,126]],'her')+
  rc(440,60,28,160,'bet')+rc(432,54,44,8,'bet')+
  [['dalle porteuse',212,200],['forme de pente (1 à 2 %)',192,174],['pare-vapeur',174,165],['isolant thermique',156,152],['étanchéité',138,139.5],['protection (gravillons)',120,131]].map(function(a){return tx(186,a[1],a[0],'ts','end')+ln(190,a[1]-4,214,a[2],'k1');}).join('')+
  lead(438,90,400,60,'relevé d\'étanchéité','end')+tx(454,238,'acrotère','ts')+ar(290,98,340,95,'k1')+tx(284,102,'pente','ts','end'),
  'Coupe d\'une toiture-terrasse. Le pare-vapeur est toujours sous l\'isolant, côté chaud ; l\'étanchéité remonte sur l\'acrotère.');
ins('go6',2,'<h3>Isolation thermique</h3>',F_TERR);

/* =====================================================================
   Métré, plans — go7, go8
   ===================================================================== */
var F_FOUILLE=fig(520,264,
  rc(0,60,520,170,'sol')+rc(140,60,240,150,'k wf')+ln(0,60,140,60,'k')+ln(380,60,520,60,'k')+
  rc(160,200,200,10,'bet2')+rc(180,168,160,32,'bet')+rc(245,24,30,144,'bet')+
  dim(180,340,150,'A (semelle)')+dim(140,180,124,'débord')+dim(140,380,238,'largeur de fouille = A + 2 débords',true)+dimv(400,60,210,'profondeur',1)+
  lead(350,205,396,226,'béton de propreté')+tx(284,100,'poteau','ts','start'),
  'Fouille en puits pour une semelle : on creuse plus large que la semelle pour pouvoir coffrer. Volume = largeur de fouille × longueur de fouille × profondeur.');
var F_MURM=fig(520,250,
  rc(80,30,360,180,'her')+rc(130,78,60,132,'k wf')+rc(300,90,72,60,'k wf')+ln(60,210,460,210,'k')+
  dim(80,440,232,'6,00 m',true)+dimv(456,30,210,'3,00 m',1)+tx(200,170,'porte','ts','start')+tx(200,186,'1,00 × 2,20','ts','start')+tx(336,116,'fenêtre','ts')+tx(336,132,'1,20 × 1,00','ts')+tx(250,60,'surface nette = 18,00 − 2,20 − 1,20 = 14,60 m²','tb'),
  'Le mur de l\'exemple : on calcule la surface totale, puis on retranche les ouvertures.');
ins('go7',1,'<h3>Béton et aciers</h3>',F_FOUILLE);
ins('go7',1,'<ul><li>Surface nette',F_MURM);

var F_PLAN=fig(520,280,
  (function(){var s='',xs=[120,270,420],ys=[80,220],lab=['A','B','C'];
    xs.forEach(function(x,i){s+=ln(x,34,x,262,'k1 ax')+ci(x,22,12,'k1 wf')+tx(x,27,lab[i],'tb');});
    ys.forEach(function(y,i){s+=ln(46,y,500,y,'k1 ax')+ci(34,y,12,'k1 wf')+tx(34,y+5,String(i+1),'tb');});
    ys.forEach(function(y){s+=ln(120,y-7,420,y-7,'k')+ln(120,y+7,420,y+7,'k');});
    xs.forEach(function(x){s+=ln(x-7,80,x-7,220,'k')+ln(x+7,80,x+7,220,'k');});
    xs.forEach(function(x){ys.forEach(function(y){s+=rc(x-11,y-11,22,22,'k fl');});});return s;})()+
  ar(160,150,236,150,'k')+ar(236,150,160,150,'k')+tx(198,140,'16+4','tb')+ar(310,150,386,150,'k')+ar(386,150,310,150,'k')+tx(348,140,'16+4','tb')+
  tx(196,64,'N1 (25×50)','ts')+lead(270,220,300,254,'poteau B2')+tx(198,172,'sens de portée','ts'),
  'Extrait d\'un plan de coffrage. Les files (A, B, C et 1, 2) repèrent les poteaux ; la double flèche indique dans quel sens portent les poutrelles.');
ins('go8',1,'<h3>Lire un ferraillage</h3>',F_PLAN);

/* =====================================================================
   Topographie — go9
   ===================================================================== */
var F_NIV=fig(520,250,
  pg([[0,206],[90,200],[260,172],[430,140],[520,134],[520,250],[0,250]],'sol')+pl([[0,206],[90,200],[260,172],[430,140],[520,134]],'k')+
  rc(86,60,8,140,'mire')+rc(426,36,8,104,'mire')+
  ln(260,172,246,112,'k')+ln(260,172,274,112,'k')+ln(260,172,260,112,'k')+rc(244,98,32,14,'k fl')+ln(60,105,470,105,'ld ds')+
  dimv(110,105,198,'lecture arrière 1,850',1)+dimv(410,105,143,'lecture avant 0,650',-1)+
  tx(90,222,'A : 100,000 m','tb')+tx(430,162,'B : 101,200 m','tb')+tx(260,92,'niveau','ts')+tx(178,98,'ligne de visée horizontale','tr')+tx(90,52,'mire','ts')+tx(430,28,'mire','ts'),
  'Nivellement direct. La visée est horizontale : plus le point est haut, plus la lecture sur la mire est petite. Dénivelée = 1,850 − 0,650 = +1,200 m.');
ins('go9',0,'<p>Exemple : altitude de A',F_NIV);

var F_PENTE=fig(520,170,
  pg([[40,130],[360,130],[360,70]],'sol')+pl([[40,130],[360,130],[360,70],[40,130]],'k')+rc(348,118,12,12,'k1')+
  dim(40,360,150,'distance horizontale : 30 m',true)+dimv(376,70,130,'dénivelée : 0,60 m',1)+tx(180,84,'pente = 0,60 / 30 × 100 = 2 %','tb'),
  'La pente se calcule toujours avec la distance horizontale, pas avec la longueur mesurée le long du terrain.');
var F_CN=fig(520,230,
  '<ellipse cx="250" cy="115" rx="190" ry="90" class="k1"/><ellipse cx="285" cy="115" rx="140" ry="68" class="k"/><ellipse cx="318" cy="115" rx="95" ry="46" class="k1"/><ellipse cx="345" cy="115" rx="54" ry="25" class="k1"/>'+
  tx(72,119,'100','ts')+tx(158,119,'110','tb')+tx(236,119,'120','ts')+tx(345,119,'130','ts')+
  lead(110,170,60,214,'courbes espacées : pente douce','start')+lead(418,150,430,214,'courbes serrées : pente forte','end')+tx(285,40,'courbe maîtresse (trait fort)','ts'),
  'Un relief vu de dessus. Ici l\'équidistance est de 10 m ; le sommet est à droite, et le versant droit est le plus raide.');
var F_IMPL=fig(520,240,
  rc(120,50,280,140,'k')+ln(120,50,400,190,'k1 ds')+ln(120,190,400,50,'k1 ds')+
  pg([[120,190],[216,190],[120,118]],'pres')+tx(168,206,'4','tb')+tx(108,158,'3','tb','end')+tx(178,146,'5','tb')+rc(120,178,12,12,'k1')+
  tx(270,172,'diagonales égales','ts')+
  [[90,50],[90,190],[430,50],[430,190],[120,22],[400,22],[120,218],[400,218]].map(function(p){return rc(p[0]-9,p[1]-3,18,6,'k fl');}).join('')+
  ln(90,50,430,50,'ld ds')+ln(120,22,120,218,'ld ds')+tx(466,74,'chaise','ts')+tx(466,90,'d\'implant.','ts')+tx(300,36,'cordeau','tr'),
  'Implantation : l\'angle droit se contrôle avec le triangle 3-4-5, le rectangle avec ses diagonales. Les chaises, placées hors des fouilles, gardent les axes.');
ins('go9',1,'<h3>Courbes de niveau</h3>',F_PENTE);
ins('go9',1,'<h3>Implantation d\'un bâtiment</h3>',F_CN);
ins('go9',1,'<h3>Cubatures</h3>',F_IMPL);

/* =====================================================================
   Route — go12
   ===================================================================== */
var F_CHAUS=fig(520,220,
  rc(100,30,220,14,'k fl')+rc(100,44,220,30,'bet')+rc(100,74,220,38,'her')+rc(100,112,220,28,'sol')+rc(100,140,220,50,'sol2')+
  tx(332,41,'couche de surface (roulement)','ts','start')+tx(332,63,'couche de base','ts','start')+tx(332,97,'couche de fondation','ts','start')+tx(332,130,'couche de forme','ts','start')+tx(332,170,'sol support','ts','start')+
  pl([[90,44],[82,44],[82,112],[90,112]],'k1')+tx(76,74,'corps de','ts','end')+tx(76,90,'chaussée','ts','end')+ar(210,6,210,28,'ld2')+tx(220,18,'roue','tr','start'),
  'Les couches d\'une chaussée. Chaque couche étale la charge de la roue sur une surface plus grande, pour que le sol support ne reçoive qu\'une faible pression.');
var F_PROFIL=fig(520,250,
  pg([[20,50],[85,66],[135,110],[145,124],[160,124],[170,110],[200,110],[270,105],[340,110],[370,110],[425,151],[500,170],[500,230],[20,230]],'sol')+
  pl([[20,50],[85,66],[135,110],[145,124],[160,124],[170,110],[200,110],[270,105],[340,110],[370,110],[425,151],[500,170]],'k')+ln(85,66,425,151,'k1 ds')+pl([[200,110],[270,105],[340,110]],'kb')+
  dim(200,340,84,'chaussée')+dim(170,370,56,'plateforme')+dim(85,425,196,'assiette',true)+dim(40,470,222,'emprise',true)+
  lead(152,124,120,160,'fossé','end')+lead(108,86,30,24,'talus de déblai','start')+lead(398,131,396,84,'talus de remblai')+lead(355,110,380,28,'accotement')+tx(290,172,'terrain naturel (trait interrompu)','ts'),
  'Profil en travers mixte : à gauche la route entaille le terrain (déblai), à droite elle est posée sur un apport de terre (remblai).');
ins('go12',0,'<p>Base + fondation',F_CHAUS);
ins('go12',0,'<h3>Carrefours</h3>',F_PROFIL);

/* =====================================================================
   Planification et grue — go14, go15
   ===================================================================== */
var F_GANTT=fig(520,220,
  (function(){var s='',x0=110,d=30;for(var j=0;j<=12;j++){s+=ln(x0+j*d,40,x0+j*d,170,'k1 gr')+tx(x0+j*d,188,String(j),'ts');}
    [['A',0,3,1],['B',3,7,1],['C',3,5,0],['D',7,12,1]].forEach(function(t,i){var y=52+i*30;s+=tx(90,y+13,'Tâche '+t[0],'tb','end')+rc(x0+t[1]*d,y,(t[2]-t[1])*d,18,t[3]?'crit':'dT');});
    s+=rc(x0+5*d,112,2*d,18,'k1 ds')+tx(x0+6*d,125,'marge','ts');return s;})()+
  tx(290,208,'jours','ts')+rc(120,14,16,10,'crit')+tx(142,23,'tâches critiques (A, B, D)','ts','start')+rc(330,14,16,10,'dT')+tx(352,23,'tâche avec marge','ts','start'),
  'Le planning à barres de l\'exemple. C peut glisser de 2 jours sans retarder D : c\'est sa marge. La fin du projet tombe au jour 12.');
function nd(x,y,n,a,b){return ci(x,y,22,'k wf')+ln(x-22,y,x+22,y,'k1')+ln(x,y,x,y+22,'k1')+tx(x,y-6,n,'tb')+tx(x-9,y+15,a,'ts')+tx(x+9,y+15,b,'ts');}
var F_PERT=fig(520,220,
  ar(72,110,158,110,'ld2')+tx(115,102,'A = 3 j','tr')+
  pl([[196,96],[270,50]],'ld2')+ar(270,50,343,95,'ld2')+tx(270,40,'B = 4 j','tr')+
  pl([[196,124],[270,170]],'k')+ar(270,170,343,125,'k')+tx(270,190,'C = 2 j (marge 2 j)','ts')+
  ar(382,110,448,110,'ld2')+tx(415,102,'D = 5 j','tr')+
  nd(50,110,'1','0','0')+nd(180,110,'2','3','3')+nd(360,110,'3','7','7')+nd(470,110,'4','12','12')+
  tx(260,214,'Dans chaque étape : en bas à gauche la date au plus tôt, à droite la date au plus tard','ts'),
  'Le réseau PERT du même exemple. Le chemin critique (en rouge) est le plus long : A, B, D = 12 jours.');
ins('go14',0,'<h3>Le planning « chemin de fer »</h3>',F_GANTT+F_PERT);

var F_GRUE=fig(520,290,
  ln(20,250,500,250,'k')+rc(130,238,52,12,'bet')+rc(150,70,12,168,'k wf')+
  (function(){var s='';for(var y=70;y<238;y+=24)s+=ln(150,y,162,y+24,'k1')+ln(162,y,150,y+24,'k1');return s;})()+
  rc(146,56,20,14,'k fl')+ln(156,56,156,30,'k')+ln(156,30,300,62,'k1')+ln(156,30,90,62,'k1')+
  ln(70,64,440,64,'kb')+rc(70,66,34,24,'bet')+tx(87,106,'lest','ts')+
  rc(352,66,16,8,'k fl')+ln(360,74,360,170,'k')+pg([[348,170],[372,170],[378,196],[342,196]],'bet')+tx(360,214,'charge','ts')+
  dim(156,360,272,'portée',true)+dimv(488,64,250,'',-1)+tx(480,120,'hauteur sous crochet','ts','end')+tx(300,54,'flèche','ts')+tx(112,54,'contre-flèche','ts','end')+tx(172,160,'mât','ts','start'),
  'Une grue à tour. Plus le chariot s\'éloigne du mât, plus la charge autorisée diminue : une grue de 80 t·m lève 4 t à 20 m mais seulement 2 t à 40 m.');
ins('go15',1,'<div class="box f">Moment de la grue',F_GRUE);
})();
