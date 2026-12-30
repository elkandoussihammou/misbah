/* Maths, 1re secondaire : problèmes et défis, à résoudre sur papier. Voir DEF dans moteur.js. Énoncés écrits pour Misbah. */
DEF('maths-s1',{
puiss:[
{n:1,s:'Calculs à la suite',a:[
 ['3⁴ − 2⁵ + √144','61','81 − 32 + 12 = 61'],
 ['(7² − 13) ÷ √81','4','(49 − 13) ÷ 9 = 4'],
 ['10⁴ ÷ 5³ + 1²⁰','81','10000 ÷ 125 + 1 = 81']]},
{n:1,s:'Encadrer une racine',a:[
 ['Entre quels nombres entiers consécutifs se trouve √90 ? Justifie.','9 et 10','9² = 81 // 10² = 100'],
 ['Un carré a une aire de 200 cm². Son périmètre dépasse-t-il 56 cm ?','Oui, un peu','56 ÷ 4 = 14 // 14² = 196','200 > 196, donc le côté dépasse 14 cm.']]},
{n:2,s:'La rumeur',t:'Le jour 1, une personne connaît un secret et le dit à 3 amis. Le jour suivant, chacun des 3 le dit à 3 nouvelles personnes, et ainsi de suite.',a:[
 ['Combien de nouvelles personnes l’apprennent le jour 4 ?','81','3⁴ = 81'],
 ['Combien de personnes le connaissent en tout à la fin du jour 4 ?','121','1 + 3 + 9 + 27 + 81 = 121'],
 ['Quel jour dépasse-t-on 1 000 nouvelles personnes ?','Le jour 7','3⁶ = 729 // 3⁷ = 2187']]},
{n:3,s:'Carrés cachés',a:[
 ['Calcule 1 + 3, puis 1 + 3 + 5, puis 1 + 3 + 5 + 7. Que remarques-tu ?','4, 9, 16 : des carrés','La somme des n premiers nombres impairs est n².'],
 ['Prédis la somme des 25 premiers nombres impairs.','625','25² = 625'],
 ['Trouve le plus petit nombre entier par lequel il faut multiplier 72 pour obtenir un carré.','2','72 = 2³ × 3² // 72 × 2 = 144 // 12² = 144']]},
{n:3,s:'Pliages',t:'On plie une feuille en deux, puis encore en deux, etc.',a:[
 ['Combien de couches a-t-on après 6 plis ?','64','2⁶ = 64'],
 ['On perce un trou après 5 plis. Combien de trous verra-t-on en dépliant ?','32','2⁵ = 32'],
 ['Une feuille a 0,1 mm d’épaisseur. Quelle est l’épaisseur après 8 plis ?','25,6 mm','0,1 × 2⁸ = 25,6']]}],
divis:[
{n:1,s:'Décomposer',a:[
 ['Décompose 360 en facteurs premiers.','2³ × 3² × 5','360 = 36 × 10 // 2³ × 3² × 5 = 360'],
 ['Combien de diviseurs 360 a-t-il ?','24','On ajoute 1 à chaque exposant et on multiplie. // 4 × 3 × 2 = 24'],
 ['Sans diviser, dis si 5 418 est divisible par 2, 3, 4, 6 et 9.','Par 2, 3, 6 et 9, mais pas par 4','5 + 4 + 1 + 8 = 18','18 est un multiple de 9. Les deux derniers chiffres, 18, ne sont pas un multiple de 4.']]},
{n:2,s:'Le chiffre manquant',t:'Le nombre 7 ▢ 5 a un chiffre caché.',a:[
 ['Trouve toutes les possibilités pour qu’il soit divisible par 3.','0, 3, 6 et 9','7 + 5 = 12','12 + ▢ doit être un multiple de 3.'],
 ['Peut-il être divisible par 9 ? Par 2 ? Explique.','Par 9 si le chiffre est 6 ; jamais par 2','7 + 6 + 5 = 18','Il se termine par 5, donc il est impair.'],
 ['Lequel de ces nombres est aussi divisible par 25 ?','Aucun pour les multiples de 3','Il faudrait finir par 25 ou 75 : 725 et 775. // 7 + 2 + 5 = 14 // 7 + 7 + 5 = 19']]},
{n:3,s:'Les casiers',t:'Il y a 50 casiers fermés. L’élève 1 change l’état de tous les casiers. L’élève 2 change les casiers 2, 4, 6… L’élève 3 change 3, 6, 9… et ainsi de suite jusqu’à l’élève 50.',a:[
 ['Le casier 12 est-il ouvert à la fin ?','Non','Diviseurs de 12 : 1, 2, 3, 4, 6, 12. Il change 6 fois.','Un nombre pair de changements le laisse fermé.'],
 ['Quels casiers sont ouverts à la fin ? Pourquoi ?','1, 4, 9, 16, 25, 36 et 49','Seuls les carrés ont un nombre impair de diviseurs : un des diviseurs va avec lui-même.']]},
{n:3,s:'Premiers et preuves',a:[
 ['Trouve tous les nombres premiers entre 90 et 110.','97, 101, 103, 107 et 109','Teste les divisions par 2, 3, 5 et 7. // 91 = 7 × 13'],
 ['La somme de deux nombres premiers est 45. Trouve-les.','2 et 43','45 est impair : l’un des deux est pair, donc c’est 2. // 45 − 2 = 43'],
 ['Prouve que le produit de trois entiers consécutifs est toujours un multiple de 6.','Il contient un multiple de 2 et un multiple de 3.','Parmi trois entiers qui se suivent, au moins un est pair et exactement un est un multiple de 3.']]}],
pgcd:[
{n:1,s:'PGCD et PPCM',a:[
 ['Trouve le PGCD et le PPCM de 84 et 120.','12 et 840','84 = 2² × 3 × 7 // 120 = 2³ × 3 × 5 // 2² × 3 = 12 // 2³ × 3 × 5 × 7 = 840'],
 ['Vérifie que PGCD × PPCM = produit des deux nombres.','10 080 des deux côtés','12 × 840 = 10080 // 84 × 120 = 10080']]},
{n:2,s:'Les trois autobus',t:'Trois autobus partent ensemble du terminus à 6 h. Ils y repassent toutes les 12, 18 et 20 minutes.',a:[
 ['À quelle heure sont-ils ensemble de nouveau ?','À 9 h','PPCM(12, 18, 20) = 2² × 3² × 5 = 180'],
 ['Combien de fois se rencontrent-ils entre 6 h et minuit, départ compris, minuit compris ?','7 fois','18 h = 1080 min // 1080 ÷ 180 + 1 = 7']]},
{n:2,s:'Le carrelage',t:'On couvre un plancher de 4,2 m sur 3,6 m avec des tuiles carrées identiques, sans couper.',a:[
 ['Quel est le plus grand côté possible, en centimètres entiers ?','60 cm','420 = 60 × 7 // 360 = 60 × 6','PGCD(420, 360) = 60'],
 ['Combien de tuiles faut-il ?','42','7 × 6 = 42'],
 ['Une tuile coûte 6,50 $. Et si on prenait des tuiles de 30 cm à 1,75 $, serait-ce moins cher ?','Non : 273 $ contre 294 $','42 × 6,5 = 273 // 14 × 12 = 168 // 168 × 1,75 = 294']]},
{n:3,s:'Les élèves en rangs',t:'Quand on place les élèves d’une école en rangs de 5, de 6 ou de 7, il en reste toujours 1. Il y a entre 200 et 500 élèves.',a:[
 ['Combien y a-t-il d’élèves ?','211 ou 421','PPCM(5, 6, 7) = 5 × 6 × 7 = 210','210 + 1 = 211 // 420 + 1 = 421'],
 ['En rangs de 11, il en reste 2. Que peut-on conclure ?','211 élèves','211 = 11 × 19 + 2 // 421 = 11 × 38 + 3']]},
{n:3,s:'Trouver les nombres',t:'Deux nombres ont un PGCD de 6 et un PPCM de 180.',a:[
 ['Trouve toutes les paires possibles.','6 et 180 ; 12 et 90 ; 18 et 60 ; 30 et 36','Leur produit vaut 6 × 180 = 1080.','Écris-les 6a et 6b : a × b = 30, sans facteur commun. // 1 × 30 = 30 // 2 × 15 = 30 // 3 × 10 = 30 // 5 × 6 = 30'],
 ['Quelle paire a la plus petite somme ?','30 et 36','30 + 36 = 66']]}],
chaine:[
{n:1,s:'Dans le bon ordre',a:[
 ['48 ÷ (2 + 6) × 3 − 5','13','48 ÷ 8 × 3 − 5 = 13'],
 ['5 × (12 − 2³)² + 7','87','12 − 8 = 4 // 5 × 16 + 7 = 87'],
 ['{(18 + 6) ÷ 4/9 − 3 × 2}','2','24 ÷ 4 = 6 // 9 − 6 = 3 // 6 ÷ 3 = 2']]},
{n:2,s:'Une seule expression',t:'Une classe de 26 élèves va au zoo. L’entrée coûte 14 $, moins 3 $ de rabais par élève. L’autobus coûte 340 $ et la caisse de l’école paie la moitié du total.',a:[
 ['Écris une seule chaîne d’opérations pour la somme que la classe doit payer.','(26 × (14 − 3) + 340) ÷ 2','D’abord le prix par élève, puis le total, puis la moitié.'],
 ['Calcule-la, puis trouve la part de chaque élève, au cent près.','313 $ ; 12,04 $','(26 × 11 + 340) ÷ 2 = 313 // 313 ÷ 26 ≈ 12,04']]},
{n:3,s:'Les quatre 4',t:'Avec exactement quatre chiffres 4 et les opérations +, −, ×, ÷ et des parenthèses, écris chaque nombre de 0 à 6.',a:[
 ['','Exemples plus bas : plusieurs solutions sont possibles','4 + 4 − 4 − 4 = 0 // (4 + 4) ÷ (4 + 4) = 1 // 4 ÷ 4 + 4 ÷ 4 = 2 // (4 + 4 + 4) ÷ 4 = 3','(4 − 4) × 4 + 4 = 4 // (4 × 4 + 4) ÷ 4 = 5 // (4 + 4) ÷ 4 + 4 = 6']]},
{n:3,s:'Parenthèses mystères',t:'Ajoute des parenthèses pour que l’égalité soit vraie, si c’est nécessaire.',a:[
 ['6 + 4 × 5 − 2 = 18','6 + 4 × (5 − 2) = 18','6 + 12 = 18'],
 ['3 × 8 − 2² + 1 = 21','(3 × 8 − 2²) + 1 = 21 : aucune parenthèse n’est nécessaire','24 − 4 + 1 = 21'],
 ['24 ÷ 2 × 3 + 1 = 3','24 ÷ (2 × (3 + 1)) = 3','2 × 4 = 8 // 24 ÷ 8 = 3']]}],
relatifs:[
{n:1,s:'Ranger et placer',a:[
 ['Range dans l’ordre croissant : −7, 4, −12, 0, −3, 9, −15.','−15, −12, −7, −3, 0, 4, 9','Plus un nombre négatif est loin de 0, plus il est petit.'],
 ['Trouve tous les entiers entre −6 et 2 dont la distance à 0 est supérieure à 3.','−5 et −4','|−5| = 5 et |−4| = 4'],
 ['Quel nombre est à égale distance de −9 et de 5 ?','−2','Distance totale. // 5 + 9 = 14 // −9 + 7 = −2']]},
{n:2,s:'Le fuseau des températures',t:'À midi : Québec −11 °C, Rabat 17 °C, Moscou −18 °C, Oslo −4 °C, Le Caire 21 °C.',a:[
 ['Entre quelles villes l’écart est-il le plus grand ? Calcule-le.','Le Caire et Moscou : 39 °C','21 + 18 = 39'],
 ['La nuit, Québec perd 9 °C et Oslo 15 °C. Laquelle est la plus froide ?','Québec, à −20 °C, contre −19 °C','−11 − 9 = −20 // −4 − 15 = −19']]},
{n:3,s:'Toujours vrai ?',a:[
 ['Si a > b, alors l’opposé de a est plus petit que l’opposé de b.','Vrai','5 > 2 et −5 < −2. Prendre l’opposé renverse la droite numérique.'],
 ['Si la distance de a à 0 est plus grande que celle de b, alors a > b.','Faux','−8 est plus loin de 0 que 3, mais −8 < 3.'],
 ['Un nombre est toujours plus grand que son opposé.','Faux','−4 est plus petit que 4. Pour 0, ils sont égaux.']]}],
eadd:[
{n:1,s:'Additions en chaîne',a:[
 ['−15 + 23 − 8 + (−6) − (−10)','4','−15 + 23 − 8 − 6 + 10 = 4'],
 ['Trouve le terme manquant : −12 + ? = −31.','−19','−31 + 12 = −19'],
 ['Trouve le terme manquant : ? − (−9) = 4.','−5','4 − 9 = −5']]},
{n:2,s:'Le sous-marin',t:'Un sous-marin est à −85 m. Il monte de 40 m, descend de 62 m, puis monte de 25 m.',a:[
 ['À quelle profondeur est-il ?','−82 m','−85 + 40 − 62 + 25 = −82'],
 ['Il ne doit pas dépasser −110 m. L’a-t-il fait ?','Non : le plus bas était −107 m.','−85 + 40 = −45 // −45 − 62 = −107'],
 ['Un avion vole à 1 250 m juste au-dessus. Quelle distance les sépare ?','1 332 m','1250 + 82 = 1332']]},
{n:2,s:'Le carré magique',t:'Dans un carré magique, les lignes, les colonnes et les diagonales ont la même somme. Ligne 1 : −1, −6, 1. Au centre : −2.',a:[
 ['Trouve la somme et complète le carré.','Somme −6 ; ligne 2 : 0, −2, −4 ; ligne 3 : −5, 2, −3','−1 − 6 + 1 = −6','Diagonales. // −6 + 1 + 2 = −3 // −6 − 1 + 2 = −5','Colonnes. // −6 + 1 + 5 = 0 // −6 + 6 + 2 = 2 // −6 − 1 + 3 = −4']]},
{n:3,s:'Le jeu des cartes',t:'On tire des cartes numérotées de −5 à 5, une seule carte par nombre.',a:[
 ['Quelle est la somme de toutes les cartes ? Explique sans calculer.','0','Chaque nombre s’annule avec son opposé.'],
 ['Trouve la plus petite somme possible avec 4 cartes.','−14','−5 − 4 − 3 − 2 = −14'],
 ['Combien de façons y a-t-il d’obtenir une somme de −8 avec 2 cartes ? Et avec 3 cartes toutes négatives ?','1 et 2','−5 + (−3) = −8','−5 − 2 − 1 = −8 // −4 − 3 − 1 = −8']]}],
emul:[
{n:1,s:'Signes et calculs',a:[
 ['(−3) × (−4) × (−5)','−60','12 × (−5) = −60'],
 ['−56 ÷ 7 − (−2) × 6','4','−8 + 12 = 4'],
 ['(−2)⁴ + (−1)⁷ × 5','11','16 − 5 = 11']]},
{n:2,s:'Le congélateur',t:'La température d’un congélateur est de 20 °C au départ. Elle baisse de 4 °C toutes les 15 minutes.',a:[
 ['Quelle est-elle après 2 heures ?','−12 °C','120 ÷ 15 = 8 // 20 + 8 × (−4) = −12'],
 ['Quand atteint-elle −24 °C ?','Après 2 h 45 min','44 ÷ 4 = 11 // 11 × 15 = 165'],
 ['On ouvre la porte à −24 °C : elle monte de 3 °C par minute pendant 5 minutes. Combien de temps faut-il pour revenir à −24 °C, au même rythme de baisse ? Réponds en minutes.','56,25 minutes','3 × 5 = 15 // 15 ÷ 4 × 15 = 56,25']]},
{n:2,s:'Le concours',t:'Dans un concours de 25 questions, une bonne réponse vaut 4 points, une mauvaise −2 points et une absence de réponse 0.',a:[
 ['Karima a 17 bonnes réponses et 5 mauvaises. Quel est son score ?','58','17 × 4 + 5 × (−2) = 58'],
 ['Hugo a répondu à toutes les questions et a 40 points. Combien a-t-il de bonnes réponses ?','15','Chaque mauvaise réponse fait perdre 6 points par rapport au maximum de 100. // (100 − 40) ÷ 6 = 10 // 25 − 10 = 15'],
 ['Un score impair est-il possible ?','Non','4, −2 et 0 sont pairs : la somme est toujours paire.']]},
{n:3,s:'Deux entiers à trouver',a:[
 ['Le produit est −36 et la somme est 5.','9 et −4','9 × (−4) = −36 // 9 − 4 = 5'],
 ['Le produit est 48 et la somme est −14.','−6 et −8','(−6) × (−8) = 48 // −6 − 8 = −14'],
 ['Le produit de trois entiers différents est −6 et leur somme est 0.','1, 2 et −3','Un ou trois de ces nombres sont négatifs. La somme est 0, donc un seul est négatif.','1 × 2 × (−3) = −6 // 1 + 2 − 3 = 0']]}],
plan:[
{n:1,s:'Dessiner et mesurer',t:'Place A(−4, 3), B(5, 3), C(5, −2) et D(−4, −2).',l:7,a:[
 ['Quelle figure obtient-on ? Trouve son périmètre et son aire.','Un rectangle ; 28 unités ; 45 unités carrées','5 + 4 = 9 // 3 + 2 = 5 // 2 × (9 + 5) = 28 // 9 × 5 = 45'],
 ['Dans quel quadrant est chaque sommet ?','A : 2e ; B : 1er ; C : 4e ; D : 3e','On regarde les signes de x et de y.'],
 ['Trouve le centre du rectangle.','(0,5 ; 0,5)','(−4 + 5) ÷ 2 = 0,5 // (3 − 2) ÷ 2 = 0,5']]},
{n:2,s:'Le sommet manquant',t:'A(−3, −1), B(2, −1) et C(4, 3) sont trois sommets d’un parallélogramme.',a:[
 ['Trouve les trois positions possibles du quatrième sommet.','(−1, 3), (9, 3) et (−5, −5)','D = A + C − B. // −3 + 4 − 2 = −1 // −1 + 3 + 1 = 3','D = B + C − A. // 2 + 4 + 3 = 9 // −1 + 3 + 1 = 3','D = A + B − C. // −3 + 2 − 4 = −5 // −1 − 1 − 3 = −5'],
 ['Calcule l’aire du parallélogramme ABCD, avec D(−1, 3).','20 unités carrées','5 × 4 = 20']]},
{n:3,s:'Le robot',t:'Un robot part de (0, 0). Il avance de 1 vers la droite, 2 vers le haut, 3 vers la gauche, 4 vers le bas, 5 vers la droite, 6 vers le haut, et ainsi de suite.',a:[
 ['Où est-il après 4 déplacements ? Après 8 ?','(−2, −2) ; (−4, −4)','1 − 3 = −2 // 2 − 4 = −2','1 − 3 + 5 − 7 = −4 // 2 − 4 + 6 − 8 = −4'],
 ['Où est-il après 40 déplacements ?','(−20, −20)','Chaque groupe de 4 déplacements ajoute −2 à chaque coordonnée. // 10 × (−2) = −20'],
 ['Quelle distance totale a-t-il parcourue ?','820 unités','1 + 2 + … + 40 : 20 paires de 41. // 20 × 41 = 820']]}],
feq:[
{n:1,s:'Comparer et ranger',a:[
 ['Range {5/8}, {2/3}, {7/12} et {3/4} dans l’ordre croissant.','{7/12}, {5/8}, {2/3}, {3/4}','Dénominateur 24. // {5/8} = {15/24} // {2/3} = {16/24} // {7/12} = {14/24} // {3/4} = {18/24}'],
 ['Simplifie {126/180}.','{7/10}','PGCD = 18. // 126 ÷ 18 = 7 // 180 ÷ 18 = 10'],
 ['Trouve une fraction entre {3/5} et {2/3}.','Par exemple {19/30}','{3/5} = {18/30} // {2/3} = {20/30}']]},
{n:2,s:'Les deux équipes',t:'L’équipe A a gagné 14 matchs sur 21. L’équipe B a gagné 18 matchs sur 28.',a:[
 ['Laquelle a le meilleur résultat ?','A','{14/21} = {2/3} // {18/28} = {9/14}','{2/3} = {28/42} // {9/14} = {27/42}'],
 ['Combien de matchs de suite B doit-elle gagner pour dépasser {2/3} ?','3 matchs','Après 2 victoires. // {20/30} = {2/3}','Après 3 victoires, {21/31} est plus grand que {2/3}, car 3 × 21 = 63 et 2 × 31 = 62.']]},
{n:3,s:'La fraction mystère',a:[
 ['Une fraction est équivalente à {3/7} et la somme de ses termes est 80. Trouve-la.','{24/56}','3 + 7 = 10 // 80 ÷ 10 = 8 // 3 × 8 = 24 // 7 × 8 = 56'],
 ['Quel nombre faut-il ajouter au numérateur et au dénominateur de {5/11} pour obtenir {2/3} ?','7','L’écart entre les termes reste 6. Dans {12/18}, l’écart est 6. // 12 − 5 = 7 // 18 − 11 = 7'],
 ['On ajoute 1 aux deux termes d’une fraction positive plus petite que 1. La fraction augmente-t-elle ? Donne un exemple et explique.','Oui : {1/2} devient {2/3}.','La partie qui manque pour faire 1 a le même numérateur, mais un dénominateur plus grand : elle devient plus petite.']]}],
fadd:[
{n:1,s:'Additions et soustractions',a:[
 ['{5/6} + {3/8}','{29/24}','{20/24} + {9/24} = {29/24}'],
 ['4{1/3} − 1{3/4}','2{7/12}','{13/3} − {7/4} = {52/12} − {21/12} = {31/12}'],
 ['{7/10} − {1/4} + {2/5}','{17/20}','{14/20} − {5/20} + {8/20} = {17/20}']]},
{n:2,s:'La course à relais',t:'Une course fait 6 km. Le premier court 1{3/4} km, la deuxième 1{5/6} km et le troisième 1{1/2} km.',a:[
 ['Quelle distance reste-t-il à la quatrième ?','{11/12} km','{7/4} + {11/6} + {3/2} = {21/12} + {22/12} + {18/12} = {61/12} // {72/12} − {61/12} = {11/12}'],
 ['Qui a couru le plus ? De combien de plus que la quatrième ?','La deuxième, de {11/12} km','{22/12} − {11/12} = {11/12}']]},
{n:3,s:'Fractions en escalier',a:[
 ['Calcule {1/2} + {1/4} + {1/8} + {1/16}. Que manque-t-il pour faire 1 ?','{15/16} ; il manque {1/16}','{8/16} + {4/16} + {2/16} + {1/16} = {15/16}'],
 ['Prédis {1/2} + {1/4} + … + {1/1024}.','{1023/1024}','Il manque toujours la dernière fraction. // 1 − {1/1024} = {1023/1024}'],
 ['Écris {5/8} comme la somme de deux fractions de numérateur 1.','{1/2} + {1/8}','{4/8} + {1/8} = {5/8}']]}],
fmul:[
{n:1,s:'Multiplier et diviser',a:[
 ['{4/9} × {15/8}','{5/6}','{60/72} = {5/6}'],
 ['{7/12} ÷ {14/9}','{3/8}','{7/12} × {9/14} = {3/8}'],
 ['2{1/4} ÷ 1{1/2} × {2/3}','1','{9/4} × {2/3} × {2/3} = 1']]},
{n:2,s:'Le ruban',t:'Un ruban mesure 7{1/2} m. On le coupe en morceaux de {5/8} m.',a:[
 ['Combien de morceaux obtient-on ?','12','{15/2} × {8/5} = 12'],
 ['On utilise {3/4} des morceaux, puis {1/3} de ce qui reste. Combien de morceaux restent ?','2','{3/4} × 12 = 9 // 12 − 9 = 3 // 3 − 1 = 2']]},
{n:2,s:'Le reste du reste',t:'Dans une école, {3/5} des élèves mangent à la cafétéria. Parmi eux, {2/7} apportent leur repas.',a:[
 ['Quelle fraction de l’école mange à la cafétéria un repas acheté ?','{3/7}','{3/5} × {5/7} = {3/7}'],
 ['Il y a 90 repas apportés à la cafétéria. Combien d’élèves a l’école ?','525','{3/5} × {2/7} = {6/35} // 90 ÷ 6 × 35 = 525']]},
{n:3,s:'Plus grand ou plus petit ?',a:[
 ['On multiplie un nombre positif par une fraction. Quand le résultat est-il plus petit que le nombre ?','Quand la fraction est plus petite que 1','Prendre {3/4} de 20 donne 15. Prendre {5/4} de 20 donne 25.'],
 ['On divise 6 par {1/2}, puis par {1/3}, puis par {1/4}. Explique la régularité.','12, 18, 24','6 ÷ {1/n} : on compte combien de parts de {1/n} entrent dans 6. // 6 × 2 = 12 // 6 × 3 = 18 // 6 × 4 = 24'],
 ['Calcule {1/2} × {2/3} × {3/4} × … × {99/100}.','{1/100}','Chaque numérateur se simplifie avec le dénominateur précédent.']]}],
decim:[
{n:1,s:'Opérations avec des virgules',a:[
 ['12,6 × 0,45 + 3,08','8,75','12,6 × 0,45 = 5,67 // 5,67 + 3,08 = 8,75'],
 ['(20 − 7,25) ÷ 0,5','25,5','12,75 ÷ 0,5 = 25,5'],
 ['9,1 ÷ 2,6 − 1,2²','2,06','3,5 − 1,44 = 2,06']]},
{n:2,s:'L’épicerie',t:'Sofia achète 1,35 kg de pommes à 4,20 $ le kg, 2 pains à 3,79 $ et 0,8 kg de fromage à 18,50 $ le kg.',a:[
 ['Calcule le total.','28,05 $','1,35 × 4,2 = 5,67 // 2 × 3,79 = 7,58 // 0,8 × 18,5 = 14,8 // 5,67 + 7,58 + 14,8 = 28,05'],
 ['Elle paie avec deux billets de 20 $. Combien lui rend-on, si la caisse arrondit au 5 ¢ près ?','11,95 $','40 − 28,05 = 11,95'],
 ['Combien de grammes de pommes en moins pour un total sous 26 $ ? Arrondis au gramme.','Au moins 489 g de moins','28,05 − 26 = 2,05 // 2,05 ÷ 4,2 ≈ 0,488','Il faut dépasser 488,1 g : 489 g.']]},
{n:3,s:'Sans calculatrice',a:[
 ['Sachant que 37 × 48 = 1 776, trouve 3,7 × 0,48 et 17,76 ÷ 0,37.','1,776 et 48','On déplace la virgule. // 3,7 × 0,48 = 1,776 // 17,76 ÷ 0,37 = 48'],
 ['Trouve deux nombres décimaux non entiers dont le produit est 1.','Par exemple 0,8 et 1,25','0,8 × 1,25 = 1'],
 ['Un nombre multiplié par 0,2 donne le même résultat que divisé par 5. Est-ce toujours vrai ?','Oui','0,2 = {1/5}']]}],
formes:[
{n:1,s:'Passer d’une forme à l’autre',a:[
 ['Écris {7/8} en nombre décimal et en pourcentage.','0,875 ; 87,5 %','7 ÷ 8 = 0,875'],
 ['Écris 0,36 en fraction irréductible.','{9/25}','{36/100} = {9/25}'],
 ['Range : 0,62 ; {5/8} ; 61,5 % ; {3/5}.','{3/5} ; 61,5 % ; 0,62 ; {5/8}','{3/5} = 0,6 // {5/8} = 0,625']]},
{n:2,s:'Le sondage',t:'Dans une école, 0,35 des élèves préfèrent le soccer, {3/10} le basket, 20 % la natation, et les 54 autres d’autres sports.',a:[
 ['Combien d’élèves y a-t-il dans l’école ?','360','0,35 + 0,3 + 0,2 = 0,85 // 1 − 0,85 = 0,15 // 54 ÷ 0,15 = 360'],
 ['Combien préfèrent chaque sport ?','126, 108 et 72','0,35 × 360 = 126 // 0,3 × 360 = 108 // 0,2 × 360 = 72']]},
{n:3,s:'Décimales qui se répètent',a:[
 ['Calcule {1/9}, {2/9} et {5/9}. Prédis {8/9}.','0,111… ; 0,222… ; 0,555… ; 0,888…','Le chiffre répété est le numérateur.'],
 ['D’après la régularité, que vaut 0,999… ?','1','{9/9} = 1'],
 ['Sans diviser, dis si {7/40} a un nombre fini de décimales. Et {7/30} ?','{7/40} oui ; {7/30} non','40 = 2³ × 5 : seulement des 2 et des 5.','30 contient un facteur 3 qui ne se simplifie pas.']]}],
pct:[
{n:1,s:'Rabais et taxes',t:'Les taxes au Québec totalisent 14,975 %.',a:[
 ['Un chandail de 48 $ est à 25 % de rabais. Quel est le prix avant et après les taxes ?','36 $ ; 41,39 $','48 × 0,75 = 36 // 36 × 1,14975 ≈ 41,39'],
 ['Un livre de 20 $ n’a que la TPS de 5 %. Quel est son prix ?','21 $','20 × 1,05 = 21']]},
{n:2,s:'Le meilleur magasin',t:'Un vélo coûte 350 $ dans trois magasins. A : 20 % de rabais. B : 80 $ de rabais. C : 10 % de rabais, puis encore 10 %.',a:[
 ['Calcule chaque prix et choisis.','A : 280 $ ; B : 270 $ ; C : 283,50 $. Le meilleur est B.','350 × 0,8 = 280 // 350 − 80 = 270 // 350 × 0,9 × 0,9 = 283,5'],
 ['Pour quel prix de départ A et B seraient-ils égaux ?','400 $','80 ÷ 0,2 = 400']]},
{n:2,s:'Le groupe',t:'Dans un groupe de 32 élèves, 37,5 % portent des lunettes.',a:[
 ['Combien en portent ?','12','0,375 × 32 = 12'],
 ['Trois élèves sans lunettes arrivent. Quel est le nouveau pourcentage, au dixième ?','34,3 %','12 ÷ 35 ≈ 0,343'],
 ['Combien d’élèves avec des lunettes faut-il ajouter au groupe de départ pour atteindre 50 % ?','8','Sans lunettes : 20. Il en faut 20 avec. // 20 − 12 = 8']]},
{n:3,s:'Pourcentage de pourcentage',a:[
 ['Le côté d’un carré augmente de 10 %. De quel pourcentage l’aire augmente-t-elle ?','21 %','1,1 × 1,1 = 1,21'],
 ['30 % de 80 et 80 % de 30 : compare et explique.','C’est égal : 24.','0,3 × 80 = 24 // 0,8 × 30 = 24','L’ordre des facteurs ne change pas un produit.'],
 ['Un prix baisse de 50 %, puis augmente de 50 %. Quelle fraction du prix de départ a-t-on ?','{3/4}','0,5 × 1,5 = 0,75']]}],
suites:[
{n:1,s:'Continuer et expliquer',a:[
 ['Trouve les trois termes suivants : 5, 12, 19, 26, …','33, 40, 47','La raison est 7. // 26 + 7 = 33'],
 ['Trouve les termes manquants d’une suite arithmétique : 8, ?, ?, 29.','15 et 22','Trois pas pour ajouter 21. // (29 − 8) ÷ 3 = 7'],
 ['3, 6, 12, 24 est-elle arithmétique ?','Non','Les différences 3, 6 et 12 changent.']]},
{n:2,s:'Les gradins',t:'Dans une salle, la première rangée a 18 sièges, et chaque rangée a 3 sièges de plus que la précédente. Il y a 20 rangées.',a:[
 ['Combien de sièges a la dernière rangée ?','75','18 + 19 × 3 = 75'],
 ['Combien de sièges y a-t-il en tout ?','930','Regroupe la première et la dernière, etc. : 10 paires. // 10 × (18 + 75) = 930'],
 ['Une rangée a-t-elle exactement 50 sièges ?','Non','(50 − 18) ÷ 3 ≈ 10,67']]},
{n:3,s:'Deux suites qui se croisent',t:'Suite A : 4, 11, 18, 25, … Suite B : 3, 8, 13, 18, …',a:[
 ['Trouve les quatre premiers nombres communs aux deux suites.','18, 53, 88 et 123','Le premier commun est 18. Ensuite, on ajoute PPCM(7, 5). // 18 + 35 = 53 // 53 + 35 = 88 // 88 + 35 = 123'],
 ['1 000 est-il dans l’une des deux suites ?','Non','A : (1 000 − 4) ÷ 7 n’est pas entier. // 996 ÷ 7 ≈ 142,3','B : les termes finissent par 3 ou 8.']]}],
regle:[
{n:1,s:'Trouver la règle',a:[
 ['9, 13, 17, 21, … Trouve la règle et le 100e terme.','t = 4n + 5 ; 405','9 − 4 = 5 // 4 × 100 + 5 = 405'],
 ['50, 47, 44, 41, … Quel est le premier terme négatif ?','−1, au rang 18','t = −3n + 53 // −3 × 18 + 53 = −1 // −3 × 17 + 53 = 2'],
 ['Le 4e terme est 23 et le 9e est 58. Trouve la règle.','t = 7n − 5','(58 − 23) ÷ 5 = 7 // 23 − 7 × 4 = −5']]},
{n:2,s:'Les motifs de points',t:'Un motif en forme de croix a 5 points au rang 1, 9 points au rang 2 et 13 points au rang 3.',a:[
 ['Trouve la règle et relie chaque nombre au dessin.','p = 4n + 1','Chaque rang ajoute un point à chacune des 4 branches ; il y a 1 point au centre.'],
 ['Quel est le plus grand motif possible avec 150 points ?','Le rang 37, avec 149 points','(150 − 1) ÷ 4 = 37,25 // 4 × 37 + 1 = 149'],
 ['Combien de points faut-il pour construire les 10 premiers motifs ?','230','4 × 55 + 10 = 230','Car 1 + 2 + … + 10 = 55.']]},
{n:3,s:'Le cadre de tuiles',t:'On entoure un bassin carré de n sur n tuiles avec un cadre d’une tuile de large.',a:[
 ['Trouve de deux façons le nombre de tuiles du cadre.','4n + 4, ou (n + 2)² − n²','Quatre côtés de n tuiles et 4 coins.','Pour n = 5. // 4 × 5 + 4 = 24 // 7² − 5² = 24'],
 ['Quel bassin a un cadre de 100 tuiles ?','24 sur 24','4n = 96 // 96 ÷ 4 = 24'],
 ['Existe-t-il un cadre de 90 tuiles ?','Non','Le nombre de tuiles est un multiple de 4. // 90 ÷ 4 = 22,5']]}],
algebre:[
{n:1,s:'Traduire et calculer',a:[
 ['Écris : « le double de x, augmenté de 5 » ; « le quart de la différence entre x et 3 ».','2x + 5 ; {x − 3/4}','« Différence » indique une soustraction.'],
 ['Réduis 6x + 4 − 2x + 9.','4x + 13','6 − 2 = 4 // 4 + 9 = 13'],
 ['Calcule 3a² − 2b si a = −2 et b = 5.','2','3 × (−2)² − 2 × 5 = 2']]},
{n:2,s:'Le périmètre',t:'Un triangle a des côtés de (2x + 1), (3x) et (x + 7) cm.',a:[
 ['Écris son périmètre réduit.','6x + 8','2 + 3 + 1 = 6 // 1 + 7 = 8'],
 ['Calcule-le pour x = 4. Quelle sorte de triangle obtient-on ?','32 cm ; scalène','6 × 4 + 8 = 32','Côtés 9, 12 et 11.'],
 ['Pour quelle valeur de x le périmètre est-il de 50 cm ?','x = 7','6x = 42 // 42 ÷ 6 = 7']]},
{n:2,s:'Le prix d’une sortie',t:'Une sortie coûte 9 $ par personne plus 60 $ d’autobus. Il y a n personnes.',a:[
 ['Écris l’expression du coût total, puis du coût par personne.','9n + 60 ; {9n + 60/n}','On divise le total par n.'],
 ['Calcule les deux pour 12 et pour 30 personnes.','168 $, 14 $ chacun ; 330 $, 11 $ chacun','9 × 12 + 60 = 168 // 168 ÷ 12 = 14 // 9 × 30 + 60 = 330 // 330 ÷ 30 = 11'],
 ['Le coût par personne peut-il descendre à 9 $ ?','Non','Il reste toujours une part des 60 $ à payer.']]},
{n:3,s:'La pyramide de briques',t:'Dans une pyramide, chaque brique est la somme des deux briques en dessous. La base contient x, 5 et 2x.',a:[
 ['Trouve l’expression de la brique du sommet.','3x + 10','Deuxième rangée : x + 5 et 2x + 5. // x + 5 + 2x + 5'],
 ['Le sommet vaut 31. Trouve toute la pyramide.','x = 7 ; base 7, 5, 14 ; milieu 12, 19','3x = 21 // 7 + 5 = 12 // 5 + 14 = 19 // 12 + 19 = 31'],
 ['Où placer les trois nombres 3, 5 et 8 dans la base pour avoir le plus grand sommet ?','8 au milieu','Le nombre du milieu compte deux fois. // 3 + 2 × 8 + 5 = 24']]}],
angles:[
{n:1,s:'Trouver des mesures',a:[
 ['Deux angles complémentaires : l’un mesure 27°. Trouve l’autre et son supplément.','63° ; 117°','90 − 27 = 63 // 180 − 63 = 117'],
 ['Deux droites se coupent et forment un angle de 48°. Trouve les trois autres.','48°, 132° et 132°','180 − 48 = 132']]},
{n:2,s:'Des angles en x',a:[
 ['Deux angles supplémentaires mesurent (3x)° et (2x + 40)°. Trouve-les.','84° et 96°','5x + 40 = 180 // 5x = 140 // x = 28 // 3 × 28 = 84 // 2 × 28 + 40 = 96'],
 ['Un angle est le quadruple de son complément. Trouve-le.','72°','5 parts font 90°. // 90 ÷ 5 = 18 // 4 × 18 = 72'],
 ['Deux angles opposés par le sommet mesurent (5x − 10)° et (3x + 30)°. Trouve-les.','90°','2x = 40 // x = 20 // 5 × 20 − 10 = 90']]},
{n:3,s:'Les aiguilles',a:[
 ['Quel angle les aiguilles forment-elles à 4 h ? À 4 h 30 ?','120° ; 45°','360 ÷ 12 = 30 // 4 × 30 = 120','À 4 h 30, l’aiguille des heures a avancé de 15°. // 6 × 30 − (4 × 30 + 15) = 45'],
 ['À quel moment, entre 3 h et 4 h, les aiguilles sont-elles superposées, à la minute près ?','Vers 3 h 16','La grande avance de 6° par minute, la petite de 0,5°. // 90 ÷ (6 − 0,5) ≈ 16,4']]}],
triangles:[
{n:1,s:'Angles et sortes',a:[
 ['Un triangle isocèle a un angle au sommet de 40°. Trouve les deux autres.','70° chacun','(180 − 40) ÷ 2 = 70'],
 ['Un triangle isocèle a un angle de 100°. Est-ce l’angle du sommet ?','Oui','Deux angles de 100° dépasseraient déjà 180°.'],
 ['Peut-on construire un triangle de côtés 4, 7 et 12 cm ?','Non','4 + 7 = 11, et 11 < 12.']]},
{n:2,s:'Trois angles en rapport',a:[
 ['Les angles d’un triangle sont x, 2x et 3x. Trouve-les et classe le triangle.','30°, 60° et 90° ; rectangle','6x = 180 // 180 ÷ 6 = 30'],
 ['Un angle mesure 20° de plus que le deuxième, et le troisième est le double du deuxième.','40°, 60° et 80°','x + x + 20 + 2x = 180 // 4x = 160 // 160 ÷ 4 = 40']]},
{n:2,s:'Construire',t:'Construis un triangle ABC avec AB = 7 cm, un angle de 50° en A et un angle de 60° en B.',l:7,a:[
 ['Décris les étapes et trouve l’angle C sans mesurer.','70°','Trace AB, puis les deux angles avec le rapporteur : C est à l’intersection. // 180 − 50 − 60 = 70'],
 ['Quel est le plus long côté ? Pourquoi ?','AB','Il est opposé au plus grand angle, 70°.']]},
{n:3,s:'Combien de triangles ?',a:[
 ['Les côtés d’un triangle sont des entiers et le périmètre est de 12 cm. Trouve tous les triangles.','(2, 5, 5), (3, 4, 5) et (4, 4, 4)','Le plus grand côté est plus petit que 6, la moitié du périmètre.'],
 ['Deux côtés mesurent 5 et 9 cm. Combien de longueurs entières sont possibles pour le troisième ?','9','Plus de 4 et moins de 14 : de 5 à 13. // 13 − 5 + 1 = 9']]}],
droites:[
{n:1,s:'Reconnaître la droite',t:'Pour chaque description, nomme la droite et fais un schéma.',a:[
 ['Elle passe par un sommet et par le milieu du côté opposé.','Médiane','Marque les deux parties égales du côté.'],
 ['Elle est perpendiculaire à un côté et passe par son milieu.','Médiatrice','Elle ne passe pas toujours par un sommet.'],
 ['Elle partage un angle en deux angles égaux.','Bissectrice','Marque les deux angles égaux.'],
 ['Elle part d’un sommet et est perpendiculaire au côté opposé.','Hauteur','Elle peut tomber à l’extérieur du triangle si un angle est obtus.']]},
{n:2,s:'Le puits du village',t:'Trois maisons A, B et C ne sont pas alignées. On veut creuser un puits à égale distance des trois.',a:[
 ['Comment trouver l’endroit ? Justifie.','À l’intersection des médiatrices','Tous les points de la médiatrice de AB sont à égale distance de A et de B. Même chose pour BC.'],
 ['Où est le puits si le triangle est rectangle ?','Au milieu de l’hypoténuse','On peut le vérifier en construisant un triangle rectangle.']]},
{n:3,s:'Les bissectrices',t:'Dans un triangle ABC, l’angle A mesure 80°. Les bissectrices des angles B et C se coupent en I.',a:[
 ['Trouve l’angle BIC.','130°','B + C = 100°, donc leurs moitiés font 50°. // (180 − 80) ÷ 2 = 50 // 180 − 50 = 130'],
 ['Montre que, en général, l’angle BIC vaut 90° + {A/2}.','180 − {180 − A/2} = 90 + {A/2}','Moitié de B plus moitié de C : {180 − A/2} = 90 − {A/2}. // 180 − (90 − {A/2})']]}],
quadri:[
{n:1,s:'Qui suis-je ?',a:[
 ['J’ai quatre côtés égaux et mes diagonales sont de la même longueur.','Carré','Quatre côtés égaux : losange. Des diagonales égales : rectangle. Les deux ensemble : carré.'],
 ['J’ai exactement une paire de côtés parallèles.','Trapèze','Avec deux paires, ce serait un parallélogramme.'],
 ['Mes diagonales se coupent en leur milieu, à angle droit, et sont de longueurs différentes.','Losange (non carré)','Des diagonales égales donneraient un carré.']]},
{n:2,s:'Les angles manquants',a:[
 ['Un parallélogramme a un angle de 68°. Trouve les autres.','68°, 112° et 112°','180 − 68 = 112'],
 ['Un trapèze isocèle a un angle de 105°. Trouve les autres.','105°, 75° et 75°','180 − 105 = 75'],
 ['Un quadrilatère a des angles de x, x + 10, x + 20 et x + 30. Trouve-les.','75°, 85°, 95° et 105°','4x + 60 = 360 // 300 ÷ 4 = 75']]},
{n:3,s:'Toujours, parfois, jamais',a:[
 ['Un rectangle est un carré.','Parfois','Seulement si ses côtés sont égaux.'],
 ['Un carré est un losange.','Toujours','Ses quatre côtés sont égaux.'],
 ['Un trapèze a trois angles droits.','Jamais, si on demande exactement une paire de côtés parallèles','Avec trois angles droits, le quatrième vaut 90° : c’est un rectangle. // 360 − 3 × 90 = 90'],
 ['Un quadrilatère a quatre angles aigus.','Jamais','La somme serait inférieure à 360°.']]}],
perim:[
{n:1,s:'Mesure manquante',a:[
 ['Un rectangle a un périmètre de 58 cm et une longueur de 18 cm. Trouve sa largeur.','11 cm','58 ÷ 2 − 18 = 11'],
 ['Un triangle isocèle a un périmètre de 34 cm et une base de 10 cm. Trouve les côtés égaux.','12 cm','(34 − 10) ÷ 2 = 12'],
 ['Un hexagone régulier et un carré ont le même périmètre. L’hexagone a un côté de 6 cm. Trouve le côté du carré.','9 cm','6 × 6 ÷ 4 = 9']]},
{n:2,s:'La clôture du potager',t:'Un potager rectangulaire mesure 14 m sur 9 m. On met un piquet tous les 2 m, et à chaque coin si c’est possible.',a:[
 ['Combien de piquets faut-il pour le tour ?','23','2 × (14 + 9) = 46 // 46 ÷ 2 = 23'],
 ['Y a-t-il un piquet à chaque coin ?','Non','9 n’est pas un multiple de 2 : après 14 m, 23 m et 37 m, seuls 14 m et le départ tombent sur un piquet.'],
 ['Quel plus grand écart entier permettrait un piquet à chaque coin ?','1 m','PGCD(14, 9) = 1']]},
{n:3,s:'La figure en escalier',t:'Un escalier a 5 marches. Chaque marche a 20 cm de haut et 30 cm de profond. On regarde l’escalier de côté.',a:[
 ['Trouve le périmètre de cette figure.','500 cm','Les parties horizontales font la même longueur que la base, les verticales la même que la hauteur. // 2 × (5 × 30 + 5 × 20) = 500'],
 ['On double le nombre de marches, avec des marches deux fois plus petites. Que devient le périmètre ?','Il ne change pas.','La base et la hauteur totales sont les mêmes. // 10 × 15 = 150 // 10 × 10 = 100']]}],
transfo:[
{n:1,s:'Trois transformations',t:'Le triangle A(1, 1), B(4, 1), C(1, 3) est donné.',l:6,a:[
 ['Trouve son image par la translation de 5 vers la gauche et de 2 vers le bas.','A’(−4, −1), B’(−1, −1), C’(−4, 1)','On enlève 5 aux abscisses et 2 aux ordonnées.'],
 ['Trouve son image par la réflexion par rapport à l’axe des y.','(−1, 1), (−4, 1), (−1, 3)','L’abscisse change de signe.'],
 ['Trouve son image par la rotation de 90° dans le sens contraire des aiguilles d’une montre, autour de l’origine.','(−1, 1), (−1, 4), (−3, 1)','(x, y) devient (−y, x).']]},
{n:2,s:'Deux réflexions de suite',t:'On applique à P(3, 2) une réflexion par rapport à l’axe des x, puis par rapport à l’axe des y.',a:[
 ['Où arrive-t-il ?','(−3, −2)','(3, 2) devient (3, −2), puis (−3, −2).'],
 ['Quelle seule transformation donne le même résultat ?','Une rotation de 180° autour de l’origine','Les deux coordonnées changent de signe.'],
 ['L’ordre des deux réflexions compte-t-il ici ?','Non','On obtient (−3, −2) dans les deux cas.']]},
{n:3,s:'Le billard',t:'Une bille est en A(2, 3) et doit toucher la bande, l’axe des x, avant d’arriver en B(10, 5).',i:'Remplace B par son reflet B’ de l’autre côté de la bande.',a:[
 ['Trouve le point de la bande à viser.','(5, 0)','B’(10, −5). De A à B’, on avance de 8 et on descend de 8.','Pour descendre de 3, on avance de 3. // 2 + 3 = 5'],
 ['Quelles sont les propriétés conservées par une réflexion ?','Longueurs, angles et aires ; l’orientation est inversée.','C’est pourquoi le trajet A, bande, B a la même longueur que le segment AB’.']]}],
unites:[
{n:1,s:'Convertir',a:[
 ['3,45 km en mètres ; 270 mm en mètres ; 0,08 m en millimètres','3 450 m ; 0,27 m ; 80 mm','3,45 × 1000 = 3450 // 270 ÷ 1000 = 0,27 // 0,08 × 1000 = 80'],
 ['7 385 secondes en heures, minutes et secondes','2 h 3 min 5 s','2 × 3600 = 7200 // 7385 − 7200 = 185 // 3 × 60 + 5 = 185'],
 ['4,3 heures en heures et minutes','4 h 18 min','0,3 × 60 = 18']]},
{n:2,s:'Le voyage',t:'Un avion part de Montréal à 21 h 40 et arrive à Casablanca à 9 h 25, heure locale, le lendemain. À Casablanca, il est 5 heures de plus.',a:[
 ['Quelle est la durée du vol ?','6 h 45 min','L’arrivée est à 4 h 25, heure de Montréal.','De 21 h 40 à minuit : 2 h 20 min. Puis 4 h 25 min.'],
 ['La distance est de 5 700 km. Quelle est la vitesse moyenne, à l’unité près ?','Environ 844 km/h','5700 ÷ 6,75 ≈ 844'],
 ['Au retour, le vent rallonge le vol de 50 minutes. Il part à 12 h 30, heure de Casablanca. À quelle heure arrive-t-il à Montréal ?','15 h 05','6 h 45 min + 50 min = 7 h 35 min. Il arrive à 20 h 05, heure de Casablanca. On enlève 5 h.']]},
{n:3,s:'Mesurer l’impossible',a:[
 ['Une pile de 500 feuilles a une épaisseur de 5,2 cm. Quelle est l’épaisseur d’une feuille, en millimètres ?','0,104 mm','52 ÷ 500 = 0,104'],
 ['Combien de jours font un million de secondes, au dixième ?','Environ 11,6 jours','1000000 ÷ 86400 ≈ 11,6'],
 ['Un robinet perd une goutte de 0,25 mL chaque seconde. Combien de litres perd-il par jour ?','21,6 L','0,25 × 86400 ÷ 1000 = 21,6']]}],
voc:[
{n:1,s:'Organiser une étude',t:'On veut connaître le temps d’écran des élèves d’une école de 900 élèves.',a:[
 ['Nomme la population, propose un échantillon et le caractère étudié.','Les 900 élèves ; par exemple 90 élèves tirés au hasard ; le temps d’écran','Le caractère est quantitatif continu : on le mesure.'],
 ['Pourquoi interroger seulement le club de jeux vidéo serait-il une erreur ?','L’échantillon ne représente pas l’école.','Ses membres passent sans doute plus de temps devant un écran.'],
 ['Écris une question claire pour le sondage.','Par exemple : « Hier, combien de minutes as-tu passées devant un écran pour tes loisirs ? »','Elle précise la période, l’unité et l’activité.']]},
{n:2,s:'Estimer à partir d’un échantillon',t:'Sur 80 élèves tirés au hasard dans une école de 1 200 élèves, 34 veulent un nouveau logo.',a:[
 ['Estime le nombre d’élèves qui le veulent dans l’école.','510','34 ÷ 80 × 1200 = 510'],
 ['Peut-on affirmer que la majorité refuse ?','C’est probable, mais pas certain.','34 ÷ 80 = 0,425','Un autre échantillon donnerait un résultat un peu différent.']]},
{n:3,s:'Mène ton enquête',t:'Choisis une question qui t’intéresse et réponds avec de vraies données.',l:10,a:[
 ['Prépare un plan : question, population, échantillon, façon de recueillir les données, tableau, diagramme et conclusion.','Exemple : « Combien de livres les élèves de ma classe ont-ils lus ce mois-ci ? »','Population : la classe. On interroge tout le monde : c’est un recensement.','Tableau : nombre de livres et effectif. Diagramme à bandes, car les données sont des nombres entiers.','Conclusion : moyenne, étendue et une phrase qui répond à la question.']]}],
diag:[
{n:1,s:'Choisir un diagramme',a:[
 ['Pour chaque situation, choisis le meilleur diagramme : la température pendant une journée ; les saveurs préférées ; la part de chaque dépense dans un budget.','Ligne brisée ; bandes ; circulaire','Une évolution dans le temps ; des catégories à comparer ; des parties d’un tout.']]},
{n:2,s:'Lire une ligne brisée',t:'Ventes d’un café, en dizaines de tasses : lundi 12, mardi 15, mercredi 9, jeudi 18, vendredi 24.',v:V.graphe([{p:[[1,12],[2,15],[3,9],[4,18],[5,24]]},{pt:[1,12]},{pt:[2,15]},{pt:[3,9]},{pt:[4,18]},{pt:[5,24]}],{x:[0,6],y:[0,28],py:4,nx:'jour',ny:'dizaines',h:270}),a:[
 ['Entre quels jours la hausse est-elle la plus forte, en nombre de tasses ? en pourcentage ?','Mercredi à jeudi, dans les deux cas : 90 tasses, soit 100 %','18 − 9 = 9 // 9 ÷ 9 = 1','De jeudi à vendredi : 60 tasses, soit environ 33 %. // 6 ÷ 18 ≈ 0,33'],
 ['Calcule la moyenne par jour.','156 tasses','(12 + 15 + 9 + 18 + 24) ÷ 5 = 15,6 // 15,6 × 10 = 156'],
 ['Combien de tasses faut-il vendre samedi pour une moyenne de 180 sur six jours ?','300','6 × 180 − 780 = 300']]},
{n:3,s:'Le tableau à compléter',t:'Dans un camp de 150 jeunes, il y a 80 filles. 65 jeunes font du canot. 30 garçons font du canot.',a:[
 ['Fais un tableau à double entrée et trouve le nombre de filles qui ne font pas de canot.','45','Filles en canot. // 65 − 30 = 35 // 80 − 35 = 45'],
 ['Combien de garçons ne font pas de canot ?','40','150 − 80 = 70 // 70 − 30 = 40'],
 ['Qui aime le plus le canot, en proportion : les filles ou les garçons ?','Les filles, de peu : 43,75 % contre 42,9 %','35 ÷ 80 = 0,4375 // 30 ÷ 70 ≈ 0,429']]}],
moy:[
{n:1,s:'Calculer et interpréter',a:[
 ['Trouve la moyenne et l’étendue de 14, 9, 21, 16, 10.','14 ; 12','(14 + 9 + 21 + 16 + 10) ÷ 5 = 14 // 21 − 9 = 12'],
 ['Quatre nombres ont une moyenne de 12. Trois d’entre eux sont 7, 15 et 10. Trouve le quatrième.','16','4 × 12 − 7 − 15 − 10 = 16']]},
{n:2,s:'La moyenne de Mia',t:'Mia a obtenu 72, 85, 78 et 65 à quatre tests.',a:[
 ['Quelle est sa moyenne ?','75','(72 + 85 + 78 + 65) ÷ 4 = 75'],
 ['Quelle note lui faut-il au cinquième pour une moyenne de 78 ?','90','5 × 78 − 300 = 90'],
 ['Son enseignante enlève la plus mauvaise des quatre notes. Quelle est la moyenne, au dixième ?','78,3','(72 + 85 + 78) ÷ 3 ≈ 78,3']]},
{n:3,s:'Créer des données',a:[
 ['Trouve cinq nombres entiers différents dont la moyenne est 10 et l’étendue 12.','Par exemple 4, 8, 10, 12, 16','4 + 8 + 10 + 12 + 16 = 50 // 16 − 4 = 12'],
 ['La moyenne de 6 nombres est 9. On enlève un nombre et la moyenne devient 8. Quel nombre a-t-on enlevé ?','14','6 × 9 − 5 × 8 = 14'],
 ['On ajoute 3 à chaque donnée d’une série. Que deviennent la moyenne et l’étendue ?','Moyenne + 3 ; étendue inchangée','Le minimum et le maximum augmentent tous les deux de 3.']]}],
denomb:[
{n:1,s:'Arbres et multiplication',a:[
 ['On a 4 chandails, 3 pantalons et 2 paires de souliers. Combien de tenues ?','24','4 × 3 × 2 = 24'],
 ['On lance une pièce trois fois. Écris tous les résultats.','8 : PPP, PPF, PFP, PFF, FPP, FPF, FFP, FFF','2 × 2 × 2 = 8']]},
{n:2,s:'Les nombres à trois chiffres',t:'On forme des nombres de trois chiffres avec 1, 2, 5, 6 et 8.',a:[
 ['Combien peut-on en former si les chiffres peuvent se répéter ? Et sans répétition ?','125 et 60','5 × 5 × 5 = 125 // 5 × 4 × 3 = 60'],
 ['Sans répétition, combien sont pairs ?','36','Dernier chiffre : 2, 6 ou 8. // 3 × 4 × 3 = 36']]},
{n:3,s:'Les chemins',t:'Dans une ville quadrillée, on va du coin (0, 0) au coin (3, 2) en avançant seulement vers la droite ou vers le haut.',a:[
 ['Combien de chemins différents y a-t-il ?','10','À chaque coin, écris le nombre de chemins : c’est la somme du coin de gauche et du coin du bas.','Première rangée : 1, 1, 1, 1. Deuxième : 1, 2, 3, 4. Troisième : 1, 3, 6, 10.'],
 ['Combien passent par le coin (1, 1) ?','6','De (0, 0) à (1, 1) : 2 chemins. De (1, 1) à (3, 2) : 3 chemins. // 2 × 3 = 6']]}],
proba:[
{n:1,s:'Probabilités simples',a:[
 ['On tire une lettre du mot MATHEMATIQUE. Trouve P(A), P(voyelle) et P(Z).','{1/6} ; {1/2} ; 0','12 lettres, dont 2 A. Voyelles : A, E, A, I, U, E. // {2/12} = {1/6} // {6/12} = {1/2}'],
 ['P(pluie) = 0,35. Trouve P(pas de pluie).','0,65','1 − 0,35 = 0,65']]},
{n:2,s:'Théorie et expérience',t:'On lance un dé 60 fois et on obtient 14 fois le 6.',a:[
 ['Compare la fréquence obtenue avec la probabilité théorique.','Environ 0,233 contre 0,167','14 ÷ 60 ≈ 0,233 // 1 ÷ 6 ≈ 0,167'],
 ['Le dé est-il truqué ?','On ne peut pas conclure avec 60 lancers.','On attend environ 10 fois, mais un écart de 4 arrive souvent. Il faut beaucoup plus de lancers.'],
 ['Sur 6 000 lancers, on obtient 1 390 fois le 6. Et maintenant ?','Le dé est probablement truqué.','6000 ÷ 6 = 1000 // 1390 ÷ 6000 ≈ 0,232','Plus on lance, plus la fréquence devrait se rapprocher de 0,167.']]},
{n:3,s:'Le jeu des trois roues',t:'Roue A : elle donne toujours 3. Roue B : 2 avec une probabilité de {2/3}, 6 avec {1/3}. Le plus grand nombre gagne.',a:[
 ['Quelle roue choisir, A ou B ?','A','A gagne quand B donne 2 : {2/3} du temps.'],
 ['Roue C : 5 avec une probabilité de {1/2}, 1 avec {1/2}. Compare B et C.','B gagne avec une probabilité de {2/3}.','B donne 6 : B gagne toujours. // {1/3}','B donne 2 : B gagne si C donne 1. // {2/3} × {1/2} = {1/3} // {1/3} + {1/3} = {2/3}'],
 ['Compare A et C.','C’est égal : {1/2} chacune.','C gagne avec 5, A gagne quand C donne 1.']]}],
});
