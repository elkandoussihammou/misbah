/* Maths, 2e secondaire : problèmes et défis, à résoudre sur papier. Voir DEF dans moteur.js. Énoncés écrits pour Misbah. */
DEF('maths-s2',{
relatifs:[
{n:1,s:'Chaînes d’opérations',t:'Calcule en montrant une étape par ligne.',a:[
 ['−8 + 3 × (−5) − (−12)','−11','Multiplication d’abord. // −8 − 15 + 12 = −11'],
 ['(−6)² ÷ (−4) + 2 × (−3)³','−63','(−6)² = 36 // (−3)³ = −27','36 ÷ (−4) + 2 × (−27) = −63'],
 ['−4² + (−4)²','0','−4² = −16 : l’exposant touche seulement le 4.','−16 + 16 = 0'],
 ['[5 − (−7 + 2)] × (−3) + 18 ÷ (−9)','−32','−7 + 2 = −5 // 5 − (−5) = 10','10 × (−3) + 18 ÷ (−9) = −32']]},
{n:2,s:'La semaine de la mine',t:'Un ascenseur de mine part de l’altitude 45 m. Il descend de 120 m, remonte de 35 m, puis descend trois fois de suite de 28 m.',a:[
 ['Écris une seule chaîne d’opérations et calcule l’altitude finale.','−124 m','45 − 120 + 35 + 3 × (−28) = −124'],
 ['Combien de mètres a-t-il parcourus en tout ?','239 m','120 + 35 + 3 × 28 = 239'],
 ['Il remonte à la surface, à 45 m, à 2 m par seconde. Combien de temps prend-il ?','1 min 24,5 s','45 − (−124) = 169 // 169 ÷ 2 = 84,5']]},
{n:2,s:'Le compte en banque',t:'Le solde de Rayan est de −35 $. Il dépose 3 chèques de 48 $, paie 2 factures de 67 $ et reçoit le remboursement d’un frais de 12 $.',a:[
 ['Trouve son nouveau solde.','−13 $','−35 + 3 × 48 − 2 × 67 + 12 = −13'],
 ['La banque prend 5 $ par jour où le solde est négatif. Après combien de jours le solde passe-t-il sous −50 $ ?','8 jours','−13 − 5 × 7 = −48 // −13 − 5 × 8 = −53']]},
{n:3,s:'Placer des parenthèses',t:'Ajoute des parenthèses pour rendre chaque égalité vraie.',a:[
 ['−3 + 5 × −2 − 4 = −8','(−3 + 5) × (−2) − 4 = −8','2 × (−2) − 4 = −8'],
 ['12 − 8 ÷ −2 + 6 = 10','12 − 8 ÷ (−2 + 6) = 10','8 ÷ 4 = 2 // 12 − 2 = 10'],
 ['−2 × 3 − 7² = −32','−2 × (3 − 7)² = −32','(3 − 7)² = 16 // −2 × 16 = −32']]},
{n:3,s:'Signes en folie',a:[
 ['Le produit de 5 nombres non nuls est négatif. Combien de ces nombres peuvent être négatifs ?','1, 3 ou 5','Un produit est négatif si le nombre de facteurs négatifs est impair.'],
 ['Calcule 1 − 2 + 3 − 4 + 5 − 6 + … + 99 − 100.','−50','Il y a 50 paires et chaque paire vaut −1. // 50 × (−1) = −50'],
 ['Calcule (−1)¹ + (−1)² + (−1)³ + … + (−1)²⁰²⁷.','−1','Les termes valent −1, 1, −1, 1… Ils s’annulent deux par deux.','2027 est impair : il reste le dernier terme, −1.'],
 ['Trouve deux entiers dont la somme est −5 et le produit −84.','−12 et 7','−12 + 7 = −5 // −12 × 7 = −84']]}],
fractions:[
{n:1,s:'Quatre calculs',a:[
 ['−{3/4} + {5/6}','{1/12}','−{9/12} + {10/12} = {1/12}'],
 ['{2/3} × (−{9/10}) ÷ {3/5}','−1','{2/3} × (−{9/10}) = −{3/5}','−{3/5} ÷ {3/5} = −1'],
 ['2{1/2} − 3{2/3}','−1{1/6}','{5/2} − {11/3} = {15/6} − {22/6} = −{7/6}'],
 ['({1/2} − {3/4})² × (−8)','−{1/2}','(−{1/4})² = {1/16}','{1/16} × (−8) = −{1/2}']]},
{n:2,s:'L’héritage du jardin',t:'Un terrain est partagé ainsi : {1/3} pour les légumes, {2/5} du reste pour les fleurs et ce qui reste pour la pelouse.',a:[
 ['Quelle fraction du terrain reçoit chaque partie ?','Légumes {1/3}, fleurs {4/15}, pelouse {2/5}','Reste après les légumes : {2/3}. // {2/5} × {2/3} = {4/15}','1 − {1/3} − {4/15} = {6/15} = {2/5}'],
 ['La pelouse mesure 84 m². Quelle est l’aire du terrain ?','210 m²','84 ÷ {2/5} = 84 × {5/2} = 210'],
 ['On transforme le quart de la pelouse en fleurs. Quelle fraction du terrain est maintenant en fleurs ?','{11/30}','{1/4} × {2/5} = {1/10} // {4/15} + {1/10} = {11/30}']]},
{n:2,s:'La recette',t:'Une recette pour 8 biscuits demande {3/4} de tasse de sucre et 1{1/3} tasse de farine.',a:[
 ['Combien de sucre et de farine faut-il pour 20 biscuits ?','1{7/8} tasse de sucre et 3{1/3} tasses de farine','20 ÷ 8 = {5/2}','{3/4} × {5/2} = {15/8} // {4/3} × {5/2} = {10/3}'],
 ['On a 6 tasses de farine. Combien de biscuits au maximum ?','36 biscuits','Farine par biscuit. // {4/3} ÷ 8 = {1/6} // 6 ÷ {1/6} = 36']]},
{n:3,s:'Les fractions égyptiennes',t:'Les anciens Égyptiens écrivaient les fractions comme une somme de fractions différentes dont le numérateur est 1.',a:[
 ['Écris {3/4} et {5/6} de cette façon.','{1/2} + {1/4} ; {1/2} + {1/3}','{1/2} + {1/4} = {3/4} // {1/2} + {1/3} = {5/6}'],
 ['Écris {2/5} de cette façon.','{1/3} + {1/15}','Enlève la plus grande fraction possible. // {2/5} − {1/3} = {1/15}'],
 ['Prouve que {1/n} = {1/n + 1} + {1/n(n + 1)}, puis écris {1/6} comme une somme de deux fractions.','{1/6} = {1/7} + {1/42}','Même dénominateur. // {n/n(n + 1)} + {1/n(n + 1)} = {n + 1/n(n + 1)} = {1/n}']]},
{n:3,s:'Le voyageur et le puits',t:'Un voyageur boit {1/4} de sa gourde, puis {1/3} de ce qui reste, puis {1/2} de ce qui reste. Il a encore 250 mL.',a:[
 ['Quelle était la capacité de la gourde, pleine au départ ?','1 L','Il reste {3/4}, puis {2/3} de cela, puis {1/2} de cela. // {3/4} × {2/3} × {1/2} = {1/4}','250 × 4 = 1000'],
 ['Que remarques-tu sur les quantités bues à chaque fois ?','Il boit toujours 250 mL.','1000 ÷ 4 = 250 // 750 ÷ 3 = 250 // 500 ÷ 2 = 250']]}],
rapports:[
{n:1,s:'Comparer des taux',t:'Laquelle des offres est la meilleure ? Montre le taux unitaire.',a:[
 ['450 g de fromage à 7,20 $ ou 700 g à 10,50 $','700 g','7,2 ÷ 4,5 = 1,6 // 10,5 ÷ 7 = 1,5','1,60 $ contre 1,50 $ pour 100 g.'],
 ['12 rouleaux de 180 feuilles à 8,64 $ ou 8 rouleaux de 260 feuilles à 8,32 $','C’est égal.','12 × 180 = 2160 // 864 ÷ 2160 = 0,4','8 × 260 = 2080 // 832 ÷ 2080 = 0,4','0,4 ¢ par feuille dans les deux cas.']]},
{n:2,s:'La peinture',t:'Un peintre mélange du bleu et du jaune dans le rapport 3 : 5 pour obtenir un vert.',a:[
 ['Il lui faut 20 L de vert. Combien de chaque couleur ?','7,5 L de bleu et 12,5 L de jaune','20 ÷ 8 = 2,5 // 3 × 2,5 = 7,5 // 5 × 2,5 = 12,5'],
 ['Il a 12 L de bleu et 18 L de jaune. Combien de litres de vert peut-il faire au maximum ?','28,8 L','Le bleu permet 4 parts, le jaune 3,6 parts. // 12 ÷ 3 = 4 // 18 ÷ 5 = 3,6 // 3,6 × 8 = 28,8'],
 ['Il a mélangé 4 L de bleu et 6 L de jaune par erreur. Que doit-il ajouter pour avoir le bon vert ?','{2/3} L de jaune','{4/3} × 5 = {20/3} // {20/3} − 6 = {2/3}']]},
{n:2,s:'La consommation',t:'Une auto A consomme 31,5 L pour 450 km. Une auto B consomme 23,4 L pour 360 km.',a:[
 ['Trouve leur consommation aux 100 km.','7 L et 6,5 L','31,5 ÷ 4,5 = 7 // 23,4 ÷ 3,6 = 6,5'],
 ['L’essence coûte 1,60 $ le litre et on roule 18 000 km par an. Combien B fait-elle économiser ?','144 $','(7 − 6,5) × 180 = 90 // 90 × 1,6 = 144'],
 ['B coûte 720 $ de plus à l’achat. En combien d’années l’économie rembourse-t-elle cette différence ?','5 ans','720 ÷ 144 = 5']]},
{n:3,s:'Deux rapports à combiner',t:'Dans une chorale, le rapport des sopranos aux altos est de 3 : 2. Le rapport des altos aux ténors est de 5 : 4.',a:[
 ['Trouve le rapport des sopranos aux ténors.','15 : 8','Donne aux altos le même nombre, 10. // 3 : 2 = 15 : 10 // 5 : 4 = 10 : 8'],
 ['La chorale compte 66 personnes. Combien y en a-t-il dans chaque groupe ?','30, 20 et 16','15 + 10 + 8 = 33 // 66 ÷ 33 = 2']]},
{n:3,s:'Les roues dentées',t:'Une roue de 24 dents entraîne une roue de 36 dents, qui entraîne une roue de 16 dents.',a:[
 ['La première fait 30 tours. Combien de tours font les deux autres ?','20 tours et 45 tours','30 × 24 ÷ 36 = 20 // 30 × 24 ÷ 16 = 45'],
 ['La roue du milieu change-t-elle le rapport entre la première et la dernière ? Prouve-le.','Non','Le nombre de dents qui passent est le même pour toutes. // 30 × 24 = 720 // 720 ÷ 16 = 45'],
 ['Après combien de tours de la première les trois roues reviennent-elles ensemble à leur position de départ ?','6 tours','PPCM(24, 36, 16) = 144 dents. // 144 ÷ 24 = 6']]}],
direct:[
{n:1,s:'Proportionnel ou non ?',a:[
 ['Table : x = 4, 6, 10 ; y = 14, 21, 35. Est-ce proportionnel ? Trouve y si x = 15.','Oui ; 52,5','14 ÷ 4 = 3,5 // 21 ÷ 6 = 3,5 // 35 ÷ 10 = 3,5 // 15 × 3,5 = 52,5'],
 ['Un taxi demande 12 $ pour 4 km et 18 $ pour 7 km. Est-ce proportionnel ?','Non','12 ÷ 4 = 3 // 18 ÷ 7 ≈ 2,57'],
 ['Résous {x/18} = {35/42}.','x = 15','18 × 35 ÷ 42 = 15']]},
{n:2,s:'Le plan de la maison',t:'Sur un plan, 3 cm représentent 2 m.',a:[
 ['Une chambre mesure 6 cm sur 5,4 cm sur le plan. Trouve ses dimensions réelles et son aire.','4 m sur 3,6 m ; 14,4 m²','6 × 2 ÷ 3 = 4 // 5,4 × 2 ÷ 3 = 3,6 // 4 × 3,6 = 14,4'],
 ['Écris l’échelle sous la forme d’un rapport en nombres entiers simplifiés.','3 : 200','2 m = 200 cm'],
 ['Un tapis réel de 2,5 m² occupe quelle aire sur le plan ?','5,625 cm²','1 m² réel devient 1,5 cm sur 1,5 cm. // 1,5² = 2,25 // 2,5 × 2,25 = 5,625']]},
{n:2,s:'Partager selon le travail',t:'Trois amis ont peint une clôture et reçu 270 $. Ils ont travaillé 4 h, 6 h et 5 h.',a:[
 ['Partage l’argent en proportion du temps.','72 $, 108 $ et 90 $','270 ÷ 15 = 18 // 18 × 4 = 72 // 18 × 6 = 108 // 18 × 5 = 90'],
 ['Le deuxième avait travaillé 2 h de plus sans le dire. Combien aurait-il reçu ?','Environ 127,06 $','Il aurait 8 h sur 17. // 270 × 8 ÷ 17 ≈ 127,06']]},
{n:3,s:'L’ombre et l’heure',t:'Un poteau de 1,2 m fait une ombre de 0,9 m. Au même moment, une tour fait une ombre de 27 m.',a:[
 ['Quelle est la hauteur de la tour ?','36 m','1,2 × 27 ÷ 0,9 = 36'],
 ['Une heure plus tard, l’ombre du poteau mesure 1,5 m. De combien l’ombre de la tour s’est-elle allongée ?','De 18 m','36 × 1,5 ÷ 1,2 = 45 // 45 − 27 = 18'],
 ['À ce moment, l’ombre d’une personne de 1,6 m touche exactement le bout de l’ombre de la tour. À quelle distance de la tour est-elle debout, si elle est dans cette ombre ?','43 m','Ombre de la personne. // 1,6 × 1,5 ÷ 1,2 = 2 // 45 − 2 = 43']]},
{n:3,s:'L’horloge en retard',t:'Une horloge prend 4 minutes de retard toutes les 6 heures. On la met à l’heure à midi.',a:[
 ['Quelle heure indique-t-elle le lendemain à midi ?','11 h 44','24 ÷ 6 × 4 = 16'],
 ['Elle indique 17 h 56 le même jour. Quelle est la vraie heure ?','18 h','En 6 h vraies, elle avance de 5 h 56.'],
 ['Après combien de jours indiquera-t-elle de nouveau la bonne heure, sur un cadran de 12 heures ?','45 jours','Il faut 12 h de retard, soit 720 minutes. // 720 ÷ 16 = 45']]}],
inverse:[
{n:1,s:'Produit constant',a:[
 ['8 robinets remplissent un bassin en 6 h. Combien de temps mettent 12 robinets ?','4 h','8 × 6 = 48 // 48 ÷ 12 = 4'],
 ['À 90 km/h, un trajet dure 2 h 40. Combien de temps dure-t-il à 80 km/h ?','3 h','2 h 40 = 160 min // 90 × 160 ÷ 80 = 180'],
 ['x = 3, 5, 8 ; y = 40, 24, 15. Est-ce une situation inversement proportionnelle ?','Oui','3 × 40 = 120 // 5 × 24 = 120 // 8 × 15 = 120']]},
{n:2,s:'La réserve de nourriture',t:'Un refuge a de la nourriture pour 24 chiens pendant 15 jours.',a:[
 ['Combien de jours durerait-elle pour 20 chiens ?','18 jours','24 × 15 ÷ 20 = 18'],
 ['Après 5 jours, 6 chiens arrivent. Combien de jours la réserve dure-t-elle encore ?','8 jours','Portions restantes. // 24 × (15 − 5) = 240 // 240 ÷ 30 = 8'],
 ['Combien de chiens faudrait-il plutôt adopter après 5 jours pour que le reste dure 16 jours ?','9 chiens','240 ÷ 16 = 15 // 24 − 15 = 9']]},
{n:2,s:'Direct ou inverse ?',t:'Pour chaque situation, dis si elle est directe, inverse ou ni l’une ni l’autre. Justifie avec un exemple de nombres.',a:[
 ['Le nombre de pages lues et le temps de lecture, à vitesse constante','Directe','Deux fois plus de temps, deux fois plus de pages.'],
 ['La largeur et la longueur de rectangles d’aire 60 cm²','Inverse','5 × 12 = 60 // 6 × 10 = 60'],
 ['La largeur et la longueur de rectangles de périmètre 60 cm','Ni l’une ni l’autre','La somme est constante, pas le produit : 10 et 20, 15 et 15.'],
 ['L’âge d’une enfant et sa taille','Ni l’une ni l’autre','À 10 ans, on ne mesure pas deux fois plus qu’à 5 ans.']]},
{n:3,s:'Trois variables',t:'Cinq imprimantes impriment 600 pages en 4 minutes.',a:[
 ['Combien de pages une imprimante fait-elle en une minute ?','30','600 ÷ 5 ÷ 4 = 30'],
 ['Combien de temps mettent 8 imprimantes pour 1 800 pages ?','7 min 30 s','8 × 30 = 240 // 1800 ÷ 240 = 7,5'],
 ['Combien d’imprimantes faut-il pour 5 000 pages en 10 minutes ?','17','5000 ÷ 300 ≈ 16,7']]},
{n:3,s:'La balançoire',t:'Sur une balançoire à bascule, l’équilibre est atteint quand masse × distance au centre est égal des deux côtés.',a:[
 ['Une enfant de 28 kg est à 1,8 m du centre. Où doit s’asseoir son frère de 42 kg ?','À 1,2 m','28 × 1,8 ÷ 42 = 1,2'],
 ['Leur cousin de 21 kg s’assoit à côté du frère, à 0,8 m du centre. Où le frère doit-il alors se placer ?','À 0,8 m','28 × 1,8 − 21 × 0,8 = 33,6 // 33,6 ÷ 42 = 0,8']]}],
pourcent:[
{n:1,s:'Trois sortes de questions',a:[
 ['Un manteau de 160 $ est réduit de 35 %. Quel est le nouveau prix ?','104 $','160 × 0,65 = 104'],
 ['Une ville passe de 12 500 à 14 000 habitants. Quelle est la hausse en pourcentage ?','12 %','1500 ÷ 12500 = 0,12'],
 ['18 élèves représentent 24 % d’un groupe. Combien d’élèves y a-t-il dans le groupe ?','75','18 ÷ 0,24 = 75']]},
{n:2,s:'Le prix avant les taxes',t:'Au Québec, on ajoute 5 % de TPS et 9,975 % de TVQ au prix affiché, soit 14,975 % en tout.',a:[
 ['Un vélo est affiché 480 $. Quel est le prix total ?','551,88 $','480 × 1,14975 = 551,88'],
 ['Un magasin annonce un rabais de 15 % sur le vélo. Quel est le prix total ?','469,10 $','480 × 0,85 = 408 // 408 × 1,14975 ≈ 469,1'],
 ['Rose a payé 91,98 $ taxes comprises. Quel était le prix affiché ?','80 $','91,98 ÷ 1,14975 = 80'],
 ['Est-ce la même chose de faire le rabais avant ou après les taxes ?','Oui','0,85 × 1,14975 = 1,14975 × 0,85']]},
{n:2,s:'Hausse puis baisse',a:[
 ['Un prix de 200 $ augmente de 20 %, puis baisse de 20 %. Revient-on à 200 $ ?','Non, on obtient 192 $.','200 × 1,2 = 240 // 240 × 0,8 = 192'],
 ['Quel pourcentage de baisse faut-il après une hausse de 25 % pour revenir au départ ?','20 %','1 ÷ 1,25 = 0,8'],
 ['Un magasin annonce « 30 % de rabais, plus 20 % à la caisse ». Quel est le rabais total ?','44 %','0,7 × 0,8 = 0,56 // 1 − 0,56 = 0,44']]},
{n:3,s:'La saumure',t:'Un contenant a 500 g d’eau salée à 12 % de sel.',a:[
 ['Combien d’eau faut-il ajouter pour obtenir 8 % de sel ?','250 g','Sel. // 0,12 × 500 = 60 // 60 ÷ 0,08 = 750 // 750 − 500 = 250'],
 ['Combien de sel faudrait-il plutôt ajouter pour obtenir 20 % ?','50 g','L’eau pure reste la même : 440 g, qui forme alors 80 %. // 440 ÷ 0,8 = 550 // 550 − 500 = 50']]},
{n:3,s:'Le melon d’eau',t:'Un melon de 5 kg contient 98 % d’eau. Au soleil, il sèche et ne contient plus que 96 % d’eau.',a:[
 ['Prédis d’abord sa nouvelle masse, puis calcule-la.','2,5 kg','La partie sèche ne change pas. // 0,02 × 5 = 0,1','Elle représente maintenant 4 %. // 0,1 ÷ 0,04 = 2,5'],
 ['Explique pourquoi le résultat surprend.','La part sèche double en pourcentage, donc la masse totale est divisée par 2.','2 % devient 4 %.']]}],
reduire:[
{n:1,s:'Termes semblables',a:[
 ['7x − 3 + 2x + 8 − 12x','−3x + 5','7 + 2 − 12 = −3 // −3 + 8 = 5'],
 ['4a² − 3a + 5 − a² + 7a − 9','3a² + 4a − 4','a² et a ne sont pas semblables.'],
 ['(5x − 2y) − (3x − 8y + 4)','2x + 6y − 4','Le moins change tous les signes. // 5x − 2y − 3x + 8y − 4'],
 ['{x/2} + {x/3} − {x/6}','{2x/3}','{3x/6} + {2x/6} − {x/6} = {4x/6}']]},
{n:2,s:'Le contour',t:'Une figure en forme de L a des côtés, dans l’ordre, de (3x + 2), 2x, (x + 5), (x + 1), (2x − 3) et (3x + 1).',a:[
 ['Écris son périmètre réduit.','12x + 6','3 + 2 + 1 + 1 + 2 + 3 = 12 // 2 + 5 + 1 − 3 + 1 = 6'],
 ['Calcule-le si x = 4.','54','12 × 4 + 6 = 54'],
 ['Pour que tous les côtés soient positifs, quelle condition x doit-il respecter ?','x > 1,5','2x − 3 > 0']]},
{n:2,s:'Carrés magiques',t:'Dans un carré magique, chaque ligne, chaque colonne et chaque diagonale ont la même somme. Première ligne : x + 3, x − 4, x + 1. Au centre : x.',a:[
 ['Trouve la somme magique.','3x','x + 3 + x − 4 + x + 1 = 3x'],
 ['Complète le carré.','Ligne 2 : x − 2, x, x + 2 ; ligne 3 : x − 1, x + 4, x − 3','Diagonale : 3x − (x + 3) − x = x − 3.','Autre diagonale : 3x − (x + 1) − x = x − 1.','Colonne 1 : 3x − (x + 3) − (x − 1) = x − 2.'],
 ['Pour quelle valeur de x la somme est-elle 27 ? Écris le carré.','x = 9 : 12, 5, 10 ; 7, 9, 11 ; 8, 13, 6','3x = 27']]},
{n:3,s:'Le tour de magie',t:'« Pense à un nombre. Ajoute 7. Multiplie par 2. Enlève 4. Divise par 2. Enlève ton nombre de départ. »',a:[
 ['Fais deux essais.','On trouve toujours 5.','Avec 3. // ((3 + 7) × 2 − 4) ÷ 2 − 3 = 5','Avec 10. // ((10 + 7) × 2 − 4) ÷ 2 − 10 = 5'],
 ['Prouve que le résultat est toujours 5.','(2x + 10) ÷ 2 − x = 5','2(x + 7) − 4 = 2x + 10 // x + 5 − x = 5'],
 ['Invente un tour qui donne toujours 3, avec au moins quatre opérations.','Par exemple : ajoute 5, multiplie par 3, enlève 6, divise par 3, enlève ton nombre.','3x + 15 − 6 = 3x + 9 // x + 3 − x = 3']]},
{n:3,s:'Le calendrier',t:'On encadre un carré de 2 cases sur 2 dans un calendrier. Le plus petit nombre est n.',a:[
 ['Écris les quatre nombres et leur somme.','n, n + 1, n + 7, n + 8 ; somme 4n + 16','1 + 7 + 8 = 16'],
 ['La somme est 72. Quels sont les nombres ?','14, 15, 21 et 22','4n = 56 // n = 14 // 14 + 15 + 21 + 22 = 72'],
 ['Prouve que les sommes des deux diagonales sont égales.','n + (n + 8) = (n + 1) + (n + 7) = 2n + 8','Les deux donnent 2n + 8.']]}],
distrib:[
{n:1,s:'Développer et réduire',a:[
 ['3(2x − 5) + 4(x + 6)','10x + 9','6x − 15 + 4x + 24'],
 ['−2(4x − 7) − (x − 3)','−9x + 17','−8x + 14 − x + 3'],
 ['(15x − 20) ÷ 5 + 2x','5x − 4','3x − 4 + 2x'],
 ['{6x + 9/3} − {8x − 4/4}','4','2x + 3 − (2x − 1) // 2x + 3 − 2x + 1']]},
{n:2,s:'Deux rectangles',t:'Un rectangle A mesure 6 sur (2x + 3). Un rectangle B mesure 4 sur (x + 7).',a:[
 ['Écris la somme et la différence de leurs aires (A − B).','16x + 46 ; 8x − 10','12x + 18 + 4x + 28 // 12x + 18 − 4x − 28'],
 ['Pour quelle valeur de x les aires sont-elles égales ?','x = 1,25','8x − 10 = 0 // 10 ÷ 8 = 1,25'],
 ['Laquelle est la plus grande si x = 5 ? De combien ?','A, de 30 unités carrées','8 × 5 − 10 = 30']]},
{n:2,s:'La facture du groupe',t:'Un groupe de x élèves et 2 adultes va au musée. L’entrée est de 9 $ par élève et de 14 $ par adulte, et chaque personne prend un audioguide à 3 $.',a:[
 ['Écris le coût total de deux façons : une avec une parenthèse, une réduite.','9x + 28 + 3(x + 2) = 12x + 34','3(x + 2) = 3x + 6'],
 ['Calcule le coût pour 25 élèves.','334 $','12 × 25 + 34 = 334'],
 ['L’école divise le coût entre les élèves. Combien chacun paie-t-il ?','13,36 $','334 ÷ 25 = 13,36']]},
{n:3,s:'Calcul mental expliqué',t:'La distributivité aide à calculer vite. Montre la décomposition.',a:[
 ['7 × 98','686','7 × (100 − 2) = 700 − 14 = 686'],
 ['25 × 44 + 25 × 56','2 500','25 × (44 + 56) = 25 × 100 = 2500'],
 ['999 × 37','36 963','(1000 − 1) × 37 = 37000 − 37 = 36963']]},
{n:3,s:'L’expression constante',a:[
 ['Trouve k pour que 5(2x + 3) − k(x − 4) ne dépende pas de x. Quelle est alors sa valeur ?','k = 10 ; 55','10x − kx = 0 donne k = 10.','15 + 4 × 10 = 55'],
 ['Trouve a et b pour que 3(x + a) + 2(x − 1) = bx + 13 soit vrai pour tout x.','a = 5 et b = 5','5x + 3a − 2 = bx + 13 // b = 5 // 3a = 15']]}],
evidence:[
{n:1,s:'Mettre en évidence',a:[
 ['18x + 24','6(3x + 4)','PGCD(18, 24) = 6'],
 ['−15a + 10','−5(3a − 2)','−15a ÷ (−5) = 3a // 10 ÷ (−5) = −2'],
 ['12x² − 8x','4x(3x − 2)','PGCD(12, 8) = 4 et x est commun.'],
 ['2πr + 6π','2π(r + 3)','2π est commun.']]},
{n:2,s:'Le jardin partagé',t:'Un jardin rectangulaire a une aire de (35x + 21) m².',a:[
 ['Sa largeur est de 7 m. Trouve sa longueur.','(5x + 3) m','35x + 21 = 7(5x + 3)'],
 ['Son périmètre est de 60 m. Trouve x et l’aire.','x = 4 ; 161 m²','2(7 + 5x + 3) = 60 // 10x + 20 = 60 // x = 4','7 × (5 × 4 + 3) = 161']]},
{n:2,s:'Partager en paquets',t:'Un magasin a 48 crayons rouges et 72 crayons bleus. Il veut faire des paquets identiques, sans reste.',a:[
 ['Quel est le plus grand nombre de paquets ? Que contient chacun ?','24 paquets de 2 rouges et 3 bleus','48 + 72 = 24 × (2 + 3) = 120'],
 ['Chaque paquet est vendu p dollars. Écris les recettes si 5 paquets restent invendus.','19p dollars','24 − 5 = 19'],
 ['Quel lien vois-tu avec la mise en évidence ?','48x + 72y = 24(2x + 3y)','Le facteur commun est le nombre de paquets.']]},
{n:3,s:'Prouver une divisibilité',a:[
 ['Prouve que la somme de trois entiers consécutifs est un multiple de 3.','3(n + 1)','n + n + 1 + n + 2 = 3n + 3'],
 ['Prouve que la somme d’un nombre à deux chiffres et de son renversé est un multiple de 11.','11(d + u)','(10d + u) + (10u + d) = 11d + 11u'],
 ['La somme de quatre entiers consécutifs est-elle un multiple de 4 ?','Jamais','4n + 6 = 4(n + 1) + 2','Il reste toujours 2.']]},
{n:3,s:'Le chemin et le bassin',t:'Un bassin circulaire de rayon r est entouré d’un chemin de 2 m de large.',a:[
 ['Montre que la différence entre les circonférences extérieure et intérieure est toujours 4π.','2π(r + 2) − 2πr = 4π','2πr + 4π − 2πr'],
 ['Une corde fait le tour de la Terre. On veut la soulever de 1 m partout. De combien faut-il l’allonger, au dixième ?','Environ 6,3 m','2π(r + 1) − 2πr = 2π // 2 × π ≈ 6,3','Le rayon de la Terre n’a aucune importance.']]}],
equa1:[
{n:1,s:'Résoudre et vérifier',a:[
 ['5x − 13 = 32','x = 9','5x = 45','Vérifie. // 5 × 9 − 13 = 32'],
 ['{x/4} + 7 = 2','x = −20','{x/4} = −5'],
 ['3(x − 6) = −12','x = 2','x − 6 = −4'],
 ['{2x − 5/3} = 9','x = 16','2x − 5 = 27 // 2x = 32']]},
{n:2,s:'Le vol d’un ballon-sonde',t:'Un ballon part d’une altitude de 340 m et monte de 5 m par seconde. Son altitude est A = 340 + 5t.',a:[
 ['Quand atteint-il 2 000 m ? Réponds en minutes et secondes.','Après 5 min 32 s','5t = 1660 // t = 332 // 332 = 5 × 60 + 32'],
 ['À cette altitude, il descend de 8 m par seconde. Quand touche-t-il un sol situé à 340 m ?','Après 3 min 27,5 s de descente','1660 ÷ 8 = 207,5']]},
{n:2,s:'Trouve l’erreur',t:'Une élève résout 4x + 6 = 30 ainsi : « x + 6 = 7,5, donc x = 1,5 ».',a:[
 ['Vérifie sa réponse.','4 × 1,5 + 6 = 12, et non 30.','4 × 1,5 + 6 = 12'],
 ['Explique l’erreur et corrige.','Elle a divisé par 4 sans diviser le 6 ; x = 6.','Si on divise par 4, il faut diviser tous les termes. // x + 1,5 = 7,5 // x = 6']]},
{n:3,s:'Équations emboîtées',a:[
 ['Résous 2(3(x + 1) − 5) + 4 = 30.','x = 5','2(3(x + 1) − 5) = 26 // 3(x + 1) − 5 = 13 // 3(x + 1) = 18 // x + 1 = 6'],
 ['Résous ({x/2} + 3) ÷ 5 = 2 en défaisant les opérations.','x = 14','{x/2} + 3 = 10 // {x/2} = 7'],
 ['Invente une équation à trois opérations dont la solution est −4.','Par exemple 2(x + 7) − 1 = 5','2 × (−4 + 7) − 1 = 5']]},
{n:3,s:'La balance',t:'Une balance est en équilibre avec 3 cubes et 40 g d’un côté, et 220 g de l’autre.',a:[
 ['Quelle est la masse d’un cube ?','60 g','3c + 40 = 220 // 3c = 180'],
 ['On enlève un cube et on veut garder l’équilibre en changeant seulement les 40 g. Par quoi les remplacer ?','100 g','2 × 60 + 100 = 220'],
 ['Avec des poids de 1, 3, 9 et 27 g, qu’on peut mettre des deux côtés, comment peser 20 g ?','27 + 3 d’un côté, 20 + 9 + 1 de l’autre','27 + 3 = 30 // 20 + 9 + 1 = 30']]}],
equa2:[
{n:1,s:'Des x partout',a:[
 ['7x − 4 = 3x + 20','x = 6','4x = 24'],
 ['5 − 2x = 3x − 15','x = 4','20 = 5x'],
 ['4(x + 3) = 2(3x − 1)','x = 7','4x + 12 = 6x − 2 // 14 = 2x'],
 ['{x/2} − 3 = {x/5}','x = 10','Multiplie par 10. // 5x − 30 = 2x // 3x = 30']]},
{n:2,s:'Deux forfaits',t:'Forfait A : 25 $ par mois et 0,10 $ par message. Forfait B : 10 $ par mois et 0,15 $ par message.',a:[
 ['Pour combien de messages les forfaits coûtent-ils la même chose ?','300 messages, 55 $','25 + 0,1m = 10 + 0,15m // 15 = 0,05m // 25 + 0,1 × 300 = 55'],
 ['Lequel choisir pour 450 messages ? Combien économise-t-on ?','A, 7,50 $','25 + 0,1 × 450 = 70 // 10 + 0,15 × 450 = 77,5']]},
{n:2,s:'Même périmètre',t:'Un carré a un côté de (2x + 1) cm. Un triangle équilatéral a un côté de (3x − 1) cm. Ils ont le même périmètre.',a:[
 ['Trouve x et ce périmètre.','x = 7 ; 60 cm','4(2x + 1) = 3(3x − 1) // 8x + 4 = 9x − 3 // x = 7 // 4 × 15 = 60'],
 ['Calcule l’aire du carré.','225 cm²','15² = 225']]},
{n:3,s:'Une, aucune ou toutes',a:[
 ['Résous 3(2x + 4) = 6x + 12.','Tous les nombres','6x + 12 = 6x + 12 est toujours vrai.'],
 ['Résous 5x − 7 = 5(x − 2).','Aucune solution','5x − 7 = 5x − 10 donnerait −7 = −10.'],
 ['Trouve a pour que ax + 8 = 3x − 4 n’ait aucune solution, puis a pour que la solution soit −2.','a = 3 ; a = 9','Avec a = 3, on obtient 8 = −4.','−2a + 8 = −10 // a = 9']]},
{n:3,s:'L’âge de Fatou',t:'Dans 6 ans, Fatou aura le double de l’âge qu’elle avait il y a 9 ans.',a:[
 ['Quel âge a-t-elle ?','24 ans','x + 6 = 2(x − 9) // x + 6 = 2x − 18 // x = 24','24 + 6 = 30 // 2 × 15 = 30'],
 ['Sa mère a 50 ans. Dans combien d’années aura-t-elle les {3/2} de l’âge de Fatou ?','28 ans','50 + n = 1,5(24 + n) // 50 + n = 36 + 1,5n // 14 = 0,5n // 78 ÷ 52 = 1,5']]}],
enequa:[
{n:1,s:'Traduire puis résoudre',a:[
 ['Le triple d’un nombre, diminué de 11, est égal à 40. Trouve-le.','17','3x − 11 = 40 // 3x = 51'],
 ['La somme de trois entiers pairs consécutifs est 78. Trouve-les.','24, 26 et 28','x + x + 2 + x + 4 = 78 // 3x = 72'],
 ['Un nombre et son quart font 45. Trouve-le.','36','1,25x = 45 // 45 ÷ 1,25 = 36']]},
{n:2,s:'La tirelire',t:'Une tirelire contient des pièces de 1 $ et de 2 $. Il y a 38 pièces pour un total de 61 $.',a:[
 ['Combien y a-t-il de pièces de chaque sorte ?','15 pièces de 1 $ et 23 pièces de 2 $','x pièces de 2 $. // 2x + (38 − x) = 61 // x = 23 // 38 − 23 = 15'],
 ['On remplace des pièces de 1 $ par des pièces de 2 $ jusqu’à 70 $, avec toujours 38 pièces. Combien ?','9 pièces','Chaque échange ajoute 1 $. // 70 − 61 = 9']]},
{n:2,s:'Le prix des billets',t:'Un billet d’adulte coûte 5 $ de moins que le double d’un billet d’enfant. Pour 2 adultes et 3 enfants, on paie 74 $.',a:[
 ['Trouve le prix de chaque billet.','Enfant 12 $ ; adulte 19 $','2(2x − 5) + 3x = 74 // 7x − 10 = 74 // 7x = 84 // x = 12 // 2 × 12 − 5 = 19'],
 ['Un forfait familial coûte 65 $. Quel pourcentage de rabais cela représente-t-il, au dixième ?','12,2 %','(74 − 65) ÷ 74 ≈ 0,122']]},
{n:3,s:'Le testament',t:'Un homme laisse 90 000 $ à ses trois enfants. L’aînée reçoit 12 000 $ de plus que le deuxième, et le deuxième reçoit le double du plus jeune.',a:[
 ['Combien chacun reçoit-il ?','Aînée 43 200 $, deuxième 31 200 $, jeune 15 600 $','x + 2x + 2x + 12000 = 90000 // 5x = 78000 // x = 15600','15600 + 31200 + 43200 = 90000'],
 ['L’aînée veut que chacun ait la même chose. Combien doit-elle donner au plus jeune, si elle seule donne ? Est-ce suffisant ?','13 200 $ ; non','90000 ÷ 3 = 30000 // 43200 − 30000 = 13200','Le plus jeune aurait 28 800 $. Le deuxième doit aussi donner 1 200 $.']]},
{n:3,s:'Le train et le pont',t:'Un train met 9 secondes à passer devant un poteau et 24 secondes à traverser complètement un pont de 300 m.',i:'Devant un poteau, il parcourt sa longueur. Sur le pont, il parcourt sa longueur plus 300 m.',a:[
 ['Trouve sa vitesse en km/h et sa longueur.','72 km/h ; 180 m','9v + 300 = 24v // 15v = 300 // v = 20 // 9 × 20 = 180 // 20 × 3,6 = 72'],
 ['Combien de temps met-il à croiser un train identique, qui vient en sens inverse à la même vitesse ?','9 secondes','Ensemble : 360 m à 40 m/s. // 360 ÷ 40 = 9']]}],
graph:[
{n:1,s:'Suite et règle',t:'Une suite commence par 7, 11, 15, 19.',a:[
 ['Trouve la règle du terme de rang n.','t = 4n + 3','La raison est 4. // 7 − 4 = 3'],
 ['Calcule le 50e terme.','203','4 × 50 + 3 = 203'],
 ['275 est-il un terme de la suite ? À quel rang ?','Oui, le 68e','4n = 272 // n = 68']]},
{n:2,s:'Les allumettes',t:'On construit une rangée de carrés avec des allumettes : 1 carré demande 4 allumettes, 2 carrés 7, 3 carrés 10.',a:[
 ['Trouve la règle et explique chaque nombre.','a = 3n + 1','Chaque carré ajoute 3 allumettes ; il en faut 1 pour commencer.'],
 ['Combien de carrés peut-on faire avec 200 allumettes ? Combien en reste-t-il ?','66 carrés, il reste 1 allumette','(200 − 1) ÷ 3 ≈ 66,3 // 3 × 66 + 1 = 199'],
 ['Avec deux rangées superposées de n carrés, trouve la règle.','a = 5n + 2','1 colonne de deux carrés demande 7 allumettes. Chaque colonne ajoute 5.']]},
{n:2,s:'Lire et comparer deux droites',t:'Le graphique montre l’eau dans deux réservoirs. Le réservoir A part de 60 L et se vide. Le réservoir B part de 0 et se remplit.',v:V.graphe([{p:[[0,60],[12,0]]},{p:[[0,0],[12,48]],c:'#c0392b'}],{x:[0,12],y:[0,60],px:2,py:10,nx:'t (min)',ny:'L',h:280}),a:[
 ['Trouve la règle de chaque réservoir.','A = −5t + 60 ; B = 4t','60 ÷ 12 = 5 // 48 ÷ 12 = 4'],
 ['Quand contiennent-ils la même quantité ? Réponds en minutes et secondes.','Après 6 min 40 s','−5t + 60 = 4t // 60 ÷ 9 ≈ 6,667 // 0,667 × 60 ≈ 40'],
 ['L’eau totale est-elle constante ?','Non, elle diminue de 1 L par minute.','A + B = −t + 60']]},
{n:3,s:'La somme des nombres',a:[
 ['Calcule 1 + 2 + 3 + … + 100 avec une astuce.','5 050','Regroupe 1 et 100, 2 et 99, etc. : 50 paires de 101. // 50 × 101 = 5050'],
 ['Les nombres triangulaires sont 1, 3, 6, 10. Trouve la règle du terme de rang n.','{n(n + 1)/2}','Le terme de rang n est 1 + 2 + … + n.'],
 ['Calcule la somme des 20 premiers termes de la suite 7, 11, 15, …','900','20e terme. // 4 × 20 + 3 = 83','10 paires de 90. // 7 + 83 = 90 // 10 × 90 = 900']]}],
paralleles:[
{n:1,s:'Tous les angles',t:'Deux droites parallèles sont coupées par une sécante. Un des angles mesure 64°.',a:[
 ['Donne la mesure des sept autres angles et justifie pour chaque sorte de paire.','Trois autres de 64° et quatre de 116°','Opposé par le sommet, correspondant et alterne : 64°.','Adjacents supplémentaires. // 180 − 64 = 116'],
 ['Que se passerait-il si la sécante était perpendiculaire aux parallèles ?','Les huit angles mesureraient 90°.','180 − 90 = 90']]},
{n:2,s:'Trouver x',t:'Deux droites parallèles sont coupées par une sécante.',a:[
 ['Deux angles alternes-internes mesurent (3x + 15)° et (5x − 21)°. Trouve x et ces angles.','x = 18 ; 69°','3x + 15 = 5x − 21 // 36 = 2x // 3 × 18 + 15 = 69'],
 ['Deux angles, du même côté de la sécante et entre les parallèles, mesurent (4x)° et (2x + 30)°. Trouve-les.','100° et 80°','Ils sont supplémentaires. // 6x + 30 = 180 // x = 25 // 4 × 25 = 100 // 2 × 25 + 30 = 80'],
 ['Avec deux autres droites, des angles correspondants mesurent 73° et 75°. Sont-elles parallèles ?','Non','Des angles correspondants doivent être égaux.']]},
{n:3,s:'Le zigzag',t:'Deux droites d₁ et d₂ sont parallèles. Un point P est entre elles. De P, un segment va jusqu’à un point A de d₁ et un autre jusqu’à un point B de d₂. L’angle aigu en A, entre d₁ et AP, mesure 35°. L’angle aigu en B, du même côté, mesure 48°.',i:'Trace par P une parallèle aux deux droites.',a:[
 ['Trouve l’angle APB qui s’ouvre du même côté.','83°','La parallèle par P partage l’angle en deux angles alternes-internes. // 35 + 48 = 83'],
 ['Prouve que la somme des angles d’un triangle est 180°, avec la même idée.','On trace par un sommet la parallèle au côté opposé.','Les deux angles de la base se retrouvent de chaque côté du sommet, comme alternes-internes.','Avec l’angle du sommet, ils forment un angle plat.']]}],
polygones:[
{n:1,s:'Sommes et angles',a:[
 ['Trouve la somme des angles intérieurs d’un décagone et la mesure d’un angle s’il est régulier.','1 440° et 144°','(10 − 2) × 180 = 1440 // 1440 ÷ 10 = 144'],
 ['Un pentagone a des angles de 95°, 110°, 120° et 88°. Trouve le cinquième.','127°','(5 − 2) × 180 = 540 // 540 − 95 − 110 − 120 − 88 = 127'],
 ['Chaque angle intérieur d’un polygone régulier mesure 156°. Combien a-t-il de côtés ?','15','Angle extérieur. // 180 − 156 = 24 // 360 ÷ 24 = 15']]},
{n:2,s:'Le plancher',t:'On veut couvrir un plancher avec des polygones réguliers, sans trou ni chevauchement.',a:[
 ['Avec une seule sorte de polygone, lesquels conviennent ? Prouve-le.','Triangle, carré et hexagone','L’angle doit diviser 360. // 360 ÷ 60 = 6 // 360 ÷ 90 = 4 // 360 ÷ 120 = 3','Le pentagone ne convient pas. // 360 ÷ 108 ≈ 3,33','Au-delà de 6 côtés, l’angle dépasse 120° : il en faudrait moins de 3.'],
 ['Peut-on combiner deux octogones et un carré autour d’un point ?','Oui','(8 − 2) × 180 ÷ 8 = 135 // 2 × 135 + 90 = 360']]},
{n:3,s:'Les diagonales',a:[
 ['Trouve la règle du nombre de diagonales d’un polygone à n côtés.','{n(n − 3)/2}','De chaque sommet partent n − 3 diagonales : on exclut le sommet et ses deux voisins.','Chaque diagonale est comptée deux fois.'],
 ['Combien un polygone à 20 côtés en a-t-il ?','170','20 × 17 ÷ 2 = 170'],
 ['Un polygone a 54 diagonales. Combien a-t-il de côtés ?','12','n(n − 3) = 108 // 12 × 9 = 108']]},
{n:3,s:'La tortue',t:'Un robot avance de 10 m, tourne à droite de 15°, avance de 10 m, tourne de 15°, et ainsi de suite.',a:[
 ['Revient-il à son point de départ ? Après quelle distance ?','Oui, après 240 m','360 ÷ 15 = 24 // 24 × 10 = 240'],
 ['Quel angle faut-il programmer pour qu’il trace un polygone régulier en 90 m ?','40°','90 ÷ 10 = 9 // 360 ÷ 9 = 40'],
 ['Avec un angle de 144°, quelle figure trace-t-il ?','Une étoile à cinq branches','5 × 144 = 720','Il fait deux tours complets avant de revenir.']]}],
aires:[
{n:1,s:'Quatre aires',a:[
 ['Un losange a des diagonales de 18 cm et 25 cm.','225 cm²','18 × 25 ÷ 2 = 225'],
 ['Un trapèze a des bases de 7 m et 13 m et une hauteur de 6 m.','60 m²','(7 + 13) × 6 ÷ 2 = 60'],
 ['Un hexagone régulier a un côté de 8 cm et un apothème de 6,93 cm. Réponds au dixième.','Environ 166,3 cm²','6 × 8 × 6,93 ÷ 2 ≈ 166,3'],
 ['Un parallélogramme a une aire de 91 cm² et une base de 13 cm. Quelle est sa hauteur ?','7 cm','91 ÷ 13 = 7']]},
{n:2,s:'Peindre la façade',t:'Une façade est formée d’un rectangle de 9 m sur 5 m surmonté d’un triangle de même base et de 3 m de hauteur. Elle a une porte de 2 m sur 1 m et 4 fenêtres carrées de 1,2 m de côté.',a:[
 ['Calcule l’aire à peindre.','50,74 m²','9 × 5 + 9 × 3 ÷ 2 = 58,5 // 2 × 1 + 4 × 1,2² = 7,76 // 58,5 − 7,76 = 50,74'],
 ['Un pot de peinture couvre 12 m². Il faut deux couches. Combien de pots faut-il acheter ?','9 pots','50,74 × 2 ÷ 12 ≈ 8,46'],
 ['Un pot coûte 47 $. Calcule le coût avant les taxes.','423 $','9 × 47 = 423']]},
{n:2,s:'Le trapèze inconnu',t:'Un trapèze a une aire de 84 cm² et une hauteur de 8 cm. Une base mesure 5 cm de plus que l’autre.',a:[
 ['Trouve les deux bases.','8 cm et 13 cm','(x + x + 5) × 8 ÷ 2 = 84 // 2x + 5 = 21 // x = 8'],
 ['On trace une diagonale. Quelles sont les aires des deux triangles formés ?','32 cm² et 52 cm²','8 × 8 ÷ 2 = 32 // 13 × 8 ÷ 2 = 52 // 32 + 52 = 84']]},
{n:3,s:'Le carré dans le carré',t:'On joint les milieux des côtés d’un carré de 12 cm de côté pour former un deuxième carré.',a:[
 ['Trouve l’aire du deuxième carré.','72 cm²','On enlève quatre triangles de côtés 6 et 6. // 144 − 4 × 6 × 6 ÷ 2 = 72'],
 ['On recommence plusieurs fois. Quelle est l’aire du 5e carré ?','9 cm²','L’aire est divisée par 2 à chaque fois. // 144 ÷ 2⁴ = 9'],
 ['Prouve que l’aire est toujours divisée par 2, pour un carré de côté 2a.','4a² devient 2a²','4a² − 4 × {a²/2} = 2a²']]}],
cercle:[
{n:1,s:'Circonférence et aire',t:'Réponds au dixième.',a:[
 ['Un disque a un rayon de 7 cm. Trouve sa circonférence et son aire.','44 cm et 153,9 cm²','2 × π × 7 ≈ 44 // π × 7² ≈ 153,9'],
 ['Un cercle a une circonférence de 100 cm. Trouve son rayon.','Environ 15,9 cm','100 ÷ (2 × π) ≈ 15,9'],
 ['Un disque a une aire de 200 cm². Trouve son diamètre.','Environ 16 cm','√(200 ÷ π) ≈ 7,98 // 2 × 7,98 = 15,96']]},
{n:2,s:'La roue du vélo',t:'Une roue de vélo a un diamètre de 70 cm.',a:[
 ['Combien de tours fait-elle en 5 km ?','Environ 2 274 tours','π × 0,7 ≈ 2,199 // 5000 ÷ 2,199 ≈ 2274'],
 ['Elle fait 150 tours par minute. Quelle est la vitesse en km/h ?','Environ 19,8 km/h','150 × 2,199 × 60 ÷ 1000 ≈ 19,8']]},
{n:2,s:'Laquelle est la meilleure ?',t:'Une pizzeria vend une pizza de 25 cm de diamètre à 11 $ et une de 40 cm à 24 $.',a:[
 ['Calcule le prix pour 100 cm² de chaque pizza.','Environ 2,24 $ et 1,91 $','π × 12,5² ≈ 490,9 // 1100 ÷ 490,9 ≈ 2,24','π × 20² ≈ 1256,6 // 2400 ÷ 1256,6 ≈ 1,91'],
 ['Deux petites pizzas donnent-elles plus à manger qu’une grande ?','Non','2 × 490,9 = 981,8','981,8 cm² contre 1 256,6 cm².']]},
{n:3,s:'La surface ombrée',t:'Un carré de 20 cm de côté contient quatre disques identiques qui se touchent et qui touchent les côtés.',a:[
 ['Calcule l’aire laissée libre entre les disques, au dixième.','Environ 85,8 cm²','Rayon : 5 cm. // 20² − 4 × π × 5² ≈ 85,8'],
 ['Compare avec un seul grand disque dans le même carré.','C’est la même aire libre.','20² − π × 10² ≈ 85,8'],
 ['Prouve que c’est vrai avec n × n disques.','L’aire des disques est toujours 100π.','Rayon {10/n}. // n² × π × {100/n²} = 100π']]},
{n:3,s:'La chèvre',t:'Une chèvre est attachée au coin extérieur d’une grange de 8 m sur 6 m, avec une corde de 10 m.',i:'Quand la corde dépasse le bout d’un mur, elle tourne autour du coin.',a:[
 ['Calcule la surface qu’elle peut brouter, au mètre carré près.','Environ 251 m²','Trois quarts d’un disque de 10 m. // 0,75 × π × 10² ≈ 235,6','Au bout du mur de 8 m, il reste 2 m de corde : un quart de disque. // π × 2² ÷ 4 ≈ 3,1','Au bout du mur de 6 m, il reste 4 m. // π × 4² ÷ 4 ≈ 12,6','235,6 + 3,1 + 12,6 = 251,3']]}],
secteur:[
{n:1,s:'Arcs et secteurs',t:'Un cercle a un rayon de 12 cm. Réponds au dixième.',a:[
 ['Trouve la longueur de l’arc et l’aire du secteur pour un angle au centre de 75°.','15,7 cm et 94,2 cm²','75 ÷ 360 × 2 × π × 12 ≈ 15,7 // 75 ÷ 360 × π × 12² ≈ 94,2'],
 ['Un arc mesure 20 cm. Quel est son angle au centre, au degré près ?','95°','20 ÷ (2 × π × 12) × 360 ≈ 95,5','Avec plus de décimales, on trouve 95,49°.']]},
{n:2,s:'L’essuie-glace',t:'Un essuie-glace de 60 cm a une lame qui couvre les 45 cm du bout. Il balaie un angle de 130°.',a:[
 ['Quelle surface nettoie-t-il, à l’unité près ?','Environ 3 829 cm²','Grand secteur moins petit secteur de rayon 15 cm. // 130 ÷ 360 × π × (60² − 15²) ≈ 3829'],
 ['Quelle distance parcourt le bout de la lame en un aller-retour, au dixième ?','Environ 272,3 cm','2 × 130 ÷ 360 × 2 × π × 60 ≈ 272,3']]},
{n:3,s:'Le chapeau de fête',t:'On découpe un secteur de 216° dans un disque de 15 cm de rayon, puis on le roule pour former un cône.',a:[
 ['Trouve le rayon de la base du cône.','9 cm','L’arc devient le cercle de la base. // 216 ÷ 360 × 15 = 9'],
 ['Quelle est l’aire du carton utilisé, au dixième ?','Environ 424,1 cm²','216 ÷ 360 × π × 15² ≈ 424,1'],
 ['Quel angle donnerait une base de 5 cm de rayon ?','120°','5 ÷ 15 × 360 = 120']]},
{n:3,s:'La courroie',t:'Une courroie bien tendue entoure deux poulies de 10 cm de rayon dont les centres sont à 50 cm l’un de l’autre.',a:[
 ['Calcule la longueur de la courroie, au dixième.','Environ 162,8 cm','Deux segments droits et deux demi-cercles. // 2 × 50 + 2 × π × 10 ≈ 162,8'],
 ['On entoure plutôt trois poulies identiques dont les centres forment un triangle équilatéral de 50 cm. Quelle est la longueur ?','Environ 212,8 cm','Les trois arcs forment ensemble un cercle complet. // 3 × 50 + 2 × π × 10 ≈ 212,8'],
 ['Quelle est l’erreur de celui qui compte trois demi-cercles ?','Chaque arc mesure 120°, pas 180°.','3 × 120 = 360']]}],
semblables:[
{n:1,s:'Côtés homologues',t:'Deux triangles semblables ont des côtés de 6, 8, 11 cm et de 9, 12, x cm.',a:[
 ['Trouve le rapport de similitude et x.','1,5 ; 16,5 cm','9 ÷ 6 = 1,5 // 12 ÷ 8 = 1,5 // 11 × 1,5 = 16,5'],
 ['Compare les périmètres et les aires.','Périmètre × 1,5 ; aire × 2,25','6 + 8 + 11 = 25 // 25 × 1,5 = 37,5 // 1,5² = 2,25']]},
{n:2,s:'La photo agrandie',t:'Une photo de 10 cm sur 15 cm est agrandie pour que sa largeur devienne 24 cm.',a:[
 ['Trouve la nouvelle longueur et le rapport.','36 cm ; 2,4','24 ÷ 10 = 2,4 // 15 × 2,4 = 36'],
 ['L’encre pour la petite coûte 0,75 $. Combien pour la grande ?','4,32 $','0,75 × 2,4² = 4,32'],
 ['Le cadre disponible mesure 24 cm sur 30 cm. Quel pourcentage de la photo agrandie sera coupé ?','Environ 16,7 %','(36 − 30) ÷ 36 ≈ 0,167']]},
{n:2,s:'Homothétie',t:'Le triangle A(2, 1), B(6, 1), C(2, 4) subit une homothétie de centre O(0, 0) et de rapport 3.',a:[
 ['Donne les images des sommets.','A’(6, 3), B’(18, 3), C’(6, 12)','On multiplie chaque coordonnée par 3.'],
 ['Calcule les aires des deux triangles et leur rapport.','6 et 54 ; rapport 9','4 × 3 ÷ 2 = 6 // 12 × 9 ÷ 2 = 54 // 54 ÷ 6 = 9'],
 ['Où sont les images avec un rapport de −1 ?','(−2, −1), (−6, −1) et (−2, −4)','La figure fait un demi-tour autour de O.']]},
{n:3,s:'Les feuilles A4',t:'Une feuille A4 pliée en deux donne une feuille A5 de mêmes proportions. L’A4 mesure 29,7 cm de long.',i:'Soit L la longueur et l la largeur de l’A4 : l’A5 a pour longueur l et pour largeur {L/2}.',a:[
 ['Montre que {L/l} = √2, puis trouve la largeur de l’A4.','21 cm','{L/l} = {2l/L} revient à L² = 2l². // 29,7 ÷ √2 ≈ 21'],
 ['Une photocopieuse agrandit de l’A5 à l’A4. Quel pourcentage faut-il régler ?','141 %','√2 ≈ 1,41'],
 ['L’A0 a une aire de 1 m². Quelle est l’aire de l’A4 ?','{1/16} m², soit 625 cm²','On plie quatre fois. // 10000 ÷ 2⁴ = 625']]}],
polyedres:[
{n:1,s:'Faces, sommets, arêtes',a:[
 ['Compte les faces, sommets et arêtes d’un prisme à base hexagonale et vérifie la relation d’Euler.','8 faces, 12 sommets, 18 arêtes','12 + 8 − 18 = 2'],
 ['Même question pour une pyramide à base octogonale.','9 faces, 9 sommets, 16 arêtes','9 + 9 − 16 = 2'],
 ['Un polyèdre convexe a 20 arêtes et 12 sommets. Combien a-t-il de faces ?','10','2 + 20 − 12 = 10']]},
{n:2,s:'Les développements du cube',t:'Un développement du cube est formé de 6 carrés.',l:7,a:[
 ['Dessine trois développements différents.','Il y en a 11 en tout.','Par exemple, une ligne de 4 carrés avec un carré au-dessus et un en dessous, n’importe où.'],
 ['Pourquoi un rectangle de 2 sur 3 carrés ne convient-il pas ?','Des faces se superposent.','Quatre carrés autour d’un même point ne peuvent pas se plier : trois faces se rencontrent à un sommet du cube.'],
 ['Un cube a une arête de 6 cm. Quelle longueur de colle faut-il pour assembler un développement, une seule fois par arête collée ?','42 cm','Le cube a 12 arêtes et 5 sont des plis. // 12 − 5 = 7 // 7 × 6 = 42']]},
{n:3,s:'Le cube peint',t:'Un grand cube est formé de 5 × 5 × 5 petits cubes. On peint l’extérieur, puis on le défait.',a:[
 ['Combien de petits cubes ont 3 faces peintes ? 2 ? 1 ? 0 ?','8, 36, 54 et 27','Sommets : 8. Arêtes. // 12 × 3 = 36','Faces. // 6 × 3² = 54','Intérieur. // 3³ = 27 // 8 + 36 + 54 + 27 = 125'],
 ['Généralise pour n × n × n.','8 ; 12(n − 2) ; 6(n − 2)² ; (n − 2)³','On enlève une couche de chaque côté : il reste n − 2.'],
 ['Pour quel n y a-t-il autant de cubes à 1 face que de cubes sans peinture ?','n = 8','6(n − 2)² = (n − 2)³ // n − 2 = 6']]}],
airesol:[
{n:1,s:'Prismes et cylindres',a:[
 ['Aire totale d’un prisme de 12 cm sur 7 cm sur 5 cm.','358 cm²','2 × (12 × 7 + 12 × 5 + 7 × 5) = 358'],
 ['Aire totale d’un cylindre de 4 cm de rayon et de 15 cm de hauteur, au dixième.','Environ 477,5 cm²','2 × π × 4² + 2 × π × 4 × 15 ≈ 477,5'],
 ['Un prisme a pour base un triangle rectangle de 5, 12 et 13 cm. Sa hauteur est de 20 cm. Trouve son aire totale.','660 cm²','(5 + 12 + 13) × 20 = 600 // 2 × 5 × 12 ÷ 2 = 60 // 600 + 60 = 660']]},
{n:2,s:'L’emballage',t:'On emballe 12 boîtes cubiques de 10 cm d’arête dans une seule caisse en forme de prisme, sans espace vide.',a:[
 ['Trouve toutes les dispositions possibles et l’aire totale de chacune.','1×1×12 : 5 000 cm² ; 1×2×6 : 4 000 cm² ; 1×3×4 : 3 800 cm² ; 2×2×3 : 3 200 cm²','En carrés de 100 cm². // 2 × (1 + 12 + 12) = 50 // 2 × (2 + 6 + 12) = 40 // 2 × (3 + 4 + 12) = 38 // 2 × (4 + 6 + 6) = 32'],
 ['Laquelle utilise le moins de carton ? Combien économise-t-on par rapport à la pire, en pourcentage ?','2×2×3 ; 36 %','(5000 − 3200) ÷ 5000 = 0,36']]},
{n:2,s:'Le rouleau à peinture',t:'Un rouleau à peinture a un diamètre de 8 cm et une longueur de 25 cm.',a:[
 ['Quelle surface couvre-t-il en un tour, au dixième ?','Environ 628,3 cm²','π × 8 × 25 ≈ 628,3'],
 ['Combien de tours faut-il au minimum pour un mur de 4 m sur 2,5 m ?','160 tours','400 × 250 = 100000 // 100000 ÷ 628,3 ≈ 159,2']]},
{n:3,s:'Le cube troué',t:'On perce un cube de 6 cm d’arête, d’une face à la face opposée, avec un trou carré de 2 cm de côté.',a:[
 ['Calcule l’aire totale du solide, intérieur du trou compris.','256 cm²','Faces du cube moins deux trous. // 6 × 6² − 2 × 2² = 208','Intérieur : quatre rectangles. // 4 × 2 × 6 = 48 // 208 + 48 = 256'],
 ['Le trou augmente-t-il ou diminue-t-il l’aire ? Est-ce toujours vrai pour un trou de côté t ?','Il l’augmente ; pour tout t entre 0 et 6, car 24t − 2t² est positif.','On ajoute 4 × 6t et on enlève 2t². // 24t − 2t² = 2t(12 − t)']]}],
pyramides:[
{n:1,s:'Aire des pyramides',a:[
 ['Une pyramide à base carrée a un côté de 10 cm et un apothème de 13 cm. Trouve son aire totale.','360 cm²','4 × 10 × 13 ÷ 2 = 260 // 260 + 10² = 360'],
 ['Un tétraèdre régulier a une arête de 8 cm et des faces de 6,93 cm de hauteur. Trouve son aire, au dixième.','Environ 110,9 cm²','4 × 8 × 6,93 ÷ 2 ≈ 110,9'],
 ['L’aire latérale d’une pyramide à base carrée est de 240 cm² et son apothème est de 10 cm. Trouve le côté de la base.','12 cm','2 × c × 10 = 240 // 240 ÷ 20 = 12']]},
{n:2,s:'La maison miniature',t:'Une maquette est un cube de 8 cm d’arête surmonté d’une pyramide de même base et de 5 cm d’apothème. On la recouvre de papier, sauf le dessous.',a:[
 ['Calcule la surface de papier.','336 cm²','4 × 8² + 4 × 8 × 5 ÷ 2 = 336'],
 ['Le papier se vend en feuilles de 21 cm sur 28 cm. En théorie, une feuille suffit-elle ? Et en pratique ?','En théorie oui ; en pratique, il y a des pertes de découpe.','21 × 28 = 588','Les formes doivent tenir dans la feuille.']]},
{n:3,s:'La pyramide de Khéops',t:'La grande pyramide avait une base carrée de 230 m de côté et un apothème de 187 m.',a:[
 ['Calcule son aire latérale en hectares, au dixième.','Environ 8,6 ha','4 × 230 × 187 ÷ 2 = 86020 // 86020 ÷ 10000 ≈ 8,6'],
 ['Le revêtement avait une épaisseur de 1,5 m. Estime son volume.','Environ 129 000 m³','86020 × 1,5 = 129030'],
 ['Calcule le rapport de l’apothème à la moitié du côté. À quel nombre célèbre ressemble-t-il ?','Environ 1,626, proche du nombre d’or 1,618','187 ÷ 115 ≈ 1,626']]}],
circulaire:[
{n:1,s:'Construire le diagramme',t:'Dans une classe de 30 élèves, 12 viennent en autobus, 9 à pied, 5 en auto et 4 à vélo.',l:7,a:[
 ['Calcule l’angle de chaque secteur et trace le diagramme.','144°, 108°, 60° et 48°','360 ÷ 30 = 12 // 12 × 12 = 144 // 9 × 12 = 108 // 5 × 12 = 60 // 4 × 12 = 48'],
 ['Vérifie la somme.','360°','144 + 108 + 60 + 48 = 360']]},
{n:2,s:'Le budget',t:'Sur le diagramme circulaire du budget d’une famille, le logement occupe 126°, la nourriture 90°, le transport 54° et le reste est pour les loisirs et l’épargne, à parts égales.',a:[
 ['Trouve l’angle et le pourcentage des loisirs.','45° ; 12,5 %','360 − 126 − 90 − 54 = 90 // 90 ÷ 2 = 45 // 45 ÷ 360 = 0,125'],
 ['Le budget est de 4 800 $ par mois. Combien coûte le logement ?','1 680 $','126 ÷ 360 × 4800 = 1680'],
 ['Le loyer augmente de 120 $, pris sur les loisirs. Quels sont les nouveaux angles de ces deux secteurs ?','135° et 36°','120 ÷ 4800 × 360 = 9 // 126 + 9 = 135 // 45 − 9 = 36']]},
{n:3,s:'Deux villes, deux diagrammes',t:'Dans la ville A (20 000 habitants), le secteur « moins de 18 ans » mesure 90°. Dans la ville B (50 000 habitants), il mesure 54°.',a:[
 ['Où y a-t-il le plus de jeunes ?','B : 7 500 contre 5 000','90 ÷ 360 × 20000 = 5000 // 54 ÷ 360 × 50000 = 7500'],
 ['On réunit les deux villes. Quel est l’angle du secteur des jeunes, au degré près ?','64°','12500 ÷ 70000 × 360 ≈ 64,3'],
 ['Pourquoi n’est-ce pas la moyenne de 90° et 54° ?','Les villes n’ont pas la même population.','(90 + 54) ÷ 2 = 72','La ville B, plus grande, compte davantage.']]}],
moyenne:[
{n:1,s:'Moyenne et étendue',t:'Buts marqués par une équipe : 2, 0, 3, 1, 4, 2, 5, 2, 0, 1.',a:[
 ['Calcule la moyenne et l’étendue.','2 ; 5','2 + 0 + 3 + 1 + 4 + 2 + 5 + 2 + 0 + 1 = 20 // 20 ÷ 10 = 2'],
 ['Combien de buts faut-il au prochain match pour une moyenne de 2,5 ? Est-ce réaliste ?','7,5 : impossible ; avec 8 buts, on dépasse 2,5.','11 × 2,5 − 20 = 7,5']]},
{n:2,s:'Le tableau d’effectifs',t:'Nombre d’enfants par famille : 0 (4 familles), 1 (9), 2 (13), 3 (3), 4 (1).',a:[
 ['Calcule la moyenne, au centième.','1,6','4 + 9 + 13 + 3 + 1 = 30 // 0 × 4 + 1 × 9 + 2 × 13 + 3 × 3 + 4 × 1 = 48 // 48 ÷ 30 = 1,6'],
 ['Que veut dire 1,6 enfant ?','C’est le nombre qu’aurait chaque famille si on partageait également.','Aucune famille n’a vraiment 1,6 enfant.'],
 ['Une famille de 8 enfants arrive. Quelle est la nouvelle moyenne, au centième ?','Environ 1,81','(48 + 8) ÷ 31 ≈ 1,81']]},
{n:3,s:'La moyenne pondérée',t:'Une note finale compte 30 % pour les devoirs, 30 % pour les tests et 40 % pour l’examen.',a:[
 ['Léa a 80 aux devoirs, 70 aux tests et 65 à l’examen. Calcule sa note.','71','0,3 × 80 + 0,3 × 70 + 0,4 × 65 = 71'],
 ['Quelle note à l’examen lui aurait donné 75 ?','75','75 − 0,3 × 80 − 0,3 × 70 = 30 // 30 ÷ 0,4 = 75'],
 ['Peut-elle atteindre 86 ? Justifie.','Non, le maximum est 85.','0,3 × 80 + 0,3 × 70 + 0,4 × 100 = 85']]},
{n:3,s:'Deux groupes réunis',t:'Un groupe de 24 élèves a une moyenne de 72. Un autre de 16 élèves a une moyenne de 67.',a:[
 ['Quelle est la moyenne des 40 élèves ?','70','(24 × 72 + 16 × 67) ÷ 40 = 70'],
 ['Un élève passe du premier au second groupe, et les deux moyennes augmentent. Que peut-on dire de sa note ?','Elle est entre 67 et 72.','Elle est sous la moyenne du premier et au-dessus de celle du second.']]}],
composees:[
{n:1,s:'Dé et pièce',t:'On lance une pièce, puis un dé.',a:[
 ['Combien y a-t-il de résultats possibles ? Fais un arbre ou une grille.','12','2 × 6 = 12'],
 ['Calcule P(pile et nombre pair) et P(face ou 6).','{1/4} ; {7/12}','{1/2} × {3/6} = {1/4}','Face : 6 résultats, et (pile, 6). // 6 + 1 = 7']]},
{n:2,s:'Le sac de billes',t:'Un sac contient 5 billes rouges, 3 bleues et 2 vertes. On en tire deux.',a:[
 ['Calcule P(rouge puis bleue) avec remise et sans remise.','{3/20} et {1/6}','{5/10} × {3/10} = {3/20} // {5/10} × {3/9} = {1/6}'],
 ['Sans remise, calcule P(deux billes de la même couleur).','{14/45}','{5/10} × {4/9} + {3/10} × {2/9} + {2/10} × {1/9} = {28/90}'],
 ['Déduis-en P(deux couleurs différentes).','{31/45}','1 − {14/45} = {31/45}']]},
{n:3,s:'Le mot de passe',t:'Un mot de passe est formé de 2 lettres (26 possibles), puis de 3 chiffres.',a:[
 ['Combien de mots de passe sont possibles ? Et sans aucune répétition ?','676 000 et 468 000','26 × 26 × 10 × 10 × 10 = 676000 // 26 × 25 × 10 × 9 × 8 = 468000'],
 ['Un programme essaie 1 000 mots de passe par seconde. En combien de temps les essaie-t-il tous ?','11 min 16 s','676000 ÷ 1000 = 676 // 11 × 60 + 16 = 676'],
 ['On ajoute une lettre. Combien de temps maintenant ?','Environ 4 h 53 min','676 × 26 = 17576 // 17576 ÷ 3600 ≈ 4,88 // 0,882 × 60 ≈ 52,9']]}],
evenements:[
{n:1,s:'Nommer les événements',t:'On tire une carte numérotée de 1 à 20.',a:[
 ['A : « multiple de 4 ». B : « multiple de 5 ». Sont-ils compatibles ? Donne les résultats communs.','Compatibles : 20','A : 4, 8, 12, 16, 20. B : 5, 10, 15, 20.'],
 ['Calcule P(A ou B).','{2/5}','5 + 4 − 1 = 8 // {8/20} = {2/5}'],
 ['Décris l’événement contraire de A et sa probabilité.','« Ne pas être un multiple de 4 » ; {3/4}','1 − {5/20} = {3/4}']]},
{n:2,s:'Vrai ou faux',t:'Justifie chaque réponse avec un exemple sur un dé.',a:[
 ['Deux événements incompatibles sont toujours contraires.','Faux','« Obtenir 1 » et « obtenir 2 » sont incompatibles, mais 3 n’est dans aucun des deux.'],
 ['Deux événements contraires sont toujours incompatibles.','Vrai','Un résultat ne peut pas être à la fois dans A et hors de A.'],
 ['Si on a lancé quatre fois 6 de suite, un 6 est moins probable au lancer suivant.','Faux','Les lancers sont indépendants. La probabilité reste {1/6}.']]},
{n:3,s:'Le jeu des deux dés',t:'Deux joueurs lancent deux dés et multiplient les résultats. Sami gagne si le produit est pair, Nora s’il est impair.',a:[
 ['Le jeu est-il équitable ?','Non : Sami gagne avec une probabilité de {3/4}.','Le produit est impair si les deux dés sont impairs. // {1/2} × {1/2} = {1/4}'],
 ['Nora marque plus de points quand elle gagne. Combien faut-il lui donner si Sami marque 2 points, pour rendre le jeu équitable ?','6 points','2 × {3/4} = 1,5 // 1,5 ÷ {1/4} = 6'],
 ['Et si on additionne au lieu de multiplier ?','Le jeu devient équitable.','Somme paire : deux pairs ou deux impairs. // {1/4} + {1/4} = {1/2}']]}],
});
