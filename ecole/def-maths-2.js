/* Maths, 2e année du primaire : problèmes et défis, à résoudre sur papier. Voir DEF dans moteur.js. Énoncés écrits pour Misbah. */
DEF('maths-2',{
centaines:[
{n:1,s:'Décomposer',a:[
 ['Dans 364, combien y a-t-il de centaines, de dizaines et d’unités ?','3 centaines, 6 dizaines, 4 unités','300 + 60 + 4 = 364'],
 ['Quel nombre a 5 centaines et 8 unités ?','508','500 + 8 = 508']]},
{n:2,s:'Les sacs de billes',t:'Un grand sac contient 100 billes, un petit sac 10 billes.',a:[
 ['Nour a 2 grands sacs, 4 petits sacs et 7 billes. Combien de billes a-t-elle ?','247','200 + 40 + 7 = 247'],
 ['Elle reçoit 6 petits sacs. Combien en a-t-elle maintenant ?','307','247 + 60 = 307'],
 ['Combien de billes manque-t-il pour avoir 400 ?','93','400 − 307 = 93']]},
{n:3,s:'Avec 6 jetons',t:'Tu mets 6 jetons dans un tableau : centaines, dizaines, unités.',a:[
 ['Quel est le plus grand nombre possible ?','600','Mets les 6 jetons dans les centaines.'],
 ['Quel est le plus petit nombre possible ?','6','Mets les 6 jetons dans les unités.'],
 ['Écris quatre nombres entre 200 et 300 avec 6 jetons.','Par exemple 204, 213, 222, 231, 240','2 + 0 + 4 = 6 // 2 + 1 + 3 = 6']]}],
lire:[
{n:1,s:'Des mots aux chiffres',a:[
 ['Écris en chiffres : cent soixante-douze ; quatre cent trois ; deux cent quatre-vingt-onze.','172 ; 403 ; 291','100 + 72 = 172 // 400 + 3 = 403 // 200 + 91 = 291'],
 ['Écris en lettres : 86 et 540.','quatre-vingt-six ; cinq cent quarante','4 fois 20, plus 6. // 4 × 20 + 6 = 86']]},
{n:2,s:'Les étiquettes mêlées',t:'Tu as trois étiquettes : cent, trois, vingt.',a:[
 ['Forme deux nombres avec les trois étiquettes. Écris-les en chiffres.','123 et 320','cent vingt-trois : // 100 + 23 = 123','trois cent vingt : // 300 + 20 = 320'],
 ['Forme encore trois nombres avec seulement deux étiquettes.','Par exemple 103, 120, 23 et 300','cent trois, cent vingt, vingt-trois, trois cents.']]},
{n:3,s:'Qui suis-je ?',a:[
 ['Je suis entre 70 et 80. On entend « quinze » dans mon nom. Qui suis-je ?','75','soixante-quinze : // 60 + 15 = 75'],
 ['Je suis plus grand que 90. On entend « dix-huit ». Qui suis-je ?','98','quatre-vingt-dix-huit : // 80 + 18 = 98'],
 ['Écris une devinette pareille pour ta famille.','Réponse personnelle','Choisis un nombre et donne deux indices.']]}],
comparer:[
{n:1,s:'Ranger',a:[
 ['Range du plus petit au plus grand : 317, 371, 173, 137.','137, 173, 317, 371','Regarde les centaines d’abord, puis les dizaines.'],
 ['Écris < ou > : 405 … 450 ; 298 … 289.','405 < 450 ; 298 > 289','405 < 450 // 298 > 289']]},
{n:2,s:'La course',t:'Points : Ali 245, Lila 254, Tom 199, Sara 240.',a:[
 ['Qui est premier ? Qui est dernier ?','Lila ; Tom','254 > 245 // 245 > 240 // 240 > 199'],
 ['Combien de points Ali doit-il gagner pour dépasser Lila d’un point ?','10','254 + 1 = 255 // 255 − 245 = 10']]},
{n:3,s:'Trois chiffres, six nombres',t:'Tu as les chiffres 2, 5 et 8.',a:[
 ['Écris les six nombres de trois chiffres. Range-les.','258, 285, 528, 582, 825, 852','Commence par ceux qui débutent par 2, puis par 5, puis par 8.'],
 ['Lequel est le plus près de 500 ?','528','528 − 500 = 28 // 582 − 500 = 82']]}],
bonds:[
{n:1,s:'Continue',a:[
 ['25, 30, 35, …, …, …','40, 45, 50','Bonds de 5.'],
 ['80, 70, 60, …, …, …','50, 40, 30','On recule de 10.'],
 ['112, 114, 116, …, …','118, 120','Bonds de 2.']]},
{n:2,s:'La grenouille',t:'Une grenouille part de 0 et saute de 4 en 4. Une autre saute de 5 en 5.',a:[
 ['Écris les 5 premiers nombres de chaque grenouille.','4, 8, 12, 16, 20 et 5, 10, 15, 20, 25','5 × 4 = 20 // 5 × 5 = 25'],
 ['Sur quel nombre se rencontrent-elles d’abord ?','20','20 est dans les deux listes.']]},
{n:3,s:'Le bond caché',a:[
 ['On va de 10 à 40 en 5 bonds pareils. De combien est chaque bond ?','6','40 − 10 = 30 // 5 × 6 = 30'],
 ['Cette suite a une erreur : 3, 6, 9, 13, 15, 18. Trouve-la.','13 : il faut 12','9 + 3 = 12']]}],
pair:[
{n:1,s:'Classer',a:[
 ['Classe : 14, 27, 30, 41, 58, 93.','Pairs : 14, 30, 58 ; impairs : 27, 41, 93','Un nombre pair finit par 0, 2, 4, 6 ou 8.']]},
{n:2,s:'Deux par deux',t:'25 élèves marchent deux par deux.',a:[
 ['Combien de paires y a-t-il ? Reste-t-il quelqu’un ?','12 paires ; oui, 1 élève','12 × 2 + 1 = 25'],
 ['La maîtresse se joint à eux. Que se passe-t-il ?','Tout le monde a un ami : 13 paires.','25 + 1 = 26 // 13 × 2 = 26']]},
{n:3,s:'La règle secrète',a:[
 ['Additionne deux nombres pairs, puis deux impairs, puis un pair et un impair. Fais trois essais chaque fois. Que remarques-tu ?','Pair, pair, impair','4 + 6 = 10 // 3 + 5 = 8 // 4 + 5 = 9'],
 ['Sans calculer, 37 + 48 est-il pair ou impair ?','Impair','37 + 48 = 85']]}],
arrondir:[
{n:1,s:'La dizaine la plus proche',a:[
 ['Arrondis 42, 67 et 85 à la dizaine.','40, 70 et 90','42 est près de 40. 67 est près de 70. 85 est au milieu : on monte.']]},
{n:2,s:'À peu près',t:'Un livre coûte 29 $, un jeu 41 $ et un ballon 18 $.',a:[
 ['Sans poser d’opération, estime le prix de tout.','Environ 90 $','30 + 40 + 20 = 90'],
 ['Calcule le vrai prix.','88 $','29 + 41 + 18 = 88'],
 ['As-tu assez avec 85 $ ? Que peux-tu enlever ?','Non ; un seul objet, n’importe lequel','88 − 18 = 70 // 88 − 29 = 59 // 88 − 41 = 47']]},
{n:3,s:'Devine',a:[
 ['Mon nombre arrondi à la dizaine donne 60. Il est impair et plus grand que 60. Quels nombres sont possibles ?','61 et 63','Les nombres de 55 à 64 donnent 60. Plus grands que 60 et impairs : 61, 63.']]}],
tables:[
{n:1,s:'Vite et bien',a:[
 ['Calcule 8 + 7, 9 + 6, 7 + 5 et 9 + 9.','15, 15, 12 et 18','8 + 7 = 15 // 9 + 6 = 15 // 7 + 5 = 12 // 9 + 9 = 18'],
 ['Explique comment tu fais 8 + 7.','Par exemple 8 + 2 + 5, ou 7 + 7 + 1','8 + 2 + 5 = 15 // 7 + 7 + 1 = 15']]},
{n:2,s:'Le triangle des sommes',t:'Dessine un triangle. Mets 9, 6 et 8 aux trois coins.',a:[
 ['Écris sur chaque côté la somme des deux coins.','15, 14 et 17','9 + 6 = 15 // 6 + 8 = 14 // 9 + 8 = 17'],
 ['Un autre triangle a 5 et 7 à deux coins. Le côté entre 7 et le coin caché vaut 16. Quel est le coin caché ?','9','16 − 7 = 9']]},
{n:3,s:'Tout ce qui fait 15',a:[
 ['Trouve toutes les façons de faire 15 avec trois nombres différents de 1 à 9.','8 façons','1 + 5 + 9 = 15 // 1 + 6 + 8 = 15 // 2 + 4 + 9 = 15 // 2 + 5 + 8 = 15 // 2 + 6 + 7 = 15 // 3 + 4 + 8 = 15 // 3 + 5 + 7 = 15 // 4 + 5 + 6 = 15'],
 ['Place les nombres de 1 à 9 dans un carré de 3 sur 3 pour que chaque ligne et chaque colonne fasse 15.','Par exemple 2 7 6, puis 9 5 1, puis 4 3 8','2 + 7 + 6 = 15 // 9 + 5 + 1 = 15 // 4 + 3 + 8 = 15 // 2 + 9 + 4 = 15 // 7 + 5 + 3 = 15 // 6 + 1 + 8 = 15']]}],
add:[
{n:1,s:'Pose et calcule',a:[
 ['37 + 45','82','30 + 40 = 70 // 7 + 5 = 12 // 70 + 12 = 82'],
 ['58 + 26 + 14','98','26 + 14 = 40 // 58 + 40 = 98']]},
{n:2,s:'Le bus',t:'Un bus a 28 personnes. Au premier arrêt, 17 montent. Au deuxième, 9 montent.',a:[
 ['Combien de personnes y a-t-il dans le bus ?','54','28 + 17 = 45 // 45 + 9 = 54'],
 ['Il y a 60 places. Combien de personnes peuvent encore monter ?','6','60 − 54 = 6']]},
{n:3,s:'Les chiffres cachés',a:[
 ['Trouve les chiffres : 3▢ + ▢7 = 82.','35 + 47','Unités : // 5 + 7 = 12','Alors : // 35 + 47 = 82'],
 ['Avec 1, 3, 4 et 6, forme deux nombres de deux chiffres qui font la plus grande somme.','Par exemple 63 + 41 = 104','Mets les plus grands chiffres aux dizaines. // 63 + 41 = 104 // 61 + 43 = 104']]}],
sous:[
{n:1,s:'Pose et calcule',a:[
 ['73 − 28','45','73 − 20 = 53 // 53 − 8 = 45'],
 ['90 − 37','53','90 − 37 = 53 // 53 + 37 = 90']]},
{n:2,s:'Les timbres',t:'Yasmine a 84 timbres. Elle en donne 26 à Paul et 19 à Mia.',a:[
 ['Combien lui en reste-t-il ?','39','84 − 26 = 58 // 58 − 19 = 39'],
 ['Combien Paul en a-t-il reçu de plus que Mia ?','7','26 − 19 = 7']]},
{n:3,s:'La différence',a:[
 ['Trouve trois paires de nombres dont la différence est 25.','Par exemple 30 et 5, 50 et 25, 81 et 56','30 − 5 = 25 // 50 − 25 = 25 // 81 − 56 = 25'],
 ['Choisis 52. Retourne-le : 25. Soustrais. Recommence avec 73 et 91. Que remarques-tu ?','27, 36 et 72 : des nombres de la table de 9','52 − 25 = 27 // 73 − 37 = 36 // 91 − 19 = 72']]}],
cent:[
{n:1,s:'Avec des centaines',a:[
 ['300 + 400 ; 900 − 500 ; 250 + 100','700 ; 400 ; 350','300 + 400 = 700 // 900 − 500 = 400 // 250 + 100 = 350']]},
{n:2,s:'La bibliothèque',t:'Une bibliothèque a 420 livres. Elle en achète 150, puis en donne 200.',a:[
 ['Combien de livres a-t-elle ?','370','420 + 150 = 570 // 570 − 200 = 370'],
 ['Combien doit-elle en acheter pour avoir 500 livres ?','130','500 − 370 = 130']]},
{n:3,s:'Arriver à 1 000',a:[
 ['Trouve quatre façons de faire 1 000 avec trois nombres qui finissent par 00.','Par exemple 500 + 300 + 200 ; 600 + 300 + 100','500 + 300 + 200 = 1000 // 600 + 300 + 100 = 1000 // 400 + 400 + 200 = 1000 // 800 + 100 + 100 = 1000'],
 ['Tu pars de 1 000. Tu enlèves 100, puis 200, puis 300. Que reste-t-il ? Peux-tu enlever encore 400 ?','400 ; oui, il reste 0','1000 − 100 − 200 − 300 = 400 // 400 − 400 = 0']]}],
trou:[
{n:1,s:'Trouve le nombre',a:[
 ['24 + ▢ = 50','26','50 − 24 = 26'],
 ['▢ − 15 = 30','45','30 + 15 = 45'],
 ['63 − ▢ = 40','23','63 − 40 = 23']]},
{n:2,s:'Des histoires à trou',a:[
 ['Samir avait des billes. Il en gagne 18. Il en a maintenant 53. Combien en avait-il avant ?','35','53 − 18 = 35'],
 ['Un gâteau avait 24 bougies. Il en reste 9 allumées. Combien sont éteintes ?','15','24 − 9 = 15']]},
{n:3,s:'Les fruits secrets',a:[
 ['pomme + pomme = 12. pomme + poire = 10. Combien valent la pomme et la poire ?','6 et 4','6 + 6 = 12 // 6 + 4 = 10'],
 ['poire + poire + cerise = 11. Combien vaut la cerise ?','3','4 + 4 = 8 // 11 − 8 = 3'],
 ['Invente une énigme avec deux dessins.','Réponse personnelle','Choisis d’abord les nombres cachés.']]}],
pb:[
{n:1,s:'Deux questions',t:'Dans la cour, il y a 34 filles et 28 garçons.',a:[
 ['Combien d’enfants y a-t-il ?','62','34 + 28 = 62'],
 ['Combien de filles de plus que de garçons ?','6','34 − 28 = 6']]},
{n:2,s:'Au magasin',t:'Un crayon coûte 2 $, un cahier 5 $ et un sac 25 $. Amine a 50 $.',a:[
 ['Il achète un sac, 2 cahiers et 3 crayons. Combien paie-t-il ?','41 $','2 × 5 = 10 // 3 × 2 = 6 // 25 + 10 + 6 = 41'],
 ['Combien lui reste-t-il ? Que peut-il encore acheter ? Trouve deux réponses.','9 $ ; par exemple 1 cahier et 2 crayons, ou 4 crayons','50 − 41 = 9 // 5 + 2 + 2 = 9 // 4 × 2 = 8']]},
{n:3,s:'Réfléchis bien',a:[
 ['Trois amis ont 30 billes. Le premier en a 10. Le deuxième en a 4 de plus que le troisième. Combien ont le deuxième et le troisième ?','12 et 8','30 − 10 = 20 // 20 − 4 = 16 // 16 ÷ 2 = 8 // 8 + 4 = 12'],
 ['Dans une file, Lina est 5e en partant du début et 7e en partant de la fin. Combien de personnes y a-t-il ?','11','5 + 7 − 1 = 11','Lina est comptée deux fois.']]}],
mult:[
{n:1,s:'Des groupes pareils',a:[
 ['Dessine 4 assiettes de 3 biscuits. Combien de biscuits ? Écris l’addition et la multiplication.','12','3 + 3 + 3 + 3 = 12 // 4 × 3 = 12'],
 ['Combien de pattes ont 5 chats ?','20','5 × 4 = 20']]},
{n:2,s:'Les bouquets',t:'Maman fait 6 bouquets de 5 fleurs. Elle a cueilli 34 fleurs.',a:[
 ['Combien de fleurs utilise-t-elle ? Combien en reste-t-il ?','30 ; 4','6 × 5 = 30 // 34 − 30 = 4'],
 ['Combien de fleurs manque-t-il pour un autre bouquet ?','1','5 − 4 = 1']]},
{n:3,s:'Ranger 12 chaises',a:[
 ['Dessine toutes les façons de ranger 12 chaises en rangées pareilles.','1 × 12, 2 × 6, 3 × 4, 4 × 3, 6 × 2, 12 × 1','2 × 6 = 12 // 3 × 4 = 12'],
 ['Avec 13 chaises, est-ce possible d’avoir plus d’une rangée et plus d’une chaise par rangée ?','Non','Il reste toujours une chaise. // 2 × 6 + 1 = 13 // 3 × 4 + 1 = 13']]}],
div:[
{n:1,s:'Partager',a:[
 ['Partage 18 bonbons entre 3 amis. Combien chacun ?','6','3 × 6 = 18'],
 ['Range 20 œufs par boîtes de 4. Combien de boîtes ?','5','5 × 4 = 20']]},
{n:2,s:'Des partages avec un reste',t:'Il y a 17 images pour 5 enfants.',a:[
 ['Combien d’images chacun reçoit-il ? Combien en reste-t-il ?','3 images, reste 2','5 × 3 = 15 // 17 − 15 = 2'],
 ['Combien d’images faut-il ajouter pour que chacun en ait 4 ?','3','5 × 4 = 20 // 20 − 17 = 3']]},
{n:3,s:'Combien de perles ?',a:[
 ['J’ai moins de 20 perles. Je peux les partager également entre 2, entre 3 et entre 4 enfants. Combien de perles ai-je ?','12','12 ÷ 2 = 6 // 12 ÷ 3 = 4 // 12 ÷ 4 = 3'],
 ['Trouve un nombre de perles qui laisse toujours 1 perle quand on partage entre 2 et entre 5.','11 (ou 21, 31…)','2 × 5 + 1 = 11']]}],
frac:[
{n:1,s:'Plier et colorier',a:[
 ['Dessine trois rectangles pareils. Colorie {1/2}, {1/3} et {1/4}. Lequel a la plus grande partie coloriée ?','{1/2}','Moins il y a de parts, plus elles sont grandes.']]},
{n:2,s:'Une partie d’un groupe',t:'Il y a 12 œufs dans une boîte.',a:[
 ['On en utilise le quart. Combien d’œufs ? Combien en reste-t-il ?','3 ; 9','12 ÷ 4 = 3 // 12 − 3 = 9'],
 ['Puis on utilise le tiers de ce qui reste. Combien en reste-t-il à la fin ?','6 : la moitié de la boîte','9 ÷ 3 = 3 // 9 − 3 = 6']]},
{n:3,s:'Retrouve le tout',a:[
 ['La moitié d’une ficelle mesure 14 cm. Quelle est la longueur de la ficelle ?','28 cm','14 + 14 = 28'],
 ['Le quart d’un sac fait 5 bonbons. Combien y a-t-il de bonbons dans le sac ?','20','4 × 5 = 20'],
 ['Coupe un carré en 4 parts égales de trois façons.','Des bandes, des petits carrés ou des triangles','Vérifie en découpant et en superposant.']]}],
figures:[
{n:1,s:'Décrire',a:[
 ['Dessine une figure à 3 côtés, une à 4 côtés, une à 5 côtés et une ligne courbe fermée. Écris leur nom.','Triangle, quadrilatère, pentagone, par exemple un cercle','Compte les côtés et les coins : il y en a autant.']]},
{n:2,s:'Avec des bâtonnets',a:[
 ['Combien de bâtonnets faut-il pour 3 triangles séparés ? Et pour 3 triangles collés en ligne ?','9 ; 7','3 × 3 = 9 // 3 + 2 + 2 = 7','Deux triangles collés partagent un bâtonnet.'],
 ['Combien pour 3 carrés collés en ligne ?','10','4 + 3 + 3 = 10']]},
{n:3,s:'Compte bien',t:'Dessine un triangle. Trace une ligne du sommet jusqu’au milieu du côté d’en bas.',a:[
 ['Combien de triangles vois-tu ?','3','2 petits et 1 grand. // 2 + 1 = 3'],
 ['Trace une deuxième ligne du sommet jusqu’au côté d’en bas. Combien de triangles maintenant ?','6','3 petits, 2 moyens, 1 grand. // 3 + 2 + 1 = 6']]}],
solides:[
{n:1,s:'Dans la maison',a:[
 ['Trouve un objet en forme de boule, de cylindre, de cube, de prisme et de cône. Lesquels roulent ?','Par exemple : ballon, conserve, dé, boîte de céréales, cornet ; boule, cylindre et cône roulent','Une face ronde ou une surface courbe permet de rouler.']]},
{n:2,s:'Les faces',a:[
 ['Une boîte de céréales a combien de faces ? Quelles figures sont-elles ?','6 rectangles','Devant, derrière, gauche, droite, dessus, dessous. // 2 + 2 + 2 = 6'],
 ['On peint les faces d’un cube : le dessus et le dessous en rouge, les autres en bleu. Combien de faces bleues ?','4','6 − 2 = 4']]},
{n:3,s:'La tour',a:[
 ['Une tour a 3 étages. Chaque étage est un carré de 2 cubes sur 2. Combien de cubes y a-t-il ?','12','2 × 2 = 4 // 3 × 4 = 12'],
 ['Avec 8 cubes, combien de boîtes pleines différentes peux-tu construire ?','3','1 × 1 × 8 ; 1 × 2 × 4 ; 2 × 2 × 2.']]}],
plan:[
{n:1,s:'Dans le quadrillage',t:'Les colonnes sont A, B, C, D, E. Les lignes sont 1, 2, 3, 4, 5. Dessine ce quadrillage.',a:[
 ['Mets un chat en B2, un arbre en D4 et une maison en B5.','Va d’abord à la lettre, puis au nombre.','Le chat et la maison sont dans la même colonne.'],
 ['Comment le chat va-t-il à l’arbre ?','2 cases à droite et 2 cases vers le 4','4 − 2 = 2']]},
{n:2,s:'Le trajet du robot',t:'Le robot est en A1. Il avance de 3 cases vers la droite, puis de 2 cases vers le 5, puis de 1 case vers la gauche.',a:[
 ['Dans quelle case est-il ?','C3','A, B, C, D. Puis D3. Puis C3.'],
 ['Écris le chemin pour revenir en A1.','2 cases à gauche et 2 cases vers le 1','3 − 1 = 2']]},
{n:3,s:'Les chemins',a:[
 ['De A1 à C2, on avance seulement à droite ou vers le haut. Trouve tous les chemins.','3 chemins','A1 B1 C1 C2 ; A1 B1 B2 C2 ; A1 A2 B2 C2.'],
 ['Cache un trésor et écris trois indices sans dire la case.','Exemple : « Il n’est pas dans la ligne 1. Il est à droite de C. Il touche D3. »','Vérifie qu’une seule case convient.']]}],
long:[
{n:1,s:'Mesurer',a:[
 ['Trace une ligne de 7 cm, puis une ligne 5 cm plus longue. Combien mesure la deuxième ?','12 cm','7 + 5 = 12'],
 ['Écris en centimètres : 3 dm ; 1 m ; 2 dm 4 cm.','30 ; 100 ; 24','3 × 10 = 30 // 20 + 4 = 24']]},
{n:2,s:'La ficelle',t:'Une ficelle mesure 1 m. On coupe un bout de 35 cm et un bout de 4 dm.',a:[
 ['Quelle longueur reste-t-il ?','25 cm','35 + 40 = 75 // 100 − 75 = 25'],
 ['Quel est le bout le plus long ? De combien ?','Celui de 4 dm ; de 5 cm','40 − 35 = 5']]},
{n:3,s:'La règle cassée',a:[
 ['Ta règle est cassée et commence à 3. Un crayon va de 3 à 15. Combien mesure-t-il ?','12 cm','15 − 3 = 12'],
 ['Une fourmi fait le tour d’un carré de 6 cm de côté. Combien marche-t-elle ?','24 cm','4 × 6 = 24'],
 ['Tu as des bâtons de 3 cm et de 5 cm. Comment mesurer 1 cm avec eux ?','Deux bâtons de 3 et un bâton de 5 côte à côte','3 + 3 = 6 // 6 − 5 = 1']]}],
temps:[
{n:1,s:'Lire l’heure',a:[
 ['Dessine une horloge à 4 h 30 et une à 9 h 15.','À 4 h 30, la grande aiguille est sur le 6 ; à 9 h 15, sur le 3.','La petite aiguille avance entre les nombres.'],
 ['Il est 3 h 30. Quelle heure était-il une heure avant ? Une demi-heure après ?','2 h 30 ; 4 h','30 + 30 = 60']]},
{n:2,s:'La journée de Mina',t:'Mina commence ses devoirs à 16 h. Elle fait 20 minutes de lecture et 15 minutes de maths. Elle veut jouer à 16 h 30.',a:[
 ['À quelle heure finit-elle ?','16 h 35','20 + 15 = 35'],
 ['Est-elle prête à temps ? À quelle heure devait-elle commencer ?','Non ; à 15 h 55','35 − 30 = 5']]},
{n:3,s:'Le calendrier',a:[
 ['Aujourd’hui, c’est jeudi. Quel jour sera-t-on dans 10 jours ?','Dimanche','Dans 7 jours, c’est jeudi. Encore 3 jours : vendredi, samedi, dimanche. // 7 + 3 = 10'],
 ['Il y a 3 semaines et 2 jours avant la fête. Combien de jours ?','23','3 × 7 + 2 = 23']]}],
donnees:[
{n:1,s:'Faire un tableau',t:'Fruits préférés : pomme, banane, pomme, fraise, pomme, banane, fraise, fraise, pomme, raisin.',a:[
 ['Fais un tableau et un diagramme à bandes. Quel fruit gagne ?','Pomme 4, fraise 3, banane 2, raisin 1 : la pomme','4 + 3 + 2 + 1 = 10']]},
{n:2,s:'Le pictogramme',t:'Un soleil vaut 5 jours de beau temps. Juin : 3 soleils. Juillet : 4 soleils. Août : 2 soleils.',a:[
 ['Combien de jours de beau temps chaque mois ?','15, 20 et 10','3 × 5 = 15 // 4 × 5 = 20 // 2 × 5 = 10'],
 ['Combien en tout ? Combien de soleils faut-il pour 25 jours ?','45 jours ; 5 soleils','15 + 20 + 10 = 45 // 5 × 5 = 25']]},
{n:3,s:'Ton enquête',a:[
 ['Demande à 8 personnes leur couleur préférée. Fais un tableau, puis un diagramme. Écris deux phrases.','Réponse personnelle','La somme doit faire 8.','Exemple : « Le bleu a 3 votes. C’est la couleur la plus aimée. »']]}],
hasard:[
{n:1,s:'Plus ou moins probable',t:'Un sac contient 7 billes rouges, 2 bleues et 1 verte.',a:[
 ['Quelle couleur est la plus probable ? La moins probable ? Est-ce possible de tirer une jaune ?','Rouge ; verte ; non','7 > 2 // 2 > 1'],
 ['Combien de billes bleues faut-il ajouter pour avoir autant de bleues que de rouges ?','5','7 − 2 = 5']]},
{n:2,s:'Les glaces',t:'Il y a 3 parfums : vanille, fraise, chocolat. On choisit 2 boules différentes.',a:[
 ['Trouve toutes les glaces possibles.','3','Vanille et fraise ; vanille et chocolat ; fraise et chocolat.'],
 ['Et si on peut prendre deux fois le même parfum ?','6','3 + 3 = 6']]},
{n:3,s:'Invente un sac',a:[
 ['Dessine un sac de 6 billes où le rouge est certain. Puis un sac où le rouge est impossible. Puis un sac où le rouge et le bleu ont la même chance.','6 rouges ; 0 rouge ; par exemple 3 rouges et 3 bleues','3 + 3 = 6'],
 ['Lance une pièce 20 fois et note. As-tu 10 piles et 10 faces ? Explique.','Souvent près de 10, mais pas toujours','Le hasard ne suit pas un ordre. Avec beaucoup d’essais, on s’approche de la moitié.']]}],
});
