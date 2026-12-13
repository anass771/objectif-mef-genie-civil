/* Six modules ajoutés d'après le programme officiel TS Gros Œuvres (OFPPT) : M13, M14, M15, M16, M17, M09.
   Synthèses rédigées pour le concours, pas les supports officiels. */
(function(){var GO=P.parcours.filter(function(p){return p.id==="go";})[0];if(!GO)return;
var NV=[
{id:"go13",tag:"B",titre:"Étude de prix et budget prévisionnel (M13)",resume:"Module officiel M13, 140 h. Construire un prix de vente à partir du déboursé sec, puis suivre le budget du chantier.",
lecons:[
{t:"Du déboursé sec au prix de vente",h:`
<p>L'étude de prix répond à une question : <b>à quel prix vendre un ouvrage pour couvrir toutes les dépenses et dégager un bénéfice ?</b></p>
<h3>Les étages du prix</h3>
<table><tr><th>Étage</th><th>Contenu</th></tr>
<tr><td><b>Déboursé sec (DS)</b></td><td>Dépenses directement liées à l'ouvrage élémentaire : <b>matériaux</b> rendus chantier (pertes comprises), <b>main-d'œuvre</b> de production, <b>matériel</b> affecté à la tâche</td></tr>
<tr><td><b>Frais de chantier (FC)</b></td><td>Dépenses du chantier non affectables à un ouvrage précis : encadrement, installation, grue, clôture, eau, électricité, gardiennage</td></tr>
<tr><td>Coût de production</td><td>DS + FC</td></tr>
<tr><td><b>Frais généraux (FG)</b></td><td>Dépenses de l'entreprise : siège, direction, comptabilité, assurances, frais financiers</td></tr>
<tr><td><b>Coût de revient (CR)</b></td><td>DS + FC + FG</td></tr>
<tr><td><b>Bénéfice et aléas (B)</b></td><td>Marge prévue</td></tr>
<tr><td><b>Prix de vente HT (PV)</b></td><td>CR + B</td></tr></table>
<div class="box f">K = PV HT / DS · PV HT = DS × K · PV TTC = PV HT × 1,20</div>
<h3>Calculer un déboursé de main-d'œuvre</h3>
<ul><li><b>Temps unitaire (TU)</b> : temps nécessaire pour exécuter une unité d'ouvrage (heures par m³, par m²…).</li><li><b>Déboursé horaire</b> : salaire de l'heure, charges sociales comprises.</li></ul>
<div class="box f">Déboursé de main-d'œuvre = quantité × temps unitaire × déboursé horaire<br>Rendement = 1 / temps unitaire</div>
<h3>Exemple : sous-détail de prix de 1 m³ de béton</h3>
<table><tr><th>Poste</th><th>Calcul</th><th>Montant</th></tr>
<tr><td>Ciment</td><td>350 kg × 1,40 DH</td><td>490 DH</td></tr>
<tr><td>Sable</td><td>0,4 m³ × 150 DH</td><td>60 DH</td></tr>
<tr><td>Gravette</td><td>0,8 m³ × 150 DH</td><td>120 DH</td></tr>
<tr><td>Main-d'œuvre</td><td>4 h × 20 DH</td><td>80 DH</td></tr>
<tr><td>Matériel (bétonnière, vibreur)</td><td></td><td>50 DH</td></tr>
<tr><td><b>Déboursé sec</b></td><td></td><td><b>800 DH</b></td></tr></table>
<p>Avec K = 1,30 : prix de vente HT = 1 040 DH ; TTC = 1 248 DH. Les prix unitaires de cet exemple sont fictifs : seule la méthode compte.</p>
<div class="box">Les quantités de matériaux tiennent compte des <b>pertes</b> (casse, chutes, coupes) : pour 100 m² de carrelage avec 5 % de pertes, on commande 105 m².</div>`},
{t:"Budget prévisionnel et suivi des dépenses",h:`
<h3>Le budget prévisionnel</h3>
<p>Une fois le marché obtenu, l'étude de prix est transformée en <b>budget</b> : la prévision des dépenses du chantier, poste par poste.</p>
<ul><li><b>Main-d'œuvre</b> : crédit d'heures = quantité × temps unitaire.</li><li><b>Matériaux</b> : quantités à commander et prix négociés.</li><li><b>Matériel</b> : durées de location ou d'immobilisation.</li><li><b>Sous-traitance</b> : montants des contrats.</li><li><b>Frais de chantier</b> : installation, encadrement, consommations.</li></ul>
<h3>Le suivi</h3>
<p>Chaque mois, on compare le <b>prévu</b> et le <b>réalisé</b>.</p>
<div class="box f">Écart = dépense réelle − dépense prévue (un écart positif est un dépassement)<br>Marge = prix de vente − coût de revient<br>Avancement (%) = travaux réalisés / travaux prévus × 100</div>
<ul><li>Si les heures consommées dépassent le crédit d'heures pour la quantité réalisée, le rendement est mauvais : on en cherche la cause (effectif, approvisionnement, matériel, intempéries).</li><li>La <b>situation de travaux</b> mensuelle chiffre ce qui a été réalisé ; elle sert à la facturation (décompte provisoire).</li><li>La <b>trésorerie</b> : l'entreprise paie salaires et fournisseurs avant d'être payée par le client. L'avance, les acomptes et le nantissement réduisent ce décalage.</li></ul>
<h3>Prix fermes et prix révisables</h3>
<p>Quand le marché est à prix révisables, le prix est actualisé par une formule fondée sur des index publiés, de la forme :</p>
<div class="box f">P = P0 × (partie fixe + partie variable × I / I0)</div>
<p>P0 est le prix initial, I0 l'index du mois de référence, I l'index du mois d'exécution.</p>
<h3>Exemple de suivi</h3>
<p>Prévu : 200 m² de coffrage à 1,5 h/m², soit 300 h. Réalisé : 200 m² en 340 h. Écart : + 40 h, soit un dépassement de 13 %.</p>`}
],
quiz:[
["Le déboursé sec comprend :",["Les matériaux, la main-d'œuvre de production et le matériel affecté à l'ouvrage","Les frais de siège","Le bénéfice","La TVA"],0,"Ce sont les dépenses directes."],
["Le salaire du chef de chantier et la location de la grue sont en général classés en :",["Frais de chantier","Déboursé sec de chaque ouvrage","Frais généraux","Bénéfice"],0,"Ils ne peuvent pas être affectés à un ouvrage élémentaire précis."],
["Le loyer du siège de l'entreprise relève :",["Des frais généraux","Des frais de chantier","Du déboursé sec","Des aléas"],0,"Dépenses de structure de l'entreprise."],
["Le coût de revient est égal à :",["Déboursé sec + frais de chantier + frais généraux","Déboursé sec + bénéfice","Prix de vente + TVA","Frais de chantier + bénéfice"],0,"On y ajoute le bénéfice pour obtenir le prix de vente HT."],
["Déboursé sec : 800 DH. Coefficient K = 1,25. Prix de vente HT :",["825 DH","1 000 DH","1 025 DH","1 250 DH"],1,"800 × 1,25."],
["Prix de vente HT : 1 300 DH. Déboursé sec : 1 000 DH. Le coefficient K vaut :",["0,77","1,03","1,30","300"],2,"PV / DS."],
["Le temps unitaire est :",["Le temps nécessaire pour exécuter une unité d'ouvrage","La durée totale du chantier","Le temps de pause","Le délai de paiement"],0,"Son inverse est le rendement."],
["50 m² de maçonnerie, temps unitaire 1,2 h/m², déboursé horaire 25 DH. Déboursé de main-d'œuvre :",["60 DH","1 250 DH","1 500 DH","3 000 DH"],2,"50 × 1,2 × 25."],
["Pour 200 m² de carrelage avec 5 % de pertes, on commande :",["195 m²","200 m²","205 m²","210 m²"],3,"200 × 1,05."],
["Crédit d'heures pour 120 m² de coffrage à 1,5 h/m² :",["80 h","120 h","180 h","240 h"],2,"Quantité × temps unitaire."],
["Dépense prévue : 80 000 DH. Dépense réelle : 92 000 DH. L'écart est :",["Un dépassement de 12 000 DH","Une économie de 12 000 DH","Nul","Un bénéfice de 92 000 DH"],0,"Réel moins prévu."],
["La marge d'un chantier est égale à :",["Prix de vente moins coût de revient","Déboursé sec moins frais généraux","TVA moins acomptes","Coût de revient moins déboursé sec"],0,"Elle est comparée au bénéfice prévu."],
["Dans une formule de révision des prix, I0 désigne :",["L'index du mois de référence","Le prix initial","Le montant de la TVA","Le délai d'exécution"],0,"P0 est le prix initial."],
["Le budget prévisionnel d'un chantier est établi :",["Après l'obtention du marché, à partir de l'étude de prix","Après la réception définitive","Par le maître d'ouvrage","Par le laboratoire"],0,"Il sert de référence au suivi des dépenses."]
]},
{id:"go14",tag:"B",titre:"Planification du chantier (M14)",resume:"Module officiel M14, 95 h. Découper en tâches, calculer les durées, tracer un Gantt, trouver le chemin critique.",
lecons:[
{t:"Tâches, durées, Gantt et PERT",h:`
<h3>La démarche</h3>
<ol><li><b>Découper</b> l'ouvrage en tâches (terrassement, fondations, poteaux du rez-de-chaussée…).</li><li><b>Quantifier</b> chaque tâche (avant-métré).</li><li><b>Calculer la durée</b>.</li><li>Fixer les <b>antériorités</b> : quelle tâche doit être finie avant qu'une autre commence.</li><li><b>Tracer</b> le planning et repérer le chemin critique.</li></ol>
<div class="box f">Durée (jours) = quantité × temps unitaire / (effectif × heures par jour)<br>Exemple : 160 m² × 1,5 h/m² = 240 h ; avec 4 ouvriers à 8 h par jour → 240 / 32 = 7,5 jours</div>
<h3>Le planning à barres (Gantt)</h3>
<p>Une ligne par tâche, une barre dont la longueur est la durée, sur une échelle de temps. Simple à lire, il sert au suivi : on y reporte l'avancement réel.</p>
<h3>Le réseau PERT</h3>
<p>Il montre les liaisons entre tâches et permet de calculer :</p>
<ul><li>la <b>date au plus tôt</b> : la tâche ne peut pas commencer avant ;</li><li>la <b>date au plus tard</b> : au-delà, la fin du chantier est retardée ;</li><li>la <b>marge</b> = date au plus tard − date au plus tôt ;</li><li>le <b>chemin critique</b> : la suite des tâches à marge nulle. C'est le chemin <b>le plus long</b> ; sa durée est celle du projet.</li></ul>
<h3>Exemple</h3>
<table><tr><th>Tâche</th><th>Durée</th><th>Vient après</th></tr><tr><td>A</td><td>3 j</td><td>—</td></tr><tr><td>B</td><td>4 j</td><td>A</td></tr><tr><td>C</td><td>2 j</td><td>A</td></tr><tr><td>D</td><td>5 j</td><td>B et C</td></tr></table>
<ul><li>Chemin A-B-D : 3 + 4 + 5 = <b>12 jours</b>. Chemin A-C-D : 3 + 2 + 5 = 10 jours.</li><li>Durée du projet : 12 jours. Chemin critique : A, B, D.</li><li>Marge de C : 12 − 10 = 2 jours.</li></ul>
<h3>Le planning « chemin de fer »</h3>
<p>Pour les travaux linéaires ou répétitifs (routes, canalisations, étages identiques) : le temps sur un axe, l'espace sur l'autre. La pente de chaque ligne donne la cadence.</p>`},
{t:"Plannings dérivés et suivi",h:`
<h3>Du planning des travaux découlent</h3>
<table><tr><th>Planning</th><th>Il répond à</th></tr>
<tr><td>Main-d'œuvre</td><td>Combien d'ouvriers chaque semaine ? On cherche une courbe d'effectif régulière (lissage) pour éviter embauches et départs en dents de scie.</td></tr>
<tr><td>Approvisionnements</td><td>Quand commander ? <b>Date de commande = date du besoin − délai de livraison</b> (moins une marge de sécurité).</td></tr>
<tr><td>Matériel</td><td>Quand la grue, les banches, les étais sont-ils nécessaires ? On organise la <b>rotation</b> des coffrages.</td></tr>
<tr><td>Études</td><td>Quand les plans d'exécution doivent-ils être approuvés ?</td></tr>
<tr><td>Financier</td><td>Combien sera dépensé et facturé chaque mois ?</td></tr></table>
<h3>Cycle et rotation</h3>
<p>Dans un bâtiment à étages identiques, on répète un <b>cycle</b> : voiles ou poteaux, coffrage du plancher, ferraillage, coulage, décoffrage. La durée du cycle fixe la cadence (par exemple un étage toutes les deux semaines).</p>
<h3>Le suivi</h3>
<ul><li><b>Pointage</b> régulier de l'avancement, reporté sur le Gantt.</li><li><b>Mise à jour</b> du planning à chaque réunion de chantier.</li><li>En cas de retard sur une tâche critique : renforcer l'effectif, ajouter une équipe ou du matériel, modifier le phasage, mener des tâches en parallèle.</li><li>Un retard sur une tâche non critique ne retarde le projet que s'il dépasse sa marge.</li></ul>
<div class="box">À retenir pour un QCM : chemin critique = chemin le plus long = marge nulle. Jalon = événement clé sans durée (début des travaux, hors d'eau, réception).</div>
<h3>Ce qui allonge un délai</h3>
<p>Intempéries, retards d'approvisionnement, plans non approuvés, pannes, délais de séchage et de décoffrage, modifications demandées par le maître d'ouvrage.</p>`}
],
quiz:[
["240 heures de travail, 4 ouvriers à 8 heures par jour. Durée de la tâche :",["6 jours","7,5 jours","30 jours","60 jours"],1,"240 / (4 × 8)."],
["Tâches : A (3 j), puis B (4 j) et C (2 j) après A, puis D (5 j) après B et C. Durée du projet :",["10 jours","12 jours","14 jours","9 jours"],1,"Chemin le plus long : A, B, D."],
["Dans ce même projet (A 3 j ; B 4 j et C 2 j après A ; D 5 j après B et C), la marge de C est de :",["0 jour","2 jours","4 jours","5 jours"],1,"12 − 10."],
["Le chemin critique est :",["Le chemin le plus long du réseau","Le chemin le plus court","Le chemin le moins coûteux","Le chemin avec le plus de tâches"],0,"Ses tâches ont une marge nulle."],
["Un retard de 2 jours sur une tâche qui a 5 jours de marge :",["Ne retarde pas la fin du projet","Retarde le projet de 2 jours","Retarde le projet de 5 jours","Arrête le chantier"],0,"Il reste 3 jours de marge."],
["Un jalon est :",["Un événement clé sans durée","Une tâche très longue","Un ouvrier qualifié","Un retard"],0,"Par exemple la mise hors d'eau."],
["Du ciment est nécessaire le 20 du mois ; le délai de livraison est de 5 jours. Il faut commander au plus tard le :",["10","15","20","25"],1,"Date du besoin moins délai de livraison."],
["Le planning « chemin de fer » convient surtout :",["Aux travaux linéaires ou répétitifs","Aux études de sol","Au calcul des armatures","À la comptabilité"],0,"Routes, canalisations, étages identiques."],
["Le lissage de la courbe de main-d'œuvre vise à :",["Éviter les variations brutales d'effectif","Augmenter les salaires","Supprimer les chefs d'équipe","Raccourcir les pauses"],0,"On décale les tâches non critiques dans leur marge."],
["La rotation des coffrages consiste à :",["Réemployer les mêmes coffrages d'un ouvrage à l'autre selon un cycle","Faire tourner la grue","Changer d'entreprise","Peindre les coffrages"],0,"Elle réduit la quantité de matériel nécessaire."],
["Pour rattraper un retard sur une tâche critique, on peut :",["Renforcer l'effectif ou ajouter une équipe","Supprimer les contrôles","Attendre la fin du chantier","Réduire l'enrobage"],0,"On peut aussi revoir le phasage."],
["Le diagramme de Gantt représente chaque tâche par :",["Une barre proportionnelle à sa durée","Un cercle","Une courbe de niveau","Un prix"],0,"Sur une échelle de temps."],
["La date au plus tard d'une tâche est :",["La date limite au-delà de laquelle le projet est retardé","La date de signature du marché","La date de la réception définitive","La date de paiement"],0,"Marge = date au plus tard − date au plus tôt."],
["Un étage est réalisé tous les 10 jours ouvrés. Pour 6 étages, il faut :",["16 jours","30 jours","60 jours","100 jours"],2,"6 × 10."]
]},
{id:"go15",tag:"B",titre:"Installation de chantier (M15)",resume:"Module officiel M15, 115 h. Le plan d'installation, la grue, les cantonnements, les réseaux provisoires.",
lecons:[
{t:"Le plan d'installation de chantier",h:`
<p>Le <b>plan d'installation de chantier (PIC)</b> est établi pendant la préparation. Il place sur le plan de masse tout ce qui est nécessaire pour construire.</p>
<table><tr><th>Élément</th><th>Règles</th></tr>
<tr><td><b>Clôture et accès</b></td><td>Chantier fermé, portail, accès distincts si possible pour les piétons et les engins, panneau de chantier, signalisation</td></tr>
<tr><td><b>Voies de circulation</b></td><td>Empierrées, assez larges pour les camions, avec aire de retournement ou sens unique</td></tr>
<tr><td><b>Grue</b></td><td>La flèche doit couvrir le bâtiment et les aires de stockage ; on évite le survol des voisins et de la voie publique</td></tr>
<tr><td><b>Poste de bétonnage</b></td><td>Bétonnière ou centrale près de l'accès des camions et sous la grue ; ou aire de livraison du béton prêt à l'emploi</td></tr>
<tr><td><b>Aires de stockage</b></td><td>Aciers, coffrages, agglos, sous la grue ; ciment à l'abri de l'humidité</td></tr>
<tr><td><b>Aire de façonnage</b></td><td>Poste de ferraillage et de préfabrication</td></tr>
<tr><td><b>Cantonnements (base vie)</b></td><td>Bureaux, salle de réunion, vestiaires, réfectoire, sanitaires, infirmerie ; hors de la zone de survol des charges</td></tr>
<tr><td><b>Réseaux provisoires</b></td><td>Eau, électricité (armoire de chantier avec disjoncteur différentiel), évacuation des eaux</td></tr>
<tr><td><b>Déchets</b></td><td>Bennes de tri, aire de lavage</td></tr></table>
<h3>Les principes</h3>
<ul><li><b>Réduire les manutentions</b> : stocker au plus près du lieu d'emploi et sous la grue.</li><li><b>Séparer les flux</b> : piétons, engins, livraisons.</li><li><b>Protéger les tiers</b> : clôture, signalisation, palissade côté rue.</li><li><b>Prévoir l'évolution</b> : l'installation change avec les phases (terrassement, gros œuvre, second œuvre).</li></ul>
<h3>Les phases</h3>
<p>Installation au démarrage → adaptations en cours de chantier → <b>repli</b> à la fin : démontage, nettoyage et remise en état du terrain.</p>`},
{t:"La grue et les moyens de levage",h:`
<h3>Les caractéristiques d'une grue à tour</h3>
<table><tr><th>Caractéristique</th><th>Définition</th></tr>
<tr><td>Portée</td><td>Distance horizontale entre l'axe de la grue et le crochet</td></tr>
<tr><td>Hauteur sous crochet</td><td>Hauteur maximale de levage</td></tr>
<tr><td>Charge maximale</td><td>Charge admise près du mât</td></tr>
<tr><td>Charge en bout de flèche</td><td>Charge admise à la portée maximale : c'est la plus faible</td></tr></table>
<div class="box f">Moment de la grue (t·m) = charge × portée<br>Plus la charge est loin du mât, plus elle doit être légère.</div>
<p>Exemple : une grue de 80 t·m lève environ 2 t à 40 m et 4 t à 20 m.</p>
<h3>Choisir la grue</h3>
<ol><li>La <b>charge la plus lourde</b> à lever (benne à béton pleine, banche, prédalle) et la distance à laquelle on la pose.</li><li>La <b>portée</b> nécessaire pour couvrir le bâtiment et les stockages.</li><li>La <b>hauteur sous crochet</b> : hauteur du bâtiment + hauteur de la charge et des élingues + marge de sécurité.</li></ol>
<p>Une benne de 1 m³ de béton pèse environ 2,5 t de béton plus le poids de la benne.</p>
<h3>Types de grues</h3>
<p>Grue à tour à montage par éléments, grue à montage rapide, grue mobile sur pneus ou sur chenilles, camion-grue.</p>
<h3>Sécurité du levage</h3>
<ul><li>Vérification avant mise en service, puis vérifications périodiques par un organisme compétent.</li><li>Grutier formé et autorisé ; chef de manœuvre pour guider.</li><li><b>Élingues</b> adaptées et en bon état ; ne jamais passer ni stationner sous la charge.</li><li><b>Vent</b> : arrêt du travail quand le vent dépasse la limite du constructeur (de l'ordre de 70 km/h) ; hors service, la flèche est laissée libre de s'orienter (mise en girouette).</li><li>Interférence entre grues voisines : hauteurs décalées et dispositifs anticollision.</li></ul>
<h3>Autres moyens</h3>
<p>Monte-charge, treuil, pompe à béton (quand la grue ne suffit pas ou pour de gros volumes), chariot élévateur.</p>`}
],
quiz:[
["Le plan d'installation de chantier est établi :",["Pendant la période de préparation","Après la réception","Par le laboratoire","Par la commune"],0,"Il évolue ensuite avec les phases du chantier."],
["La flèche de la grue doit couvrir :",["Le bâtiment et les aires de stockage","Uniquement les bureaux","Les terrains voisins","La voie publique"],0,"On évite le survol des tiers."],
["Les cantonnements doivent être placés de préférence :",["Hors de la zone de survol des charges","Sous la flèche de la grue","Dans les fouilles","Sur la voie publique"],0,"Pour la sécurité du personnel."],
["Sur un chantier, le ciment en sacs se stocke :",["À l'abri de l'humidité","À l'air libre sur le sol","Dans les fouilles","Près du point d'eau"],0,"Sur palettes et sous abri."],
["Pour limiter les manutentions, les aires de stockage sont placées :",["Près du lieu d'emploi et sous la grue","Le plus loin possible du bâtiment","Hors de la clôture","Sur le trottoir"],0,"Principe de base de l'installation."],
["Le moment d'une grue s'exprime en :",["Tonne-mètre (t·m)","Tonne par mètre carré","Mètre par seconde","Kilowatt"],0,"Charge × portée."],
["Une grue de 60 t·m peut lever à 30 m environ :",["0,5 t","2 t","6 t","30 t"],1,"60 / 30."],
["Quand la portée augmente, la charge admissible d'une grue à tour :",["Diminue","Augmente","Reste identique","Devient illimitée"],0,"La charge en bout de flèche est la plus faible."],
["La hauteur sous crochet nécessaire dépend :",["De la hauteur du bâtiment, de la charge, des élingues et d'une marge de sécurité","Du prix du béton","De la couleur de la grue","Du nombre de bureaux"],0,"Elle doit dépasser le point le plus haut à desservir."],
["Une benne contenant 1 m³ de béton représente une charge d'environ :",["0,5 t","1 t","2,5 t plus le poids de la benne","10 t"],2,"Le béton pèse environ 2,5 t/m³."],
["L'armoire électrique de chantier doit comporter :",["Un disjoncteur différentiel","Un simple interrupteur","Aucune protection","Un groupe électrogène obligatoirement"],0,"Protection des personnes contre l'électrocution."],
["Par vent fort dépassant la limite du constructeur, le grutier doit :",["Arrêter le travail","Lever plus vite","Augmenter la portée","Bloquer la flèche face au vent"],0,"Hors service, la flèche est laissée en girouette."],
["Le repli de chantier comprend :",["Le démontage des installations et la remise en état du terrain","Le coulage des fondations","L'étude de sol","L'appel d'offres"],0,"Il intervient à la fin des travaux."],
["La base vie d'un chantier comprend notamment :",["Vestiaires, réfectoire et sanitaires","La centrale à béton","Le stock d'aciers","La grue"],0,"Ce sont les cantonnements du personnel."]
]},
{id:"go16",tag:"B",titre:"Organisation et gestion des travaux (M16)",resume:"Module officiel M16, 60 h. La préparation du chantier, les rôles, les documents, la gestion des approvisionnements et de la main-d'œuvre.",
lecons:[
{t:"Préparer le chantier",h:`
<p>Entre la notification du marché et le début des travaux s'ouvre la <b>période de préparation</b>. Un chantier mal préparé se paie en retards et en surcoûts.</p>
<h3>Ce qu'on y fait</h3>
<ol><li><b>Étudier le dossier du marché</b> : CPS, plans, bordereau des prix, rapport de sol, délais, pénalités.</li><li><b>Visiter le site</b> : accès, réseaux existants, voisinage, état des lieux.</li><li><b>Choisir les modes constructifs</b> et le matériel (grue, coffrages, béton fabriqué ou livré).</li><li>Établir le <b>planning</b>, le <b>plan d'installation de chantier</b>, le <b>plan d'assurance qualité</b>.</li><li>Faire établir et approuver les <b>plans d'exécution</b>.</li><li>Consulter et choisir <b>fournisseurs et sous-traitants</b> ; passer les premières commandes.</li><li>Constituer l'<b>équipe</b> et établir le <b>budget</b>.</li><li>Accomplir les <b>démarches</b> : autorisations, assurances, branchements provisoires, déclaration d'ouverture du chantier.</li></ol>
<h3>L'équipe de l'entreprise</h3>
<table><tr><th>Poste</th><th>Rôle</th></tr>
<tr><td>Directeur de travaux</td><td>Supervise plusieurs chantiers, engage l'entreprise</td></tr>
<tr><td><b>Conducteur de travaux</b></td><td>Responsable technique, financier et humain d'un ou de plusieurs chantiers ; interlocuteur du maître d'œuvre</td></tr>
<tr><td><b>Chef de chantier</b></td><td>Présent en permanence ; organise le travail quotidien, la sécurité, les approvisionnements</td></tr>
<tr><td>Chef d'équipe</td><td>Encadre une équipe (coffreurs, ferrailleurs, maçons)</td></tr>
<tr><td>Ouvriers</td><td>Manœuvres, ouvriers spécialisés, ouvriers qualifiés</td></tr>
<tr><td>Métreur, topographe, magasinier, pointeur</td><td>Fonctions de soutien</td></tr></table>
<h3>Les documents tenus sur le chantier</h3>
<ul><li><b>Journal de chantier</b> : chaque jour, la météo, l'effectif, les travaux, les livraisons, les visites, les incidents.</li><li><b>Feuilles de pointage</b> de la main-d'œuvre.</li><li><b>Bons de commande</b> et <b>bons de livraison</b>.</li><li>Comptes rendus de réunion, ordres de service, attachements.</li><li>Plans d'exécution à jour, avec leur indice.</li></ul>`},
{t:"Gérer les moyens et clôturer",h:`
<h3>Les approvisionnements</h3>
<ul><li>Commander au bon moment : ni trop tôt (stock immobilisé, encombrement, dégradation), ni trop tard (arrêt des équipes).</li><li>À la <b>réception d'une livraison</b> : contrôler la quantité et la qualité par rapport au bon de commande, signer le <b>bon de livraison</b> avec réserves si besoin.</li><li>Tenir un <b>état des stocks</b> (entrées, sorties).</li></ul>
<h3>La main-d'œuvre</h3>
<div class="box f">Rendement = quantité réalisée / temps passé</div>
<ul><li>Le <b>pointage</b> journalier donne les heures par tâche : on les compare au crédit d'heures du budget.</li><li>Répartir les équipes selon le planning ; prévoir les qualifications nécessaires.</li></ul>
<h3>Le matériel</h3>
<p>Louer ou mobiliser le matériel pour la durée utile ; suivre son <b>taux d'utilisation</b> ; assurer l'entretien et les vérifications réglementaires.</p>
<h3>La sous-traitance</h3>
<p>Le sous-traitant exécute une partie des travaux par contrat avec l'entreprise titulaire, qui <b>reste responsable</b> devant le maître d'ouvrage. On coordonne ses interventions et on contrôle son travail.</p>
<h3>Le suivi financier</h3>
<p>Chaque mois : <b>situation de travaux</b> (ce qui a été réalisé), comparaison des dépenses au budget, facturation. Les travaux supplémentaires ou modificatifs ne sont engagés que sur <b>ordre écrit</b>.</p>
<h3>La fin du chantier</h3>
<ol><li>Opérations préalables à la réception, liste des <b>réserves</b>.</li><li><b>Réception provisoire</b>.</li><li>Levée des réserves.</li><li>Remise du <b>dossier des ouvrages exécutés (DOE)</b> : plans de récolement, notices, procès-verbaux d'essais.</li><li><b>Repli</b> du chantier.</li><li>Bilan : comparer le coût réel au budget pour améliorer les prochaines études.</li></ol>`}
],
quiz:[
["La période de préparation se situe :",["Entre la notification du marché et le début des travaux","Après la réception provisoire","Avant l'appel d'offres","Pendant le délai de garantie"],0,"On y établit planning, PIC, PAQ et commandes."],
["Le journal de chantier consigne chaque jour :",["La météo, l'effectif, les travaux, les livraisons et les incidents","Les prix du marché","Le calcul des armatures","Les salaires de l'entreprise"],0,"Il fait foi en cas de litige."],
["À la réception d'une livraison, on vérifie :",["La quantité et la qualité par rapport au bon de commande","Seulement la couleur du camion","Rien, on signe directement","Le bulletin de salaire du chauffeur"],0,"On porte des réserves sur le bon de livraison si besoin."],
["Une équipe pose 60 m² de coffrage en 40 heures. Son rendement est de :",["0,67 m²/h","1,5 m²/h","20 m²/h","2 400 m²/h"],1,"60 / 40."],
["Qui est présent en permanence sur le chantier pour organiser le travail quotidien ?",["Le chef de chantier","Le directeur de travaux","Le maître d'ouvrage","Le comptable public"],0,"Le conducteur de travaux suit souvent plusieurs chantiers."],
["Le DOE est :",["Le dossier des ouvrages exécutés","Le document d'ouverture de l'exercice","Le devis d'ordre estimatif","Le dossier d'ordonnancement des études"],0,"Il contient notamment les plans de récolement."],
["Des travaux supplémentaires doivent être engagés :",["Sur ordre écrit du maître d'ouvrage","Sur simple demande orale","À l'initiative du chef d'équipe","Sans aucune trace"],0,"Sinon leur paiement peut être refusé."],
["Commander les matériaux beaucoup trop tôt entraîne :",["Un stock immobilisé, de l'encombrement et des risques de dégradation","Une économie certaine","Une réduction du délai","Une hausse de la qualité"],0,"Trop tard, les équipes s'arrêtent."],
["La feuille de pointage sert à :",["Enregistrer les heures de main-d'œuvre par jour et par tâche","Mesurer les angles","Contrôler le béton","Commander le ciment"],0,"Elle alimente le suivi du budget."],
["En cas de sous-traitance, la responsabilité devant le maître d'ouvrage incombe :",["À l'entreprise titulaire","Au sous-traitant seul","Au laboratoire","À personne"],0,"Le titulaire répond de ses sous-traitants."],
["La situation de travaux mensuelle sert à :",["Chiffrer les travaux réalisés pour la facturation","Planifier les congés","Calculer la descente de charges","Choisir la grue"],0,"Elle correspond au décompte provisoire."],
["Lors des opérations préalables à la réception, on établit :",["La liste des réserves","Le plan d'installation de chantier","Le rapport de sol","L'avis d'appel d'offres"],0,"Elles sont levées avant la réception définitive."],
["Le conducteur de travaux est :",["Le responsable technique, financier et humain du chantier pour l'entreprise","Le conducteur d'engins","Le représentant de la banque","Le contrôleur de la commune"],0,"Il est l'interlocuteur du maître d'œuvre."],
["Le bilan de fin de chantier compare :",["Le coût réel au budget prévu","La hauteur du bâtiment au plan","Le nombre de réunions","La couleur des façades"],0,"Il sert à améliorer les études de prix suivantes."]
]},
{id:"go17",tag:"B",titre:"Coordination et contrôles techniques (M17)",resume:"Module officiel M17, 30 h. Coordonner les corps d'état et contrôler chaque étape : qui contrôle quoi, et quand.",
lecons:[
{t:"Coordonner les intervenants",h:`
<h3>Pourquoi coordonner ?</h3>
<p>Un bâtiment réunit de nombreux corps d'état : gros œuvre, étanchéité, menuiserie, plomberie, électricité, revêtements, peinture. Sans coordination : réservations oubliées, ouvrages démolis puis refaits, retards en chaîne.</p>
<h3>Les outils</h3>
<ul><li><b>Réunion de chantier</b>, en général hebdomadaire, dirigée par le maître d'œuvre ; elle donne lieu à un <b>procès-verbal</b> diffusé à tous, qui vaut ordre s'il n'est pas contesté.</li><li><b>Plans de synthèse</b> : superposition des plans de tous les lots pour repérer les conflits (une gaine qui traverse une poutre).</li><li><b>Réservations</b> : trous et passages prévus dans le béton avant coulage, pour les réseaux.</li><li><b>Planning tous corps d'état</b>, tenu par la mission <b>OPC</b> (ordonnancement, pilotage, coordination).</li><li><b>Visa des plans d'exécution</b> par le bureau d'études et le bureau de contrôle avant toute exécution.</li><li><b>Agrément des matériaux</b> : échantillons et fiches techniques soumis à l'approbation du maître d'œuvre.</li></ul>
<h3>L'ordre habituel des corps d'état</h3>
<ol><li>Terrassement et gros œuvre</li><li>Étanchéité de la toiture (le bâtiment est « hors d'eau »)</li><li>Menuiseries extérieures (« hors d'air »)</li><li>Cloisons, enduits</li><li>Plomberie et électricité : gaines et canalisations encastrées</li><li>Revêtements de sols et de murs</li><li>Menuiseries intérieures, appareillages</li><li>Peinture et finitions</li></ol>
<div class="box">Une <b>interface</b> est la limite entre deux lots (qui scelle les cadres de porte ? qui rebouche les saignées ?). Elle doit être précisée par écrit dès la préparation.</div>`},
{t:"Qui contrôle quoi, et quand",h:`
<h3>Trois niveaux de contrôle</h3>
<ul><li><b>Contrôle interne</b> : l'entreprise vérifie son propre travail (autocontrôle de l'exécutant, puis contrôle par l'encadrement).</li><li><b>Contrôle externe</b> : laboratoire et bureau de contrôle.</li><li><b>Contrôle extérieur</b> : le maître d'œuvre et le maître d'ouvrage.</li></ul>
<h3>Les contrôles du gros œuvre</h3>
<table><tr><th>Étape</th><th>Ce qu'on contrôle</th><th>Qui</th></tr>
<tr><td>Implantation</td><td>Axes, niveaux, reculs</td><td>Topographe</td></tr>
<tr><td>Fond de fouille</td><td>Nature du sol, niveau d'assise</td><td>Laboratoire</td></tr>
<tr><td>Coffrage</td><td>Dimensions, aplomb, niveau, stabilité, propreté, étanchéité</td><td>Entreprise, maître d'œuvre</td></tr>
<tr><td><b>Ferraillage</b></td><td>Diamètres, nombre, espacements, recouvrements, enrobage, calage</td><td>Bureau d'études, bureau de contrôle. <b>Point d'arrêt</b> : on ne coule pas sans accord</td></tr>
<tr><td>Béton frais</td><td>Affaissement, prélèvement d'éprouvettes</td><td>Laboratoire</td></tr>
<tr><td>Béton durci</td><td>Écrasement des éprouvettes à 7 et 28 jours</td><td>Laboratoire</td></tr>
<tr><td>Ouvrage fini</td><td>Dimensions, aplomb, planéité (à la règle de 2 m), aspect</td><td>Entreprise, maître d'œuvre</td></tr>
<tr><td>Étanchéité</td><td>Essai de mise en eau de la terrasse</td><td>Entreprise, maître d'œuvre</td></tr>
<tr><td>Réseaux</td><td>Essais de pression et d'étanchéité</td><td>Entreprise, maître d'œuvre</td></tr></table>
<h3>Quand le contrôle est mauvais</h3>
<p>On ouvre une <b>fiche de non-conformité</b>. Trois issues : <b>reprise</b> (on corrige), <b>acceptation avec dérogation</b> (le maître d'œuvre accepte en l'état, parfois avec réfaction du prix), <b>démolition et reconstruction</b>. Puis une <b>action corrective</b> pour que le défaut ne se reproduise pas.</p>
<h3>Si le béton n'atteint pas sa résistance</h3>
<p>Essais complémentaires sur l'ouvrage : scléromètre, auscultation sonique, <b>carottage</b>. Selon les résultats : acceptation, renforcement ou démolition.</p>
<div class="box f">Tout contrôle laisse une trace écrite : procès-verbal, fiche de contrôle, mention au journal de chantier.</div>`}
],
quiz:[
["La réunion de chantier est en général dirigée par :",["Le maître d'œuvre","Le fournisseur de ciment","Le grutier","Le comptable public"],0,"Elle donne lieu à un procès-verbal."],
["Les plans de synthèse servent à :",["Repérer les conflits entre les plans des différents lots","Calculer les prix","Mesurer les altitudes","Établir les salaires"],0,"Par exemple une gaine qui traverse une poutre."],
["Une réservation est :",["Un passage prévu dans le béton avant coulage pour un réseau","Une avance sur paiement","Une place de stationnement","Une commande de ciment"],0,"Oubliée, elle impose un percement après coup."],
["Un bâtiment est dit « hors d'eau » lorsque :",["La toiture est étanche","Les fondations sont terminées","Les peintures sont finies","Le chantier est clôturé"],0,"Il est « hors d'air » quand les menuiseries extérieures sont posées."],
["Lequel de ces corps d'état intervient en dernier ?",["La peinture","Le gros œuvre","L'étanchéité","Les menuiseries extérieures"],0,"Les finitions viennent à la fin."],
["Le contrôle du ferraillage avant coulage est :",["Un point d'arrêt","Une simple formalité facultative","Un contrôle fait après le décoffrage","Un essai de laboratoire sur le sol"],0,"On ne coule pas sans l'accord du contrôle."],
["Le fond de fouille est réceptionné par :",["Le laboratoire","Le peintre","Le grutier","Le fournisseur d'acier"],0,"Il vérifie que le bon sol est atteint."],
["La planéité d'un ouvrage se vérifie couramment avec :",["Une règle de 2 m","Un cône d'Abrams","Un scléromètre","Un pénétromètre"],0,"On mesure l'écart sous la règle."],
["L'étanchéité d'une terrasse se contrôle par :",["Un essai de mise en eau","Un essai Proctor","Un carottage","Une analyse granulométrique"],0,"On maintient l'eau un à deux jours et on observe le plafond."],
["Les éprouvettes de béton sont écrasées en général à :",["7 et 28 jours","1 et 2 jours","90 et 365 jours","Le jour du coulage"],0,"La résistance de référence est celle à 28 jours."],
["Une non-conformité donne lieu à :",["Une fiche et une action corrective","Un simple oubli","Une prime","Une réception définitive"],0,"Reprise, dérogation ou démolition."],
["Si les éprouvettes donnent une résistance insuffisante, on peut procéder à :",["Un carottage dans l'ouvrage","Un nouvel essai au cône d'Abrams","Un essai Proctor","Une analyse du sable"],0,"Avec des essais non destructifs en complément."],
["Le contrôle interne est exercé par :",["L'entreprise elle-même","Le maître d'ouvrage","La Cour des comptes","La commune"],0,"Autocontrôle puis contrôle par l'encadrement."],
["Avant d'être exécutés, les plans d'exécution doivent être :",["Visés par le bureau d'études et le bureau de contrôle","Affichés sur la clôture","Envoyés à la banque","Signés par les ouvriers"],0,"Un plan non visé ne doit pas servir à construire."]
]},
{id:"go18",tag:"B",titre:"Modes opératoires – travaux pratiques (M09)",resume:"Module officiel M09, 150 h. Les étapes d'exécution des ouvrages courants, les outils, les essais faits à la main.",
lecons:[
{t:"Exécuter les ouvrages courants, étape par étape",h:`
<p>Un <b>mode opératoire</b> décrit comment réaliser un ouvrage : les étapes dans l'ordre, les moyens, les contrôles, les mesures de sécurité.</p>
<h3>Semelle isolée</h3>
<ol><li>Implantation des axes sur les chaises, traçage de la fouille.</li><li>Fouille, réglage et réception du fond.</li><li>Béton de propreté (5 à 10 cm).</li><li>Traçage de la semelle, pose du ferraillage sur <b>cales</b>, mise en place des <b>aciers en attente</b> du poteau.</li><li>Coffrage si la fouille ne tient pas.</li><li>Coulage et vibration ; arase au niveau.</li></ol>
<h3>Poteau</h3>
<ol><li>Traçage de la position sur la semelle ou le plancher.</li><li>Pose de la cage d'armatures, ligaturée sur les attentes ; cales d'enrobage.</li><li>Coffrage : mise en place, <b>réglage de l'aplomb</b>, serrage, étaiement.</li><li>Coulage <b>par couches</b>, vibration à l'aiguille, sans chute libre excessive.</li><li>Décoffrage après un à deux jours ; cure.</li></ol>
<h3>Poutres et dalle</h3>
<ol><li>Étaiement et coffrage ; réglage du niveau ; huile de décoffrage.</li><li>Ferraillage des poutres, puis de la dalle ; cales ; <b>réservations</b>.</li><li>Contrôle du ferraillage (point d'arrêt).</li><li>Coulage en continu, vibration, réglage à la règle, talochage.</li><li>Cure pendant plusieurs jours.</li><li>Décoffrage : d'abord les joues, plus tard les fonds ; les <b>étais en dernier</b>.</li></ol>
<h3>Mur en maçonnerie</h3>
<ol><li>Traçage, premier rang posé de niveau sur un lit de mortier.</li><li>Montage des angles, puis des rangs au <b>cordeau</b>.</li><li><b>Joints croisés</b> : les joints verticaux ne se superposent pas d'un rang à l'autre.</li><li>Contrôle régulier au <b>niveau</b> et au <b>fil à plomb</b>.</li><li>Chaînages verticaux et horizontaux, linteaux au-dessus des baies.</li></ol>
<h3>Enduit</h3>
<p>Support propre et humidifié → gobetis → corps d'enduit dressé à la règle → couche de finition talochée.</p>`},
{t:"Outils, façonnage des aciers et essais à la main",h:`
<h3>Les outils</h3>
<table><tr><th>Métier</th><th>Outils</th></tr>
<tr><td>Maçon</td><td>Truelle, taloche, règle, niveau à bulle, fil à plomb, cordeau, équerre, auge, massette</td></tr>
<tr><td>Coffreur</td><td>Marteau, scie, serre-joints, niveau, étais, mètre, tire-pointes</td></tr>
<tr><td>Ferrailleur</td><td>Cisaille ou coupe-boulons, griffe ou cintreuse, pince à ligaturer (tenaille), fil recuit</td></tr></table>
<h3>Façonner et assembler les aciers</h3>
<ul><li><b>Coupe</b> à longueur d'après la nomenclature du plan de ferraillage.</li><li><b>Cintrage</b> autour d'un <b>mandrin</b> dont le diamètre est imposé : un pliage trop serré fissure l'acier.</li><li><b>Ligatures</b> au fil recuit pour maintenir cadres et barres.</li><li><b>Cales</b> pour garantir l'enrobage ; jamais de cales en bois ni de morceaux de brique.</li><li>Les aciers doivent être propres : ni terre, ni huile, ni rouille non adhérente.</li></ul>
<h3>Essai d'affaissement au cône d'Abrams</h3>
<ol><li>Humidifier le cône (30 cm de haut) et la plaque.</li><li>Remplir en <b>trois couches</b>.</li><li>Piquer chaque couche de <b>25 coups</b> de tige.</li><li>Araser, puis soulever le cône verticalement.</li><li>Mesurer l'<b>affaissement</b> : la différence entre la hauteur du cône et celle du béton affaissé.</li></ol>
<h3>Confection des éprouvettes</h3>
<ul><li>Moules cylindriques 16 × 32 cm, huilés.</li><li>Remplissage en couches, avec piquage ou vibration.</li><li>Arasement, identification (date, ouvrage).</li><li>Conservation 24 heures dans le moule, puis démoulage et conservation dans l'eau à environ 20 °C jusqu'à l'essai.</li></ul>
<h3>Sécurité aux postes de travail</h3>
<p>Casque, gants, chaussures de sécurité ; lunettes pour la coupe ; capuchons de protection sur les aciers en attente ; ne jamais décoffrer sous une charge ; ordre et propreté du poste.</p>`}
],
quiz:[
["Un mode opératoire décrit :",["Les étapes d'exécution, les moyens, les contrôles et la sécurité","Le prix de l'ouvrage","Le salaire des ouvriers","Le règlement de consultation"],0,"C'est le « comment faire » d'un ouvrage."],
["Pour une semelle, dans quel ordre ?",["Fouille, béton de propreté, ferraillage, coulage","Coulage, fouille, ferraillage, béton de propreté","Ferraillage, fouille, coulage, béton de propreté","Béton de propreté, coulage, fouille, ferraillage"],0,"Le ferraillage se pose sur le béton de propreté, sur cales."],
["L'aplomb d'un coffrage de poteau se règle :",["Avant le coulage","Après le décoffrage","Pendant la cure","Après 28 jours"],0,"Au fil à plomb ou au niveau, puis on étaie."],
["Le béton d'un poteau se coule :",["Par couches successives vibrées","En une seule chute depuis le haut","Sans vibration","À la truelle"],0,"Pour éviter la ségrégation et les nids de cailloux."],
["Lors du décoffrage d'un plancher, on retire en dernier :",["Les étais","Les joues des poutres","Les coffrages de poteaux","Les cales"],0,"Ils soutiennent encore la dalle."],
["En maçonnerie, des joints croisés signifient que :",["Les joints verticaux ne se superposent pas d'un rang à l'autre","Les briques sont posées en diagonale","Il n'y a pas de mortier","Les joints sont tous alignés"],0,"Cela assure la liaison du mur."],
["Le cordeau sert à :",["Aligner les rangs de maçonnerie","Mesurer l'affaissement","Couper les aciers","Vibrer le béton"],0,"Il est tendu entre les angles déjà montés."],
["L'outil qui sert à cintrer les aciers à la main est :",["La griffe","La taloche","Le cordeau","La truelle"],0,"On cintre autour d'un mandrin."],
["Les ligatures des armatures se font avec :",["Du fil recuit","Du fil électrique","De la ficelle","Du ruban adhésif"],0,"Serré à la pince."],
["Lors de l'essai au cône d'Abrams, on remplit le cône en :",["Une couche","Deux couches","Trois couches piquées de 25 coups chacune","Dix couches"],2,"Le cône mesure 30 cm de haut."],
["L'affaissement est :",["La différence entre la hauteur du cône et celle du béton affaissé","Le diamètre de la galette","Le poids du béton","Le temps de prise"],0,"Il s'exprime en centimètres."],
["Après 24 heures, les éprouvettes de béton sont :",["Démoulées et conservées dans l'eau à environ 20 °C","Laissées au soleil","Écrasées immédiatement","Jetées"],0,"Jusqu'au jour de l'essai."],
["Pour caler les armatures, on utilise :",["Des cales en béton ou en plastique","Des morceaux de bois","Des cailloux quelconques","Rien"],0,"Le bois pourrit et laisse un vide."],
["Sur les aciers en attente, on pose pour la sécurité :",["Des capuchons de protection","De la peinture","Du mortier","Des cales"],0,"Ils évitent les blessures en cas de chute."]
]}
];
var seed=31;function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647;}
NV.forEach(function(m){m.quiz.forEach(function(q){var good=q[1][q[2]],o=q[1].slice();for(var i=o.length-1;i>0;i--){var j=Math.floor(rnd()*(i+1)),t=o[i];o[i]=o[j];o[j]=t;}q[1]=o;q[2]=o.indexOf(good);});GO.modules.push(m);});
})();
