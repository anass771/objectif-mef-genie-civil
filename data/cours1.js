P.parcours.push({id:'go',groupe:'cours',titre:'Cours Gros Œuvres',
sous:'Les thèmes de la filière Technicien Spécialisé Gros Œuvres (OFPPT / ISTA), résumés pour le concours, avec un quiz par module.',
note:'Ces leçons sont des synthèses rédigées pour ce projet à partir des thèmes de la filière TSGO. Ce ne sont pas les supports officiels de l\'OFPPT : garde tes propres cours d\'ISTA comme référence pour les détails.',
modules:[
{id:'go1',tag:'B',titre:'Matériaux de construction',resume:'Ciment, granulats, aciers, adjuvants et les essais de laboratoire qui les contrôlent. C\'est le thème le plus fréquent dans les QCM.',
lecons:[
{t:'Le ciment et les liants',h:`
<p>Le ciment est un <b>liant hydraulique</b> : mélangé à l'eau, il fait prise et durcit, même sous l'eau. Il est obtenu en broyant du <b>clinker</b> (calcaire + argile cuits vers 1450 °C) avec un peu de <b>gypse</b> (régulateur de prise) et, selon le type, des ajouts (calcaire, pouzzolane, cendres, laitier).</p>
<h3>Ciments courants au Maroc</h3>
<table><tr><th>Désignation</th><th>Signification</th><th>Emploi courant</th></tr>
<tr><td>CPJ 35</td><td>Ciment Portland composé, 35 MPa à 28 jours</td><td>Maçonnerie, mortiers, béton non armé, enduits</td></tr>
<tr><td>CPJ 45</td><td>Ciment Portland composé, 45 MPa à 28 jours</td><td>Béton armé courant</td></tr>
<tr><td>CPA 55</td><td>Ciment Portland artificiel, 55 MPa</td><td>Béton à haute résistance, précontraint, préfabrication</td></tr></table>
<p>Le nombre indique toujours la <b>résistance minimale à la compression à 28 jours</b>, en MPa. Le sac normalisé pèse <b>50 kg</b>.</p>
<h3>Prise et durcissement</h3>
<ul><li><b>Prise</b> : passage de l'état pâteux à l'état solide. Elle se mesure avec l'<b>appareil de Vicat</b> (début et fin de prise).</li>
<li><b>Durcissement</b> : montée en résistance après la prise ; la référence est 28 jours.</li>
<li>La chaleur accélère la prise, le froid la ralentit.</li></ul>
<h3>Autres liants</h3>
<ul><li><b>Chaux</b> hydraulique ou aérienne : mortiers d'enduit, maçonnerie traditionnelle.</li><li><b>Plâtre</b> : uniquement à l'intérieur, à l'abri de l'eau.</li><li><b>Bitume</b> : liant hydrocarboné pour les routes et l'étanchéité.</li></ul>
<div class="box">Stockage : sacs à l'abri de l'humidité, sur palettes, décollés des murs, pas plus de dix sacs en hauteur. On utilise les plus anciens d'abord.</div>`},
{t:'Les granulats et leurs essais',h:`
<p>Les granulats sont les grains minéraux du béton : <b>sable</b> (0/5 mm), <b>gravillons</b> (5/25 mm, souvent séparés en G1 5/15 et G2 15/25), <b>grave</b> (mélange). On les désigne par d/D, le plus petit et le plus gros grain.</p>
<ul><li><b>Roulés</b> (oued, alluvions) : grains arrondis, béton plus maniable.</li><li><b>Concassés</b> (carrière) : grains anguleux, meilleure adhérence.</li></ul>
<h3>Les essais à connaître par cœur</h3>
<table><tr><th>Essai</th><th>Ce qu'il mesure</th></tr>
<tr><td>Analyse granulométrique</td><td>Répartition des grains par tamisage. Le <b>tamisat</b> est ce qui passe, le <b>refus</b> ce qui reste.</td></tr>
<tr><td>Module de finesse (MF)</td><td>Finesse d'un sable. Bon sable à béton : MF entre 2,2 et 2,8.</td></tr>
<tr><td>Équivalent de sable (ES)</td><td><b>Propreté</b> du sable (proportion d'éléments argileux).</td></tr>
<tr><td>Bleu de méthylène</td><td>Présence et quantité de <b>fines argileuses</b>.</td></tr>
<tr><td>Los Angeles (LA)</td><td>Résistance à la <b>fragmentation par chocs</b>.</td></tr>
<tr><td>Micro-Deval (MDE)</td><td>Résistance à l'<b>usure par frottement, en présence d'eau</b>.</td></tr>
<tr><td>Coefficient d'aplatissement</td><td>Forme des gravillons.</td></tr></table>
<h3>Calculer un module de finesse</h3>
<div class="box f">MF = somme des refus cumulés (en %) sur les tamis 0,16 – 0,315 – 0,63 – 1,25 – 2,5 – 5 mm, divisée par 100</div>
<p>Si l'énoncé donne les <b>passants</b> cumulés, on calcule d'abord refus = 100 − passant. Exemple du concours de l'Intérieur 2023 : passants 47, 63, 72, 81, 92, 100 → refus 53, 37, 28, 19, 8, 0 → MF = 145 / 100 = <b>1,45</b> (sable trop fin).</p>
<p>Si l'énoncé donne les refus partiels en grammes, on les cumule, on divise par la masse totale pour obtenir des pourcentages, puis on additionne.</p>
<div class="box">Le <b>foisonnement</b> du sable est l'augmentation de son volume apparent due à l'<b>humidité</b>. On en tient compte quand on dose le sable en volume.</div>`},
{t:'Aciers, adjuvants et eau de gâchage',h:`
<h3>Les aciers pour béton armé</h3>
<ul><li><b>Ronds lisses</b> (FeE 215, FeE 235) : cadres, épingles, attentes.</li><li><b>Barres à haute adhérence (HA)</b> : FeE 400 et surtout <b>FeE 500</b> (limite d'élasticité 500 MPa). Les nervures améliorent l'adhérence au béton.</li><li><b>Treillis soudés</b> : dalles, dallages, dalle de compression.</li></ul>
<p>Diamètres normalisés (mm) : 6, 8, 10, 12, 14, 16, 20, 25, 32, 40.</p>
<div class="box f">Masse au mètre d'une barre (kg/m) ≈ Ø² / 162 &nbsp; (Ø en mm)<br>Ø8 : 0,395 · Ø10 : 0,617 · Ø12 : 0,888 · Ø14 : 1,21 · Ø16 : 1,58 · Ø20 : 2,47</div>
<p>Masse volumique de l'acier : 7850 kg/m³. Module d'élasticité : environ 200 000 MPa.</p>
<h3>Les adjuvants</h3>
<p>Produits ajoutés en <b>faible quantité</b> (moins de 5 % de la masse du ciment) au moment du malaxage pour modifier une propriété du béton.</p>
<table><tr><th>Famille</th><th>Effet</th></tr>
<tr><td>Plastifiant / réducteur d'eau</td><td>Améliore la maniabilité à dosage en eau égal, ou réduit l'eau à maniabilité égale</td></tr>
<tr><td>Superplastifiant</td><td>Même effet, beaucoup plus fort (bétons fluides, hautes performances)</td></tr>
<tr><td>Accélérateur de prise ou de durcissement</td><td>Temps froid, décoffrage rapide</td></tr>
<tr><td>Retardateur de prise</td><td>Temps chaud, transport long, reprises de bétonnage</td></tr>
<tr><td>Entraîneur d'air</td><td>Résistance au gel</td></tr>
<tr><td>Hydrofuge de masse</td><td>Réduit l'absorption d'eau (cuvelages, réservoirs)</td></tr></table>
<h3>L'eau de gâchage</h3>
<p>Elle doit être propre : pas d'eau de mer pour le béton armé, pas d'eaux usées. Le rapport <b>E/C</b> (eau sur ciment, en masse) commande la résistance : plus il est faible, plus le béton est résistant, mais moins il est maniable. Béton courant : E/C autour de 0,5.</p>`}
],
quiz:[
['Que signifie le nombre 45 dans « CPJ 45 » ?',['Le dosage en kg par m³','La résistance minimale à la compression à 28 jours, en MPa','Le pourcentage de clinker','Le temps de prise en minutes'],1,'Le nombre donne la classe de résistance à 28 jours en MPa.'],
['Quel essai caractérise la propreté d\'un sable ?',['Los Angeles','Équivalent de sable','Cône d\'Abrams','Proctor'],1,'L\'équivalent de sable mesure la proportion d\'éléments fins argileux.'],
['L\'essai Los Angeles mesure :',['La résistance à la fragmentation par chocs','La propreté du sable','La teneur en eau optimale','La maniabilité du béton'],0,'Los Angeles : fragmentation par chocs. Micro-Deval : usure par frottement en présence d\'eau.'],
['L\'essai Micro-Deval mesure :',['La résistance à la compression','La résistance à l\'usure par frottement en présence d\'eau','La plasticité d\'un sol','Le temps de prise'],1,'C\'est un essai d\'usure des granulats, réalisé avec de l\'eau.'],
['Un sable a des refus cumulés de 5, 20, 40, 60, 80 et 95 % sur les six tamis de la série. Son module de finesse vaut :',['2,0','2,5','3,0','3,5'],2,'5 + 20 + 40 + 60 + 80 + 95 = 300, divisé par 100 = 3,0.'],
['Quel essai révèle la présence de fines argileuses dans un granulat ?',['L\'essai au bleu de méthylène','L\'essai Vicat','L\'essai d\'écrasement','L\'essai CBR'],0,'Le bleu de méthylène est adsorbé par les argiles.'],
['Le début de prise d\'un ciment se mesure avec :',['Le scléromètre','Le cône d\'Abrams','L\'appareil de Vicat','L\'œdomètre'],2,'L\'aiguille de Vicat donne le début et la fin de prise.'],
['Un retardateur de prise est surtout utile :',['Par temps froid','Par temps chaud ou pour un transport long','Pour rendre le béton étanche','Pour augmenter la résistance au gel'],1,'Il laisse plus de temps pour transporter et mettre en place le béton.'],
['La masse d\'un mètre de barre HA de 10 mm est d\'environ :',['0,395 kg','0,617 kg','0,888 kg','1,21 kg'],1,'10² / 162 = 0,617 kg/m.'],
['Le foisonnement du sable est dû :',['À sa teneur en argile','À l\'humidité','À la température','Au compactage'],1,'Un sable humide occupe un volume apparent plus grand.'],
['Le rôle du gypse ajouté au clinker est de :',['Colorer le ciment','Réguler la prise','Augmenter la résistance','Réduire le prix'],1,'Sans gypse, la prise serait quasi instantanée.'],
['Dans une analyse granulométrique, le tamisat est :',['La masse restée sur le tamis','La masse passée à travers le tamis','La masse totale de l\'échantillon','Le diamètre du plus gros grain'],1,'Tamisat = passant ; refus = ce qui reste sur le tamis.']
]},
{id:'go2',tag:'B',titre:'Le béton : composition, mise en œuvre, contrôle',resume:'Dosages, maniabilité, vibration, cure, décoffrage et essais sur béton frais et durci.',
lecons:[
{t:'Composition et dosages',h:`
<p>Béton = ciment + sable + gravillons + eau (+ adjuvants). Le <b>mortier</b> n'a pas de gravillons.</p>
<h3>Dosages en ciment à retenir (kg par m³ de béton)</h3>
<table><tr><th>Ouvrage</th><th>Dosage</th></tr>
<tr><td>Béton de propreté</td><td>150 à 200</td></tr><tr><td>Gros béton, béton de masse</td><td>200 à 250</td></tr><tr><td>Béton armé courant (semelles, poteaux, poutres, dalles)</td><td><b>350</b></td></tr><tr><td>Béton armé très sollicité, milieu agressif, marches d'escalier</td><td>400</td></tr><tr><td>Mortier de maçonnerie / d'enduit</td><td>300 à 400 par m³ de sable sec</td></tr></table>
<h3>Composition indicative pour 1 m³ de béton dosé à 350</h3>
<div class="box f">350 kg de ciment (7 sacs) · 400 litres de sable · 800 litres de gravillons · environ 175 litres d'eau</div>
<p>Proportion volumique classique des granulats : environ <b>un tiers de sable pour deux tiers de gravillons</b>. Le calcul précis se fait par une méthode de formulation (Dreux-Gorisse, Bolomey, Faury) à partir des courbes granulométriques.</p>
<h3>Masses volumiques</h3>
<ul><li>Béton non armé : environ 2 200 à 2 400 kg/m³</li><li><b>Béton armé : 2 500 kg/m³ (25 kN/m³)</b></li><li>Maçonnerie d'agglos creux : environ 1 300 à 1 500 kg/m³</li></ul>
<h3>Bétons particuliers</h3>
<ul><li><b>BHP</b> : béton à hautes performances (E/C faible, superplastifiant).</li><li><b>BFUP</b> : béton fibré à ultra-hautes performances (plus de 150 MPa).</li><li><b>BAP</b> : béton autoplaçant, mis en place sans vibration.</li><li><b>BCR</b> : béton compacté au rouleau (barrages, chaussées), pauvre en liant.</li><li><b>Béton précontraint</b> : comprimé à l'avance par des câbles tendus.</li><li><b>Béton hydrofuge</b> : pour les ouvrages en contact avec l'eau (cuvelages, réservoirs, fondations en terrain humide).</li></ul>`},
{t:'Fabrication, mise en œuvre et décoffrage',h:`
<h3>Les étapes</h3>
<ol><li><b>Malaxage</b> (bétonnière ou centrale) jusqu'à homogénéité.</li><li><b>Transport</b> sans ségrégation (camion malaxeur, benne, pompe).</li><li><b>Mise en place</b> : hauteur de chute limitée (environ 1,50 m) pour éviter la <b>ségrégation</b>, c'est-à-dire la séparation des gros grains et du mortier.</li><li><b>Vibration</b> (aiguille, règle, vibreur de coffrage) : chasse l'air, serre le béton autour des aciers. Trop vibrer provoque de la ségrégation et du ressuage.</li><li><b>Cure</b> : on protège le béton jeune du dessèchement (arrosage, bâche, produit de cure) pendant au moins 3 à 7 jours.</li></ol>
<h3>Précautions</h3>
<ul><li><b>Temps chaud</b> : arroser coffrages et granulats, bétonner tôt, retardateur, cure renforcée.</li><li><b>Temps froid</b> (moins de 5 °C) : eau chauffée, accélérateur, protection ; on ne bétonne pas par gel.</li><li><b>Reprise de bétonnage</b> : surface rugueuse, nettoyée et humidifiée, aciers en attente.</li></ul>
<h3>Délais de décoffrage (ordres de grandeur, ciment courant, temps doux)</h3>
<table><tr><th>Élément</th><th>Délai</th></tr><tr><td>Joues de poutres, poteaux, voiles (faces verticales)</td><td>1 à 3 jours</td></tr><tr><td>Dalles et fonds de poutres de portée courante</td><td>environ 14 à 21 jours, en laissant des étais</td></tr><tr><td>Résistance de référence</td><td>28 jours</td></tr></table>
<p>La règle : on ne décoffre un élément porteur que lorsque le béton a atteint une résistance suffisante pour reprendre son poids et les charges de chantier.</p>
<h3>Coffrages</h3>
<p>Bois, métal (banches), contreplaqué filmé. Un bon coffrage est <b>étanche, rigide, indéformable et démontable</b>. On applique une huile de décoffrage. Ne pas confondre avec l'<b>échafaudage</b>, qui sert à faire travailler les ouvriers en hauteur, ni avec l'<b>étaiement</b>, qui porte le coffrage.</p>`},
{t:'Les essais sur béton',h:`
<h3>Sur béton frais</h3>
<ul><li><b>Affaissement au cône d'Abrams</b> (slump test) : mesure la <b>maniabilité</b> (ouvrabilité, consistance).</li></ul>
<table><tr><th>Classe</th><th>Affaissement</th></tr><tr><td>Ferme</td><td>0 à 4 cm</td></tr><tr><td>Plastique</td><td>5 à 9 cm</td></tr><tr><td>Très plastique</td><td>10 à 15 cm</td></tr><tr><td>Fluide</td><td>16 cm et plus</td></tr></table>
<ul><li>Masse volumique, teneur en air occlus, température, prélèvement d'éprouvettes.</li></ul>
<h3>Sur béton durci</h3>
<ul><li><b>Écrasement d'éprouvettes</b> cylindriques 16 × 32 cm à 7 et 28 jours : donne la résistance à la compression <b>fc28</b>. C'est l'essai de référence, le plus précis.</li><li><b>Carottage</b> : prélèvement dans l'ouvrage puis écrasement.</li><li><b>Scléromètre</b> : mesure la dureté de surface par rebond (non destructif, estimation).</li><li><b>Auscultation sonique</b> (ultrasons) : vitesse du son dans le béton (non destructif, plus fiable que le scléromètre, détecte les vides).</li></ul>
<div class="box f">Béton courant : fc28 = 25 MPa<br>Résistance à la traction : ft28 = 0,6 + 0,06 × fc28 = 2,1 MPa (environ dix fois moins qu'en compression)</div>
<h3>Les défauts à reconnaître</h3>
<ul><li><b>Ségrégation, nids de cailloux</b> : mauvaise mise en place ou vibration.</li><li><b>Ressuage</b> : remontée d'eau en surface.</li><li><b>Retrait</b> : fissures dues au séchage ; on le limite par la cure et les joints.</li><li><b>Carbonatation et corrosion des aciers</b> : enrobage insuffisant ou béton poreux.</li></ul>`}
],
quiz:[
['Le dosage courant en ciment d\'un béton armé est de :',['150 kg/m³','250 kg/m³','350 kg/m³','500 kg/m³'],2,'350 kg/m³ est la valeur de référence du béton armé courant.'],
['Le cône d\'Abrams permet de mesurer :',['La résistance du béton','La maniabilité du béton frais','La teneur en ciment','La propreté du sable'],1,'L\'affaissement caractérise la consistance, donc la maniabilité.'],
['Le poids volumique du béton armé est pris égal à :',['18 kN/m³','22 kN/m³','25 kN/m³','78,5 kN/m³'],2,'2 500 kg/m³, soit 25 kN/m³.'],
['Un rapport E/C de 0,3 indique plutôt :',['Un béton médiocre','Un béton à hautes performances','Un béton de propreté','Un mortier bâtard'],1,'Moins il y a d\'eau par rapport au ciment, plus le béton est résistant.'],
['La ségrégation du béton est :',['La séparation des gros granulats et du mortier','Le durcissement du ciment','La remontée des aciers','Une réaction chimique avec les sulfates'],0,'Elle vient d\'une chute trop haute, d\'un béton trop fluide ou d\'une vibration excessive.'],
['La cure du béton sert à :',['Accélérer le décoffrage','Empêcher le dessèchement prématuré du béton jeune','Augmenter la maniabilité','Remplacer la vibration'],1,'Le ciment a besoin d\'eau pour s\'hydrater ; sans cure, le béton fissure et perd de la résistance.'],
['L\'essai le plus précis pour connaître la résistance d\'un béton est :',['Le scléromètre','L\'auscultation sonique','L\'écrasement d\'éprouvettes','Le cône d\'Abrams'],2,'Les essais non destructifs ne donnent qu\'une estimation.'],
['Que signifie BFUP ?',['Béton fluide à usage particulier','Béton fibré à ultra-hautes performances','Béton de fondation ultra-poreux','Béton à faible usage de plastifiant'],1,'Sa résistance dépasse 150 MPa.'],
['Pour un béton fc28 = 25 MPa, la résistance à la traction ft28 vaut :',['0,6 MPa','2,1 MPa','12,5 MPa','25 MPa'],1,'ft28 = 0,6 + 0,06 × 25 = 2,1 MPa.'],
['Quelle proposition distingue correctement coffrage et échafaudage ?',['Le coffrage moule le béton, l\'échafaudage permet de travailler en hauteur','Le coffrage porte les ouvriers, l\'échafaudage moule le béton','Ce sont deux mots pour le même ouvrage','L\'échafaudage est toujours en béton'],0,'Question posée au concours de Béni Mellal 2023.'],
['On emploie un béton hydrofuge :',['Pour les ouvrages en contact avec l\'eau','Pour accélérer la prise','Pour les chaussées souples','Uniquement à l\'intérieur'],0,'Cuvelages, réservoirs, fondations en terrain humide. Question du concours de 2018.'],
['Pour 1 m³ de béton dosé à 350 kg, il faut :',['5 sacs de ciment','7 sacs de ciment','10 sacs de ciment','35 sacs de ciment'],1,'350 / 50 = 7 sacs.']
]},
{id:'go3',tag:'B',titre:'Béton armé',resume:'Principe, états limites, rôle et position des armatures, dispositions constructives par élément.',
lecons:[
{t:'Principe et bases de calcul',h:`
<p>Le béton résiste bien à la <b>compression</b> et mal à la <b>traction</b> (environ dix fois moins). L'acier résiste aux deux. Dans le béton armé, <b>le béton reprend la compression et l'acier la traction</b>. L'association fonctionne parce que les deux matériaux adhèrent et ont presque la même dilatation thermique, et que le béton protège l'acier de la corrosion.</p>
<h3>Règlements</h3>
<ul><li><b>BAEL 91 révisé 99</b> : règles de calcul aux états limites, encore très utilisées au Maroc.</li><li><b>Eurocode 2</b> : norme européenne de calcul du béton.</li><li><b>RPS 2000 (version 2011)</b> : règlement parasismique marocain.</li></ul>
<h3>Actions</h3>
<ul><li><b>G – charges permanentes</b> : poids propre, cloisons, revêtements, étanchéité.</li><li><b>Q – charges d'exploitation</b> : personnes, mobilier, stockage (variables).</li><li>Actions climatiques (vent, neige) et accidentelles (séisme).</li></ul>
<table><tr><th>Charge d'exploitation usuelle</th><th>Valeur</th></tr><tr><td>Logement</td><td>1,5 kN/m²</td></tr><tr><td>Bureaux</td><td>2,5 kN/m²</td></tr><tr><td>Terrasse non accessible</td><td>1 kN/m²</td></tr><tr><td>Balcons, escaliers</td><td>2,5 à 3,5 kN/m²</td></tr></table>
<h3>États limites</h3>
<div class="box f">ELU (résistance) : Nu = 1,35 G + 1,5 Q<br>ELS (fissuration, déformation) : Nser = G + Q</div>
<p>Coefficients de sécurité sur les matériaux à l'ELU : 1,5 pour le béton et 1,15 pour l'acier. Un coefficient de sécurité sert à <b>couvrir les incertitudes</b> sur les charges, les matériaux et les calculs.</p>
<div class="box f">Contrainte de calcul du béton : fbu = 0,85 × fc28 / 1,5 = 14,2 MPa pour fc28 = 25<br>Contrainte de calcul de l'acier FeE 500 : fe / 1,15 = 435 MPa</div>
<h3>Descente de charges</h3>
<p>On suit le chemin des charges : dalle → poutres → poteaux → semelles → sol. Elle sert à dimensionner chaque élément, et en dernier la fondation.</p>`},
{t:'Les armatures : rôle, position, enrobage',h:`
<h3>Où met-on les aciers ?</h3>
<p>Là où le béton est tendu.</p>
<table><tr><th>Élément</th><th>Zone tendue</th><th>Position des aciers principaux</th></tr>
<tr><td>Poutre sur deux appuis, en travée</td><td>Fibre inférieure</td><td>En bas</td></tr>
<tr><td>Poutre continue, sur appui</td><td>Fibre supérieure</td><td>En haut : ce sont les <b>chapeaux</b></td></tr>
<tr><td>Console, balcon</td><td>Fibre supérieure</td><td><b>En haut</b></td></tr>
<tr><td>Semelle</td><td>Fibre inférieure</td><td>En bas (quadrillage)</td></tr></table>
<h3>Vocabulaire</h3>
<ul><li><b>Armatures longitudinales</b> : reprennent la flexion (traction).</li><li><b>Armatures transversales</b> : <b>cadres, étriers, épingles</b>. Elles reprennent l'effort tranchant et maintiennent les barres. Elles sont plus serrées près des appuis.</li><li><b>Chapeaux</b> : aciers supérieurs au droit des appuis.</li><li><b>Armatures de peau</b> : sur les faces des poutres hautes.</li><li><b>Aciers de montage / de construction</b> : tiennent les cadres.</li><li><b>Attentes</b> : barres qui dépassent pour assurer la continuité avec l'élément suivant.</li></ul>
<h3>Enrobage</h3>
<p>C'est la distance entre la surface du béton et l'armature la plus proche. Son rôle : <b>protéger l'acier de la corrosion</b>, assurer l'adhérence et la tenue au feu. Il dépend de l'agressivité du milieu (et du diamètre des barres et des granulats).</p>
<table><tr><th>Milieu (BAEL)</th><th>Enrobage minimal</th></tr><tr><td>Locaux couverts et clos, sans condensation</td><td>1 cm</td></tr><tr><td>Exposé aux intempéries, à la condensation, au contact du sol</td><td>3 cm</td></tr><tr><td>Bord de mer, atmosphère très agressive</td><td>5 cm</td></tr></table>
<p>On le garantit par des <b>cales</b> (distanciers).</p>
<h3>Ancrage et recouvrement</h3>
<div class="box f">Longueur de recouvrement courante : 40 Ø pour le FeE 400 et 50 Ø pour le FeE 500<br>Exemple : barres HA 12 en FeE 500 → 50 × 1,2 = 60 cm</div>`},
{t:'Dispositions par élément',h:`
<h3>Poteaux</h3>
<ul><li>Travaillent en <b>compression</b> ; ils portent les charges <b>verticales</b>. Les armatures longitudinales aident le béton à résister à la compression et reprennent la flexion éventuelle ; elles sont calculées à l'ELU en compression en tenant compte du <b>flambement</b>.</li><li>Section d'acier : au moins 4 cm² par mètre de périmètre, entre 0,2 % et 5 % de la section de béton.</li><li>Cadres : espacement au plus égal à 15 fois le diamètre des barres longitudinales, à 40 cm et à la plus petite dimension + 10 cm.</li><li>En zone sismique (RPS), section minimale 25 × 25 cm et cadres resserrés aux nœuds.</li></ul>
<h3>Poutres</h3>
<ul><li>Travaillent en <b>flexion</b>. Prédimensionnement : hauteur entre L/10 et L/15, largeur entre 0,3 h et 0,5 h.</li><li>La <b>portée</b> est la distance entre les appuis.</li><li><b>Longrine</b> : poutre au niveau des fondations qui relie les semelles. <b>Chaînage</b> : ceinture en béton armé, horizontale ou verticale, qui solidarise les murs. <b>Linteau</b> : poutre au-dessus d'une baie.</li></ul>
<h3>Planchers</h3>
<ul><li><b>Dalle pleine</b> : épaisseur de l'ordre de L/30 à L/35 (portée dans un sens), armée dans les deux sens.</li><li><b>Plancher à corps creux</b> (hourdis) : poutrelles + entrevous + <b>dalle de compression</b> de 4 à 5 cm armée d'un treillis soudé. Désigné 16+4, 20+5…</li></ul>
<h3>Semelles</h3>
<div class="box f">Surface de la semelle ≥ charge / contrainte admissible du sol<br>Exemple : N = 10 t, sol à 2 bars (20 t/m²) → S ≥ 0,50 m², par exemple 0,60 × 0,85 m</div>
<p>Phases du dimensionnement d'une semelle isolée : descente de charges → surface (A × B) à partir de la contrainte du sol → hauteur (condition de rigidité, non-poinçonnement) → armatures par la méthode des bielles → dispositions (enrobage, crochets, béton de propreté).</p>
<ul><li><b>Semelle centrée</b> : le poteau est au milieu. <b>Semelle excentrée</b> : le poteau est au bord (en limite de propriété) ; on l'équilibre par une poutre de redressement ou une longrine.</li></ul>
<h3>Voiles et murs de refend</h3>
<p>Un <b>mur de refend</b> est un mur intérieur <b>porteur</b>. Les voiles assurent aussi le contreventement (vent, séisme).</p>`}
],
quiz:[
['Dans une poutre en béton armé, le rôle principal des armatures longitudinales est de :',['Renforcer la résistance à la compression','Reprendre les efforts de traction dus à la flexion','Alourdir la poutre','Protéger le béton de l\'eau'],1,'Le béton résiste mal à la traction ; l\'acier la reprend.'],
['Un chapeau est une armature placée :',['En partie supérieure de la poutre, au droit des appuis','En partie inférieure, à mi-travée','Autour du poteau','Dans la semelle'],0,'Il reprend le moment négatif sur appui.'],
['Dans un balcon en console, les armatures principales sont placées :',['En bas','En haut','Au milieu de l\'épaisseur','Peu importe'],1,'La fibre supérieure est tendue dans une console.'],
['Le rôle principal de l\'enrobage est de :',['Réduire le poids','Protéger les aciers contre la corrosion','Augmenter la portée','Faciliter le coffrage'],1,'Il assure aussi l\'adhérence et la tenue au feu ; il dépend de l\'agressivité du milieu.'],
['La combinaison fondamentale à l\'ELU est :',['G + Q','1,35 G + 1,5 Q','1,5 G + 1,35 Q','G + 1,2 Q'],1,'À l\'ELS on prend G + Q.'],
['Parmi ces éléments, lequel n\'est pas une armature transversale ?',['Cadre','Étrier','Épingle','Portique'],3,'Le portique est un élément de structure (poteaux + poutre).'],
['Une longrine sert à :',['Relier les semelles entre elles','Porter l\'étanchéité','Fermer une baie','Supporter l\'escalier'],0,'Elle limite aussi les tassements différentiels et porte les murs du rez-de-chaussée.'],
['Un mur de refend est :',['Un mur de clôture','Un mur intérieur porteur','Une cloison légère','Un mur de soutènement'],1,'Il reprend les planchers.'],
['Les charges permanentes G comprennent :',['Les personnes et le mobilier','Le poids propre de la structure et des revêtements','Le vent','Le séisme'],1,'Personnes et mobilier sont des charges d\'exploitation Q.'],
['Une charge de 10 t arrive sur un sol de contrainte admissible 2 bars. La surface minimale de la semelle est :',['0,20 m²','0,50 m²','2 m²','5 m²'],1,'2 bars = 20 t/m² ; 10 / 20 = 0,50 m².'],
['Le recouvrement de deux barres HA 14 en FeE 500 est d\'environ :',['14 cm','40 cm','70 cm','140 cm'],2,'50 Ø = 50 × 1,4 = 70 cm.'],
['Le rôle d\'un coefficient de sécurité est de :',['Augmenter la résistance réelle','Tenir compte des incertitudes sur les charges, les matériaux et les calculs','Réduire les charges','Diminuer le coût'],1,'Question du QCM Intérieur 2023.'],
['La dalle de compression d\'un plancher à corps creux est armée par :',['Des cadres','Un treillis soudé','Des chapeaux uniquement','Rien'],1,'Épaisseur 4 à 5 cm, treillis soudé.'],
['Un poteau en béton armé porte principalement :',['Les charges verticales','Les charges horizontales uniquement','La poussée des terres','Son seul poids'],0,'Il travaille en compression.']
]},
{id:'go4',tag:'B',titre:'Résistance des matériaux (RDM)',resume:'Réactions d\'appui, moment fléchissant, effort tranchant, contraintes. Les formules à savoir appliquer sans calculatrice.',
lecons:[
{t:'Forces, appuis et réactions',h:`
<h3>Unités</h3>
<div class="box f">1 kN ≈ 100 kg ; 1 t ≈ 10 kN<br>1 MPa = 1 N/mm² = 10 bars ; 1 bar = 0,1 MPa = 10 t/m² = 100 kN/m²<br>Moment : N·m, kN·m ou t·m (jamais N/m, qui est une charge linéique)</div>
<h3>Les trois appuis</h3>
<table><tr><th>Appui</th><th>Inconnues</th><th>Ce qu'il bloque</th></tr><tr><td>Appui simple (rouleau)</td><td>1</td><td>Un déplacement (vertical)</td></tr><tr><td>Articulation (rotule)</td><td>2</td><td>Les deux déplacements</td></tr><tr><td>Encastrement</td><td>3</td><td>Les deux déplacements et la rotation</td></tr></table>
<p>Une poutre est <b>isostatique</b> quand les trois équations de la statique suffisent pour trouver les réactions (poutre sur deux appuis, console). Sinon elle est hyperstatique.</p>
<h3>Méthode pour les réactions</h3>
<ol><li>Remplacer chaque charge répartie par sa résultante : q × longueur, appliquée au milieu de la zone chargée.</li><li>Écrire la somme des moments par rapport à l'appui A = 0 → on trouve R<sub>B</sub>.</li><li>Écrire la somme des forces verticales = 0 → on trouve R<sub>A</sub>.</li><li>Vérifier avec les moments par rapport à B.</li></ol>
<h3>Exemple (concours de 2018)</h3>
<p>Poutre AB de 5,5 m. De A sur 1,5 m : q<sub>1</sub> = 10 kN/m. Sur les 4 m suivants : q<sub>2</sub> = 12 kN/m. Force F = 14 kN à 3,5 m de A.</p>
<ul><li>Résultantes : 10 × 1,5 = 15 kN à 0,75 m ; 12 × 4 = 48 kN à 3,5 m ; F = 14 kN à 3,5 m. Total 77 kN.</li><li>Moments en A : R<sub>B</sub> × 5,5 = 15 × 0,75 + 48 × 3,5 + 14 × 3,5 = 11,25 + 168 + 49 = 228,25 → R<sub>B</sub> = 41,5 kN.</li><li>R<sub>A</sub> = 77 − 41,5 = 35,5 kN.</li></ul>`},
{t:'Moment fléchissant et effort tranchant',h:`
<p>En une section, l'<b>effort tranchant T</b> est la somme des forces verticales situées à gauche ; le <b>moment fléchissant M</b> est la somme de leurs moments. Le moment est maximal là où l'effort tranchant s'annule ou change de signe.</p>
<h3>Formules à connaître par cœur</h3>
<table><tr><th>Cas</th><th>Réactions</th><th>T max</th><th>M max</th></tr>
<tr><td>Deux appuis, charge répartie q</td><td>qL/2 chacune</td><td>qL/2 (aux appuis)</td><td><b>qL²/8</b> (au milieu)</td></tr>
<tr><td>Deux appuis, charge P au milieu</td><td>P/2 chacune</td><td>P/2</td><td><b>PL/4</b></td></tr>
<tr><td>Console, charge P au bout</td><td>P</td><td>P</td><td>PL (à l'encastrement)</td></tr>
<tr><td>Console, charge répartie q</td><td>qL</td><td>qL</td><td>qL²/2 (à l'encastrement)</td></tr></table>
<h3>Exemples sans calculatrice</h3>
<ul><li>L = 5 m, q = 5 N/m : M = 5 × 25 / 8 = 15,625 N·m ; T = 5 × 5 / 2 = 12,5 N (concours Intérieur 2023).</li><li>L = 4 m, q = 2 t/m et P = 2 t au milieu : réactions (8 + 2) / 2 = 5 t ; M au milieu = 5 × 2 − 2 × 2 × 1 = 6 t·m (ANEP 2021).</li></ul>
<h3>Allure des diagrammes</h3>
<ul><li>Sous une charge répartie : T est une droite inclinée, M une parabole.</li><li>Entre deux charges concentrées : T est constant, M est une droite.</li><li>Sous une charge concentrée : T fait un saut égal à la charge.</li><li>Sur un appui simple d'extrémité, M = 0.</li></ul>`},
{t:'Contraintes et déformations',h:`
<h3>Définitions</h3>
<ul><li><b>Contrainte</b> : force par unité de surface (MPa).</li><li><b>Résistance</b> : capacité d'un matériau à supporter des charges sans se rompre.</li><li><b>Déformation</b> : allongement relatif ε = ΔL / L (sans unité).</li><li><b>Module d'élasticité E</b> (Young) : rapport entre la contrainte et la déformation dans le domaine élastique. <b>Module de cisaillement G</b> : rapport entre la contrainte de cisaillement et la déformation de cisaillement.</li></ul>
<div class="box f">Traction ou compression simple : σ = N / S<br>Loi de Hooke : σ = E × ε<br>Flexion : σ max = M / W, avec W = b × h² / 6 pour une section rectangulaire<br>Moment d'inertie d'un rectangle : I = b × h³ / 12<br>Cisaillement moyen : τ = T / S</div>
<p>Dans une section en T, le cisaillement est repris par l'<b>âme seule</b> ; les ailes travaillent en flexion.</p>
<h3>Exemple</h3>
<p>Poutre 25 × 40 cm, M max = 30 kN·m. W = 0,25 × 0,40² / 6 = 0,00667 m³. σ = 30 / 0,00667 = 4 500 kN/m² = <b>4,5 MPa</b>.</p>
<h3>Ordres de grandeur</h3>
<table><tr><th>Matériau</th><th>E</th></tr><tr><td>Acier</td><td>200 000 à 210 000 MPa</td></tr><tr><td>Béton</td><td>environ 30 000 MPa</td></tr></table>
<ul><li>La résistance des matériaux courants <b>diminue quand la température augmente</b> (acier au feu).</li><li>Une <b>surcharge</b> ne change pas la résistance du matériau, mais elle consomme la marge de sécurité ; dans les QCM, on attend « elle diminue la résistance (la sécurité) de la structure ».</li><li><b>Flambement</b> : instabilité d'une pièce élancée comprimée (poteau).</li></ul>`}
],
quiz:[
['Le moment maximal d\'une poutre de 4 m sur deux appuis, sous q = 10 kN/m, vaut :',['10 kN·m','20 kN·m','40 kN·m','80 kN·m'],1,'qL²/8 = 10 × 16 / 8 = 20 kN·m.'],
['L\'effort tranchant maximal de cette même poutre (L = 4 m, q = 10 kN/m) vaut :',['10 kN','20 kN','40 kN','5 kN'],1,'qL/2 = 20 kN, aux appuis.'],
['Poutre de 6 m sur deux appuis, charge P = 12 kN au milieu. Le moment maximal vaut :',['9 kN·m','18 kN·m','36 kN·m','72 kN·m'],1,'PL/4 = 12 × 6 / 4 = 18 kN·m.'],
['Un encastrement introduit :',['1 inconnue','2 inconnues','3 inconnues','Aucune inconnue'],2,'Deux composantes de force et un moment.'],
['La contrainte est :',['La force totale appliquée','La force par unité de surface','La déformation du matériau','Le poids de la pièce'],1,'Elle s\'exprime en MPa (N/mm²).'],
['Le module d\'élasticité est :',['La capacité à supporter des charges sans rompre','Le rapport entre la contrainte et la déformation','La charge de rupture','L\'allongement à la rupture'],1,'σ = E × ε.'],
['L\'unité de mesure de la contrainte est :',['Le newton','Le joule','Le pascal','Le watt'],2,'1 MPa = 1 N/mm².'],
['Dans une section en T, la contrainte de cisaillement τ = T/S se calcule avec S égale à :',['La section totale','La section de l\'âme seule','La section des ailes','La section des aciers'],1,'L\'âme reprend l\'effort tranchant.'],
['1 bar équivaut à :',['1 t/m²','10 t/m²','100 t/m²','0,1 t/m²'],1,'1 bar = 0,1 MPa = 100 kN/m² = 10 t/m².'],
['Console de 2 m avec une charge de 5 kN à l\'extrémité. Le moment à l\'encastrement vaut :',['2,5 kN·m','5 kN·m','10 kN·m','20 kN·m'],2,'M = P × L = 10 kN·m.'],
['Le moment fléchissant est maximal là où :',['L\'effort tranchant est maximal','L\'effort tranchant s\'annule','La charge est nulle','L\'appui est encastré'],1,'M atteint un extremum quand T change de signe.'],
['La portée d\'une poutre est :',['Sa longueur totale','La distance entre ses appuis','Sa hauteur','Sa largeur'],1,'QCM Intérieur 2023.'],
['Quand la température augmente fortement, la résistance d\'un acier :',['Augmente','Diminue','Ne change pas','Double'],1,'D\'où la protection des structures contre l\'incendie.'],
['Le module de résistance W d\'une section rectangulaire 20 × 30 cm (b × h) vaut :',['1 000 cm³','3 000 cm³','6 000 cm³','45 000 cm³'],1,'b h² / 6 = 20 × 900 / 6 = 3 000 cm³.']
]},
{id:'go5',tag:'B',titre:'Mécanique des sols et fondations',resume:'Identification des sols, essais géotechniques, types de fondations, murs de soutènement.',
lecons:[
{t:'Les sols et leurs essais',h:`
<h3>Pourquoi une étude géotechnique ?</h3>
<p>Elle reconnaît le sol avant de construire : nature et épaisseur des couches, niveau de la nappe, <b>contrainte admissible</b>, tassements prévisibles. Elle permet de choisir le type et le niveau des fondations (bâtiment) ou la structure de chaussée et les pentes de talus (route).</p>
<h3>Deux grandes familles</h3>
<ul><li><b>Sols grenus (pulvérulents)</b> : sables, graviers. Perméables, sans cohésion, non plastiques (indice de plasticité quasi nul).</li><li><b>Sols fins (cohérents)</b> : limons, argiles. Peu perméables, sensibles à l'eau, tassent lentement.</li></ul>
<h3>Paramètres d'état</h3>
<div class="box f">Teneur en eau : w = poids de l'eau / poids du sol sec (en %)<br>Poids volumique total : γ = poids total / volume total<br>Indice de plasticité : Ip = wL − wP</div>
<p>Exemple (Errachidia 2023) : poids total 0,9 N, poids sec 0,7 N, volume 4,8 × 10⁻⁵ m³. γ = 0,9 / 4,8 × 10⁻⁵ = 18 750 N/m³ = 18,75 kN/m³. w = (0,9 − 0,7) / 0,7 = 28,6 %.</p>
<h3>Les essais et ce qu'ils donnent</h3>
<table><tr><th>Essai</th><th>Résultat</th></tr>
<tr><td>Limites d'Atterberg</td><td>Limite de liquidité wL, de plasticité wP, <b>indice de plasticité</b> des sols fins</td></tr>
<tr><td>Proctor (normal ou modifié)</td><td><b>Teneur en eau optimale</b> et densité sèche maximale pour le compactage</td></tr>
<tr><td>CBR</td><td><b>Portance</b> d'un sol de chaussée</td></tr>
<tr><td>Essai de plaque</td><td>Portance et déformabilité d'une plateforme en place</td></tr>
<tr><td>Œdomètre</td><td>Compressibilité, <b>tassement</b></td></tr>
<tr><td>Cisaillement (boîte de Casagrande, triaxial)</td><td>Cohésion c et angle de frottement φ</td></tr>
<tr><td>Pénétromètre, pressiomètre</td><td>Résistance du sol en place, contrainte admissible</td></tr>
<tr><td>Équivalent de sable, bleu de méthylène</td><td>Propreté d'un matériau</td></tr>
<tr><td>Los Angeles / Micro-Deval</td><td>Fragmentation / usure des granulats</td></tr></table>
<p>La rupture d'un sol se produit par <b>cisaillement</b>, le long d'une surface de glissement. La stabilité, c'est la capacité du sol à garder sa forme sans glisser ni basculer sous les charges.</p>`},
{t:'Les fondations',h:`
<p>La fondation transmet les charges de l'ouvrage au sol. Critère principal : sa <b>capacité à supporter la charge</b>, c'est-à-dire ne pas dépasser la contrainte admissible du sol et limiter les tassements. Son choix dépend de la <b>descente de charges</b> et de la <b>portance du sol</b>.</p>
<h3>Les trois types</h3>
<table><tr><th>Type</th><th>Exemples</th><th>Quand ?</th></tr>
<tr><td><b>Superficielles</b></td><td>Semelle isolée (sous poteau), semelle filante (sous mur), radier général</td><td>Bon sol à faible profondeur. Radier si le sol est faible ou les semelles trop rapprochées.</td></tr>
<tr><td><b>Semi-profondes</b></td><td>Puits</td><td>Bon sol entre 3 et 6 m environ</td></tr>
<tr><td><b>Profondes</b></td><td>Pieux, micropieux, barrettes</td><td>Bon sol profond, charges très fortes</td></tr></table>
<h3>Composition courante d'une fondation superficielle</h3>
<ol><li>Fouille jusqu'au bon sol, réception du fond de fouille.</li><li><b>Béton de propreté</b> (5 à 10 cm, 150 kg/m³) : surface de travail propre, protège les aciers de la terre.</li><li>Parfois <b>gros béton</b> pour rattraper le niveau du bon sol.</li><li>Semelle en béton armé, avec attentes du poteau.</li><li>Fût de poteau, <b>longrines</b>, maçonnerie de soubassement.</li><li>Remblai compacté, <b>hérisson</b> (lit de pierres), <b>dallage</b> : une dalle qui repose sur le sol.</li></ol>
<p>Un <b>vide sanitaire</b> est un espace ventilé réservé entre le sol naturel et le plancher bas.</p>
<h3>Désordres</h3>
<ul><li><b>Tassement</b> : enfoncement du sol sous la charge. Le tassement <b>différentiel</b> est le plus dangereux (fissures en escalier).</li><li>Nappe phréatique : rabattement, cuvelage, béton hydrofuge, drainage.</li><li>Mitoyenneté : fouilles par tranches alternées, blindage, reprise en sous-œuvre.</li></ul>`},
{t:'Murs de soutènement et talus',h:`
<p>Un <b>mur de soutènement</b> retient des terres entre deux niveaux. Il résiste à la <b>poussée</b> latérale.</p>
<ul><li><b>Mur poids</b> (maçonnerie, gros béton, gabions) : résiste par sa masse.</li><li><b>Mur en béton armé</b> en L ou en T renversé (cantilever) : le poids des terres sur la semelle aide à la stabilité.</li></ul>
<h3>Poussée des terres (Rankine)</h3>
<div class="box f">Ka = tan²(45° − φ/2) &nbsp;&nbsp; pour φ = 30° : Ka = 1/3<br>Poussée des terres : P = ½ × Ka × γ × H², appliquée à H/3 de la base<br>Poussée due à une surcharge q : Pq = Ka × q × H, appliquée à H/2</div>
<h3>Les trois vérifications</h3>
<table><tr><th>Vérification</th><th>Condition</th></tr>
<tr><td><b>Renversement</b></td><td>Moments stabilisants / moments renversants ≥ 1,5</td></tr>
<tr><td><b>Glissement</b></td><td>Forces résistantes (frottement sous la semelle) / poussée horizontale ≥ 1,2 à 1,5</td></tr>
<tr><td><b>Poinçonnement</b></td><td>Contrainte sous la semelle ≤ contrainte admissible du sol</td></tr></table>
<p>Exemple : H = 4 m, γ = 18 kN/m³, φ = 30°. P = ½ × ⅓ × 18 × 16 = <b>48 kN</b> par mètre de mur, à 1,33 m de la base. Avec q = 10 kN/m² : Pq = ⅓ × 10 × 4 = 13,3 kN à 2 m.</p>
<div class="box">Toujours prévoir le <b>drainage</b> derrière le mur (barbacanes, drain, matériau filtrant) : l'eau double presque la poussée.</div>
<h3>Stabiliser un talus</h3>
<p>Adoucir la pente, créer des risbermes, drainer, végétaliser, poser des gabions ou des enrochements, clouer ou ancrer, construire un mur de soutènement, poser un géotextile.</p>`}
],
quiz:[
['L\'essai Proctor détermine :',['La résistance à la compression','La teneur en eau optimale pour le compactage','La granulométrie','La plasticité'],1,'Il donne aussi la densité sèche maximale.'],
['Les limites d\'Atterberg caractérisent :',['Les graviers','Les sols fins argileux','Le béton frais','Les enrobés'],1,'Limites de liquidité et de plasticité, indice de plasticité.'],
['L\'essai qui mesure la portance d\'un sol de chaussée est :',['L\'essai CBR','L\'essai Vicat','L\'essai Los Angeles','L\'équivalent de sable'],0,'L\'essai de plaque mesure aussi la portance en place.'],
['L\'œdomètre sert à étudier :',['Le tassement','La perméabilité à l\'air','La résistance au gel','La teneur en ciment'],0,'Il mesure la compressibilité du sol.'],
['Laquelle de ces fondations est une fondation profonde ?',['Semelle filante','Radier','Pieu','Semelle isolée'],2,'Semelles et radier sont superficiels.'],
['Le béton de propreté sert à :',['Porter l\'ouvrage','Offrir une surface de travail propre et protéger les aciers de la terre','Rendre le sol étanche','Remplacer la semelle'],1,'Béton maigre de 5 à 10 cm.'],
['Un dallage est une dalle qui :',['Repose sur le sol','Est portée par des poutres','Sert de toiture','Est toujours préfabriquée'],0,'Contrairement au plancher, porté par la structure.'],
['Le principal critère de conception d\'une fondation est :',['Son coût','Sa rapidité d\'exécution','Sa capacité à supporter la charge de la structure','Sa couleur'],2,'Elle dépend de la descente de charges et de la portance du sol.'],
['Pour un sol d\'angle de frottement 30°, le coefficient de poussée active Ka vaut :',['1/3','1/2','1','3'],0,'tan²(45 − 15) = tan²(30°) = 1/3.'],
['La stabilité d\'un mur au renversement est admise si le coefficient de sécurité est au moins de :',['0,5','1,0','1,5','5'],2,'Moments stabilisants / moments renversants ≥ 1,5.'],
['Un sol pulvérulent (sable propre) a un indice de plasticité :',['Très élevé','Pratiquement nul','Égal à 50 %','Négatif'],1,'Il n\'est pas plastique.'],
['Un échantillon pèse 200 g humide et 160 g sec. Sa teneur en eau est :',['20 %','25 %','40 %','80 %'],1,'w = 40 / 160 = 25 % (on divise par le poids sec).'],
['On choisit un radier général quand :',['Le sol est très bon','Le sol est faible ou les semelles se rejoindraient','Il n\'y a qu\'un poteau','Le bâtiment est en bois'],1,'Le radier répartit la charge sur toute l\'emprise.'],
['La rupture d\'un sol se produit par :',['Traction','Cisaillement le long d\'une surface de glissement','Fusion','Torsion'],1,'D\'où les paramètres c et φ.']
]},
{id:'go6',tag:'B',titre:'Procédés de construction du gros œuvre',resume:'De l\'installation de chantier à l\'étanchéité : étapes, vocabulaire et règles de l\'art.',
lecons:[
{t:'Les étapes d\'un bâtiment',h:`
<p>Question classique : « Quelles sont les étapes pour construire un bâtiment avec sous-sol + R + 4 ? »</p>
<ol><li><b>Études et autorisations</b> : plans d'architecte, étude géotechnique, plans de béton armé, autorisation de construire, désignation des intervenants.</li><li><b>Installation de chantier</b> : clôture, panneau, baraquements, eau et électricité, aires de stockage, grue.</li><li><b>Implantation</b> par le topographe : axes, chaises, niveaux.</li><li><b>Terrassements</b> : décapage, fouille en pleine masse du sous-sol, blindage ou talutage, évacuation des déblais.</li><li><b>Fondations</b> : fouilles des semelles, béton de propreté, semelles, voiles périphériques du sous-sol avec étanchéité et drainage, dallage.</li><li><b>Élévation</b>, niveau par niveau : poteaux et voiles → poutres et plancher → escalier. On répète pour chaque étage.</li><li><b>Maçonnerie</b> : murs de façade, cloisons, acrotère.</li><li><b>Étanchéité</b> de la terrasse.</li><li><b>Second œuvre</b> : enduits, menuiseries, plomberie, électricité, revêtements, peinture.</li><li><b>Réceptions</b> : provisoire, puis définitive après le délai de garantie.</li></ol>
<div class="box"><b>Gros œuvre</b> : tout ce qui assure la stabilité et le clos-couvert (fondations, structure, maçonnerie, toiture). <b>Second œuvre</b> : ce qui aménage et équipe.</div>
<h3>Terrassements</h3>
<ul><li><b>Décapage</b> de la terre végétale (20 à 30 cm), mesuré au m².</li><li>Fouilles <b>en pleine masse</b> (grande surface), <b>en rigole ou en tranchée</b> (linéaires), <b>en puits</b> (ponctuelles).</li><li><b>Déblai</b> : terre enlevée. <b>Remblai</b> : terre rapportée et compactée par couches.</li><li><b>Foisonnement</b> : la terre extraite augmente de volume (de 10 à 40 % selon le sol). On en tient compte pour le transport.</li></ul>
<h3>Implanter un bâtiment</h3>
<p>Matériel : niveau, théodolite ou station totale, mire, ruban, équerre optique, fil à plomb, cordeau, piquets, chaises d'implantation, peinture ou plâtre. Méthode : repérer les bornes et les alignements, tracer un axe de référence, reporter les axes des poteaux sur les chaises, vérifier les angles droits (règle 3-4-5) et les diagonales, matérialiser le niveau de référence (± 0,00).</p>`},
{t:'Maçonnerie, planchers, escaliers',h:`
<h3>Maçonnerie</h3>
<ul><li>Agglos de béton (creux ou pleins), briques, moellons, hourdés au mortier.</li><li>Pose à joints croisés (harpage), d'aplomb et de niveau.</li><li><b>Chaînages</b> horizontaux au niveau des planchers et verticaux aux angles : ils ceinturent la maçonnerie.</li><li><b>Linteau</b> au-dessus de chaque baie. <b>Allège</b> : pan de mur sous une fenêtre. <b>Trumeau</b> : partie pleine entre deux baies. <b>Appui</b> : pièce basse de la fenêtre.</li><li><b>Acrotère</b> : muret en bordure de toiture-terrasse, qui reçoit le relevé d'étanchéité.</li></ul>
<h3>Enduits</h3>
<p>Trois couches : <b>gobetis</b> (accrochage), <b>corps d'enduit</b> (dressage, 10 à 15 mm), <b>couche de finition</b>. L'enduit protège le mur de l'eau, le décore et participe à l'étanchéité. Le <b>talochage</b> est la finition à la taloche. La <b>chape</b> aplanit un support avant le revêtement de sol.</p>
<h3>Joints</h3>
<ul><li><b>Joint de dilatation</b> : coupe la structure (sauf les fondations) tous les 25 à 50 m pour absorber les variations de température et le retrait.</li><li><b>Joint de rupture (de tassement)</b> : coupe aussi les fondations, entre deux blocs de hauteurs ou de sols différents.</li><li><b>Joint parasismique</b> : espace entre deux blocs pour éviter l'entrechoquement.</li></ul>
<h3>Escaliers</h3>
<table><tr><th>Terme</th><th>Définition</th></tr><tr><td>Hauteur de marche (h)</td><td>15 à 19 cm, couramment 16 à 18</td></tr><tr><td>Giron (g)</td><td>Distance horizontale entre deux nez de marche, 28 à 30 cm ; on ne compte pas la saillie du nez</td></tr><tr><td>Emmarchement</td><td>Largeur utile de l'escalier</td></tr><tr><td>Volée</td><td>Suite de marches entre deux paliers</td></tr><tr><td>Paillasse</td><td>Dalle inclinée qui porte les marches</td></tr><tr><td>Échappée</td><td>Hauteur libre au-dessus des marches (au moins 2 m environ)</td></tr></table>
<div class="box f">Relation de Blondel : 60 cm ≤ 2h + g ≤ 64 cm<br>Nombre de marches = hauteur à franchir / hauteur de marche</div>`},
{t:'Toiture-terrasse, étanchéité et isolation',h:`
<h3>Les couches d'une toiture-terrasse (de bas en haut)</h3>
<ol><li>Élément porteur : dalle ou plancher.</li><li><b>Forme de pente</b> (béton léger) : pente d'environ <b>1 à 2 %</b>, parfois jusqu'à 5 %, vers les descentes d'eaux pluviales.</li><li><b>Écran pare-vapeur</b> : empêche la vapeur d'eau venue de l'intérieur de condenser dans l'isolant. Il se place <b>sous l'isolant, du côté chaud</b>.</li><li><b>Isolant thermique</b>.</li><li><b>Revêtement d'étanchéité</b> (membranes bitumineuses en plusieurs couches, ou membrane synthétique), avec <b>relevés</b> sur l'acrotère.</li><li><b>Protection</b> : gravillons, dalles sur plots, chape.</li></ol>
<h3>Isolation thermique</h3>
<div class="box f">Résistance thermique : R = e / λ (m²·K/W)<br>λ (conductivité) faible = bon isolant ; un isolant a λ ≤ 0,04 W/m·K environ<br>R grand = paroi performante</div>
<p>Le <b>règlement thermique de construction au Maroc (RTCM)</b> fixe les exigences selon la zone climatique.</p>
<h3>Acoustique et électricité (questions isolées de QCM)</h3>
<ul><li>Niveau sonore : le <b>décibel (dB)</b>. Fréquence : le hertz. Puissance : le watt.</li><li>Énergie = puissance × temps : 50 W pendant 8 h = 400 Wh = 0,4 kWh.</li><li>Réseau triphasé : 380 V (400 V) entre phases, 220 V (230 V) entre phase et neutre.</li></ul>
<h3>Façades légères et parois</h3>
<ul><li><b>Mur-rideau</b> : façade légère non porteuse, qui participe à l'isolation et à l'étanchéité de l'enveloppe.</li><li><b>Faux plafond</b> : plafond suspendu sous le plancher.</li><li><b>Revêtement de façade en pierre ou en marbre</b> sur grande hauteur : fixation mécanique par agrafes ou pattes inoxydables en plus du mortier, joints de fractionnement, support sain, échafaudage et protection des passants.</li></ul>
<h3>Géosynthétiques</h3>
<p>Un <b>géotextile</b> est une nappe synthétique perméable qui sépare, filtre, draine, renforce ou protège (sous remblai, autour d'un drain, sous une étanchéité).</p>`}
],
quiz:[
['La pente d\'une forme de pente de toiture-terrasse est généralement de l\'ordre de :',['2 %','10 %','15 %','30 %'],0,'Une faible pente suffit pour conduire l\'eau vers les descentes.'],
['L\'écran pare-vapeur se place :',['Au-dessus de l\'étanchéité','Sous l\'isolant, du côté chaud','Dans les fondations','Sur l\'acrotère'],1,'Il empêche la condensation dans l\'isolant. Question du concours de 2018.'],
['La hauteur courante d\'une marche d\'escalier est comprise entre :',['5 et 10 cm','15 et 19 cm','20 et 25 cm','25 et 30 cm'],1,'Avec un giron de 28 à 30 cm.'],
['La relation de Blondel s\'écrit :',['h + g = 45 cm','2h + g compris entre 60 et 64 cm','h × g = 500','2g + h = 90 cm'],1,'h : hauteur de marche, g : giron.'],
['L\'allège est :',['La partie de mur sous une fenêtre','La poutre au-dessus d\'une porte','Le rebord de la terrasse','La dalle inclinée de l\'escalier'],0,'Ne pas confondre avec le linteau (au-dessus).'],
['L\'acrotère est :',['Un muret en bordure de toiture-terrasse','Une fondation profonde','Un type de coffrage','Une armature'],0,'Il reçoit le relevé d\'étanchéité.'],
['Un joint de dilatation sert à :',['Évacuer l\'eau','Permettre les variations dimensionnelles dues à la température et au retrait','Décorer la façade','Fixer les menuiseries'],1,'Il coupe la structure, pas les fondations.'],
['Le linteau est placé :',['Sous la fenêtre','Au-dessus d\'une baie','Au pied du mur','Sous la semelle'],1,'Il reporte les charges sur les côtés de l\'ouverture.'],
['Le foisonnement des terres est :',['Leur tassement sous charge','L\'augmentation de volume après extraction','Leur teneur en eau','Leur couleur'],1,'On en tient compte pour le transport des déblais.'],
['Le décapage de la terre végétale se mesure en :',['Mètre linéaire','Mètre carré','Kilogramme','Unité'],1,'C\'est une prestation de surface (épaisseur fixée).'],
['Pour un isolant thermique :',['Plus λ est grand, meilleur il est','Plus la résistance thermique R est grande, plus il est performant','R ne dépend pas de l\'épaisseur','λ se mesure en décibels'],1,'R = e / λ.'],
['L\'unité de mesure du niveau sonore est :',['Le watt','Le décibel','Le hertz','Le lux'],1,'Le hertz mesure la fréquence.'],
['Dans un enduit traditionnel, la première couche d\'accrochage s\'appelle :',['Le gobetis','La chape','Le hérisson','Le ragréage'],0,'Puis le corps d\'enduit et la finition.'],
['Le second œuvre comprend :',['Les fondations','Les poteaux et poutres','La plomberie, l\'électricité et les revêtements','Les terrassements'],2,'Le gros œuvre assure la stabilité et le clos-couvert.']
]}
]});
