/* Maths, 4e secondaire : problèmes et défis, à résoudre sur papier. Voir DEF dans moteur.js. Énoncés écrits pour Misbah. */
DEF('maths-s4',{
double:[
{n:1,s:'Six expressions à factoriser',t:'Factorise complètement chaque expression. Vérifie en développant.',a:[
 ['12x³ − 18x²','6x²(2x − 3)','PGCD(12, 18) = 6 et la plus petite puissance de x est x². // 12x³ ÷ 6x² = 2x // 18x² ÷ 6x² = 3'],
 ['x² + 7x − 3x − 21','(x + 7)(x − 3)','Regroupe deux par deux. // x(x + 7) − 3(x + 7)','La parenthèse (x + 7) est commune.'],
 ['25x² − 49y²','(5x + 7y)(5x − 7y)','25x² est le carré de 5x et 49y² est le carré de 7y. C’est une différence de carrés.'],
 ['6x³ − 54x','6x(x + 3)(x − 3)','Facteur commun d’abord. // 6x(x² − 9)','x² − 9 est une différence de carrés.'],
 ['2x³ + 5x² − 8x − 20','(2x + 5)(x + 2)(x − 2)','Regroupe. // x²(2x + 5) − 4(2x + 5) // (2x + 5)(x² − 4)','x² − 4 se factorise encore.'],
 ['x⁴ − 81','(x² + 9)(x + 3)(x − 3)','x⁴ est le carré de x² et 81 est le carré de 9. // (x² + 9)(x² − 9)','x² + 9 est une somme de carrés : elle ne se factorise pas.']]},
{n:1,s:'Trouver l’erreur',t:'Un élève a écrit : 8x² − 50 = (4x + 25)(2x − 2).',a:[
 ['Montre, avec x = 1, que sa réponse est fausse.','Les deux expressions donnent −42 et 0 : elles ne sont pas égales.','Expression de départ. // 8 × 1² − 50 = −42','Réponse de l’élève. // (4 × 1 + 25) × (2 × 1 − 2) = 0'],
 ['Donne la bonne factorisation.','2(2x + 5)(2x − 5)','Facteur commun 2. // 2(4x² − 25)','4x² est le carré de 2x et 25 est le carré de 5.'],
 ['Vérifie ta réponse avec x = 3.','On obtient 22 des deux façons.','Départ. // 8 × 3² − 50 = 22','Factorisée. // 2 × (2 × 3 + 5) × (2 × 3 − 5) = 22']]},
{n:2,s:'Le cadre de la photo',t:'Une photo carrée de côté y cm est placée au centre d’un carton carré de côté x cm. Le carton visible autour de la photo est peint en doré.',a:[
 ['Écris l’aire de la partie dorée, puis factorise-la.','x² − y² = (x + y)(x − y)','On enlève l’aire de la photo à l’aire du carton. // x² − y²'],
 ['Calcule cette aire de tête si x = 53 et y = 47.','600 cm²','Utilise la forme factorisée. // (53 + 47) × (53 − 47) = 600'],
 ['L’aire dorée est de 480 cm² et le carton mesure 8 cm de plus que la photo. Trouve x et y.','x = 34 et y = 26','x − y = 8, donc on peut trouver la somme. // x + y = 480 ÷ 8 = 60','Additionne les deux équations. // 2x = 68 // x = 34','Il reste y. // y = 60 − 34 = 26','Vérification. // 34² − 26² = 480']]},
{n:2,s:'Les dimensions du terrain',t:'L’aire d’un terrain rectangulaire est de 6x² + 15x + 4x + 10 mètres carrés.',i:'Regroupe les termes deux par deux : chaque facteur est une dimension.',a:[
 ['Trouve deux expressions pour ses dimensions.','(2x + 5) m et (3x + 2) m','Regroupe. // 3x(2x + 5) + 2(2x + 5) // (2x + 5)(3x + 2)'],
 ['Écris son périmètre sous forme réduite.','(10x + 14) m','Double de la somme des dimensions. // 2(2x + 5 + 3x + 2) // 2(5x + 7) // 10x + 14'],
 ['Le périmètre est de 94 m. Calcule l’aire réelle.','546 m²','Trouve x. // 10x + 14 = 94 // x = 8','Dimensions. // 2 × 8 + 5 = 21 // 3 × 8 + 2 = 26','Aire. // 21 × 26 = 546'] ]},
{n:2,s:'La boîte sans calculatrice',t:'Un prisme droit a une base carrée de côté 2x cm et une hauteur de (x + 5) cm. On retire de l’intérieur un prisme à base carrée de côté 6 cm et de même hauteur.',a:[
 ['Écris le volume du solide percé.','4x²(x + 5) − 36(x + 5)','Volume du grand prisme. // (2x)² × (x + 5) = 4x²(x + 5)','Volume du trou. // 6² × (x + 5) = 36(x + 5)'],
 ['Factorise complètement ce volume.','4(x + 5)(x + 3)(x − 3)','(x + 5) est commun. // (x + 5)(4x² − 36)','4 est commun dans la deuxième parenthèse. // 4(x + 5)(x² − 9)'],
 ['Pour quelles valeurs de x ce solide existe-t-il ? Explique.','x > 3','Le côté du grand carré doit dépasser celui du trou. // 2x > 6 // x > 3','C’est aussi la condition pour que le facteur x − 3 soit positif.'],
 ['Calcule le volume si x = 7.','1 920 cm³','Remplace x dans la forme factorisée. // 4 × (7 + 5) × (7 + 3) × (7 − 3) = 1920']]},
{n:3,s:'Une propriété des nombres impairs',t:'On choisit deux nombres impairs consécutifs, on les élève au carré et on soustrait le plus petit carré du plus grand. Par exemple : 9² − 7² = 32.',i:'Deux nombres impairs consécutifs s’écrivent 2n − 1 et 2n + 1.',a:[
 ['Fais deux autres essais. Quelle conjecture peux-tu écrire ?','Le résultat est toujours un multiple de 8.','Par exemple. // 5² − 3² = 16 // 13² − 11² = 48'],
 ['Prouve ta conjecture avec la différence de carrés.','(2n + 1)² − (2n − 1)² = 8n, un multiple de 8.','Applique a² − b² = (a + b)(a − b). // (2n + 1 + 2n − 1)(2n + 1 − 2n + 1) // 4n × 2 = 8n','n est un entier, donc 8n est un multiple de 8.'],
 ['Trouve les deux nombres impairs consécutifs dont la différence des carrés est 200.','49 et 51','8n = 200 // n = 25','2n − 1 et 2n + 1 valent 49 et 51. // 51² − 49² = 200']]},
{n:3,s:'Le grand calcul',t:'Calcule sans calculatrice et sans faire de longues multiplications. Montre chaque étape.',a:[
 ['2027² − 2026²','4 053','Différence de carrés. // (2027 + 2026) × (2027 − 2026) = 4053'],
 ['10² − 9² + 8² − 7² + 6² − 5² + 4² − 3² + 2² − 1²','55','Chaque paire se factorise, et la différence vaut toujours 1. // 10² − 9² = 10 + 9','On additionne donc tous les nombres de 1 à 10. // 19 + 15 + 11 + 7 + 3 = 55'],
 ['(1 − {1/4})(1 − {1/9})(1 − {1/16})(1 − {1/25})','{3/5}','Chaque facteur est une différence de carrés. // 1 − {1/4} = (1 − {1/2})(1 + {1/2}) = {1/2} × {3/2}','Écris tous les facteurs. // {1/2} × {3/2} × {2/3} × {4/3} × {3/4} × {5/4} × {4/5} × {6/5}','Presque tout se simplifie : il reste le premier et le dernier facteur. // {1/2} × {6/5} = {3/5}']]},
{n:3,s:'Combien de solutions entières ?',t:'On cherche tous les couples de nombres entiers positifs (x, y) qui vérifient x² − y² = 45.',i:'Écris 45 comme un produit de deux facteurs : le plus petit est x − y et le plus grand est x + y.',a:[
 ['Trouve tous les couples et explique pourquoi il n’y en a pas d’autres.','(23, 22), (9, 6) et (7, 2)','Factorise. // (x + y)(x − y) = 45','Les seules façons d’écrire 45 comme produit de deux entiers positifs sont : // 45 × 1 = 45 // 15 × 3 = 45 // 9 × 5 = 45','Premier cas : x + y = 45 et x − y = 1. // x = 46 ÷ 2 = 23 // y = 22','Deuxième cas : x + y = 15 et x − y = 3. // x = 18 ÷ 2 = 9 // y = 6','Troisième cas : x + y = 9 et x − y = 5. // x = 14 ÷ 2 = 7 // y = 2','Il n’y a pas d’autre paire de facteurs, donc pas d’autre couple.']]}],
trinome:[
{n:1,s:'Six trinômes à factoriser',t:'Factorise chaque trinôme.',a:[
 ['x² + 11x + 24','(x + 3)(x + 8)','Deux nombres de somme 11 et de produit 24. // 3 + 8 = 11 // 3 × 8 = 24'],
 ['x² − 2x − 35','(x − 7)(x + 5)','Somme −2, produit −35 : les nombres sont −7 et 5.'],
 ['2x² + 11x + 12','(2x + 3)(x + 4)','Somme 11, produit 2 × 12 = 24 : 3 et 8. // 2x² + 8x + 3x + 12 // 2x(x + 4) + 3(x + 4)'],
 ['6x² − 7x − 3','(2x − 3)(3x + 1)','Somme −7, produit −18 : −9 et 2. // 6x² − 9x + 2x − 3 // 3x(2x − 3) + 1(2x − 3)'],
 ['3x² − 21x + 36','3(x − 3)(x − 4)','Facteur commun 3 d’abord. // 3(x² − 7x + 12)','Somme −7, produit 12 : −3 et −4.'],
 ['−x² + 4x + 21','−(x − 7)(x + 3)','Mets −1 en évidence. // −(x² − 4x − 21)','Somme −4, produit −21 : −7 et 3.']]},
{n:1,s:'Résoudre en factorisant',t:'Résous chaque équation. Écris toutes les solutions.',a:[
 ['x² + 3x = 40','x = 5 ou x = −8','Ramène tout du même côté. // x² + 3x − 40 = 0 // (x + 8)(x − 5) = 0','Un produit est nul quand un facteur est nul.'],
 ['2x² = 9x','x = 0 ou x = {9/2}','Ne divise pas par x : tu perdrais une solution. // 2x² − 9x = 0 // x(2x − 9) = 0'],
 ['(x + 2)(x − 3) = 14','x = 5 ou x = −4','Le membre de droite n’est pas 0 : il faut développer. // x² − x − 6 = 14 // x² − x − 20 = 0 // (x − 5)(x + 4) = 0']]},
{n:2,s:'Le trottoir autour de la piscine',t:'Une piscine rectangulaire mesure 10 m sur 6 m. Elle est entourée d’un trottoir de largeur constante x. L’aire totale, piscine et trottoir, est de 140 m².',i:'Le trottoir ajoute x de chaque côté : la longueur totale est 10 + 2x.',a:[
 ['Traduis la situation par une équation, sous la forme ax² + bx + c = 0.','4x² + 32x − 80 = 0','Dimensions totales : 10 + 2x et 6 + 2x. // (10 + 2x)(6 + 2x) = 140','Développe. // 60 + 20x + 12x + 4x² = 140 // 4x² + 32x − 80 = 0'],
 ['Trouve la largeur du trottoir.','2 m','Divise par 4. // x² + 8x − 20 = 0','Factorise. // (x + 10)(x − 2) = 0','Une largeur est positive : on rejette x = −10.'],
 ['Le trottoir coûte 45 $ le mètre carré. Quel est le coût ?','3 600 $','Aire du trottoir. // 140 − 10 × 6 = 80','Coût. // 80 × 45 = 3600']]},
{n:2,s:'Les nombres consécutifs',a:[
 ['Le produit de deux nombres entiers consécutifs est 306. Trouve toutes les possibilités.','17 et 18, ou −18 et −17','Soit x le plus petit. // x(x + 1) = 306 // x² + x − 306 = 0','Somme 1, produit −306 : 18 et −17. // (x + 18)(x − 17) = 0','x = 17 donne 17 et 18. x = −18 donne −18 et −17.'],
 ['La somme des carrés de trois nombres entiers positifs consécutifs est 434. Trouve ces nombres.','11, 12 et 13','Nomme x celui du milieu : le calcul est plus court. // (x − 1)² + x² + (x + 1)² = 434 // 3x² + 2 = 434 // x² = 144','x est positif, donc x = 12. // 11² + 12² + 13² = 434']]},
{n:2,s:'Le triangle rectangle',t:'Dans un triangle rectangle, un côté de l’angle droit mesure 7 cm de plus que l’autre. L’hypoténuse mesure 13 cm.',a:[
 ['Trouve la longueur des deux côtés de l’angle droit.','5 cm et 12 cm','Relation de Pythagore, avec x le petit côté. // x² + (x + 7)² = 13² // 2x² + 14x + 49 = 169 // 2x² + 14x − 120 = 0','Divise par 2, puis factorise. // x² + 7x − 60 = 0 // (x + 12)(x − 5) = 0','On garde x = 5, car une longueur est positive.'],
 ['Calcule l’aire et le périmètre du triangle.','Aire : 30 cm² ; périmètre : 30 cm','Aire. // 5 × 12 ÷ 2 = 30','Périmètre. // 5 + 12 + 13 = 30']]},
{n:3,s:'Tous les k possibles',t:'On veut que le trinôme x² + kx + 18 se factorise avec des nombres entiers.',a:[
 ['Trouve toutes les valeurs entières de k.','k = ±19, ±11 ou ±9','Les deux nombres ont un produit de 18 : ils sont de même signe. // 1 × 18 = 18 // 2 × 9 = 18 // 3 × 6 = 18','Leurs sommes. // 1 + 18 = 19 // 2 + 9 = 11 // 3 + 6 = 9','Avec deux nombres négatifs, on obtient −19, −11 et −9.'],
 ['Combien y a-t-il de valeurs positives de c pour lesquelles x² + 10x + c se factorise avec des entiers positifs ?','5 valeurs : 9, 16, 21, 24 et 25','Les deux nombres positifs ont une somme de 10. // 1 × 9 = 9 // 2 × 8 = 16 // 3 × 7 = 21 // 4 × 6 = 24 // 5 × 5 = 25']]},
{n:3,s:'Une équation du quatrième degré',t:'Résous x⁴ − 13x² + 36 = 0.',i:'Pose u = x². L’équation devient un trinôme en u.',a:[
 ['','x = −3, x = −2, x = 2 ou x = 3','Pose u = x². // u² − 13u + 36 = 0 // (u − 4)(u − 9) = 0','Donc u = 4 ou u = 9.','Reviens à x. // x² = 4 donne x = ±2 // x² = 9 donne x = ±3']]},
{n:3,s:'La photo recadrée',t:'On découpe une feuille carrée de côté x cm : on enlève 5 cm sur la longueur et 12 cm sur la largeur. Il reste un rectangle dont l’aire est la moitié de celle du carré.',a:[
 ['Montre que x² − 34x + 120 = 0.','On développe, puis on multiplie par 2.','Traduis l’énoncé. // (x − 5)(x − 12) = {x²/2}','Développe. // x² − 17x + 60 = {x²/2}','Multiplie par 2, puis ramène tout du même côté. // 2x² − 34x + 120 = x² // x² − 34x + 120 = 0'],
 ['Quelle est l’aire de la feuille de départ ? Justifie le rejet d’une solution.','900 cm²','Somme −34, produit 120 : −30 et −4. // (x − 30)(x − 4) = 0','On rejette x = 4 : on ne peut pas enlever 12 cm à un côté de 4 cm.','Aire de départ. // 30² = 900','Vérification avec le rectangle restant. // 25 × 18 = 450']]}],
completer:[
{n:1,s:'Trouver le terme manquant',t:'Trouve le nombre qui complète un carré parfait, puis écris le carré.',a:[
 ['x² + 14x + ?','49 ; (x + 7)²','Prends la moitié de 14 et élève-la au carré. // (14 ÷ 2)² = 49'],
 ['x² − 9x + ?','{81/4} ; (x − {9/2})²','Moitié de −9, au carré. // (9 ÷ 2)² = {81/4}'],
 ['4x² + ?x + 25, avec un coefficient positif','20 ; (2x + 5)²','4x² est le carré de 2x et 25 est le carré de 5. Le terme du milieu est le double produit. // 2 × 2 × 5 = 20']]},
{n:1,s:'Résoudre en complétant le carré',t:'Résous chaque équation en complétant le carré. Donne les valeurs exactes.',a:[
 ['x² + 6x − 16 = 0','x = 2 ou x = −8','Isole les termes en x. // x² + 6x = 16','Ajoute 9 des deux côtés. // (x + 3)² = 25 // x + 3 = ±5'],
 ['x² − 10x + 18 = 0','x = 5 ± √7','x² − 10x = −18 // x² − 10x + 25 = 7 // (x − 5)² = 7'],
 ['2x² + 12x + 10 = 0','x = −1 ou x = −5','Divise d’abord par 2. // x² + 6x + 5 = 0 // (x + 3)² = 4 // x + 3 = ±2'],
 ['x² + 4x + 7 = 0','Aucune solution réelle','x² + 4x + 4 = −3 // (x + 2)² = −3','Un carré n’est jamais négatif.']]},
{n:2,s:'Le plus petit coût',t:'Le coût de fabrication d’une pièce est C(x) = 2x² − 24x + 90, en dollars, où x est l’épaisseur en millimètres.',a:[
 ['Écris C(x) sous la forme a(x − h)² + k.','C(x) = 2(x − 6)² + 18','Mets 2 en évidence dans les deux premiers termes. // 2(x² − 12x) + 90','Complète le carré : la moitié de 12 est 6, et 6² = 36. // 2(x² − 12x + 36 − 36) + 90 // 2(x − 6)² − 72 + 90'],
 ['Explique, sans calculer d’autres valeurs, pourquoi 18 $ est le coût minimal.','2(x − 6)² est toujours positif ou nul ; il vaut 0 pour x = 6.','On ajoute donc à 18 un nombre qui n’est jamais négatif.'],
 ['Pour quelles épaisseurs le coût est-il de 50 $ ?','2 mm et 10 mm','2(x − 6)² + 18 = 50 // (x − 6)² = 16 // x − 6 = ±4']]},
{n:2,s:'L’erreur dans la démarche',t:'Une élève complète le carré de 3x² + 12x + 5 ainsi : 3(x² + 4x + 4) + 5 − 4 = 3(x + 2)² + 1.',a:[
 ['Montre que le résultat est faux en remplaçant x par 0.','L’expression de départ donne 5 et la sienne donne 13.','3 × 0² + 12 × 0 + 5 = 5','3 × (0 + 2)² + 1 = 13'],
 ['Explique l’erreur et corrige-la.','3(x + 2)² − 7','Le 4 ajouté est à l’intérieur d’une parenthèse multipliée par 3 : on a donc ajouté 12, pas 4. // 3 × 4 = 12','Il faut enlever 12. // 3(x + 2)² + 5 − 12 = 3(x + 2)² − 7']]},
{n:2,s:'La fenêtre et le carré géométrique',t:'Un rectangle a une aire de x² + 8x. Une artiste le découpe pour former un carré auquel il manque un petit coin.',a:[
 ['Quelle est l’aire du petit coin carré à ajouter ?','16','Le rectangle x sur 8 est coupé en deux bandes de largeur 4, placées sur deux côtés du carré x². // 8 ÷ 2 = 4','Il manque un carré de 4 sur 4. // 4 × 4 = 16'],
 ['Écris l’égalité obtenue.','x² + 8x = (x + 4)² − 16','Grand carré moins petit coin.'],
 ['L’aire du rectangle de départ est 209. Trouve x.','x = 11','(x + 4)² = 209 + 16 // (x + 4)² = 225 // x + 4 = 15','On rejette x + 4 = −15, car x est une longueur.']]},
{n:3,s:'Prouver la formule quadratique',t:'On part de l’équation ax² + bx + c = 0, où a n’est pas nul.',i:'Divise d’abord par a, puis ajoute le carré de la moitié du coefficient de x.',a:[
 ['Montre, en complétant le carré, que x = {−b ± √(b² − 4ac)/2a}.','La formule est démontrée.','Divise par a et isole les termes en x. // x² + {b/a}x = −{c/a}','Ajoute le carré de {b/2a} des deux côtés. // (x + {b/2a})² = {b²/4a²} − {c/a}','Mets au même dénominateur. // (x + {b/2a})² = {b² − 4ac/4a²}','Prends la racine carrée des deux côtés. // x + {b/2a} = ±{√(b² − 4ac)/2a}','Soustrais {b/2a} et réunis les fractions : c’est la formule.'],
 ['Utilise-la pour résoudre 3x² − 5x + 1 = 0, au centième près.','x ≈ 1,43 ou x ≈ 0,23','Discriminant. // (−5)² − 4 × 3 × 1 = 13','Solutions. // (5 + √13) ÷ 6 ≈ 1,43 // (5 − √13) ÷ 6 ≈ 0,23']]},
{n:3,s:'Le minimum à deux variables',t:'Soit E = x² + y² − 6x + 10y + 40.',i:'Regroupe les termes en x, puis les termes en y, et complète deux carrés.',a:[
 ['Trouve la plus petite valeur de E et les valeurs de x et y qui la donnent.','E = 6, pour x = 3 et y = −5','Complète les deux carrés. // (x² − 6x + 9) + (y² + 10y + 25) + 40 − 9 − 25 // (x − 3)² + (y + 5)² + 6','Les deux carrés sont positifs ou nuls. Ils sont nuls ensemble pour x = 3 et y = −5.'],
 ['Existe-t-il des valeurs réelles pour lesquelles E = 2 ? Justifie.','Non, car E ne peut pas être plus petit que 6.','Il faudrait une somme de deux carrés égale à −4. // 2 − 6 = −4']]},
{n:3,s:'Toujours positif ?',a:[
 ['Prouve que x² − 8x + 20 est positif pour tout nombre réel x.','x² − 8x + 20 = (x − 4)² + 4, qui vaut au moins 4.','(x² − 8x + 16) + 4 // (x − 4)² + 4','Un carré est positif ou nul, donc l’expression vaut toujours 4 ou plus.'],
 ['Pour quelles valeurs de c l’expression x² − 8x + c est-elle positive pour tout x ?','c > 16','(x − 4)² + c − 16','La plus petite valeur est c − 16. Elle doit être positive.'],
 ['Prouve que a² + b² ≥ 2ab pour tous les réels a et b.','(a − b)² ≥ 0 donne l’inégalité.','Un carré n’est jamais négatif. // (a − b)² ≥ 0 // a² − 2ab + b² ≥ 0','Ajoute 2ab des deux côtés. // a² + b² ≥ 2ab']]}],
rationnelles:[
{n:1,s:'Simplifier et donner les restrictions',t:'Simplifie chaque fraction et écris toutes les restrictions.',a:[
 ['{x² − 16/x² + 9x + 20}','{x − 4/x + 5}, où x ≠ −4 et x ≠ −5','Factorise. // {(x + 4)(x − 4)/(x + 4)(x + 5)}','Les restrictions viennent du dénominateur de départ, avant de simplifier.'],
 ['{6x² − 12x/3x² − 12}','{2x/x + 2}, où x ≠ 2 et x ≠ −2','{6x(x − 2)/3(x + 2)(x − 2)}','Simplifie 3 et (x − 2).'],
 ['{5 − x/x² − 25}','−{1/x + 5}, où x ≠ 5 et x ≠ −5','5 − x est l’opposé de x − 5. // {−(x − 5)/(x − 5)(x + 5)}']]},
{n:1,s:'Multiplier et diviser',t:'Effectue et simplifie. Donne les restrictions.',a:[
 ['{x² − 9/x + 2} × {2x + 4/x − 3}','2(x + 3), où x ≠ −2 et x ≠ 3','Factorise tout. // {(x + 3)(x − 3)/x + 2} × {2(x + 2)/x − 3}','Simplifie (x − 3) et (x + 2).'],
 ['{x² + 5x + 6/x² − 1} ÷ {x + 3/x − 1}','{x + 2/x + 1}, où x ≠ 1, x ≠ −1 et x ≠ −3','Multiplie par l’inverse. // {(x + 2)(x + 3)/(x + 1)(x − 1)} × {x − 1/x + 3}','x + 3 est au numérateur du diviseur : il ne peut pas être nul non plus.']]},
{n:2,s:'La longueur manquante',t:'Un rectangle a une aire de (2x² + 13x + 15) cm² et une largeur de (x + 5) cm.',a:[
 ['Trouve l’expression de sa longueur.','(2x + 3) cm','Longueur = aire ÷ largeur. // {2x² + 13x + 15/x + 5}','Somme 13, produit 30 : 10 et 3. // (x + 5)(2x + 3)'],
 ['Écris le rapport du périmètre à l’aire, sous forme simplifiée.','{2(3x + 8)/(x + 5)(2x + 3)}','Périmètre. // 2(x + 5 + 2x + 3) = 2(3x + 8)','Aucun facteur commun : la fraction est déjà simplifiée.'],
 ['Calcule ce rapport pour x = 4.','{40/99}','Numérateur. // 2 × (3 × 4 + 8) = 40','Dénominateur. // (4 + 5) × (2 × 4 + 3) = 99']]},
{n:2,s:'Volume et aire d’une boîte',t:'Une boîte a un volume de (x³ + 6x² + 8x) cm³. Sa hauteur est de x cm et sa largeur est de (x + 2) cm.',a:[
 ['Trouve sa longueur.','(x + 4) cm','Factorise le volume. // x(x² + 6x + 8) // x(x + 2)(x + 4)','Divise par x(x + 2).'],
 ['Une deuxième boîte a une base d’aire (x² − 4) cm² et une hauteur de (x + 4) cm. Écris le rapport du volume de la première à celui de la deuxième.','{x/x − 2}, où x > 2','{x(x + 2)(x + 4)/(x + 2)(x − 2)(x + 4)}','La base de la deuxième boîte doit avoir une aire positive, donc x > 2.'],
 ['Pour quelle valeur de x la première boîte a-t-elle un volume 3 fois plus grand ?','x = 3','{x/x − 2} = 3 // x = 3x − 6 // 2x = 6']]},
{n:2,s:'Le faux raccourci',t:'Un élève écrit : {x² + 6/x + 6} = x, car « on simplifie les 6 et un x ».',a:[
 ['Donne un contre-exemple.','Pour x = 2, la fraction vaut {5/4} et non 2.','Remplace x par 2. // (2² + 6) ÷ (2 + 6) = 1,25'],
 ['Explique la règle qu’il n’a pas respectée.','On simplifie des facteurs, jamais des termes d’une somme.','Au numérateur, x² et 6 sont des termes d’une addition. Rien n’est factorisé.'],
 ['Pour quelles valeurs de x son égalité est-elle vraie quand même ?','x = 1 seulement','x² + 6 = x(x + 6) // x² + 6 = x² + 6x // 6 = 6x','On vérifie que x = 1 ne rend pas le dénominateur nul.']]},
{n:3,s:'Quatre fractions à la suite',t:'Simplifie : {x² − x − 12/x² − 25} × {x² + 5x/x² − 16} ÷ {x² + 3x/x² − x − 20}',i:'Factorise les six expressions avant de simplifier.',a:[
 ['','1, où x ≠ −5, −4, −3, 0, 4 et 5','Factorise et remplace la division par une multiplication. // {(x − 4)(x + 3)/(x + 5)(x − 5)} × {x(x + 5)/(x + 4)(x − 4)} × {(x − 5)(x + 4)/x(x + 3)}','Tous les facteurs se simplifient deux par deux.','Restrictions : aucun dénominateur, ni le numérateur du diviseur, ne peut être nul.']]},
{n:3,s:'Entier ou pas ?',t:'On cherche les nombres entiers x pour lesquels {x² + 3x + 8/x + 1} est aussi un nombre entier.',i:'Écris le numérateur sous la forme (x + 1)(x + 2) + un reste.',a:[
 ['Montre que la fraction est égale à x + 2 + {6/x + 1}.','Le numérateur s’écrit (x + 1)(x + 2) + 6.','(x + 1)(x + 2) = x² + 3x + 2','Il manque 6 pour obtenir 8. On divise chaque partie par x + 1.'],
 ['Trouve toutes les valeurs de x.','x = −7, −4, −3, −2, 0, 1, 2 ou 5','{6/x + 1} doit être entier : x + 1 est un diviseur de 6. // x + 1 = ±1, ±2, ±3 ou ±6','On soustrait 1 à chaque diviseur.']]}],
ratadd:[
{n:1,s:'Additions et soustractions',t:'Effectue et simplifie. Donne les restrictions.',a:[
 ['{3/x} + {5/2x}','{11/2x}, où x ≠ 0','Dénominateur commun : 2x. // {6/2x} + {5/2x}'],
 ['{4/x + 1} − {2/x − 3}','{2x − 14/(x + 1)(x − 3)}, où x ≠ −1 et x ≠ 3','{4(x − 3) − 2(x + 1)/(x + 1)(x − 3)}','4x − 12 − 2x − 2 = 2x − 14'],
 ['{x/x − 2} − {8/x² − 4}','{x + 4/x + 2}, où x ≠ 2 et x ≠ −2','x² − 4 = (x + 2)(x − 2) est le dénominateur commun. // {x(x + 2) − 8/(x + 2)(x − 2)}','Factorise le numérateur. // x² + 2x − 8 = (x + 4)(x − 2)','Simplifie x − 2.']]},
{n:1,s:'Le signe oublié',t:'Un élève écrit : {5x/x + 3} − {2x − 1/x + 3} = {3x − 1/x + 3}.',a:[
 ['Où est l’erreur ? Donne la bonne réponse.','Le signe moins touche les deux termes : {3x + 1/x + 3}','Mets une parenthèse. // 5x − (2x − 1) = 5x − 2x + 1'],
 ['Vérifie avec x = 1.','Les deux côtés donnent 1.','Départ. // {5/4} − {1/4} = 1','Bonne réponse. // (3 × 1 + 1) ÷ (1 + 3) = 1']]},
{n:2,s:'Aller et retour',t:'Une cycliste parcourt 30 km à l’aller à la vitesse de x km/h. Au retour, sur le même chemin, elle roule 5 km/h plus vite.',a:[
 ['Écris le temps total comme une seule fraction.','{60x + 150/x(x + 5)} heures','Temps = distance ÷ vitesse. // {30/x} + {30/x + 5}','Même dénominateur. // {30(x + 5) + 30x/x(x + 5)}'],
 ['Calcule ce temps si x = 15.','3 h 30 min','(60 × 15 + 150) ÷ (15 × 20) = 3,5'],
 ['Quelle est la vitesse moyenne sur tout le trajet, au dixième près ? Est-ce la moyenne des deux vitesses ?','Environ 17,1 km/h ; non, la moyenne de 15 et 20 est 17,5.','Distance totale ÷ temps total. // 60 ÷ 3,5 ≈ 17,1','Elle passe plus de temps à la vitesse lente, ce qui fait baisser la moyenne.']]},
{n:2,s:'Deux robinets',t:'Un robinet remplit un bassin en x heures. Un autre met 3 heures de plus.',i:'En une heure, le premier remplit {1/x} du bassin.',a:[
 ['Quelle fraction du bassin remplissent-ils ensemble en une heure ?','{2x + 3/x(x + 3)}','{1/x} + {1/x + 3} = {x + 3 + x/x(x + 3)}'],
 ['Ensemble, ils remplissent le bassin en 2 heures. Trouve x.','x = 3','En une heure, ils remplissent la moitié. // {2x + 3/x(x + 3)} = {1/2}','Produits croisés. // 4x + 6 = x² + 3x // x² − x − 6 = 0 // (x − 3)(x + 2) = 0','On rejette x = −2 : une durée est positive.']]},
{n:2,s:'Le périmètre en fractions',t:'Un rectangle a une longueur de {x/x − 1} et une largeur de {2/x + 1}, où x > 1.',a:[
 ['Trouve son périmètre.','{2(x² + 3x − 2)/(x − 1)(x + 1)}','Somme des dimensions. // {x(x + 1) + 2(x − 1)/(x − 1)(x + 1)} // {x² + 3x − 2/(x − 1)(x + 1)}','Multiplie par 2.'],
 ['Trouve son aire.','{2x/x² − 1}','{x/x − 1} × {2/x + 1}'],
 ['Pour x = 3, compare le périmètre et l’aire.','Périmètre : 4 ; aire : {3/4}','2 × (3² + 3 × 3 − 2) ÷ (2 × 4) = 4','2 × 3 ÷ (3² − 1) = 0,75']]},
{n:3,s:'La somme qui se simplifie',t:'On remarque que {1/x} − {1/x + 1} = {1/x(x + 1)}.',i:'Remplace chaque fraction par une soustraction : beaucoup de termes s’annulent.',a:[
 ['Prouve cette égalité.','Le numérateur devient x + 1 − x = 1.','{x + 1 − x/x(x + 1)} = {1/x(x + 1)}'],
 ['Calcule {1/1 × 2} + {1/2 × 3} + {1/3 × 4} + … + {1/99 × 100}.','{99/100}','Écris chaque fraction comme une différence. // 1 − {1/2} + {1/2} − {1/3} + … + {1/99} − {1/100}','Il reste le premier et le dernier terme. // 1 − {1/100} = {99/100}']]},
{n:3,s:'Une équation rationnelle',t:'Résous : {3/x − 2} + {x/x + 2} = {4x + 4/x² − 4}.',i:'Trouve les restrictions avant de commencer, et vérifie ta solution à la fin.',a:[
 ['','x = 1','Restrictions : x ≠ 2 et x ≠ −2.','Multiplie tout par (x − 2)(x + 2). // 3(x + 2) + x(x − 2) = 4x + 4 // x² + x + 6 = 4x + 4 // x² − 3x + 2 = 0 // (x − 1)(x − 2) = 0','x = 2 est interdit : on le rejette.','Vérification pour x = 1. // −3 + {1/3} = −{8/3} // 8 ÷ (−3) = −{8/3}']]},
{n:3,s:'Le sirop dilué',t:'Un pichet contient 2 L de jus pur. On ajoute x litres d’eau. Un deuxième pichet contient 3 L de jus pur et on y ajoute aussi x litres d’eau.',a:[
 ['Écris la différence entre les concentrations de jus des deux pichets, en une seule fraction.','{x/(x + 2)(x + 3)}','Concentration = jus ÷ volume total. // {3/x + 3} − {2/x + 2}','{3(x + 2) − 2(x + 3)/(x + 2)(x + 3)}','3x + 6 − 2x − 6 = x'],
 ['Pour quelles quantités d’eau cette différence est-elle de {1/10} ?','2 L ou 3 L','10x = (x + 2)(x + 3) // 10x = x² + 5x + 6 // x² − 5x + 6 = 0 // (x − 2)(x − 3) = 0','Vérification. // {2/20} = {1/10} // {3/30} = {1/10}'] ]}],
proprietes:[
{n:1,s:'Lire un graphique en entier',t:'Le graphique montre une fonction f définie de x = −4 à x = 5. Ses sommets de ligne brisée sont (−4, −2), (−1, 4), (3, −4) et (5, 0).',v:V.graphe([{p:[[-4,-2],[-1,4],[3,-4],[5,0]]},{pt:[-4,-2]},{pt:[-1,4]},{pt:[3,-4]},{pt:[5,0]}],{x:[-6,6],y:[-5,5],h:280}),a:[
 ['Donne le domaine et l’image.','Domaine : [−4, 5] ; image : [−4, 4]','Domaine : de l’abscisse la plus à gauche à la plus à droite.','Image : de l’ordonnée la plus basse à la plus haute.'],
 ['Sur quels intervalles f est-elle croissante ?','[−4, −1] et [3, 5]','La courbe monte de gauche à droite sur ces deux morceaux.'],
 ['Calcule les zéros de f.','x = −3, x = 1 et x = 5','Premier morceau : la pente est (4 + 2) ÷ 3 = 2. On monte de 2 pour atteindre 0. // −4 + 2 ÷ 2 = −3','Deuxième morceau : la pente est −8 ÷ 4 = −2. On descend de 4. // −1 + 4 ÷ 2 = 1','Le dernier point (5, 0) est aussi un zéro.'],
 ['Sur quels intervalles f est-elle négative ou nulle ?','[−4, −3] et [1, 5]','La courbe est sous l’axe des x ou sur l’axe.']]},
{n:1,s:'Tracer à partir d’une description',t:'Trace une fonction g qui respecte toutes ces conditions : domaine [−3, 6] ; image [−2, 5] ; zéros −2 et 4 ; g est croissante sur [−3, 1] et décroissante sur [1, 6].',l:9,a:[
 ['','Par exemple, la ligne brisée (−3, −2), (−2, 0), (1, 5), (4, 0), (6, −2)','Le maximum 5 est atteint là où la fonction cesse de croître : au point (1, 5).','Place les zéros (−2, 0) et (4, 0).','Aux extrémités, il faut atteindre la valeur −2 au moins une fois sans jamais descendre plus bas.','Relie les points. Plusieurs tracés sont acceptés : vérifie chaque condition.']]},
{n:2,s:'La journée au chalet',t:'La température T, en °C, a été notée pendant 24 heures : −6 à 0 h, −10 à 6 h, 2 à 14 h, 2 à 17 h et −4 à 24 h. On suppose que la température change de façon régulière entre deux relevés.',a:[
 ['Trouve l’image de la fonction et interprète-la.','[−10, 2] : la température est restée entre −10 °C et 2 °C.','Minimum −10 à 6 h, maximum 2 de 14 h à 17 h.'],
 ['À quelles heures la température est-elle de 0 °C ?','À 12 h 40 et à 19 h 20','De 6 h à 14 h, elle monte de 12 °C en 8 h. // 12 ÷ 8 = 1,5','De −10 à 0. // 10 ÷ 1,5 ≈ 6,67 // 6 h + 6 h 40 min = 12 h 40 min','De 17 h à 24 h, elle baisse de 6 °C en 7 h. De 2 à 0. // 2 × 7 ÷ 6 ≈ 2,33 // 17 h + 2 h 20 min = 19 h 20 min'],
 ['Pendant combien de temps a-t-elle été positive ?','6 h 40 min','De 12 h 40 à 19 h 20.'],
 ['Calcule le taux de variation moyen entre 0 h et 24 h.','{1/12} °C par heure','(−4 + 6) ÷ 24 ≈ 0,083']]},
{n:2,s:'Deux fonctions à comparer',t:'Soit f(x) = 2x − 6 et g(x) = −x + 9, toutes deux définies sur [0, 10].',a:[
 ['Trouve l’image de chaque fonction.','f : [−6, 14] ; g : [−1, 9]','Ce sont des droites : il suffit de calculer aux extrémités. // 2 × 0 − 6 = −6 // 2 × 10 − 6 = 14 // −0 + 9 = 9 // −10 + 9 = −1'],
 ['Sur quel intervalle a-t-on f(x) ≥ g(x) ?','[5, 10]','2x − 6 ≥ −x + 9 // 3x ≥ 15 // x ≥ 5'],
 ['Sur quel intervalle les deux fonctions sont-elles positives ou nulles ?','[3, 9]','f(x) ≥ 0 si x ≥ 3.','g(x) ≥ 0 si x ≤ 9.','On garde la partie commune.']]},
{n:3,s:'Vrai pour toutes les fonctions ?',t:'Dis si chaque énoncé est toujours vrai. Prouve-le ou donne un contre-exemple.',a:[
 ['Une fonction croissante sur tout son domaine a au plus un zéro. Ici, « croissante » veut dire : si a < b, alors f(a) < f(b).','Vrai','Supposons deux zéros a et b, avec a < b. // f(a) = 0 et f(b) = 0','Mais f(a) < f(b) : on aurait 0 < 0, ce qui est impossible.'],
 ['Si f a pour image [−3, 5], alors f a au moins un zéro.','Vrai','0 est entre −3 et 5, donc 0 fait partie de l’image. Il existe un x pour lequel f(x) = 0.'],
 ['Une fonction qui a un maximum a aussi un minimum.','Faux','Contre-exemple : f(x) = −x², définie pour tous les réels. Son maximum est 0 et elle descend sans limite.'],
 ['La réciproque d’une fonction est toujours une fonction.','Faux','Contre-exemple : f(x) = x². Sa réciproque associe à 4 deux valeurs, −2 et 2.']]},
{n:3,s:'La fonction mystère',t:'Une fonction f est formée de deux segments. Elle passe par (0, a), atteint son minimum −5 en x = 4 et se termine en (10, 7). On sait que f est positive sur [0, 1[.',i:'Trouve d’abord un zéro : la fonction change de signe en x = 1.',a:[
 ['Trouve a.','a = {5/3}','Le premier segment passe par (1, 0) et (4, −5). // pente : (−5 − 0) ÷ (4 − 1) = −{5/3}','On recule de 1 à partir du zéro. // f(0) = 0 + {5/3}'],
 ['Trouve l’autre zéro.','x = 6,5','Pente du deuxième segment. // (7 + 5) ÷ (10 − 4) = 2','On monte de 5. // 4 + 5 ÷ 2 = 6,5'],
 ['Pour quelles valeurs de k l’équation f(x) = k a-t-elle exactement deux solutions ?','−5 < k ≤ {5/3}','Une droite horizontale coupe le premier segment si k est entre −5 et {5/3}.','Elle coupe le deuxième si k est entre −5 et 7. Pour k = −5, il n’y a que le sommet.']]}],
quadratique:[
{n:1,s:'Reconnaître et décrire',t:'Soit f(x) = 2x² − 8x + 3.',a:[
 ['Donne a, b et c, et dis si la parabole est ouverte vers le haut ou vers le bas.','a = 2, b = −8, c = 3 ; vers le haut','a est positif.'],
 ['Trouve l’équation de l’axe de symétrie et le sommet.','x = 2 ; sommet (2, −5)','−b ÷ (2a). // 8 ÷ 4 = 2','Remplace x par 2. // 2 × 2² − 8 × 2 + 3 = −5'],
 ['Le point (5, 13) est sur la parabole. Donne sans calcul un autre point de même hauteur.','(−1, 13)','5 est à 3 unités à droite de l’axe. À 3 unités à gauche. // 2 − 3 = −1'],
 ['Donne l’image et les intervalles de variation.','Image : [−5, +∞[ ; décroissante sur ]−∞, 2] et croissante sur [2, +∞[','Le minimum est l’ordonnée du sommet.']]},
{n:1,s:'Une table de valeurs qui parle',t:'Une fonction quadratique passe par (0, 7), (1, 1), (2, −1), (3, 1) et (4, 7).',a:[
 ['Trouve le sommet et explique ton raisonnement.','(2, −1)','Les valeurs sont symétriques autour de x = 2 : 1 et 1, puis 7 et 7.'],
 ['Calcule les différences premières et secondes.','Premières : −6, −2, 2, 6 ; secondes : 4, 4, 4','1 − 7 = −6 // −1 − 1 = −2 // 1 + 1 = 2 // 7 − 1 = 6','Les différences secondes sont constantes : la fonction est quadratique.'],
 ['Trouve la valeur en x = 6 sans connaître la règle.','31','Continue les différences premières : 10, puis 14. // 7 + 10 + 14 = 31']]},
{n:2,s:'Le plongeur',t:'La hauteur d’un plongeur au-dessus de l’eau est h(t) = −5t² + 5t + 10, où h est en mètres et t en secondes.',a:[
 ['De quelle hauteur saute-t-il ?','10 m','h(0) = 10'],
 ['Quand atteint-il sa hauteur maximale, et quelle est cette hauteur ?','À 0,5 s ; 11,25 m','−b ÷ (2a). // −5 ÷ (−10) = 0,5','−5 × 0,5² + 5 × 0,5 + 10 = 11,25'],
 ['Quand entre-t-il dans l’eau ?','Après 2 s','−5t² + 5t + 10 = 0 // t² − t − 2 = 0 // (t − 2)(t + 1) = 0','On rejette t = −1.'],
 ['Pendant combien de temps est-il plus haut que le tremplin ?','1 s','h(t) = 10 : // −5t² + 5t = 0 // −5t(t − 1) = 0','Entre t = 0 et t = 1.']]},
{n:2,s:'La distance de freinage',t:'Sur une route sèche, la distance de freinage d’une voiture, en mètres, est modélisée par d(v) = 0,006v², où v est la vitesse en km/h.',a:[
 ['Calcule la distance de freinage à 50 km/h et à 100 km/h.','15 m et 60 m','0,006 × 50² = 15 // 0,006 × 100² = 60'],
 ['Par combien la distance est-elle multipliée quand la vitesse double ? Prouve-le pour toute vitesse.','Par 4','d(2v) = 0,006 × (2v)² = 0,006 × 4v² = 4 × d(v)'],
 ['Pendant le temps de réaction, 1 seconde, la voiture avance de {v/3,6} mètres. Trouve la distance d’arrêt totale à 90 km/h.','73,6 m','Réaction. // 90 ÷ 3,6 = 25','Freinage. // 0,006 × 90² = 48,6','Total. // 25 + 48,6 = 73,6']]},
{n:3,s:'Le nombre de poignées de main',t:'À une rencontre, chaque personne serre la main de toutes les autres une seule fois.',a:[
 ['Trouve la règle qui donne le nombre de poignées de main P(n) pour n personnes.','P(n) = {n(n − 1)/2}','Chaque personne serre n − 1 mains. Mais chaque poignée est comptée deux fois.'],
 ['Vérifie qu’il s’agit d’une fonction quadratique avec les différences secondes, de n = 1 à n = 5.','Valeurs : 0, 1, 3, 6, 10 ; différences secondes toutes égales à 1','Différences premières : 1, 2, 3, 4.','Elles augmentent toujours de 1.'],
 ['On a compté 300 poignées de main. Combien y avait-il de personnes ?','25 personnes','n(n − 1) = 600 // n² − n − 600 = 0 // (n − 25)(n + 24) = 0','On rejette −24. Vérification. // 25 × 24 ÷ 2 = 300']]},
{n:3,s:'Ce que disent a, b et c',t:'Soit f(x) = ax² + bx + c, avec a non nul.',a:[
 ['Montre que f(1) = a + b + c et f(−1) = a − b + c, puis que a = {f(1) + f(−1) − 2f(0)/2}.','L’égalité est démontrée.','f(1) + f(−1) = 2a + 2c','f(0) = c, donc f(1) + f(−1) − 2f(0) = 2a.','Divise par 2.'],
 ['Trouve la règle de f si f(0) = 5, f(1) = 2 et f(−1) = 14.','f(x) = 3x² − 6x + 5','a. // (2 + 14 − 2 × 5) ÷ 2 = 3','b : la différence f(1) − f(−1) vaut 2b. // (2 − 14) ÷ 2 = −6','c = f(0) = 5'],
 ['Si a + b + c = 0, quel zéro de f connaît-on toujours ? Et quel est l’autre ?','x = 1 ; l’autre est {c/a}','f(1) = a + b + c = 0','Le produit des zéros est {c/a}. L’un vaut 1, donc l’autre vaut {c/a}.']]}],
canonique:[
{n:1,s:'Du dessin à la règle, et retour',t:'Soit f(x) = −{1/2}(x + 3)² + 8.',a:[
 ['Donne le sommet, l’axe de symétrie, l’image et l’ordonnée à l’origine.','Sommet (−3, 8) ; axe x = −3 ; image ]−∞, 8] ; ordonnée à l’origine 3,5','f(0) = −{1/2} × 9 + 8 = 3,5'],
 ['Trouve les zéros.','x = 1 et x = −7','−{1/2}(x + 3)² + 8 = 0 // (x + 3)² = 16 // x + 3 = ±4'],
 ['Décris les transformations qui mènent de y = x² à cette parabole.','Réflexion par rapport à l’axe des x, compression verticale de facteur {1/2}, translation de 3 vers la gauche et de 8 vers le haut.','Le signe et la valeur de a donnent la réflexion et la compression.','h = −3 et k = 8 donnent la translation.']]},
{n:1,s:'Déplacer une parabole',t:'La parabole y = 3(x − 2)² + 1 subit plusieurs déplacements. Écris chaque nouvelle règle à partir de la règle de départ.',a:[
 ['Translation de 5 unités vers la gauche et de 4 vers le bas.','y = 3(x + 3)² − 3','Nouveau sommet. // 2 − 5 = −3 // 1 − 4 = −3'],
 ['Réflexion par rapport à l’axe des x.','y = −3(x − 2)² − 1','Chaque ordonnée change de signe : a et k changent de signe.'],
 ['Réflexion par rapport à l’axe des y.','y = 3(x + 2)² + 1','L’abscisse du sommet change de signe ; a reste le même.']]},
{n:2,s:'Le pont suspendu',t:'Le câble d’un pont a la forme d’une parabole. Les deux pylônes sont éloignés de 80 m et hauts de 26 m. Au milieu, le câble est à 6 m au-dessus de la route. On place l’origine sur la route, au pied du pylône de gauche.',a:[
 ['Trouve la règle du câble.','h(x) = {1/80}(x − 40)² + 6','Le sommet est au milieu. // (40, 6)','Le câble passe par (0, 26). // 26 = a × 40² + 6 // a = 20 ÷ 1600 = {1/80}'],
 ['À quelle hauteur est le câble à 20 m d’un pylône ?','11 m','(20 − 40)² ÷ 80 + 6 = 11'],
 ['Un ouvrier doit accrocher une banderole où le câble est à 14 m de hauteur. À quelles distances du pylône de gauche ? Arrondis au dixième.','Environ 14,7 m et 65,3 m','(x − 40)² = 8 × 80 = 640 // x − 40 = ±√640 // √640 ≈ 25,3','40 − 25,3 = 14,7 // 40 + 25,3 = 65,3']]},
{n:2,s:'Le même a',t:'Deux paraboles ont la même ouverture. La première a pour règle y = 2(x − 1)² − 8. La deuxième a son sommet en (5, k) et passe par le sommet de la première.',a:[
 ['Trouve k et la règle de la deuxième.','k = −40 ; y = 2(x − 5)² − 40','Elle passe par (1, −8). // −8 = 2 × (1 − 5)² + k // k = −8 − 32 = −40'],
 ['En quel point les deux paraboles se rencontrent-elles ? Y en a-t-il plusieurs ?','Seulement en (1, −8)','2(x − 1)² − 8 = 2(x − 5)² − 40 // 2x² − 4x − 6 = 2x² − 20x + 10 // 16x = 16 // x = 1','Les x² s’annulent : il reste une équation du premier degré, donc une seule solution.']]},
{n:3,s:'Zéro, un ou deux zéros',t:'Soit f(x) = a(x − h)² + k, avec a non nul.',a:[
 ['Explique comment les signes de a et de k donnent le nombre de zéros.','Signes contraires : deux zéros ; k = 0 : un zéro ; même signe : aucun.','a(x − h)² = −k // (x − h)² = −{k/a}','Il y a deux solutions si −{k/a} est positif, une si k = 0, aucune s’il est négatif.'],
 ['Pour quelles valeurs de m la fonction g(x) = (m − 2)(x + 1)² + m a-t-elle deux zéros ?','0 < m < 2','Il faut des signes contraires pour m − 2 et m.','m − 2 est plus petit que m. Donc m − 2 est négatif et m est positif. // m < 2 et m > 0']]},
{n:3,s:'La fontaine à deux jets',t:'Un jet d’eau part du sol en (0, 0), monte à 4 m de hauteur et retombe à 8 m. Un deuxième jet, de même ouverture, part du sol 2 m plus loin que le premier et doit retomber au même endroit que lui.',a:[
 ['Trouve la règle du premier jet.','y = −{1/4}(x − 4)² + 4','Sommet au milieu de 0 et 8. // (4, 4)','Passe par (0, 0). // 0 = a × 16 + 4 // a = −4 ÷ 16 = −{1/4}'],
 ['Quelle hauteur maximale le deuxième jet atteint-il ?','2,25 m','Ses zéros sont 2 et 8, donc h = 5.','y = −{1/4}(x − 2)(x − 8) en x = 5. // −{1/4} × 3 × (−3) = 2,25'],
 ['Où les deux jets se croisent-ils ?','Seulement au point d’arrivée, (8, 0)','Premier jet sous forme factorisée. // −{1/4}x(x − 8) = −{1/4}(x − 2)(x − 8)','Pour x ≠ 8, on divise par (x − 8). // x = x − 2, impossible']]}],
formes:[
{n:1,s:'Une fonction, trois écritures',t:'Complète les trois formes de chaque fonction.',a:[
 ['f(x) = 2x² − 12x + 10','Canonique : 2(x − 3)² − 8 ; factorisée : 2(x − 1)(x − 5)','Sommet. // 12 ÷ 4 = 3 // 2 × 9 − 36 + 10 = −8','Factorisation. // 2(x² − 6x + 5)'],
 ['g(x) = −3(x + 2)(x − 4)','Générale : −3x² + 6x + 24 ; canonique : −3(x − 1)² + 27','Développe. // −3(x² − 2x − 8)','Sommet au milieu des zéros. // (−2 + 4) ÷ 2 = 1 // −3 × 3 × (−3) = 27'],
 ['p(x) = {1/2}(x + 4)² − 2','Générale : {1/2}x² + 4x + 6 ; factorisée : {1/2}(x + 2)(x + 6)','{1/2}(x² + 8x + 16) − 2','Zéros. // (x + 4)² = 4 // x = −2 ou x = −6']]},
{n:1,s:'Choisir la bonne forme',t:'Soit f(x) = x² + 2x − 15 = (x + 1)² − 16 = (x + 5)(x − 3). Réponds sans nouveau calcul long, et dis quelle forme tu utilises.',a:[
 ['Quelle est la plus petite valeur de f ?','−16, forme canonique','C’est le paramètre k.'],
 ['Quelle est l’ordonnée à l’origine ?','−15, forme générale','C’est le paramètre c.'],
 ['Résous f(x) = 0, puis f(x) = −15, puis f(x) = 9.','−5 et 3 ; 0 et −2 ; 4 et −6','f(x) = 0 : forme factorisée.','f(x) = −15 : forme générale. // x² + 2x = 0 // x(x + 2) = 0','f(x) = 9 : forme canonique. // (x + 1)² = 25 // x + 1 = ±5']]},
{n:2,s:'Le revenu du cinéma',t:'Un cinéma vend 200 billets par soir à 10 $. Chaque fois que le prix monte de 1 $, il perd 10 clients. Soit x le nombre de hausses de 1 $.',a:[
 ['Écris le revenu sous la forme factorisée.','R(x) = (10 + x)(200 − 10x)','Revenu = prix × nombre de billets.'],
 ['Écris-le sous la forme générale, puis canonique.','−10x² + 100x + 2 000 ; −10(x − 5)² + 2 250','Développe. // 2000 − 100x + 200x − 10x²','−10(x² − 10x) + 2000 // −10(x − 5)² + 250 + 2000'],
 ['Quel prix donne le revenu maximal ? Combien de clients viennent alors ?','15 $, 150 clients','x = 5. // 10 + 5 = 15 // 200 − 10 × 5 = 150 // 15 × 150 = 2250'],
 ['Quels prix donnent un revenu de 2 000 $ ?','10 $ et 20 $','−10x² + 100x = 0 // −10x(x − 10) = 0 // x = 0 ou x = 10']]},
{n:2,s:'Retrouver les paramètres',t:'Une fonction quadratique a pour zéros −1 et 7 et son maximum est 8.',a:[
 ['Trouve sa règle sous les trois formes.','−{1/2}(x + 1)(x − 7) = −{1/2}(x − 3)² + 8 = −{1/2}x² + 3x + {7/2}','Sommet au milieu des zéros. // (−1 + 7) ÷ 2 = 3','Remplace (3, 8). // 8 = a × 4 × (−4) // a = −{1/2}','Développe. // −{1/2}(x² − 6x − 7)'],
 ['Calcule f(9) de deux façons.','−10','−{1/2} × 10 × 2 = −10 // −{1/2} × 6² + 8 = −10']]},
{n:3,s:'Somme et produit des zéros',t:'Une fonction f(x) = ax² + bx + c a deux zéros, z₁ et z₂.',a:[
 ['Prouve que z₁ + z₂ = −{b/a} et z₁ × z₂ = {c/a}.','On développe a(x − z₁)(x − z₂).','a(x − z₁)(x − z₂) = ax² − a(z₁ + z₂)x + az₁z₂','Compare les coefficients. // b = −a(z₁ + z₂) // c = az₁z₂'],
 ['Sans trouver les zéros de 2x² − 14x + 5, calcule la somme de leurs carrés.','44','Somme 7 et produit 2,5.','z₁² + z₂² = (z₁ + z₂)² − 2z₁z₂ // 7² − 2 × 2,5 = 44'],
 ['Trouve k pour que l’un des zéros de x² − 12x + k soit le double de l’autre.','k = 32','z + 2z = 12 // z = 4','Les zéros sont 4 et 8. // 4 × 8 = 32']]},
{n:3,s:'Trois élèves, une fonction',t:'Trois élèves décrivent la même fonction quadratique. Amine : « L’axe de symétrie est x = 4. » Rosalie : « L’ordonnée à l’origine est 12. » Théo : « Un des zéros est 2. »',a:[
 ['Trouve la règle.','f(x) = (x − 2)(x − 6)','L’autre zéro est symétrique de 2 par rapport à 4. // 4 + 2 = 6','f(0) = 12. // a × (−2) × (−6) = 12 // a = 1'],
 ['Un quatrième élève affirme : « Le minimum est −4. » A-t-il raison ?','Oui','f(4) = 2 × (−2) = −4'],
 ['Montre que deux affirmations seulement, celles d’Amine et de Théo, ne suffisent pas.','Toutes les fonctions a(x − 2)(x − 6) conviennent.','Par exemple 3(x − 2)(x − 6) a le même axe et le même zéro, mais une ordonnée à l’origine de 36.']]}],
quadeq:[
{n:1,s:'Six équations, trois méthodes',t:'Résous. Choisis la méthode la plus courte et arrondis au centième si nécessaire.',a:[
 ['3(x − 4)² = 75','x = 9 ou x = −1','(x − 4)² = 25 // x − 4 = ±5'],
 ['x² + 7x = 0','x = 0 ou x = −7','x(x + 7) = 0'],
 ['2x² − 3x − 7 = 0','x ≈ 2,77 ou x ≈ −1,27','Discriminant. // (−3)² − 4 × 2 × (−7) = 65','(3 + √65) ÷ 4 ≈ 2,77 // (3 − √65) ÷ 4 ≈ −1,27'],
 ['x² + 16 = 8x','x = 4, solution double','x² − 8x + 16 = 0 // (x − 4)² = 0'],
 ['5x² + 2x + 1 = 0','Aucune solution réelle','2² − 4 × 5 × 1 = −16','Le discriminant est négatif.'],
 ['(2x + 1)² = (x − 3)²','x = −4 ou x = {2/3}','Deux carrés égaux : les bases sont égales ou opposées. // 2x + 1 = x − 3 // x = −4','2x + 1 = −x + 3 // 3x = 2']]},
{n:1,s:'Le discriminant qui décide',a:[
 ['Pour quelles valeurs de k l’équation x² − 6x + k = 0 a-t-elle deux solutions, une seule, ou aucune ?','k < 9 : deux ; k = 9 : une ; k > 9 : aucune','(−6)² − 4k = 36 − 4k','36 − 4k = 0 // k = 9'],
 ['Pour quelles valeurs de m l’équation x² + mx + 25 = 0 a-t-elle une seule solution ? Donne cette solution.','m = 10, solution −5 ; m = −10, solution 5','m² − 100 = 0 // m = ±10']]},
{n:2,s:'Le feu d’artifice',t:'Une fusée part d’une plateforme. Sa hauteur est h(t) = −4,9t² + 49t + 2, en mètres, où t est en secondes.',a:[
 ['La mèche fait éclater la fusée au point le plus haut. Quand, et à quelle hauteur ?','À 5 s, à 124,5 m','49 ÷ 9,8 = 5 // −4,9 × 5² + 49 × 5 + 2 = 124,5'],
 ['Si elle n’éclatait pas, quand toucherait-elle le sol ? Arrondis au centième.','Après environ 10,04 s','−4,9(t − 5)² + 124,5 = 0 // (t − 5)² = 124,5 ÷ 4,9 ≈ 25,41 // t − 5 = √25,41 ≈ 5,04','5 + 5,04 = 10,04'],
 ['Pour être vue par-dessus les arbres, elle doit être à plus de 80 m. Pendant combien de temps, avant d’éclater, est-elle visible ?','Environ 3,01 s','(t − 5)² = (124,5 − 80) ÷ 4,9 ≈ 9,08 // √9,08 ≈ 3,01','Elle est visible de 1,99 s à 5 s. // 5 − 1,99 = 3,01']]},
{n:2,s:'Le carton plié',t:'On coupe un carré de 3 cm de côté dans chaque coin d’un carton carré, puis on plie les bords pour former une boîte sans couvercle. Son volume est de 432 cm³.',i:'Si le carton mesure x cm, le fond de la boîte mesure x − 6 cm.',a:[
 ['Trouve la mesure du carton.','18 cm','3(x − 6)² = 432 // (x − 6)² = 144 // x − 6 = ±12','x = 18 ou x = −6. On rejette la valeur négative.'],
 ['Quelle fraction du carton de départ a été perdue ?','{1/9}','Carton. // 18² = 324','Coins. // 4 × 3² = 36 // 36 ÷ 324 = {1/9}'],
 ['Avec le même carton, on coupe plutôt des coins de 2 cm. Le volume est-il plus grand ?','Non, il est de 392 cm³.','(18 − 4)² × 2 = 392']]},
{n:3,s:'Le nombre d’or',t:'Un rectangle a une largeur de 1 et une longueur de x, avec x > 1. On enlève un carré de côté 1. Le petit rectangle qui reste a les mêmes proportions que le grand.',a:[
 ['Traduis par une équation.','x² − x − 1 = 0','Grand : longueur ÷ largeur = x. Petit : longueur 1, largeur x − 1. // {x/1} = {1/x − 1} // x(x − 1) = 1'],
 ['Résous : c’est le nombre d’or.','x = {1 + √5/2} ≈ 1,618','(−1)² − 4 × 1 × (−1) = 5 // (1 + √5) ÷ 2 ≈ 1,618','L’autre solution est négative.'],
 ['Sans calculatrice, montre que son inverse est égal au nombre moins 1.','x(x − 1) = 1, donc {1/x} = x − 1.','On divise les deux côtés de l’équation par x, qui n’est pas nul.']]},
{n:3,s:'Avec des racines et des fractions',t:'Résous et vérifie chaque solution.',a:[
 ['√(x + 7) = x − 5','x = 9','Élève au carré. // x + 7 = x² − 10x + 25 // x² − 11x + 18 = 0 // (x − 9)(x − 2) = 0','Vérifie x = 9. // √16 = 4 et 9 − 5 = 4','Vérifie x = 2 : √9 = 3, mais 2 − 5 = −3. On rejette x = 2.'],
 ['x + {12/x} = 8','x = 2 ou x = 6','x ≠ 0. Multiplie par x. // x² + 12 = 8x // (x − 2)(x − 6) = 0','2 + 12 ÷ 2 = 8 // 6 + 12 ÷ 6 = 8'],
 ['(x² − 3x)² − 2(x² − 3x) − 8 = 0','x = −1, 1, 2 ou 4','Pose u = x² − 3x. // u² − 2u − 8 = 0 // (u − 4)(u + 2) = 0','x² − 3x = 4 donne x = 4 ou x = −1.','x² − 3x = −2 donne x = 1 ou x = 2.']]}],
inequad:[
{n:1,s:'Quatre inéquations',t:'Résous et écris l’ensemble-solution en intervalle.',a:[
 ['x² − 2x − 15 > 0',']−∞, −3[ ∪ ]5, +∞[','Zéros. // (x − 5)(x + 3) = 0','Parabole ouverte vers le haut : positive à l’extérieur des zéros.'],
 ['−x² + 6x − 5 ≥ 0','[1, 5]','−(x − 1)(x − 5) = 0','Ouverte vers le bas : positive entre les zéros. Les zéros sont inclus.'],
 ['x² + 4x + 4 ≤ 0','x = −2 seulement','(x + 2)² ≤ 0','Un carré n’est jamais négatif : il reste le cas où il vaut 0.'],
 ['2x² + 3 > 0','Tous les réels','2x² est positif ou nul, donc 2x² + 3 vaut au moins 3.']]},
{n:1,s:'Trouver et corriger l’erreur',t:'Pour x² > 9, une élève écrit : x > 3.',a:[
 ['Montre qu’il manque des solutions.','x = −5 convient aussi.','(−5)² = 25, et 25 > 9.'],
 ['Écris une solution complète.',']−∞, −3[ ∪ ]3, +∞[','x² − 9 > 0 // (x − 3)(x + 3) > 0','Positif à l’extérieur des zéros −3 et 3.']]},
{n:2,s:'La boutique rentable',t:'Le profit hebdomadaire d’une boutique est P(x) = −2x² + 80x − 600, en dollars, où x est le nombre d’articles fabriqués.',a:[
 ['Entre quelles quantités la boutique fait-elle un profit ?','De 11 à 29 articles','−2(x² − 40x + 300) = 0 // (x − 10)(x − 30) = 0','P est positif strictement entre 10 et 30. Le nombre d’articles est entier.'],
 ['Pour combien d’articles le profit est-il d’au moins 150 $ ?','De 15 à 25 articles','−2x² + 80x − 750 ≥ 0 // x² − 40x + 375 ≤ 0 // (x − 15)(x − 25) ≤ 0'],
 ['Un profit de 250 $ est-il possible ? Prouve ta réponse.','Non, le maximum est 200 $.','Sommet : x = 20. // −2 × 20² + 80 × 20 − 600 = 200']]},
{n:2,s:'L’enclos assez grand',t:'On dispose de 60 m de clôture pour un enclos rectangulaire. Son aire doit être d’au moins 200 m².',a:[
 ['Traduis par une inéquation où x est la largeur.','x(30 − x) ≥ 200','Demi-périmètre. // 60 ÷ 2 = 30'],
 ['Quelles largeurs sont possibles ?','De 10 m à 20 m','−x² + 30x − 200 ≥ 0 // x² − 30x + 200 ≤ 0 // (x − 10)(x − 20) ≤ 0'],
 ['Pourquoi trouve-t-on deux valeurs limites ? Que représentent-elles ?','10 et 20 : c’est le même enclos, 10 m sur 20 m, tourné.','Si la largeur est 10, la longueur est 20, et l’inverse.']]},
{n:3,s:'Le paramètre qui garantit le signe',t:'Soit f(x) = x² + kx + (k + 3).',a:[
 ['Pour quelles valeurs de k la fonction f est-elle strictement positive pour tout x ?','−2 < k < 6','Il faut un discriminant négatif. // k² − 4(k + 3) < 0 // k² − 4k − 12 < 0 // (k − 6)(k + 2) < 0'],
 ['Pour k = 6, quel est l’ensemble-solution de f(x) > 0 ?','Tous les réels sauf −3','x² + 6x + 9 = (x + 3)²','Ce carré est nul seulement si x = −3.']]},
{n:3,s:'Une inéquation avec un quotient',t:'On veut résoudre {x² − 4x/x − 3} ≤ 0.',i:'Étudie le signe du numérateur et du dénominateur dans un tableau de signes.',a:[
 ['',']−∞, 0] ∪ ]3, 4]','Zéros du numérateur : 0 et 4. Zéro du dénominateur : 3, valeur interdite.','Signe sur chaque intervalle. x < 0 : numérateur +, dénominateur −, quotient −.','0 < x < 3 : −, −, quotient +.','3 < x < 4 : −, +, quotient −.','x > 4 : +, +, quotient +.','On garde les intervalles négatifs, avec les zéros 0 et 4, mais sans 3.']]}],
regle4:[
{n:1,s:'Trois situations, trois méthodes',t:'Trouve la règle de chaque fonction quadratique.',a:[
 ['Sommet (−2, 5), passe par (1, −13).','y = −2(x + 2)² + 5','−13 = a × 3² + 5 // a = −18 ÷ 9 = −2'],
 ['Zéros −3 et 4, passe par (2, −20).','y = 2(x + 3)(x − 4)','−20 = a × 5 × (−2) // a = 2'],
 ['Passe par (0, 6), (4, 6) et (1, 0).','y = 2x² − 8x + 6','(0, 6) et (4, 6) sont à la même hauteur : l’axe est x = 2.','y = a(x − 2)² + k : // 4a + k = 6 // a + k = 0 // 3a = 6','a = 2 et k = −2. // 2(x − 2)² − 2']]},
{n:2,s:'L’arche du parc',t:'Une arche parabolique mesure 12 m de large au sol. À 1 m du bord, elle a une hauteur de 2,2 m.',a:[
 ['Trouve sa règle, avec l’origine à un bord.','y = −0,2x(x − 12)','Zéros 0 et 12. Point (1, 2,2). // 2,2 = a × 1 × (−11) // a = −0,2'],
 ['Quelle est sa hauteur maximale ?','7,2 m','−0,2 × 6 × (−6) = 7,2'],
 ['Un camion de 4 m de large et de 6 m de haut peut-il passer au centre ?','Oui','Les côtés du camion sont à x = 4 et x = 8. // −0,2 × 4 × (−8) = 6,4','6,4 m dépasse 6 m : il reste 40 cm.'],
 ['Quelle est la largeur maximale d’un camion de 5 m de haut ? Arrondis au dixième.','Environ 6,6 m','−0,2(x − 6)² + 7,2 = 5 // (x − 6)² = 11 // √11 ≈ 3,32','2 × 3,32 = 6,64']]},
{n:2,s:'Le lancer au basket',t:'Un ballon part de 2 m de hauteur. Il atteint 5 m, sa hauteur maximale, à 3 m du joueur (distance au sol). Le panier est à 3,05 m de hauteur, à 5,4 m du joueur.',a:[
 ['Trouve la règle de la trajectoire.','y = −{1/3}(x − 3)² + 5','Sommet (3, 5), point (0, 2). // 2 = a × 9 + 5 // a = −3 ÷ 9 = −{1/3}'],
 ['Le ballon passe-t-il exactement au centre du panier ? Sinon, de combien le manque-t-il ?','Presque : à 5,4 m, il est à 3,08 m, soit 3 cm trop haut.','−(5,4 − 3)² ÷ 3 + 5 = 3,08 // 3,08 − 3,05 = 0,03'],
 ['À quelle distance du joueur le ballon tomberait-il au sol, sans panier ? Arrondis au centième.','Environ 6,87 m','(x − 3)² = 15 // 3 + √15 ≈ 6,87']]},
{n:2,s:'Trois points quelconques',t:'Une parabole passe par (1, 3), (2, 8) et (−1, 5).',i:'Remplace dans y = ax² + bx + c : tu obtiens trois équations.',a:[
 ['Trouve sa règle.','y = 2x² − x + 2','Les trois équations. // a + b + c = 3 // 4a + 2b + c = 8 // a − b + c = 5','Première moins troisième. // 2b = −2 // b = −1','Alors a + c = 4 et 4a + c = 10. // 3a = 6 // a = 2','c = 4 − 2 = 2'],
 ['Vérifie avec le point (2, 8).','Le point convient.','2 × 2² − 2 + 2 = 8']]},
{n:3,s:'Une seule information de trop',t:'Une parabole a pour sommet (3, −4). La distance entre ses deux zéros est de 8.',a:[
 ['Trouve sa règle.','y = {1/4}(x − 3)² − 4','Les zéros sont à 4 unités de l’axe. // 3 − 4 = −1 // 3 + 4 = 7','0 = a × 4² − 4 // a = 4 ÷ 16 = {1/4}'],
 ['Montre que, pour toute parabole, la distance D entre les zéros vérifie D² = −{4k/a}.','La relation est démontrée.','a(x − h)² + k = 0 // x = h ± √(−k/a)','La distance est 2√(−k/a). On l’élève au carré.'],
 ['Une parabole avec a = −2 a des zéros éloignés de 6. Quel est son maximum ?','18','36 = −4k ÷ (−2) = 2k // k = 36 ÷ 2 = 18']]},
{n:3,s:'La parabole et le triangle',t:'Une parabole ouverte vers le bas a pour zéros 1 et 7. Le triangle formé par les deux zéros et le sommet a une aire de 27 unités carrées.',a:[
 ['Trouve la règle.','y = −(x − 1)(x − 7)','Base. // 7 − 1 = 6','Hauteur. // 27 × 2 ÷ 6 = 9','Sommet (4, 9). // 9 = a × 3 × (−3) // a = −1'],
 ['Trouve les points de la parabole qui forment, avec les zéros, un triangle d’aire 15.','(2, 5) et (6, 5) au-dessus de l’axe ; et, sous l’axe, x = 4 ± √14 avec y = −5','Hauteur. // 15 × 2 ÷ 6 = 5','y = 5 : // −(x − 4)² + 9 = 5 // (x − 4)² = 4','y = −5 : // (x − 4)² = 14']]}],
quadprob:[
{n:1,s:'Le ballon par-dessus le mur',t:'La trajectoire d’un ballon est y = −0,1x² + 1,2x + 0,4, en mètres. Un mur de 3,5 m se trouve à 10 m du départ.',a:[
 ['Le ballon passe-t-il au-dessus du mur ?','Non : à 10 m, il est à 2,4 m.','−0,1 × 10² + 1,2 × 10 + 0,4 = 2,4'],
 ['À quelles distances le mur pourrait-il être placé pour que le ballon passe ? Arrondis au dixième.','Entre 3,8 m et 8,2 m environ','Résous y = 3,5. // −0,1x² + 1,2x − 3,1 = 0 // x² − 12x + 31 = 0 // (x − 6)² = 5','6 − √5 ≈ 3,8 // 6 + √5 ≈ 8,2']]},
{n:2,s:'La clôture le long de la rivière',t:'Une fermière a 120 m de clôture pour un terrain rectangulaire au bord d’une rivière. Le côté de la rivière n’a pas besoin de clôture.',a:[
 ['Exprime l’aire en fonction de la largeur x, perpendiculaire à la rivière.','A(x) = x(120 − 2x)','Deux largeurs et une longueur. // 120 − 2x'],
 ['Trouve les dimensions qui donnent l’aire maximale.','30 m sur 60 m, pour 1 800 m²','Zéros 0 et 60 : le sommet est à x = 30. // 30 × (120 − 60) = 1800'],
 ['Elle décide de partager le terrain en deux avec une clôture parallèle aux largeurs, avec les mêmes 120 m. Quelle est la nouvelle aire maximale ?','1 200 m²','A(x) = x(120 − 3x), zéros 0 et 40. // 20 × (120 − 60) = 1200']]},
{n:2,s:'Le prix juste',t:'Un artisan vend 60 lampes par mois à 40 $. Une lampe lui coûte 16 $. S’il baisse le prix de 1 $, il vend 5 lampes de plus par mois.',a:[
 ['Écris le profit P(x), où x est la baisse de prix en dollars.','P(x) = (24 − x)(60 + 5x)','Profit par lampe. // 40 − x − 16 = 24 − x'],
 ['Quel prix donne le profit maximal, et quel est ce profit ?','34 $ ; 1 620 $','Zéros. // 24 et −12 // (24 − 12) ÷ 2 = 6','(24 − 6) × (60 + 30) = 1620 // 40 − 6 = 34'],
 ['Il veut au moins 1 500 $ de profit. Quels prix entiers peut-il choisir ?','De 30 $ à 38 $','−5(x − 6)² + 1620 ≥ 1500 // (x − 6)² ≤ 24','√24 ≈ 4,9 : x va de 2 à 10 si x est entier. // 40 − 10 = 30 // 40 − 2 = 38']]},
{n:2,s:'Deux projectiles',t:'Un drone lâche une balle : sa hauteur est h₁(t) = −5t² + 45. Au même instant, une balle est lancée du sol : h₂(t) = −5t² + 30t.',a:[
 ['Quand les deux balles sont-elles à la même hauteur, et à quelle hauteur ?','À 1,5 s ; 33,75 m','−5t² + 45 = −5t² + 30t // t = 45 ÷ 30 = 1,5','−5 × 1,5² + 45 = 33,75'],
 ['Laquelle touche le sol en premier ?','Celle du drone, après 3 s ; l’autre, après 6 s.','−5t² + 45 = 0 // t² = 9 // t = 3','−5t(t − 6) = 0 // t = 6'],
 ['Quelle hauteur maximale la deuxième atteint-elle ?','45 m','−5 × 3² + 30 × 3 = 45']]},
{n:3,s:'La fenêtre normande',t:'Une fenêtre est formée d’un rectangle surmonté d’un demi-cercle dont le diamètre est la largeur du rectangle. Son contour extérieur mesure 6 m. Soit r le rayon.',i:'Exprime d’abord la hauteur du rectangle en fonction de r.',a:[
 ['Montre que l’aire est A(r) = 6r − (2 + {π/2})r².','L’expression est démontrée.','Contour : base 2r, deux hauteurs h, demi-cercle πr. // 2r + 2h + πr = 6 // h = {6 − 2r − πr/2}','Aire : 2rh + {πr²/2}. // r(6 − 2r − πr) + {πr²/2} // 6r − 2r² − {πr²/2}'],
 ['Quel rayon donne l’aire maximale ? Arrondis au centième.','Environ 0,84 m','6 ÷ (2 × (2 + π ÷ 2)) ≈ 0,84'],
 ['Calcule la hauteur du rectangle pour ce rayon. Que remarques-tu ?','Environ 0,84 m : elle est égale au rayon.','(6 − 2 × 0,84 − π × 0,84) ÷ 2 ≈ 0,84']]},
{n:3,s:'La distance la plus courte',t:'Un bateau A est à 13 km à l’est d’un port et avance vers l’ouest à 6 km/h. Un bateau B est au port et part vers le nord à 4 km/h, au même moment.',a:[
 ['Exprime le carré de la distance entre les bateaux après t heures.','D²(t) = 52t² − 156t + 169','A est à 13 − 6t km du port, B à 4t km. Pythagore. // (13 − 6t)² + (4t)² // 169 − 156t + 36t² + 16t²'],
 ['Quand sont-ils le plus proches, et à quelle distance ? Arrondis au centième.','Après 1 h 30 ; environ 7,21 km','Sommet. // 156 ÷ 104 = 1,5','52 × 1,5² − 156 × 1,5 + 169 = 52 // √52 ≈ 7,21'],
 ['Pourquoi a-t-on le droit de chercher le minimum de D² plutôt que celui de D ?','La racine carrée est une fonction croissante.','D est positive : plus D² est petit, plus D est petite.']]}],
escalier:[
{n:1,s:'Calculer des parties entières',t:'[x] désigne le plus grand entier inférieur ou égal à x.',a:[
 ['Calcule [4,9], [−2,3], [−5] et [{17/4}].','4 ; −3 ; −5 ; 4','−2,3 est entre −3 et −2 : on prend −3.','17 ÷ 4 = 4,25'],
 ['Calcule 3[2,6] − [−1,1].','8','3 × 2 − (−2) = 8'],
 ['Pour quelles valeurs de x a-t-on [x] = 6 ? Et [x] = −2 ?','[6, 7[ ; [−2, −1[','La borne de gauche est comprise, celle de droite ne l’est pas.'],
 ['Résous [x − 3] = 5.','[8, 9[','5 ≤ x − 3 < 6 // 8 ≤ x < 9']]},
{n:1,s:'Tracer et décrire',t:'Trace f(x) = [x] pour x entre −3 et 3.',l:9,a:[
 ['Décris les marches : longueur, hauteur, points pleins et points vides.','Longueur 1, contremarche 1 ; point plein à gauche, point vide à droite.','Par exemple, sur [1, 2[ la fonction vaut 1.'],
 ['f(2,99) et f(3) sont-ils égaux ? Explique.','Non : 2 et 3.','La fonction saute exactement à x = 3.'],
 ['L’image de f contient-elle 1,5 ?','Non','Une partie entière est toujours un nombre entier.']]},
{n:2,s:'Le taxi du village',t:'Un taxi demande 4 $ au départ, plus 1,75 $ pour chaque kilomètre complet parcouru.',a:[
 ['Écris la règle du prix P(x) pour x kilomètres.','P(x) = 1,75[x] + 4','[x] compte les kilomètres complets.'],
 ['Calcule le prix pour 8,7 km, puis pour 9 km.','18 $ et 19,75 $','1,75 × 8 + 4 = 18 // 1,75 × 9 + 4 = 19,75'],
 ['Un client a payé 25 $. Quelles distances a-t-il pu parcourir ?','De 12 km inclus à 13 km exclus','1,75[x] = 21 // [x] = 21 ÷ 1,75 = 12'],
 ['Peut-on payer exactement 20 $ ? Justifie.','Non','1,75[x] = 16 // 16 ÷ 1,75 ≈ 9,14','[x] devrait être un entier.']]},
{n:2,s:'Arrondir autrement',t:'La partie entière coupe toujours vers le bas.',a:[
 ['Montre avec x = 3,2 et x = 3,8 que [x + 0,5] arrondit à l’unité la plus proche.','3 et 4','[3,2 + 0,5] = [3,7] = 3','[3,8 + 0,5] = [4,3] = 4'],
 ['Écris une expression qui arrondit x au dixième le plus proche. Vérifie avec 2,47.','{[10x + 0,5]/10}','[24,7 + 0,5] = [25,2] = 25 // 25 ÷ 10 = 2,5'],
 ['Un stationnement fait payer chaque heure commencée. Montre que −[−x] compte ces heures pour x = 2,3 et x = 2.','3 et 2','−[−2,3] = −(−3) = 3','−[−2] = 2']]},
{n:3,s:'La partie fractionnaire',t:'On définit g(x) = x − [x].',a:[
 ['Calcule g(3,7), g(5) et g(−1,2).','0,7 ; 0 ; 0,8','−1,2 − (−2) = 0,8'],
 ['Quelle est l’image de g ? Justifie.','[0, 1[','[x] ≤ x < [x] + 1, donc 0 ≤ x − [x] < 1.'],
 ['Montre que g se répète à chaque unité, c’est-à-dire que g(x + 1) = g(x).','g(x + 1) = x + 1 − [x + 1] = x + 1 − [x] − 1 = g(x)','Ajouter 1 à x ajoute exactement 1 à sa partie entière.'],
 ['Trouve tous les x entre 0 et 4 pour lesquels g(x) = {x/5}.','x = 0 ; 1,25 ; 2,5 ; 3,75','Pose n = [x]. // x − n = {x/5} // {4x/5} = n // x = 1,25n','n = 0, 1, 2 et 3. Dans chaque cas, vérifie que [x] = n : c’est vrai.']]},
{n:3,s:'[x + y] et [x] + [y]',t:'Une élève affirme que [x + y] = [x] + [y] pour tous les réels.',a:[
 ['Donne un contre-exemple.','x = 0,6 et y = 0,7','[1,3] = 1, mais [0,6] + [0,7] = 0'],
 ['Prouve que la différence entre [x + y] et [x] + [y] est toujours 0 ou 1.','La somme des deux parties fractionnaires est entre 0 et 2.','Écris x = [x] + a et y = [y] + b, avec a et b dans [0, 1[.','x + y = [x] + [y] + (a + b), et 0 ≤ a + b < 2.','Si a + b < 1, la différence est 0. Sinon, elle est 1.']]}],
escparam:[
{n:1,s:'Lire les paramètres',t:'Soit f(x) = −3[{1/2}(x − 1)] + 4.',a:[
 ['Trouve la longueur d’une marche, la hauteur de la contremarche et le sens de variation.','Longueur 2, contremarche 3, fonction décroissante','Longueur = 1 ÷ |b|. // 1 ÷ 0,5 = 2','Contremarche = |a| = 3. a négatif et b positif : décroissante.'],
 ['Donne le point plein d’une marche et trace trois marches.','(1, 4) ; puis (3, 1) et (5, −2)','Le point (h, k) est un point plein. On avance de 2 et on descend de 3.'],
 ['Calcule f(6) et f(0).','−2 et 7','{1/2} × 5 = 2,5 et [2,5] = 2 // −3 × 2 + 4 = −2','{1/2} × (−1) = −0,5 et [−0,5] = −1 // −3 × (−1) + 4 = 7']]},
{n:1,s:'Quatre signes, quatre dessins',t:'On compare f(x) = [x], g(x) = −[x], p(x) = [−x] et q(x) = −[−x].',a:[
 ['Pour chaque fonction, calcule l’image de 1,5.','1 ; −1 ; −2 ; 2','[−1,5] = −2 et −(−2) = 2'],
 ['Dis lesquelles sont croissantes, et dans lesquelles le point plein est à droite de la marche.','Croissantes : f et q ; point plein à droite : p et q','Même signe pour a et b : croissante.','b négatif : le point plein passe à droite.']]},
{n:2,s:'Deux règles, une même fonction ?',t:'On compare f(x) = 2[x − 3] + 5 et g(x) = 2[x] − 1.',a:[
 ['Calcule f et g pour x = 4,2 et x = −1,5. Que remarques-tu ?','7 et 7 ; −5 et −5 : les valeurs sont égales.','2 × 1 + 5 = 7 // 2 × 4 − 1 = 7','2 × (−5) + 5 = −5 // 2 × (−2) − 1 = −5'],
 ['Prouve que f = g.','[x − 3] = [x] − 3','2([x] − 3) + 5 = 2[x] − 6 + 5 = 2[x] − 1'],
 ['Écris une troisième règle pour cette fonction, avec h = 1.','2[x − 1] + 1','2([x] − 1) + k = 2[x] − 1 // k = 1']]},
{n:2,s:'Un abonnement qui change',t:'Le coût d’un forfait est C(x) = 5[{x/10}] + 20, où x est le nombre de gigaoctets utilisés.',a:[
 ['Interprète les nombres 5, 10 et 20.','20 $ de base, et 5 $ pour chaque tranche complète de 10 Go','b = {1/10} donne des marches de longueur 10.'],
 ['L’entreprise augmente la base de 3 $ et réduit les tranches à 8 Go. Écris la nouvelle règle.','C₂(x) = 5[{x/8}] + 23','La base passe à 23, et b devient {1/8}.'],
 ['Compare les coûts pour 45 Go.','40 $ avant, 48 $ après','[4,5] = 4 // 5 × 4 + 20 = 40','[5,625] = 5 // 5 × 5 + 23 = 48']]},
{n:3,s:'Les paramètres inconnus',t:'Une fonction f(x) = a[b(x − h)] + k est croissante. Ses points pleins sont à gauche. Elle a un point plein en (−1, 2) et le suivant en (3, 7).',a:[
 ['Trouve une règle.','f(x) = 5[{1/4}(x + 1)] + 2','Longueur. // 3 + 1 = 4','Contremarche. // 7 − 2 = 5','a et b sont positifs.'],
 ['Calcule f(20).','27','21 ÷ 4 = 5,25 // 5 × 5 + 2 = 27'],
 ['La fonction passe-t-elle par une image de 100 ? Et de 102 ?','Non pour 100, oui pour 102','5n + 2 = 100 // n = 98 ÷ 5 = 19,6','5n + 2 = 102 // n = 100 ÷ 5 = 20']]},
{n:3,s:'Un escalier sur une droite',t:'On compare la droite y = {3/4}x et la fonction f(x) = 3[{x/4}].',a:[
 ['Où se touchent-elles ?','Aux points dont l’abscisse est un multiple de 4','f(x) = {3/4}x donne [{x/4}] = {x/4}, donc {x/4} est un entier.'],
 ['Prouve que l’escalier n’est jamais au-dessus de la droite.','[{x/4}] ≤ {x/4}','On multiplie par 3, un nombre positif.'],
 ['Quel est le plus grand écart vertical possible ? Est-il atteint ?','Il est toujours inférieur à 3 ; 3 n’est jamais atteint.','{x/4} − [{x/4}] est dans [0, 1[. On multiplie par 3.']]}],
escprop:[
{n:1,s:'Tout savoir sur une fonction',t:'Soit f(x) = 4[{1/3}(x + 2)] − 8.',a:[
 ['Donne le domaine et l’image.','Tous les réels ; les multiples de 4','4n − 8 = 4(n − 2), où n est un entier.'],
 ['Trouve tous les zéros.','[4, 7[','4[{1/3}(x + 2)] = 8 // [{1/3}(x + 2)] = 2','2 ≤ {1/3}(x + 2) < 3 // 6 ≤ x + 2 < 9 // 4 ≤ x < 7'],
 ['Calcule l’ordonnée à l’origine.','−8','{2/3} a une partie entière de 0. // 4 × 0 − 8 = −8'],
 ['Pour quelles valeurs de x la fonction est-elle strictement positive ?','[7, +∞[','La fonction est croissante et la marche suivante commence à x = 7.']]},
{n:1,s:'Trois équations',t:'Résous et écris les solutions en intervalle.',a:[
 ['2[x + 1] − 3 = 7','[4, 5[','[x + 1] = 5 // 5 ≤ x + 1 < 6'],
 ['−[{x/2}] + 6 = 4','[4, 6[','[{x/2}] = 2 // 2 ≤ {x/2} < 3'],
 ['3[2x] + 1 = 9','Aucune solution','[2x] = 8 ÷ 3 ≈ 2,67','Une partie entière est un nombre entier.']]},
{n:2,s:'Points de fidélité',t:'Un magasin donne 50 points par tranche complète de 20 $ d’achat, plus 30 points de bienvenue.',a:[
 ['Combien de points donne un achat de 137 $ ?','330 points','137 ÷ 20 = 6,85 // 50 × 6 + 30 = 330'],
 ['Quels montants donnent exactement 480 points ?','De 180 $ inclus à 200 $ exclus','50n + 30 = 480 // n = 450 ÷ 50 = 9 // 9 × 20 = 180'],
 ['Il faut 1 000 points pour un cadeau. Quel est le montant minimal d’un seul achat ?','400 $','50n + 30 ≥ 1000 // n ≥ 19,4, donc n = 20 // 20 × 20 = 400'],
 ['Est-il plus avantageux de faire un achat de 50 $ ou deux achats de 25 $, sans les points de bienvenue ?','C’est égal : 100 points.','[2,5] = 2 et 2 × 50 = 100','[1,25] = 1 et 2 × 50 = 100','Mais un achat de 70 $ donne 150 points et deux achats de 35 $ seulement 100 : regrouper n’est jamais moins bon.']]},
{n:2,s:'La batterie',t:'L’affichage d’une batterie indique 100 % au départ et baisse de 5 % toutes les 12 minutes complètes.',a:[
 ['Écris la règle de l’affichage A(t), avec t en minutes.','A(t) = −5[{t/12}] + 100','À 0 minute, l’affichage est 100.'],
 ['Pendant quel intervalle affiche-t-elle 35 % ?','[156, 168[ minutes','−5n + 100 = 35 // n = 13 // 13 × 12 = 156'],
 ['Quand affiche-t-elle 0 % pour la première fois, en heures ?','Après 4 h','n = 100 ÷ 5 = 20 // 20 × 12 = 240 // 240 ÷ 60 = 4']]},
{n:3,s:'Équation avec escalier et droite',t:'Résous [x] = 2x − 5.',i:'Le membre de droite doit être un entier n, et n ≤ x < n + 1.',a:[
 ['','x = 4,5 et x = 5','Pose n = [x]. // 2x − 5 = n // x = {n + 5/2}','Condition n ≤ {n + 5/2} < n + 1. // 2n ≤ n + 5, donc n ≤ 5 // n + 5 < 2n + 2, donc n > 3','n = 4 donne x = 4,5 ; n = 5 donne x = 5.','Vérifie. // 2 × 4,5 − 5 = 4 // 2 × 5 − 5 = 5']]},
{n:3,s:'Deux forfaits, un seul choix',t:'Le stationnement A coûte 3 $ par tranche complète de 20 minutes, plus 5 $. Le stationnement B coûte 4 $ par tranche complète de 30 minutes, plus 6 $.',a:[
 ['Calcule les prix pour 1 h 10 et pour 2 h.','1 h 10 : 14 $ et 14 $ ; 2 h : 23 $ et 22 $','70 minutes. // 3 × 3 + 5 = 14 // 4 × 2 + 6 = 14','120 minutes. // 3 × 6 + 5 = 23 // 4 × 4 + 6 = 22'],
 ['Pour quelles durées de moins de 2 h le stationnement A est-il strictement moins cher ?','[0, 20[, [30, 40[ et [90, 100[ minutes','Fais un tableau par intervalle. A : 5, 8, 11, 14, 17, 20 (change à 20, 40, 60, 80, 100). B : 6, 10, 14, 18 (change à 30, 60, 90).','[0, 20[ : 5 < 6. [20, 30[ : 8 > 6. [30, 40[ : 8 < 10. [40, 60[ : 11 > 10.','[60, 80[ : 14 = 14. [80, 90[ : 17 > 14. [90, 100[ : 17 < 18. [100, 120[ : 20 > 18.']]}],
escregle:[
{n:1,s:'De la table à la règle',t:'Le prix d’envoi d’un colis change avec sa masse : 7 $ de 0 à moins de 2 kg, 10 $ de 2 à moins de 4 kg, 13 $ de 4 à moins de 6 kg, et ainsi de suite.',a:[
 ['Trouve la règle.','P(m) = 3[{m/2}] + 7','Longueur des marches 2, contremarche 3, départ (0, 7).'],
 ['Quel est le prix pour 13,5 kg ?','25 $','13,5 ÷ 2 = 6,75 // 3 × 6 + 7 = 25'],
 ['Quelle masse maximale peut-on envoyer avec 20 $ ?','Moins de 10 kg','3n + 7 ≤ 20 // n ≤ 13 ÷ 3 ≈ 4,33, donc n = 4','La marche n = 4 va de 8 à 10 kg.']]},
{n:1,s:'Un escalier qui descend',t:'Le réservoir d’une machine contient 60 L. Toutes les 5 minutes exactement, elle prend 4 L d’un coup.',a:[
 ['Trouve la règle du volume V(t).','V(t) = −4[{t/5}] + 60','À t = 5, la machine prend 4 L : le point plein est à gauche de la marche.'],
 ['Quel volume reste-t-il après 33 minutes ?','36 L','−4 × 6 + 60 = 36'],
 ['Quand le réservoir est-il vide ?','Après 75 minutes','60 ÷ 4 = 15 // 15 × 5 = 75']]},
{n:2,s:'Le salaire et les primes',t:'Une vendeuse gagne 480 $ par semaine, plus une prime de 35 $ pour chaque 400 $ de ventes complètes.',a:[
 ['Écris la règle de son salaire S(v).','S(v) = 35[{v/400}] + 480','400 $ de ventes donnent une marche.'],
 ['Elle a gagné 690 $. Entre quels montants sont ses ventes ?','De 2 400 $ inclus à 2 800 $ exclus','35n = 210 // n = 6 // 6 × 400 = 2400'],
 ['On lui propose plutôt 480 $ plus 8 % des ventes. Quel choix est le meilleur pour 2 390 $ de ventes ?','Les 8 % : 671,20 $ contre 655 $','[5,975] = 5 // 35 × 5 + 480 = 655','0,08 × 2390 + 480 = 671,2'],
 ['Existe-t-il un montant pour lequel les primes sont plus avantageuses que 8 % ? Prouve-le.','Oui, par exemple 400 $ de ventes','Primes : 35 $. Pourcentage. // 0,08 × 400 = 32','Au début de chaque marche : 35n contre 32n.']]},
{n:2,s:'Heures commencées',t:'Un centre de location fait payer 12 $ par heure commencée, avec un minimum d’une heure. Ainsi, 2 h 01 coûte le prix de 3 heures et 2 h coûte le prix de 2 heures.',a:[
 ['Écris une règle avec une partie entière, pour x > 0 en heures.','C(x) = −12[−x]','−[−x] arrondit vers le haut. // −12 × [−2,02] = 36'],
 ['Où sont les points pleins de ce graphique ?','À droite de chaque marche','Pour x = 2, on paie encore 24 $.'],
 ['Un client paie 84 $. Donne les durées possibles.',']6, 7] heures','84 ÷ 12 = 7']]},
{n:3,s:'Retrouver la règle avec des indices',t:'Une fonction en escalier f est décroissante. Une de ses marches occupe l’intervalle [2, 7[ à la hauteur 9. Une autre marche est à la hauteur −3 et commence en x = 22.',a:[
 ['Trouve la règle.','f(x) = −3[{1/5}(x − 2)] + 9','Longueur. // 7 − 2 = 5','De x = 2 à x = 22, il y a 4 marches. // 20 ÷ 5 = 4','Contremarche. // (9 + 3) ÷ 4 = 3'],
 ['Trouve ses zéros.','[17, 22[','[{1/5}(x − 2)] = 3 // 15 ≤ x − 2 < 20'],
 ['Une élève propose f(x) = 3[−{1/5}(x − 2)] + 9. Montre que c’est une autre fonction.','Pour x = 3, la sienne donne 6 et non 9.','−{1/5} × 1 = −0,2 et [−0,2] = −1 // 3 × (−1) + 9 = 6','Les points pleins de sa fonction sont à droite.']]},
{n:3,s:'La meilleure offre au kilomètre',t:'La compagnie A demande 30 $ plus 8 $ par tranche complète de 50 km. La compagnie B demande un prix proportionnel : 0,25 $ par km.',a:[
 ['À partir de quelle distance A est-elle toujours moins chère ou égale ?','À partir de 312 km','Sur la marche n, c’est-à-dire de 50n à 50n + 50 km, A coûte 30 + 8n. B coûte autant à cette distance : // 0,25x = 30 + 8n // x = 120 + 32n','n = 6, de 300 à 350 km : B est moins chère avant 312 km, puis A gagne. // 120 + 32 × 6 = 312','n = 7, de 350 à 400 km : 344 est avant le début de la marche, donc A gagne partout. // 120 + 32 × 7 = 344','n = 8 et plus : 120 + 32n reste plus petit que 50n, donc A gagne toujours.'],
 ['A est-elle parfois moins chère avant 300 km ? Vérifie les marches n = 4 et n = 5.','Oui : de 248 à 250 km, puis de 280 à 300 km','n = 4, de 200 à 250 km. // 120 + 32 × 4 = 248','n = 5, de 250 à 300 km. // 120 + 32 × 5 = 280','C’est pourquoi on vérifie marche par marche.']]}],
systemes4:[
{n:1,s:'Trois systèmes, trois méthodes',t:'Résous chaque système par la méthode qui te semble la plus courte et vérifie.',a:[
 ['y = 3x − 7 et y = −2x + 8','(3, 2)','Comparaison. // 3x − 7 = −2x + 8 // 5x = 15 // x = 3','3 × 3 − 7 = 2'],
 ['x = 2y + 1 et 3x − 4y = 11','(9, 4)','Substitution. // 3(2y + 1) − 4y = 11 // 2y = 8 // y = 4','2 × 4 + 1 = 9'],
 ['5x + 3y = 1 et 2x − 6y = 22','(2, −3)','Réduction : multiplie la première par 2. // 10x + 6y = 2 // 12x = 24 // x = 2','5 × 2 + 3y = 1 // y = −9 ÷ 3 = −3']]},
{n:1,s:'Aucune, une ou une infinité ?',t:'Soit le système 2x − 3y = 6 et 4x + my = n.',a:[
 ['Pour quelle valeur de m n’y a-t-il pas une solution unique ?','m = −6','Les droites sont parallèles si les coefficients sont proportionnels. // 2 × 2 = 4 // 2 × (−3) = −6'],
 ['Pour ce m, quelle valeur de n donne une infinité de solutions ?','n = 12','2 × 6 = 12']]},
{n:2,s:'Le mélange de noix',t:'Un marchand mélange des noix à 14 $ le kilogramme et des arachides à 6 $ le kilogramme pour obtenir 20 kg d’un mélange à 9 $ le kilogramme.',a:[
 ['Pose un système et trouve les deux masses.','7,5 kg de noix et 12,5 kg d’arachides','x + y = 20 // 14x + 6y = 180','Remplace y. // 14x + 6(20 − x) = 180 // 8x = 60 // x = 7,5','20 − 7,5 = 12,5'],
 ['Il n’a que 6 kg de noix. Combien de kilogrammes du même mélange peut-il faire ?','16 kg','Proportion de noix. // 7,5 ÷ 20 = 0,375 // 6 ÷ 0,375 = 16']]},
{n:2,s:'Contre le courant',t:'Un bateau parcourt 48 km en 2 h dans le sens du courant et revient en 3 h.',a:[
 ['Trouve sa vitesse en eau calme et la vitesse du courant.','20 km/h et 4 km/h','b + c = 48 ÷ 2 = 24 // b − c = 48 ÷ 3 = 16','2b = 40 // b = 20 // c = 4'],
 ['Le courant double. Combien de temps prendrait l’aller-retour ? Arrondis à la minute.','Environ 5 h 43 min','48 ÷ 28 ≈ 1,714 // 48 ÷ 12 = 4','1,714 + 4 = 5,714 // 0,714 × 60 ≈ 43']]},
{n:2,s:'Le nombre renversé',t:'La somme des chiffres d’un nombre à deux chiffres est 12. Si on échange ses chiffres, le nombre augmente de 36.',a:[
 ['Trouve ce nombre.','48','Dizaine d, unité u. // d + u = 12 // 10u + d = 10d + u + 36 // 9u − 9d = 36 // u − d = 4','2u = 16 // u = 8 // d = 4','84 − 48 = 36'],
 ['Pourquoi le nombre ne peut-il jamais augmenter de 40 ?','La différence est toujours un multiple de 9.','10u + d − (10d + u) = 9(u − d)']]},
{n:3,s:'Trois inconnues',t:'Trois amis comptent leurs cartes. Aya et Bilal en ont 57 ensemble, Bilal et Chloé 71, Aya et Chloé 64.',i:'Additionne les trois égalités.',a:[
 ['Combien de cartes chacun a-t-il ?','Aya 25, Bilal 32, Chloé 39','Chaque personne est comptée deux fois. // 57 + 71 + 64 = 192 // 192 ÷ 2 = 96','Total moins la somme des deux autres. // 96 − 71 = 25 // 96 − 64 = 32 // 96 − 57 = 39'],
 ['Avec des sommes de 57, 71 et 65, qu’arrive-t-il ?','C’est impossible avec des cartes entières.','57 + 71 + 65 = 193','193 est impair : le total serait 96,5.']]},
{n:3,s:'Un système avec des inverses',t:'Résous {2/x} + {3/y} = 2 et {4/x} − {9/y} = −1.',i:'Pose u = {1/x} et v = {1/y}.',a:[
 ['','x = 2 et y = 3','2u + 3v = 2 // 4u − 9v = −1','Multiplie la première par 3 et additionne. // 6u + 9v = 6 // 10u = 5 // u = {1/2}','2 × {1/2} + 3v = 2 // v = {1/3}','Vérifie. // {2/2} + {3/3} = 2 // {4/2} − {9/3} = −1']]}],
semilin:[
{n:1,s:'Trois rencontres',t:'Trouve les points d’intersection.',a:[
 ['y = x² − 4x + 1 et y = 2x − 7','(2, −3) et (4, 1)','x² − 6x + 8 = 0 // (x − 2)(x − 4) = 0','2 × 2 − 7 = −3 // 2 × 4 − 7 = 1'],
 ['y = x² + 1 et y = 2x','(1, 2), un seul point','x² − 2x + 1 = 0 // (x − 1)² = 0','La droite est tangente.'],
 ['y = −x² + 3 et y = x + 5','Aucun','x² + x + 2 = 0 // 1² − 4 × 1 × 2 = −7']]},
{n:2,s:'Le toboggan',t:'Un toboggan a la forme de la parabole y = 0,25(x − 6)², en mètres, de x = 0 à x = 6. Une poutre droite relie le point de départ (0, 9) au point (8, 1).',a:[
 ['Trouve l’équation de la poutre.','y = −x + 9','(1 − 9) ÷ (8 − 0) = −1'],
 ['Où la poutre touche-t-elle encore la parabole prolongée ?','En (8, 1)','0,25(x² − 12x + 36) = −x + 9 // 0,25x² − 2x = 0 // 0,25x(x − 8) = 0'],
 ['Un poteau vertical relie le toboggan à la poutre. Quelle est sa longueur maximale, et où est-il ?','4 m, à x = 4','−x + 9 − 0,25(x − 6)² = −0,25x² + 2x','Sommet au milieu de 0 et 8. // −0,25 × 4² + 2 × 4 = 4']]},
{n:2,s:'Offre et demande',t:'Pour un prix de p dollars, les producteurs offrent p² + 2p centaines d’articles et les clients en demandent −8p + 144.',a:[
 ['Trouve le prix d’équilibre.','8 $','p² + 10p − 144 = 0 // (p + 18)(p − 8) = 0'],
 ['Combien d’articles sont alors échangés ?','8 000','8² + 2 × 8 = 80 // 80 × 100 = 8000'],
 ['Une taxe fait que la demande baisse de 24 centaines à chaque prix. Le nouveau prix est-il entier ?','Non, environ 7,04 $','p² + 10p − 120 = 0 // 10² + 4 × 120 = 580 // (−10 + √580) ÷ 2 ≈ 7,04']]},
{n:2,s:'Rectangle sous contraintes',t:'Un rectangle a un périmètre de 34 cm et une diagonale de 13 cm.',a:[
 ['Trouve ses dimensions avec un système.','5 cm sur 12 cm','x + y = 17 // x² + y² = 169','x² + (17 − x)² = 169 // 2x² − 34x + 120 = 0 // x² − 17x + 60 = 0 // (x − 5)(x − 12) = 0'],
 ['Existe-t-il un rectangle de même périmètre avec une diagonale de 12 cm ? Justifie.','Non','x² + (17 − x)² = 144 // 2x² − 34x + 145 = 0 // 34² − 4 × 2 × 145 = −4']]},
{n:3,s:'Trouver la tangente',t:'Soit la parabole y = x² − 2x + 4.',a:[
 ['Pour quelle valeur de b la droite y = 4x + b touche-t-elle la parabole en un seul point ? Donne ce point.','b = −5, au point (3, 7)','x² − 6x + 4 − b = 0','Discriminant nul. // 36 − 4(4 − b) = 0 // 20 + 4b = 0 // b = −5','(x − 3)² = 0 // 4 × 3 − 5 = 7'],
 ['Trouve les droites qui passent par (0, 0) et qui sont tangentes à la parabole.','y = 2x et y = −6x','x² − 2x + 4 = mx // x² − (m + 2)x + 4 = 0 // (m + 2)² = 16 // m + 2 = ±4']]},
{n:3,s:'Deux paraboles',t:'On compare y = x² − 4x + 5 et y = −x² + 6x − 3.',a:[
 ['Trouve leurs points communs.','(1, 2) et (4, 5)','2x² − 10x + 8 = 0 // x² − 5x + 4 = 0 // (x − 1)(x − 4) = 0','1 − 4 + 5 = 2 // 16 − 16 + 5 = 5'],
 ['Trouve l’équation de la droite qui passe par ces deux points.','y = x + 1','(5 − 2) ÷ (4 − 1) = 1'],
 ['Entre ces points, quel est le plus grand écart vertical entre les paraboles ?','4,5','(−x² + 6x − 3) − (x² − 4x + 5) = −2x² + 10x − 8','En x = 2,5. // −2 × 2,5² + 10 × 2,5 − 8 = 4,5']]}],
demiplans:[
{n:1,s:'Tracer deux demi-plans',t:'On considère y < 2x + 1 et x + 2y ≥ 6.',l:8,a:[
 ['Décris chaque frontière : équation, trait plein ou pointillé, côté à colorier.','y = 2x + 1 pointillée, en dessous ; y = −{1/2}x + 3 pleine, au-dessus','Isole y dans la deuxième. // 2y ≥ −x + 6 // y ≥ −{1/2}x + 3'],
 ['Le point (2, 3) est-il dans la région commune ? Et (0, 0) ?','Oui pour (2, 3), non pour (0, 0)','3 < 5 : vrai. // 2 + 2 × 3 = 8, et 8 ≥ 6 : vrai.','Pour (0, 0) : 0 ≥ 6 est faux.'],
 ['Trouve le point de rencontre des deux frontières. Fait-il partie de la solution ?','(0,8 ; 2,6) ; non','2x + 1 = −0,5x + 3 // x = 2 ÷ 2,5 = 0,8 // 2 × 0,8 + 1 = 2,6','Il est sur la frontière pointillée, qui est exclue.']]},
{n:2,s:'Le budget de la fête',t:'Un comité achète des pizzas à 18 $ et des plateaux de légumes à 12 $. Il a au plus 216 $ et veut au moins 14 plats en tout.',a:[
 ['Traduis par un système d’inéquations.','18x + 12y ≤ 216 ; x + y ≥ 14 ; x ≥ 0 ; y ≥ 0','x : pizzas, y : plateaux.'],
 ['Quel est le nombre maximal de pizzas ?','8','Avec 14 plats. // 18x + 12(14 − x) ≤ 216 // 6x ≤ 48 // x ≤ 8'],
 ['Avec 5 pizzas, combien de plateaux peut-on acheter ? Donne toutes les possibilités.','9 ou 10','5 + y ≥ 14 // y ≥ 9','18 × 5 = 90 // (216 − 90) ÷ 12 = 10,5'],
 ['Interprète le point (0, 18).','18 plateaux et aucune pizza : tout le budget est dépensé.','12 × 18 = 216']]},
{n:2,s:'Retrouver les inéquations',t:'Une région triangulaire, frontières comprises, a pour sommets A(0, 0), B(6, 0) et C(0, 4).',a:[
 ['Écris un système d’inéquations qui décrit cette région.','x ≥ 0 ; y ≥ 0 ; 2x + 3y ≤ 12','Droite BC. // pente −{4/6} = −{2/3} // y = −{2/3}x + 4','L’origine doit être acceptée. // 0 ≤ 12'],
 ['Combien de points à coordonnées entières contient-elle ?','19','Compte par ligne, avec x ≤ (12 − 3y) ÷ 2.','y = 0 : 7 points. y = 1 : 5 points (x ≤ 4,5). y = 2 : 4 points. y = 3 : 2 points (x ≤ 1,5). y = 4 : 1 point.','7 + 5 + 4 + 2 + 1 = 19']]},
{n:3,s:'Le meilleur profit',t:'Un atelier fabrique des tables et des chaises. Une table demande 3 h de travail et une chaise 1 h. Il dispose de 24 h. Il ne peut pas fabriquer plus de 14 meubles. Une table rapporte 50 $ et une chaise 20 $.',i:'Le profit maximal est à un sommet de la région.',a:[
 ['Écris les contraintes.','3x + y ≤ 24 ; x + y ≤ 14 ; x ≥ 0 ; y ≥ 0','x : tables, y : chaises.'],
 ['Trouve les sommets de la région.','(0, 0), (8, 0), (5, 9) et (0, 14)','Intersection. // 3x + y = 24 et x + y = 14 // 2x = 10 // x = 5 et y = 9','Sur l’axe des x. // 24 ÷ 3 = 8'],
 ['Quel choix rapporte le plus ?','5 tables et 9 chaises : 430 $','50 × 8 = 400 // 50 × 5 + 20 × 9 = 430 // 20 × 14 = 280']]},
{n:3,s:'Une région courbe',t:'On cherche les points qui vérifient y ≥ x² − 4 et y ≤ x + 2.',a:[
 ['Décris la région et trouve ses deux « coins ».','Au-dessus de la parabole et sous la droite ; (−2, 0) et (3, 5)','x² − 4 = x + 2 // x² − x − 6 = 0 // (x − 3)(x + 2) = 0'],
 ['Combien de points de la région ont des coordonnées entières ?','26','Pour chaque x, compte les entiers de x² − 4 à x + 2.','x = −2 : 0 à 0, 1 point. x = −1 : −3 à 1, 5 points. x = 0 : −4 à 2, 7 points.','x = 1 : −3 à 3, 7 points. x = 2 : 0 à 4, 5 points. x = 3 : 5 à 5, 1 point.','1 + 5 + 7 + 7 + 5 + 1 = 26']]}],
distance:[
{n:1,s:'Un triangle dans le plan',t:'Soit A(−2, 1), B(4, 9) et C(10, 1).',a:[
 ['Calcule la longueur de chaque côté.','AB = 10, BC = 10, AC = 12','√(6² + 8²) = 10 // √(6² + (−8)²) = 10 // 10 + 2 = 12'],
 ['Quelle est la nature du triangle ?','Isocèle en B','Deux côtés égaux. // 10² + 10² = 200, et 12² = 144','Il n’est pas rectangle.'],
 ['Trouve le milieu M de AC et montre que BM est une hauteur.','M(4, 1) ; BM est verticale et AC est horizontale.','(−2 + 10) ÷ 2 = 4','B et M ont la même abscisse, 4.'],
 ['Calcule l’aire du triangle.','48 unités carrées','12 × 8 ÷ 2 = 48']]},
{n:1,s:'Partager un segment',t:'Soit A(1, −3) et B(13, 5).',a:[
 ['Trouve le point P situé aux {3/4} de A à B.','P(10, 3)','1 + 0,75 × 12 = 10 // −3 + 0,75 × 8 = 3'],
 ['Trouve le point Q qui partage AB dans le rapport 1 : 3, à partir de A.','Q(4, −1)','1 : 3 veut dire {1/4} du segment. // 1 + 12 ÷ 4 = 4 // −3 + 8 ÷ 4 = −1'],
 ['M est le milieu de PQ. Est-ce aussi le milieu de AB ?','Oui, (7, 1)','(10 + 4) ÷ 2 = 7 // (3 − 1) ÷ 2 = 1 // (1 + 13) ÷ 2 = 7 // (−3 + 5) ÷ 2 = 1']]},
{n:2,s:'L’autre extrémité',t:'Le centre d’un cercle est C(2, −1). Un de ses diamètres a pour extrémité A(−3, 11).',a:[
 ['Trouve l’autre extrémité B.','B(7, −13)','C est le milieu. // 2 × 2 − (−3) = 7 // 2 × (−1) − 11 = −13'],
 ['Calcule le rayon.','13','√(5² + 12²) = 13'],
 ['Le point D(14, 4) est-il sur le cercle, à l’intérieur ou à l’extérieur ?','Sur le cercle','√(12² + 5²) = 13']]},
{n:2,s:'La borne de recharge',t:'Une route droite relie les villes A(0, 0) et B(48, 36), en kilomètres. On veut installer des bornes tous les 15 km à partir de A.',a:[
 ['Combien de bornes y a-t-il strictement entre A et B ?','3','√(48² + 36²) = 60 // 60 ÷ 15 = 4','La quatrième borne serait à B.'],
 ['Donne leurs coordonnées.','(12, 9), (24, 18) et (36, 27)','Chaque pas est le quart du trajet. // 48 ÷ 4 = 12 // 36 ÷ 4 = 9'],
 ['Un village est en V(30, 10). Quelle borne est la plus proche ?','(24, 18), à 10 km','√(6² + 8²) = 10','Pour (36, 27). // √(6² + 17²) ≈ 18,03','Pour (12, 9). // √(18² + 1²) ≈ 18,03']]},
{n:3,s:'Le point sur l’axe',t:'Soit A(1, 5) et B(7, 1).',a:[
 ['Trouve le point P de l’axe des x qui est à égale distance de A et de B.','P(2, 0)','P(x, 0) et PA² = PB². // (x − 1)² + 25 = (x − 7)² + 1 // −2x + 26 = −14x + 50 // 12x = 24'],
 ['Trouve le point R de l’axe des x qui rend le trajet A, R, B le plus court.','R(6, 0)','Remplace B par son reflet B’(7, −1). Le trajet A, R, B a la même longueur que A, R, B’.','Le plus court est la ligne droite de A à B’. // pente : (−1 − 5) ÷ (7 − 1) = −1','y = −x + 6, qui vaut 0 si x = 6.'],
 ['Calcule la longueur de ce trajet au centième.','Environ 8,49','√(6² + 6²) ≈ 8,49']]},
{n:3,s:'Les milieux d’un quadrilatère',t:'Soit les points A(0, 0), B(2a, 0), C(2b, 2c) et D(2d, 2e), sommets d’un quadrilatère quelconque.',a:[
 ['Trouve les milieux des quatre côtés.','(a, 0), (a + b, c), (b + d, c + e) et (d, e)','Fais la moyenne des abscisses et celle des ordonnées pour AB, BC, CD et DA.'],
 ['Prouve que ces milieux forment un parallélogramme.','Ses diagonales ont le même milieu.','Milieu de la première diagonale, de (a, 0) à (b + d, c + e). // ({a + b + d/2}, {c + e/2})','Milieu de la deuxième, de (a + b, c) à (d, e). // ({a + b + d/2}, {c + e/2})','Les diagonales se coupent en leur milieu : c’est un parallélogramme.']]}],
droites:[
{n:1,s:'Six équations de droites',t:'Trouve l’équation de chaque droite.',a:[
 ['Pente −{2/3}, passe par (6, 1).','y = −{2/3}x + 5','1 = −4 + b // b = 5'],
 ['Passe par (−2, 7) et (4, −5).','y = −2x + 3','(−5 − 7) ÷ (4 + 2) = −2 // 7 − 2 × 2 = 3'],
 ['Abscisse à l’origine 4 et ordonnée à l’origine −6.','y = {3/2}x − 6','(0 + 6) ÷ (4 − 0) = {3/2}'],
 ['Verticale, passe par (−3, 8).','x = −3','Tous ses points ont la même abscisse.'],
 ['Écris 3x − 4y + 20 = 0 sous la forme y = ax + b.','y = {3/4}x + 5','4y = 3x + 20']]},
{n:2,s:'La citerne',t:'Une citerne se vide à débit constant. Après 4 minutes, il reste 860 L. Après 11 minutes, il reste 615 L.',a:[
 ['Trouve la règle du volume.','V(t) = −35t + 1 000','(615 − 860) ÷ (11 − 4) = −35 // 860 + 35 × 4 = 1000'],
 ['Interprète la pente et l’ordonnée à l’origine.','La citerne perd 35 L par minute et contenait 1 000 L.','La pente est négative : le volume diminue.'],
 ['Quand sera-t-elle vide ? Réponds en minutes et secondes, à la seconde près.','Après 28 min 34 s','1000 ÷ 35 ≈ 28,57 // 0,5714 × 60 ≈ 34'],
 ['Une deuxième citerne de 700 L se vide à 20 L par minute. Quand contiennent-elles la même quantité ?','Après 20 minutes, 300 L','−35t + 1000 = −20t + 700 // 15t = 300 // t = 20','−35 × 20 + 1000 = 300']]},
{n:2,s:'Alignés ou non ?',a:[
 ['Les points A(−4, −5), B(2, 4) et C(8, 13) sont-ils alignés ?','Oui','(4 + 5) ÷ (2 + 4) = {3/2} // (13 − 4) ÷ (8 − 2) = {3/2}','Même pente et point B commun.'],
 ['Un point de la même droite a son ordonnée égale à son abscisse. Trouve-le.','(−2, −2)','Droite : y = 1,5x + 1. Pose y = x = k. // k = 1,5k + 1 // −0,5k = 1 // k = −2']]},
{n:2,s:'Le triangle entre trois droites',t:'Trois rues suivent les droites y = 0, y = 2x et y = −{1/2}x + 10.',a:[
 ['Trouve les trois coins du terrain triangulaire formé.','(0, 0), (20, 0) et (4, 8)','2x = −0,5x + 10 // x = 10 ÷ 2,5 = 4 // 2 × 4 = 8','−0,5x + 10 = 0 // x = 20'],
 ['Calcule son aire, si une unité vaut 10 m.','8 000 m²','20 × 8 ÷ 2 = 80 unités carrées','Une unité carrée vaut 100 m². // 80 × 100 = 8000'],
 ['Le terrain a-t-il un angle droit ?','Oui, en (4, 8)','2 × (−{1/2}) = −1']]},
{n:3,s:'Famille de droites',t:'Soit les droites y = mx + 3 − 2m, où m est un nombre réel.',a:[
 ['Montre qu’elles passent toutes par un même point.','(2, 3)','y = m(x − 2) + 3','Pour x = 2, on a y = 3 quel que soit m.'],
 ['Laquelle passe par (6, −5) ?','y = −2x + 7','−5 = 4m + 3 // m = −8 ÷ 4 = −2'],
 ['Pour quelles valeurs de m la droite forme-t-elle avec les axes, dans le premier quadrant, un triangle d’aire 12 ?','m = −{3/2} seulement','Ordonnée à l’origine 3 − 2m, abscisse à l’origine {2m − 3/m}. Avec m négatif, les deux sont positives.','Aire. // {(3 − 2m)²/−2m} = 12 // 4m² − 12m + 9 = −24m // 4m² + 12m + 9 = 0 // (2m + 3)² = 0']]},
{n:3,s:'La lumière et l’ombre',t:'Un lampadaire est au point L(0, 6). Un mur vertical de 2 m de haut se dresse à x = 4. Le sol est l’axe des x.',a:[
 ['Jusqu’où va l’ombre du mur ?','Jusqu’à x = 6 : l’ombre mesure 2 m','Droite de L au sommet (4, 2). // (2 − 6) ÷ 4 = −1','y = −x + 6 vaut 0 en x = 6.'],
 ['Le mur est placé à x = d. Exprime la longueur de l’ombre.','{d/2} m','Pente. // −{4/d}','Zéro. // −{4/d}x + 6 = 0 // x = 1,5d','Longueur. // 1,5d − d = 0,5d'],
 ['Une personne de 1,5 m est derrière le mur placé à x = 4, à x = 4,3. Est-elle entièrement dans l’ombre ?','Oui','À x = 4,3, le rayon passe à 1,7 m de hauteur. // −4,3 + 6 = 1,7','1,7 m dépasse 1,5 m.']]}],
perp:[
{n:1,s:'Parallèle et perpendiculaire',t:'Soit la droite d : y = {3/4}x − 2.',a:[
 ['Écris l’équation de la parallèle à d passant par (8, 1).','y = {3/4}x − 5','1 = 6 + b // b = −5'],
 ['Écris l’équation de la perpendiculaire à d passant par (3, 5).','y = −{4/3}x + 9','5 = −4 + b // b = 9'],
 ['La droite 8x + 6y = 1 est-elle parallèle ou perpendiculaire à d ?','Perpendiculaire','Pente. // −{8/6} = −{4/3} // {3/4} × (−{4/3}) = −1']]},
{n:2,s:'La médiatrice',t:'Soit A(−1, 2) et B(5, 6).',a:[
 ['Trouve l’équation de la médiatrice de AB.','y = −{3/2}x + 7','Milieu. // (−1 + 5) ÷ 2 = 2 // (2 + 6) ÷ 2 = 4','Pente de AB. // 4 ÷ 6 = {2/3}','Pente perpendiculaire −{3/2}. // 4 = −3 + b // b = 7'],
 ['Vérifie que le point (4, 1) de cette droite est à égale distance de A et de B.','Les deux distances valent √26.','5² + 1² = 26 // 1² + 5² = 26']]},
{n:2,s:'Distance d’un point à une droite',t:'Une maison est en M(7, 9). Une conduite d’eau suit la droite y = {1/2}x − 2. Une unité vaut 10 m.',i:'Trace la perpendiculaire à la conduite qui passe par la maison.',a:[
 ['Trouve le point de raccordement le plus proche.','(10, 3)','Perpendiculaire par M : pente −2. // 9 = −14 + b // b = 23','Intersection. // 0,5x − 2 = −2x + 23 // x = 25 ÷ 2,5 = 10 // 0,5 × 10 − 2 = 3'],
 ['Calcule la longueur du tuyau, au mètre près.','Environ 67 m','√(3² + 6²) ≈ 6,71 // 6,708 × 10 ≈ 67'],
 ['Le tuyau coûte 45 $ le mètre, plus 300 $ de raccordement. Quel est le coût ?','3 315 $','67 × 45 + 300 = 3315']]},
{n:2,s:'Un vrai carré ?',t:'Soit P(1, 1), Q(5, 4), R(2, 8) et S(−2, 5).',a:[
 ['Prouve que PQRS est un carré.','Quatre côtés de 5 et des angles droits','Pentes : PQ {3/4}, QR −{4/3}, RS {3/4}, SP −{4/3}. // {3/4} × (−{4/3}) = −1','Côtés. // √(4² + 3²) = 5 // √(3² + 4²) = 5','C’est un rectangle dont deux côtés consécutifs sont égaux.'],
 ['Trouve l’équation de la diagonale PR et vérifie qu’elle est perpendiculaire à QS.','y = 7x − 6 ; pentes 7 et −{1/7}','(8 − 1) ÷ (2 − 1) = 7','QS. // (5 − 4) ÷ (−2 − 5) = −{1/7} // 7 × (−{1/7}) = −1']]},
{n:3,s:'Le centre du cercle',t:'Trois points sont sur un même cercle : A(0, 0), B(8, 0) et C(2, 6).',a:[
 ['Trouve le centre de ce cercle.','(4, 2)','Le centre est sur les médiatrices. Celle de AB : x = 4.','Celle de AC : milieu (1, 3), pente de AC 3, donc pente −{1/3}. // y − 3 = −{1/3}(x − 1)','En x = 4. // 3 − 1 = 2'],
 ['Calcule le rayon exact.','2√5','4² + 2² = 20 // √20 = 2√5'],
 ['Trouve l’équation de la tangente au cercle en A.','y = −2x','Elle est perpendiculaire au rayon, de pente {1/2}. // {1/2} × (−2) = −1']]},
{n:3,s:'Les trois hauteurs',t:'Soit le triangle A(0, 0), B(10, 0), C(4, 8).',a:[
 ['Trouve les équations de deux hauteurs et leur point de rencontre H.','H(4, 3)','Hauteur issue de C : x = 4.','Pente de BC. // 8 ÷ (4 − 10) = −{4/3}','Hauteur issue de A : pente {3/4}. // {3/4} × 4 = 3'],
 ['Vérifie que la troisième hauteur passe aussi par H.','La pente de BH est −{1/2}, et celle de AC est 2.','(3 − 0) ÷ (4 − 10) = −{1/2} // 2 × (−{1/2}) = −1','BH est perpendiculaire à AC : c’est bien la troisième hauteur.']]}],
isometriques:[
{n:1,s:'Choisir le cas',t:'Pour chaque paire, dis si les triangles sont isométriques (CCC, CAC, ACA), semblables (AA, CAC, CCC) ou si on ne peut pas conclure.',a:[
 ['Côtés 6, 9, 12 et côtés 8, 12, 16.','Semblables par CCC, rapport {4/3}','{8/6} = {4/3} // {12/9} = {4/3} // {16/12} = {4/3}'],
 ['Deux angles de 50° et 60° ; deux angles de 70° et 50°.','Semblables par AA','180 − 50 − 60 = 70','Rien ne dit que les côtés sont égaux.'],
 ['Côtés de 5 et 7 avec un angle de 40° entre eux ; côtés de 7 et 5 avec un angle de 40° entre eux.','Isométriques par CAC','L’angle est bien compris entre les deux côtés.'],
 ['Côtés de 5 et 7 et un angle de 40° opposé au côté de 5, dans les deux triangles.','On ne peut pas conclure.','L’angle n’est pas compris entre les côtés : deux triangles différents sont possibles.']]},
{n:2,s:'Mesurer une rivière',t:'Pour mesurer la largeur AB d’une rivière, Naïm place C sur sa rive tel que BC = 24 m, perpendiculaire à AB. Il prolonge jusqu’à D, avec CD = 8 m, puis marche perpendiculairement à BD jusqu’au point E aligné avec A et C. Il mesure DE = 13 m.',a:[
 ['Prouve que les triangles ABC et EDC sont semblables.','Cas AA','Les angles B et D sont droits.','Les angles en C sont opposés par le sommet.'],
 ['Calcule la largeur de la rivière.','39 m','24 ÷ 8 = 3 // 13 × 3 = 39'],
 ['Une erreur de 50 cm sur DE change la réponse de combien ?','De 1,5 m','L’erreur est multipliée par le rapport. // 0,5 × 3 = 1,5']]},
{n:2,s:'Le parallélogramme et sa diagonale',t:'ABCD est un parallélogramme. On trace la diagonale AC. Les points E et F sont sur AC, avec AE = CF.',a:[
 ['Prouve que les triangles ABE et CDF sont isométriques.','Cas CAC','AB = CD : côtés opposés d’un parallélogramme.','Les angles BAE et DCF sont alternes-internes entre des parallèles : ils sont isométriques.','AE = CF : c’est donné.'],
 ['Déduis-en que BE et DF sont isométriques et parallèles.','Éléments homologues, puis angles alternes-internes','BE et DF sont homologues, donc BE = DF.','Les angles AEB et CFD sont homologues, donc égaux. Leurs suppléments BEC et DFA sont égaux et alternes-internes : BE et DF sont parallèles.']]},
{n:2,s:'Parallèle dans un triangle',t:'Dans le triangle ABC, D est sur AB et E est sur AC. DE est parallèle à BC. AD = 6, DB = 4, DE = 9 et AE = 7,5.',a:[
 ['Calcule BC.','15','AB = 10. // {6/10} = {9/BC} // 9 × 10 ÷ 6 = 15'],
 ['Calcule EC.','5','7,5 × 10 ÷ 6 = 12,5 // 12,5 − 7,5 = 5'],
 ['L’aire du triangle ADE est de 27. Calcule l’aire du trapèze DBCE.','48','Rapport des aires. // ({10/6})² = {25/9}','27 × 25 ÷ 9 = 75 // 75 − 27 = 48']]},
{n:3,s:'Le trapèze et ses diagonales',t:'ABCD est un trapèze dont les bases sont AB = 12 et CD = 8. Sa hauteur est de 10. Les diagonales se coupent en O.',a:[
 ['À quelle distance de AB se trouve O ?','6','Les triangles OAB et OCD sont semblables (AA). Rapport. // 12 ÷ 8 = 1,5','Les hauteurs sont dans le même rapport et leur somme est 10. // 10 × 12 ÷ 20 = 6'],
 ['Calcule l’aire des quatre triangles formés par les diagonales.','36, 16, 24 et 24','OAB. // 12 × 6 ÷ 2 = 36','OCD. // 8 × 4 ÷ 2 = 16','ABC a une aire de 60. // 12 × 10 ÷ 2 = 60 // 60 − 36 = 24','Même calcul pour l’autre côté.'],
 ['Vérifie que le total est l’aire du trapèze.','100','36 + 16 + 24 + 24 = 100 // (12 + 8) × 10 ÷ 2 = 100']]},
{n:3,s:'Deux poteaux et deux câbles',t:'Un poteau de 6 m et un poteau de 3 m sont plantés dans un sol plat. Un câble va du haut de chacun au pied de l’autre.',a:[
 ['À quelle hauteur les câbles se croisent-ils si les poteaux sont éloignés de 9 m ?','2 m','Soit h la hauteur et x la distance au pied du poteau de 6 m.','Triangles semblables. // {h/3} = {x/9} // {h/6} = {9 − x/9}','Additionne. // {h/3} + {h/6} = 1 // h = 2'],
 ['Prouve que la réponse ne dépend pas de la distance entre les poteaux.','La distance se simplifie.','Avec une distance d. // {h/3} = {x/d} // {h/6} = {d − x/d}','La somme des membres de droite vaut toujours 1.'],
 ['Trouve la formule pour des poteaux de hauteurs a et b.','h = {ab/a + b}','{h/a} + {h/b} = 1 // h × {a + b/ab} = 1']]}],
metriques:[
{n:1,s:'Toutes les mesures',t:'Dans un triangle ABC rectangle en C, la hauteur CH partage l’hypoténuse AB en AH = 9 cm et HB = 16 cm.',v:V.svg(300,170,`<path d="M30 145H270L116 33Z" fill="${V.C}" fill-opacity=".45" stroke="${V.B}" stroke-width="3.5"/><path d="M116 33V145" stroke="#c0392b" stroke-width="3"/>`+[['9',72,163],['16',194,163],['A',18,150],['B',284,150],['C',116,22],['H',116,163]].map(([t,x,y])=>`<text x="${x}" y="${y}" font-size="17" font-weight="700" text-anchor="middle">${t}</text>`).join(''),'triangle rectangle et sa hauteur'),a:[
 ['Calcule CH.','12 cm','CH² = AH × HB. // √(9 × 16) = 12'],
 ['Calcule AC et BC.','15 cm et 20 cm','AC² = AH × AB. // √(9 × 25) = 15','BC² = HB × AB. // √(16 × 25) = 20'],
 ['Vérifie de deux façons l’aire du triangle.','150 cm²','25 × 12 ÷ 2 = 150 // 15 × 20 ÷ 2 = 150']]},
{n:1,s:'À partir des côtés',t:'Un triangle rectangle a des côtés de l’angle droit de 10 cm et 24 cm.',a:[
 ['Calcule l’hypoténuse, puis la hauteur issue de l’angle droit, au centième.','26 cm ; environ 9,23 cm','√(10² + 24²) = 26','Produit des côtés = hypoténuse × hauteur. // 10 × 24 ÷ 26 ≈ 9,23'],
 ['Calcule les deux segments de l’hypoténuse, au centième.','Environ 3,85 cm et 22,15 cm','10² ÷ 26 ≈ 3,85 // 24² ÷ 26 ≈ 22,15 // 3,85 + 22,15 = 26']]},
{n:2,s:'Le toit de la remise',t:'Le toit d’une remise forme un triangle rectangle au sommet. Le poteau central, perpendiculaire à la base, mesure 2,4 m. Il est placé à 1,8 m du mur de gauche.',a:[
 ['Trouve la largeur totale de la remise.','5 m','2,4² ÷ 1,8 = 3,2 // 1,8 + 3,2 = 5'],
 ['Trouve la longueur des deux pentes du toit.','3 m et 4 m','√(1,8 × 5) = 3 // √(3,2 × 5) = 4'],
 ['Le bardeau coûte 38 $ le mètre carré et la remise a une profondeur de 6 m. Quel est le coût ?','1 596 $','(3 + 4) × 6 = 42 // 42 × 38 = 1596']]},
{n:2,s:'Trouver une équation',t:'La hauteur issue de l’angle droit mesure 6 cm. Un des segments de l’hypoténuse mesure 5 cm de plus que l’autre.',a:[
 ['Trouve les deux segments.','4 cm et 9 cm','x(x + 5) = 6² // x² + 5x − 36 = 0 // (x + 9)(x − 4) = 0'],
 ['Calcule le périmètre du triangle, au centième.','Environ 31,03 cm','√(4 × 13) ≈ 7,21 // √(9 × 13) ≈ 10,82 // 13 + 7,21 + 10,82 = 31,03']]},
{n:3,s:'Démontrer une relation',t:'ABC est rectangle en C et CH est la hauteur relative à l’hypoténuse.',a:[
 ['Prouve que les triangles ACH et CBH sont semblables.','Cas AA','Les deux ont un angle droit en H.','L’angle A et l’angle B sont complémentaires ; l’angle ACH et l’angle A aussi. Donc ACH = B.'],
 ['Déduis-en que CH² = AH × HB.','Proportion des côtés homologues','{AH/CH} = {CH/HB} // CH × CH = AH × HB'],
 ['Prouve que {1/CH²} = {1/AC²} + {1/BC²}.','On utilise AC × BC = AB × CH.','{1/AC²} + {1/BC²} = {BC² + AC²/AC² × BC²} = {AB²/AC² × BC²}','AC² × BC² = AB² × CH². // {AB²/AB² × CH²} = {1/CH²}']]},
{n:3,s:'La moyenne géométrique',t:'Un demi-cercle a pour diamètre AB = a + b. H est sur AB avec AH = a et HB = b. La perpendiculaire en H coupe le demi-cercle en C. Le triangle ABC est alors rectangle en C.',a:[
 ['Montre que CH = √(ab) et que le rayon vaut {a + b/2}.','Relation de la hauteur et moitié du diamètre','CH² = AH × HB = ab'],
 ['Déduis-en que √(ab) ≤ {a + b/2}.','CH n’est jamais plus long que le rayon.','C est sur le demi-cercle : sa distance au diamètre est au plus un rayon.'],
 ['Quand a-t-on l’égalité ?','Si a = b','H est alors le centre du cercle.'],
 ['Un rectangle a une aire de 36. Quel est son plus petit périmètre possible ?','24, pour un carré de côté 6','Demi-somme ≥ √36 = 6, donc la somme des côtés vaut au moins 12. // 2 × 12 = 24']]}],
trigo:[
{n:1,s:'Résoudre deux triangles rectangles',t:'Trouve toutes les mesures manquantes, au dixième.',a:[
 ['ABC est rectangle en C, l’angle A mesure 35° et AB = 20 cm.','B = 55°, BC ≈ 11,5 cm, AC ≈ 16,4 cm','90 − 35 = 55','20 × sin 35° ≈ 11,5 // 20 × cos 35° ≈ 16,4'],
 ['DEF est rectangle en F, DF = 9 cm et EF = 14 cm.','DE ≈ 16,6 cm, D ≈ 57,3°, E ≈ 32,7°','√(9² + 14²) ≈ 16,6','tan D = 14 ÷ 9 ≈ 1,556, donc D ≈ 57,3°. // 90 − 57,3 = 32,7']]},
{n:2,s:'La rampe d’accès',t:'Une rampe pour fauteuil roulant ne doit pas dépasser un angle de 4,8° avec le sol. Elle doit atteindre une porte à 60 cm du sol.',a:[
 ['Quelle est la longueur minimale de la rampe, au centième de mètre ?','Environ 7,17 m','sin 4,8° = 0,60 ÷ L // 0,60 ÷ sin 4,8° ≈ 7,17'],
 ['Quelle distance occupe-t-elle au sol, au centième ?','Environ 7,15 m','0,60 ÷ tan 4,8° ≈ 7,15'],
 ['On n’a que 5 m au sol. Quel serait l’angle ? La rampe serait-elle conforme ?','Environ 6,8° ; non','tan A = 0,60 ÷ 5 = 0,12, donc A ≈ 6,8°.']]},
{n:2,s:'La hauteur du minaret',t:'Une touriste voit le sommet d’un minaret sous un angle d’élévation de 32°. Elle avance de 20 m vers lui et l’angle devient 48°. Ses yeux sont à 1,6 m du sol.',i:'Nomme x la distance qui reste et écris la hauteur de deux façons.',a:[
 ['Trouve la distance x qui sépare la touriste du minaret après son déplacement, au dixième.','Environ 25,7 m','h = x tan 48° et h = (x + 20) tan 32°','x(tan 48° − tan 32°) = 20 tan 32° // 20 × tan 32° ÷ (tan 48° − tan 32°) ≈ 25,7'],
 ['Quelle est la hauteur du minaret, au dixième ?','Environ 30,1 m','25,7 × tan 48° ≈ 28,5 // 28,5 + 1,6 = 30,1']]},
{n:2,s:'Le polygone régulier',t:'Un pentagone régulier est inscrit dans un cercle de 10 cm de rayon.',a:[
 ['Calcule la longueur d’un côté, au centième.','Environ 11,76 cm','Angle au centre. // 360 ÷ 5 = 72','L’apothème coupe ce triangle en deux triangles rectangles d’angle 36°. // 2 × 10 × sin 36° ≈ 11,76'],
 ['Calcule son aire, à l’unité près.','Environ 238 cm²','Apothème. // 10 × cos 36° ≈ 8,09','5 × 11,76 × 8,09 ÷ 2 ≈ 238'],
 ['Quel pourcentage du disque occupe-t-il ?','Environ 76 %','π × 10² ≈ 314,16 // 238 ÷ 314,16 ≈ 0,76']]},
{n:3,s:'Prouver deux identités',t:'A est un angle aigu d’un triangle rectangle : a est le côté opposé, b le côté adjacent et c l’hypoténuse.',a:[
 ['Prouve que sin² A + cos² A = 1.','On utilise Pythagore.','{a²/c²} + {b²/c²} = {a² + b²/c²} = {c²/c²} = 1'],
 ['Prouve que tan A = {sin A/cos A}.','Les c se simplifient.','{a/c} ÷ {b/c} = {a/b}'],
 ['Sans trouver l’angle, calcule cos A et tan A si sin A = 0,28.','0,96 et environ 0,292','√(1 − 0,28²) = 0,96 // 0,28 ÷ 0,96 ≈ 0,292']]},
{n:3,s:'Valeurs exactes',t:'On n’a pas de calculatrice.',a:[
 ['À partir d’un triangle équilatéral de côté 2, trouve les valeurs exactes de sin 60°, cos 60° et tan 60°.','{√3/2} ; {1/2} ; √3','La hauteur coupe le côté en deux parties de 1. // √(2² − 1²) = √3','Opposé √3, adjacent 1, hypoténuse 2.'],
 ['À partir d’un carré de côté 1, trouve sin 45°.','{1/√2} = {√2/2}','Diagonale. // √(1² + 1²) = √2'],
 ['Calcule l’aire exacte d’un hexagone régulier de côté 6.','54√3','Six triangles équilatéraux de hauteur 3√3. // 6 × 6 × 3√3 ÷ 2 = 54√3']]}],
sinus:[
{n:1,s:'Résoudre avec la loi des sinus',t:'Dans le triangle ABC, A = 48°, B = 67° et BC = 15 cm.',a:[
 ['Trouve l’angle C et les deux autres côtés, au dixième.','C = 65° ; AC ≈ 18,6 cm ; AB ≈ 18,3 cm','180 − 48 − 67 = 65','15 × sin 67° ÷ sin 48° ≈ 18,6 // 15 × sin 65° ÷ sin 48° ≈ 18,3'],
 ['Comment vérifier que l’ordre des côtés est logique ?','Le plus grand côté est opposé au plus grand angle.','67° > 65° > 48° et 18,6 > 18,3 > 15.']]},
{n:2,s:'Le feu de forêt',t:'Deux tours de guet A et B sont à 12 km l’une de l’autre. De A, on voit un feu F avec un angle FAB de 41°. De B, l’angle FBA est de 73°.',a:[
 ['À quelle distance de chaque tour se trouve le feu, au dixième ?','AF ≈ 12,6 km ; BF ≈ 8,6 km','180 − 41 − 73 = 66','12 × sin 73° ÷ sin 66° ≈ 12,6 // 12 × sin 41° ÷ sin 66° ≈ 8,6'],
 ['La route AB est droite. À quelle distance de la route est le feu ?','Environ 8,2 km','8,617 × sin 73° ≈ 8,2'],
 ['Un camion part de A à 60 km/h et un autre de B à 40 km/h, en ligne droite. Lequel arrive en premier ?','Celui de A, après environ 12,6 min','12,6 ÷ 60 × 60 = 12,6 // 8,6 ÷ 40 × 60 = 12,9']]},
{n:2,s:'Le mât penché',t:'Un mât est penché de 8° par rapport à la verticale, du côté opposé au soleil. Son ombre mesure 14 m quand le soleil est à 39° au-dessus de l’horizon.',i:'L’angle entre le mât et son ombre est de 90° − 8°, car le mât penche du même côté que l’ombre.',a:[
 ['Trouve les angles du triangle formé par le mât, l’ombre et le rayon de soleil.','82°, 39° et 59°','90 − 8 = 82 // 180 − 82 − 39 = 59'],
 ['Calcule la longueur du mât, au dixième.','Environ 10,3 m','14 × sin 39° ÷ sin 59° ≈ 10,3'],
 ['À quelle hauteur est son sommet ?','Environ 10,2 m','10,28 × sin 82° ≈ 10,2']]},
{n:3,s:'Deux triangles possibles',t:'Dans un triangle ABC, A = 35°, AB = 10 cm et BC = 7 cm.',a:[
 ['Trouve les deux valeurs possibles de l’angle C, au degré près.','55° et 125°','sin C = 10 × sin 35° ÷ 7 ≈ 0,819','C ≈ 55° ou 180° − 55° = 125°. Dans les deux cas, A + C est inférieur à 180°.'],
 ['Calcule AC dans chaque cas, au dixième.','Environ 12,2 cm ou 4,2 cm','B = 90°. // 7 × sin 90° ÷ sin 35° ≈ 12,2','B = 20°. // 7 × sin 20° ÷ sin 35° ≈ 4,2'],
 ['Pour quelle longueur de BC n’existe-t-il qu’un seul triangle rectangle en C ?','Environ 5,7 cm','C’est la distance de B à la droite AC. // 10 × sin 35° ≈ 5,7']]},
{n:3,s:'Démontrer la loi des sinus',t:'Dans un triangle acutangle ABC, a, b et c sont les côtés opposés aux angles A, B et C. On trace la hauteur h issue de C.',a:[
 ['Exprime h de deux façons et conclus.','{a/sin A} = {b/sin B}','Triangle de gauche : h = b sin A. Triangle de droite : h = a sin B.','b sin A = a sin B. On divise par sin A × sin B.'],
 ['Prouve que, dans tout triangle, le rapport {a/b} est égal à {sin A/sin B}.','On réarrange la loi.','a × sin B = b × sin A, puis on divise par b × sin B.'],
 ['Les angles d’un triangle sont dans le rapport 1 : 2 : 3. Trouve le rapport exact de ses côtés.','1 : √3 : 2','180 ÷ 6 = 30, donc les angles sont 30°, 60° et 90°.','sin 30° = {1/2}, sin 60° = {√3/2}, sin 90° = 1. On multiplie par 2.']]}],
cosinus:[
{n:1,s:'Les deux usages de la loi',t:'Arrondis au dixième.',a:[
 ['Deux côtés de 8 cm et 11 cm forment un angle de 57°. Calcule le troisième côté.','Environ 9,4 cm','√(8² + 11² − 2 × 8 × 11 × cos 57°) ≈ 9,4'],
 ['Un triangle a des côtés de 7, 9 et 13 cm. Calcule son plus grand angle.','Environ 108,2°','Il est opposé à 13. // (7² + 9² − 13²) ÷ (2 × 7 × 9) ≈ −0,31','Le cosinus est négatif : l’angle est obtus.']]},
{n:2,s:'Les deux randonneurs',t:'Deux randonneurs partent du même refuge. L’un marche 6,5 km vers le nord. L’autre marche 4,2 km dans une direction qui fait un angle de 118° avec la première.',a:[
 ['Quelle distance les sépare, au dixième ?','Environ 9,2 km','√(6,5² + 4,2² − 2 × 6,5 × 4,2 × cos 118°) ≈ 9,2'],
 ['Le premier veut rejoindre le second en ligne droite. De quel angle doit-il s’écarter du chemin du retour vers le refuge ?','Environ 23,6°','Angle opposé à 4,2 km. // (6,5² + 9,25² − 4,2²) ÷ (2 × 6,5 × 9,25) ≈ 0,916','L’angle dont le cosinus est 0,916 mesure environ 23,6°.']]},
{n:2,s:'Le terrain à quatre côtés',t:'Un terrain ABCD a AB = 30 m, BC = 40 m, CD = 35 m et DA = 45 m. L’angle B mesure 90°.',a:[
 ['Calcule la diagonale AC.','50 m','√(30² + 40²) = 50'],
 ['Calcule l’angle D, au dixième de degré.','Environ 76,2°','(35² + 45² − 50²) ÷ (2 × 35 × 45) ≈ 0,238','L’angle dont le cosinus est 0,238 mesure environ 76,2°.'],
 ['Calcule l’aire du terrain, à l’unité près.','Environ 1 365 m²','30 × 40 ÷ 2 = 600 // 35 × 45 × sin 76,2° ÷ 2 ≈ 765 // 600 + 765 = 1365']]},
{n:3,s:'La médiane',t:'Un triangle ABC a des côtés AB = 8, AC = 6 et BC = 10. M est le milieu de BC.',a:[
 ['Calcule cos B, puis AM.','cos B = 0,8 ; AM = 5','(8² + 10² − 6²) ÷ (2 × 8 × 10) = 0,8','√(8² + 5² − 2 × 8 × 5 × 0,8) = 5'],
 ['Que remarques-tu ? Explique avec un cercle.','AM = BM = CM','6² + 8² = 100, donc le triangle est rectangle en A.','L’hypoténuse est un diamètre du cercle circonscrit et M est son centre.'],
 ['Prouve que, dans tout triangle, AM² = {2AB² + 2AC² − BC²/4}.','Loi des cosinus dans ABM et ACM','Les angles en M sont supplémentaires, donc leurs cosinus sont opposés.','AB² = AM² + BM² − 2 × AM × BM × cos M // AC² = AM² + BM² + 2 × AM × BM × cos M','Additionne, avec BM = {BC/2}. // AB² + AC² = 2AM² + {BC²/2}']]},
{n:3,s:'Reconnaître un triangle sans le tracer',t:'Les côtés d’un triangle sont x, x + 1 et x + 2, où x est un entier.',a:[
 ['Pour quelles valeurs de x le triangle existe-t-il ?','x ≥ 2','Le plus grand côté est plus petit que la somme des autres. // x + 2 < 2x + 1 // x > 1'],
 ['Pour lesquelles est-il obtusangle, rectangle, acutangle ?','x = 2 : obtusangle ; x = 3 : rectangle ; x ≥ 4 : acutangle','Signe de x² + (x + 1)² − (x + 2)². // x² − 2x − 3 = (x − 3)(x + 1)','Négatif pour x = 2, nul pour x = 3, positif ensuite.']]}],
aire:[
{n:1,s:'Trois façons de calculer une aire',t:'Calcule l’aire de chaque triangle, au dixième.',a:[
 ['Deux côtés de 9 cm et 14 cm, angle compris de 52°.','Environ 49,6 cm²','9 × 14 × sin 52° ÷ 2 ≈ 49,6'],
 ['Côtés de 5, 12 et 15 cm.','Environ 26,5 cm²','Demi-périmètre. // (5 + 12 + 15) ÷ 2 = 16','Formule de Héron. // √(16 × 11 × 4 × 1) ≈ 26,5'],
 ['Un côté de 10 cm entre deux angles de 40° et 75°.','Environ 34,3 cm²','Troisième angle. // 180 − 40 − 75 = 65','Côté opposé à 40°. // 10 × sin 40° ÷ sin 65° ≈ 7,09','10 × 7,09 × sin 75° ÷ 2 ≈ 34,2','Avec toutes les décimales, on trouve 34,3.']]},
{n:2,s:'La voile à réparer',t:'Une voile triangulaire a deux côtés de 6 m et 7,5 m. Son aire est de 18 m².',a:[
 ['Trouve les deux angles possibles entre ces côtés, au dixième.','53,1° et 126,9°','sin C = 2 × 18 ÷ (6 × 7,5) = 0,8','L’angle peut être aigu ou obtus. // 180 − 53,1 = 126,9'],
 ['Calcule le troisième côté dans chaque cas, au dixième.','Environ 6,2 m ou 12,1 m','cos C = ±0,6 // √(6² + 7,5² − 2 × 6 × 7,5 × 0,6) ≈ 6,2 // √(6² + 7,5² + 2 × 6 × 7,5 × 0,6) ≈ 12,1'],
 ['Quel angle donnerait la plus grande aire possible, et quelle serait-elle ?','90° ; 22,5 m²','Le sinus est maximal à 90°. // 6 × 7,5 ÷ 2 = 22,5']]},
{n:2,s:'Le cerf-volant',t:'Un cerf-volant a deux côtés de 40 cm et deux côtés de 65 cm. L’angle entre un côté de 40 cm et un côté de 65 cm est de 110°.',a:[
 ['Calcule son aire, à l’unité près.','Environ 2 443 cm²','Deux triangles isométriques. // 40 × 65 × sin 110° ≈ 2443'],
 ['Calcule la grande diagonale, au dixième.','Environ 87,2 cm','√(40² + 65² − 2 × 40 × 65 × cos 110°) ≈ 87,2'],
 ['Déduis la petite diagonale.','Environ 56 cm','Aire = produit des diagonales ÷ 2. // 2 × 2443 ÷ 87,2 ≈ 56']]},
{n:3,s:'Une hauteur sans la mesurer',t:'Un triangle a des côtés de 13, 14 et 15 cm.',a:[
 ['Calcule son aire exacte.','84 cm²','√(21 × 8 × 7 × 6) = 84'],
 ['Calcule ses trois hauteurs.','Environ 12,92 cm ; 12 cm ; 11,2 cm','2 × 84 ÷ 13 ≈ 12,92 // 2 × 84 ÷ 14 = 12 // 2 × 84 ÷ 15 = 11,2'],
 ['Calcule le rayon du cercle inscrit. Indice : relie son centre aux trois sommets.','4 cm','Trois triangles de hauteur r. // 13r ÷ 2 + 14r ÷ 2 + 15r ÷ 2 = 21r','21r = 84 // r = 4']]},
{n:3,s:'Aire d’un segment de disque',t:'Un disque a un rayon de 12 cm. Une corde est vue du centre sous un angle de 80°.',a:[
 ['Calcule l’aire du secteur, au dixième.','Environ 100,5 cm²','80 ÷ 360 × π × 12² ≈ 100,5'],
 ['Calcule l’aire du petit morceau entre la corde et l’arc.','Environ 29,6 cm²','12 × 12 × sin 80° ÷ 2 ≈ 70,9 // 100,5 − 70,9 = 29,6'],
 ['Calcule le périmètre de ce morceau, au dixième.','Environ 32,2 cm','Corde. // 2 × 12 × sin 40° ≈ 15,4','Arc. // 80 ÷ 360 × 2 × π × 12 ≈ 16,8 // 15,4 + 16,8 = 32,2']]}],
correlation:[
{n:1,s:'Décrire un nuage de points',t:'On a noté le nombre d’heures de sommeil et le temps de réaction de huit élèves : (5 h, 340 ms), (6 h, 330 ms), (6,5 h, 310 ms), (7 h, 300 ms), (7,5 h, 290 ms), (8 h, 270 ms), (8,5 h, 275 ms), (9 h, 250 ms).',l:7,a:[
 ['Trace le nuage de points. Quel est le sens de la corrélation ?','Négatif','Plus on dort, plus le temps de réaction diminue.'],
 ['Estime r avec la méthode du rectangle : le plus petit rectangle autour des points mesure environ 9,5 cm sur 1,5 cm.','r ≈ −0,84','1 − 1,5 ÷ 9,5 ≈ 0,84','On ajoute le signe négatif.'],
 ['Qualifie cette corrélation.','Négative et forte','r est proche de −1.']]},
{n:2,s:'Attention aux conclusions',t:'Une étude dans 12 villes montre une corrélation de 0,91 entre le nombre de crèmes glacées vendues et le nombre de noyades.',a:[
 ['Peut-on dire que la crème glacée cause les noyades ? Explique.','Non','Une troisième variable explique les deux : la chaleur. Quand il fait chaud, on mange plus de crème glacée et on se baigne plus.'],
 ['Donne un autre exemple de corrélation sans lien de cause à effet.','Par exemple, la pointure et le vocabulaire des enfants','Les deux augmentent avec l’âge.'],
 ['Que faudrait-il faire pour vérifier un lien de cause ?','Une expérience où on change une seule variable à la fois','On compare des groupes semblables et on contrôle les autres facteurs.']]},
{n:2,s:'Un point qui change tout',t:'Neuf points sont presque alignés, avec r = 0,96. On ajoute un dixième point très loin des autres, en bas à droite. Le coefficient devient 0,41.',a:[
 ['Explique ce qui est arrivé.','Le point aberrant affaiblit la corrélation linéaire.','Un seul point éloigné élargit beaucoup le rectangle qui entoure le nuage.'],
 ['A-t-on le droit d’enlever ce point ?','Seulement si on a une raison, par exemple une erreur de mesure.','Il faut vérifier la donnée et dire clairement qu’on l’a enlevée.']]},
{n:3,s:'Estimer et comparer',t:'Un nuage A tient dans un rectangle de 12 cm sur 3 cm. Un nuage B tient dans un rectangle de 8 cm sur 1,6 cm. Les deux montent.',a:[
 ['Lequel a la corrélation la plus forte ?','B','1 − 3 ÷ 12 = 0,75 // 1 − 1,6 ÷ 8 = 0,8'],
 ['Un nuage C a r = −0,85. Est-il plus fort ou plus faible que B ?','Plus fort','On compare les valeurs absolues : 0,85 > 0,8.'],
 ['Tous les points d’un nuage sont sur une parabole. Son coefficient r est presque 0. Peut-on dire qu’il n’y a aucun lien ?','Non','r mesure seulement le lien linéaire. Ici, il y a un lien parfait, mais quadratique.']]}],
regression:[
{n:1,s:'Trouver et utiliser une droite',t:'La droite de Mayer d’un nuage passe par les points moyens P₁(4, 23) et P₂(10, 41).',a:[
 ['Trouve son équation.','y = 3x + 11','(41 − 23) ÷ (10 − 4) = 3 // 23 − 3 × 4 = 11'],
 ['Prédis y pour x = 7, puis pour x = 30.','32 et 101','3 × 7 + 11 = 32 // 3 × 30 + 11 = 101'],
 ['Les données vont de x = 2 à x = 12. Laquelle des deux prévisions est la plus fiable ?','Celle pour x = 7','7 est à l’intérieur des données. 30 est très loin : la tendance peut changer.']]},
{n:2,s:'Droite de Mayer complète',t:'Âge d’une auto (années) et valeur (milliers de dollars) : (1, 24), (2, 21), (3, 19), (5, 14), (6, 13), (7, 9).',a:[
 ['Trouve les deux points moyens.','(2 ; 21,33) et (6 ; 12)','Trois premières données. // (1 + 2 + 3) ÷ 3 = 2 // (24 + 21 + 19) ÷ 3 ≈ 21,33','Trois dernières. // (5 + 6 + 7) ÷ 3 = 6 // (14 + 13 + 9) ÷ 3 = 12'],
 ['Trouve la droite, avec des coefficients au centième.','y = −2,33x + 26','(12 − 21,33) ÷ (6 − 2) ≈ −2,33 // 12 + 2,33 × 6 ≈ 26'],
 ['Estime la valeur d’une auto de 4 ans, puis interprète la pente.','Environ 16 700 $ ; elle perd environ 2 330 $ par an.','−2,33 × 4 + 26 = 16,68'],
 ['Selon ce modèle, quand l’auto ne vaut-elle plus rien ? Est-ce réaliste ?','Après environ 11 ans ; pas vraiment','26 ÷ 2,33 ≈ 11,2','En réalité, la valeur baisse de plus en plus lentement.']]},
{n:2,s:'Le café étudiant',t:'Un café note la température extérieure x (°C) et les ventes de chocolat chaud y. La droite est y = −4,2x + 95, avec r = −0,93.',a:[
 ['Prédis les ventes à −10 °C et à 25 °C. Commente.','137 et −10 ; la deuxième est impossible.','−4,2 × (−10) + 95 = 137 // −4,2 × 25 + 95 = −10','Le modèle ne vaut que dans l’intervalle des données.'],
 ['Un jour, à 5 °C, on a vendu 90 chocolats. Calcule l’écart avec la prévision.','16 de plus que prévu','−4,2 × 5 + 95 = 74 // 90 − 74 = 16'],
 ['Pour quelle température prévoit-on 120 ventes ?','Environ −6 °C','−4,2x = 25 // 25 ÷ (−4,2) ≈ −5,95']]},
{n:3,s:'La donnée perdue',t:'La droite de régression d’un nuage de 5 points passe toujours par le point moyen. Elle a pour équation y = 2x + 3. Les points sont (1, 6), (2, 6), (4, 12), (5, 12) et (8, ?).',a:[
 ['Trouve l’ordonnée manquante.','19','Moyenne des x. // (1 + 2 + 4 + 5 + 8) ÷ 5 = 4','Moyenne des y. // 2 × 4 + 3 = 11','Somme des y. // 11 × 5 = 55 // 55 − 6 − 6 − 12 − 12 = 19'],
 ['Tous les points sont-ils proches de la droite ? Calcule les écarts.','Oui : 1, −1, 1, −1 et 0','Valeurs prévues : 5, 7, 11, 13, 19.','La somme des écarts est 0. // 1 − 1 + 1 − 1 + 0 = 0']]}],
exponentielle:[
{n:1,s:'Lire une règle exponentielle',t:'Pour chaque règle, donne la valeur de départ, dis s’il y a croissance ou décroissance, et donne le pourcentage de variation.',a:[
 ['f(x) = 250(1,08)ˣ','250 ; croissance de 8 %','1,08 − 1 = 0,08'],
 ['g(x) = 40(0,85)ˣ','40 ; décroissance de 15 %','1 − 0,85 = 0,15'],
 ['h(x) = 3 × 2ˣ. Calcule h(5) et h(−1).','Double à chaque pas ; 96 et 1,5','3 × 2⁵ = 96 // 3 ÷ 2 = 1,5']]},
{n:2,s:'Les bactéries',t:'Une culture contient 500 bactéries. Leur nombre double toutes les 3 heures.',a:[
 ['Écris la règle du nombre N(t), avec t en heures.','N(t) = 500 × 2 exposant {t/3}','{t/3} compte les périodes de 3 heures.'],
 ['Combien y en a-t-il après 12 heures ? Après 24 heures ?','8 000 ; 128 000','500 × 2⁴ = 8000 // 500 × 2⁸ = 128000'],
 ['Quand dépasse-t-on un million de bactéries ? Donne le premier nombre entier de périodes.','Après 11 périodes, soit 33 heures','1000000 ÷ 500 = 2000 // 2¹⁰ = 1024 // 2¹¹ = 2048']]},
{n:2,s:'Deux placements',t:'Sara place 2 000 $ à 5 % par an, avec intérêts composés. Karim place 2 200 $ et reçoit 100 $ par an, chaque année.',a:[
 ['Écris les deux règles après n années.','S(n) = 2 000(1,05)ⁿ ; K(n) = 100n + 2 200','Exponentielle pour Sara, affine pour Karim.'],
 ['Compare après 5 ans et après 10 ans.','5 ans : 2 552,56 $ contre 2 700 $ ; 10 ans : 3 257,79 $ contre 3 200 $','2000 × 1,05⁵ ≈ 2552,56 // 100 × 5 + 2200 = 2700','2000 × 1,05¹⁰ ≈ 3257,79 // 100 × 10 + 2200 = 3200'],
 ['En quelle année Sara dépasse-t-elle Karim ?','La neuvième','Après 8 ans, elle est encore derrière. // 2000 × 1,05⁸ ≈ 2954,91 // 100 × 8 + 2200 = 3000','Après 9 ans, elle a 2,66 $ de plus. // 2000 × 1,05⁹ ≈ 3102,66 // 100 × 9 + 2200 = 3100']]},
{n:3,s:'Retrouver la règle',t:'Une fonction exponentielle f(x) = a × cˣ passe par (1, 12) et (4, 324).',a:[
 ['Trouve a et c.','a = 4 et c = 3','Divise les deux égalités. // c³ = 324 ÷ 12 = 27 // c = 3','a = 12 ÷ 3 = 4'],
 ['Calcule f(0) et f(−2).','4 et {4/9}','4 ÷ 3² = {4/9}'],
 ['Résous f(x) = 8 748.','x = 7','8748 ÷ 4 = 2187 // 3⁷ = 2187']]},
{n:3,s:'La feuille pliée',t:'Une feuille a une épaisseur de 0,1 mm. On la plie en deux, encore et encore.',a:[
 ['Quelle est l’épaisseur après 10 plis ?','Environ 10,2 cm','0,1 × 2¹⁰ = 102,4 mm'],
 ['En théorie, combien de plis faut-il pour dépasser 8 849 m, la hauteur de l’Everest ?','27 plis','8849 × 1000 = 8849000 mm // 8849000 ÷ 0,1 = 88490000','2²⁶ = 67108864 // 2²⁷ = 134217728'],
 ['Pourquoi est-ce impossible en pratique ?','La surface est divisée par 2 à chaque pli.','Après 27 plis, une feuille de 600 cm² aurait moins de 0,00001 cm² de surface.']]}],
periodique:[
{n:1,s:'La grande roue',t:'Une grande roue tourne à vitesse constante. Une cabine est à 2 m du sol au départ, atteint 30 m après 40 s et revient à 2 m après 80 s.',a:[
 ['Quelle est la période ? Et l’amplitude ?','80 s ; 14 m','(30 − 2) ÷ 2 = 14'],
 ['À quelle hauteur est la cabine après 200 s ?','30 m','200 = 2 × 80 + 40, donc même position qu’à 40 s.'],
 ['Combien de fois passe-t-elle à 30 m en 10 minutes ?','8 fois','600 ÷ 80 = 7,5','Elle est au sommet à 40 s, 120 s, …, 600 s. // (600 − 40) ÷ 80 + 1 = 8']]},
{n:2,s:'Le feu de circulation',t:'Un feu suit un cycle : 45 s vert, 5 s jaune, 30 s rouge. Il passe au vert à 8 h 00 min 00 s.',a:[
 ['Quelle est sa couleur à 8 h 10 min 00 s ?','Vert depuis 40 s','45 + 5 + 30 = 80 // 600 = 7 × 80 + 40'],
 ['Quelle fraction du temps est-il rouge ?','{3/8}','30 ÷ 80 = {3/8}'],
 ['À quelle heure passe-t-il au rouge pour la première fois après 9 h ?','9 h 00 min 50 s','Une heure est un nombre entier de cycles. // 3600 ÷ 80 = 45','Il devient rouge 50 s après le début du cycle.']]},
{n:2,s:'Le salaire par parties',t:'Une employée gagne 18 $ l’heure jusqu’à 40 heures par semaine, puis 27 $ pour chaque heure de plus.',a:[
 ['Écris la règle par parties.','S(h) = 18h si 0 ≤ h ≤ 40 ; S(h) = 27(h − 40) + 720 si h > 40','18 × 40 = 720'],
 ['Calcule son salaire pour 46 heures.','882 $','27 × 6 + 720 = 882'],
 ['Elle a gagné 963 $. Combien d’heures a-t-elle travaillé ?','49 heures','(963 − 720) ÷ 27 = 9 // 40 + 9 = 49']]},
{n:3,s:'L’impôt simplifié',t:'Dans un pays imaginaire, on paie 0 % d’impôt sur les premiers 10 000 $ de revenu, 15 % sur la partie entre 10 000 $ et 40 000 $, et 30 % sur la partie au-delà.',a:[
 ['Calcule l’impôt pour 25 000 $ et pour 60 000 $.','2 250 $ et 10 500 $','0,15 × 15000 = 2250','0,15 × 30000 + 0,30 × 20000 = 10500'],
 ['Écris la règle par parties.','0 si x ≤ 10 000 ; 0,15x − 1 500 si 10 000 < x ≤ 40 000 ; 0,30x − 7 500 si x > 40 000','0,15(x − 10000) = 0,15x − 1500','4500 + 0,30(x − 40000) = 0,30x − 7500'],
 ['Un ami dit : « Si je passe de 40 000 $ à 41 000 $, je perds de l’argent à cause du taux de 30 %. » A-t-il raison ?','Non','Seuls les 1 000 $ de plus sont imposés à 30 %. // 1000 − 0,30 × 1000 = 700','Il lui reste 700 $ de plus.']]}],
dispersion:[
{n:1,s:'Écart moyen et rang centile',t:'Résultats de 10 élèves : 52, 58, 61, 65, 65, 70, 74, 78, 85, 92.',a:[
 ['Calcule la moyenne et l’écart moyen.','70 ; 9,8','52 + 58 + 61 + 65 + 65 + 70 + 74 + 78 + 85 + 92 = 700 // 700 ÷ 10 = 70','Écarts à la moyenne. // 18 + 12 + 9 + 5 + 5 + 0 + 4 + 8 + 15 + 22 = 98 // 98 ÷ 10 = 9,8'],
 ['Trouve le rang centile de l’élève qui a 78.','75','Données inférieures : 7. Données égales : 1. // (7 + 0,5 × 1) ÷ 10 × 100 = 75'],
 ['Trouve le rang centile de 65.','40','Inférieures : 3. Égales : 2. // (3 + 0,5 × 2) ÷ 10 × 100 = 40']]},
{n:2,s:'Deux archères',t:'En cinq tirs, Inès obtient 8, 8, 9, 7, 8. Jade obtient 10, 5, 10, 6, 9.',a:[
 ['Compare leurs moyennes et leurs écarts moyens.','Moyenne 8 pour les deux ; écarts moyens 0,4 et 2','(8 + 8 + 9 + 7 + 8) ÷ 5 = 8 // (0 + 0 + 1 + 1 + 0) ÷ 5 = 0,4','(10 + 5 + 10 + 6 + 9) ÷ 5 = 8 // (2 + 3 + 2 + 2 + 1) ÷ 5 = 2'],
 ['Qui choisir pour une épreuve où il faut toujours obtenir au moins 7 ? Et pour tenter un 10 ?','Inès, puis Jade','Inès est régulière. Jade a déjà obtenu deux fois 10, mais aussi 5 et 6.']]},
{n:2,s:'Le classement',t:'Dans un concours de 250 personnes, sans égalité, Malik a le rang centile 88.',a:[
 ['Combien de personnes environ ont un résultat plus faible que le sien ?','Environ 220','0,88 × 250 = 220'],
 ['Quelle est environ sa position, à partir du meilleur ?','Environ la 30e','250 − 220 = 30'],
 ['Son amie a obtenu 88 % à l’examen. Est-ce la même information ?','Non','88 % est une note. Le rang centile compare la personne au groupe.']]},
{n:3,s:'Changer toutes les données',t:'Un groupe a une moyenne de 64 et un écart moyen de 8.',a:[
 ['L’enseignante ajoute 5 points à chacun. Que deviennent la moyenne et l’écart moyen ? Explique.','69 et 8','Tous les résultats et la moyenne se déplacent de 5 : les écarts ne changent pas.'],
 ['Elle multiplie plutôt chaque note par 1,1.','70,4 et 8,8','64 × 1,1 = 70,4 // 8 × 1,1 = 8,8','Les écarts sont aussi multipliés par 1,1.'],
 ['Trouve cinq nombres dont la moyenne est 10 et l’écart moyen 4.','Par exemple 5, 5, 10, 15, 15','(5 + 5 + 10 + 15 + 15) ÷ 5 = 10 // (5 + 5 + 0 + 5 + 5) ÷ 5 = 4']]}],
chances:[
{n:1,s:'Chances pour, chances contre',t:'Un sac contient 5 billes rouges, 3 bleues et 4 vertes. On tire une bille.',a:[
 ['Quelles sont les chances pour tirer une bleue ? Et les chances contre ?','3 : 9, soit 1 : 3 ; contre : 3 : 1','5 + 4 = 9 billes ne sont pas bleues.'],
 ['Quelle est la probabilité de tirer une rouge ou une verte ?','{3/4}','(5 + 4) ÷ 12 = {3/4}'],
 ['Les chances pour un événement sont de 2 : 7. Quelle est sa probabilité ?','{2/9}','2 + 7 = 9']]},
{n:2,s:'Le jeu de la kermesse',t:'On paie 3 $ pour tourner une roue de 10 secteurs égaux : 1 secteur donne 15 $, 2 secteurs donnent 5 $ et les autres ne donnent rien.',a:[
 ['Calcule l’espérance de gain net d’un joueur.','−0,50 $','15 × 0,1 + 5 × 0,2 − 3 = −0,5'],
 ['300 personnes jouent. Quel bénéfice la kermesse peut-elle espérer ?','150 $','300 × 0,5 = 150'],
 ['Quel prix rendrait le jeu équitable ?','2,50 $','15 × 0,1 + 5 × 0,2 = 2,5']]},
{n:2,s:'Événements et tableau',t:'Dans une école de 200 élèves, 120 font du sport, 80 font de la musique et 50 font les deux.',a:[
 ['Complète un tableau : combien ne font ni l’un ni l’autre ?','50 élèves','120 + 80 − 50 = 150 // 200 − 150 = 50'],
 ['On choisit un élève qui fait de la musique. Quelle est la probabilité qu’il fasse aussi du sport ?','{5/8}','50 ÷ 80 = {5/8}'],
 ['Faire du sport et faire de la musique sont-ils des événements indépendants ? Justifie.','Non','P(sport). // 120 ÷ 200 = 0,6','P(sport sachant musique). // 50 ÷ 80 = 0,625','Les deux probabilités sont proches, mais différentes.']]},
{n:3,s:'Le test médical',t:'Une maladie touche 1 % d’une population. Un test détecte 95 % des malades, mais il est aussi positif, par erreur, pour 4 % des personnes en bonne santé.',i:'Imagine 10 000 personnes.',a:[
 ['Sur 10 000 personnes, combien de tests positifs sont justes ? Combien sont faux ?','95 justes et 396 faux','0,01 × 10000 = 100 // 0,95 × 100 = 95','0,04 × 9900 = 396'],
 ['Une personne a un test positif. Quelle est la probabilité qu’elle soit malade ?','Environ 19 %','95 ÷ (95 + 396) ≈ 0,193'],
 ['Pourquoi ce résultat surprend-il ? Que faire ensuite ?','La maladie est rare : il y a bien plus de personnes en bonne santé que de malades. On refait un autre test.','Même un petit pourcentage de 9 900 personnes donne beaucoup de faux positifs.']]},
{n:3,s:'Deux dés',t:'On lance deux dés ordinaires et on additionne.',a:[
 ['Quelle est la probabilité que la somme soit 9, sachant qu’un des dés, au moins, montre 5 ?','{2/11}','Cas avec au moins un 5. // 36 − 25 = 11','Parmi eux, une somme de 9 : (4, 5) et (5, 4).'],
 ['On gagne 10 $ si la somme est 7, on perd 2 $ sinon. Le jeu est-il équitable ?','Oui','P(7). // 6 ÷ 36 = {1/6}','10 × {1/6} − 2 × {5/6} = 0'] ]}],
});
