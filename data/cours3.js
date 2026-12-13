/* Complément des quiz du cours :
   1) retire les questions du cours qui doublonnaient une question de concours ;
   2) rattache à chaque module les questions de concours de son thème (copies étiquetées) ;
   3) ajoute de nouvelles questions de cours (créations). */
(function(){
function M(id){var r=null;P.parcours.forEach(function(p){p.modules.forEach(function(m){if(m.id===id)r=m;});});return r;}
var LAB={a8:"R|MEF, 18 juin 2023",b1:"R|Ministère de l'Intérieur, 19 mars 2023",b2:"D|Ministère de l'Intérieur, 29 décembre 2013",b3:"R|ANEP, 19 décembre 2021",b4:"D|notions de l'examen MEF Bâtiment, 3 novembre 2019"};
/* 1 — doublons à retirer (début de l'énoncé) */
var DROP={
go1:["Quel essai caractérise la propreté","L'essai Los Angeles mesure","L'essai Micro-Deval mesure","Quel essai révèle la présence de fines","Le début de prise d'un ciment se mesure","Le foisonnement du sable est dû","Dans une analyse granulométrique, le tamisat"],
go2:["Le cône d'Abrams permet","Un rapport E/C de 0,3","Que signifie BFUP"],
go3:["Un chapeau est une armature","Dans un balcon en console","Dans une poutre en béton armé, le rôle principal","Une charge de 10 t arrive","Le rôle d'un coefficient de sécurité","Un mur de refend est","Une longrine sert","Un poteau en béton armé porte"],
go4:["La contrainte est","Le module d'élasticité est","L'unité de mesure de la contrainte","Dans une section en T","La portée d'une poutre est","Quand la température augmente"],
go5:["L'essai Proctor détermine","Les limites d'Atterberg caractérisent","L'œdomètre sert","Un dallage est une dalle","Le principal critère de conception"],
go6:["La pente d'une forme de pente","La hauteur courante d'une marche","L'allège est","Le décapage de la terre végétale","Pour un isolant thermique","L'unité de mesure du niveau sonore"],
go7:["1 hectare vaut"],
go8:["Le plan qui situe la construction","Un profil en long correspond","Sur un plan au 1/5 000"],
go9:["Un niveau de chantier permet"],
go10:["En planification, une tâche critique","MS Project est","Dans un plan d'assurance qualité","Un acompte est"],
go11:["Le décret n° 2-22-431 relatif aux marchés publics est entré","Le cautionnement définitif est fixé","Le CCAG-EMO s'applique","Selon le CCAG-Travaux de 2016"],
go12:["Une grave non traitée de type GNF","Dans un réseau séparatif","L'orniérage est","Si la section d'une conduite diminue","Le grillage avertisseur bleu","L'autorisation de construire est délivrée"]
};
Object.keys(DROP).forEach(function(id){var m=M(id);if(!m)return;m.quiz=m.quiz.filter(function(q){return !DROP[id].some(function(s){return q[0].indexOf(s)===0;});});});
/* 2 — questions de concours rattachées : module du cours -> [module source, numéros] */
var MAP={
go1:[["b1",[1,2,9,19,41,43,44,45]],["b2",[6,7,12,18,28]]],
go2:[["b1",[0,8,22,35,38,42]],["b2",[10,29,31]],["b4",[4,5,6]]],
go3:[["b1",[17,24,31,34]],["b2",[8,24,32,34]],["b3",[4]],["b4",[8,11]]],
go4:[["b1",[4,5,6,27,28,29,32,33,36,37,39]],["b3",[0,1,2,3]]],
go5:[["b1",[30,40]],["b2",[11,22,26,27,35]],["b4",[1,3]]],
go6:[["b1",[3,18,25]],["b2",[9,13,14,16,19,20,23,25]],["b4",[0,2,7,9]]],
go7:[["b2",[2]]],
go8:[["b1",[14,15]],["b2",[3]]],
go9:[["b2",[4]]],
go10:[["b1",[11,12,23]],["b2",[17]]],
go11:[["a8",[0]],["b1",[13,16,21,26]]],
go12:[["b1",[7,20]],["b2",[0,1,5,21,33]],["b4",[10]]]
};
Object.keys(MAP).forEach(function(id){var m=M(id);if(!m)return;var add=[];
  MAP[id].forEach(function(e){var src=M(e[0]);if(!src)return;e[1].forEach(function(i){var q=src.quiz[i];if(!q)return;
    if(m.quiz.some(function(x){return x[0]===q[0];}))return;
    var lab=LAB[e[0]];if(e[0]==="b3"&&i>3)lab="D|ANEP 2021";
    add.push([q[0],q[1].slice(),q[2],q[3],lab]);});});
  m.quiz=add.concat(m.quiz);});
/* 3 — nouvelles questions de cours */
var NEW={
go1:[
["Le plâtre est obtenu par cuisson :",["Du gypse","Du calcaire","De l'argile","Du sable"],0,"Vers 150 °C."],
["La chaux est obtenue par cuisson :",["Du calcaire","Du gypse","Du basalte","Du bitume"],0,"Vers 900 °C."],
["Un liant hydraulique est un liant qui :",["Durcit au contact de l'eau, même sous l'eau","Ne durcit qu'à l'air sec","Fond à la chaleur","Ne contient pas de ciment"],0,"Ciment et chaux hydraulique."],
["Le bitume est un liant :",["Hydrocarboné","Hydraulique","Aérien","Métallique"],0,"Il sert aux enrobés et à l'étanchéité."],
["La masse volumique de l'acier est d'environ :",["2 500 kg/m³","5 000 kg/m³","7 850 kg/m³","10 000 kg/m³"],2,"D'où la formule de la masse au mètre des barres."],
["Les granulats concassés proviennent :",["Du concassage de roches massives","Du lit des rivières","Des dunes","Du recyclage du verre"],0,"Leurs grains sont anguleux."],
["Un sable de mer doit avant emploi être :",["Lavé pour éliminer les sels","Chauffé","Peint","Broyé"],0,"Les chlorures favorisent la corrosion des armatures."],
["La brique creuse est fabriquée en :",["Terre cuite","Béton","Plâtre","Bois"],0,"L'agglo (parpaing) est en béton de granulats."],
["Pour un ouvrage en contact avec l'eau de mer, on choisit un ciment :",["Résistant aux sulfates (prise mer)","À prise rapide uniquement","Blanc","Sans clinker"],0,"Le milieu marin est chimiquement agressif."]
],
go2:[
["Un béton autoplaçant se met en place :",["Sans vibration","Uniquement à la truelle","Par compactage au rouleau","Par projection à sec"],0,"Il est très fluide grâce aux superplastifiants."],
["Par temps chaud, on doit surtout :",["Bétonner aux heures fraîches et renforcer la cure","Ajouter de l'eau dans la toupie","Décoffrer plus tôt","Supprimer la vibration"],0,"Pour limiter l'évaporation et la fissuration."],
["Ajouter de l'eau dans le camion malaxeur à l'arrivée sur chantier :",["Est interdit car la résistance diminue","Est recommandé","Améliore la durabilité","N'a aucune conséquence"],0,"Le rapport E/C augmente."],
["Le scléromètre mesure :",["La dureté de surface du béton durci","L'affaissement du béton frais","La teneur en eau","La granulométrie"],0,"Par un indice de rebondissement."],
["Le carottage consiste à :",["Prélever un échantillon cylindrique dans le béton durci","Vibrer le béton","Mesurer l'air occlus","Doser le ciment"],0,"L'échantillon est ensuite écrasé."],
["La laitance est :",["Un mélange d'eau, de ciment et de fines qui remonte en surface","Un adjuvant","Un type de granulat","Une armature"],0,"On l'enlève avant une reprise de bétonnage."],
["Un nid de cailloux dans un béton décoffré vient en général :",["D'une vibration insuffisante ou d'une ségrégation","D'un excès de ciment","D'un enrobage trop grand","D'une cure trop longue"],0,"Il doit être réparé (ragréage)."],
["L'aiguille vibrante doit être :",["Plongée verticalement et retirée lentement","Traînée horizontalement","Posée sur les armatures","Laissée en place jusqu'à la prise"],0,"Pour ne pas laisser de vide."],
["À 7 jours, un béton courant atteint environ :",["10 % de sa résistance à 28 jours","30 %","65 à 70 %","100 %"],2,"D'où les essais de contrôle à 7 jours."],
["Le béton cyclopéen est :",["Un gros béton dans lequel on noie des moellons","Un béton très armé","Un béton léger","Un béton projeté"],0,"Utilisé en fondation massive."]
],
go3:[
["La longueur commerciale courante des barres d'acier est de :",["6 m","12 m","18 m","24 m"],1,"Les petits diamètres existent aussi en couronnes."],
["Lequel de ces diamètres n'est pas un diamètre commercial ?",["8 mm","12 mm","13 mm","16 mm"],2,"Série : 6, 8, 10, 12, 14, 16, 20, 25, 32, 40."],
["Les cales (distanciers) servent à :",["Garantir l'enrobage des armatures","Tendre les aciers","Vibrer le béton","Fixer le coffrage"],0,"En béton ou en plastique."],
["Un crochet à l'extrémité d'une barre permet :",["De réduire la longueur d'ancrage","D'augmenter l'enrobage","De supprimer les cadres","D'alléger la poutre"],0,"C'est un ancrage courbe."],
["La hauteur d'une poutre isostatique de 5 m de portée est prédimensionnée à environ :",["15 cm","25 cm","50 cm","100 cm"],2,"Règle du dixième de la portée."],
["Dans une semelle isolée, les armatures forment :",["Un quadrillage en partie basse","Un quadrillage en partie haute","Des cadres verticaux seuls","Aucune armature n'est nécessaire"],0,"La face inférieure est tendue."],
["Dans une dalle, les aciers de répartition sont placés :",["Perpendiculairement aux aciers principaux","Parallèlement aux aciers principaux","En diagonale","Verticalement"],0,"Ils répartissent les charges et limitent la fissuration."],
["Un voile est :",["Un mur en béton armé","Une cloison en plâtre","Un coffrage","Un treillis"],0,"Il assure souvent le contreventement."],
["Le chaînage horizontal se place :",["Au niveau de chaque plancher","Uniquement sous la toiture","Dans les fondations seulement","Autour des fenêtres"],0,"Il ceinture les murs."],
["Les armatures de peau concernent :",["Les poutres de grande hauteur","Les semelles","Les dallages","Les poteaux courts"],0,"Elles limitent la fissuration des faces latérales."]
],
go4:[
["En traction simple, la contrainte normale vaut :",["N / S","N × S","M / L","q L² / 8"],0,"Effort normal divisé par la section."],
["Poutre de 8 m sur deux appuis, q = 5 kN/m. Chaque réaction vaut :",["10 kN","20 kN","40 kN","80 kN"],1,"qL/2 = 5 × 8 / 2."],
["Poutre AB de 6 m, charge de 30 kN à 2 m de A. La réaction en A vaut :",["10 kN","15 kN","20 kN","30 kN"],2,"RA = 30 × 4 / 6 ; RB = 10 kN."],
["La déformation relative ε s'exprime :",["Sans unité","En MPa","En newtons","En mètres"],0,"C'est un rapport de longueurs."],
["Dans le domaine élastique, la déformation est :",["Réversible","Permanente","Nulle","Infinie"],0,"Au-delà, le matériau se plastifie."],
["La flèche d'une poutre est :",["Son déplacement vertical maximal sous charge","Sa longueur","Sa hauteur","Son poids"],0,"Elle est limitée à l'état limite de service."],
["1 MPa équivaut à :",["1 N/mm²","1 N/m²","1 kN/m²","1 t/m²"],0,"Soit 10 bars."],
["Une masse d'une tonne exerce un poids d'environ :",["1 kN","10 kN","100 kN","1 000 kN"],1,"1 000 kg × 10 N/kg."],
["Dalle chargée à 10 kN/m². Une poutre qui en reprend une bande de 4 m de large reçoit :",["2,5 kN/m","14 kN/m","40 kN/m","400 kN/m"],2,"10 × 4."],
["Une barre comprimée subit :",["Un raccourcissement","Un allongement","Une torsion","Aucune déformation"],0,"Et un risque de flambement si elle est élancée."]
],
go5:[
["Un sondage carotté permet :",["De prélever des échantillons de sol intacts","De compacter le sol","De couler des pieux","De mesurer les angles"],0,"Ils sont analysés au laboratoire."],
["La nappe phréatique est :",["Une nappe d'eau souterraine","Une couche d'argile","Un type de fondation","Un remblai"],0,"Son niveau influe sur le choix des fondations."],
["Une barbacane est :",["Un orifice qui évacue l'eau derrière un mur de soutènement","Une armature","Un pieu","Un essai de sol"],0,"Elle évite la poussée de l'eau."],
["Un gabion est :",["Une cage grillagée remplie de pierres","Un coffrage métallique","Un engin de terrassement","Un tuyau de drainage"],0,"Utilisé en soutènement et en protection de berges."],
["Du grain le plus gros au plus fin, on trouve :",["Grave, sable, limon, argile","Argile, limon, sable, grave","Sable, grave, argile, limon","Limon, argile, grave, sable"],0,"L'argile a les grains les plus fins."],
["L'indice de plasticité est égal à :",["Limite de liquidité moins limite de plasticité","Limite de plasticité moins limite de liquidité","Teneur en eau fois densité","Masse sèche sur masse humide"],0,"Ip = WL − WP."],
["Le tassement d'une argile saturée est :",["Lent, il se poursuit dans le temps","Instantané","Impossible","Toujours négligeable"],0,"C'est la consolidation."],
["Avant de couler le béton de propreté, le fond de fouille doit être :",["Réceptionné par le laboratoire ou le bureau d'études","Peint","Arrosé d'huile","Recouvert de terre végétale"],0,"On vérifie que le bon sol est atteint."],
["Derrière un mur de soutènement, on place de préférence :",["Un matériau drainant","De l'argile","De la terre végétale","Des gravats quelconques"],0,"Avec un drain en pied."],
["Le poids volumique de l'eau est de :",["1 kN/m³","10 kN/m³","25 kN/m³","100 kN/m³"],1,"Soit 1 000 kg/m³."]
],
go6:[
["Lequel de ces travaux relève du gros œuvre ?",["La structure en béton armé","La peinture","La plomberie","La menuiserie"],0,"Fondations, structure et maçonnerie."],
["Une cloison est :",["Un mur non porteur qui sépare des pièces","Un mur porteur","Une poutre","Un plancher"],0,"Elle peut être supprimée sans toucher à la structure."],
["Une trémie est :",["Une ouverture réservée dans un plancher","Un type de poutre","Un enduit","Un coffrage de poteau"],0,"Pour un escalier ou une gaine."],
["La paillasse d'un escalier est :",["La dalle inclinée qui porte les marches","La partie verticale de la marche","Le garde-corps","Le palier"],0,"Elle est en béton armé."],
["La contremarche est :",["La partie verticale entre deux marches","La largeur de l'escalier","La main courante","La dalle de palier"],0,"Sa hauteur est la hauteur de marche."],
["L'emmarchement désigne :",["La largeur utile de l'escalier","La hauteur d'une marche","Le nombre de marches","La pente de l'escalier"],0,"Longueur d'une marche."],
["Une prédalle est :",["Une dalle mince préfabriquée qui sert de coffrage","Un béton de propreté","Un dallage sur terre-plein","Une chape"],0,"On coule ensuite le complément de dalle dessus."],
["Le coffrage glissant est employé pour :",["Les ouvrages de grande hauteur comme les silos","Les semelles","Les dallages","Les enduits"],0,"Il monte en continu."],
["Sur un appui de fenêtre, le rejingot sert à :",["Empêcher l'eau de pénétrer sous la menuiserie","Porter le linteau","Isoler du bruit","Fixer le volet"],0,"C'est un petit relevé à l'arrière de l'appui."],
["L'étanchéité d'une toiture-terrasse est protégée par :",["Des gravillons ou des dalles","Une couche de plâtre","Du papier peint","Rien"],0,"Protection lourde contre le soleil et les chocs."]
],
go7:[
["Fouille en rigole de 20 m de long, 0,60 m de large et 0,80 m de profondeur. Volume :",["4,8 m³","9,6 m³","12 m³","96 m³"],1,"20 × 0,6 × 0,8."],
["Béton de propreté sous 5 semelles : 2,20 × 2,20 m, épaisseur 10 cm. Volume total :",["0,48 m³","2,42 m³","4,84 m³","24,2 m³"],1,"5 × 4,84 × 0,1."],
["Surface de coffrage d'un poteau de 30 × 30 cm et de 3 m de haut :",["0,27 m²","0,9 m²","3,6 m²","9 m²"],2,"Périmètre 1,2 m × 3 m."],
["Coffrage d'une poutre de 5 m, fond de 25 cm et deux joues de 40 cm :",["2 m²","3,25 m²","5,25 m²","10 m²"],2,"(0,25 + 0,80) × 5."],
["Plinthe d'une pièce de 5 × 4 m ayant une porte de 1 m :",["17 ml","18 ml","19 ml","20 ml"],0,"Périmètre 18 m moins la porte."],
["Masse de 6 barres HA 16 de 12 m (1,58 kg/m) :",["19 kg","72 kg","114 kg","190 kg"],2,"72 m × 1,58 = 113,8 kg."],
["Fouilles : 50 m³. Ouvrages enterrés : 12 m³. Volume de remblai :",["12 m³","38 m³","50 m³","62 m³"],1,"50 − 12."],
["25 m³ de béton à 1 200 DH le m³ coûtent :",["3 000 DH","12 500 DH","30 000 DH","300 000 DH"],2,"Quantité × prix unitaire."],
["Dans un devis estimatif, le montant d'une ligne est égal à :",["Quantité × prix unitaire","Quantité + prix unitaire","Prix unitaire / quantité","Quantité × TVA"],0,"La somme des lignes donne le total hors taxes."],
["Les frais de chantier comprennent par exemple :",["L'installation de chantier et l'encadrement","Le bénéfice","La TVA","Le loyer du siège"],0,"Le loyer du siège relève des frais généraux."]
],
go8:[
["Au 1/20, une longueur réelle de 1 m est représentée par :",["2 cm","5 cm","20 cm","50 cm"],1,"100 cm / 20."],
["Au 1/50, un mur de 6 m est représenté par :",["3 cm","6 cm","12 cm","30 cm"],2,"600 cm / 50."],
["Le cartouche d'un plan indique :",["Le titre, l'échelle, la date et l'indice","Le prix des travaux","Le planning","La liste des ouvriers"],0,"Il identifie le document."],
["Sur un plan, un trait interrompu représente :",["Une arête cachée","Un axe","Une cote","Une coupe"],0,"L'axe est en trait mixte."],
["Un niveau noté + 3,06 signifie :",["3,06 m au-dessus du niveau ± 0,00","3,06 m de largeur","3,06 % de pente","Une altitude de 3,06 m au-dessus de la mer"],0,"Le ± 0,00 est en général le sol fini du rez-de-chaussée."],
["« HA 8, e = 15 » sur une longueur de 3 m correspond à environ :",["8 barres","15 barres","21 barres","45 barres"],2,"300 / 15 + 1."],
["Une vue en plan d'étage est une coupe horizontale faite à environ :",["1 m au-dessus du sol","Au niveau du plafond","Au niveau des fondations","3 m au-dessus du sol"],0,"Elle coupe portes et fenêtres."],
["Le format A3 correspond à :",["Deux formats A4","Quatre formats A4","Un demi-format A4","Huit formats A4"],0,"A4 : 21 × 29,7 cm ; A3 : 29,7 × 42 cm."],
["L'orientation (le nord) figure en priorité sur :",["Le plan de masse et le plan de situation","Le plan de ferraillage","Le détail d'un poteau","Le bordereau des prix"],0,"Elle sert à situer le projet."],
["Sur une vue en plan, le trait de coupe A-A indique :",["L'endroit où passe la coupe verticale","Un mur à démolir","Une limite de propriété","Un joint de dilatation"],0,"Les flèches donnent le sens d'observation."]
],
go9:[
["La mire est :",["Une règle graduée sur laquelle on lit les hauteurs","Un trépied","Un prisme","Un piquet"],0,"Elle se tient bien verticale."],
["Un jalon sert à :",["Matérialiser un point ou un alignement","Mesurer un angle","Mesurer une altitude","Compacter le sol"],0,"C'est une tige rouge et blanche."],
["Le fil à plomb donne :",["La verticale","L'horizontale","Le nord","La pente"],0,"La nivelle à bulle donne l'horizontale."],
["Si la lecture arrière et la lecture avant sont égales, les deux points sont :",["À la même altitude","Distants de 1 m en altitude","Sur la même verticale","Impossible à comparer"],0,"La dénivelée est nulle."],
["Une pente de 5 % sur 40 m donne une dénivelée de :",["0,2 m","0,5 m","2 m","20 m"],2,"40 × 0,05."],
["50 grades valent :",["45°","50°","90°","100°"],0,"100 grades = 90°."],
["Sur un plan au 1/1 000, 4,5 cm représentent :",["4,5 m","45 m","450 m","4 500 m"],1,"1 cm = 10 m."],
["Un triangle de côtés 6, 8 et 10 m est :",["Rectangle","Équilatéral","Isocèle","Impossible"],0,"C'est le double du triangle 3-4-5."],
["Le lever topographique consiste à :",["Reporter le terrain sur un plan","Reporter le plan sur le terrain","Creuser les fouilles","Calculer le ferraillage"],0,"L'implantation est l'opération inverse."],
["Un terrain rectangulaire de 25 × 40 m a une surface de :",["1 are","10 ares","1 hectare","10 hectares"],1,"1 000 m² ; 1 are = 100 m²."]
],
go10:[
["Le chef de chantier :",["Dirige l'exécution quotidienne des travaux sur le chantier","Finance le projet","Délivre l'autorisation de construire","Contrôle les comptes de l'État"],0,"Il organise les équipes et les approvisionnements."],
["Le conducteur de travaux :",["Gère un ou plusieurs chantiers sur les plans technique, financier et humain","Conduit les engins","Dessine les plans d'architecte","Réalise les essais de laboratoire"],0,"Il encadre les chefs de chantier."],
["Chaque réunion de chantier donne lieu à :",["Un procès-verbal ou compte rendu","Un avenant","Un décompte","Une réception"],0,"Il est diffusé à tous les intervenants."],
["Pour une grue à tour, quand la portée augmente, la charge maximale :",["Diminue","Augmente","Ne change pas","Double"],0,"Voir la courbe de charge."],
["Une élingue est :",["Un accessoire de levage qui relie la charge au crochet","Un coffrage","Un échafaudage","Un outil de mesure"],0,"Elle doit être vérifiée avant usage."],
["Le panneau de chantier indique notamment :",["Le maître d'ouvrage, le maître d'œuvre, l'entreprise et l'autorisation","Le prix des matériaux","Les salaires","Le plan de ferraillage"],0,"Il est obligatoire."],
["La marge d'une tâche est égale à :",["Date au plus tard moins date au plus tôt","Durée fois effectif","Coût divisé par durée","Date de fin moins durée"],0,"Si elle est nulle, la tâche est critique."],
["Un compagnon enduit 30 m² par jour. Pour 240 m², deux compagnons mettent :",["2 jours","4 jours","8 jours","16 jours"],1,"240 / (2 × 30)."],
["Le harnais antichute s'utilise :",["Quand une protection collective n'est pas possible","À la place du casque","Uniquement au sol","Jamais sur un chantier"],0,"La protection collective reste prioritaire."],
["Le plan d'installation de chantier précise notamment :",["L'emplacement de la grue, des accès, des stockages et des bureaux","Le ferraillage des poutres","Les prix unitaires","La composition du béton"],0,"Il est établi pendant la préparation."]
],
go11:[
["Dans un appel d'offres ouvert :",["Tout concurrent peut déposer une offre","Seuls les concurrents invités peuvent répondre","Il n'y a pas de publicité","Le marché est attribué sans concurrence"],0,"L'appel d'offres restreint s'adresse aux concurrents consultés."],
["La séance d'ouverture des plis est :",["Publique","Secrète","Facultative","Tenue chez l'entreprise"],0,"Principe de transparence."],
["L'estimation du coût des prestations est établie par :",["Le maître d'ouvrage, avant le lancement","L'entreprise la moins chère","La banque","Le laboratoire"],0,"Elle sert de référence au jugement des offres."],
["Le concurrent dont l'offre est retenue s'appelle, avant la notification du marché :",["L'attributaire","Le titulaire","Le soumissionnaire écarté","Le sous-traitant"],0,"Il devient titulaire après la notification de l'approbation."],
["Face à une offre anormalement basse, la commission :",["Demande des justifications au concurrent","L'accepte toujours","Annule l'appel d'offres","Double le prix"],0,"Elle peut l'écarter si les justifications ne sont pas convaincantes."],
["Le cautionnement peut être remplacé par :",["Une caution personnelle et solidaire délivrée par une banque","Une promesse orale","Un chèque sans provision","Rien"],0,"C'est la pratique la plus courante."],
["Le dossier d'appel d'offres comprend notamment :",["Le règlement de consultation, le CPS, les plans et le bordereau des prix","Le décompte définitif","Le PV de réception","Le planning réel"],0,"Il est téléchargeable sur le portail des marchés publics."],
["Un ordre de service d'arrêt :",["Suspend le délai d'exécution","Résilie le marché","Augmente le prix","Vaut réception"],0,"Un ordre de reprise le fait repartir."],
["Avant de résilier un marché pour faute de l'entreprise, le maître d'ouvrage adresse :",["Une mise en demeure","Un avenant","Un acompte","Une avance"],0,"Elle fixe un délai pour remédier aux manquements."],
["Le décret de 2023 a porté le plafond annuel des bons de commande à :",["100 000 DH TTC","200 000 DH TTC","500 000 DH TTC","5 000 000 DH TTC"],2,"Par nature de prestations et par ordonnateur. Vérifie le texte."]
],
go12:[
["Un caniveau sert à :",["Recueillir et conduire les eaux de ruissellement","Porter la chaussée","Séparer deux voies","Éclairer la route"],0,"Il longe la bordure du trottoir."],
["Les enrobés à chaud sont mis en œuvre avec :",["Un finisseur","Une bétonnière","Une pelle hydraulique","Une grue"],0,"Puis compactés au cylindre et au compacteur à pneus."],
["Une émulsion de bitume est un mélange de :",["Bitume, eau et émulsifiant","Bitume et ciment","Eau et sable","Goudron et gravier"],0,"Elle s'emploie à froid."],
["Les eaux vannes sont :",["Les eaux des toilettes","Les eaux de pluie","Les eaux de cuisine","Les eaux de source"],0,"Les eaux ménagères viennent de la cuisine et de la salle de bains."],
["Un siphon sert à :",["Empêcher la remontée des odeurs","Augmenter la pression","Filtrer l'eau potable","Mesurer le débit"],0,"Grâce à sa garde d'eau."],
["Une station d'épuration :",["Traite les eaux usées avant leur rejet","Produit de l'eau potable à partir de la mer","Stocke l'eau de pluie","Distribue le gaz"],0,"Le dessalement, lui, produit de l'eau potable."],
["Un château d'eau sert à :",["Stocker l'eau et assurer la pression dans le réseau","Épurer les eaux usées","Évacuer les eaux pluviales","Refroidir l'eau"],0,"La pression vient de la hauteur."],
["Un dalot est :",["Un petit ouvrage hydraulique de section rectangulaire sous une route","Une bordure de trottoir","Un type d'enrobé","Un engin de compactage"],0,"La buse est de section circulaire."],
["La signalisation horizontale désigne :",["Les marquages au sol","Les panneaux","Les feux tricolores","Les glissières"],0,"Les panneaux forment la signalisation verticale."],
["L'accotement est :",["La bande latérale qui borde la chaussée","La couche de roulement","Le fossé","Le terre-plein central"],0,"Il fait partie de la plateforme."]
]
};
var seed=23;function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647;}
Object.keys(NEW).forEach(function(id){var m=M(id);if(!m)return;NEW[id].forEach(function(q){var good=q[1][q[2]],o=q[1].slice();for(var i=o.length-1;i>0;i--){var j=Math.floor(rnd()*(i+1)),t=o[i];o[i]=o[j];o[j]=t;}q[1]=o;q[2]=o.indexOf(good);m.quiz.push(q);});});
})();
