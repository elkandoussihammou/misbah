/* Maths, 3e année du primaire : problèmes et défis, à résoudre sur papier. Voir DEF dans moteur.js. Énoncés écrits pour Misbah. */
DEF('maths-3',{
milliers:[
{n:1,s:'Milliers, centaines, dizaines',a:[
 ['Combien y a-t-il de milliers, de centaines, de dizaines et d’unités dans 5 274 ?','5 milliers, 2 centaines, 7 dizaines, 4 unités','5000 + 200 + 70 + 4 = 5274'],
 ['Quel nombre a 3 milliers, 12 dizaines et 6 unités ?','3 126','3000 + 120 + 6 = 3126']]},
{n:2,s:'L’usine de crayons',t:'Une usine met 10 crayons par boîte, 10 boîtes par paquet et 10 paquets par caisse.',a:[
 ['Combien de crayons y a-t-il dans une caisse ?','1 000','10 × 10 = 100 // 100 × 10 = 1000'],
 ['On commande 2 caisses, 4 paquets et 7 boîtes. Combien de crayons a-t-on ?','2 470','2000 + 400 + 70 = 2470'],
 ['Il faut 3 000 crayons. Combien manque-t-il ?','530','3000 − 2470 = 530']]},
{n:3,s:'Échange de jetons',t:'Un jeton rouge vaut 1 000, un bleu 100, un vert 10 et un blanc 1.',a:[
 ['Fais 1 230 avec exactement 6 jetons.','1 rouge, 2 bleus, 3 verts','1 + 2 + 3 = 6'],
 ['Fais 1 230 avec exactement 15 jetons.','12 bleus et 3 verts','12 × 100 + 3 × 10 = 1230 // 12 + 3 = 15'],
 ['Quel est le plus grand nombre que tu peux faire avec 5 jetons, sans utiliser plus de 2 rouges ?','2 300','2 rouges et 3 bleus. // 2000 + 300 = 2300']]}],
lire:[
{n:1,s:'En lettres, en chiffres',a:[
 ['Écris en chiffres : quatre mille soixante-dix ; deux mille quatre-vingt-quinze.','4 070 ; 2 095','4000 + 70 = 4070 // 2000 + 95 = 2095'],
 ['Écris en lettres : 7 308.','sept mille trois cent huit','« Mille » ne prend jamais de s.']]},
{n:2,s:'Trouve l’erreur',t:'Léo écrit « trois mille quarante-deux » ainsi : 300 042.',a:[
 ['Explique son erreur et écris le bon nombre.','Il a écrit 3 000 sans enlever les zéros : 3 042','3000 + 42 = 3042'],
 ['Écris le nombre qui vient juste avant et celui qui vient juste après.','3 041 et 3 043','3042 − 1 = 3041 // 3042 + 1 = 3043']]},
{n:3,s:'Les étiquettes',t:'Tu as ces étiquettes : mille, deux, cent, huit.',a:[
 ['Forme six nombres différents avec deux étiquettes ou plus. Écris-les en chiffres.','Exemples : 1 002, 1 100, 1 008, 2 000, 8 000, 102, 108, 200, 800','mille deux ; mille cent ; mille huit ; deux mille ; huit mille ; cent deux ; cent huit ; deux cents ; huit cents.'],
 ['Avec les quatre étiquettes, forme le plus grand et le plus petit nombre de 4 chiffres.','8 200 et 1 208','huit mille deux cents : // 8000 + 200 = 8200','mille deux cent huit : // 1000 + 208 = 1208']]}],
comparer:[
{n:1,s:'Ranger',a:[
 ['Range en ordre croissant : 4 507 ; 4 075 ; 5 047 ; 4 570.','4 075 ; 4 507 ; 4 570 ; 5 047','Compare les milliers, puis les centaines, puis les dizaines.'],
 ['Écris trois nombres entre 3 998 et 4 003.','Par exemple 3 999, 4 000, 4 001','Il y en a quatre : le 4 002 aussi.']]},
{n:2,s:'Les montagnes',t:'Toubkal : 4 167 m. Mont Logan : 5 959 m. Mont Blanc : 4 806 m. Mont Jacques-Cartier : 1 268 m.',a:[
 ['Range-les de la plus haute à la plus basse.','Logan, Blanc, Toubkal, Jacques-Cartier','5 959 > 4 806 // 4 806 > 4 167 // 4 167 > 1 268'],
 ['De combien le mont Blanc dépasse-t-il le Toubkal ?','639 m','4806 − 4167 = 639']]},
{n:3,s:'Le chiffre taché',t:'Une tache cache un chiffre : 6 ▢45.',a:[
 ['Quels chiffres rendent le nombre plus petit que 6 400 ?','0, 1, 2 et 3','6 345 < 6 400 // 6 445 > 6 400'],
 ['Avec 2, 5, 8 et 9, forme tous les nombres de 4 chiffres plus grands que 9 500. Range-les.','9 528, 9 582, 9 825, 9 852','Le premier chiffre est 9, le deuxième est 5 ou 8.']]}],
bonds:[
{n:1,s:'Trouver la règle',a:[
 ['Continue : 125, 150, 175, …, …, …','200, 225, 250','La règle est + 25. // 175 + 25 = 200'],
 ['Continue : 940, 910, 880, …, …, …','850, 820, 790','La règle est − 30. // 880 − 30 = 850']]},
{n:2,s:'La tirelire',t:'Aya a 35 $. Chaque semaine, elle ajoute 15 $.',a:[
 ['Combien a-t-elle après 1, 2, 3 et 4 semaines ?','50, 65, 80 et 95 $','35 + 15 = 50 // 50 + 15 = 65 // 65 + 15 = 80 // 80 + 15 = 95'],
 ['Elle veut un vélo de 170 $. Après combien de semaines peut-elle l’acheter ?','9 semaines','170 − 35 = 135 // 135 ÷ 15 = 9']]},
{n:3,s:'Deux règles qui alternent',a:[
 ['Continue : 5, 10, 8, 16, 14, 28, …, …','26, 52','On fait × 2, puis − 2. // 28 − 2 = 26 // 26 × 2 = 52'],
 ['Continue : 1, 2, 4, 7, 11, …, …','16, 22','On ajoute 1, puis 2, puis 3, puis 4… // 11 + 5 = 16 // 16 + 6 = 22'],
 ['Invente une suite avec deux règles et fais-la deviner.','Réponse personnelle','Donne au moins six nombres.']]}],
arrondir:[
{n:1,s:'À la dizaine, à la centaine',a:[
 ['Arrondis 678 à la dizaine et à la centaine.','680 et 700','678 est plus près de 680 et de 700.'],
 ['Arrondis 4 350 à la centaine.','4 400','Au milieu, on monte.']]},
{n:2,s:'Le marché',t:'Un marchand a vendu 298 oranges lundi, 412 mardi et 189 mercredi.',a:[
 ['Estime le total à la centaine.','900','300 + 400 + 200 = 900'],
 ['Calcule le total exact. Ton estimation était-elle bonne ?','899 ; oui','298 + 412 + 189 = 899']]},
{n:3,s:'Je pense à un nombre',t:'Arrondi à la dizaine, mon nombre donne 250. La somme de ses chiffres est 14.',a:[
 ['Trouve tous les nombres qui s’arrondissent à 250.','De 245 à 254','245, 246, 247, 248, 249, 250, 251, 252, 253, 254.'],
 ['Lequel est le mien ?','248','2 + 4 + 8 = 14']]}],
add:[
{n:1,s:'Avec retenues',a:[
 ['Calcule 2 678 + 1 547.','4 225','2678 + 1547 = 4225'],
 ['Calcule 389 + 2 456 + 75.','2 920','389 + 2456 + 75 = 2920']]},
{n:2,s:'La course aux livres',t:'La bibliothèque a 3 485 livres en français, 1 260 en arabe et 875 en anglais.',a:[
 ['Combien de livres a-t-elle ?','5 620','3485 + 1260 + 875 = 5620'],
 ['Elle reçoit 4 boîtes de 50 livres. Combien en a-t-elle maintenant ?','5 820','4 × 50 = 200 // 5620 + 200 = 5820']]},
{n:3,s:'Le chemin des nombres',t:'Tu pars de 0. Tu peux ajouter 350, 425 ou 500 autant de fois que tu veux.',a:[
 ['Comment arriver à 1 275 ?','425 + 350 + 500','425 + 350 + 500 = 1275 // 3 × 425 = 1275'],
 ['Combien de bonds de 500 faut-il pour arriver à 2 000 ? Et peut-on y arriver seulement avec des bonds de 350 ?','4 bonds ; non','4 × 500 = 2000 // 5 × 350 = 1750 // 6 × 350 = 2100'],
 ['Additionne un nombre et son nombre à l’envers, par exemple 38 + 83. Recommence jusqu’à trouver un nombre qui se lit pareil dans les deux sens.','121','38 + 83 = 121','Essaie avec 57 : // 57 + 75 = 132 // 132 + 231 = 363']]}],
sous:[
{n:1,s:'Avec échange',a:[
 ['Calcule 5 203 − 1 847. Vérifie avec une addition.','3 356','5203 − 1847 = 3356 // 3356 + 1847 = 5203'],
 ['Calcule 4 000 − 2 365.','1 635','4000 − 2365 = 1635']]},
{n:2,s:'La route',t:'De Montréal à Halifax, il y a environ 1 240 km. Une famille fait 485 km le premier jour et 390 km le deuxième.',a:[
 ['Combien de kilomètres reste-t-il ?','365 km','485 + 390 = 875 // 1240 − 875 = 365'],
 ['Quel jour a-t-elle roulé le plus ? De combien ?','Le premier : 95 km de plus','485 − 390 = 95']]},
{n:3,s:'Le tour de magie',t:'Choisis trois chiffres différents, par exemple 7, 4 et 1. Écris 741, puis 147.',a:[
 ['Soustrais. Retourne la réponse et additionne les deux.','1 089','741 − 147 = 594 // 594 + 495 = 1089'],
 ['Recommence avec 8, 5, 2 et avec 9, 6, 3. Que remarques-tu ?','Encore 1 089','852 − 258 = 594 // 963 − 369 = 594'],
 ['Essaie avec 6, 5 et 4. (Attention : une différence de 198 s’écrit bien avec trois chiffres.)','1 089 aussi','654 − 456 = 198 // 198 + 891 = 1089']]}],
mental:[
{n:1,s:'Des astuces',a:[
 ['Calcule 46 + 99 dans ta tête. Explique.','145','46 + 100 = 146 // 146 − 1 = 145'],
 ['Calcule 37 + 25 + 63.','125','37 + 63 = 100 // 100 + 25 = 125']]},
{n:2,s:'Le bon ordre',a:[
 ['Calcule vite : 2 × 17 × 5.','170','2 × 5 = 10 // 10 × 17 = 170'],
 ['Calcule vite : 18 + 27 + 82 + 73.','200','18 + 82 = 100 // 27 + 73 = 100 // 100 + 100 = 200']]},
{n:3,s:'La cible',t:'Avec 3, 4, 6 et 10, une seule fois chacun, atteins la cible.',a:[
 ['Atteins 24.','Par exemple 3 × 6 + 10 − 4','3 × 6 = 18 // 18 + 10 − 4 = 24'],
 ['Atteins 43.','Par exemple 4 × 10 + 6 − 3','4 × 10 = 40 // 40 + 6 − 3 = 43'],
 ['Trouve la plus grande réponse possible.','720','3 × 4 × 6 × 10 = 720']]}],
tables:[
{n:1,s:'Tables rapides',a:[
 ['Calcule 7 × 5, 9 × 4, 8 × 3 et 6 × 10.','35, 36, 24 et 60','7 × 5 = 35 // 9 × 4 = 36 // 8 × 3 = 24 // 6 × 10 = 60'],
 ['Complète : 4 × ▢ = 28 ; ▢ × 5 = 45.','7 ; 9','4 × 7 = 28 // 9 × 5 = 45']]},
{n:2,s:'Les roues',t:'Dans une cour, il y a 6 vélos à 2 roues, 4 tricycles à 3 roues et 3 voitures à 4 roues.',a:[
 ['Combien de roues y a-t-il ?','36','6 × 2 = 12 // 4 × 3 = 12 // 3 × 4 = 12 // 12 + 12 + 12 = 36'],
 ['Un tricycle part et deux vélos arrivent. Combien de roues maintenant ?','37','36 − 3 + 4 = 37']]},
{n:3,s:'Les poignées de main',a:[
 ['4 amis se serrent tous la main une fois. Combien de poignées de main ? Dessine.','6','3 + 2 + 1 = 6'],
 ['Et avec 6 amis ?','15','5 + 4 + 3 + 2 + 1 = 15'],
 ['Avec des roues : il y a 7 véhicules, des vélos (2) et des voitures (4), et 20 roues. Combien de voitures ?','3','Si tout était des vélos : // 7 × 2 = 14 // 20 − 14 = 6 // 6 ÷ 2 = 3']]}],
tables2:[
{n:1,s:'Tables de 6 à 9',a:[
 ['Calcule 7 × 8, 9 × 6, 8 × 8 et 7 × 9.','56, 54, 64 et 63','7 × 8 = 56 // 9 × 6 = 54 // 8 × 8 = 64 // 7 × 9 = 63'],
 ['Tu as oublié 8 × 7. Comment le retrouver avec 8 × 5 ?','56','8 × 5 = 40 // 8 × 2 = 16 // 40 + 16 = 56']]},
{n:2,s:'Les semaines',a:[
 ['Un camp dure 6 semaines. On fait 2 activités par jour. Combien d’activités en tout ?','84','6 × 7 = 42 // 42 × 2 = 84'],
 ['Une araignée a 8 pattes, une fourmi 6. Combien de pattes ont 7 araignées et 9 fourmis ?','110','7 × 8 = 56 // 9 × 6 = 54 // 56 + 54 = 110']]},
{n:3,s:'Le secret du 9',a:[
 ['Écris la table de 9 jusqu’à 10 × 9. Additionne les deux chiffres de chaque réponse. Que vois-tu ?','La somme est toujours 9.','2 × 9 = 18 // 1 + 8 = 9 // 7 × 9 = 63 // 6 + 3 = 9'],
 ['Quel nombre de la table de 7, jusqu’à 10 × 7, finit par 1 ? Lequel finit par 6 ?','21 et 56','3 × 7 = 21 // 8 × 7 = 56'],
 ['Je suis dans la table de 6 et dans la table de 8. Je suis plus petit que 50. Trouve toutes les réponses.','24 et 48','4 × 6 = 24 // 3 × 8 = 24 // 8 × 6 = 48 // 6 × 8 = 48']]}],
mult:[
{n:1,s:'Décomposer pour multiplier',a:[
 ['Calcule 34 × 6.','204','30 × 6 = 180 // 4 × 6 = 24 // 180 + 24 = 204'],
 ['Calcule 58 × 7.','406','50 × 7 = 350 // 8 × 7 = 56 // 350 + 56 = 406']]},
{n:2,s:'La boulangerie',t:'Une boulangère fait 48 pains par fournée. Elle fait 5 fournées par jour. Un pain coûte 3 $.',a:[
 ['Combien de pains fait-elle par jour ?','240','48 × 5 = 240'],
 ['Elle en vend 225. Combien d’argent reçoit-elle ?','675 $','225 × 3 = 675'],
 ['Elle donne les pains qui restent. Combien en donne-t-elle en 6 jours, si c’est pareil chaque jour ?','90','240 − 225 = 15 // 15 × 6 = 90']]},
{n:3,s:'Les chiffres 2, 4 et 7',t:'Place 2, 4 et 7 ainsi : __ × _ .',a:[
 ['Écris les six multiplications et calcule-les.','168, 294, 108, 288, 94 et 148','24 × 7 = 168 // 42 × 7 = 294 // 27 × 4 = 108 // 72 × 4 = 288 // 47 × 2 = 94 // 74 × 2 = 148'],
 ['Laquelle donne le plus grand résultat ? Où est le plus grand chiffre ?','42 × 7 ; il est seul','294 > 288']]}],
div:[
{n:1,s:'Partager',a:[
 ['Partage 42 billes entre 6 enfants.','7','6 × 7 = 42'],
 ['Calcule 50 ÷ 8. Que reste-t-il ?','6, reste 2','8 × 6 + 2 = 50']]},
{n:2,s:'Les équipes',t:'29 élèves font des équipes de 4.',a:[
 ['Combien d’équipes de 4 ? Combien d’élèves restent ?','7 équipes, 1 élève','4 × 7 + 1 = 29'],
 ['Que peut-on faire pour que tout le monde joue ?','6 équipes de 4 et 1 équipe de 5','6 × 4 + 5 = 29'],
 ['Pour les conduire en auto, 4 élèves par auto, combien d’autos faut-il ?','8','7 autos pleines et 1 pour le dernier élève.']]},
{n:3,s:'Le reste qui revient',a:[
 ['Divise 10, 11, 12, 13, 14, 15 et 16 par 5. Écris les restes. Que remarques-tu ?','0, 1, 2, 3, 4, 0, 1','Le reste est toujours plus petit que 5, et il recommence.'],
 ['J’ai entre 30 et 40 pommes. Par sacs de 5, il en reste 2. Par sacs de 6, il en reste 1. Combien en ai-je ?','37','37 = 5 × 7 + 2 // 37 = 6 × 6 + 1']]}],
multiples:[
{n:1,s:'Multiples',a:[
 ['Écris les multiples de 6 plus petits que 50.','0, 6, 12, 18, 24, 30, 36, 42, 48','Ajoute 6 chaque fois. // 8 × 6 = 48'],
 ['Entoure les nombres carrés : 9, 12, 16, 20, 25, 36, 40.','9, 16, 25, 36','3 × 3 = 9 // 4 × 4 = 16 // 5 × 5 = 25 // 6 × 6 = 36']]},
{n:2,s:'Les deux lumières',t:'Une lumière rouge clignote toutes les 4 secondes, une bleue toutes les 6 secondes. Elles clignotent ensemble au départ.',a:[
 ['Après combien de secondes clignotent-elles encore ensemble ?','12 s','4, 8, 12 et 6, 12. // 3 × 4 = 12 // 2 × 6 = 12'],
 ['Combien de fois clignotent-elles ensemble en une minute, sans compter le départ ?','5','60 ÷ 12 = 5']]},
{n:3,s:'Les carrés qui grandissent',a:[
 ['Calcule 1 ; 1 + 3 ; 1 + 3 + 5 ; 1 + 3 + 5 + 7. Quels nombres trouves-tu ?','1, 4, 9, 16 : des nombres carrés','1 + 3 = 4 // 1 + 3 + 5 = 9 // 1 + 3 + 5 + 7 = 16'],
 ['Devine la somme des 10 premiers nombres impairs.','100','10 × 10 = 100'],
 ['Dessine le carré de 4 sur 4 pour montrer pourquoi ça marche.','Chaque nombre impair entoure le carré d’avant, comme un coin.','9 + 7 = 16']]}],
pb:[
{n:1,s:'Quelle opération ?',a:[
 ['Sara a 48 autocollants. Elle les colle sur 6 pages, autant par page. Combien par page ?','8','48 ÷ 6 = 8'],
 ['Un train a 9 wagons de 64 places. Combien de places a-t-il ?','576','9 × 64 = 576']]},
{n:2,s:'La fête',t:'Pour 24 invités, on veut 2 jus et 3 biscuits chacun. Les jus viennent par paquets de 8, les biscuits par boîtes de 20.',a:[
 ['Combien de paquets de jus faut-il ?','6','24 × 2 = 48 // 48 ÷ 8 = 6'],
 ['Combien de boîtes de biscuits ? Combien de biscuits restera-t-il ?','4 boîtes ; 8 biscuits','24 × 3 = 72 // 4 × 20 = 80 // 80 − 72 = 8']]},
{n:3,s:'À l’envers',a:[
 ['Je pense à un nombre. Je le multiplie par 4, puis j’enlève 5. Je trouve 27. Quel est mon nombre ?','8','27 + 5 = 32 // 32 ÷ 4 = 8'],
 ['Omar et Lina ont 30 billes ensemble. Lina en a 6 de plus. Combien chacun en a-t-il ?','Omar 12, Lina 18','30 − 6 = 24 // 24 ÷ 2 = 12 // 12 + 6 = 18'],
 ['Dans une ferme, il y a des poules et des moutons : 8 têtes et 22 pattes. Combien de moutons ?','3','8 × 2 = 16 // 22 − 16 = 6 // 6 ÷ 2 = 3']]}],
frac:[
{n:1,s:'Lire et dessiner',a:[
 ['Dessine un rectangle et colorie {3/8}. Quelle fraction n’est pas coloriée ?','{5/8}','8 − 3 = 5'],
 ['Dans un sac : 4 billes rouges et 3 bleues. Quelle fraction est rouge ?','{4/7}','4 + 3 = 7']]},
{n:2,s:'La tarte',t:'Une tarte est coupée en 8 parts égales. Maman mange 1 part, papa 2 parts et Zoé 1 part.',a:[
 ['Quelle fraction ont-ils mangée ? Quelle fraction reste-t-il ?','{4/8} et {4/8} : la moitié','1 + 2 + 1 = 4 // 8 − 4 = 4'],
 ['Le lendemain, on mange la moitié de ce qui reste. Combien de parts reste-t-il ?','2','4 ÷ 2 = 2']]},
{n:3,s:'Parts égales ?',a:[
 ['Karim coupe un rectangle en 4 morceaux de tailles différentes et colorie un morceau. Il dit : « C’est un quart. » A-t-il raison ?','Non','Pour une fraction, toutes les parts doivent être égales.'],
 ['Partage un carré en 4 parts égales de trois façons différentes.','4 bandes, 4 petits carrés, 4 triangles','Plie du papier pour vérifier.'],
 ['Avec 12 jetons, montre {1/2}, {1/3}, {1/4} et {1/6}.','6, 4, 3 et 2 jetons','12 ÷ 2 = 6 // 12 ÷ 3 = 4 // 12 ÷ 4 = 3 // 12 ÷ 6 = 2']]}],
compfrac:[
{n:1,s:'Plus grande ou plus petite',a:[
 ['Range {5/9}, {2/9} et {7/9}.','{2/9}, {5/9}, {7/9}','Parts de même taille : on compare le nombre de parts.'],
 ['Range {1/3}, {1/8} et {1/5}.','{1/8}, {1/5}, {1/3}','Plus on coupe en morceaux, plus ils sont petits.']]},
{n:2,s:'Près de la moitié',a:[
 ['Dis si chaque fraction est plus petite, égale ou plus grande que {1/2} : {3/8}, {5/10}, {4/6}, {2/7}.','Plus petite ; égale ; plus grande ; plus petite','La moitié de 8 est 4, de 10 est 5, de 6 est 3, de 7 est 3 et demi.'],
 ['Deux pizzas pareilles. Ali mange {2/4} de la sienne, Ben {3/6}. Qui mange le plus ?','Ils mangent autant.','{2/4} = {1/2} // {3/6} = {1/2}']]},
{n:3,s:'Le piège',a:[
 ['Lina a mangé {1/2} de sa tablette et Sam {1/4} de la sienne. Sam a mangé plus de chocolat. Est-ce possible ?','Oui, si la tablette de Sam est beaucoup plus grande.','Exemple : une tablette de 10 carrés et une de 40 carrés. // 10 ÷ 2 = 5 // 40 ÷ 4 = 10'],
 ['Trouve deux fractions égales à {1/3}.','{2/6} et {3/9}','{2/6} = {1/3} // {3/9} = {1/3}']]}],
dixiemes:[
{n:1,s:'La virgule',a:[
 ['Écris avec une virgule : {4/10} ; 3{7/10} ; 12 et 5 dixièmes.','0,4 ; 3,7 ; 12,5','3 + 0,7 = 3,7 // 12 + 0,5 = 12,5'],
 ['Range 2,3 ; 1,9 ; 2 ; 2,1.','1,9 ; 2 ; 2,1 ; 2,3','1,9 < 2 // 2 < 2,1 // 2,1 < 2,3']]},
{n:2,s:'Le ruban',t:'Un ruban mesure 5 m. On coupe un bout de 1,4 m et un bout de 2,3 m.',a:[
 ['Quelle longueur reste-t-il ?','1,3 m','1,4 + 2,3 = 3,7 // 5 − 3,7 = 1,3'],
 ['Peut-on encore couper trois bouts de 0,5 m ?','Non, deux seulement','3 × 0,5 = 1,5 // 1,5 > 1,3']]},
{n:3,s:'La droite cachée',a:[
 ['Quels nombres à un chiffre après la virgule sont entre 3,8 et 4,2 ?','3,9 ; 4 ; 4,1','3,8 + 0,1 = 3,9 // 3,9 + 0,1 = 4 // 4 + 0,1 = 4,1'],
 ['Je suis entre 5 et 6. La somme de mes deux chiffres est 12. Qui suis-je ?','5,7','5 + 7 = 12'],
 ['Compte par bonds de 0,3 à partir de 0. Atteindras-tu 3 ? En combien de bonds ?','Oui, en 10 bonds','10 × 0,3 = 3']]}],
droites:[
{n:1,s:'Observer',a:[
 ['Trouve dans ta maison deux droites parallèles, deux perpendiculaires et un angle plus petit qu’un angle droit.','Exemples : les bords d’une porte ; le coin d’un livre ; la pointe d’une étoile','Utilise le coin d’une feuille pour vérifier.']]},
{n:2,s:'Suivre un programme',t:'1. Trace une droite d. 2. Trace une droite e perpendiculaire à d. 3. Trace une droite f perpendiculaire à e.',a:[
 ['Que peux-tu dire de d et f ?','Elles sont parallèles.','Elles font toutes les deux un angle droit avec e.'],
 ['Ajoute une droite qui coupe les trois autres sans être perpendiculaire. Combien de points de croisement vois-tu en tout ?','5, ou 4 si elle passe par un croisement déjà fait','d et e, f et e : 2 points. La nouvelle droite en ajoute 3. // 2 + 3 = 5']]},
{n:3,s:'Croiser des droites',a:[
 ['Combien de points de croisement au maximum avec 2, 3 et 4 droites ? Dessine.','1, 3 et 6','La nouvelle droite croise toutes les autres. // 1 + 2 = 3 // 3 + 3 = 6'],
 ['Devine pour 5 droites.','10','6 + 4 = 10']]}],
figures:[
{n:1,s:'Qui suis-je ?',a:[
 ['J’ai 4 côtés égaux, mais pas d’angle droit. Et moi, j’ai 6 côtés. Et moi, j’ai 4 angles droits et des côtés de deux longueurs.','Losange ; hexagone ; rectangle','Dessine chaque figure pour vérifier.']]},
{n:2,s:'Le tangram',t:'Découpe un carré en deux triangles pareils, le long de la diagonale.',a:[
 ['Quelles figures peux-tu former en collant ces deux triangles par un côté égal ?','Un carré, un grand triangle et un parallélogramme','Tourne ou retourne une pièce.'],
 ['Toutes ces figures ont-elles la même aire ? Pourquoi ?','Oui','Elles sont faites avec les mêmes morceaux.']]},
{n:3,s:'Les diagonales',a:[
 ['Combien de diagonales a un quadrilatère ? Un pentagone ?','2 ; 5','Une diagonale relie deux sommets qui ne se touchent pas.'],
 ['Et un hexagone ?','9','Chaque sommet a 3 diagonales, et on les compte deux fois. // 6 × 3 = 18 // 18 ÷ 2 = 9'],
 ['Des triangles et des carrés ont 19 côtés en tout. Trouve combien il peut y avoir de chaque.','5 triangles et 1 carré, ou 1 triangle et 4 carrés','5 × 3 + 1 × 4 = 19 // 1 × 3 + 4 × 4 = 19']]}],
solides:[
{n:1,s:'Compter',a:[
 ['Combien de faces, de sommets et d’arêtes a un cube ?','6, 8 et 12','4 arêtes en haut, 4 en bas, 4 debout. // 4 + 4 + 4 = 12'],
 ['Quel solide roule et a deux faces rondes ?','Le cylindre','Une boîte de conserve est un cylindre.']]},
{n:2,s:'Construire',t:'On construit un cube avec des bâtons de 5 cm.',a:[
 ['Quelle longueur de bâton faut-il en tout ?','60 cm','12 × 5 = 60'],
 ['Avec 1 m de bâton, combien de cubes peut-on faire ? Que reste-t-il ?','1 cube ; 40 cm','100 − 60 = 40']]},
{n:3,s:'La tour de cubes',t:'Une tour en escalier a 4 cubes en bas, puis 3, puis 2, puis 1, collés en un seul mur.',a:[
 ['Combien de cubes y a-t-il ? Et si la tour avait 7 étages ?','10 ; 28','4 + 3 + 2 + 1 = 10 // 7 + 6 + 5 + 4 + 3 + 2 + 1 = 28'],
 ['Un grand cube est fait de 27 petits cubes. Combien y en a-t-il sur chaque côté ? Combien de petits cubes ne voit-on pas du tout, même en tournant autour ?','3 ; 1 seul, au centre','3 × 3 × 3 = 27']]}],
plan:[
{n:1,s:'Lire et placer',a:[
 ['Place A(2, 3), B(5, 3) et C(5, 6). Joins-les. Quel triangle obtiens-tu ?','Un triangle rectangle avec deux côtés égaux','5 − 2 = 3 // 6 − 3 = 3'],
 ['Quel point faut-il ajouter pour faire un carré ?','(2, 6)','Au-dessus de A, à la hauteur de C.']]},
{n:2,s:'Le message',t:'Tu es en (1, 1). Avance de 4 à droite, puis de 3 en haut, puis de 2 à gauche.',a:[
 ['Où es-tu ?','(3, 4)','1 + 4 = 5 // 1 + 3 = 4 // 5 − 2 = 3'],
 ['Écris un chemin plus court pour aller au même endroit.','2 à droite et 3 en haut','3 − 1 = 2 // 4 − 1 = 3']]},
{n:3,s:'Dessin secret',a:[
 ['Fais un dessin avec 8 points sur une grille de 10 sur 10. Écris la liste des points et demande à quelqu’un de refaire le dessin.','Réponse personnelle','Le premier nombre va vers la droite, le deuxième vers le haut.'],
 ['Que devient ton dessin si on inverse les deux nombres de chaque point ?','Il est retourné, comme dans un miroir penché.','Essaie : (2, 5) devient (5, 2).']]}],
symetrie:[
{n:1,s:'Les axes',a:[
 ['Combien d’axes de symétrie ont un carré, un rectangle et un triangle à trois côtés égaux ?','4, 2 et 3','Découpe-les et plie-les pour vérifier.'],
 ['Quelles lettres de MAISON ont un axe de symétrie ?','M, A, I et O','S et N n’en ont pas.']]},
{n:2,s:'Le miroir',a:[
 ['Dessine une demi-maison à gauche d’une ligne et complète l’autre moitié.','Chaque point et son reflet sont à la même distance de la ligne.','Compte les carreaux.'],
 ['Un point est à 3 carreaux à gauche de l’axe. Quelle distance y a-t-il entre le point et son reflet ?','6 carreaux','3 + 3 = 6']]},
{n:3,s:'Plier et découper',a:[
 ['Tu plies une feuille en deux et tu fais un trou. Combien de trous vois-tu en ouvrant ? Et si tu plies encore une fois avant de percer ? Et une troisième fois ?','2, 4 et 8','2 × 2 = 4 // 4 × 2 = 8'],
 ['Écris un mot qui se lit pareil dans un miroir posé à côté.','Par exemple : TOT, OTTO','Il faut des lettres symétriques et un mot qui se lit dans les deux sens.']]}],
long:[
{n:1,s:'Choisir et convertir',a:[
 ['Choisis mm, cm, dm ou m : l’épaisseur d’une pièce, la hauteur d’une porte, la longueur d’un crayon.','mm ; m ; cm','Une pièce fait environ 2 mm, une porte 2 m, un crayon 15 cm.'],
 ['Écris en centimètres : 4 dm ; 2 m 8 cm ; 50 mm.','40 ; 208 ; 5','4 × 10 = 40 // 200 + 8 = 208 // 50 ÷ 10 = 5']]},
{n:2,s:'La corde',t:'Une corde mesure 3 m. On coupe 4 bouts de 45 cm.',a:[
 ['Combien de corde reste-t-il ?','120 cm, ou 1 m 20 cm','4 × 45 = 180 // 300 − 180 = 120'],
 ['Combien de bouts de 45 cm peut-on encore couper ?','2','2 × 45 = 90 // 120 − 90 = 30']]},
{n:3,s:'L’escargot',t:'Un escargot est au fond d’un puits de 10 m. Le jour, il monte de 3 m. La nuit, il glisse de 2 m.',a:[
 ['Où est-il au matin du deuxième jour ? Du troisième ?','À 1 m ; à 2 m','3 − 2 = 1 // 1 + 3 − 2 = 2'],
 ['Quel jour sort-il du puits ?','Le 8e jour','Après 7 nuits, il est à 7 m. // 7 + 3 = 10','Une fois en haut, il ne glisse plus.']]}],
perim:[
{n:1,s:'Faire le tour',a:[
 ['Trouve le périmètre d’un carré de 8 cm de côté et d’un rectangle de 9 cm sur 5 cm.','32 cm ; 28 cm','4 × 8 = 32 // 9 + 5 + 9 + 5 = 28']]},
{n:2,s:'Le terrain',t:'Un terrain mesure 40 m sur 25 m. Omar court 5 tours.',a:[
 ['Quelle distance court-il ?','650 m','2 × (40 + 25) = 130 // 5 × 130 = 650'],
 ['Combien de tours faut-il pour faire au moins 1 000 m ?','8 tours','7 × 130 = 910 // 8 × 130 = 1040']]},
{n:3,s:'Avec une ficelle de 24 cm',a:[
 ['Trouve tous les rectangles à côtés entiers qui ont un périmètre de 24 cm.','1 et 11 ; 2 et 10 ; 3 et 9 ; 4 et 8 ; 5 et 7 ; 6 et 6','La longueur et la largeur font la moitié du tour. // 24 ÷ 2 = 12'],
 ['Fais un triangle à trois côtés égaux avec la même ficelle. Quelle est la longueur d’un côté ?','8 cm','24 ÷ 3 = 8'],
 ['On enlève un petit carré dans un coin d’un rectangle. Le périmètre change-t-il ?','Non','On enlève deux petits côtés et on en ajoute deux pareils.']]}],
aire:[
{n:1,s:'Compter les carreaux',a:[
 ['Un rectangle a 6 rangées de 7 carreaux. Quelle est son aire ?','42 carreaux','6 × 7 = 42'],
 ['Une boîte contient 3 étages de 8 cubes. Quel est son volume ?','24 cubes','3 × 8 = 24']]},
{n:2,s:'Le plancher',t:'Une chambre a 9 rangées de 8 tuiles. Un tapis couvre 4 rangées de 5 tuiles.',a:[
 ['Combien de tuiles voit-on encore ?','52','9 × 8 = 72 // 4 × 5 = 20 // 72 − 20 = 52'],
 ['Les tuiles se vendent par boîtes de 10. Combien de boîtes pour toute la chambre ?','8','8 × 10 = 80 // 7 × 10 = 70']]},
{n:3,s:'Même aire, même tour ?',a:[
 ['Dessine deux rectangles de 12 carreaux. Ont-ils le même périmètre ?','Non, par exemple 16 et 14','2 × (2 + 6) = 16 // 2 × (3 + 4) = 14'],
 ['Dessine un rectangle qui a autant de carreaux que de côtés de carreau sur son tour.','4 sur 4, ou 3 sur 6','4 × 4 = 16 // 4 + 4 + 4 + 4 = 16 // 3 × 6 = 18 // 3 + 6 + 3 + 6 = 18']]}],
temps:[
{n:1,s:'L’heure et la durée',a:[
 ['La classe commence à 8 h 15 et finit à 11 h 35. Combien de temps dure-t-elle ?','3 h 20 min','De 8 h 15 à 11 h 15 : 3 h. Puis 20 min.'],
 ['Il est 14 h 50. Quelle heure sera-t-il dans 25 min ?','15 h 15','50 + 10 = 60 // 25 − 10 = 15']]},
{n:2,s:'Le matin de Zoé',t:'Zoé se lève à 6 h 55. Elle met 15 min pour se laver, 20 min pour manger et 10 min pour s’habiller. L’autobus passe à 7 h 50.',a:[
 ['À quelle heure est-elle prête ?','7 h 40','15 + 20 + 10 = 45','6 h 55 + 45 min = 7 h 40.'],
 ['Combien de temps lui reste-t-il ? Et si elle se lève 15 min plus tard ?','10 min ; elle manque l’autobus de 5 min','50 − 40 = 10 // 15 − 10 = 5']]},
{n:3,s:'Le calendrier',a:[
 ['Le 3 mars est un mardi. Quel jour est le 31 mars ?','Un mardi','31 − 3 = 28 // 28 ÷ 7 = 4'],
 ['Un robinet remplit un seau en 4 min. Combien de seaux en 1 heure ? Et en 1 h 30 ?','15 ; 22, et un seau à moitié plein','60 ÷ 4 = 15 // 90 ÷ 4 = 22,5'],
 ['Un gâteau cuit 50 min. On veut le sortir à 18 h 10. À quelle heure faut-il l’enfourner ?','17 h 20','18 h 10 − 10 min = 18 h, puis − 40 min = 17 h 20.']]}],
donnees:[
{n:1,s:'Lire un tableau',t:'Livres lus : Ali 6, Béa 9, Cam 4, Dina 11.',a:[
 ['Fais un diagramme à bandes. Qui a lu le plus ? Combien de livres en tout ?','Dina ; 30','6 + 9 + 4 + 11 = 30'],
 ['Combien de livres Cam doit-il lire pour rattraper Béa ?','5','9 − 4 = 5']]},
{n:2,s:'Le pictogramme',t:'Un dessin d’oiseau représente 4 oiseaux. Lundi : 3 dessins. Mardi : 5 dessins et demi. Mercredi : 2 dessins.',a:[
 ['Combien d’oiseaux chaque jour ?','12, 22 et 8','3 × 4 = 12 // 5 × 4 + 2 = 22 // 2 × 4 = 8'],
 ['Combien de dessins faut-il pour 30 oiseaux ?','7 et demi','7 × 4 + 2 = 30']]},
{n:3,s:'Ton enquête',a:[
 ['Pose une question à 10 personnes ou plus. Fais un tableau, un diagramme et écris trois phrases sur tes résultats.','Réponse personnelle','La somme des réponses doit égaler le nombre de personnes.','Exemple de question : « Quel est ton repas préféré ? » avec 4 choix.'],
 ['Écris une question que ton diagramme ne peut pas résoudre.','Exemple : « Pourquoi aiment-ils ce repas ? »','Un diagramme dit combien, pas pourquoi.']]}],
hasard:[
{n:1,s:'Certain, possible, impossible',t:'Un sac contient 5 billes vertes et 1 jaune.',a:[
 ['Écris un événement certain, un possible et un impossible.','Tirer une bille verte ou jaune ; tirer une jaune ; tirer une rouge','La jaune est possible, mais peu probable : 1 chance sur 6.']]},
{n:2,s:'Les sandwichs',t:'2 sortes de pain, 3 sortes de garniture.',a:[
 ['Combien de sandwichs différents peut-on faire ? Écris la liste.','6','2 × 3 = 6'],
 ['On ajoute le choix « avec ou sans tomate ». Combien maintenant ?','12','6 × 2 = 12']]},
{n:3,s:'Les chaussettes dans le noir',t:'Un tiroir contient 5 chaussettes noires et 5 blanches. Il fait noir.',a:[
 ['Combien de chaussettes faut-il prendre pour être certain d’avoir une paire de la même couleur ?','3','Avec 2, on peut avoir une noire et une blanche. La 3e est forcément pareille à l’une des deux.'],
 ['Et pour être certain d’avoir une paire noire ?','7','On peut d’abord tirer les 5 blanches. // 5 + 2 = 7']]}],
});
