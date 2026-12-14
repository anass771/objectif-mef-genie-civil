(function(){
'use strict';
var P=window.P, KEY='mefgc_v1', app=document.getElementById('app');
var S=load();
function load(){try{var s=JSON.parse(localStorage.getItem(KEY));if(s)return s;}catch(e){}return {lecons:{},quiz:{},exams:[],disserts:{},exam:null};}
function save(){S._t=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}push();}
/* ---------- compte et synchronisation (uniquement en ligne ; en double-clic, le site reste hors ligne) ---------- */
var SB='https://eybhiweeqyvfpznzywts.supabase.co',SBK='sb_publishable_cDr33FiRFRtlmMri8H-ong_J4FO2g9a',AUTH=/^https?:$/.test(location.protocol),AK='mefgc_auth',SES=null,authMsg='',pushT=null,refP=null,lastPull=0;
try{SES=JSON.parse(localStorage.getItem(AK));}catch(e){}
function api(path,opt,tok){opt=opt||{};var h={'apikey':SBK,'Content-Type':'application/json'};if(tok)h.Authorization='Bearer '+tok;for(var k in (opt.headers||{}))h[k]=opt.headers[k];opt.headers=h;return fetch(SB+path,opt);}
function setSes(j){SES=j?{a:j.access_token,r:j.refresh_token,x:Date.now()+(j.expires_in||3600)*1000,u:j.user.id,e:j.user.email}:null;try{if(SES)localStorage.setItem(AK,JSON.stringify(SES));else localStorage.removeItem(AK);}catch(e){}}
function token(){
  if(!SES)return Promise.reject(new Error('session'));
  if(SES.x-Date.now()>60000)return Promise.resolve(SES.a);
  if(refP)return refP;
  refP=api('/auth/v1/token?grant_type=refresh_token',{method:'POST',body:JSON.stringify({refresh_token:SES.r})}).then(function(r){return r.json().then(function(j){refP=null;if(!r.ok||!j.access_token){if(r.status>=400&&r.status<500){setSes(null);authMsg='Ta session a expiré : reconnecte-toi.';render();}throw new Error('session');}setSes(j);return SES.a;});},function(e){refP=null;throw e;});
  return refP;
}
function syncUI(t){var e=document.getElementById('sync');if(e)e.textContent=t;}
function push(){if(!AUTH||!SES)return;clearTimeout(pushT);pushT=setTimeout(pushNow,1200);}
function pushNow(){
  clearTimeout(pushT);pushT=null;if(!AUTH||!SES)return Promise.resolve();
  S._u=SES.u;var body=JSON.stringify({user_id:SES.u,data:S,updated_at:new Date().toISOString()});
  return token().then(function(t){return api('/rest/v1/progress?on_conflict=user_id',{method:'POST',keepalive:body.length<60000,headers:{Prefer:'resolution=merge-duplicates,return=minimal'},body:body},t);}).then(function(r){syncUI(r.ok?'Enregistré en ligne':'Non enregistré en ligne');},function(){syncUI('Hors connexion');});
}
function hasData(x){return !!(x&&(Object.keys(x.lecons||{}).length||Object.keys(x.quiz||{}).length||(x.exams||[]).length||Object.keys(x.err||{}).length||x.exam));}
function pull(){
  if(!AUTH||!SES)return Promise.resolve();lastPull=Date.now();
  if(pushT)return pushNow();
  return token().then(function(t){return api('/rest/v1/progress?select=data&user_id=eq.'+SES.u,{},t);}).then(function(r){if(!r.ok)throw new Error('pull');return r.json();}).then(function(rows){
    var R=rows&&rows[0]&&rows[0].data;
    if(S._u&&S._u!==SES.u){S=load0();}
    if(R&&R._t&&R._t>(S._t||0)){S=R;S._u=SES.u;if(window.__relink)window.__relink();try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}syncUI('Enregistré en ligne');render();}
    else if(hasData(S)&&(!R||(S._t||0)>(R._t||0)||!S._t)){if(!S._t)S._t=Date.now();pushNow();}
    else{S._u=SES.u;syncUI('Enregistré en ligne');}
  }).catch(function(){syncUI('Hors connexion');});
}
function load0(){return {lecons:{},quiz:{},exams:[],disserts:{},exam:null};}
function authErr(j){var m=(j&&(j.error_description||j.msg||j.message||j.error_code||j.error))||'';
  if(/invalid login|invalid_credentials/i.test(m))return 'E-mail ou mot de passe incorrect.';
  if(/not confirmed/i.test(m))return 'Ouvre d\'abord le lien de confirmation reçu par e-mail, puis reconnecte-toi.';
  if(/already registered|already exists/i.test(m))return 'Un compte existe déjà avec cet e-mail : clique sur « Se connecter ».';
  if(/signups? not allowed|signup.*disabled/i.test(m))return 'Les inscriptions sont fermées.';
  if(/password/i.test(m))return 'Mot de passe refusé : au moins 8 caractères.';
  if(/rate limit/i.test(m))return 'Trop d\'essais : attends quelques minutes.';
  return 'Erreur : '+(m||'connexion impossible');}
function doAuth(mode){
  var e=document.getElementById('au_e').value.trim(),p=document.getElementById('au_p').value;
  if(!e||p.length<8){authMsg='Saisis ton e-mail et un mot de passe d\'au moins 8 caractères.';render();return;}
  authMsg='Un instant…';var m=document.getElementById('au_m');if(m)m.textContent=authMsg;
  var path=mode==='up'?'/auth/v1/signup?redirect_to='+encodeURIComponent(location.origin+location.pathname):'/auth/v1/token?grant_type=password';
  api(path,{method:'POST',body:JSON.stringify({email:e,password:p})}).then(function(r){return r.json().then(function(j){
    if(r.ok&&j.access_token){authMsg='';setSes(j);render();pull();}
    else if(r.ok&&mode==='up'){authMsg='Compte créé. Ouvre le lien de confirmation reçu par e-mail (la page qui s\'ouvre peut être vide, c\'est normal), puis reviens ici et clique sur « Se connecter ».';render();}
    else{authMsg=authErr(j);render();}
  });}).catch(function(){authMsg='Pas de connexion internet.';render();});
}
function logout(){
  var fin=function(){var t=SES&&SES.a;if(t)api('/auth/v1/logout',{method:'POST'},t).catch(function(){});setSes(null);try{localStorage.removeItem(KEY);}catch(e){}S=load0();Q=null;authMsg='';location.hash='#/';render();};
  pushNow().then(fin,fin);
}
function pageLogin(){
  return '<div class="card auth"><h1>Connexion</h1><p class="lead">Connecte-toi pour retrouver ta progression sur ton ordinateur comme sur ton téléphone.</p>'+
  '<form id="authf"><label>E-mail<input id="au_e" type="email" autocomplete="username" required></label><label>Mot de passe<input id="au_p" type="password" autocomplete="current-password" minlength="8" required></label>'+
  '<div class="row" style="margin-top:14px"><button class="btn" type="submit">Se connecter</button><button class="btn ghost" type="button" id="au_up">Créer mon compte</button></div>'+
  '<p class="meta" id="au_m" style="margin-top:12px">'+esc(authMsg)+'</p></form></div>';
}
if(AUTH){
  document.addEventListener('submit',function(e){if(e.target&&e.target.id==='authf'){e.preventDefault();doAuth('in');}});
  document.addEventListener('click',function(e){var t=e.target;if(!t||!t.id)return;if(t.id==='au_up'){e.preventDefault();doAuth('up');}else if(t.id==='logout'){e.preventDefault();if(confirm('Se déconnecter ? Ta progression reste enregistrée en ligne.'))logout();}});
  document.addEventListener('visibilitychange',function(){if(!SES)return;if(document.visibilityState==='hidden'){if(pushT)pushNow();}else if(Date.now()-lastPull>5000)pull();});
  window.addEventListener('focus',function(){if(SES&&Date.now()-lastPull>5000)pull();});
}
var AR=window.AR||{};
function isAr(){return S.lang==='ar';}
function qv(q){var a=isAr()&&q[5];return a?{q:a.q,c:a.c,e:a.e||'',ar:1}:{q:q[0],c:q[1],e:q[3]||'',ar:0};}
function rt(v){return v?' dir="rtl" class="rtl"':'';}
function mAr(m){return isAr()&&m&&m._ar?m._ar:null;}
function mt(m){var a=mAr(m);return a&&a.t?a.t:m.titre;}
function hasAr(m){return !!(m&&(m._ar||(m.quiz||[]).some(function(q){return q[5];})));}
function langBar(){return '<div class="lang" role="group" aria-label="Langue"><button data-lang="fr" class="'+(isAr()?'':'on')+'">Français</button><button data-lang="ar" class="'+(isAr()?'on':'')+'">العربية</button></div>';}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
function allModules(){var r=[];P.parcours.forEach(function(p){p.modules.forEach(function(m){m._p=p;r.push(m);});});return r;}
function mod(id){return allModules().filter(function(m){return m.id===id;})[0];}
function parc(id){return P.parcours.filter(function(p){return p.id===id;})[0];}
function modProgress(m){var n=(m.lecons?m.lecons.length:0)+(m.quiz&&m.quiz.length?1:0),d=0;
  (m.lecons||[]).forEach(function(l,i){if(S.lecons[m.id+'/'+i])d++;});
  if(m.quiz&&m.quiz.length&&S.quiz[m.id]&&S.quiz[m.id].best>=0.7)d++;
  return n?d/n:0;}
