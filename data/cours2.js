(function(){var M=P.parcours[0].modules;
M.push(
{id:'go7',tag:'B',titre:'Métré, avant-métré et étude de prix',resume:'Quantifier un ouvrage à partir des plans et en déduire un prix. Très probable dans un concours du ministère des Finances.',
lecons:[
{t:'Définitions, documents et unités',h:`
<table><tr><th>Terme</th><th>Définition</th></tr>
<tr><td><b>Avant-métré</b></td><td>Calcul des quantités <b>à partir des plans, avant l'exécution</b>. Sert à établir le devis et à préparer le marché.</td></tr>
<tr><td><b>Métré (d'exécution)</b></td><td>Mesure des quantités <b>réellement exécutées</b>, sur l'ouvrage. Sert à payer l'entreprise.</td></tr>
<tr><td><b>Attachement</b></td><td>Relevé contradictoire des travaux exécutés, signé par l'entreprise et le maître d'ouvrage. Indispensable pour les ouvrages qui seront cachés (fouilles, fondations).</td></tr>
<tr><td><b>Devis quantitatif</b></td><td>Liste des ouvrages avec leurs quantités.</td></tr>
<tr><td><b>Devis estimatif</b></td><td>Quantités × prix unitaires = montant.</td></tr>
<tr><td><b>Bordereau des prix</b></td><td>Liste des prix unitaires, avec la définition de chaque prix.</td></tr>
<tr><td><b>Devis descriptif</b></td><td>Description technique des ouvrages et des matériaux.</td></tr></table>
<p>Le rôle du métreur : quantifier pour <b>estimer le prix du projet</b> et régler les travaux.</p>
<h3>Unités de mesure usuelles</h3>
<table><tr><th>Ouvrage</th><th>Unité</th></tr>
<tr><td>Décapage, nivellement, coffrage, enduit, carrelage, peinture, étanchéité, dallage, maçonnerie de faible épaisseur (cloisons)</td><td>m²</td></tr>
<tr><td>Fouilles, déblais, remblais, béton, gros béton, maçonnerie de moellons, hérisson</td><td>m³</td></tr>
<tr><td>Aciers</td><td>kg (ou tonne)</td></tr>
<tr><td>Canalisations, chaînages de petite section, plinthes, bordures, joints</td><td>mètre linéaire (ml)</td></tr>
<tr><td>Regards, portes, fenêtres, appareils</td><td>unité (U)</td></tr>
<tr><td>Installation de chantier, études</td><td>forfait (F)</td></tr></table>
<h3>Conversions utiles</h3>
<div class="box f">1 hectare = 1 hm² = 10 000 m² · 1 are = 100 m² · 1 m³ = 1 000 litres<br>Échelle 1/50 : 1 cm = 0,50 m · 1/100 : 1 cm = 1 m · 1/5 000 : 10,4 cm = 520 m</div>`},
{t:'Calculer les quantités',h:`
<h3>Présentation</h3>
<p>Tableau avec les colonnes : n° · désignation · unité · nombre de parties semblables · longueur · largeur · hauteur · quantité partielle · quantité totale. On suit l'ordre d'exécution : terrassements, fondations, élévation, maçonnerie, enduits.</p>
<h3>Terrassements</h3>
<ul><li><b>Fouille en pleine masse</b> : surface de l'emprise × profondeur.</li><li><b>Fouilles en puits (semelles)</b> : nombre × (A + débord) × (B + débord) × profondeur.</li><li><b>Fouilles en rigole (longrines, semelles filantes)</b> : longueur × largeur × profondeur.</li><li><b>Remblai</b> = fouilles − volume des ouvrages enterrés. <b>Évacuation</b> = fouilles − remblai, multipliée par le coefficient de foisonnement.</li><li><b>Apport de tout-venant</b> : surface × épaisseur.</li></ul>
<h3>Béton et aciers</h3>
<ul><li><b>Béton de propreté</b> : sous les semelles et les longrines, avec un débord (souvent 10 cm de chaque côté) × épaisseur.</li><li><b>Semelles</b> : n × A × B × h. <b>Poteaux</b> : n × a × b × hauteur. <b>Poutres et longrines</b> : longueur <b>entre nus des poteaux</b> × b × h, pour ne pas compter deux fois les nœuds. <b>Dalle</b> : surface × épaisseur.</li><li><b>Aciers</b> : longueur développée × masse au mètre, ou <b>ratio</b> (par exemple 100 kg par m³ de béton en fondation).</li><li><b>Coffrage</b> : surface de béton en contact avec le coffrage.</li></ul>
<h3>Maçonnerie et enduits</h3>
<ul><li><b>Maçonnerie</b> : surface du mur (ou volume = surface × épaisseur) <b>moins les ouvertures</b>.</li><li><b>Enduit</b> : surface des faces enduites moins les baies, plus les tableaux (retours d'ouverture) si demandé.</li></ul>
<h3>Exemple rapide</h3>
<p>Mur de 6,00 × 3,00 m, épaisseur 0,30 m, avec une porte de 1,00 × 2,20 m et une fenêtre de 1,20 × 1,00 m.</p>
<ul><li>Surface nette : 18,00 − 2,20 − 1,20 = 14,60 m².</li><li>Volume de maçonnerie : 14,60 × 0,30 = <b>4,38 m³</b>.</li><li>Enduit sur les deux faces : 2 × 14,60 = <b>29,20 m²</b>.</li></ul>
<p>Exemple de semelles : 8 semelles de 1,60 × 1,60 × 0,35 → 8 × 0,896 = <b>7,17 m³</b>.</p>
<div class="box">Sans calculatrice : arrondis intelligemment, pose les opérations proprement, vérifie l'ordre de grandeur. Une marche d'escalier se calcule comme un prisme triangulaire : ½ × h × g × largeur.</div>`},
{t:'Étude de prix',h:`
<p>Le <b>sous-détail de prix</b> décompose un prix unitaire.</p>
<div class="box f">Déboursé sec (DS) = matériaux + main-d'œuvre + matériel<br>Prix de revient = DS + frais de chantier + frais généraux<br>Prix de vente HT = prix de revient + bénéfice et aléas<br>Prix TTC = prix HT × 1,20 (TVA à 20 %)</div>
<ul><li><b>Frais de chantier</b> : encadrement, installation, baraquements, consommations propres au chantier.</li><li><b>Frais généraux</b> : siège de l'entreprise, assurances, frais financiers.</li><li><b>Coefficient de vente K</b> = prix de vente HT / déboursé sec (souvent entre 1,2 et 1,4).</li></ul>
<h3>Exemple</h3>
<p>Déboursé sec de 1 m³ de béton : 900 DH. Avec K = 1,3 : prix de vente HT = 1 170 DH ; TTC = 1 404 DH.</p>
<h3>Passer du TTC au HT</h3>
<p>12 000 DH TTC → 12 000 / 1,2 = 10 000 DH HT. La TVA vaut 2 000 DH.</p>
<h3>Les prix dans un marché</h3>
<ul><li><b>Marché à prix unitaires</b> : on paie les quantités réellement exécutées × prix du bordereau.</li><li><b>Marché à prix global (forfaitaire)</b> : un prix pour l'ensemble de l'ouvrage.</li><li><b>Prix révisables</b> : ajustés par une formule de révision quand le délai dépasse un certain seuil ; sinon prix <b>fermes</b>.</li></ul>
<p>Le <b>décompte</b> est le document qui chiffre ce qui est dû à l'entreprise : décomptes provisoires (mensuels, à partir des attachements) puis <b>décompte général et définitif</b>.</p>`}
],
quiz:[
['Quelle est la différence entre avant-métré et métré d\'exécution ?',['L\'avant-métré se fait sur plans avant les travaux, le métré sur les ouvrages exécutés','L\'avant-métré est fait par l\'entreprise, le métré par le laboratoire','Ce sont deux synonymes','Le métré se fait avant, l\'avant-métré après'],0,'Question n° 1 du concours de 2018.'],
['Le béton de fondation se mesure en :',['m²','m³','kg','ml'],1,'Tous les bétons se mesurent au volume.'],
['Les aciers se mesurent en :',['m³','m²','kg','litres'],2,'Longueur × masse linéique, ou ratio par m³ de béton.'],
['Volume de 4 semelles de 2,00 × 2,00 × 0,50 m :',['4 m³','8 m³','16 m³','2 m³'],1,'4 × 2 × 2 × 0,5 = 8 m³.'],
['Mur de 5,00 × 3,00 m avec une porte de 1,00 × 2,00 m. Surface de maçonnerie :',['15 m²','13 m²','17 m²','10 m²'],1,'15 − 2 = 13 m².'],
['Un attachement est :',['Un relevé contradictoire des travaux exécutés','Un plan de ferraillage','Une pièce du coffrage','Une pénalité'],0,'Il sert de base aux décomptes.'],
['Le déboursé sec comprend :',['Matériaux, main-d\'œuvre et matériel','Les frais généraux','Le bénéfice','La TVA'],0,'Ce sont les dépenses directes de l\'ouvrage.'],
['Un prix de 24 000 DH TTC (TVA 20 %) correspond à un prix HT de :',['19 200 DH','20 000 DH','22 000 DH','28 800 DH'],1,'24 000 / 1,2 = 20 000.'],
['Avec un ratio de 100 kg/m³, 12 m³ de béton de fondation demandent :',['120 kg d\'acier','1 200 kg d\'acier','12 000 kg d\'acier','100 kg d\'acier'],1,'12 × 100 = 1 200 kg.'],
['1 hectare vaut :',['100 m²','1 000 m²','10 000 m²','100 000 m²'],2,'100 m × 100 m.'],
['Sur un plan au 1/50, une longueur de 8 cm représente :',['0,40 m','4 m','40 m','16 m'],1,'8 × 50 = 400 cm = 4 m.'],
['Le métreur a pour rôle principal de :',['Estimer le prix du projet en quantifiant les ouvrages','Calculer le ferraillage','Conduire la grue','Délivrer l\'autorisation de construire'],0,'QCM Intérieur 2013.'],
['Déboursé sec 500 DH, coefficient K = 1,3. Prix de vente HT :',['385 DH','530 DH','650 DH','800 DH'],2,'500 × 1,3 = 650.'],
['Dans un marché à prix unitaires, l\'entreprise est payée selon :',['Un forfait fixe','Les quantités réellement exécutées multipliées par les prix du bordereau','Le temps passé','Le nombre d\'ouvriers'],1,'D\'où l\'importance des attachements.']
]},
{id:'go8',tag:'B',titre:'Lecture de plans',resume:'Reconnaître chaque type de plan, lire une échelle, une cote, un niveau, un plan de coffrage.',
lecons:[
{t:'Les plans d\'un projet',h:`
<table><tr><th>Plan</th><th>Ce qu'il montre</th><th>Échelle courante</th></tr>
<tr><td><b>Plan de situation</b></td><td>Le terrain dans son quartier ou sa commune</td><td>1/2 000 à 1/5 000</td></tr>
<tr><td><b>Plan de masse</b></td><td>La construction <b>par rapport aux limites du terrain</b> et à son emprise, les accès, les réseaux</td><td>1/200 à 1/500</td></tr>
<tr><td><b>Plan d'aménagement</b></td><td>Document d'urbanisme : zones, voies, équipements</td><td>1/2 000</td></tr>
<tr><td><b>Vue en plan</b> d'un niveau</td><td>Coupe horizontale à environ 1 m du sol : murs, baies, pièces</td><td>1/50, 1/100</td></tr>
<tr><td><b>Coupe</b> verticale</td><td>Hauteurs, niveaux, épaisseurs de planchers, escaliers</td><td>1/50, 1/100</td></tr>
<tr><td><b>Façade (élévation)</b></td><td>Aspect extérieur</td><td>1/50, 1/100</td></tr>
<tr><td><b>Plan de fondations</b></td><td>Semelles, longrines, poteaux, niveaux d'assise</td><td>1/50</td></tr>
<tr><td><b>Plan de coffrage</b></td><td>Formes et dimensions du béton d'un plancher : poteaux, poutres, dalles, sens de portée</td><td>1/50</td></tr>
<tr><td><b>Plan de ferraillage</b></td><td>Position, diamètre et nombre des aciers, avec nomenclature</td><td>1/20, 1/50</td></tr>
<tr><td><b>Détails</b></td><td>Points particuliers</td><td>1/10, 1/20</td></tr></table>
<h3>Deux couples à ne pas confondre</h3>
<ul><li><b>Plan d'exécution</b> : établi avant les travaux, il dit comment construire. <b>Plan de récolement</b> : établi après, il montre l'ouvrage <b>tel qu'il a été réellement construit</b>.</li><li><b>Plan de situation</b> (où est le terrain ?) et <b>plan de masse</b> (où est le bâtiment sur le terrain ?).</li></ul>
<h3>Pour une route</h3>
<p>Trois éléments la définissent : le <b>tracé en plan</b>, le <b>profil en long</b> (coupe suivant l'axe) et le <b>profil en travers</b> (coupe perpendiculaire à l'axe).</p>`},
{t:'Échelles, cotes et repères',h:`
<h3>Échelle</h3>
<div class="box f">Longueur réelle = longueur sur le plan × dénominateur de l'échelle<br>Au 1/100 : 1 cm = 1 m · Au 1/50 : 1 cm = 0,5 m · Au 1/20 : 1 cm = 0,2 m</div>
<p>Une <b>petite échelle</b> (1/50 000) couvre une grande surface avec peu de détails ; une <b>grande échelle</b> (1/50) montre peu de surface avec beaucoup de détails.</p>
<h3>Cotation</h3>
<ul><li>Cotes en mètres ou en centimètres ; on lit les cotes, on ne mesure pas à la règle.</li><li><b>Cotes cumulées</b> depuis une origine et <b>cotes partielles</b>.</li><li><b>Niveaux</b> : le ± 0,00 est en général le sol fini du rez-de-chaussée ; les niveaux sont rattachés au <b>nivellement général du Maroc (NGM)</b>.</li><li>Une baie est cotée largeur / hauteur, avec la hauteur d'allège.</li></ul>
<h3>Lire un plan de coffrage ou de fondations</h3>
<ul><li>Les <b>files</b> portent des lettres et des chiffres (A, B, C… et 1, 2, 3…). Un poteau se repère par son croisement : B3.</li><li>Poteaux : P1, P2… avec leur section (25 × 25). Semelles : S1, S2… Longrines : L. Chaînages : CH. Poutres : N ou Pt avec la section (30 × 50).</li><li>Les poutres vues sont en trait continu, les éléments cachés en trait interrompu.</li><li>Une double flèche dans un panneau indique le <b>sens de portée</b> des poutrelles ; l'épaisseur est notée 16+4 ou 20+5.</li></ul>
<h3>Lire un ferraillage</h3>
<p>« 3 HA 14 » : trois barres à haute adhérence de 14 mm. « Cadres Ø 8, e = 15 » : cadres de 8 mm espacés de 15 cm. « T12 » est une autre écriture de HA 12.</p>
<h3>Symboles fréquents</h3>
<ul><li>Hachures serrées : béton coupé. Hachures croisées ou pointillé : maçonnerie selon la légende.</li><li>Trait d'axe : trait mixte fin. Trait de coupe : trait mixte fort avec lettres (A-A).</li><li>Flèche dans un escalier : sens de la montée.</li></ul>`}
],
quiz:[
['Le plan qui situe la construction par rapport aux limites du terrain est :',['Le plan de situation','Le plan de masse','Le plan d\'aménagement','Le plan de coffrage'],1,'Le plan de situation localise le terrain dans son environnement.'],
['Un profil en long correspond à :',['Une coupe suivant l\'axe de la route','Une coupe perpendiculaire à l\'axe','Une vue en plan','Une façade'],0,'Le profil en travers est perpendiculaire à l\'axe.'],
['Le plan de récolement représente :',['L\'ouvrage prévu avant travaux','L\'ouvrage tel qu\'il a été réellement exécuté','Le planning du chantier','Le terrain avant travaux'],1,'Il est établi à la fin des travaux.'],
['Sur un plan au 1/5 000, une distance de 10,4 cm représente :',['52 m','520 m','5 200 m','104 m'],1,'10,4 × 5 000 = 52 000 cm = 520 m.'],
['Sur un plan au 1/100, un mur de 4,5 cm mesure en réalité :',['0,45 m','4,5 m','45 m','9 m'],1,'1 cm = 1 m.'],
['« 4 HA 12 » signifie :',['4 barres lisses de 12 cm','4 barres à haute adhérence de 12 mm','12 barres de 4 mm','Un espacement de 12 cm'],1,'HA : haute adhérence, diamètre en mm.'],
['Le plan qui donne les dimensions des poutres et des dalles d\'un plancher est :',['Le plan de coffrage','Le plan de masse','Le plan de situation','La façade'],0,'Il décrit les formes du béton.'],
['Une carte à petite échelle couvre :',['Une petite surface avec beaucoup de détails','Une grande surface avec peu de détails','Uniquement les bâtiments','Uniquement les altitudes'],1,'Question du sujet MEF 2023 (option topographie).'],
['Les trois éléments géométriques qui définissent une route sont :',['Tracé en plan, profil en long, profil en travers','Façade, coupe, plan de masse','Chaussée, trottoir, bordure','Déblai, remblai, talus'],0,'QCM Intérieur 2013.'],
['Dans un plan de plancher, la notation 16+4 désigne :',['Un poteau de 16 × 4','Des corps creux de 16 cm et une dalle de compression de 4 cm','16 poutrelles et 4 poutres','Une pente de 16 %'],1,'Épaisseur totale 20 cm.']
]},
{id:'go9',tag:'B',titre:'Topographie de base',resume:'Nivellement, instruments, implantation, pentes et courbes de niveau.',
lecons:[
{t:'Instruments et nivellement',h:`
<ul><li><b>Planimétrie</b> : position des points en plan (X, Y). <b>Altimétrie</b> : altitudes (Z).</li></ul>
<table><tr><th>Instrument</th><th>Mesure</th></tr>
<tr><td><b>Niveau</b> (de chantier, automatique) + mire</td><td>Dénivelées uniquement (altimétrie)</td></tr>
<tr><td><b>Théodolite</b></td><td>Angles horizontaux et verticaux</td></tr>
<tr><td><b>Tachéomètre / station totale</b></td><td>Angles <b>et</b> distances</td></tr>
<tr><td><b>GPS / GNSS</b></td><td>Coordonnées par satellites (GPS américain, GLONASS russe, Galileo européen)</td></tr>
<tr><td>Ruban, distancemètre</td><td>Distances</td></tr></table>
<p>La <b>mise en station</b> consiste à rendre l'axe principal de l'appareil vertical, à l'aplomb du point de station.</p>
<h3>Nivellement direct (géométrique)</h3>
<p>C'est la méthode la plus précise. On vise une mire posée sur le point connu (lecture <b>arrière</b>) puis sur le point cherché (lecture <b>avant</b>).</p>
<div class="box f">Dénivelée = lecture arrière − lecture avant<br>Altitude de B = altitude de A + lecture arrière sur A − lecture avant sur B</div>
<p>Exemple : altitude de A = 100,000 m ; lecture arrière 1,850 ; lecture avant 0,650. Dénivelée = +1,200 m, donc B est à 101,200 m. Si la lecture avant est plus grande que la lecture arrière, B est plus bas.</p>
<h3>Angles</h3>
<div class="box f">Tour complet = 360° = 400 grades · angle droit = 90° = 100 grades</div>
<ul><li><b>Gisement</b> : angle entre le nord (axe des Y) et une direction, compté dans le sens des aiguilles d'une montre.</li><li>Les altitudes sont rapportées au <b>géoïde</b> (niveau moyen des mers) ; au Maroc, système <b>NGM</b> et projection <b>Lambert</b> (conforme : elle conserve les angles).</li></ul>`},
{t:'Implantation, pentes et courbes de niveau',h:`
<h3>Pente</h3>
<div class="box f">Pente (%) = dénivelée / distance horizontale × 100</div>
<p>Exemple : 0,60 m de dénivelée sur 30 m → 2 %. Un talus « à 2/3 » monte de 2 pour 3 à l'horizontale : tangente = 0,667, soit environ 34°. Le <b>dévers</b> est la pente transversale d'une chaussée, qui évacue l'eau.</p>
<h3>Courbes de niveau</h3>
<ul><li>Lignes reliant les points de même altitude. <b>Équidistance</b> : dénivelée constante entre deux courbes.</li><li>Courbes serrées = pente forte ; courbes espacées = pente douce.</li><li>Courbes <b>maîtresses</b> (trait fort, cotées), normales et intercalaires.</li></ul>
<h3>Implantation d'un bâtiment</h3>
<ol><li>Retrouver les bornes et le repère de nivellement.</li><li>Implanter un axe de base par alignement ou par coordonnées.</li><li>Tracer les perpendiculaires : équerre optique, théodolite ou règle <b>3-4-5</b> (un triangle de côtés 3, 4 et 5 est rectangle).</li><li>Contrôler les <b>diagonales</b> : elles doivent être égales pour un rectangle.</li><li>Reporter les axes sur des <b>chaises d'implantation</b> placées hors de l'emprise des fouilles.</li><li>Reporter le niveau de référence (trait de niveau à + 1,00 m).</li></ol>
<h3>Cubatures</h3>
<p>Volume de terrassement entre deux profils en travers : moyenne des deux surfaces × distance entre profils.</p>
<div class="box f">V = (S1 + S2) / 2 × d</div>
<h3>Foncier (vu dans le sujet MEF 2023)</h3>
<ul><li><b>Bornage</b> : fixation des limites d'une propriété ; il donne lieu à un procès-verbal.</li><li><b>Lotissement</b> : division en lots destinés à la construction (loi 25-90). <b>Morcellement</b> : division en lots non destinés à la construction.</li></ul>`}
],
quiz:[
['Un niveau de chantier permet :',['De mesurer des angles horizontaux','D\'effectuer des relevés en altimétrie uniquement','De mesurer des distances par satellite','De mesurer la résistance du sol'],1,'Il mesure des dénivelées.'],
['Altitude de A : 50,00 m. Lecture arrière sur A : 1,50. Lecture avant sur B : 0,80. Altitude de B :',['49,30 m','50,70 m','52,30 m','50,00 m'],1,'50,00 + 1,50 − 0,80 = 50,70 m.'],
['L\'instrument qui mesure à la fois les angles et les distances est :',['Le niveau','Le théodolite','Le tachéomètre (station totale)','La mire'],2,'Le théodolite seul mesure les angles.'],
['Une dénivelée de 1,5 m sur 50 m correspond à une pente de :',['1,5 %','3 %','5 %','30 %'],1,'1,5 / 50 = 0,03.'],
['Un angle droit vaut :',['90 grades','100 grades','200 grades','400 grades'],1,'Le tour complet vaut 400 grades.'],
['La méthode de nivellement la plus précise est :',['Le nivellement géométrique direct','Le nivellement trigonométrique','Le nivellement barométrique','L\'estimation à vue'],0,'Sujet MEF 2023, option topographie.'],
['Des courbes de niveau très serrées indiquent :',['Un terrain plat','Une pente forte','Un plan d\'eau','Une route'],1,'Plus elles sont proches, plus la pente est raide.'],
['Pour vérifier qu\'un rectangle implanté est bien d\'équerre, on contrôle :',['Que les deux diagonales sont égales','Que les côtés sont pairs','L\'altitude des angles','La couleur des piquets'],0,'On peut aussi utiliser la règle 3-4-5.'],
['Le système GPS est d\'origine :',['Russe','Européenne','Américaine','Chinoise'],2,'GLONASS est russe, Galileo européen.'],
['La surface de référence des altitudes est :',['L\'ellipsoïde','Le géoïde','Le plan Lambert','L\'équateur'],1,'Le géoïde coïncide avec le niveau moyen des mers.']
]},
{id:'go10',tag:'B',titre:'Organisation, planification, qualité et sécurité de chantier',resume:'Les intervenants, le planning, le plan d\'assurance qualité, les réceptions et la sécurité.',
lecons:[
{t:'Les intervenants et les documents',h:`
<table><tr><th>Intervenant</th><th>Rôle</th></tr>
<tr><td><b>Maître d'ouvrage (MO)</b></td><td>Celui pour qui l'ouvrage est construit : il définit le besoin, finance, passe les marchés, réceptionne.</td></tr>
<tr><td><b>Maître d'œuvre (MOE)</b></td><td>Conçoit et dirige l'exécution pour le compte du maître d'ouvrage : architecte et bureaux d'études.</td></tr>
<tr><td><b>Architecte</b></td><td>Conception architecturale, autorisation de construire, suivi de conformité.</td></tr>
<tr><td><b>Bureau d'études techniques (BET)</b></td><td>Plans de béton armé, lots techniques, métrés.</td></tr>
<tr><td><b>Bureau de contrôle</b></td><td>Vérifie la solidité et la sécurité (plans et exécution).</td></tr>
<tr><td><b>Laboratoire</b></td><td>Étude de sol, réception des fonds de fouille, essais sur béton et matériaux.</td></tr>
<tr><td><b>Topographe</b></td><td>Levés, implantation, récolement.</td></tr>
<tr><td><b>Entrepreneur</b></td><td>Exécute les travaux selon le marché.</td></tr>
<tr><td><b>Sous-traitant</b></td><td>Exécute une partie des travaux pour le compte de l'entrepreneur titulaire, qui reste responsable. La <b>sous-traitance</b> est ce contrat.</td></tr>
<tr><td><b>OPC</b></td><td>Ordonnancement, pilotage et coordination : planning et coordination des entreprises.</td></tr></table>
<h3>Documents de chantier</h3>
<ul><li><b>Cahier de chantier</b> : journal où l'on note chaque jour les travaux, les effectifs, les visites, les ordres. Il appartient au maître d'ouvrage.</li><li><b>Procès-verbaux</b> de réunion de chantier, de réception des fouilles, de ferraillage avant coulage.</li><li><b>Ordres de service</b>, attachements, situations et décomptes.</li><li><b>Plan d'installation de chantier (PIC)</b> : clôture, accès, grue, bureaux, stockages, réseaux provisoires.</li></ul>
<h3>Les réceptions</h3>
<ul><li><b>Réception provisoire</b> : à l'achèvement des travaux ; on constate, on note les réserves ; elle fait courir le <b>délai de garantie</b> (12 mois en général).</li><li><b>Réception définitive</b> : à la fin du délai de garantie, après levée des réserves ; elle libère les cautions.</li><li>Ensuite court la <b>responsabilité décennale</b> (10 ans) sur la solidité de l'ouvrage.</li></ul>
<h3>Types de grues</h3>
<p>Grue à tour (fixe ou sur rails), grue à montage rapide (auto-montante), grue mobile automotrice sur pneus, grue sur chenilles, camion-grue, portique.</p>`},
{t:'Planification',h:`
<p>Un <b>projet</b> est temporaire : il a un début et une fin. On le pilote avec le triangle <b>qualité – coût – délai</b>.</p>
<h3>Outils</h3>
<ul><li><b>Planning à barres (Gantt)</b> : une barre par tâche sur un calendrier.</li><li><b>Réseau PERT</b> : enchaînement logique des tâches, calcul des dates au plus tôt et au plus tard.</li><li><b>MS Project</b>, Primavera : logiciels de <b>planification</b>.</li></ul>
<h3>Vocabulaire</h3>
<table><tr><th>Terme</th><th>Définition</th></tr>
<tr><td>Marge</td><td>Retard qu'une tâche peut prendre sans retarder la fin du projet</td></tr>
<tr><td><b>Tâche critique</b></td><td>Tâche dont la <b>marge est nulle</b></td></tr>
<tr><td>Chemin critique</td><td>Suite des tâches critiques ; sa durée est la durée du projet</td></tr>
<tr><td>Durée</td><td>Temps calendaire de la tâche</td></tr>
<tr><td>Charge</td><td>Quantité de travail (en jours-homme)</td></tr></table>
<div class="box f">Durée = quantité à réaliser / (rendement × effectif)<br>Exemple : 120 m² de coffrage, 1 équipe de 3 qui fait 20 m² par jour → 6 jours</div>
<h3>Estimer un délai de travaux</h3>
<p>Données à prendre en compte : quantités d'ouvrages, rendements et effectifs, matériel disponible (grue, coffrages), enchaînement des tâches, délais de séchage et de décoffrage, délais d'approvisionnement et d'études, intempéries et jours fériés, contraintes du site, phasage imposé.</p>
<h3>Objectif SMART</h3>
<p>Spécifique, mesurable, atteignable, réaliste, temporellement défini.</p>`},
{t:'Qualité et sécurité',h:`
<h3>La qualité</h3>
<ul><li><b>Plan d'assurance qualité (PAQ)</b> : document de l'entreprise qui décrit l'organisation, les procédures d'exécution et les contrôles.</li><li><b>Point critique</b> : étape à surveiller ; l'entreprise informe le contrôle et poursuit.</li><li><b>Point d'arrêt</b> : étape où les travaux <b>ne peuvent pas continuer</b> sans l'accord formel du maître d'œuvre ou du contrôleur (réception du ferraillage avant coulage, fond de fouille). Il est donc <b>plus contraignant</b> que le point critique.</li><li><b>Contrôle interne</b> (autocontrôle de l'entreprise) et <b>contrôle externe</b> (maître d'œuvre, laboratoire, bureau de contrôle).</li><li><b>Non-conformité</b> : écart constaté ; on la traite par une fiche et une action corrective.</li></ul>
<h3>Qualité pendant la préparation du chantier</h3>
<p>Analyser les pièces du marché, repérer les <b>interfaces à risque</b> entre lots (réservations, étanchéité-maçonnerie, structure-fluides), établir le PAQ, les plans d'exécution et le planning, choisir fournisseurs et sous-traitants, prévoir les essais de convenance, organiser les réunions de synthèse.</p>
<h3>La sécurité</h3>
<ul><li><b>Protections collectives</b> (prioritaires) : garde-corps (environ 1 m de haut, avec lisse intermédiaire et plinthe), filets, blindage des fouilles (au-delà de 1,30 m de profondeur), balisage, platelages.</li><li><b>Équipements de protection individuelle (EPI)</b> : casque, chaussures de sécurité, gants, lunettes, harnais, gilet.</li><li>Échafaudages stables, ancrés, avec planchers complets ; vérification des engins de levage ; interdiction de stationner sous les charges.</li><li>Installation électrique protégée (disjoncteur différentiel), signalisation, trousse de secours, registre des accidents.</li><li>Clôture du chantier et protection des tiers.</li></ul>
<p>Au Maroc, le Code du travail (loi 65-99) impose à l'employeur d'assurer l'hygiène et la sécurité ; l'accident du travail doit être déclaré.</p>`}
],
quiz:[
['Le maître d\'ouvrage est :',['L\'entreprise qui exécute','La personne pour le compte de laquelle l\'ouvrage est construit','Le chef de chantier','Le laboratoire'],1,'Il définit le besoin, finance et réceptionne.'],
['Le maître d\'œuvre :',['Finance le projet','Conçoit le projet et dirige l\'exécution des travaux pour le maître d\'ouvrage','Fournit le béton','Délivre le permis'],1,'Architecte et bureaux d\'études.'],
['En planification, une tâche critique est :',['Une tâche à marge nulle','Une tâche dangereuse','Une tâche que l\'on réalise en priorité','La tâche la plus longue'],0,'Tout retard sur elle retarde le projet.'],
['MS Project est un logiciel de :',['Métré','Planification','Calcul de béton armé','Dessin'],1,'QCM Intérieur 2023.'],
['Dans un plan d\'assurance qualité, un point d\'arrêt est plus contraignant qu\'un point critique :',['Vrai','Faux'],0,'On ne continue qu\'après accord formel du contrôle.'],
['La réception provisoire :',['Libère définitivement l\'entreprise','Fait courir le délai de garantie','Se fait avant le début des travaux','Remplace l\'attachement'],1,'La réception définitive intervient à la fin de ce délai.'],
['Lequel de ces équipements est une protection collective ?',['Le casque','Le harnais','Le garde-corps','Les gants'],2,'Les protections collectives passent avant les EPI.'],
['Le triangle d\'or de la gestion de projet réunit :',['Qualité, coût, délai','Béton, acier, coffrage','Plan, coupe, façade','Étude, travaux, réception'],0,'QCM Intérieur 2013.'],
['Un acompte est :',['Un paiement sans contrepartie avant travaux','Un paiement partiel pour des travaux déjà exécutés','Une pénalité','Une caution'],1,'Le paiement avant exécution est une avance.'],
['120 m³ de béton à couler, 20 m³ par jour : la tâche dure :',['4 jours','6 jours','10 jours','24 jours'],1,'120 / 20 = 6 jours.'],
['Le sous-traitant est lié par contrat :',['Au maître d\'ouvrage directement','À l\'entrepreneur titulaire','Au laboratoire','À la commune'],1,'Le titulaire reste responsable devant le maître d\'ouvrage.'],
['Les deux types de réception d\'un bâtiment sont :',['Provisoire et définitive','Partielle et annuelle','Interne et externe','Technique et fiscale'],0,'Question du concours de 2018.'],
['L\'OPC est une mission de :',['Calcul des structures','Ordonnancement, pilotage et coordination','Contrôle des comptes','Opération de pompage du chantier'],1,'Sujet MEF bâtiment 2019.'],
['La durée de la garantie décennale est de :',['1 an','2 ans','5 ans','10 ans'],3,'Elle porte sur la solidité de l\'ouvrage.']
]},
{id:'go11',tag:'B',titre:'Marchés publics de travaux',resume:'Le thème où un technicien des Finances est attendu : passation, pièces, cautions, exécution, paiement.',
lecons:[
{t:'Passation : textes, modes et pièces',h:`
<h3>Les textes</h3>
<ul><li><b>Décret n° 2-22-431 du 8 mars 2023</b> relatif aux marchés publics, <b>entré en vigueur le 1er septembre 2023</b>. Il remplace le décret n° 2-12-349 du 20 mars 2013.</li><li><b>CCAG-T</b> (décret n° 2-14-394 de 2016) : cahier des clauses administratives générales applicables aux marchés de <b>travaux</b>.</li><li><b>CCAG-EMO</b> : clauses générales des marchés de <b>services</b> portant sur les <b>études et la maîtrise d'œuvre</b>.</li></ul>
<h3>Principes</h3>
<p>Liberté d'accès à la commande publique, égalité de traitement des concurrents, transparence, garantie des droits des concurrents, recours à la concurrence.</p>
<h3>Trois types de marchés</h3>
<ul><li><b>Travaux</b> : construction, reconstruction, entretien d'un ouvrage.</li><li><b>Fournitures</b> : achat ou location de produits et matériels.</li><li><b>Services</b> : prestations (études, gardiennage, nettoyage, maintenance).</li></ul>
<h3>Modes de passation</h3>
<ul><li><b>Appel d'offres</b> ouvert (tout concurrent peut soumissionner), restreint, ou avec présélection : c'est la règle.</li><li><b>Concours</b> : sur programme, pour des prestations de conception.</li><li><b>Procédure négociée</b> : cas limités par le décret.</li><li><b>Bons de commande</b> : petits achats, dans la limite d'un plafond annuel par nature de prestation (porté à 500 000 DH TTC par le décret de 2023).</li><li><b>Consultation architecturale</b> pour le choix de l'architecte.</li></ul>
<h3>Les pièces</h3>
<table><tr><th>Pièce</th><th>Contenu</th></tr>
<tr><td><b>Règlement de consultation (RC)</b></td><td>Règles du jeu : conditions de participation, critères de jugement, cautionnement provisoire</td></tr>
<tr><td><b>CPS</b> – cahier des prescriptions spéciales</td><td>Clauses propres au marché : objet, délai, prix, pénalités, spécifications techniques</td></tr>
<tr><td><b>CPC</b> – cahier des prescriptions communes</td><td>Dispositions techniques communes à une catégorie de travaux</td></tr>
<tr><td><b>CCAG</b></td><td>Clauses administratives générales</td></tr>
<tr><td>Acte d'engagement</td><td>Engagement signé du concurrent sur son prix</td></tr>
<tr><td>Bordereau des prix – détail estimatif</td><td>Prix unitaires et quantités</td></tr></table>
<p>Le concurrent remet un dossier <b>administratif</b>, un dossier <b>technique</b> et une <b>offre financière</b> (et parfois une offre technique). Les dépôts se font sur le <b>portail des marchés publics</b>.</p>
<div class="box w">Jugement des offres : sous le décret de 2013, une offre supérieure de plus de 20 % à l'estimation du maître d'ouvrage est dite <b>excessive</b> et écartée. Le décret de 2023 a introduit, pour les travaux, un <b>prix de référence</b> calculé à partir de l'estimation et des offres. Relis ces articles dans le texte officiel avant le concours.</div>`},
{t:'Exécution, garanties et paiement',h:`
<h3>Les garanties financières</h3>
<table><tr><th>Garantie</th><th>Montant</th><th>Rôle</th></tr>
<tr><td><b>Cautionnement provisoire</b></td><td>Fixé par le maître d'ouvrage dans le règlement de consultation</td><td>Garantit le sérieux de l'offre ; restitué aux concurrents non retenus</td></tr>
<tr><td><b>Cautionnement définitif</b></td><td><b>3 % du montant initial du marché</b></td><td>Garantit la bonne exécution ; restitué à la réception définitive</td></tr>
<tr><td><b>Retenue de garantie</b></td><td><b>10 % de chaque acompte</b>, plafonnée à <b>7 %</b> du montant initial</td><td>Garantit la levée des réserves ; peut être remplacée par une caution bancaire</td></tr></table>
<h3>Le déroulement</h3>
<ol><li>Approbation et notification du marché.</li><li><b>Ordre de service</b> de commencer : il fait partir le <b>délai d'exécution</b>.</li><li>Exécution, avec <b>attachements</b> contradictoires.</li><li><b>Décomptes provisoires</b> → paiement d'<b>acomptes</b>.</li><li><b>Réception provisoire</b> → début du <b>délai de garantie</b> (12 mois sauf stipulation contraire).</li><li><b>Décompte général et définitif</b>.</li><li><b>Réception définitive</b> → restitution du cautionnement définitif et de la retenue de garantie.</li></ol>
<h3>À distinguer</h3>
<ul><li><b>Avance</b> : somme versée <b>avant</b> l'exécution, remboursée par retenues. <b>Acompte</b> : paiement de prestations <b>déjà exécutées</b>.</li><li><b>Avenant</b> : acte qui modifie le marché. <b>Ordre de service</b> : instruction écrite du maître d'ouvrage.</li><li><b>Prix ferme</b> et <b>prix révisable</b> (formule de révision).</li><li><b>Sous-traitance</b> : autorisée dans la limite de 50 % du montant, hors lot principal ; le titulaire reste responsable.</li></ul>
<h3>Pénalités de retard</h3>
<p>Fixées par le CPS, en général une fraction pour mille du montant par jour de retard. Elles sont plafonnées : <b>8 % du montant initial du marché selon le CCAG-Travaux de 2016</b> ; l'ancien CCAG-T de 2000 retenait 10 %.</p>
<div class="box w">Certains QCM anciens attendent encore 10 %. Si les deux valeurs sont proposées, retiens le texte en vigueur (8 %), et vérifie l'article correspondant du CCAG-T avant le concours.</div>
<h3>Paiement</h3>
<p>L'<b>ordonnateur</b> engage, liquide et ordonnance la dépense ; le <b>comptable public</b> contrôle et paie. Délai de paiement : 60 jours ; au-delà, l'entreprise a droit à des <b>intérêts moratoires</b>. Le marché peut être donné en garantie à une banque : c'est le <b>nantissement</b>.</p>`}
],
quiz:[
['Le décret n° 2-22-431 relatif aux marchés publics est entré en vigueur le :',['1er janvier 2014','9 mars 2023','1er septembre 2023','1er janvier 2024'],2,'Publié en mars 2023, applicable au 1er septembre 2023 (sujet MEF 2023).'],
['Le cautionnement définitif est fixé à :',['1 % du montant initial du marché','3 % du montant initial du marché','7 % du montant initial du marché','10 % du montant initial du marché'],1,'QCM Intérieur 2023.'],
['La retenue de garantie est prélevée à raison de :',['10 % de chaque acompte, plafonnée à 7 % du montant du marché','3 % de chaque acompte','20 % du dernier décompte','1 % par mois'],0,'Elle est restituée à la réception définitive.'],
['Le CCAG-EMO s\'applique aux marchés :',['De travaux','D\'études et de maîtrise d\'œuvre','De fournitures de bureau','De transport'],1,'Les travaux relèvent du CCAG-T.'],
['Le cautionnement provisoire est fixé par :',['Le CCAG-T à 3 %','Le maître d\'ouvrage dans le règlement de consultation','L\'entreprise','La banque'],1,'Il garantit le sérieux de l\'offre.'],
['Un marché de construction d\'une école est un marché de :',['Services','Fournitures','Travaux','Études'],2,'Les marchés se classent en travaux, fournitures et services.'],
['Le CPS est :',['Le cahier des prescriptions spéciales, propre à chaque marché','Le certificat de paiement des salaires','Le contrôle des prix de soumission','Le cahier des plans de structure'],0,'Il fixe les clauses particulières du marché.'],
['Le délai d\'exécution commence à courir à partir de :',['L\'ouverture des plis','L\'ordre de service de commencer les travaux','La réception provisoire','La publication de l\'avis'],1,'L\'ordre de service est notifié par écrit.'],
['Estimation du maître d\'ouvrage : 1 000 000 DH. Sous le décret de 2013, une offre est excessive à partir de plus de :',['1 050 000 DH','1 100 000 DH','1 200 000 DH','1 500 000 DH'],2,'Plus de 20 % au-dessus de l\'estimation.'],
['Selon le CCAG-Travaux de 2016, les pénalités de retard sont plafonnées à :',['3 % du montant initial','8 % du montant initial','25 % du montant initial','Elles ne sont pas plafonnées'],1,'L\'ancien CCAG-T de 2000 prévoyait 10 %.'],
['Le document qui modifie un marché en cours est :',['L\'attachement','L\'avenant','Le bordereau','Le PV de réception'],1,'Il est signé par les deux parties.'],
['Qui paie les dépenses publiques ?',['L\'ordonnateur','Le comptable public','L\'architecte','Le président du jury'],1,'Séparation de l\'ordonnateur et du comptable.'],
['Le mode de passation de droit commun est :',['Le bon de commande','L\'appel d\'offres','La procédure négociée','Le gré à gré'],1,'Les autres modes sont des exceptions encadrées.'],
['Le cautionnement définitif est restitué :',['À la signature du marché','À la réception provisoire','À la réception définitive','Jamais'],2,'Après le délai de garantie et la levée des réserves.']
]},
{id:'go12',tag:'B',titre:'Routes, assainissement et réseaux (VRD)',resume:'Notions voisines qui reviennent dans tous les QCM de technicien génie civil.',
lecons:[
{t:'La route',h:`
<h3>Les couches d'une chaussée, de haut en bas</h3>
<ol><li><b>Couche de surface</b> : couche de roulement (et couche de liaison).</li><li><b>Couche de base</b>.</li><li><b>Couche de fondation</b>.</li><li><b>Couche de forme</b> (si besoin), sur le <b>sol support</b> ; la partie supérieure des terrassements est la plateforme.</li></ol>
<p>Base + fondation forment le <b>corps de chaussée</b> (assise).</p>
<h3>Sigles du catalogue marocain</h3>
<table><tr><th>Sigle</th><th>Signification</th><th>Emploi</th></tr>
<tr><td>GNF</td><td>Grave non traitée pour couche de <b>fondation</b></td><td>Fondation</td></tr>
<tr><td>GNA, GNB</td><td>Graves non traitées de type A et B</td><td>Couche de <b>base</b></td></tr>
<tr><td>GBB</td><td>Grave bitume (grave traitée au bitume)</td><td>Base des chaussées à fort trafic</td></tr>
<tr><td>EB / BB</td><td>Enrobé bitumineux, béton bitumineux</td><td>Roulement</td></tr>
<tr><td>ECF</td><td>Enrobé coulé à froid</td><td>Entretien de surface</td></tr>
<tr><td>RS</td><td>Revêtement superficiel (enduit)</td><td>Roulement des routes à trafic modéré</td></tr>
<tr><td>MS</td><td>Matériau sélectionné</td><td>Couche de forme, accotements</td></tr></table>
<ul><li><b>Chaussée souple</b> : couches granulaires et bitumineuses, qui se déforment et répartissent la charge. <b>Chaussée rigide</b> : dalle en béton de ciment.</li></ul>
<h3>Géométrie</h3>
<ul><li><b>Emprise</b> : partie du terrain affectée à la route et à ses dépendances. <b>Assiette</b> : surface réellement occupée (talus compris). <b>Plateforme</b> : largeur qui comprend la chaussée et les accotements (et trottoirs).</li><li>Profil en travers <b>en déblai</b> (route en dessous du terrain naturel), <b>en remblai</b> (au-dessus), <b>mixte</b>.</li><li><b>Dévers</b> : pente transversale. <b>Accotement</b> : bande latérale.</li></ul>
<h3>Carrefours</h3>
<p>En croix, en T, en Y, giratoire, à feux ; dénivelé (échangeur).</p>
<h3>Dégradations</h3>
<table><tr><th>Famille</th><th>Exemples</th></tr><tr><td>Déformations</td><td>Orniérage (dans les traces de roues), affaissement, flache, bourrelet</td></tr><tr><td>Fissurations</td><td>Longitudinales, transversales, faïençage</td></tr><tr><td>Arrachements</td><td>Nids-de-poule, pelade, plumage, désenrobage</td></tr><tr><td>Remontées de matériaux</td><td>Ressuage du bitume, remontée de fines</td></tr></table>`},
{t:'Assainissement et réseaux',h:`
<p><b>VRD</b> : voirie et réseaux divers.</p>
<h3>Systèmes d'assainissement</h3>
<ul><li><b>Collectif</b> : les eaux usées rejoignent un réseau public puis une station d'épuration. Zones urbaines denses.</li><li><b>Individuel (autonome)</b> : traitement sur la parcelle, par <b>fosse septique</b> suivie d'un épandage ou d'un puits filtrant. Zones sans réseau, habitat dispersé.</li></ul>
<ul><li><b>Réseau unitaire</b> : eaux usées et eaux pluviales dans la même canalisation.</li><li><b>Réseau séparatif</b> : eaux usées et eaux pluviales dans <b>deux canalisations distinctes</b>.</li><li>Pseudo-séparatif : une partie des eaux pluviales (toitures) va avec les eaux usées.</li></ul>
<h3>Ouvrages</h3>
<ul><li><b>Regard de visite</b> : accessible par un tampon, pour inspecter et curer ; à chaque changement de direction, de pente ou de diamètre.</li><li><b>Regard borgne</b> : regard fermé, sans tampon apparent, non visitable directement.</li><li><b>Avaloir, bouche d'égout</b> : recueillent les eaux pluviales de la chaussée. <b>Regard de branchement</b>.</li></ul>
<div class="box f">Débit : Q = S × V (section mouillée × vitesse)<br>Si la section diminue, la vitesse augmente et le débit ne change pas.</div>
<p>L'écoulement est <b>gravitaire</b> : il faut une pente minimale (de l'ordre de 0,5 %) pour l'autocurage.</p>
<h3>Réseaux dans une même tranchée</h3>
<p>Du moins profond au plus profond, l'ordre généralement retenu : <b>fibre optique / télécom → électricité → eau potable → eaux pluviales → eaux usées</b>. L'eau potable est toujours au-dessus des eaux usées, pour éviter toute contamination.</p>
<h3>Grillages avertisseurs</h3>
<table><tr><th>Couleur</th><th>Réseau</th></tr><tr><td>Bleu</td><td>Eau potable</td></tr><tr><td>Rouge</td><td>Électricité</td></tr><tr><td>Vert</td><td>Télécommunications</td></tr><tr><td>Marron</td><td>Assainissement</td></tr><tr><td>Jaune</td><td>Gaz</td></tr></table>
<h3>Urbanisme</h3>
<ul><li>Loi <b>12-90</b> relative à l'urbanisme ; loi <b>25-90</b> relative aux lotissements et morcellements ; loi 66-12 sur le contrôle des infractions.</li><li>L'<b>autorisation de construire</b> est délivrée par le <b>président du conseil communal</b>, après avis de l'agence urbaine.</li><li>Documents : schéma directeur (SDAU), <b>plan d'aménagement</b>, plan de zonage, plan de développement des agglomérations rurales.</li></ul>`}
],
quiz:[
['Une grave non traitée de type GNF est utilisée en :',['Couche de fondation','Couche de roulement','Couche de base uniquement','Trottoir'],0,'GNA et GNB sont destinées à la couche de base.'],
['Classer du haut vers le bas : base, fondation, forme, surface.',['Surface, base, fondation, forme','Forme, fondation, base, surface','Surface, fondation, base, forme','Base, surface, forme, fondation'],0,'La couche de forme repose sur le sol support.'],
['Dans un réseau séparatif, s\'écoulent séparément :',['Les eaux potables et les eaux pluviales','Les eaux usées et les eaux pluviales','L\'eau et le gaz','Les eaux chaudes et froides'],1,'Dans un réseau unitaire elles sont mélangées.'],
['Le sigle ECF désigne :',['Un enrobé coulé à froid','Une étude de contrôle des fondations','Un essai de compression final','Un élément de chaussée fondée'],0,'Technique d\'entretien de surface.'],
['L\'emprise d\'une voie est :',['La largeur de la chaussée seule','La partie du terrain affectée à la voie et à ses dépendances','La couche de roulement','Le dévers'],1,'La plateforme comprend chaussée et accotements.'],
['L\'orniérage est :',['Une fissure transversale','Une déformation permanente dans les traces de roues','Un arrachement de gravillons','Une remontée de bitume'],1,'C\'est une déformation.'],
['Si la section d\'une conduite diminue, à débit constant :',['La vitesse augmente','La vitesse diminue','Le débit augmente','Le débit s\'annule'],0,'Q = S × V.'],
['Le grillage avertisseur bleu signale :',['L\'électricité','Le gaz','L\'eau potable','Les télécommunications'],2,'Rouge : électricité ; jaune : gaz ; vert : télécom.'],
['L\'autorisation de construire est délivrée par :',['Le gouverneur','Le président du conseil communal','L\'architecte','Le ministre de l\'Habitat'],1,'Après avis de l\'agence urbaine (loi 12-90).'],
['La fosse septique relève de l\'assainissement :',['Collectif','Individuel','Pluvial','Industriel'],1,'Elle traite les eaux sur la parcelle.'],
['Une chaussée rigide est constituée :',['D\'une dalle en béton de ciment','De couches de sable','D\'enrobé coulé à froid seulement','De pavés de bois'],0,'La chaussée souple est bitumineuse.'],
['Un profil en travers mixte est :',['Entièrement en déblai','Entièrement en remblai','En partie en déblai et en partie en remblai','Sans talus'],2,'Cas des routes à flanc de coteau.'],
['Dans une tranchée commune, le réseau placé le plus profond est en général :',['La fibre optique','L\'électricité','L\'eau potable','Les eaux usées'],3,'L\'eau potable reste au-dessus des eaux usées.'],
['VRD signifie :',['Voirie et réseaux divers','Vérification des réseaux de distribution','Voie rapide départementale','Volume de remblai et déblai'],0,'QCM Intérieur 2013.']
]}
);})();
