/* Maths, 4e année du primaire : problèmes et défis, à résoudre sur papier. Voir DEF dans moteur.js. Énoncés écrits pour Misbah. */
DEF('maths-4',{
nombres:[
{n:1,s:'Décomposer',a:[
 ['Écris 47 306 en additionnant la valeur de chaque chiffre.','40 000 + 7 000 + 300 + 6','40000 + 7000 + 300 + 6 = 47306'],
 ['Combien y a-t-il de centaines entières dans 47 306 ?','473','473 × 100 = 47300'],
 ['Écris le nombre qui a 58 milliers, 4 dizaines et 9 unités.','58 049','58000 + 40 + 9 = 58049']]},
{n:2,s:'Le nombre mystère',t:'J’ai 5 chiffres. Mon chiffre des dizaines de mille est 6. Mon chiffre des milliers est la moitié de 6. Mon chiffre des centaines est 0. Mes deux derniers chiffres sont pareils et leur somme est 14.',a:[
 ['Qui suis-je ?','63 077','6 ÷ 2 = 3 // 7 + 7 = 14'],
 ['Combien me manque-t-il pour arriver à 70 000 ?','6 923','70000 − 63077 = 6923']]},
{n:3,s:'Les cartes à chiffres',t:'Tu as les cartes 0, 1, 4, 7 et 9.',a:[
 ['Forme le plus grand et le plus petit nombre de 5 chiffres.','97 410 et 10 479','Un nombre ne commence pas par 0.'],
 ['Quelle est leur différence ?','86 931','97410 − 10479 = 86931'],
 ['Forme le nombre le plus proche de 50 000.','49 710','50000 − 49710 = 290 // 70149 − 50000 = 20149']]}],
arrondir:[
{n:1,s:'Estimer une addition',a:[
 ['Arrondis 3 487 et 5 612 à la centaine, puis estime leur somme.','3 500 et 5 600 ; 9 100','3500 + 5600 = 9100'],
 ['Calcule la vraie somme. Quel est l’écart ?','9 099 ; 1','3487 + 5612 = 9099 // 9100 − 9099 = 1']]},
{n:2,s:'Assez d’argent ?',t:'Papa a 100 $. Il veut acheter un ballon à 28,95 $, un sac à 41,50 $ et des souliers à 32,75 $.',a:[
 ['Arrondis chaque prix au dollar. A-t-il assez ?','29, 42 et 33 $ : non','29 + 42 + 33 = 104'],
 ['Que peut-il laisser pour dépenser moins de 80 $ ? Trouve toutes les réponses.','Un seul article, n’importe lequel','29 + 42 = 71 // 29 + 33 = 62 // 42 + 33 = 75']]},
{n:3,s:'Avant l’arrondi',t:'Un nombre entier arrondi à la centaine donne 4 700.',a:[
 ['Quel est le plus petit nombre possible ? Et le plus grand ?','4 650 et 4 749','4 650 monte à 4 700. 4 749 descend à 4 700.'],
 ['Combien de nombres entiers sont possibles ?','100','4749 − 4650 + 1 = 100'],
 ['Un de ces nombres a ses quatre chiffres différents, finit par 5 et son chiffre des dizaines est 9. Qui est-ce ?','4 695','4 695 est entre 4 650 et 4 749.']]}],
premiers:[
{n:1,s:'Trouver les facteurs',a:[
 ['Écris tous les facteurs de 24 et de 30.','24 : 1, 2, 3, 4, 6, 8, 12, 24 ; 30 : 1, 2, 3, 5, 6, 10, 15, 30','1 × 24 = 24 // 2 × 12 = 24 // 3 × 8 = 24 // 4 × 6 = 24'],
 ['Quel est leur plus grand facteur commun ?','6','24 ÷ 6 = 4 // 30 ÷ 6 = 5']]},
{n:2,s:'Ranger les chaises',t:'On veut ranger des chaises en rectangle, avec au moins 2 rangées et 2 chaises par rangée.',a:[
 ['Trouve toutes les façons avec 36 chaises.','2 × 18, 3 × 12, 4 × 9, 6 × 6 (et dans l’autre sens)','2 × 18 = 36 // 3 × 12 = 36 // 4 × 9 = 36 // 6 × 6 = 36'],
 ['Pourquoi est-ce impossible avec 37 chaises ?','37 est un nombre premier.','Il a seulement deux facteurs : 1 et 37.']]},
{n:3,s:'Le crible',a:[
 ['Écris les nombres de 1 à 50. Barre 1, puis les multiples de 2, 3, 5 et 7 (sans barrer 2, 3, 5 et 7). Que reste-t-il ?','Les 15 nombres premiers jusqu’à 50','2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47.'],
 ['Écris 20 comme la somme de deux nombres premiers de deux façons.','3 + 17 et 7 + 13','3 + 17 = 20 // 7 + 13 = 20'],
 ['Trouve deux nombres premiers dont le produit est 91.','7 et 13','7 × 13 = 91']]}],
add:[
{n:1,s:'Poser les opérations',a:[
 ['Calcule 24 658 + 7 975.','32 633','24658 + 7975 = 32633'],
 ['Calcule 50 000 − 18 246. Vérifie avec une addition.','31 754','50000 − 18246 = 31754 // 31754 + 18246 = 50000']]},
{n:2,s:'Le stade',t:'Un stade a 32 500 places. Samedi, 18 740 adultes et 9 865 enfants sont venus.',a:[
 ['Combien de places étaient vides ?','3 895','18740 + 9865 = 28605 // 32500 − 28605 = 3895'],
 ['Dimanche, il y avait 1 250 personnes de moins que samedi. Combien de personnes sont venues en deux jours ?','55 960','28605 − 1250 = 27355 // 28605 + 27355 = 55960']]},
{n:3,s:'Les chiffres effacés',a:[
 ['Le même chiffre se cache partout : 4_7 + 2_5 = 7_2. Trouve-le.','9','Essaie les chiffres de 0 à 9. // 497 + 295 = 792'],
 ['Trouve les deux chiffres qui manquent : 3_8 + 25_ = 612.','5 et 4','Unités : il faut finir par 2, avec 8 : // 8 + 4 = 12','Alors : // 612 − 254 = 358'],
 ['Invente une addition à trous et donne-la à quelqu’un.','Réponse personnelle','Écris d’abord l’addition complète, puis efface trois chiffres.']]}],
mental:[
{n:1,s:'Dans ta tête',a:[
 ['Calcule 199 + 367 avec une astuce.','566','200 + 367 = 567 // 567 − 1 = 566'],
 ['Calcule 25 × 16 avec une astuce.','400','25 × 4 = 100 // 4 × 100 = 400'],
 ['Calcule 48 × 5 avec une astuce.','240','48 × 10 = 480 // 480 ÷ 2 = 240']]},
{n:2,s:'Explique ton chemin',a:[
 ['Trouve deux façons de calculer 15 × 12.','180','15 × 10 + 15 × 2 = 180 // 30 × 6 = 180'],
 ['Une boîte a 24 crayons. Combien de crayons dans 99 boîtes ?','2 376','24 × 100 = 2400 // 2400 − 24 = 2376']]},
{n:3,s:'L’astuce de Gauss',t:'Un enfant a trouvé très vite 1 + 2 + 3 + … + 100.',a:[
 ['Commence avec 1 + 2 + … + 10. Fais des paires.','55','1 + 10 = 11 // 2 + 9 = 11 // 5 × 11 = 55'],
 ['Trouve la somme de 1 à 100.','5 050','50 paires de 101. // 50 × 101 = 5050'],
 ['Trouve la somme des nombres pairs de 2 à 100.','2 550','C’est 2 fois la somme de 1 à 50. // 25 × 51 = 1275 // 2 × 1275 = 2550']]}],
mult:[
{n:1,s:'Multiplier',a:[
 ['Calcule 347 × 6.','2 082','300 × 6 + 40 × 6 + 7 × 6 = 2082'],
 ['Calcule 508 × 9.','4 572','500 × 9 + 8 × 9 = 4572']]},
{n:2,s:'La collecte',t:'Une école a 8 classes de 26 élèves. Chaque élève apporte 4 boîtes de conserve.',a:[
 ['Combien de boîtes l’école ramasse-t-elle ?','832','8 × 26 = 208 // 208 × 4 = 832'],
 ['Elle voulait 1 000 boîtes. Combien manque-t-il ? Combien d’élèves doivent en apporter 4 de plus ?','168 boîtes ; 42 élèves','1000 − 832 = 168 // 168 ÷ 4 = 42']]},
{n:3,s:'Le plus grand produit',t:'Place les chiffres 3, 5, 7 et 8 ainsi : ___ × _ .',a:[
 ['Trouve le plus grand produit possible.','753 × 8 = 6 024','753 × 8 = 6024 // 853 × 7 = 5971'],
 ['Trouve le plus petit produit possible.','578 × 3 = 1 734','578 × 3 = 1734 // 378 × 5 = 1890'],
 ['Explique où placer le plus grand chiffre pour avoir le plus grand produit.','Tout seul','Il multiplie alors tous les autres chiffres.']]}],
div:[
{n:1,s:'Diviser',a:[
 ['Calcule 156 ÷ 4.','39','4 × 39 = 156'],
 ['Calcule 275 ÷ 6. Donne le reste et vérifie.','45, reste 5','6 × 45 + 5 = 275']]},
{n:2,s:'Les biscuits',t:'Lina a fait 134 biscuits. Elle les met dans des sacs de 8.',a:[
 ['Combien de sacs pleins a-t-elle ? Combien de biscuits reste-t-il ?','16 sacs, reste 6','8 × 16 = 128 // 134 − 128 = 6'],
 ['Elle vend chaque sac 5 $ et donne les biscuits qui restent. Combien d’argent reçoit-elle ?','80 $','16 × 5 = 80'],
 ['Combien de biscuits de plus fallait-il pour un autre sac ?','2','8 − 6 = 2']]},
{n:3,s:'Le code',a:[
 ['Un nombre plus petit que 60, divisé par 7, donne un reste de 3. Divisé par 5, il donne un reste de 1. Trouve tous les nombres possibles.','31','Reste 3 par 7 : 3, 10, 17, 24, 31, 38, 45, 52, 59. Ceux qui finissent par 1 ou 6 ont un reste de 1 par 5 : 31.','31 = 7 × 4 + 3 // 31 = 5 × 6 + 1'],
 ['Aujourd’hui, c’est lundi. Quel jour sera-t-on dans 100 jours ?','Mercredi','100 = 7 × 14 + 2','Après 14 semaines, c’est lundi. Deux jours plus tard, c’est mercredi.']]}],
pb:[
{n:1,s:'Deux étapes',t:'Sami a 45 $. Il achète 3 livres à 9 $ chacun.',a:[
 ['Combien lui reste-t-il ?','18 $','3 × 9 = 27 // 45 − 27 = 18'],
 ['Combien d’autres livres au même prix peut-il acheter ?','2','18 ÷ 9 = 2']]},
{n:2,s:'La ferme',t:'Une ferme a 125 poules. Chaque poule pond 5 œufs par semaine. On met les œufs dans des boîtes de 12. Une boîte se vend 4 $.',a:[
 ['Combien d’œufs a-t-on par semaine ? Combien de boîtes pleines ?','625 œufs ; 52 boîtes','125 × 5 = 625 // 12 × 52 = 624'],
 ['Combien d’argent la ferme reçoit-elle ?','208 $','52 × 4 = 208'],
 ['La nourriture coûte 95 $. Que reste-t-il ?','113 $','208 − 95 = 113']]},
{n:3,s:'Trop ou pas assez de données',a:[
 ['« Dans un autobus de 40 places, 28 personnes sont assises. Le chauffeur a 45 ans. À l’arrêt, 9 descendent et 14 montent. Combien de places sont libres ? » Quelle donnée est inutile ? Résous.','L’âge du chauffeur ; 7 places','28 − 9 + 14 = 33 // 40 − 33 = 7'],
 ['Des poules et des lapins : 10 têtes et 28 pattes. Combien y a-t-il de lapins ?','4','Si c’étaient 10 poules : // 10 × 2 = 20','Chaque lapin ajoute 2 pattes. // 28 − 20 = 8 // 8 ÷ 2 = 4'],
 ['Invente un problème avec une donnée inutile et fais-le résoudre.','Réponse personnelle','Vérifie que ton problème a une seule réponse.']]}],
equiv:[
{n:1,s:'Même quantité',a:[
 ['Complète : {1/2} = {?/8} ; {3/4} = {?/12} ; {2/5} = {4/?}.','4 ; 9 ; 10','{1/2} = {4/8} // {3/4} = {9/12} // {2/5} = {4/10}'],
 ['Dessine deux rectangles pour montrer que {2/3} = {4/6}.','La même surface est coloriée.','Coupe chaque tiers en deux : les parts sont plus petites, mais deux fois plus nombreuses.']]},
{n:2,s:'Le gâteau',t:'Un gâteau est coupé en 12 parts. Aya mange {1/6} du gâteau, Noé {1/4} et Lou {1/3}.',a:[
 ['Écris chaque fraction en douzièmes. Qui a mangé le plus ?','{2/12}, {3/12}, {4/12} : Lou','{1/6} = {2/12} // {1/4} = {3/12} // {1/3} = {4/12}'],
 ['Quelle fraction du gâteau reste-t-il ?','{3/12} = {1/4}','12 − 2 − 3 − 4 = 3']]},
{n:3,s:'Trouve la fraction',a:[
 ['Je suis égale à {1/3}. Mon numérateur et mon dénominateur font 24 ensemble. Qui suis-je ?','{6/18}','1 + 3 = 4 // 24 ÷ 4 = 6 // {6/18} = {1/3}'],
 ['Range {5/6}, {2/3} et {7/12} de la plus petite à la plus grande.','{7/12}, {2/3}, {5/6}','{2/3} = {8/12} // {5/6} = {10/12}'],
 ['Trouve une fraction entre {1/4} et {1/2}.','Par exemple {3/8}','{1/4} = {2/8} // {1/2} = {4/8}']]}],
partie:[
{n:1,s:'Une partie d’un tout',a:[
 ['Calcule {1/5} de 45, puis {3/5} de 45.','9 et 27','45 ÷ 5 = 9 // 9 × 3 = 27'],
 ['Calcule {3/8} de 64.','24','64 ÷ 8 = 8 // 8 × 3 = 24']]},
{n:2,s:'La collection',t:'Adam a 72 cartes. Il en donne {1/6} à sa sœur, puis {2/5} de ce qui reste à un ami.',a:[
 ['Combien de cartes donne-t-il à chacun ?','12 et 24','72 ÷ 6 = 12 // 72 − 12 = 60 // 60 ÷ 5 × 2 = 24'],
 ['Combien lui en reste-t-il ? Quelle fraction du départ ?','36 cartes ; {1/2}','60 − 24 = 36 // 36 × 2 = 72']]},
{n:3,s:'Retrouver le tout',a:[
 ['{3/4} d’un nombre font 60. Quel est ce nombre ?','80','60 ÷ 3 = 20 // 20 × 4 = 80'],
 ['Un voyageur a fait {2/7} de sa route. Il lui reste 150 km. Quelle est la longueur de la route ?','210 km','Il reste {5/7}. // 150 ÷ 5 = 30 // 30 × 7 = 210'],
 ['Que préfères-tu : {2/3} de 90 $ ou {3/4} de 84 $ ?','{3/4} de 84 $','90 ÷ 3 × 2 = 60 // 84 ÷ 4 × 3 = 63']]}],
cent:[
{n:1,s:'Dixièmes et centièmes',a:[
 ['Écris en nombre décimal : {7/10}, {35/100}, 4{6/100}.','0,7 ; 0,35 ; 4,06','7 ÷ 10 = 0,7 // 35 ÷ 100 = 0,35 // 4 + 0,06 = 4,06'],
 ['Range 2,5 ; 2,05 ; 2,45 ; 2,54 en ordre croissant.','2,05 ; 2,45 ; 2,5 ; 2,54','2,5 = 2,50. // 2,45 < 2,5 // 2,5 < 2,54']]},
{n:2,s:'Le saut en longueur',t:'Ines : 3,08 m. Karim : 3,8 m. Zoé : 3,18 m. Max : 2,98 m.',a:[
 ['Écris le classement.','Karim, Zoé, Ines, Max','3,8 = 3,80. // 3,8 > 3,18 // 3,18 > 3,08'],
 ['Combien de centimètres séparent le premier du dernier ?','82 cm','380 − 298 = 82'],
 ['Zoé dit : « 3,18 est plus grand que 3,8 parce que 18 est plus grand que 8. » Réponds-lui.','C’est faux : 8 dixièmes font 80 centièmes.','80 > 18']]},
{n:3,s:'Qui suis-je ?',a:[
 ['Je suis entre 6 et 7. Mon chiffre des centièmes est 4. Mon chiffre des dixièmes est le double de celui des centièmes. Qui suis-je ?','6,84','2 × 4 = 8'],
 ['Écris tous les nombres décimaux avec 1, 2 et 3, un chiffre avant la virgule et deux après. Range-les.','1,23 ; 1,32 ; 2,13 ; 2,31 ; 3,12 ; 3,21','Il y en a six : 3 choix, puis 2, puis 1. // 3 × 2 × 1 = 6'],
 ['Quel nombre est au milieu entre 1,4 et 1,5 ?','1,45','1,4 + 0,05 = 1,45 // 1,5 − 0,05 = 1,45']]}],
adddec:[
{n:1,s:'Aligner les virgules',a:[
 ['Calcule 8,75 + 14,6.','23,35','8,75 + 14,6 = 23,35'],
 ['Calcule 30 − 12,48.','17,52','30 − 12,48 = 17,52']]},
{n:2,s:'À la librairie',t:'Un cahier 3,45 $, un stylo 1,80 $, une gomme 0,95 $ et un livre 12,50 $.',a:[
 ['Combien coûte le tout ?','18,70 $','3,45 + 1,8 + 0,95 + 12,5 = 18,7'],
 ['On paie avec un billet de 20 $. Combien rend-on ?','1,30 $','20 − 18,7 = 1,3'],
 ['Avec 10 $, sans le livre, combien de cahiers peut-on ajouter à un stylo et une gomme ?','2','1,8 + 0,95 = 2,75 // 10 − 2,75 = 7,25 // 3,45 + 3,45 = 6,9']]},
{n:3,s:'Le compte exact',t:'Une course à relais dure en tout 60 s. Les trois premiers courent en 14,8 s, 15,35 s et 14,95 s.',a:[
 ['En combien de temps court le quatrième ?','14,9 s','14,8 + 15,35 + 14,95 = 45,1 // 60 − 45,1 = 14,9'],
 ['Qui est le plus rapide ? De combien de temps devance-t-il le plus lent ?','Le premier ; 0,55 s','15,35 − 14,8 = 0,55'],
 ['Le record est de 58,75 s. De combien l’équipe doit-elle s’améliorer pour l’égaler ?','1,25 s','60 − 58,75 = 1,25']]}],
angles:[
{n:1,s:'Portraits de figures',a:[
 ['Quel quadrilatère a 4 côtés égaux et 4 angles droits ? Et 4 côtés égaux sans angle droit ? Et une seule paire de côtés parallèles ?','Carré ; losange ; trapèze','Dessine-les et marque les côtés égaux et parallèles.']]},
{n:2,s:'Vrai ou faux',a:[
 ['« Un carré est un rectangle. » « Un rectangle est un carré. » « Un losange a toujours des côtés opposés parallèles. » Justifie.','Vrai ; pas toujours ; vrai','Un rectangle a 4 angles droits : le carré aussi. Un carré demande en plus 4 côtés égaux.'],
 ['Un triangle peut-il avoir deux angles droits ? Essaie de le dessiner.','Non','Les deux côtés seraient parallèles et ne se rencontreraient jamais.']]},
{n:3,s:'Compter les figures',t:'Dessine un grand carré, puis partage-le en 4 petits carrés.',a:[
 ['Combien de carrés vois-tu ? Combien de rectangles, en comptant les carrés ?','5 carrés ; 9 rectangles','Carrés : // 4 + 1 = 5','Rectangles : 4 petits, 4 doubles et le grand. // 4 + 4 + 1 = 9'],
 ['Même question pour les carrés, avec une grille de 3 sur 3.','14 carrés','9 petits, 4 moyens, 1 grand. // 9 + 4 + 1 = 14'],
 ['Et avec une grille de 4 sur 4 ?','30','16 + 9 + 4 + 1 = 30']]}],
solides:[
{n:1,s:'Faces et arêtes',a:[
 ['Une pyramide à base carrée : combien de faces, de sommets, d’arêtes ?','5, 5 et 8','4 triangles et 1 carré. // 4 + 1 = 5 // 4 + 4 = 8'],
 ['Un prisme à base triangulaire : quelles figures faut-il pour son développement ?','2 triangles et 3 rectangles','2 + 3 = 5']]},
{n:2,s:'Fabriquer en paille',t:'On construit des solides avec des pailles (arêtes) et des boules de pâte (sommets).',a:[
 ['Combien de pailles et de boules faut-il pour un cube ? Pour 3 cubes séparés ?','12 et 8 ; 36 et 24','12 × 3 = 36 // 8 × 3 = 24'],
 ['Avec 30 pailles et 30 boules, combien de pyramides à base carrée peut-on faire ?','3','30 ÷ 8 = 3,75 // 30 ÷ 5 = 6','Les pailles manquent en premier.']]},
{n:3,s:'Les développements du cube',a:[
 ['Dessine quatre façons différentes de placer 6 carrés pour fabriquer un cube. Découpe-les et vérifie.','Il y a 11 façons en tout.','Exemple : une croix, avec 4 carrés en ligne, un en haut et un en bas.'],
 ['Pourquoi 6 carrés tous en ligne ne marchent-ils pas ?','Les carrés 5 et 6 recouvrent les carrés 1 et 2, et il manque le dessus et le dessous.','4 carrés font déjà le tour.'],
 ['Sur un dé, les faces opposées ont une somme de 7. Place les nombres sur ton développement.','1 avec 6, 2 avec 5, 3 avec 4','1 + 6 = 7 // 2 + 5 = 7 // 3 + 4 = 7']]}],
plan:[
{n:1,s:'Placer des points',a:[
 ['Place A(1, 1), B(5, 1), C(5, 4). Quel point D faut-il pour faire un rectangle ?','D(1, 4)','D est au-dessus de A et à la hauteur de C.'],
 ['Quel est le périmètre du rectangle, en carreaux ?','14','5 − 1 = 4 // 4 − 1 = 3 // 2 × (4 + 3) = 14']]},
{n:2,s:'La frise',t:'Une frise répète : triangle, carré, carré, rond, étoile.',a:[
 ['Quelle est la 23e figure ?','Un carré','23 = 5 × 4 + 3','La 3e du motif est un carré.'],
 ['Combien de carrés y a-t-il dans les 50 premières figures ?','20','50 ÷ 5 = 10 // 10 × 2 = 20'],
 ['Où se trouve la 8e étoile ?','À la 40e place','8 × 5 = 40']]},
{n:3,s:'La bataille des coordonnées',t:'Un trésor est caché. Il est sur la ligne des points qui ont la même distance à (2, 0) et à (8, 0). Il est à 4 carreaux au-dessus de la ligne du bas.',a:[
 ['Où est le trésor ?','(5, 4)','(2 + 8) ÷ 2 = 5'],
 ['Joue avec quelqu’un : cache 3 trésors dans une grille de 8 sur 8. Combien de cases y a-t-il ? Quelle stratégie proposes-tu ?','64 cases','8 × 8 = 64','Pour des trésors de deux cases, essaie une case sur deux, comme sur un damier.']]}],
mesures:[
{n:1,s:'Changer d’unité',a:[
 ['Écris en centimètres : 3 m 25 cm ; 4,5 m ; 80 mm.','325 ; 450 ; 8','300 + 25 = 325 // 4,5 × 100 = 450 // 80 ÷ 10 = 8'],
 ['Un rectangle mesure 12 cm sur 7 cm. Quel est son périmètre ?','38 cm','2 × (12 + 7) = 38']]},
{n:2,s:'Le cadre',t:'On met une bande de bois autour d’un tableau de 60 cm sur 45 cm. La bande se vend au mètre, à 6 $ le mètre.',a:[
 ['Quelle longueur faut-il ? Combien paiera-t-on ?','210 cm ; 18 $','2 × (60 + 45) = 210','Il faut 3 m. // 3 × 6 = 18'],
 ['Combien de bande restera-t-il ? Peut-on faire un petit cadre carré de 20 cm de côté avec le reste ?','90 cm ; oui','300 − 210 = 90 // 4 × 20 = 80']]},
{n:3,s:'Le périmètre caché',a:[
 ['Un rectangle a un périmètre de 48 cm. Sa longueur est le double de sa largeur. Trouve ses dimensions.','16 cm sur 8 cm','Le tour fait 6 largeurs. // 48 ÷ 6 = 8 // 8 × 2 = 16'],
 ['On colle 3 carrés de 5 cm de côté en ligne. Quel est le périmètre de la figure ? Est-ce 3 fois celui d’un carré ?','40 cm ; non','2 × (15 + 5) = 40 // 3 × 20 = 60','Les côtés collés ne sont plus autour.'],
 ['Et avec 10 carrés en ligne ?','110 cm','2 × (50 + 5) = 110']]}],
aire:[
{n:1,s:'Compter des carrés',a:[
 ['Trouve l’aire d’un rectangle de 9 cm sur 6 cm.','54 cm²','9 × 6 = 54'],
 ['Combien de petits cubes de 1 cm³ y a-t-il dans une boîte de 5 cm sur 4 cm sur 3 cm ?','60','5 × 4 × 3 = 60']]},
{n:2,s:'Le jardin',t:'Un jardin de 12 m sur 8 m contient un bassin carré de 3 m de côté.',a:[
 ['Quelle aire reste-t-il pour les plantes ?','87 m²','12 × 8 = 96 // 3 × 3 = 9 // 96 − 9 = 87'],
 ['On plante 4 fleurs par mètre carré sur un tiers de cette aire. Combien de fleurs faut-il ?','116','87 ÷ 3 = 29 // 29 × 4 = 116']]},
{n:3,s:'Même aire, autre tour',t:'Tu as 24 carrés de 1 cm de côté.',a:[
 ['Dessine tous les rectangles possibles et calcule leur périmètre.','1 × 24 : 50 ; 2 × 12 : 28 ; 3 × 8 : 22 ; 4 × 6 : 20','2 × (1 + 24) = 50 // 2 × (2 + 12) = 28 // 2 × (3 + 8) = 22 // 2 × (4 + 6) = 20'],
 ['Lequel faut-il choisir pour une clôture la moins chère ?','4 sur 6','C’est celui qui ressemble le plus à un carré.'],
 ['Avec 24 cubes, combien de boîtes pleines différentes peux-tu construire ?','6','1 × 1 × 24 ; 1 × 2 × 12 ; 1 × 3 × 8 ; 1 × 4 × 6 ; 2 × 2 × 6 ; 2 × 3 × 4.']]}],
temps:[
{n:1,s:'Durées',a:[
 ['Un film commence à 18 h 45 et dure 1 h 50. À quelle heure finit-il ?','20 h 35','18 h 45 + 1 h = 19 h 45. Puis + 50 min = 20 h 35.'],
 ['Combien de minutes y a-t-il dans 3 h 25 ?','205','3 × 60 + 25 = 205']]},
{n:2,s:'La sortie',t:'L’autobus part à 8 h 20. Le trajet dure 1 h 15. La visite dure 2 h 40, puis on mange pendant 45 min. Le retour dure autant que l’aller.',a:[
 ['À quelle heure revient-on ?','14 h 15','1 h 15 + 2 h 40 + 45 min + 1 h 15 = 5 h 55 min. 8 h 20 + 5 h 55 = 14 h 15.'],
 ['L’école finit à 15 h 10. Combien de temps reste-t-il ?','55 min','De 14 h 15 à 15 h, 45 min, puis 10 min. // 45 + 10 = 55']]},
{n:3,s:'La montre qui avance',t:'Une montre avance de 3 minutes par jour. On la règle lundi à midi.',a:[
 ['Quelle heure indique-t-elle dimanche à midi ?','12 h 18','6 × 3 = 18'],
 ['Après combien de jours avance-t-elle d’une heure ?','20 jours','60 ÷ 3 = 20'],
 ['Combien de secondes y a-t-il dans une heure ? Dans une journée de 24 heures ?','3 600 ; 86 400','60 × 60 = 3600 // 3600 × 24 = 86400']]}],
ligne:[
{n:1,s:'Tracer et lire',t:'Température : 8 h, 4 °C ; 10 h, 9 °C ; 12 h, 14 °C ; 14 h, 16 °C ; 16 h, 12 °C.',a:[
 ['Trace la ligne brisée. Quand la température monte-t-elle le plus ?','Autant de 8 h à 10 h que de 10 h à 12 h : 5 °C','9 − 4 = 5 // 14 − 9 = 5 // 16 − 14 = 2'],
 ['Quel est l’écart entre le plus chaud et le plus froid ?','12 °C','16 − 4 = 12']]},
{n:2,s:'La plante de Noura',t:'Hauteur : semaine 1, 3 cm ; semaine 2, 7 cm ; semaine 3, 12 cm ; semaine 4, 12 cm ; semaine 5, 18 cm.',a:[
 ['Que s’est-il passé entre les semaines 3 et 4 ? Donne une raison possible.','Elle n’a pas grandi ; peut-être manquait-elle d’eau ou de lumière.','12 − 12 = 0'],
 ['De combien a-t-elle grandi en tout ? Et en moyenne par semaine, sur 4 semaines ?','15 cm ; 3,75 cm','18 − 3 = 15 // 15 ÷ 4 = 3,75'],
 ['Peut-on savoir sa hauteur à la semaine 6 ?','Non, on peut seulement estimer.','Un graphique montre ce qui a été mesuré.']]},
{n:3,s:'Raconter un graphique',t:'Distance de la maison : 0 min, 0 m ; 5 min, 400 m ; 15 min, 400 m ; 20 min, 1 000 m ; 35 min, 0 m.',a:[
 ['Trace le graphique et raconte une histoire qui va avec.','Exemple : Ali marche, s’arrête 10 min chez un ami, court au parc, puis rentre.','Une ligne plate veut dire qu’il ne bouge pas.'],
 ['À quel moment va-t-il le plus vite ?','De 15 à 20 min : 120 m par minute','400 ÷ 5 = 80 // (1000 − 400) ÷ 5 = 120 // 1000 ÷ 15 ≈ 66,7'],
 ['Quelle distance a-t-il parcourue en tout ?','2 000 m','1000 + 1000 = 2000']]}],
hasard:[
{n:1,s:'Faire la liste',a:[
 ['Tu as 3 chandails et 2 pantalons. Combien de tenues peux-tu faire ? Dessine un arbre.','6','3 × 2 = 6'],
 ['On lance deux pièces. Écris tous les résultats. Quelle est la chance d’avoir deux faces pareilles ?','PP, PF, FP, FF ; 2 sur 4','PP et FF sont pareils.']]},
{n:2,s:'Le drapeau',t:'On fait un drapeau de 3 bandes avec du rouge, du vert et du blanc, une fois chaque couleur.',a:[
 ['Écris tous les drapeaux possibles.','6','3 × 2 × 1 = 6','RVB, RBV, VRB, VBR, BRV, BVR.'],
 ['Et si on peut répéter une couleur, mais jamais deux bandes voisines pareilles ?','12','3 choix, puis 2, puis 2. // 3 × 2 × 2 = 12']]},
{n:3,s:'Le cadenas',t:'Un cadenas a 3 roues avec les chiffres de 0 à 9.',a:[
 ['Combien de codes y a-t-il ?','1 000','10 × 10 × 10 = 1000'],
 ['On sait que le premier chiffre est 5 et que le dernier est pair. Combien de codes reste-t-il ?','50','10 × 5 = 50'],
 ['Essayer un code prend 6 secondes. Combien de minutes faut-il pour essayer ces codes ?','5 min','50 × 6 = 300 // 300 ÷ 60 = 5']]}],
});