function parcProgress(p){if(!p.modules.length)return 0;var s=0;p.modules.forEach(function(m){s+=modProgress(m);});return s/p.modules.length;}
function pct(x){return Math.round(x*100);}
function bar(x){return '<div class="bar"><i style="width:'+pct(x)+'%"></i></div>';}
var SRC={a8:['R','MEF, 18 juin 2023'],a9:['D','MEF, 30 juin 2024'],a10:['D','MEF, 6 juillet 2025'],b1:['R','Ministère de l\'Intérieur, 19 mars 2023'],b2:['D','Ministère de l\'Intérieur, 29 décembre 2013'],b3:['R','ANEP, 19 décembre 2021',4],b4:['D','notions de l\'examen MEF Bâtiment, 3 novembre 2019']};
var RXO=/(sujet MEF(?: bâtiment)? \d{4}(?:[ ,(]+option topographie)?|QCM Intérieur \d{4}|concours Intérieur \d{4}|ANEP \d{4}|concours de Béni Mellal \d{4}|concours de 2018)/i;
function origine(m,i,q){var s=SRC[m.id];if(s&&(!s[2]||i<s[2]))return s[0]+'|'+s[1];
  var x=RXO.exec(q[3]||'');if(x){var l=x[1].replace(/^(sujet|QCM|concours de|concours)\s+/i,'').replace(/[ ,(]+option/,', option').replace(/^2018$/,'concours du 15 avril 2018 (photo de la candidate)').replace(/^Intérieur/,'Ministère de l\'Intérieur');return 'D|'+l;}
  return 'G|';}
function tagO(q){if(!q[4])return '';var t=q[4].charAt(0),l=q[4].slice(2);
  if(t==='R')return '<span class="tag real">Question de concours</span> <span class="meta">'+esc(l)+'</span>';
  if(t==='D')return '<span class="tag warn">Adaptée d\'un concours</span> <span class="meta">'+esc(l)+'</span>';
  return '<span class="tag gen">Création pour l\'entraînement</span>';}
var LEGENDE='<div class="box"><b>Origine des questions.</b> Chaque question porte une étiquette : <span class="tag real">Question de concours</span> énoncé et réponse repris d\'un sujet réel · <span class="tag warn">Adaptée d\'un concours</span> la notion et la réponse viennent d\'un sujet réel, mais l\'énoncé ou les choix ont été reformulés · <span class="tag gen">Création pour l\'entraînement</span> question rédigée par Claude à partir du cours. Les corrigés des concours ne sont pas officiels.</div>';
function rgO(q){var k='RDG'.indexOf((q[4]||'G').charAt(0));return k<0?2:k;}
function bank(tag){var r=[];allModules().forEach(function(m){if(m.tag===tag)(m.quiz||[]).forEach(function(q){r.push({q:q,m:m});});});return r;}
function daysLeft(){var d=new Date(2026,11,27,8,0,0)-new Date();return Math.max(0,Math.ceil(d/864e5));}

var PHASES=['Phase 1 – Le cours','Phase 2 – Les concours passés','Phase 3 – Entraînement et examens','Jour J'];
var PLAN=[
 [13,13,'Matériaux de construction (1 h)','go1','','',0,1],
 [14,14,'Béton, béton armé, modes opératoires (3 h 15)','go2,go3,go18','Institutions et Constitution (30 min)','a1',0,4],
 [15,15,'RDM, sols et fondations, procédés de construction (3 h 30)','go4,go5,go6','Finances publiques (30 min)','a2',0,4],
 [16,16,'Métré, étude de prix et budget, lecture de plans (3 h 15)','go7,go13,go8','Fiscalité de base (30 min)','a3',0,4],
 [17,17,'Topographie, organisation et planification du chantier (3 h)','go9,go10,go14','Monnaie et régulateurs, économie marocaine (1 h)','a4,a5',0,4],
 [18,18,'Installation, gestion des travaux, contrôles, marchés publics de travaux (3 h 30)','go15,go16,go17,go11','Marchés publics, partie commune (30 min)','a6',0,4],
 [19,19,'Fin du cours : routes et réseaux, culture générale, méthodes (2 h 30)','go12,a7,b0,DI','Premiers concours passés : MEF 2023, Intérieur 2023, ANEP 2021 (2 h 30)','a8,b1,b3',1,5],
 [20,20,'Concours passés : MEF 2024, MEF 2025, Intérieur 2013, MEF Bâtiment 2019 (2 h)','a9,a10,b2,b4','Examen blanc n°1 : questions de concours (2 h) et correction (1 h)','EX,PR',1,5],
 [21,21,'Dissertations des sujets réels 2023 et 2024 (1 h 40)','D:s2023,D:s2024','Reprise des erreurs de l\'examen blanc (1 h 20)','PR',1,3],
 [22,22,'Dissertation du sujet réel 2025 (50 min)','D:s2025','Entraînements 1 et 2, génie civil puis partie A (2 h 10)','b5,b6,a11,a12',2,3],
 [23,23,'Entraînements 3 et 4, génie civil puis partie A (2 h 10)','b7,b8,a13,a14','Plan détaillé d\'un sujet probable (50 min)','DI',2,3],
 [24,24,'Examen blanc n°2 (2 h)','EX','Correction (1 h)','PR',2,3],
 [25,25,'Refaire les quiz restés sous 70 % (2 h)','PR','Une dissertation sur un sujet probable (1 h)','DI',2,3],
 [26,26,'Relecture des annales et de l\'actualité, rien de nouveau (3 h)','a8,b1,AC','Relire les méthodes, préparer CNIE et convocation, repérer le centre, se coucher tôt (2 h)','b0,DI',2,5],
 [27,27,'Concours – présence à 8h00','','','',3,0]
];
var JOURS=['dim.','lun.','mar.','mer.','jeu.','ven.','sam.'];
function planLinks(codes){if(!codes)return '';return codes.split(',').map(function(c){
  if(c==='EX')return '<a class="btn small" href="#/examens">Examen blanc</a>';
  if(c==='PR')return '<a class="btn small ghost" href="#/faibles">Mes points faibles</a>';
  if(c==='DI')return '<a class="btn small" href="#/d">Dissertations</a>';
  if(c==='AC')return '<a class="btn small ghost" href="#/concours">Actualité à vérifier</a>';
  if(c.indexOf('D:')===0){var sj=sujet(c.slice(2)),dd=S.disserts[c.slice(2)];return sj?'<a class="btn small ghost" href="#/d/'+sj.id+'">'+(dd&&dd.length>400?'✓ ':'')+'Dissertation : '+esc(sj.titre)+'</a>':'';}
  var m=mod(c);return m?'<a class="btn small ghost" href="#/m/'+c+'">'+(modProgress(m)>=1?'✓ ':'')+esc(m.titre)+'</a>':'';}).join(' ');}
function todayPlan(){var n=new Date();if(n.getFullYear()!==2026||n.getMonth()!==11)return null;var d=n.getDate();
  for(var i=0;i<PLAN.length;i++)if(d>=PLAN[i][0]&&d<=PLAN[i][1])return PLAN[i];return null;}

/* ---------- pages ---------- */
function home(){
  var cours=parc('go'),h='';
  h+='<div class="hero"><div><h1>Bonjour</h1><p>Concours MEF – techniciens des finances 3e grade, spécialité génie civil. Écrit le dimanche 27 décembre 2026, présence à 8h00 avec CNIE et convocation.</p></div><div class="count"><b>J-'+daysLeft()+'</b><span>avant l\'écrit</span></div></div>';
  var t=todayPlan();
  if(t){h+='<section><div class="card today"><span class="tag real">Programme du jour</span> <span class="meta">'+PHASES[t[6]]+(t[7]?' · '+t[7]+' h au programme aujourd\'hui (tu peux en faire plus)':'')+'</span><h3>'+(t[4]?'D\'abord : ':'')+esc(t[2])+'</h3><div class="row">'+planLinks(t[3])+'</div>'+(t[4]?'<h3 style="margin-top:8px">Ensuite : '+esc(t[4])+'</h3><div class="row">'+planLinks(t[5])+'</div>':'')+'</div></section>';}
  h+='<section><h2>Mes parcours</h2><div class="grid">';
  P.parcours.forEach(function(p){if(p.groupe==='methode')return;var x=parcProgress(p);
    h+='<a class="card" href="#/p/'+p.id+'"><span class="tag">'+(p.groupe==='cours'?'Cours':'Concours')+'</span><h3>'+esc(p.titre)+'</h3><p>'+esc(p.sous)+'</p>'+bar(x)+'<div class="meta">'+p.modules.length+' modules · '+pct(x)+' % terminé</div></a>';});
  h+='<a class="card" href="#/d"><span class="tag">Concours</span><h3>Partie C – Dissertation</h3><p>Méthode, sujets réels corrigés, sujets probables et atelier d\'écriture chronométré.</p><div class="meta">'+P.sujets.length+' sujets</div></a>';
  h+='<a class="card" href="#/examens"><span class="tag warn">Chronométré</span><h3>Examens blancs</h3><p>2 heures, 20 QCM communs + 40 QCM génie civil + dissertation, note sur 20.</p><div class="meta">'+S.exams.length+' passé(s)</div></a>';
  h+='</div></section>';
  h+='<section><h2>Mon programme jusqu\'au concours</h2><p class="lead">D\'abord tout le cours, ensuite les questions tombées aux concours passés, enfin les séries d\'entraînement et les examens blancs. Le programme compte <b>3 heures par jour en semaine et 5 heures le week-end</b>. C\'est un minimum : si tu as plus de temps, avance sur le jour suivant. Un ✓ apparaît quand un module est terminé.</p><table class="t">';
  var ph=-1,dj=new Date().getDate(),dec=new Date().getFullYear()===2026&&new Date().getMonth()===11;
  PLAN.forEach(function(r){if(r[6]!==ph){ph=r[6];h+='<tr><th colspan="3">'+PHASES[ph]+'</th></tr>';}
    var now=dec&&dj>=r[0]&&dj<=r[1];
    h+='<tr'+(now?' style="background:#fdf8ea"':'')+'><td style="white-space:nowrap"><b>'+JOURS[new Date(2026,11,r[0]).getDay()]+' '+r[0]+' déc.</b>'+(r[7]?'<br><span class="meta">'+r[7]+' h</span>':'')+(now?'<br><span class="tag real">Aujourd\'hui</span>':'')+'</td><td><b>'+(r[4]?'1. ':'')+'</b>'+esc(r[2])+'<div class="row" style="margin-top:6px">'+planLinks(r[3])+'</div></td><td>'+(r[4]?'<b>2. </b>'+esc(r[4])+'<div class="row" style="margin-top:6px">'+planLinks(r[5])+'</div>':'')+'</td></tr>';});
  h+='</table></section>';
  return h;
}
function pageParcours(id){
  var p=parc(id);if(!p)return home();
  var h='<div class="crumb"><a href="#/">Accueil</a> › '+esc(p.titre)+'</div>'+(p.id==='A'?langBar():'')+'<h1>'+esc(p.titre)+'</h1><p class="lead">'+esc(p.sous)+'</p>';
  if(p.note)h+='<div class="box w">'+p.note+'</div>';
  var GL=['Méthode','Étape 1 – Cours par thème','Étape 2 – Questions des concours passés (priorité)','Étape 3 – Séries d\'entraînement (créations)'];
  function grp(m){if(p.groupe!=='concours')return -1;if(m.id==='b0')return 0;if(SRC[m.id])return 2;return (m.lecons&&m.lecons.length)?1:3;}
  var ms=p.modules.map(function(m,i){return {m:m,i:i,g:grp(m),r:SRC[m.id]&&SRC[m.id][0]==='D'?1:0};});
  ms.sort(function(a,b){return (a.g-b.g)||(a.r-b.r)||(a.i-b.i);});
  var cur=-2,n=0;
  ms.forEach(function(o){var m=o.m,x=modProgress(m),b=S.quiz[m.id];
    if(o.g!==cur){if(cur!==-2)h+='</div>';cur=o.g;if(o.g>=0)h+='<h2 style="margin-top:22px">'+GL[o.g]+'</h2>';h+='<div class="list">';}
    n++;
    h+='<a href="#/m/'+m.id+'"><span class="dot '+(x>=1?'done':'')+'">'+(x>=1?'✓':'')+'</span><span class="grow"><b>'+n+'. '+esc(mt(m))+'</b>'+(m.reel?' <span class="tag real">Sujet réel</span>':'')+'<br><span class="meta">'+(m.lecons?m.lecons.length:0)+' leçon(s) · '+(m.quiz?m.quiz.length:0)+' questions'+(b?' · meilleur score '+pct(b.best)+' %':'')+'</span></span><span style="width:90px">'+bar(x)+'</span></a>';});
  h+='</div>';
  return h;
}
function pageConcours(){
  var h='<div class="crumb"><a href="#/">Accueil</a> › Préparation concours</div><h1>Préparation du concours MEF</h1>';
  h+='<p class="lead">L\'écrit dure 2 heures, sans calculatrice. Il faut au moins 12/20 pour être convoquée à l\'oral.</p>';
  h+='<table class="t" style="margin-bottom:22px"><tr><th>Partie</th><th>Contenu</th><th>Barème 2024 et 2025</th><th>Barème 2023</th></tr><tr><td>A – commune</td><td>20 QCM de culture générale, administrative et économique</td><td>5 pts</td><td>5 pts</td></tr><tr><td>B – spécialité</td><td>QCM de la spécialité (40 questions en 2024 et 2025)</td><td>10 pts</td><td>8 pts</td></tr><tr><td>C – commune</td><td>Dissertation</td><td>5 pts</td><td>7 pts</td></tr></table>';
  h+='<div class="box w">Le format 2026 n\'est pas publié. Aucun sujet MEF de génie civil n\'existe en ligne : la partie B est préparée avec les QCM réels du ministère de l\'Intérieur et de l\'ANEP. Toute réponse raturée est comptée fausse : on coche une seule fois, proprement.</div>';
  h+=LEGENDE+'<div class="grid" style="margin-top:18px">';
  ['A','B'].forEach(function(id){var p=parc(id);if(!p)return;var x=parcProgress(p);h+='<a class="card" href="#/p/'+id+'"><h3>'+esc(p.titre)+'</h3><p>'+esc(p.sous)+'</p>'+bar(x)+'<div class="meta">'+p.modules.length+' modules · '+pct(x)+' %</div></a>';});
  h+='<a class="card" href="#/d"><h3>Partie C – Dissertation</h3><p>Méthode en 45 minutes, sujets 2023, 2024, 2025 avec plan détaillé, sujets probables 2026.</p><div class="meta">'+P.sujets.length+' sujets</div></a>';
  h+='<a class="card" href="#/examens"><h3>Examens blancs</h3><p>Conditions réelles, note sur 20 et correction détaillée.</p></a></div>';
  if(P.actu.length){h+='<section style="margin-top:28px"><h2>Actualité à vérifier toi-même avant le 27 décembre</h2><p class="lead">Ces valeurs changent souvent et tombent chaque année. Les chiffres donnés dans les cours sont ceux connus à la mi-2026 : vérifie-les sur les sites officiels.</p><div class="list">'+P.actu.map(function(a){return '<div class="it"><span class="dot"></span><span class="grow">'+a+'</span></div>';}).join('')+'</div></section>';}
  return h;
}
function pageModule(id){
  var m=mod(id);if(!m)return home();var p=m._p,b=S.quiz[m.id];
  var h='<div class="crumb"><a href="#/">Accueil</a> › <a href="#/p/'+p.id+'">'+esc(p.titre)+'</a> › '+esc(m.titre)+'</div>'+(hasAr(m)?langBar():'')+'<h1'+rt(mAr(m))+'>'+esc(mt(m))+'</h1>';
  if(m.reel)h+='<p'+rt(mAr(m)&&mAr(m).reel)+'><span class="tag real">Sujet réel</span> '+esc(mAr(m)&&mAr(m).reel?mAr(m).reel:m.reel)+'</p>';
  if(m.quiz&&m.quiz.length){var oc={R:0,D:0,G:0};m.quiz.forEach(function(q){oc[(q[4]||'G').charAt(0)]++;});h+='<p class="meta">Origine des '+m.quiz.length+' questions : '+(oc.R?'<span class="tag real">'+oc.R+' de concours</span> ':'')+(oc.D?'<span class="tag warn">'+oc.D+' adaptées d\'un concours</span> ':'')+(oc.G?'<span class="tag gen">'+oc.G+' créations</span>':'')+'</p>';}
  if(m.resume)h+='<p class="lead"'+(mAr(m)&&mAr(m).r?' dir="rtl" style="text-align:right"':'')+'>'+esc(mAr(m)&&mAr(m).r?mAr(m).r:m.resume)+'</p>';
  h+='<div class="list">';
  (m.lecons||[]).forEach(function(l,i){var d=S.lecons[m.id+'/'+i];h+='<a href="#/l/'+m.id+'/'+i+'"><span class="dot '+(d?'done':'')+'">'+(d?'✓':'')+'</span><span class="grow">Leçon '+(i+1)+' — '+esc(mAr(m)&&mAr(m).l&&mAr(m).l[i]?mAr(m).l[i].t:l.t)+'</span><span class="meta">Lire</span></a>';});
  if(m.quiz&&m.quiz.length){var ok=b&&b.best>=0.7;h+='<a href="#/q/'+m.id+'"><span class="dot '+(ok?'done':'')+'">'+(ok?'✓':'')+'</span><span class="grow"><b>Quiz — '+m.quiz.length+' questions</b>'+(b?'<br><span class="meta">Dernier : '+pct(b.last)+' % · meilleur : '+pct(b.best)+' % · '+b.n+' tentative(s)</span>':'<br><span class="meta">Validé à partir de 70 %</span>')+'</span><span class="btn small">'+(b?'Refaire':'Commencer')+'</span></a>';}
  h+='</div>';
  return h;
}
function pageLecon(id,i){
  var m=mod(id);i=+i;if(!m||!m.lecons||!m.lecons[i])return home();var l=m.lecons[i],p=m._p,LA=mAr(m)&&mAr(m).l&&mAr(m).l[i];
  var h='<div class="crumb"><a href="#/p/'+p.id+'">'+esc(p.titre)+'</a> › <a href="#/m/'+m.id+'">'+esc(m.titre)+'</a> › Leçon '+(i+1)+'</div>';
  h+=(m._ar&&m._ar.l&&m._ar.l[i]?langBar():'')+'<article class="lesson'+(LA?' rtl" dir="rtl':'')+'"><h1>'+esc(LA?LA.t:l.t)+'</h1>'+(LA?LA.h:l.h)+'</article><div class="row" style="margin-top:18px">';
  var next=i+1<m.lecons.length?'#/l/'+m.id+'/'+(i+1):(m.quiz&&m.quiz.length?'#/q/'+m.id:(m._p&&m._p.id==='C'?'#/d':'#/m/'+m.id));
  h+='<button class="btn" data-done="'+m.id+'/'+i+'" data-next="'+next+'">'+(S.lecons[m.id+'/'+i]?'Suivant':'Terminé, suivant')+' →</button>';
  if(i>0)h+='<a class="btn ghost" href="#/l/'+m.id+'/'+(i-1)+'">← Précédent</a>';
  h+='<a class="btn ghost" href="#/m/'+m.id+'">Sommaire du module</a></div>';
  return h;
}
/* ---------- quiz ---------- */
var Q=null;
function startQuiz(id){if(id==='_err'){var L=errList().map(function(e){return e.q;});if(!L.length){Q=null;return;}Q={m:{id:'_err',titre:'Mes erreurs',_p:{id:'go'}},qs:shuffle(L),i:0,ok:0,ans:null,wrong:[]};return;}var m=mod(id);if(!m||!m.quiz)return;Q={m:m,qs:shuffle(m.quiz).sort(function(a,b){return rgO(a)-rgO(b);}),i:0,ok:0,ans:null,wrong:[]};}
function pageQuiz(id){
  if(!Q||Q.m.id!==id)startQuiz(id);if(!Q)return id==='_err'?pageFaibles():home();var m=Q.m,ER=m.id==='_err';
  var h=ER?'<div class="crumb"><a href="#/faibles">Points faibles</a> › Refaire mes erreurs</div>':'<div class="crumb"><a href="#/m/'+m.id+'">'+esc(m.titre)+'</a> › Quiz</div>';
  if(Q.i>=Q.qs.length){
    var sc=Q.ok/Q.qs.length,b=S.quiz[m.id]||{best:0,n:0};
    if(ER&&!Q.saved){save();Q.saved=true;}
    if(!Q.saved){S.quiz[m.id]={best:Math.max(b.best,sc),last:sc,n:b.n+1,date:new Date().toISOString().slice(0,10)};save();Q.saved=true;}
    h+='<div class="qcard"><div class="score">'+Q.ok+' / '+Q.qs.length+'</div><p>'+(ER?(Q.ok+' erreur(s) corrigée(s) et retirée(s) de la liste. '+(Q.wrong.length?'Les autres y restent.':'Bravo, la liste est vide.')):(sc>=0.7?'Module validé. ':'Il faut 70 % pour valider : relis les leçons puis recommence. '))+'</p>';
    if(Q.wrong.length){h+='<h3>À revoir</h3>';Q.wrong.forEach(function(q){var V=qv(q);h+='<div class="exp">'+tagO(q)+'<div'+rt(V.ar)+'><b>'+esc(V.q)+'</b><br><b class="k">'+(V.ar?'الجواب: ':'Réponse : ')+esc(V.c[q[2]])+'</b><br>'+esc(V.e)+'</div></div>';});}
    if(ER)h+='<div class="row" style="margin-top:16px">'+(Q.wrong.length?'<button class="btn" data-requiz="_err">Refaire celles qui restent</button>':'')+'<a class="btn ghost" href="#/faibles">Retour aux points faibles</a></div></div>';
    else h+='<div class="row" style="margin-top:16px"><button class="btn" data-requiz="'+m.id+'">Recommencer</button><a class="btn ghost" href="#/m/'+m.id+'">Retour au module</a><a class="btn ghost" href="#/faibles">Voir mes points faibles</a></div></div>';
    return h;
  }
  var q=Q.qs[Q.i],V=qv(q);
  if(q[5])h+=langBar();
  h+='<div class="qcard"><div class="meta sp row"><span>Question '+(Q.i+1)+' / '+Q.qs.length+'</span><span>'+Q.ok+' bonne(s) réponse(s)</span></div>'+bar(Q.i/Q.qs.length)+'<p style="margin:12px 0 0">'+tagO(q)+'</p><h2 style="margin-top:6px"'+(V.ar?' dir="rtl" class="rtl"':'')+'>'+esc(V.q)+'</h2>';
  V.c.forEach(function(c,k){var cl='opt'+(V.ar?' rtl':'');if(Q.ans!==null){if(k===q[2])cl+=' good';else if(k===Q.ans)cl+=' bad';}
    h+='<button class="'+cl+'" data-ans="'+k+'" '+(Q.ans!==null?'disabled':'')+(V.ar?' dir="rtl"':'')+'>'+esc(c)+'</button>';});
  if(Q.ans!==null){h+='<div class="exp">'+(Q.ans===q[2]?'<b class="k">Correct.</b> ':'<b class="ko">Incorrect.</b> ')+'<span'+(V.ar?' dir="rtl" class="rtl" style="display:block"':'')+'>'+esc(V.e)+'</span>'+(Q.ans!==q[2]?(function(){var c=aReviser(q);return c?'<br><b>À réviser :</b> <a href="#/l/'+c.m.id+'/'+c.i+'">'+esc(c.m.titre)+' › '+esc(c.l.t)+'</a>':'';})():'')+'</div><div class="row" style="margin-top:14px"><button class="btn" data-qnext="1">'+(Q.i+1<Q.qs.length?'Question suivante':'Voir mon score')+' →</button></div>';}
  h+='</div>';return h;
}
/* ---------- points faibles ---------- */
var LIDX=null;
function mots(t){return String(t).toLowerCase().replace(/<[^>]+>/g,' ').replace(/[^a-zà-ÿœ0-9]+/g,' ').split(' ').filter(function(w){return w.length>=5;});}
function lecIndex(){if(LIDX)return LIDX;LIDX=[];allModules().forEach(function(m){if(m._p.groupe==='methode')return;(m.lecons||[]).forEach(function(l,i){LIDX.push({m:m,i:i,l:l,txt:' '+mots(l.t+' '+l.h).join(' ')+' '});});});return LIDX;}
function homeOf(txt){var r=[];allModules().forEach(function(m){(m.quiz||[]).forEach(function(q){if(q[0]===txt)r.push(m);});});return r;}
function aReviser(q){
  var hs=homeOf(q[0]),tagA=hs.length&&hs[0].tag==='A',w=mots(q[0]+' '+q[1][q[2]]+' '+(q[3]||'')),best=null,bs=0;
  lecIndex().forEach(function(c){var inHome=hs.indexOf(c.m)>=0;
    if(!inHome&&((tagA&&c.m._p.id!=='A')||(!tagA&&hs.length&&c.m._p.id==='A')))return;
    var sc=inHome?4:0;w.forEach(function(x){if(c.txt.indexOf(' '+x)>=0)sc++;});
    if(sc>bs){bs=sc;best=c;}});
  return bs>=2?best:null;
}
function noteErr(q,rep){var E=S.err||(S.err={}),e=E[q[0]]||{n:0};e.n++;e.d=new Date().toISOString().slice(0,10);e.rep=(rep===undefined||rep===null)?null:q[1][rep];e.q=[q[0],q[1],q[2],q[3]||'',q[4]||''];if(q[5])e.q[5]=q[5];E[q[0]]=e;}
function noteOk(q){if(S.err&&S.err[q[0]])delete S.err[q[0]];}
function errList(){var E=S.err||{};return Object.keys(E).map(function(k){return E[k];}).sort(function(a,b){return (b.n-a.n)||(a.d<b.d?1:-1);});}
function pageFaibles(){
  var L=errList(),h='<div class="crumb"><a href="#/">Accueil</a> › Points faibles</div><h1>Mes points faibles</h1>'+(errList().some(function(e){return e.q[5];})?langBar():'');
  h+='<p class="lead">Chaque question à laquelle tu réponds faux, dans un quiz ou un examen blanc, est gardée ici avec la bonne réponse et la leçon à relire. Elle disparaît de la liste dès que tu y réponds juste.</p>';
  if(!L.length){h+='<div class="box">Aucune erreur enregistrée pour le moment. Fais un quiz ou un examen blanc : tes erreurs viendront se ranger ici.</div>';}
  else{
    var G={},CM={},ordre=[];L.forEach(function(e){var c=aReviser(e.q),k=c?c.m.id:'_',t=c?c.m.titre:'Sans leçon correspondante';CM[e.q[0]]=c;if(!G[k]){G[k]={t:t,m:c?c.m:null,l:[]};ordre.push(k);}G[k].l.push(e);});
    ordre.sort(function(a,b){return G[b].l.length-G[a].l.length;});
    h+='<div class="grid" style="margin-bottom:18px"><div class="card"><span class="meta">Questions à revoir</span><span class="kpi">'+L.length+'</span></div><div class="card"><span class="meta">Ratées plusieurs fois</span><span class="kpi">'+L.filter(function(e){return e.n>1;}).length+'</span></div><div class="card"><span class="meta">Parties du cours à réviser</span><span class="kpi">'+ordre.filter(function(k){return k!=='_';}).length+'</span></div></div>';
    h+='<div class="row" style="margin-bottom:8px"><a class="btn" href="#/q/_err">Refaire mes erreurs ('+L.length+')</a></div>';
    h+='<h2 style="margin-top:22px">Les parties à réviser en priorité</h2><table class="t"><tr><th>Partie du cours</th><th>Erreurs</th><th></th></tr>';
    ordre.forEach(function(k){var g=G[k];h+='<tr><td>'+esc(g.t)+(g.m?'<br><span class="meta">'+esc(g.m._p.titre)+'</span>':'')+'</td><td><b>'+g.l.length+'</b></td><td>'+(g.m?'<a class="btn small ghost" href="#/m/'+g.m.id+'">Ouvrir le module</a>':'')+'</td></tr>';});
    h+='</table>';
    ordre.forEach(function(k){var g=G[k];h+='<h2 style="margin-top:26px">'+esc(g.t)+' <span class="meta">· '+g.l.length+' erreur(s)</span></h2>';
      g.l.forEach(function(e){var q=e.q,c=CM[q[0]],V=qv(q),ix=q[1].indexOf(e.rep);
        h+='<div class="exq"><div>'+tagO(q)+(e.n>1?' <span class="tag warn">ratée '+e.n+' fois</span>':'')+' <span class="meta">'+e.d+'</span></div><p'+rt(V.ar)+'><b>'+esc(V.q)+'</b></p>';
        h+='<p style="margin:4px 0"><b class="ko">Ta réponse :</b> '+(e.rep?'<span'+(V.ar&&ix>=0?' dir="rtl"':'')+'>'+esc(V.ar&&ix>=0?V.c[ix]:e.rep)+'</span>':'pas de réponse')+'</p>';
        h+='<p style="margin:4px 0"><b class="k">Bonne réponse :</b> <span'+(V.ar?' dir="rtl"':'')+'>'+esc(V.c[q[2]])+'</span></p>';
        if(V.e)h+='<div class="exp"'+(V.ar?' dir="rtl" style="text-align:right"':'')+'>'+esc(V.e)+'</div>';
        h+='<p style="margin:8px 0 0">'+(c?'<b>À réviser :</b> <a href="#/l/'+c.m.id+'/'+c.i+'">'+esc(c.m.titre)+' › '+esc(c.l.t)+'</a>':'<span class="meta">Pas de leçon précise pour cette question : retiens l\'explication ci-dessus.</span>')+'</p></div>';});});
  }
  var ms=allModules().filter(function(m){return m.quiz&&m.quiz.length&&S.quiz[m.id]&&S.quiz[m.id].best<0.7;});
  if(ms.length){h+='<h2 style="margin-top:28px">Quiz restés sous 70 %</h2><div class="list">';ms.forEach(function(m){h+='<a href="#/m/'+m.id+'"><span class="dot"></span><span class="grow">'+esc(m.titre)+'<br><span class="meta">'+esc(m._p.titre)+'</span></span><b>'+pct(S.quiz[m.id].best)+' %</b></a>';});h+='</div>';}
  return h;
}
/* ---------- examens ---------- */
var tick=null;
function tirage(tag,n){
  var used=S.used||(S.used={}),vu={},pool=shuffle(bank(tag)).map(function(x){return x.q;}).filter(function(q){if(vu[q[0]])return false;vu[q[0]]=1;return true;});
  pool.sort(function(a,b){return ((used[a[0]]?1:0)-(used[b[0]]?1:0))||(rgO(a)-rgO(b));});
  var out=pool.slice(0,n);out.forEach(function(q){used[q[0]]=1;});
  if(!pool.some(function(q){return !used[q[0]];}))pool.forEach(function(q){delete used[q[0]];});
  return out;
}
function newExam(){
  var a=tirage('A',20),b=tirage('B',40),us=S.usedS||(S.usedS=[]);
  var sj=shuffle(P.sujets).sort(function(x,y){return ((us.indexOf(x.id)>=0?1:0)-(us.indexOf(y.id)>=0?1:0))||((x.reel?0:1)-(y.reel?0:1));}),s=sj.length?sj[0]:null;
  if(s){us.push(s.id);if(us.length>=P.sujets.length)S.usedS=[];}
  S.exam={t0:Date.now(),dur:120*60,a:a,b:b,sid:s?s.id:null,rep:{},txt:'',done:false,grid:[0,0,0,0,0]};save();
}
function compo(qs){var c=[0,0,0];qs.forEach(function(q){c[rgO(q)]++;});return '<p class="meta" style="margin-top:-6px">'+(c[0]?'<span class="tag real">'+c[0]+' de concours</span> ':'')+(c[1]?'<span class="tag warn">'+c[1]+' adaptées d\'un concours</span> ':'')+(c[2]?'<span class="tag gen">'+c[2]+' créations</span>':'')+'</p>';}
function fmt(s){s=Math.max(0,Math.floor(s));var m=Math.floor(s/60),x=s%60;return (m<10?'0':'')+m+':'+(x<10?'0':'')+x;}
function sujet(id){return P.sujets.filter(function(s){return s.id===id;})[0];}
function pageExamens(){
  var h='<div class="crumb"><a href="#/">Accueil</a> › Examens blancs</div><h1>Examens blancs</h1><p class="lead">Conditions du concours : 2 heures, pas de calculatrice, pas de téléphone. 20 QCM communs (0,25 pt), 40 QCM génie civil (0,25 pt), une dissertation (5 pts). Le tirage donne la priorité aux questions des concours passés : d\'abord les questions réelles, puis celles adaptées d\'un concours, enfin les créations. Une question déjà tombée dans un examen blanc ne revient pas tant que les autres n\'ont pas été posées ; il en va de même pour le sujet de dissertation, où les sujets réels passent en premier.</p>';
  h+='<div class="box">Conseil de gestion du temps : 20 minutes pour la partie A, 45 minutes pour la partie B, 50 minutes pour la dissertation, 5 minutes de relecture.</div>';
  h+='<div class="row" style="margin:18px 0">'+(S.exam&&!S.exam.done?'<a class="btn" href="#/examen">Reprendre l\'examen en cours</a><button class="btn ghost" data-newexam="1">Abandonner et recommencer</button>':'<button class="btn" data-newexam="1">Démarrer un examen blanc</button>')+(S.exam&&S.exam.done?'<a class="btn ghost" href="#/examen">Revoir la dernière correction</a>':'')+'</div>';
  if(S.exams.length){h+='<h2>Historique</h2><table class="t"><tr><th>Date</th><th>A /5</th><th>B /10</th><th>C /5</th><th>Total /20</th></tr>';
    S.exams.slice().reverse().forEach(function(e){h+='<tr><td>'+e.date+'</td><td>'+e.a.toFixed(2)+'</td><td>'+e.b.toFixed(2)+'</td><td>'+e.c+'</td><td><b>'+e.total.toFixed(2)+'</b>'+(e.total>=12?' <span class="tag">≥ 12</span>':' <span class="tag warn">&lt; 12</span>')+'</td></tr>';});h+='</table>';}
  return h;
}
function exq(q,key,E){
  var V=qv(q),h='<div class="exq"><div>'+tagO(q)+'</div><div'+rt(V.ar)+'><p>'+esc(V.q)+'</p>';
  V.c.forEach(function(c,k){var cl='';if(E.done){if(k===q[2])cl='good';else if(E.rep[key]===k)cl='bad';}
    h+='<label class="'+cl+'"><input type="radio" name="'+key+'" value="'+k+'" '+(E.rep[key]===k?'checked':'')+' '+(E.done?'disabled':'')+'> '+esc(c)+'</label>';});
  h+='</div>';
  if(E.done){var cR=E.rep[key]!==q[2]?aReviser(q):null;h+='<div class="exp">'+(E.rep[key]===undefined?'<b class="ko">Sans réponse.</b> ':'')+'<span'+(V.ar?' dir="rtl" class="rtl" style="display:block"':'')+'>'+esc(V.e)+'</span>'+(cR?'<br><b>À réviser :</b> <a href="#/l/'+cR.m.id+'/'+cR.i+'">'+esc(cR.m.titre)+' › '+esc(cR.l.t)+'</a>':'')+'</div>';}
  return h+'</div>';
}
var GRID=['Introduction avec accroche, problématique et annonce du plan','Deux ou trois parties équilibrées avec transitions','Au moins trois exemples marocains précis (programme, loi, chiffre sûr)','Conclusion qui répond à la question et ouvre','Langue correcte, copie propre, longueur tenue dans le temps'];
function pageExamen(){
  var E=S.exam;if(!E)return pageExamens();var s=sujet(E.sid),h='';
  if(!E.done){var left=E.dur-(Date.now()-E.t0)/1000;
    h+='<div class="timer"><span>Examen blanc en cours</span><b id="clock">'+fmt(left)+'</b></div>';}
  else{var r=E.res;h+='<div class="qcard" style="max-width:none;margin-bottom:18px"><div class="score">'+r.total.toFixed(2)+' / 20</div><p>Partie A : '+r.a.toFixed(2)+' / 5 ('+r.na+' sur 20) · Partie B : '+r.b.toFixed(2)+' / 10 ('+r.nb+' sur 40) · Partie C : '+r.c+' / 5 (auto-évaluation)</p><p class="meta">'+(r.total>=12?'Au-dessus du seuil de 12/20.':'En dessous du seuil de 12/20 : tes erreurs sont rangées dans la page Points faibles, avec la leçon à relire.')+' La note de dissertation est indicative ; pour une vraie correction, colle ton texte dans une conversation avec Claude.</p><div class="row"><a class="btn" href="#/faibles">Voir mes points faibles</a><a class="btn ghost" href="#/examens">Retour aux examens</a></div></div>';}
  h+=langBar()+'<p class="meta">Le choix de langue s\'applique à la partie A et au sujet de dissertation ; la partie B reste en français.</p><h2>Partie A – Questions communes (20 × 0,25 pt)</h2>'+compo(E.a);E.a.forEach(function(q,i){h+=exq(q,'a'+i,E);});
  h+='<h2 style="margin-top:26px">Partie B – Génie civil (40 × 0,25 pt)</h2>'+compo(E.b);E.b.forEach(function(q,i){h+=exq(q,'b'+i,E);});
  h+='<h2 style="margin-top:26px">Partie C – Dissertation (5 pts)</h2>';
  if(s)h+='<div class="box">'+(s.reel?'<span class="tag real">Sujet réel</span>':'<span class="tag gen">Sujet probable (généré)</span>')+' <span class="meta">'+esc(s.source)+'</span><br><b>Sujet :</b> '+esc(s.titre)+(s.ar?'<div class="ar">'+esc(s.ar)+'</div>':'')+'</div>';
  h+='<textarea id="extxt" dir="auto" '+(E.done?'readonly':'')+' placeholder="Rédige ici (ou sur papier, comme le jour du concours).">'+esc(E.txt||'')+'</textarea>';
  if(!E.done){h+='<h3 style="margin-top:16px">Auto-évaluation de la dissertation (1 point par critère tenu)</h3>';GRID.forEach(function(g,i){h+='<label style="display:block"><input type="checkbox" data-grid="'+i+'" '+(E.grid[i]?'checked':'')+'> '+g+'</label>';});
    h+='<div class="row" style="margin-top:20px"><button class="btn" data-submit="1">Rendre la copie et voir la correction</button></div>';}
  else if(s){h+='<h3 style="margin-top:16px">Plan proposé</h3><div class="lesson'+(isAr()&&s._p?' rtl" dir="rtl':'')+'">'+(isAr()&&s._p?s._p:s.plan)+'</div>';}
  return h;
}
function submitExam(){
  var E=S.exam,na=0,nb=0;E.a.forEach(function(q,i){if(E.rep['a'+i]===q[2]){na++;noteOk(q);}else noteErr(q,E.rep['a'+i]);});E.b.forEach(function(q,i){if(E.rep['b'+i]===q[2]){nb++;noteOk(q);}else noteErr(q,E.rep['b'+i]);});
  var c=E.grid.reduce(function(x,y){return x+y;},0),a=na*0.25,b=nb*0.25;
  E.res={na:na,nb:nb,a:a,b:b,c:c,total:a+b+c};E.done=true;
  S.exams.push({date:new Date().toISOString().slice(0,10),a:a,b:b,c:c,total:a+b+c});save();
}
/* ---------- dissertation ---------- */
function pageDissList(){
  var p=parc('C'),h='<div class="crumb"><a href="#/">Accueil</a> › <a href="#/concours">Préparation concours</a> › Dissertation</div>'+langBar()+'<h1>Partie C – Dissertation</h1><p class="lead">5 points en 2024 et 2025, 7 points en 2023. Le sujet est posé en arabe et en français ; on répond dans la langue de son choix, sur une vingtaine de lignes à une page et demie.</p>';
  if(p){h+='<h2>Méthode</h2><div class="list">';p.modules.forEach(function(m){(m.lecons||[]).forEach(function(l,i){var d=S.lecons[m.id+'/'+i];h+='<a href="#/l/'+m.id+'/'+i+'"><span class="dot '+(d?'done':'')+'">'+(d?'✓':'')+'</span><span class="grow"'+(mAr(m)?' dir="rtl" style="text-align:right"':'')+'>'+esc(mAr(m)&&mAr(m).l[i]?mAr(m).l[i].t:l.t)+'</span></a>';});});h+='</div>';}
  h+='<h2 style="margin-top:26px">Sujets</h2><div class="list">';
  P.sujets.forEach(function(s){var d=S.disserts[s.id];h+='<a href="#/d/'+s.id+'"><span class="dot '+(d&&d.length>400?'done':'')+'">'+(d&&d.length>400?'✓':'')+'</span><span class="grow">'+(isAr()&&s.ar?'<span dir="rtl" class="rtl" style="display:block">'+esc(s.ar)+'</span>':esc(s.titre))+'<br><span class="meta">'+esc(s.source)+'</span></span>'+(s.reel?'<span class="tag real">Sujet réel</span>':'<span class="tag gen">Sujet probable</span>')+'</a>';});
  return h+'</div>';
}
function pageDiss(id){
  var s=sujet(id);if(!s)return pageDissList();
  var h='<div class="crumb"><a href="#/d">Dissertation</a> › Sujet</div><p>'+(s.reel?'<span class="tag real">Sujet réel</span>':'<span class="tag gen">Sujet probable (généré)</span>')+' <span class="meta">'+esc(s.source)+'</span></p>'+langBar();
  if(isAr()&&s.ar)h+='<h1 dir="rtl" class="rtl">'+esc(s.ar)+'</h1><p class="meta">'+esc(s.titre)+'</p>';
  else h+='<h1>'+esc(s.titre)+'</h1>'+(s.ar?'<p class="ar">'+esc(s.ar)+'</p>':'');
  h+='<div class="row" style="margin:10px 0"><button class="btn small" data-chrono="45">Lancer 45 minutes</button><b id="dclock" class="kpi"></b></div>';
  h+='<textarea id="dtxt" dir="auto" placeholder="Écris ta dissertation ici. Elle est enregistrée automatiquement sur cet ordinateur.">'+esc(S.disserts[id]||'')+'</textarea><div class="meta" id="dcount"></div>';
  h+='<details style="margin-top:18px"><summary class="btn ghost">Afficher le plan proposé (après avoir écrit)</summary><div class="lesson'+(isAr()&&s._p?' rtl" dir="rtl':'')+'" style="margin-top:12px">'+(isAr()&&s._p?s._p:s.plan)+'</div></details>';
  h+='<div class="box" style="margin-top:18px">Pour une correction notée sur 5 ou sur 7 : copie ton texte et colle-le dans une conversation avec Claude dans ce projet.</div>';
  return h;
}
/* ---------- progression ---------- */
function pageProg(){
  var h='<div class="crumb"><a href="#/">Accueil</a> › Progression</div><h1>Ma progression</h1>';
  var ms=allModules().filter(function(m){return m.quiz&&m.quiz.length;}),done=ms.filter(function(m){return S.quiz[m.id];});
  var last=S.exams[S.exams.length-1];
  h+='<div class="grid" style="margin-bottom:22px"><div class="card"><span class="meta">Quiz tentés</span><span class="kpi">'+done.length+' / '+ms.length+'</span></div><div class="card"><span class="meta">Leçons lues</span><span class="kpi">'+Object.keys(S.lecons).length+'</span></div><div class="card"><span class="meta">Dernier examen blanc</span><span class="kpi">'+(last?last.total.toFixed(2)+' / 20':'—')+'</span></div><div class="card"><span class="meta">Jours restants</span><span class="kpi">'+daysLeft()+'</span></div></div>';
  var weak=done.filter(function(m){return S.quiz[m.id].best<0.7;});
  h+='<h2>Points faibles (meilleur score sous 70 %)</h2>';
  h+=weak.length?'<div class="list">'+weak.map(function(m){return '<a href="#/m/'+m.id+'"><span class="grow">'+esc(m.titre)+'</span><span class="tag warn">'+pct(S.quiz[m.id].best)+' %</span></a>';}).join('')+'</div>':'<p class="lead">Aucun pour l\'instant'+(done.length?'.':' : commence par un quiz.')+'</p>';
  h+='<h2 style="margin-top:26px">Tous les quiz</h2><table class="t"><tr><th>Module</th><th>Parcours</th><th>Dernier</th><th>Meilleur</th><th>Tentatives</th></tr>';
  ms.forEach(function(m){var b=S.quiz[m.id];h+='<tr><td><a href="#/m/'+m.id+'">'+esc(m.titre)+'</a></td><td>'+esc(m._p.titre)+'</td><td>'+(b?pct(b.last)+' %':'—')+'</td><td>'+(b?pct(b.best)+' %':'—')+'</td><td>'+(b?b.n:0)+'</td></tr>';});
  h+='</table><div class="row" style="margin-top:20px"><button class="btn" data-export="1">Copier le résumé pour suivi/progression.md</button><button class="btn ghost" data-reset="1">Tout remettre à zéro</button></div><pre id="exp" class="exp" style="display:none;white-space:pre-wrap"></pre>';
  return h;
}
function exportTxt(){
  var L=['## Export plateforme – '+new Date().toISOString().slice(0,10),'','| Module | Meilleur score | Tentatives |','|---|---|---|'];
  allModules().forEach(function(m){var b=S.quiz[m.id];if(b)L.push('| '+m.titre+' | '+pct(b.best)+' % | '+b.n+' |');});
  if(S.exams.length){L.push('','| Examen blanc | A /5 | B /10 | C /5 | Total /20 |','|---|---|---|---|---|');S.exams.forEach(function(e){L.push('| '+e.date+' | '+e.a.toFixed(2)+' | '+e.b.toFixed(2)+' | '+e.c+' | '+e.total.toFixed(2)+' |');});}
  return L.join('\n');
}
/* ---------- routeur ---------- */
function render(){
  document.body.className=(AUTH?'':'noauth')+(AUTH&&!SES?' anon':'');
  if(AUTH&&!SES){app.innerHTML=pageLogin();return;}
  if(tick){clearInterval(tick);tick=null;}
  var r=location.hash.replace(/^#\/?/,'').split('/'),h,nav='home';
  switch(r[0]){
    case 'p':h=pageParcours(r[1]);nav=(r[1]==='go')?'go':'concours';break;
    case 'concours':h=pageConcours();nav='concours';break;
    case 'm':h=pageModule(r[1]);var mm=mod(r[1]);nav=mm&&mm._p.groupe==='cours'?'go':'concours';break;
    case 'l':h=pageLecon(r[1],r[2]);var ml=mod(r[1]);nav=ml&&ml._p.groupe==='cours'?'go':'concours';break;
    case 'q':h=pageQuiz(r[1]);nav='';break;
    case 'examens':h=pageExamens();nav='examens';break;
    case 'examen':h=pageExamen();nav='examens';break;
    case 'd':h=r[1]?pageDiss(r[1]):pageDissList();nav='concours';break;
    case 'progression':h=pageProg();nav='progression';break;
    case 'faibles':h=pageFaibles();nav='faibles';break;
    default:h=home();
  }
  app.innerHTML=h;
  [].forEach.call(document.querySelectorAll('nav a'),function(a){a.className=a.getAttribute('data-nav')===nav?'on':'';});
  document.getElementById('nav').classList.remove('open');
  if(r[0]==='examen'&&S.exam&&!S.exam.done){tick=setInterval(function(){var c=document.getElementById('clock');if(!c)return;var left=S.exam.dur-(Date.now()-S.exam.t0)/1000;c.textContent=fmt(left);if(left<=0){clearInterval(tick);grab();submitExam();render();window.scrollTo(0,0);}},1000);}
  if(r[0]==='d'&&r[1])count();
}
function grab(){var t=document.getElementById('extxt');if(t&&S.exam)S.exam.txt=t.value;}
function count(){var t=document.getElementById('dtxt'),c=document.getElementById('dcount');if(t&&c){var w=t.value.trim()?t.value.trim().split(/\s+/).length:0;c.textContent=w+' mots (vise 250 à 400 mots)';}}
var prev='';
window.addEventListener('hashchange',function(){var k=location.hash.split('/').slice(0,3).join('/');render();if(k!==prev)window.scrollTo(0,0);prev=k;});
document.getElementById('burger').addEventListener('click',function(){document.getElementById('nav').classList.toggle('open');});
app.addEventListener('click',function(e){
  var t=e.target.closest('[data-done],[data-ans],[data-qnext],[data-requiz],[data-newexam],[data-submit],[data-export],[data-reset],[data-chrono],[data-lang]');if(!t)return;var d=t.dataset;
  if(d.done){S.lecons[d.done]=1;save();location.hash=d.next;}
  else if(d.ans!==undefined&&Q&&Q.ans===null){Q.ans=+d.ans;var q=Q.qs[Q.i];if(Q.ans===q[2]){Q.ok++;noteOk(q);}else{Q.wrong.push(q);noteErr(q,Q.ans);}save();render();}
  else if(d.lang){S.lang=d.lang==='ar'?'ar':'fr';save();render();}
  else if(d.qnext){Q.i++;Q.ans=null;render();window.scrollTo(0,0);}
  else if(d.requiz){startQuiz(d.requiz);render();}
  else if(d.newexam){if(S.exam&&!S.exam.done&&!confirm('Abandonner l\'examen en cours ?'))return;newExam();location.hash='#/examen';render();window.scrollTo(0,0);}
  else if(d.submit){if(!confirm('Rendre la copie maintenant ?'))return;grab();submitExam();render();window.scrollTo(0,0);}
  else if(d.export){var x=document.getElementById('exp');x.style.display='block';x.textContent=exportTxt();if(navigator.clipboard)navigator.clipboard.writeText(x.textContent).catch(function(){});t.textContent='Résumé copié (et affiché ci-dessous)';}
  else if(d.reset){if(confirm('Effacer toute la progression enregistrée ?')){localStorage.removeItem(KEY);S=load();save();render();}}
  else if(d.chrono){var end=Date.now()+(+d.chrono)*60000;if(tick)clearInterval(tick);tick=setInterval(function(){var c=document.getElementById('dclock');if(!c){clearInterval(tick);return;}var l=(end-Date.now())/1000;c.textContent=l>0?fmt(l):'Temps écoulé';},1000);}
});
app.addEventListener('change',function(e){var t=e.target;
  if(t.type==='radio'&&S.exam&&!S.exam.done){S.exam.rep[t.name]=+t.value;save();}
  if(t.dataset&&t.dataset.grid!==undefined&&S.exam){S.exam.grid[+t.dataset.grid]=t.checked?1:0;save();}
});
app.addEventListener('input',function(e){var t=e.target;
  if(t.id==='extxt'&&S.exam){S.exam.txt=t.value;save();}
  if(t.id==='dtxt'){var id=location.hash.split('/')[2];S.disserts[id]=t.value;save();count();}
});
(function(){var T={};
  allModules().forEach(function(m){var a=AR[m.id];if(!a)return;m._ar={t:a.t,r:a.r,reel:a.reel,l:a.l||[]};
    (m.quiz||[]).forEach(function(q,i){var x=a.q&&a.q[i];if(!x)return;var o=q.o||q[1];
      q[5]={q:x[0],c:q[1].map(function(fr){var k=o.indexOf(fr),v=x[1][k];return v?v:fr;}),e:x[2]||''};T[q[0]]=q;});});
  function relink(q){if(!q||q[5])return;var t=T[q[0]];if(!t)return;if(q[1].join('|')===t[1].join('|'))q[5]=t[5];else q[5]={q:t[5].q,c:q[1].map(function(fr){var k=t[1].indexOf(fr);return k>=0?t[5].c[k]:fr;}),e:t[5].e};}
  window.__relink=function(){Object.keys(S.err||{}).forEach(function(k){relink(S.err[k].q);});if(S.exam){(S.exam.a||[]).forEach(relink);}};
  var SA=AR.S||{};P.sujets.forEach(function(s){var a=SA[s.id];if(!a)return;if(a.t&&!s.ar)s.ar=a.t;s._p=a.p;});
  var pa=parc('A');if(pa&&AR._A)pa._ar=AR._A;
})();
allModules().forEach(function(m){(m.quiz||[]).forEach(function(q,i){if(!q[4])q[4]=origine(m,i,q);});});
window.__relink();
render();if(AUTH&&SES)pull();
})();
