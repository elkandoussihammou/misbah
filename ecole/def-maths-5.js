/* Maths, 5e année du primaire : problèmes et défis, à résoudre sur papier. Voir DEF dans moteur.js. Énoncés écrits pour Misbah. */
DEF('maths-5',{
million:[
{n:1,s:'Lire et comparer',t:'Un stade a vendu 408 075 billets, un autre 480 705 et un troisième 408 750.',a:[
 ['Écris le plus grand nombre en lettres.','quatre cent quatre-vingt mille sept cent cinq','480 mille, puis 705. « Quatre-vingt » perd son s devant « mille ».'],
 ['Range les trois nombres en ordre croissant.','408 075, 408 750, 480 705','Compare les mille : 408, 408, 480. Puis 075 et 750.'],
 ['Combien de billets de plus a vendu le premier que 400 000 ?','8 075','408075 − 400000 = 8075']]},
{n:2,s:'Le compteur',t:'Le compteur d’une auto indique 199 998 km.',a:[
 ['Que lit-on après 3 km ?','200 001','199998 + 3 = 200001'],
 ['La famille roule 1 250 km par mois. Après combien de mois dépassera-t-elle 210 000 km ?','9 mois','210000 − 199998 = 10002 // 10002 ÷ 1250 ≈ 8','En 8 mois : // 199998 + 8 × 1250 = 209998','Il manque encore 2 km, donc 9 mois.']]},
{n:3,s:'Avec les six mêmes chiffres',t:'Tu as les chiffres 0, 2, 3, 5, 7 et 8. Utilise-les tous, une seule fois.',a:[
 ['Écris le plus grand et le plus petit nombre de six chiffres.','875 320 et 203 578','Un nombre ne commence pas par 0.'],
 ['Calcule leur différence.','671 742','875320 − 203578 = 671742'],
 ['Trouve le nombre le plus proche de 500 000.','502 378','Essaie juste au-dessus et juste au-dessous. // 502378 − 500000 = 2378 // 500000 − 387520 = 112480']]}],
puissance:[
{n:1,s:'Calculer',a:[
 ['Calcule 2⁵, 3⁴ et 10³.','32, 81 et 1 000','2 × 2 × 2 × 2 × 2 = 32 // 3 × 3 × 3 × 3 = 81 // 10 × 10 × 10 = 1000'],
 ['Écris tous les nombres premiers entre 20 et 40.','23, 29, 31, 37','27 = 3 × 9 // 33 = 3 × 11 // 35 = 5 × 7 // 39 = 3 × 13']]},
{n:2,s:'Le message qui se multiplie',t:'Lundi, Omar raconte une blague à 3 amis. Chaque jour, chaque nouvel ami la raconte à 3 autres personnes.',a:[
 ['Combien de nouvelles personnes l’entendent jeudi ?','81','3 × 3 = 9 // 9 × 3 = 27 // 27 × 3 = 81'],
 ['Combien de personnes la connaissent jeudi soir, avec Omar ?','121','1 + 3 + 9 + 27 + 81 = 121'],
 ['Quel jour une école de 1 000 élèves la connaîtrait-elle toute ?','Samedi','Vendredi : // 121 + 243 = 364','Samedi : // 364 + 729 = 1093']]},
{n:3,s:'Décomposer en facteurs premiers',a:[
 ['Fais un arbre de facteurs pour 60, 84 et 100.','2² × 3 × 5 ; 2² × 3 × 7 ; 2² × 5²','2² × 3 × 5 = 60 // 2² × 3 × 7 = 84 // 2² × 5² = 100'],
 ['Je suis un nombre entre 50 et 80. Mes facteurs premiers sont 2, 3 et 11. Qui suis-je ?','66','2 × 3 × 11 = 66'],
 ['Pourquoi 2 est-il le seul nombre premier pair ?','Tous les autres nombres pairs se divisent par 2.','Un nombre premier a exactement deux diviseurs : 1 et lui-même.']]}],
divis:[
{n:1,s:'Les critères',t:'Voici : 234, 450, 615, 1 008, 731.',a:[
 ['Lesquels se divisent par 2, par 3, par 5, par 9 ?','Par 2 : 234, 450, 1 008 ; par 3 : 234, 450, 615, 1 008 ; par 5 : 450, 615 ; par 9 : 234, 450, 1 008','Somme des chiffres : // 2 + 3 + 4 = 9 // 4 + 5 + 0 = 9 // 6 + 1 + 5 = 12 // 1 + 0 + 0 + 8 = 9 // 7 + 3 + 1 = 11']]},
{n:2,s:'Le chiffre effacé',a:[
 ['Dans 4_7, quel chiffre rend le nombre divisible par 9 ?','7','4 + 7 = 11 // 18 − 11 = 7'],
 ['Dans 52_, quels chiffres le rendent divisible par 2 et par 3 ?','2 et 8','5 + 2 + 2 = 9 // 5 + 2 + 8 = 15','Avec 5, la somme est 12, mais 525 est impair.']]},
{n:3,s:'La boîte d’œufs',t:'Fatima a moins de 100 œufs. Rangés par 2, par 3, par 4 ou par 5, il en reste toujours 1.',a:[
 ['Combien d’œufs a-t-elle ?','61','Si on enlève 1 œuf, le nombre se divise par 2, 3, 4 et 5. Le plus petit est 60. // 60 + 1 = 61'],
 ['Peut-on les ranger par 7 sans reste ?','Non : il en reste 5.','61 = 7 × 8 + 5'],
 ['Quel serait le nombre suivant avec la même règle ?','121','2 × 60 + 1 = 121']]}],
entiers:[
{n:1,s:'Sur la droite',a:[
 ['Place −7, 3, −2, 0 et 5 sur une droite et range-les en ordre décroissant.','5, 3, 0, −2, −7','À droite, les plus grands.'],
 ['La température passe de −6 °C à 9 °C. De combien monte-t-elle ?','15 °C','6 + 9 = 15']]},
{n:2,s:'L’ascenseur',t:'Un immeuble a des étages de −4 à 12. L’ascenseur part du 3e, descend de 5, monte de 9, puis descend de 11.',a:[
 ['À quel étage arrive-t-il ?','−4','3 − 5 = −2 // −2 + 9 = 7 // 7 − 11 = −4'],
 ['Combien d’étages a-t-il parcourus en tout ?','25','5 + 9 + 11 = 25'],
 ['Combien de niveaux a l’immeuble, avec l’étage 0 ?','17','4 + 1 + 12 = 17']]},
{n:3,s:'Avant et après',t:'Une frise montre : l’an −300, l’an −45, l’an 120 et l’an 632. (Pour simplifier, on compte une année 0.)',a:[
 ['Combien d’années séparent −300 et 120 ? Et −45 et 632 ?','420 et 677','300 + 120 = 420 // 45 + 632 = 677'],
 ['Une personne née en −45 a vécu 70 ans. En quelle année est-elle morte ?','25','−45 + 70 = 25'],
 ['Un village fondé en −300 a disparu exactement au milieu entre −300 et 120. Quand ?','En −90','420 ÷ 2 = 210 // −300 + 210 = −90']]}],
priorite:[
{n:1,s:'Dans le bon ordre',a:[
 ['Calcule : 20 − 3 × 4','8','3 × 4 = 12 // 20 − 12 = 8'],
 ['Calcule : (20 − 3) × 4','68','17 × 4 = 68'],
 ['Calcule : 48 ÷ (2 + 6) + 5 × 2','16','48 ÷ 8 = 6 // 5 × 2 = 10 // 6 + 10 = 16']]},
{n:2,s:'La sortie au zoo',t:'25 élèves paient 8 $ chacun et 3 adultes paient 12 $ chacun. L’autobus coûte 150 $. L’école donne 100 $.',a:[
 ['Écris une seule ligne de calcul et trouve ce qu’il reste à payer.','286 $','25 × 8 + 3 × 12 + 150 − 100 = 286'],
 ['Combien chaque élève doit-il donner, au dollar supérieur ?','12 $','286 ÷ 25 = 11,44']]},
{n:3,s:'Le compte est bon',t:'Avec 2, 5, 6 et 10, utilisés une seule fois chacun, atteins le nombre demandé.',a:[
 ['Atteins 64.','10 × (2 + 5) − 6','10 × (2 + 5) − 6 = 64'],
 ['Atteins 38.','5 × 6 + 10 − 2','5 × 6 + 10 − 2 = 38'],
 ['Atteins 90.','5 × (10 + 6 + 2)','5 × (10 + 6 + 2) = 90']]}],
mult:[
{n:1,s:'Poser et vérifier',a:[
 ['Calcule 47 × 36.','1 692','47 × 6 = 282 // 47 × 30 = 1410 // 282 + 1410 = 1692'],
 ['Calcule 208 × 45, après une estimation.','9 360','Estimation : // 200 × 45 = 9000','208 × 5 = 1040 // 208 × 40 = 8320 // 1040 + 8320 = 9360']]},
{n:2,s:'La salle de spectacle',t:'Une salle a 28 rangées de 34 sièges. Un billet coûte 15 $. 87 sièges sont vides.',a:[
 ['Combien d’argent la salle a-t-elle reçu ?','12 975 $','28 × 34 = 952 // 952 − 87 = 865 // 865 × 15 = 12975'],
 ['Combien aurait-elle gagné de plus si elle était pleine ?','1 305 $','87 × 15 = 1305']]},
{n:3,s:'Les chiffres cachés',a:[
 ['Trouve les chiffres : 3_ × 2_ = 875.','35 × 25','875 = 25 × 35'],
 ['Avec 2, 3, 4 et 5, forme deux nombres de deux chiffres dont le produit est le plus grand possible.','52 × 43 = 2 236','Essais : // 52 × 43 = 2236 // 53 × 42 = 2226 // 54 × 32 = 1728'],
 ['Trouve deux nombres qui se suivent et dont le produit est 1 056.','32 et 33','32 × 32 = 1024 // 32 × 33 = 1056']]}],
div:[
{n:1,s:'Diviser et vérifier',a:[
 ['Calcule 945 ÷ 21.','45','21 × 45 = 945'],
 ['Calcule 1 000 ÷ 32. Donne le reste et vérifie.','31, reste 8','32 × 31 = 992 // 992 + 8 = 1000']]},
{n:2,s:'Les autobus de l’école',t:'437 élèves et 23 adultes partent en sortie. Un autobus a 48 places et coûte 385 $.',a:[
 ['Combien d’autobus faut-il ? Combien de places seront vides ?','10 autobus ; 20 places','437 + 23 = 460 // 460 ÷ 48 ≈ 9,6 // 10 × 48 − 460 = 20'],
 ['Combien coûte le transport par personne, au centième ?','8,37 $','10 × 385 = 3850 // 3850 ÷ 460 ≈ 8,37']]},
{n:3,s:'Le dividende perdu',a:[
 ['Un nombre divisé par 24 donne 17 et il reste 15. Quel est ce nombre ?','423','24 × 17 + 15 = 423'],
 ['Quel est le plus grand reste possible quand on divise par 24 ? Quel nombre donnerait alors 17 avec ce reste ?','23 ; 431','24 × 17 + 23 = 431'],
 ['On écrit ABCABCABC… Quelle est la 500e lettre ?','B','500 = 3 × 166 + 2']]}],
fadd:[
{n:1,s:'Même dénominateur',a:[
 ['Calcule {1/2} + {1/6}.','{2/3}','{3/6} + {1/6} = {4/6} // {4/6} = {2/3}'],
 ['Calcule {7/10} − {2/5}.','{3/10}','{7/10} − {4/10} = {3/10}'],
 ['Calcule {3/4} + {5/8}.','1{3/8}','{6/8} + {5/8} = {11/8}']]},
{n:2,s:'La pizza partagée',t:'Une pizza est coupée en 12 parts. Lina mange {1/4} de la pizza, Sami {1/3} et Noé {1/6}.',a:[
 ['Combien de parts chacun a-t-il mangées ?','3, 4 et 2','12 ÷ 4 = 3 // 12 ÷ 3 = 4 // 12 ÷ 6 = 2'],
 ['Quelle fraction reste-t-il ?','{1/4}','12 − 3 − 4 − 2 = 3 // {3/12} = {1/4}']]},
{n:3,s:'Le carré magique',t:'Dans un carré magique, chaque ligne, colonne et diagonale a la même somme. Première ligne : {2/15}, {7/15}, {6/15}. Le centre est {5/15}.',a:[
 ['Quelle est la somme ?','1','{2/15} + {7/15} + {6/15} = 1'],
 ['Complète le carré.','Ligne 2 : {9/15}, {5/15}, {1/15} ; ligne 3 : {4/15}, {3/15}, {8/15}','Diagonales : // 15 − 2 − 5 = 8 // 15 − 6 − 5 = 4','Colonnes : // 15 − 2 − 4 = 9 // 15 − 7 − 5 = 3 // 15 − 6 − 8 = 1'],
 ['Simplifie toutes les fractions qui peuvent l’être.','{2/5}, {1/3}, {3/5}, {1/5}','{6/15} = {2/5} // {5/15} = {1/3} // {9/15} = {3/5} // {3/15} = {1/5}']]}],
fsimple:[
{n:1,s:'Simplifier et comparer',a:[
 ['Simplifie {18/24}, {30/45} et {16/40}.','{3/4}, {2/3}, {2/5}','{18/24} = {3/4} // {30/45} = {2/3} // {16/40} = {2/5}'],
 ['Range {2/3}, {5/6}, {7/12} et {3/4} en ordre croissant.','{7/12}, {2/3}, {3/4}, {5/6}','{2/3} = {8/12} // {5/6} = {10/12} // {3/4} = {9/12}']]},
{n:2,s:'Le concours de lecture',t:'Le livre a 240 pages. Aya en a lu {5/8}, Karim {7/12} et Zoé 146 pages.',a:[
 ['Qui a lu le plus ?','Aya : 150 pages','240 × {5/8} = 150 // 240 × {7/12} = 140'],
 ['Quelle fraction simplifiée du livre reste-t-il à Karim ?','{5/12}','{12/12} − {7/12} = {5/12}']]},
{n:3,s:'Sans calculer',a:[
 ['Compare {7/8} et {8/9} en regardant ce qui manque pour faire 1.','{8/9} est plus grand.','Il manque {1/8} et {1/9}. // {1/8} > {1/9}'],
 ['Je suis une fraction égale à {3/5}. La somme de mon numérateur et de mon dénominateur est 40. Qui suis-je ?','{15/25}','3 + 5 = 8 // 40 ÷ 8 = 5 // {15/25} = {3/5}'],
 ['Si on ajoute 1 en haut et en bas de {2/3}, la fraction change-t-elle ?','Oui, elle devient plus grande : {3/4}','{3/4} > {2/3}']]}],
fnat:[
{n:1,s:'Multiplier',a:[
 ['Calcule 5 × {3/8} et écris un nombre fractionnaire.','1{7/8}','5 × {3/8} = {15/8}'],
 ['Calcule {3/4} de 52.','39','52 ÷ 4 = 13 // 13 × 3 = 39']]},
{n:2,s:'La peinture',t:'Un mur demande {2/3} de pot. Il y a 7 murs. Un pot coûte 24 $.',a:[
 ['Combien de pots entiers faut-il acheter ? Combien coûtent-ils ?','5 pots ; 120 $','7 × {2/3} = {14/3} // 5 × 24 = 120','{14/3}, c’est 4 pots et {2/3}.'],
 ['Quelle fraction de pot restera-t-il ?','{1/3}','{15/3} − {14/3} = {1/3}']]},
{n:3,s:'L’héritage des chameaux',t:'Trois frères se partagent 17 chameaux : l’aîné la moitié, le deuxième le tiers, le plus jeune le neuvième. Un sage ajoute son chameau.',a:[
 ['Combien chacun reçoit-il avec 18 chameaux ?','9, 6 et 2','18 ÷ 2 = 9 // 18 ÷ 3 = 6 // 18 ÷ 9 = 2'],
 ['Le sage peut-il reprendre son chameau ? Pourquoi ?','Oui','9 + 6 + 2 = 17','La somme des parts ne fait pas 1. // {9/18} + {6/18} + {2/18} = {17/18}']]}],
dec:[
{n:1,s:'Comparer et déplacer',a:[
 ['Range 3,08 ; 3,8 ; 3,088 ; 3,808 en ordre croissant.','3,08 ; 3,088 ; 3,8 ; 3,808','Écris-les avec trois chiffres après la virgule : 3,080 ; 3,088 ; 3,800 ; 3,808.'],
 ['Calcule 4,75 × 10 ; 0,063 × 100 ; 52,3 ÷ 10.','47,5 ; 6,3 ; 5,23','4,75 × 10 = 47,5 // 0,063 × 100 = 6,3 // 52,3 ÷ 10 = 5,23']]},
{n:2,s:'La course',t:'Temps du 100 m : Ali 14,305 s ; Ben 14,35 s ; Cam 14,053 s ; Dan 14,5 s.',a:[
 ['Écris le classement.','Cam, Ali, Ben, Dan','14,053 < 14,305 // 14,305 < 14,35 // 14,35 < 14,5'],
 ['Quel écart y a-t-il entre le premier et le dernier ?','0,447 s','14,5 − 14,053 = 0,447']]},
{n:3,s:'Entre deux',a:[
 ['Trouve trois nombres entre 2,4 et 2,41.','Par exemple 2,403 ; 2,405 ; 2,409','2,4 < 2,405 // 2,405 < 2,41'],
 ['Existe-t-il un nombre décimal juste après 2,4 ?','Non','On peut toujours ajouter un chiffre plus loin après la virgule : 2,41 ; 2,401 ; 2,4001…'],
 ['Une feuille a une épaisseur de 0,105 mm. Quelle est l’épaisseur de 1 000 feuilles, en centimètres ?','10,5 cm','0,105 × 1000 = 105 // 105 ÷ 10 = 10,5']]}],
decmul:[
{n:1,s:'Quatre opérations',a:[
 ['Calcule 12,45 + 7,8 et 20 − 6,35.','20,25 ; 13,65','12,45 + 7,8 = 20,25 // 20 − 6,35 = 13,65'],
 ['Calcule 3,25 × 6 et 14,8 ÷ 4.','19,5 ; 3,7','3,25 × 6 = 19,5 // 14,8 ÷ 4 = 3,7']]},
{n:2,s:'La facture',t:'3 cahiers à 2,45 $, 2 paquets de crayons à 4,99 $ et une règle à 1,75 $.',a:[
 ['Combien coûte le tout ?','19,08 $','3 × 2,45 = 7,35 // 2 × 4,99 = 9,98 // 7,35 + 9,98 + 1,75 = 19,08'],
 ['Avec 20 $, combien rend-on ? Donne les pièces.','0,92 $ : arrondi à 0,90 $ en argent comptant','20 − 19,08 = 0,92','Au Canada, il n’y a plus de pièces de 1 cent. Exemple : trois pièces de 25 ¢, une de 10 ¢ et une de 5 ¢.']]},
{n:3,s:'Le trajet le plus économique',t:'Une auto consomme 7,5 L pour 100 km. L’essence coûte 1,60 $ le litre. Le train coûte 9,50 $ par personne.',a:[
 ['Combien coûte l’essence pour 250 km ?','30 $','7,5 × 2,5 = 18,75 // 18,75 × 1,6 = 30'],
 ['À partir de combien de personnes l’auto est-elle moins chère que le train ?','4 personnes','3 × 9,5 = 28,5 // 4 × 9,5 = 38'],
 ['Avec un stationnement de 12 $, que devient la réponse ?','5 personnes','30 + 12 = 42 // 5 × 9,5 = 47,5']]}],
pct:[
{n:1,s:'Des pourcentages utiles',a:[
 ['Calcule 10 %, 25 % et 50 % de 80.','8, 20 et 40','80 ÷ 10 = 8 // 80 ÷ 4 = 20 // 80 ÷ 2 = 40'],
 ['Calcule 35 % de 60 $.','21 $','10 % : // 60 ÷ 10 = 6','30 % et 5 % : // 18 + 3 = 21']]},
{n:2,s:'Les soldes',t:'Des souliers de 64 $ ont 25 % de rabais. Un chandail de 40 $ a 30 % de rabais.',a:[
 ['Combien paie-t-on pour les deux ?','76 $','64 × 0,75 = 48 // 40 × 0,7 = 28 // 48 + 28 = 76'],
 ['Quel article a le plus grand rabais en dollars ?','Les souliers','64 − 48 = 16 // 40 − 28 = 12']]},
{n:3,s:'Qui dit vrai ?',t:'Classe A : 12 élèves sur 20 jouent d’un instrument. Classe B : 14 élèves sur 28.',a:[
 ['Quelle classe a le plus grand pourcentage ?','A : 60 % contre 50 %','12 ÷ 20 = 0,6 // 14 ÷ 28 = 0,5'],
 ['Réunis les deux classes. Quel est le pourcentage, arrondi à l’unité ? Est-ce la moyenne de 60 et 50 ?','54 % ; non','(12 + 14) ÷ (20 + 28) ≈ 0,54','La classe B est plus nombreuse : elle compte plus.'],
 ['Combien d’élèves de B devraient commencer un instrument pour atteindre 75 % ?','7','28 × 0,75 = 21 // 21 − 14 = 7']]}],
angles:[
{n:1,s:'Estimer et classer',a:[
 ['Sans rapporteur, classe : 35°, 90°, 122°, 180°, 89°.','Aigus : 35°, 89° ; droit : 90° ; obtus : 122° ; plat : 180°','Compare avec le coin d’une feuille.'],
 ['Dessine un angle de 65° et un angle de 140°. Coupe chacun en deux parties égales.','32,5° et 70°','65 ÷ 2 = 32,5 // 140 ÷ 2 = 70']]},
{n:2,s:'Angles sur une droite',t:'Trois angles côte à côte forment un angle plat. Le premier mesure 48°, le deuxième est le double du premier.',a:[
 ['Trouve les deux autres.','96° et 36°','48 × 2 = 96 // 180 − 48 − 96 = 36'],
 ['On partage un tour complet en 8 parts égales. Combien mesure chaque part ? Et en 5 parts ?','45° et 72°','360 ÷ 8 = 45 // 360 ÷ 5 = 72']]},
{n:3,s:'Le robot',t:'Un robot avance de 5 cm, tourne à droite, avance de 5 cm, et ainsi de suite.',a:[
 ['De combien doit-il tourner chaque fois pour dessiner un carré ? Un triangle équilatéral ? Un hexagone régulier ?','90°, 120° et 60°','Il fait un tour complet. // 360 ÷ 4 = 90 // 360 ÷ 3 = 120 // 360 ÷ 6 = 60'],
 ['S’il tourne de 45° chaque fois, quelle figure dessine-t-il ? Quel est son périmètre ?','Un octogone ; 40 cm','360 ÷ 45 = 8 // 8 × 5 = 40'],
 ['Écris un programme de six lignes pour dessiner un rectangle de 8 cm sur 3 cm.','Répéter 2 fois : avancer 8, tourner 90°, avancer 3, tourner 90°','Vérifie que le robot revient à son départ.']]}],
triangles:[
{n:1,s:'Construire',a:[
 ['Trace un triangle de côtés 6 cm, 6 cm et 4 cm avec un compas. Quel est son nom ?','Triangle isocèle','Trace le côté de 4 cm, puis deux arcs de rayon 6 cm.'],
 ['Deux angles d’un triangle mesurent 35° et 55°. Quel est le troisième ? Quel est ce triangle ?','90° : triangle rectangle','180 − 35 − 55 = 90']]},
{n:2,s:'Possible ou impossible ?',a:[
 ['Peut-on construire un triangle de côtés 3, 4 et 9 cm ? De côtés 5, 7 et 10 cm ?','Non ; oui','3 + 4 = 7 // 7 < 9 // 5 + 7 > 10','Les deux petits côtés ensemble doivent être plus longs que le grand.'],
 ['Un triangle a un périmètre de 12 cm et des côtés entiers. Trouve tous les triangles possibles.','(4, 4, 4), (3, 4, 5), (2, 5, 5)','Le plus grand côté est plus petit que 6. // 4 + 4 + 4 = 12 // 3 + 4 + 5 = 12 // 2 + 5 + 5 = 12']]},
{n:3,s:'La rosace',t:'Trace un cercle de 4 cm de rayon. Sans changer le compas, reporte le rayon tout autour du cercle.',a:[
 ['Combien de fois peut-on le reporter ? Quelle figure obtient-on en joignant les points ?','6 fois ; un hexagone régulier','On forme six triangles équilatéraux.'],
 ['Quel est le périmètre de cette figure ? Et son plus grand axe ?','24 cm ; 8 cm','6 × 4 = 24 // 2 × 4 = 8'],
 ['Joins un point sur deux. Quel triangle obtiens-tu ? Quels sont ses angles ?','Équilatéral, 60°','180 ÷ 3 = 60']]}],
plan:[
{n:1,s:'Placer et glisser',t:'Place A(2, 1), B(6, 1), C(6, 4) et D(2, 4).',a:[
 ['Quelle figure obtiens-tu ? Quels sont son périmètre et son aire ?','Un rectangle ; 14 et 12','6 − 2 = 4 // 4 − 1 = 3 // 2 × (4 + 3) = 14 // 4 × 3 = 12'],
 ['Glisse-la de 3 à gauche et 5 en bas. Écris les nouveaux sommets.','(−1, −4), (3, −4), (3, −1), (−1, −1)','2 − 3 = −1 // 1 − 5 = −4 // 6 − 3 = 3 // 4 − 5 = −1']]},
{n:2,s:'La ville quadrillée',t:'L’école est en (1, 2), le parc en (7, 2) et la maison en (4, 6). On marche seulement le long des lignes. Un carreau vaut 100 m.',a:[
 ['Quelle distance fait-on de la maison à l’école, puis au parc ?','1 300 m','(3 + 4) × 100 = 700 // 6 × 100 = 600 // 700 + 600 = 1300'],
 ['On veut un arrêt d’autobus à la même distance de marche de l’école et du parc. Trouve deux endroits.','Par exemple (4, 2) et (4, 3)','La première coordonnée est au milieu. // (1 + 7) ÷ 2 = 4']]},
{n:3,s:'Combien de chemins ?',t:'On va de (0, 0) à (3, 2) en allant seulement à droite ou en haut.',a:[
 ['Combien de pas fait-on toujours ?','5','3 + 2 = 5'],
 ['Combien de chemins différents y a-t-il ? Fais une liste ou écris le nombre de chemins à chaque point.','10','Chaque point reçoit la somme du point de gauche et du point d’en bas. // 4 + 6 = 10','Ligne 1 : 1, 2, 3, 4. Ligne 2 : 1, 3, 6, 10.'],
 ['Combien si le point (1, 1) est fermé ?','4','Chemins qui passent par (1, 1) : // 2 × 3 = 6 // 10 − 6 = 4']]}],
aire:[
{n:1,s:'Aire et périmètre',a:[
 ['Un tapis de 2,5 m sur 4 m : trouve l’aire et le périmètre.','10 m² ; 13 m','2,5 × 4 = 10 // 2 × (2,5 + 4) = 13'],
 ['Écris 3 m² en cm².','30 000 cm²','Un mètre carré fait 100 rangées de 100. // 3 × 10000 = 30000']]},
{n:2,s:'Repeindre la chambre',t:'Un mur mesure 4 m sur 2,5 m. Il a une fenêtre de 1,5 m sur 1 m et une porte de 2 m sur 0,8 m.',a:[
 ['Quelle aire faut-il peindre ?','6,9 m²','4 × 2,5 = 10 // 1,5 × 1 + 2 × 0,8 = 3,1 // 10 − 3,1 = 6,9'],
 ['On passe deux couches. Un litre couvre 6 m². Combien de litres faut-il acheter ?','3 L','6,9 × 2 = 13,8 // 13,8 ÷ 6 = 2,3']]},
{n:3,s:'L’enclos le plus grand',t:'Un fermier a 40 m de clôture pour un enclos rectangulaire.',a:[
 ['Fais un tableau des dimensions entières et trouve la plus grande aire.','10 m sur 10 m : 100 m²','La longueur et la largeur font 20 m ensemble. // 12 × 8 = 96 // 11 × 9 = 99 // 10 × 10 = 100'],
 ['Il utilise le mur de la grange pour un des côtés. Quelles dimensions donnent la plus grande aire ?','20 m le long du mur et 10 m de côté : 200 m²','20 + 2 × 10 = 40 // 20 × 10 = 200 // 22 × 9 = 198 // 18 × 11 = 198'],
 ['Deux rectangles de même périmètre ont-ils toujours la même aire ?','Non','1 × 19 = 19 // 10 × 10 = 100']]}],
masse:[
{n:1,s:'Convertir',a:[
 ['Écris en grammes : 2,4 kg ; 0,75 kg. En litres : 3 500 mL ; 80 mL.','2 400 g ; 750 g ; 3,5 L ; 0,08 L','2,4 × 1000 = 2400 // 0,75 × 1000 = 750 // 3500 ÷ 1000 = 3,5 // 80 ÷ 1000 = 0,08']]},
{n:2,s:'Le thé pour la classe',t:'On prépare 5 L de thé. On remplit 18 verres de 220 mL.',a:[
 ['Combien de thé reste-t-il ?','1,04 L','18 × 220 = 3960 // 5000 − 3960 = 1040'],
 ['Combien de verres peut-on encore remplir ?','4','1040 ÷ 220 ≈ 4,7'],
 ['Un verre plein pèse 385 g et le verre vide 165 g. Que pèsent les 18 verres pleins ?','6,93 kg','18 × 385 = 6930']]},
{n:3,s:'Peser avec peu de poids',t:'Tu as une balance à deux plateaux et des poids de 1 kg, 3 kg et 9 kg.',a:[
 ['Comment peser 2 kg de riz ? Et 5 kg ?','2 : le poids 3 d’un côté, 1 avec le riz ; 5 : le 9 d’un côté, 3 et 1 avec le riz','3 − 1 = 2 // 9 − 3 − 1 = 5'],
 ['Quelles masses entières peut-on peser, de 1 à 13 kg ?','Toutes','Exemples : // 9 + 1 − 3 = 7 // 9 − 1 = 8 // 9 + 3 − 1 = 11 // 9 + 3 + 1 = 13'],
 ['Tu as 8 pièces pareilles. Une est fausse et plus légère. Trouve-la en deux pesées.','Peser 3 contre 3, puis 1 contre 1','Si 3 et 3 s’équilibrent, compare les deux autres. Sinon, prends les 3 plus légères et compare-en deux.']]}],
moyenne:[
{n:1,s:'Calculer une moyenne',t:'Pages lues : lundi 12, mardi 18, mercredi 0, jeudi 25, vendredi 15.',a:[
 ['Quelle est la moyenne par jour ?','14 pages','12 + 18 + 0 + 25 + 15 = 70 // 70 ÷ 5 = 14','Le 0 compte comme un jour.'],
 ['Combien de pages faut-il lire samedi pour une moyenne de 16 sur 6 jours ?','26','6 × 16 = 96 // 96 − 70 = 26']]},
{n:2,s:'Deux équipes',t:'Équipe rouge : 4, 7, 9, 12. Équipe bleue : 8, 8, 8, 8.',a:[
 ['Compare les moyennes. Quelle équipe est la plus régulière ?','8 et 8 ; la bleue','(4 + 7 + 9 + 12) ÷ 4 = 8 // 32 ÷ 4 = 8'],
 ['Un joueur de 13 points rejoint les rouges. Quelle est la nouvelle moyenne ?','9','(32 + 13) ÷ 5 = 9']]},
{n:3,s:'Remonter le fil',a:[
 ['La moyenne de 5 nombres est 20. On enlève un nombre et la moyenne devient 18. Quel nombre a-t-on enlevé ?','28','5 × 20 = 100 // 4 × 18 = 72 // 100 − 72 = 28'],
 ['Trouve quatre nombres différents dont la moyenne est 10 et dont le plus grand est 16.','Par exemple 16, 11, 8 et 5','16 + 11 + 8 + 5 = 40 // 40 ÷ 4 = 10']]}],
cercle:[
{n:1,s:'Lire un diagramme',t:'Dans une classe de 24 élèves : la moitié préfère la pomme, un quart l’orange, un huitième la banane, le reste le raisin.',a:[
 ['Combien d’élèves préfèrent chaque fruit ?','12, 6, 3 et 3','24 ÷ 2 = 12 // 24 ÷ 4 = 6 // 24 ÷ 8 = 3 // 24 − 12 − 6 − 3 = 3'],
 ['Trace le diagramme. Quel angle a chaque secteur ?','180°, 90°, 45° et 45°','360 ÷ 2 = 180 // 360 ÷ 4 = 90 // 360 ÷ 8 = 45']]},
{n:2,s:'Le budget',t:'Une famille dépense 2 000 $ : 40 % pour le logement, 25 % pour la nourriture, 15 % pour le transport, le reste en épargne et loisirs, moitié-moitié.',a:[
 ['Trouve chaque montant.','800 $, 500 $, 300 $, 200 $ et 200 $','2000 × 0,4 = 800 // 2000 × 0,25 = 500 // 2000 × 0,15 = 300 // 2000 − 800 − 500 − 300 = 400 // 400 ÷ 2 = 200'],
 ['Quel angle a le secteur du logement ?','144°','360 × 0,4 = 144']]},
{n:3,s:'Deux diagrammes trompeurs',t:'Diagramme A : 50 % des élèves d’un groupe de 20 aiment lire. Diagramme B : 30 % d’un groupe de 60.',a:[
 ['Dans quel groupe y a-t-il le plus de lecteurs ?','B : 18 contre 10','20 × 0,5 = 10 // 60 × 0,3 = 18'],
 ['Pourquoi faut-il toujours regarder le total ?','Un pourcentage ne dit pas combien de personnes il y a.','Un grand morceau d’une petite tarte peut être plus petit qu’un petit morceau d’une grande tarte.'],
 ['Réunis les deux groupes. Quel pourcentage aime lire ?','35 %','(10 + 18) ÷ (20 + 60) = 0,35']]}],
hasard:[
{n:1,s:'Écrire une probabilité',t:'Un sac contient 5 billes rouges, 3 vertes et 4 bleues.',a:[
 ['Quelle est la probabilité de tirer une verte ? Une bille qui n’est pas rouge ?','{1/4} ; {7/12}','5 + 3 + 4 = 12 // {3/12} = {1/4} // 3 + 4 = 7'],
 ['Combien de billes vertes faut-il ajouter pour que la probabilité d’une verte soit {1/2} ?','6','Il faut autant de vertes que des autres. // 5 + 4 = 9 // 9 − 3 = 6']]},
{n:2,s:'La roue',t:'Une roue a 10 secteurs égaux : 1 rouge, 3 jaunes, 6 bleus. Rouge fait gagner 10 $, jaune 2 $, bleu rien. Jouer coûte 2 $.',a:[
 ['Sur 100 parties, combien d’argent la roue donne-t-elle environ ?','160 $','10 rouges et 30 jaunes. // 10 × 10 + 30 × 2 = 160'],
 ['Qui gagne à la longue ? Combien ?','Le propriétaire : 40 $ sur 100 parties','100 × 2 = 200 // 200 − 160 = 40','Un jeu d’argent est fait pour que le joueur perde.']]},
{n:3,s:'Les menus',t:'Un repas : une soupe (2 choix), un plat (4 choix) et un fruit (3 choix).',a:[
 ['Combien de repas différents peut-on composer ?','24','2 × 4 × 3 = 24'],
 ['Deux plats contiennent du poisson. Si on choisit un repas au hasard, quelle est la probabilité d’avoir du poisson ?','{1/2}','2 × 2 × 3 = 12 // {12/24} = {1/2}'],
 ['Combien de façons y a-t-il de ranger 4 livres différents sur une étagère ?','24','4 × 3 × 2 × 1 = 24']]}],
});
