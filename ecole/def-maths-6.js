/* Maths, 6e année du primaire : problèmes et défis, à résoudre sur papier. Voir DEF dans moteur.js. Énoncés écrits pour Misbah. */
DEF('maths-6',{
nombres:[
{n:1,s:'Trois villes',t:'Ville A : 1 208 450 habitants. Ville B : 1 280 405. Ville C : 1 028 540.',a:[
 ['Range les villes de la moins peuplée à la plus peuplée.','C, A, B','Compare d’abord les centaines de mille : 0, 2 et 2, puis les dizaines de mille : 0 et 8.'],
 ['Combien d’habitants manque-t-il à la ville B pour en avoir 1 500 000 ?','219 595','1500000 − 1280405 = 219595'],
 ['Arrondis la population totale à la centaine de mille près.','3 500 000','1208450 + 1280405 + 1028540 = 3517395']]},
{n:2,s:'Le nombre secret',t:'Je suis un nombre de 6 chiffres. Mon chiffre des centaines de mille est 4. Mon chiffre des unités est la moitié de celui des centaines de mille. Tous mes autres chiffres sont pareils. La somme de mes chiffres est 26.',a:[
 ['Qui suis-je ?','455 552','Unités : // 4 ÷ 2 = 2','Il reste quatre chiffres pareils : // 26 − 4 − 2 = 20 // 20 ÷ 4 = 5']]},
{n:3,s:'Compter jusqu’à un million',a:[
 ['Tu comptes un nombre par seconde, sans t’arrêter. Combien de jours faut-il pour compter jusqu’à 1 000 000 ? Arrondis au dixième.','Environ 11,6 jours','24 × 3600 = 86400 // 1000000 ÷ 86400 ≈ 11,6'],
 ['En réalité, dire « sept cent quarante-huit mille » prend 3 secondes. Combien de jours si chaque nombre prend 3 secondes ?','Environ 34,7 jours','3000000 ÷ 86400 ≈ 34,7'],
 ['Combien de nombres de 6 chiffres existe-t-il ?','900 000','De 100 000 à 999 999 : // 999999 − 99999 = 900000']]}],
facteurs:[
{n:1,s:'Les sacs surprises',t:'Sara a 48 bonbons et 36 autocollants. Elle fait des sacs tous pareils, sans rien garder.',a:[
 ['Combien de sacs peut-elle faire au maximum ?','12 sacs','Le plus grand facteur commun de 48 et 36 est 12.'],
 ['Que contient chaque sac ?','4 bonbons et 3 autocollants','48 ÷ 12 = 4 // 36 ÷ 12 = 3'],
 ['Peut-elle faire 8 sacs pareils ? Explique.','Non','48 ÷ 8 = 6','36 ne se divise pas par 8.']]},
{n:2,s:'Les deux autobus',t:'Un autobus passe toutes les 12 minutes, un autre toutes les 18 minutes. À 7 h 30, ils passent ensemble.',a:[
 ['À quelle heure passeront-ils encore ensemble ?','8 h 06','Multiples de 12 : 12, 24, 36. Multiples de 18 : 18, 36.','7 h 30 + 36 min = 8 h 06.'],
 ['Combien de fois passent-ils ensemble entre 7 h 30 et 12 h, en comptant 7 h 30 ?','8 fois','270 ÷ 36 = 7,5','7 fois après 7 h 30, plus la première.']]},
{n:3,s:'Le carrelage',t:'Une pièce mesure 420 cm sur 360 cm. On veut des carreaux carrés, entiers, les plus grands possible.',a:[
 ['Quel est le côté d’un carreau ? Combien en faut-il ?','60 cm ; 42 carreaux','420 = 60 × 7 // 360 = 60 × 6 // 7 × 6 = 42'],
 ['Les carreaux se vendent en boîtes de 8, à 35,50 $ la boîte. Combien paiera-t-on ?','213 $','42 ÷ 8 = 5,25','Il faut 6 boîtes. // 6 × 35,5 = 213'],
 ['Trouve un autre côté possible et le nombre de carreaux.','Par exemple 30 cm et 168 carreaux','420 ÷ 30 = 14 // 360 ÷ 30 = 12 // 14 × 12 = 168']]}],
entiers:[
{n:1,s:'La météo',t:'Températures d’une semaine : −8, −3, 0, 4, −5, −1, 6 (en °C).',a:[
 ['Range-les en ordre croissant.','−8, −5, −3, −1, 0, 4, 6','Le plus loin sous zéro est le plus petit.'],
 ['Quel est l’écart entre le jour le plus chaud et le plus froid ?','14 °C','6 − (−8) = 14'],
 ['Quelle est la moyenne de la semaine ?','−1 °C','−8 − 3 + 0 + 4 − 5 − 1 + 6 = −7 // −7 ÷ 7 = −1']]},
{n:2,s:'Le jeu des points',t:'Une bonne réponse donne 5 points, une mauvaise en enlève 3. On commence à 0 et on joue 10 questions.',a:[
 ['Ali a 4 bonnes réponses. Quel est son score ?','2 points','4 × 5 = 20 // 6 × 3 = 18 // 20 − 18 = 2'],
 ['Lina a −14 points. Combien de bonnes réponses a-t-elle ?','2','2 × 5 = 10 // 8 × 3 = 24 // 10 − 24 = −14'],
 ['Peut-on finir avec exactement 0 point ?','Non','Chaque bonne réponse de plus change le score de 8. On passe de −6 (3 bonnes) à 2 (4 bonnes).','3 × 5 − 7 × 3 = −6']]},
{n:3,s:'Le sous-marin et l’oiseau',t:'Un sous-marin est à −120 m. Il monte de 45 m, descend de 80 m, puis monte de 30 m. Un oiseau vole à 35 m.',a:[
 ['À quelle profondeur est le sous-marin à la fin ?','−125 m','−120 + 45 − 80 + 30 = −125'],
 ['Quelle distance verticale le sépare de l’oiseau ?','160 m','35 − (−125) = 160'],
 ['Il remonte de 15 m par minute. En combien de temps atteint-il la surface ? Donne la réponse en minutes et secondes.','8 min 20 s','125 ÷ 15 = 8 reste 5 // 5 ÷ 15 × 60 = 20']]}],
priorite:[
{n:1,s:'Étape par étape',a:[
 ['Calcule : 18 − 2 × (3 + 4)','4','2 × 7 = 14 // 18 − 14 = 4'],
 ['Calcule : 5² + 36 ÷ (10 − 4) × 2','37','36 ÷ 6 × 2 = 12 // 25 + 12 = 37'],
 ['Calcule : (2³ + 4) × 5 − 48 ÷ 6','52','12 × 5 = 60 // 48 ÷ 6 = 8 // 60 − 8 = 52']]},
{n:2,s:'Une seule ligne',t:'Pour la fête, on achète 6 pizzas à 14 $, 12 jus à 2 $ et un gâteau à 30 $. On partage le prix entre 23 élèves.',a:[
 ['Écris une seule chaîne d’opérations et calcule la part de chacun.','6 $','(6 × 14 + 12 × 2 + 30) ÷ 23 = 6'],
 ['Un rabais de 23 $ est accordé avant le partage. Que devient la part ?','5 $','(6 × 14 + 12 × 2 + 30 − 23) ÷ 23 = 5']]},
{n:3,s:'Quatre fois le 4',t:'Avec quatre 4, des parenthèses et les opérations +, −, ×, ÷, on peut écrire beaucoup de nombres.',a:[
 ['Écris 1, 2, 3 et 5.','Voir les quatre calculs','(4 + 4) ÷ (4 + 4) = 1 // 4 ÷ 4 + 4 ÷ 4 = 2 // (4 + 4 + 4) ÷ 4 = 3 // (4 × 4 + 4) ÷ 4 = 5'],
 ['Place des parenthèses pour que 3 + 5 × 8 − 2 donne 62, puis 33.','(3 + 5) × 8 − 2 et 3 + 5 × (8 − 2)','(3 + 5) × 8 − 2 = 62 // 3 + 5 × (8 − 2) = 33']]}],
div:[
{n:1,s:'Partager sans reste',a:[
 ['On partage 47 $ entre 4 amis. Combien chacun reçoit-il ?','11,75 $','47 ÷ 4 = 11,75'],
 ['Une corde de 15 m est coupée en 8 morceaux égaux. Quelle est la longueur d’un morceau ?','1,875 m','15 ÷ 8 = 1,875'],
 ['Calcule 10 ÷ 3 au centième. La division s’arrête-t-elle ?','3,33 ; non','10 ÷ 3 ≈ 3,33','Il reste toujours 1 : le 3 se répète sans fin.']]},
{n:2,s:'Le meilleur achat',t:'Jus A : 6 bouteilles pour 7,50 $. Jus B : 8 bouteilles pour 9,60 $. Toutes les bouteilles ont la même taille.',a:[
 ['Quel est le meilleur achat ?','B','7,5 ÷ 6 = 1,25 // 9,6 ÷ 8 = 1,2'],
 ['Il faut 24 bouteilles. Combien économise-t-on avec B ?','1,20 $','24 × 1,25 = 30 // 24 × 1,2 = 28,8 // 30 − 28,8 = 1,2']]},
{n:3,s:'La clôture',t:'Un côté de jardin mesure 45 m. On veut mettre 13 poteaux à égale distance, un à chaque bout.',a:[
 ['Quelle distance y a-t-il entre deux poteaux ?','3,75 m','13 poteaux font 12 espaces. // 45 ÷ 12 = 3,75'],
 ['On entoure maintenant tout le jardin carré de 45 m de côté avec le même espace. Combien de poteaux faut-il ?','48','4 × 45 ÷ 3,75 = 48','Tout autour, il y a autant de poteaux que d’espaces.']]}],
inconnue:[
{n:1,s:'Trouver le terme',a:[
 ['x + 38 = 95','57','95 − 38 = 57'],
 ['7 × x = 91','13','91 ÷ 7 = 13'],
 ['x ÷ 6 = 14','84','14 × 6 = 84'],
 ['3 × x + 5 = 41','12','41 − 5 = 36 // 36 ÷ 3 = 12']]},
{n:2,s:'Du texte à l’équation',t:'Nora achète 4 cahiers au même prix et un crayon de 3 $. Elle paie 25 $.',a:[
 ['Écris une équation et trouve le prix d’un cahier.','5,50 $','4 × x + 3 = 25','25 − 3 = 22 // 22 ÷ 4 = 5,5'],
 ['Invente un problème pour l’équation 5 × x − 8 = 42 et résous-la.','x = 10','Exemple : « J’achète 5 livres et j’ai un rabais de 8 $. Je paie 42 $. »','42 + 8 = 50 // 50 ÷ 5 = 10']]},
{n:3,s:'La balance des fruits',t:'3 pommes pèsent autant que 2 poires. Une poire et une pomme pèsent ensemble 250 g.',a:[
 ['Combien pèse chaque fruit ?','Pomme : 100 g ; poire : 150 g','Si la poire vaut 3 parts, la pomme en vaut 2. // 250 ÷ 5 = 50 // 2 × 50 = 100 // 3 × 50 = 150'],
 ['Combien de pommes équilibrent 6 poires ?','9','6 × 150 ÷ 100 = 9'],
 ['Un panier vide de 200 g contient des pommes et des poires, 5 fruits en tout. Il pèse 850 g. Combien y a-t-il de poires ?','3','850 − 200 = 650 // 5 × 100 = 500 // (650 − 500) ÷ 50 = 3']]}],
fadd:[
{n:1,s:'Trois calculs',a:[
 ['{2/3} + {1/4}','{11/12}','{8/12} + {3/12} = {11/12}'],
 ['{5/6} − {3/8}','{11/24}','{20/24} − {9/24} = {11/24}'],
 ['2{1/2} + 1{2/3}','4{1/6}','{5/2} + {5/3} = {25/6}']]},
{n:2,s:'Le réservoir',t:'Un réservoir est rempli aux {3/4}. On utilise {1/3} du réservoir, puis on ajoute {1/6}.',a:[
 ['Quelle fraction du réservoir est pleine ?','{7/12}','{9/12} − {4/12} + {2/12} = {7/12}'],
 ['Le réservoir contient 60 L au maximum. Combien de litres manque-t-il ?','25 L','60 × {5/12} = 25']]},
{n:3,s:'La journée de Yanis',t:'Yanis passe {1/3} de sa journée à dormir, {1/4} à l’école et {1/8} à jouer.',a:[
 ['Quelle fraction de la journée reste-t-il ? Combien d’heures ?','{7/24}, soit 7 h','{8/24} + {6/24} + {3/24} = {17/24} // 24 − 17 = 7'],
 ['Il voudrait lire {1/12} de la journée. Est-ce raisonnable ?','Cela fait 2 h : c’est beaucoup, mais possible dans les 7 h.','24 ÷ 12 = 2'],
 ['Trouve deux fractions de dénominateurs différents dont la somme est {1/2}.','Par exemple {1/3} + {1/6}','{2/6} + {1/6} = {1/2}']]}],
fmul:[
{n:1,s:'Fractions répétées',a:[
 ['Une recette demande {3/4} de tasse de lait. Combien pour 6 recettes ?','4{1/2} tasses','6 × {3/4} = {18/4} // {18/4} = 4,5'],
 ['Écris 3{2/5} en fraction, puis multiplie par 4.','{68/5} = 13{3/5}','{17/5} × 4 = {68/5}']]},
{n:2,s:'La fraction d’une quantité',t:'Une école a 360 élèves. {5/9} sont des filles. {3/10} des filles font du soccer.',a:[
 ['Combien de filles font du soccer ?','60','360 × {5/9} = 200 // 200 × {3/10} = 60'],
 ['Un quart des garçons font aussi du soccer. Quelle fraction de l’école fait du soccer ?','{5/18}','360 − 200 = 160 // 160 ÷ 4 = 40 // 60 + 40 = 100','{100/360} = {5/18}']]},
{n:3,s:'La balle qui rebondit',t:'Une balle tombe de 81 cm. À chaque rebond, elle remonte aux {2/3} de la hauteur.',a:[
 ['Quelle hauteur atteint-elle après chacun des 4 premiers rebonds ?','54, 36, 24 et 16 cm','81 × {2/3} = 54 // 54 × {2/3} = 36 // 36 × {2/3} = 24 // 24 × {2/3} = 16'],
 ['Quelle distance a-t-elle parcourue en touchant le sol pour la 4e fois ?','309 cm','Descente de 81, puis montées et descentes de 54, 36 et 24. // 81 + 2 × (54 + 36 + 24) = 309']]}],
formes:[
{n:1,s:'Le tableau à compléter',a:[
 ['Écris en décimal et en pourcentage : {3/5}, {7/20}, {1/8}.','0,6 = 60 % ; 0,35 = 35 % ; 0,125 = 12,5 %','3 ÷ 5 = 0,6 // 7 ÷ 20 = 0,35 // 1 ÷ 8 = 0,125'],
 ['Écris 0,45 et 72 % en fractions simplifiées.','{9/20} et {18/25}','{45/100} = {9/20} // {72/100} = {18/25}']]},
{n:2,s:'Qui a le mieux tiré ?',t:'Au basket, Ines réussit 14 lancers sur 20, Adam 18 sur 25, Noé 65 % et Lou {7/10}.',a:[
 ['Classe-les du meilleur au moins bon.','Adam, puis Ines et Lou à égalité, puis Noé','14 ÷ 20 = 0,7 // 18 ÷ 25 = 0,72 // 7 ÷ 10 = 0,7'],
 ['Noé lance encore 10 fois et réussit tout. Il avait lancé 40 fois. Quel est son nouveau pourcentage ?','72 %','40 × 0,65 = 26 // (26 + 10) ÷ (40 + 10) = 0,72']]},
{n:3,s:'Entre deux nombres',a:[
 ['Trouve une fraction entre {1/3} et {1/2}, puis un pourcentage entre les mêmes nombres.','Par exemple {5/12} et 40 %','{4/12} < {5/12} < {6/12} // 0,4 > 0,34'],
 ['« 0,3 et {1/3}, c’est pareil. » Prouve que c’est faux.','{1/3} est un peu plus grand.','3 × 0,3 = 0,9 // 3 × {1/3} = 1'],
 ['Sur 90 élèves, quelle est la différence entre 30 % et {1/3} ?','3 élèves','90 × 0,3 = 27 // 90 ÷ 3 = 30 // 30 − 27 = 3']]}],
decimaux:[
{n:1,s:'Placer la virgule',a:[
 ['Sachant que 36 × 24 = 864, trouve 3,6 × 2,4 et 0,36 × 24.','8,64 et 8,64','3,6 × 2,4 = 8,64 // 0,36 × 24 = 8,64'],
 ['Calcule 9,6 ÷ 0,4.','24','Multiplie les deux nombres par 10. // 96 ÷ 4 = 24']]},
{n:2,s:'Au marché',t:'Tomates : 3,80 $ le kg. Dattes : 11,50 $ le kg. Olives : 9,20 $ le kg.',a:[
 ['On achète 1,5 kg de tomates, 0,8 kg de dattes et 0,25 kg d’olives. Combien paie-t-on ?','17,20 $','3,8 × 1,5 = 5,7 // 11,5 × 0,8 = 9,2 // 9,2 × 0,25 = 2,3 // 5,7 + 9,2 + 2,3 = 17,2'],
 ['Avec les 2,80 $ qui restent d’un billet de 20 $, quelle masse de tomates peut-on ajouter, au centième près, sans dépasser ?','0,73 kg','2,8 ÷ 3,8 ≈ 0,737','On garde 0,73 : à 0,74 kg, on dépasserait. // 0,74 × 3,8 = 2,812']]},
{n:3,s:'Multiplier rend-il plus grand ?',a:[
 ['Compare 12 et 12 × 0,75, puis 12 et 12 ÷ 0,75. Écris une règle.','9 et 16','12 × 0,75 = 9 // 12 ÷ 0,75 = 16','Multiplier par un nombre plus petit que 1 donne moins. Diviser par un nombre plus petit que 1 donne plus.'],
 ['Un rouleau de ruban mesure 7,2 m. On coupe des bouts de 0,45 m. Combien de bouts obtient-on ? Combien de boîtes peut-on décorer s’il faut 3 bouts par boîte ?','16 bouts ; 5 boîtes','7,2 ÷ 0,45 = 16 // 16 ÷ 3 ≈ 5,3']]}],
pct:[
{n:1,s:'Rabais et taxes',t:'Un manteau coûte 80 $. Il y a un rabais de 25 %.',a:[
 ['Quel est le prix après rabais ?','60 $','80 × 0,25 = 20 // 80 − 20 = 60'],
 ['On ajoute 15 % de taxes. Combien paie-t-on ?','69 $','60 × 0,15 = 9 // 60 + 9 = 69']]},
{n:2,s:'Retrouver le total',t:'30 % des élèves d’une école viennent à pied. Cela fait 135 élèves.',a:[
 ['Combien d’élèves a l’école ?','450','135 ÷ 3 = 45 // 45 × 10 = 450'],
 ['Parmi les autres, 80 % prennent l’autobus. Combien viennent autrement ?','63','450 − 135 = 315 // 315 × 0,2 = 63']]},
{n:3,s:'Deux rabais',t:'Magasin A : 20 % de rabais, puis encore 20 % à la caisse. Magasin B : 40 % de rabais.',a:[
 ['Compare les prix pour un jeu de 50 $.','A : 32 $ ; B : 30 $','50 × 0,8 = 40 // 40 × 0,8 = 32 // 50 × 0,6 = 30'],
 ['À quel rabais unique correspond le magasin A ?','36 %','(50 − 32) ÷ 50 = 0,36'],
 ['Un prix monte de 10 %, puis baisse de 10 %. Revient-il au départ ? Essaie avec 200 $.','Non : 198 $','200 × 1,1 = 220 // 220 × 0,9 = 198']]}],
proportion:[
{n:1,s:'La recette',t:'Pour 6 personnes : 450 g de semoule, 3 carottes, 1,2 L de bouillon.',a:[
 ['Trouve les quantités pour 10 personnes.','750 g, 5 carottes, 2 L','450 ÷ 6 × 10 = 750 // 3 ÷ 6 × 10 = 5 // 1,2 ÷ 6 × 10 = 2'],
 ['On a seulement 600 g de semoule. Pour combien de personnes ?','8','450 ÷ 6 = 75 // 600 ÷ 75 = 8']]},
{n:2,s:'La carte',t:'Sur une carte à l’échelle 1 : 250 000, deux villages sont à 6 cm.',a:[
 ['Quelle est la distance réelle en kilomètres ?','15 km','6 × 250000 = 1500000','1 500 000 cm = 15 km.'],
 ['On y va à vélo à 20 km/h, en partant à 9 h 40. À quelle heure arrive-t-on ?','10 h 25','15 ÷ 20 × 60 = 45'],
 ['Une route de 40 km mesure combien de centimètres sur la carte ?','16 cm','1 cm représente 2,5 km. // 40 ÷ 2,5 = 16']]},
{n:3,s:'Proportionnel ou non ?',a:[
 ['Dis si c’est proportionnel et explique : le prix de crayons identiques, l’âge et la taille, le temps de cuisson de 1 ou de 5 œufs, la distance à vitesse constante.','Oui, non, non, oui','Si on double l’un, l’autre double-t-il ?'],
 ['3 peintres peignent une école en 8 jours. Combien de jours pour 6 peintres au même rythme ? Est-ce proportionnel ?','4 jours ; non','Il faut 24 jours de travail en tout. // 3 × 8 = 24 // 24 ÷ 6 = 4','Quand le nombre de peintres double, le temps est divisé par 2.']]}],
angles:[
{n:1,s:'L’angle manquant',a:[
 ['Un triangle a des angles de 47° et 68°. Trouve le troisième.','65°','180 − 47 − 68 = 65'],
 ['Un triangle isocèle a un angle au sommet de 40°. Trouve les deux autres.','70° chacun','(180 − 40) ÷ 2 = 70']]},
{n:2,s:'Dans un quadrilatère',a:[
 ['Coupe un quadrilatère en deux triangles. Quelle est la somme de ses angles ?','360°','2 × 180 = 360'],
 ['Un quadrilatère a des angles de 95°, 110° et 72°. Trouve le quatrième.','83°','360 − 95 − 110 − 72 = 83'],
 ['Continue avec un pentagone et un hexagone. Trouve la règle.','540° et 720° ; (nombre de côtés − 2) × 180','3 × 180 = 540 // 4 × 180 = 720']]},
{n:3,s:'Les aiguilles de l’horloge',a:[
 ['Quel angle forment les aiguilles à 4 h ? Et à 6 h 30 ?','120° ; 15°','360 ÷ 12 = 30 // 4 × 30 = 120','À 6 h 30, la petite aiguille est à mi-chemin entre 6 et 7. // 30 ÷ 2 = 15'],
 ['De combien de degrés la petite aiguille tourne-t-elle en 20 minutes ?','10°','30 ÷ 3 = 10'],
 ['Quel est le petit angle à 3 h 20 ?','20°','Grande aiguille : // 4 × 30 = 120','Petite aiguille : // 3 × 30 + 10 = 100 // 120 − 100 = 20']]}],
solides:[
{n:1,s:'Faces, sommets, arêtes',a:[
 ['Complète pour un prisme à base triangulaire et une pyramide à base carrée : faces, sommets, arêtes.','Prisme : 5, 6, 9 ; pyramide : 5, 5, 8','Vérifie avec Euler : faces + sommets = arêtes + 2. // 5 + 6 = 9 + 2 // 5 + 5 = 8 + 2']]},
{n:2,s:'Le solide caché',t:'Un polyèdre a 12 sommets et 18 arêtes. Deux de ses faces sont parallèles et identiques.',a:[
 ['Combien a-t-il de faces ? Quel est ce solide ?','8 faces ; prisme à base hexagonale','18 + 2 − 12 = 8','2 bases et 6 côtés.'],
 ['On coupe un coin d’un cube. Combien le nouveau solide a-t-il de faces, de sommets et d’arêtes ?','7, 10, 15','6 + 1 = 7 // 8 − 1 + 3 = 10 // 12 + 3 = 15','Vérification : // 7 + 10 = 15 + 2']]},
{n:3,s:'Le cube peint',t:'On peint l’extérieur d’un cube de 3 cm de côté, puis on le coupe en petits cubes de 1 cm.',a:[
 ['Combien de petits cubes ont 3, 2, 1 et 0 faces peintes ?','8, 12, 6 et 1','Coins, arêtes, centres des faces, cœur. // 8 + 12 + 6 + 1 = 27'],
 ['Même question avec un cube de 4 cm.','8, 24, 24 et 8','12 × 2 = 24 // 6 × 4 = 24 // 2³ = 8 // 8 + 24 + 24 + 8 = 64']]}],
plan:[
{n:1,s:'Déplacer un triangle',t:'A(1, 2), B(4, 2), C(1, 6).',a:[
 ['Trace-le. Écris les sommets après une translation de 5 vers la gauche et 3 vers le bas.','A’(−4, −1), B’(−1, −1), C’(−4, 3)','1 − 5 = −4 // 2 − 3 = −1 // 4 − 5 = −1 // 6 − 3 = 3'],
 ['Écris les sommets après une réflexion par rapport à l’axe vertical.','(−1, 2), (−4, 2), (−1, 6)','La première coordonnée change de signe.'],
 ['Quelle est l’aire du triangle ? Change-t-elle ?','6 unités carrées ; non','3 × 4 ÷ 2 = 6']]},
{n:2,s:'Le sommet perdu',t:'Trois sommets d’un rectangle sont (−3, 4), (5, 4) et (5, −2).',a:[
 ['Trouve le quatrième, le périmètre et l’aire.','(−3, −2) ; 28 ; 48','5 − (−3) = 8 // 4 − (−2) = 6 // 2 × (8 + 6) = 28 // 8 × 6 = 48'],
 ['Où est le centre du rectangle ?','(1, 1)','(−3 + 5) ÷ 2 = 1 // (4 − 2) ÷ 2 = 1']]},
{n:3,s:'La chasse au trésor',t:'Le trésor est au départ en (2, −3). On le déplace par réflexion sur l’axe horizontal, puis par translation de 6 à gauche et 1 en haut, puis par réflexion sur l’axe vertical.',a:[
 ['Où est-il à la fin ?','(4, 4)','(2, 3), puis (−4, 4), puis (4, 4).'],
 ['Trouve une seule translation qui va du départ à l’arrivée.','2 à droite et 7 en haut','4 − 2 = 2 // 4 − (−3) = 7'],
 ['Invente un trajet de trois étapes qui revient au point de départ.','Par exemple : 4 à droite, puis 2 en haut, puis 4 à gauche et 2 en bas','Vérifie en traçant chaque point.']]}],
aire:[
{n:1,s:'La boîte',t:'Une boîte mesure 30 cm sur 20 cm sur 15 cm.',a:[
 ['Trouve son volume en cm³ et en litres.','9 000 cm³ = 9 L','30 × 20 × 15 = 9000 // 9000 ÷ 1000 = 9'],
 ['Trouve l’aire de carton nécessaire, sans les rabats.','2 700 cm²','2 × (30 × 20 + 30 × 15 + 20 × 15) = 2700']]},
{n:2,s:'Le terrain en L',t:'Un terrain de 25 m sur 18 m a perdu un coin rectangulaire de 10 m sur 6 m.',a:[
 ['Trouve son aire et son périmètre.','390 m² ; 86 m','25 × 18 − 10 × 6 = 390 // 2 × (25 + 18) = 86','Enlever un coin ne change pas le périmètre.'],
 ['Un sac de semences couvre 35 m² et coûte 12,75 $. Combien coûte le gazon ?','153 $','390 ÷ 35 ≈ 11,1','Il faut 12 sacs. // 12 × 12,75 = 153']]},
{n:3,s:'L’aquarium',t:'Un aquarium mesure 60 cm sur 25 cm sur 40 cm. L’eau arrive à 30 cm.',a:[
 ['Combien de litres d’eau contient-il ?','45 L','60 × 25 × 30 = 45000 // 45000 ÷ 1000 = 45'],
 ['On y pose une pierre et l’eau monte de 2 cm. Quel est le volume de la pierre ?','3 000 cm³','60 × 25 × 2 = 3000'],
 ['Combien de pierres pareilles peut-on ajouter en tout avant que l’eau déborde ?','5','40 − 30 = 10 // 10 ÷ 2 = 5'],
 ['Si l’on double les trois dimensions, par combien le volume est-il multiplié ?','8','2 × 2 × 2 = 8']]}],
unites:[
{n:1,s:'Convertir',a:[
 ['Écris en mètres : 3,45 km ; 780 cm ; 65 mm.','3 450 m ; 7,8 m ; 0,065 m','3,45 × 1000 = 3450 // 780 ÷ 100 = 7,8 // 65 ÷ 1000 = 0,065'],
 ['Écris 2,5 m² en cm².','25 000 cm²','1 m² = 10 000 cm², car 100 × 100. // 2,5 × 10000 = 25000']]},
{n:2,s:'La fontaine de l’école',t:'Un robinet qui fuit perd 15 mL par minute.',a:[
 ['Combien de litres perd-il en une journée ?','21,6 L','15 × 60 × 24 = 21600 // 21600 ÷ 1000 = 21,6'],
 ['Combien de gourdes de 750 mL cela remplirait-il ?','28 gourdes pleines','21600 ÷ 750 = 28,8']]},
{n:3,s:'La file de fourmis',t:'Des fourmis de 6 mm marchent à la file, avec 4 mm entre deux fourmis.',a:[
 ['Combien de fourmis y a-t-il dans une file d’environ 1 km ?','100 000','6 + 4 = 10 // 1000000 ÷ 10 = 100000','1 km = 1 000 000 mm.'],
 ['Une fourmi pèse 5 mg. Quelle est la masse de toute la file, en grammes ?','500 g','100000 × 5 ÷ 1000 = 500'],
 ['Elles avancent à 3 cm par seconde. En combien d’heures font-elles 1 km, au dixième ?','Environ 9,3 h','100000 ÷ 3 ÷ 3600 ≈ 9,3']]}],
moyenne:[
{n:1,s:'Les notes de Rayan',t:'78, 85, 92, 70 et 85.',a:[
 ['Calcule la moyenne et l’étendue.','82 ; 22','(78 + 85 + 92 + 70 + 85) ÷ 5 = 82 // 92 − 70 = 22'],
 ['Quelle note lui faut-il au 6e examen pour une moyenne de 84 ?','94','84 × 6 = 504 // 504 − 82 × 5 = 94']]},
{n:2,s:'Le diagramme circulaire',t:'Sur 240 élèves : 90 aiment le soccer, 60 la natation, 50 le basket et le reste l’escalade.',a:[
 ['Trouve l’angle de chaque secteur.','135°, 90°, 75° et 60°','240 − 90 − 60 − 50 = 40 // 90 ÷ 240 × 360 = 135 // 60 ÷ 240 × 360 = 90 // 50 ÷ 240 × 360 = 75 // 40 ÷ 240 × 360 = 60'],
 ['Trace le diagramme et vérifie la somme.','360°','135 + 90 + 75 + 60 = 360']]},
{n:3,s:'La moyenne trompeuse',t:'Salaires de cinq employés : 30 000 $, 32 000 $, 31 000 $, 34 000 $ et 223 000 $ pour le patron.',a:[
 ['Calcule la moyenne. Représente-t-elle bien le groupe ?','70 000 $ ; non','(30000 + 32000 + 31000 + 34000 + 223000) ÷ 5 = 70000','Quatre personnes sur cinq gagnent moins de la moitié.'],
 ['Calcule la moyenne sans le patron.','31 750 $','(30000 + 32000 + 31000 + 34000) ÷ 4 = 31750'],
 ['La moyenne de 4 nombres est 15. Trois d’entre eux sont 12, 18 et 9. Trouve l’autre.','21','4 × 15 = 60 // 60 − 12 − 18 − 9 = 21']]}],
hasard:[
{n:1,s:'Pièce et dé',t:'On lance une pièce et un dé à 6 faces.',a:[
 ['Fais un arbre. Combien y a-t-il de résultats ?','12','2 × 6 = 12'],
 ['Quelle est la probabilité d’avoir pile et un nombre plus grand que 4 ?','{1/6}','Pile-5 et pile-6. // {2/12} = {1/6}']]},
{n:2,s:'Deux billes',t:'Un sac contient 3 billes rouges et 2 bleues. On en tire une, on la remet, puis on en tire une autre.',a:[
 ['Quelle est la probabilité de tirer deux rouges ?','{9/25}','5 × 5 = 25 // 3 × 3 = 9'],
 ['Et de tirer deux billes de la même couleur ?','{13/25}','3 × 3 + 2 × 2 = 13'],
 ['Sans remettre la première bille, quelle est la probabilité de deux rouges ?','{3/10}','5 × 4 = 20 // 3 × 2 = 6 // {6/20} = {3/10}']]},
{n:3,s:'Un jeu juste ?',t:'On lance deux dés. Aya gagne si la somme est 7, Sami si la somme est 2, 3, 4 ou 12.',a:[
 ['Fais un tableau des 36 sommes. Qui a le plus de chances ?','Aya 6 sur 36, Sami 7 sur 36 : Sami','Somme 2 : 1 ; somme 3 : 2 ; somme 4 : 3 ; somme 12 : 1. // 1 + 2 + 3 + 1 = 7'],
 ['Change la règle de Sami pour que le jeu soit juste.','Par exemple : sommes 2, 3 et 4','1 + 2 + 3 = 6'],
 ['Sur 180 parties, combien de fois Aya devrait-elle gagner environ ?','30 fois','180 × {6/36} = 30']]}],
});
