/* Maths, 3e secondaire : problèmes et défis, à résoudre sur papier. Voir DEF dans moteur.js. Énoncés écrits pour Misbah. */
DEF('maths-s3',{
exposants:[
{n:1,s:'Six expressions à réduire',t:'Réduis chaque expression. Nomme la loi utilisée à chaque étape.',a:[
 ['a⁵ × a³ ÷ a²','a⁶','Produit : on additionne les exposants. // a⁸ ÷ a²','Quotient : on les soustrait.'],
 ['(2x³y)⁴','16x¹²y⁴','Chaque facteur est élevé à la puissance 4. // 2⁴ = 16 // (x³)⁴ = x¹²'],
 ['{12a⁷b⁵/4a³b²}','3a⁴b³','12 ÷ 4 = 3','a : 7 − 3 = 4. b : 5 − 2 = 3.'],
 ['(3m²)³ × (2m)²','108m⁸','27m⁶ × 4m² // 27 × 4 = 108'],
 ['({x³/2y})²','{x⁶/4y²}','Le numérateur et le dénominateur sont élevés au carré.'],
 ['{(a²b)⁵/a⁴b³}','a⁶b²','{a¹⁰b⁵/a⁴b³}']]},
{n:1,s:'Même base',t:'Écris chaque nombre comme une puissance de 2 ou de 3, puis calcule sans calculatrice.',a:[
 ['8⁴ ÷ 4⁵','4','(2³)⁴ ÷ (2²)⁵ // 2¹² ÷ 2¹⁰ = 2²'],
 ['{27³ × 9²/81³}','3','{3⁹ × 3⁴/3¹²} = 3¹³ ÷ 3¹² = 3'],
 ['Quel nombre est le plus grand : 4¹⁵ ou 8⁹ ?','4¹⁵','4¹⁵ = 2³⁰ et 8⁹ = 2²⁷']]},
{n:2,s:'Le cube qui grandit',t:'Un cube a une arête de 3x² cm.',a:[
 ['Exprime son volume et son aire totale.','27x⁶ cm³ et 54x⁴ cm²','(3x²)³ = 27x⁶','6 × (3x²)² = 6 × 9x⁴ = 54x⁴'],
 ['On double l’arête. Par combien le volume est-il multiplié ? Et l’aire ?','Par 8 et par 4','2³ = 8 // 2² = 4'],
 ['Écris le rapport du volume à l’aire du premier cube, sous forme réduite.','{x²/2}','{27x⁶/54x⁴} = {x²/2}'],
 ['Pour quelle valeur positive de x le volume et l’aire ont-ils le même nombre ?','x = √2','{x²/2} = 1 // x² = 2']]},
{n:2,s:'Trouve les erreurs',t:'Trois élèves ont écrit ces égalités. Corrige-les et explique l’erreur.',a:[
 ['x³ + x³ = x⁶','2x³','On additionne des termes semblables. On n’additionne les exposants que pour un produit.'],
 ['(x + 3)² = x² + 9','x² + 6x + 9','L’exposant ne se distribue pas sur une addition. // (x + 3)(x + 3)','Contre-exemple avec x = 1. // (1 + 3)² = 16 // 1² + 9 = 10'],
 ['2³ × 5² = 10⁵','200','Les bases et les exposants sont différents : aucune loi ne s’applique. // 8 × 25 = 200']]},
{n:3,s:'Le dernier chiffre',t:'On s’intéresse au dernier chiffre des puissances de 7.',a:[
 ['Calcule les cinq premières puissances et trouve la régularité.','7, 9, 3, 1, 7 : un cycle de 4','7¹ = 7 // 7² = 49 // 7³ = 343 // 7⁴ = 2401 // 7⁵ = 16807'],
 ['Quel est le dernier chiffre de 7²⁰²⁶ ?','9','2026 = 4 × 506 + 2','C’est la deuxième position du cycle.'],
 ['Quel est le dernier chiffre de 7²⁰²⁶ + 3²⁰²⁶ ?','8','Cycle de 3 : 3, 9, 7, 1. Deuxième position : 9.','9 + 9 = 18']]},
{n:3,s:'Des zéros à compter',a:[
 ['Combien de zéros y a-t-il à la fin de 2¹⁵ × 5¹² ? Combien de chiffres le nombre a-t-il ?','12 zéros, 13 chiffres','2³ × (2 × 5)¹² = 8 × 10¹²'],
 ['Résous 2ˣ⁺³ = 32.','x = 2','32 = 2⁵ // x + 3 = 5'],
 ['Simplifie {2²⁰ + 2¹⁹/2¹⁸}.','6','Mets 2¹⁸ en évidence. // {2¹⁸(4 + 2)/2¹⁸} = 6']]}],
negatifs:[
{n:1,s:'Calculer sans calculatrice',a:[
 ['5⁻² ; (−2)⁻³ ; ({2/3})⁻²','{1/25} ; −{1/8} ; {9/4}','L’exposant négatif donne l’inverse. // ({3/2})² = {9/4}'],
 ['49 exposant {1/2} ; 27 exposant {2/3} ; 16 exposant {3/4}','7 ; 9 ; 8','Le dénominateur est l’indice de la racine, le numérateur est la puissance.','Racine cubique de 27 : 3. // 3² = 9','Racine quatrième de 16 : 2. // 2³ = 8'],
 ['8 exposant −{2/3}','{1/4}','8 exposant {2/3} vaut 2² = 4. On prend l’inverse.']]},
{n:1,s:'Écrire sans exposant négatif',a:[
 ['x⁻³ × x⁵ × x⁻⁴','{1/x²}','−3 + 5 − 4 = −2'],
 ['{6a⁻²b³/2a⁴b⁻¹}','{3b⁴/a⁶}','6 ÷ 2 = 3','a : −2 − 4 = −6. b : 3 + 1 = 4.'],
 ['(2x⁻³)⁻²','{x⁶/4}','2⁻² = {1/4}','(x⁻³)⁻² = x⁶']]},
{n:2,s:'La lumière dans l’eau',t:'Dans un lac, chaque mètre d’eau laisse passer la moitié de la lumière. À la surface, l’intensité est de 800 unités.',a:[
 ['Écris l’intensité à x mètres avec une puissance de 2.','800 × 2⁻ˣ','Diviser par 2 à chaque mètre revient à multiplier par 2⁻¹.'],
 ['Calcule l’intensité à 5 m.','25 unités','800 × 2⁻⁵ = 25'],
 ['À quelle profondeur reste-t-il 6,25 unités ?','7 m','800 ÷ 6,25 = 128 // 2⁷ = 128'],
 ['Que représente x = −1 dans cette règle ? A-t-il un sens ici ?','1 600 unités ; non, il n’y a pas d’eau au-dessus de la surface.','800 × 2¹ = 1600']]},
{n:2,s:'Racines et aires',t:'L’aire d’un carré est de 50 cm².',a:[
 ['Écris son côté avec un exposant fractionnaire, puis comme une racine simplifiée.','50 exposant {1/2} = 5√2 cm','50 = 25 × 2'],
 ['Un cube a un volume de 50 cm³. Son arête est-elle plus longue ou plus courte que le côté du carré ? Arrondis au centième.','Plus courte : 3,68 cm contre 7,07 cm','√50 ≈ 7,07','3,68³ ≈ 49,8'],
 ['L’aire d’une face de ce cube est 50 exposant m. Trouve m.','{2/3}','Arête : 50 exposant {1/3}. On élève au carré.']]},
{n:3,s:'Pourquoi a⁰ = 1 ?',a:[
 ['Prouve que a⁰ = 1 si a n’est pas nul, avec la loi du quotient.','a³ ÷ a³ = a⁰ et aussi 1','La loi donne a³⁻³ = a⁰.','Un nombre non nul divisé par lui-même donne 1.'],
 ['Prouve que a⁻ⁿ = {1/aⁿ}.','aⁿ × a⁻ⁿ = a⁰ = 1','a⁻ⁿ est donc l’inverse de aⁿ.'],
 ['Prouve que a exposant {1/2} est √a, pour a positif.','Son carré est a.','On multiplie les exposants. // {1/2} × 2 = 1']]},
{n:3,s:'Ranger de très grands nombres',a:[
 ['Range dans l’ordre croissant : 2³⁰, 3²⁰, 10¹⁰.','2³⁰ < 3²⁰ < 10¹⁰','Écris chaque nombre avec l’exposant 10. // (2³)¹⁰ = 8¹⁰ // (3²)¹⁰ = 9¹⁰'],
 ['Range : 2⁻³⁰, 3⁻²⁰, 10⁻¹⁰.','10⁻¹⁰ < 3⁻²⁰ < 2⁻³⁰','Les inverses changent l’ordre.'],
 ['Résous 9ˣ = 27.','x = 1,5','3²ˣ = 3³ // 2x = 3']]}],
scientifique:[
{n:1,s:'Convertir et calculer',a:[
 ['Écris en notation scientifique : 45 600 000 ; 0,000 072 ; 380 × 10⁴.','4,56 × 10⁷ ; 7,2 × 10⁻⁵ ; 3,8 × 10⁶','Un seul chiffre non nul avant la virgule.'],
 ['(3 × 10⁸) × (4 × 10⁻³)','1,2 × 10⁶','3 × 4 = 12 // 10⁸ × 10⁻³ = 10⁵','12 × 10⁵ = 1,2 × 10⁶'],
 ['(9 × 10⁵) ÷ (4,5 × 10⁻²)','2 × 10⁷','9 ÷ 4,5 = 2','5 + 2 = 7'],
 ['6,2 × 10⁵ + 3 × 10⁴','6,5 × 10⁵','Même puissance de 10. // 6,2 × 10⁵ + 0,3 × 10⁵']]},
{n:2,s:'La lumière du Soleil',t:'La lumière parcourt 3 × 10⁸ m par seconde. Le Soleil est à 1,5 × 10¹¹ m de la Terre.',a:[
 ['Combien de temps la lumière met-elle pour nous arriver ? Donne la réponse en minutes et secondes.','8 min 20 s','(1,5 × 10¹¹) ÷ (3 × 10⁸) = 500 // 500 = 8 × 60 + 20'],
 ['Une année-lumière est la distance parcourue en un an de 365 jours. Calcule-la en mètres.','Environ 9,46 × 10¹⁵ m','365 × 24 × 3600 = 31536000 // 3,1536 × 10⁷ × 3 × 10⁸ ≈ 9,46 × 10¹⁵'],
 ['L’étoile la plus proche est à 4,2 années-lumière. Combien de fois plus loin que le Soleil ?','Environ 2,6 × 10⁵ fois','4,2 × 9,46 × 10¹⁵ ÷ (1,5 × 10¹¹) ≈ 2,65 × 10⁵']]},
{n:2,s:'Les globules rouges',t:'Un millimètre cube de sang contient environ 5 × 10⁶ globules rouges. Une personne a 5 L de sang.',a:[
 ['Combien de globules rouges a-t-elle ?','2,5 × 10¹³','1 L = 10⁶ mm³ // 5 × 10⁶ × 5 × 10⁶ = 2,5 × 10¹³'],
 ['Un globule a un diamètre de 7 × 10⁻⁶ m. Si on les mettait tous côte à côte, quelle longueur obtiendrait-on, en kilomètres ?','1,75 × 10⁵ km','2,5 × 10¹³ × 7 × 10⁻⁶ = 1,75 × 10⁸','En kilomètres. // 1,75 × 10⁸ ÷ 10³ = 1,75 × 10⁵'],
 ['Le tour de la Terre mesure 4 × 10⁴ km. Combien de tours cela fait-il ?','Environ 4,4 tours','1,75 × 10⁵ ÷ (4 × 10⁴) = 4,375']]},
{n:3,s:'Ordres de grandeur',t:'Estime chaque quantité avec une démarche claire. Plusieurs réponses proches sont acceptées.',a:[
 ['Combien de battements ton cœur fait-il en 80 ans, à 70 battements par minute ?','Environ 3 × 10⁹','Minutes dans un an. // 365 × 24 × 60 = 525600','70 × 525600 × 80 ≈ 2,94 × 10⁹'],
 ['Un grain de riz pèse 0,025 g. Combien de grains y a-t-il dans un sac de 10 kg ?','4 × 10⁵ grains','10⁴ ÷ 0,025 = 400000'],
 ['Sur un échiquier, on met 1 grain sur la première case, 2 sur la deuxième, 4 sur la troisième, et ainsi de suite. Combien de kilogrammes y a-t-il sur la 64e case ?','Environ 2,3 × 10¹⁴ kg','2⁶³ ≈ 9,22 × 10¹⁸','9,22 × 10¹⁸ × 2,5 × 10⁻⁵ ≈ 2,3 × 10¹⁴']]}],
reels:[
{n:1,s:'Classer et justifier',t:'Pour chaque nombre, dis s’il est rationnel ou irrationnel et justifie.',a:[
 ['0,454545… ; √7 ; −{22/7} ; √{9/16} ; π ; √0,25','Rationnels : 0,4545…, −{22/7}, √{9/16}, √0,25 ; irrationnels : √7, π','√{9/16} = {3/4} et √0,25 = 0,5.','7 n’est pas un carré parfait.'],
 ['Transforme 0,454545… en fraction.','{5/11}','Pose x = 0,4545… // 100x = 45,4545… // 99x = 45 // x = {45/99} = {5/11}'],
 ['Transforme 0,1666… en fraction.','{1/6}','10x = 1,666… // 100x = 16,666… // 90x = 15']]},
{n:2,s:'Encadrer une racine',t:'On cherche √30 sans la touche racine.',a:[
 ['Encadre √30 au dixième.','5,4 < √30 < 5,5','5,4² = 29,16 // 5,5² = 30,25'],
 ['Encadre-la au centième.','5,47 < √30 < 5,48','5,47² = 29,9209 // 5,48² = 30,0304'],
 ['Un terrain carré a une aire de 30 dam². Trouve son périmètre au mètre près.','219 m','4 × 54,77 ≈ 219']]},
{n:2,s:'Intervalles',a:[
 ['Écris en intervalle : les nombres supérieurs à −3 et inférieurs ou égaux à 5.',']−3, 5]','−3 est exclu, 5 est inclus.'],
 ['Trouve ]−3, 5] ∩ [2, 9[ et ]−3, 5] ∪ [2, 9[.','[2, 5] et ]−3, 9[','L’intersection est la partie commune ; l’union réunit tout.'],
 ['Combien de nombres entiers y a-t-il dans ]−√10, √20] ?','8','√10 ≈ 3,16 et √20 ≈ 4,47','De −3 à 4. // 4 + 3 + 1 = 8']]},
{n:3,s:'√2 est irrationnel',t:'On suppose que √2 = {a/b}, où a et b sont des entiers sans facteur commun.',i:'Élève au carré et regarde si a est pair.',a:[
 ['Montre que a est pair.','a² = 2b², donc a² est pair, donc a est pair.','Le carré d’un nombre impair est impair.'],
 ['Montre que b est alors pair aussi.','a = 2k donne b² = 2k².','(2k)² = 2b² // 4k² = 2b²'],
 ['Conclus.','C’est une contradiction : √2 n’est pas une fraction.','a et b seraient tous les deux pairs, mais ils n’ont pas de facteur commun.']]},
{n:3,s:'Toujours, parfois, jamais',t:'Réponds par toujours, parfois ou jamais. Justifie.',a:[
 ['La somme de deux nombres irrationnels est irrationnelle.','Parfois','√2 + √3 est irrationnel. // √2 + (−√2) = 0'],
 ['La somme d’un rationnel et d’un irrationnel est irrationnelle.','Toujours','Si r + x était rationnel, alors x serait la différence de deux rationnels, donc rationnel. Impossible.'],
 ['Le produit de deux irrationnels est rationnel.','Parfois','√2 × √8 = 4','√2 × √3 = √6 est irrationnel.']]}],
polynomes:[
{n:1,s:'Développer et réduire',a:[
 ['(2x + 5)(x − 3)','2x² − x − 15','2x² − 6x + 5x − 15'],
 ['(3x − 4)²','9x² − 24x + 16','9x² − 12x − 12x + 16'],
 ['(x + 6)(x − 6) − (x − 2)²','4x − 40','x² − 36 − (x² − 4x + 4) // x² − 36 − x² + 4x − 4'],
 ['3x(2x − 1) − 2(x² − 5x + 4)','4x² + 7x − 8','6x² − 3x − 2x² + 10x − 8']]},
{n:2,s:'La cour et le potager',t:'Une cour rectangulaire mesure (3x + 4) m sur (2x + 1) m. On y aménage un potager carré de côté (x + 2) m. Le reste est couvert de gazon.',a:[
 ['Écris l’aire du gazon sous forme réduite.','(5x² + 7x) m²','Cour. // (3x + 4)(2x + 1) = 6x² + 11x + 4','Potager. // (x + 2)² = x² + 4x + 4','6x² + 11x + 4 − x² − 4x − 4'],
 ['Calcule-la pour x = 5, puis vérifie avec les vraies dimensions.','160 m²','5 × 5² + 7 × 5 = 160','19 × 11 − 7² = 160'],
 ['Le gazon coûte 9 $ le mètre carré. Écris le coût en fonction de x.','45x² + 63x','9(5x² + 7x)']]},
{n:2,s:'La boîte',t:'On découpe un carré de x cm de côté dans chaque coin d’un carton de 40 cm sur 30 cm, puis on plie pour former une boîte ouverte.',a:[
 ['Écris le volume de la boîte et développe.','4x³ − 140x² + 1 200x','x(40 − 2x)(30 − 2x) // x(1200 − 140x + 4x²)'],
 ['Calcule le volume pour x = 4, 5, 6 et 7. Que remarques-tu ?','2 816 ; 3 000 ; 3 024 ; 2 912 : il augmente puis diminue.','4 × 32 × 22 = 2816 // 5 × 30 × 20 = 3000 // 6 × 28 × 18 = 3024 // 7 × 26 × 16 = 2912'],
 ['Quelles valeurs de x ont un sens ?','0 < x < 15','30 − 2x doit être positif.']]},
{n:3,s:'Des preuves avec des lettres',a:[
 ['Prouve que la différence entre le carré d’un entier et le produit de ses deux voisins est toujours 1.','n² − (n − 1)(n + 1) = 1','(n − 1)(n + 1) = n² − 1 // n² − n² + 1 = 1'],
 ['Prouve que le produit de deux nombres impairs est impair.','(2a + 1)(2b + 1) = 2(2ab + a + b) + 1','4ab + 2a + 2b + 1','C’est un nombre pair plus 1.'],
 ['Un nombre à deux chiffres se termine par 5. Prouve que son carré s’obtient en calculant d(d + 1), puis en écrivant 25 à la suite.','(10d + 5)² = 100d(d + 1) + 25','100d² + 100d + 25','Exemple. // 65² = 6 × 7 × 100 + 25']]},
{n:3,s:'Le triangle de Pascal',a:[
 ['Développe (a + b)³.','a³ + 3a²b + 3ab² + b³','(a + b)(a² + 2ab + b²)'],
 ['Utilise ce résultat pour calculer 102³ sans calculatrice.','1 061 208','100³ + 3 × 100² × 2 + 3 × 100 × 2² + 2³ = 1061208'],
 ['Prédis les coefficients de (a + b)⁴, puis vérifie avec a = b = 1.','1, 4, 6, 4, 1','Chaque nombre est la somme des deux au-dessus : 1, 3, 3, 1.','Vérification. // 1 + 4 + 6 + 4 + 1 = 2⁴']]}],
division:[
{n:1,s:'Diviser et factoriser',a:[
 ['(12x³ − 18x² + 6x) ÷ 6x','2x² − 3x + 1','On divise chaque terme par 6x.'],
 ['Factorise 15a²b − 25ab².','5ab(3a − 5b)','PGCD(15, 25) = 5 ; a et b sont communs.'],
 ['Factorise 4x(x − 2) + 7(x − 2).','(x − 2)(4x + 7)','La parenthèse est le facteur commun.'],
 ['Simplifie {8x² + 12x/4x}, où x ≠ 0.','2x + 3','{4x(2x + 3)/4x}']]},
{n:2,s:'Dimensions cachées',t:'L’aire d’un rectangle est de (18x² + 24x) cm².',a:[
 ['Sa largeur est de 6x cm. Trouve sa longueur et son périmètre.','(3x + 4) cm ; (18x + 8) cm','(18x² + 24x) ÷ 6x = 3x + 4','2(6x + 3x + 4) = 18x + 8'],
 ['Le périmètre est de 62 cm. Calcule l’aire.','234 cm²','18x + 8 = 62 // x = 3','6 × 3 × (3 × 3 + 4) = 234'],
 ['Donne deux autres paires de dimensions possibles avec des expressions en x.','Par exemple 3x et (6x + 8), ou 2x et (9x + 12)','3x(6x + 8) = 18x² + 24x']]},
{n:2,s:'Le cylindre et la sphère',a:[
 ['L’aire totale d’un cylindre est 2πr² + 2πrh. Factorise cette expression.','2πr(r + h)','2πr est commun aux deux termes.'],
 ['Calcule-la de tête pour r = 5 et h = 15, en fonction de π.','200π','2 × 5 × (5 + 15) = 200'],
 ['Un cylindre a une aire totale de 96π cm² et un rayon de 4 cm. Trouve sa hauteur.','8 cm','8π(4 + h) = 96π // 4 + h = 12']]},
{n:3,s:'Divisibilité prouvée',a:[
 ['Prouve que n² + n est toujours pair, pour n entier.','n² + n = n(n + 1)','Parmi deux entiers consécutifs, l’un est pair. Leur produit est donc pair.'],
 ['Prouve que la somme de cinq entiers consécutifs est un multiple de 5.','5n + 10 = 5(n + 2)','n + n + 1 + n + 2 + n + 3 + n + 4'],
 ['Prouve qu’un nombre à trois chiffres abc moins le nombre renversé cba est un multiple de 99.','99(a − c)','100a + 10b + c − (100c + 10b + a) // 99a − 99c']]},
{n:3,s:'Quotient et reste',t:'On divise 2x² + 7x + 9 par x + 2.',a:[
 ['Trouve le quotient et le reste.','Quotient 2x + 3, reste 3','2x × (x + 2) = 2x² + 4x. Il reste 3x + 9.','3 × (x + 2) = 3x + 6. Il reste 3.'],
 ['Vérifie pour x = 10.','279 = 12 × 23 + 3','2 × 10² + 7 × 10 + 9 = 279 // 12 × 23 + 3 = 279'],
 ['Par quoi remplacer 9 pour que la division soit exacte ?','6','Il faut un reste de 0. // 9 − 3 = 6']]}],
inequa:[
{n:1,s:'Résoudre et représenter',t:'Résous chaque inéquation et écris la solution en intervalle.',a:[
 ['5x − 8 ≤ 2x + 7',']−∞, 5]','3x ≤ 15 // x ≤ 5'],
 ['−4x + 3 > 19',']−∞, −4[','−4x > 16','On divise par un nombre négatif : le signe change de sens. // x < −4'],
 ['3(x − 2) ≥ 5x + 4',']−∞, −5]','3x − 6 ≥ 5x + 4 // −2x ≥ 10 // x ≤ −5'],
 ['−1 < 2x + 5 ≤ 11',']−3, 3]','−6 < 2x ≤ 6']]},
{n:2,s:'Le bon forfait',t:'Le gymnase A demande 45 $ d’inscription et 6 $ par visite. Le gymnase B demande 11 $ par visite, sans inscription.',a:[
 ['À partir de combien de visites A est-il strictement moins cher ?','10 visites','45 + 6x < 11x // 45 < 5x // x > 9'],
 ['Lina a au plus 150 $. Combien de visites peut-elle faire dans chaque gymnase ?','17 dans A, 13 dans B','45 + 6x ≤ 150 // x ≤ 17,5','11x ≤ 150 // 150 ÷ 11 ≈ 13,6'],
 ['Le gymnase B offre les 3 premières visites. Que devient la réponse à la première question ?','16 visites','45 + 6x < 11(x − 3) // 78 < 5x // x > 15,6']]},
{n:2,s:'Le triangle possible',t:'Un triangle a des côtés de 7 cm, 12 cm et (2x − 1) cm.',a:[
 ['Pour quelles valeurs de x le triangle existe-t-il ?','3 < x < 10','2x − 1 < 7 + 12 // x < 10','2x − 1 > 12 − 7 // x > 3'],
 ['Son périmètre est d’au moins 30 cm. Que devient l’intervalle ?','[6, 10[','7 + 12 + 2x − 1 ≥ 30 // 2x ≥ 12'],
 ['Quel est le plus grand périmètre possible si x est entier ?','36 cm','x = 9. // 7 + 12 + 17 = 36']]},
{n:3,s:'La moyenne à atteindre',t:'Un élève a obtenu 68, 74 et 71 à trois examens. Il reste deux examens sur 100, et chacun compte autant.',a:[
 ['Quelle moyenne minimale doit-il avoir aux deux derniers pour une moyenne générale d’au moins 75 ?','81','(68 + 74 + 71 + 2x) ÷ 5 ≥ 75 // 213 + 2x ≥ 375 // x ≥ 81'],
 ['Peut-il encore atteindre 83 ? Justifie.','Non','213 + 2 × 100 = 413 // 413 ÷ 5 = 82,6'],
 ['Si le dernier examen compte double, quelle note au dernier lui donne 75, s’il obtient 78 au quatrième ?','Au moins 79,5','(213 + 78 + 2x) ÷ 6 ≥ 75 // 2x ≥ 450 − 291 // x ≥ 79,5']]},
{n:3,s:'Vrai ou faux avec des inégalités',t:'On sait que a < b. Prouve ou donne un contre-exemple.',a:[
 ['a² < b²','Faux','Prends a = −3 et b = 1. // (−3)² = 9 et 1² = 1'],
 ['5 − a > 5 − b','Vrai','On multiplie par −1, le sens change : −a > −b. On ajoute 5.'],
 ['{1/a} > {1/b}','Vrai seulement si a et b ont le même signe','Contre-exemple : a = −2 et b = 4. −{1/2} n’est pas plus grand que {1/4}.'],
 ['{a + b/2} est entre a et b.','Vrai','a + a < a + b < b + b, puis on divise par 2.']]}],
isoler:[
{n:1,s:'Isoler dans des formules',a:[
 ['Isole h dans A = {bh/2}.','h = {2A/b}','2A = bh'],
 ['Isole b dans P = 2(b + h).','b = {P/2} − h','{P/2} = b + h'],
 ['Isole r (positif) dans V = πr²h.','r = √({V/πh})','r² = {V/πh}'],
 ['Isole F dans C = {5/9}(F − 32).','F = {9/5}C + 32','{9/5}C = F − 32']]},
{n:2,s:'Celsius et Fahrenheit',t:'On utilise F = {9/5}C + 32.',a:[
 ['Convertis 25 °C et −10 °C.','77 °F et 14 °F','1,8 × 25 + 32 = 77 // 1,8 × (−10) + 32 = 14'],
 ['Un four américain indique 350 °F. Quelle température est-ce, au degré près ?','177 °C','(350 − 32) ÷ 1,8 ≈ 177'],
 ['À quelle température les deux échelles donnent-elles le même nombre ?','−40°','x = 1,8x + 32 // −0,8x = 32 // x = −40']]},
{n:2,s:'Le trapèze',t:'L’aire d’un trapèze est A = {(B + b)h/2}.',a:[
 ['Isole B.','B = {2A/h} − b','2A = (B + b)h // {2A/h} = B + b'],
 ['Trouve B si A = 84, h = 7 et b = 9.','15','2 × 84 ÷ 7 − 9 = 15'],
 ['Que devient la formule si B = b ? Interprète.','A = bh : c’est un parallélogramme.','{2bh/2} = bh']]},
{n:3,s:'Isoler une lettre qui apparaît deux fois',a:[
 ['Isole x dans ax + b = cx + d.','x = {d − b/a − c}, si a ≠ c','ax − cx = d − b // x(a − c) = d − b'],
 ['Isole y dans x = {y + 1/y − 1}.','y = {x + 1/x − 1}, si x ≠ 1','x(y − 1) = y + 1 // xy − y = x + 1 // y(x − 1) = x + 1'],
 ['Que remarques-tu dans la réponse précédente ? Vérifie avec x = 3.','La même formule donne x et y : 3 donne 2 et 2 donne 3.','(3 + 1) ÷ (3 − 1) = 2 // (2 + 1) ÷ (2 − 1) = 3']]},
{n:3,s:'La vitesse moyenne',t:'On fait un aller à la vitesse a et le retour, sur le même chemin de longueur d, à la vitesse b.',a:[
 ['Montre que la vitesse moyenne est v = {2ab/a + b}.','La distance d se simplifie.','Temps total. // {d/a} + {d/b} = {d(a + b)/ab}','2d ÷ {d(a + b)/ab} = {2ab/a + b}'],
 ['Calcule-la pour 80 km/h et 120 km/h.','96 km/h','2 × 80 × 120 ÷ (80 + 120) = 96'],
 ['On fait l’aller à 40 km/h. À quelle vitesse faut-il revenir pour une moyenne de 80 km/h ?','C’est impossible.','80(40 + b) = 80b // 3200 + 80b = 80b','Il faudrait 3 200 = 0 : aucune vitesse ne convient.','Le temps permis est déjà tout utilisé à l’aller.']]}],
fonction:[
{n:1,s:'Fonction ou non ?',t:'Dis si y est une fonction de x. Justifie.',a:[
 ['x : un élève ; y : sa date de naissance','Oui','Chaque élève a une seule date de naissance.'],
 ['x : une date ; y : un élève né à cette date','Non','Plusieurs élèves peuvent être nés le même jour.'],
 ['x = y²','Non','Pour x = 4, y peut valoir 2 ou −2.'],
 ['Les couples (1, 3), (2, 3), (4, 5)','Oui','Chaque x a un seul y. Deux x peuvent avoir le même y.']]},
{n:2,s:'La promenade',t:'Le graphique montre la distance entre Adam et sa maison pendant une promenade à vélo.',v:V.graphe([{p:[[0,0],[2,10],[3,10],[5,4],[6,4],[8,0]]}],{x:[0,9],y:[0,12],nx:'t (h)',ny:'d (km)',py:2,h:280}),a:[
 ['Pendant combien de temps est-il arrêté ?','2 heures','De 2 h à 3 h et de 5 h à 6 h.'],
 ['Calcule sa vitesse à l’aller et sur chaque partie du retour.','5 km/h ; 3 km/h ; 2 km/h','10 ÷ 2 = 5 // (10 − 4) ÷ (5 − 3) = 3 // 4 ÷ (8 − 6) = 2'],
 ['À quels moments est-il à 7 km de la maison ?','À 1 h 24 min et à 4 h','7 ÷ 5 = 1,4 // 0,4 × 60 = 24','Au retour, il a parcouru 3 km à 3 km/h : 1 h après 3 h.'],
 ['Donne le domaine, l’image et l’intervalle de décroissance de cette fonction.','Domaine [0, 8] ; image [0, 10] ; décroissante sur [2, 8]','Les paliers font partie de l’intervalle où elle ne remonte jamais.']]},
{n:2,s:'Notation f(x)',t:'Soit f(x) = 3x − 5 et g(x) = x² + 1.',a:[
 ['Calcule f(4), g(−3) et f(g(2)).','7 ; 10 ; 10','3 × 4 − 5 = 7 // (−3)² + 1 = 10','g(2) = 5 // 3 × 5 − 5 = 10'],
 ['Résous f(x) = 16.','x = 7','3x = 21'],
 ['Trouve les zéros de g, s’il y en a.','Aucun','x² + 1 = 0 demanderait x² = −1.']]},
{n:3,s:'Le vase qui se remplit',t:'On verse de l’eau à débit constant dans trois vases : un cylindre, un cône posé sur sa pointe et un vase large en bas, étroit en haut.',a:[
 ['Décris le graphique de la hauteur de l’eau selon le temps pour chaque vase.','Droite ; courbe qui monte de moins en moins vite ; courbe qui monte de plus en plus vite','Plus le vase est large à la surface de l’eau, plus la hauteur monte lentement.'],
 ['Un graphique monte lentement, puis très vite, puis lentement. Dessine un vase possible.','Un vase large en bas, étroit au milieu et large en haut','Par exemple, un sablier.'],
 ['Dans chaque cas, la hauteur est-elle une fonction croissante du temps ? Pourquoi ?','Oui','On ajoute toujours de l’eau : la hauteur ne diminue jamais.']]},
{n:3,s:'Créer une fonction',t:'Trace une fonction qui respecte toutes ces conditions : domaine [0, 10], maximum 6 atteint en x = 3, zéros 1 et 8, ordonnée à l’origine −2, minimum −3.',l:9,a:[
 ['','Par exemple, la ligne brisée (0, −2), (1, 0), (3, 6), (8, 0), (10, −3)','Commence par les points obligatoires : (0, −2), (1, 0), (3, 6) et (8, 0).','Le minimum −3 doit être atteint quelque part où la fonction est négative : à droite de 8, par exemple.','Vérifie qu’aucune valeur ne dépasse 6 et qu’il n’y a pas d’autre zéro.']]}],
affine:[
{n:1,s:'Trouver la règle',a:[
 ['La droite passe par (2, 5) et (6, 17).','y = 3x − 1','(17 − 5) ÷ (6 − 2) = 3 // 5 − 3 × 2 = −1'],
 ['Le taux de variation est −4 et f(3) = 1.','y = −4x + 13','1 = −12 + b // b = 13'],
 ['Table : x = 0, 5, 10 ; y = 12, 10, 8.','y = −0,4x + 12','(10 − 12) ÷ 5 = −0,4'],
 ['Laquelle de ces fonctions est linéaire (directement proportionnelle) ? y = 3x − 1 ; y = {x/2} ; y = 7','y = {x/2}','Sa droite passe par l’origine et son taux n’est pas nul.']]},
{n:2,s:'Le plombier',t:'Un plombier demande 145 $ pour 2 heures et 257,50 $ pour 4 h 30.',a:[
 ['Trouve son taux horaire et ses frais de déplacement.','45 $ l’heure ; 55 $','(257,5 − 145) ÷ (4,5 − 2) = 45 // 145 − 45 × 2 = 55'],
 ['Calcule le prix de 3 h 20.','205 $','45 × 10 ÷ 3 + 55 = 205'],
 ['Une facture est de 325 $. Combien de temps a-t-il travaillé ?','6 heures','(325 − 55) ÷ 45 = 6'],
 ['Un concurrent demande 60 $ l’heure, sans frais. Pour quelles durées est-il plus avantageux ?','Moins de 3 h 40','60x < 45x + 55 // 15x < 55 // 55 ÷ 15 ≈ 3,67 // 0,667 × 60 ≈ 40']]},
{n:2,s:'La bougie',t:'Une bougie de 24 cm brûle de 1,5 cm par heure. Une autre, de 18 cm, brûle de 0,9 cm par heure. On les allume ensemble.',a:[
 ['Écris les deux règles.','y = −1,5x + 24 ; y = −0,9x + 18','Le taux est négatif, car la hauteur diminue.'],
 ['Quand ont-elles la même hauteur, et laquelle ?','Après 10 h ; 9 cm','−1,5x + 24 = −0,9x + 18 // 6 = 0,6x // x = 10 // −1,5 × 10 + 24 = 9'],
 ['Laquelle s’éteint en premier ? Combien de temps avant l’autre ?','La grande, 4 h avant','24 ÷ 1,5 = 16 // 18 ÷ 0,9 = 20']]},
{n:3,s:'Le défi des tables',t:'On place des tables de quatre personnes bout à bout. Une table seule accueille 4 personnes, deux tables 6, trois tables 8.',a:[
 ['Trouve la règle et explique d’où vient chaque nombre.','p = 2n + 2','Chaque table ajoute une personne de chaque côté ; il y a une personne à chaque bout.'],
 ['Combien de tables faut-il pour 75 personnes ?','37 tables','2n + 2 ≥ 75 // n ≥ 36,5'],
 ['On fait plutôt deux rangées séparées, au total n tables. Combien de places a-t-on ? Et avec k rangées ?','2n + 4 ; 2n + 2k','Chaque rangée a ses deux bouts.'],
 ['On a 20 tables et 58 personnes. Combien de rangées au minimum ?','9 rangées','2 × 20 + 2k ≥ 58 // k ≥ 9']]},
{n:3,s:'Aire sous une droite',t:'Une droite passe par (0, 12) et a un taux de variation de −{3/2}.',a:[
 ['Trouve l’aire du triangle qu’elle forme avec les axes.','48 unités carrées','−1,5x + 12 = 0 // x = 8 // 8 × 12 ÷ 2 = 48'],
 ['Pour quelle valeur de k la droite verticale x = k coupe-t-elle ce triangle en deux parties dont celle de droite a une aire de 12 ?','k = 4','Le triangle de droite a une base 8 − k et une hauteur 1,5(8 − k). // 0,75(8 − k)² = 12 // (8 − k)² = 16 // 8 − k = 4'],
 ['Trouve le plus grand rectangle d’aire entière possible sous la droite, avec deux côtés sur les axes, si la largeur est un nombre entier.','4 sur 6, aire 24','Aire = x(12 − 1,5x). // 3 × 7,5 = 22,5 // 4 × 6 = 24 // 5 × 4,5 = 22,5']]}],
inverse:[
{n:1,s:'Reconnaître la situation',t:'Pour chaque table, dis si y = kx, y = {k/x} ou ni l’un ni l’autre. Trouve k si possible.',a:[
 ['x = 2, 3, 4, 6 ; y = 18, 12, 9, 6','y = {36/x}','Le produit est constant. // 2 × 18 = 36 // 3 × 12 = 36 // 4 × 9 = 36 // 6 × 6 = 36'],
 ['x = 2, 3, 4, 6 ; y = 5, 7,5, 10, 15','y = 2,5x','Le quotient est constant. // 5 ÷ 2 = 2,5 // 15 ÷ 6 = 2,5'],
 ['x = 1, 2, 3, 4 ; y = 10, 8, 6, 4','Ni l’un ni l’autre','Les produits 10, 16, 18 et 16 changent. C’est une fonction affine : y = −2x + 12.']]},
{n:2,s:'Le chalet',t:'Un groupe loue un chalet à 960 $ pour une fin de semaine et partage le prix également.',a:[
 ['Écris la règle du prix par personne et calcule-le pour 8 personnes.','P(n) = {960/n} ; 120 $','960 ÷ 8 = 120'],
 ['Combien de personnes faut-il pour payer au plus 75 $ chacune ?','Au moins 13','960 ÷ 75 = 12,8'],
 ['Si 4 personnes de plus viennent, chacune paie 20 $ de moins. Combien étaient-elles au départ ?','12 personnes','{960/n} − {960/n + 4} = 20','Essaie n = 12. // 960 ÷ 12 − 960 ÷ 16 = 20','Les prix sont 80 $ et 60 $.'],
 ['Chaque personne paie aussi 35 $ de nourriture. La fonction est-elle encore rationnelle de forme {k/x} ?','Non : P(n) = {960/n} + 35','Le produit nP n’est plus constant.']]},
{n:2,s:'Le chantier',t:'Six ouvriers construisent un mur en 15 jours. Tous travaillent au même rythme.',a:[
 ['Combien de jours prendraient 9 ouvriers ?','10 jours','6 × 15 = 90 // 90 ÷ 9 = 10'],
 ['Après 5 jours, 4 ouvriers de plus arrivent. Combien de jours le chantier dure-t-il en tout ?','11 jours','Travail fait. // 6 × 5 = 30','Travail restant à 10 ouvriers. // (90 − 30) ÷ 10 = 6 // 5 + 6 = 11'],
 ['Est-ce réaliste de penser que 90 ouvriers finiraient en un jour ? Explique la limite du modèle.','Non','Ils se gêneraient, et certaines étapes demandent du temps, par exemple le séchage.']]},
{n:3,s:'Aire constante',t:'Des rectangles ont tous une aire de 48 cm².',a:[
 ['Écris la hauteur y en fonction de la base x. Que se passe-t-il quand x devient très grand ? très petit ?','y = {48/x} ; y s’approche de 0 ; y devient très grand','La courbe s’approche des axes sans jamais les toucher.'],
 ['Pourquoi la courbe ne touche-t-elle jamais les axes ?','x × y = 48 est impossible si x ou y vaut 0.','Un produit qui contient 0 vaut 0.'],
 ['Trouve les rectangles dont le périmètre est de 32 cm.','4 cm sur 12 cm','x + y = 16 et xy = 48 // 4 × 12 = 48 // 4 + 12 = 16'],
 ['On augmente la base de 25 %. De quel pourcentage la hauteur diminue-t-elle ?','20 %','1 ÷ 1,25 = 0,8']]},
{n:3,s:'La lampe',t:'L’éclairement E d’une lampe est donné par E = {k/d²}, où d est la distance. À 2 m, il est de 90 lux.',a:[
 ['Trouve k et calcule E à 3 m.','k = 360 ; 40 lux','90 × 2² = 360 // 360 ÷ 3² = 40'],
 ['À quelle distance l’éclairement est-il de 10 lux ?','6 m','360 ÷ 10 = 36 // √36 = 6'],
 ['Si on triple la distance, que devient l’éclairement ?','Il est divisé par 9.','(3d)² = 9d²']]}],
systemes:[
{n:1,s:'Résoudre et vérifier',a:[
 ['y = 4x − 9 et y = −x + 6','(3, 3)','4x − 9 = −x + 6 // 5x = 15 // x = 3 // −3 + 6 = 3'],
 ['y = 2x + 1 et y = 2x − 5','Aucune solution','Même pente, ordonnées à l’origine différentes : droites parallèles.'],
 ['y = {1/2}x + 4 et y = −{3/2}x','(−2, 3)','0,5x + 4 = −1,5x // 2x = −4 // x = −2 // −1,5 × (−2) = 3']]},
{n:2,s:'Le choix du transporteur',t:'La compagnie A demande 35 $ plus 0,60 $ par kilomètre. La compagnie B demande 20 $ plus 0,85 $ par kilomètre.',a:[
 ['Pour quelle distance les prix sont-ils égaux, et quel est ce prix ?','60 km ; 71 $','35 + 0,6x = 20 + 0,85x // 15 = 0,25x // x = 60 // 35 + 0,6 × 60 = 71'],
 ['Quelle compagnie choisir pour 45 km ? pour 200 km ? Combien économise-t-on ?','B : 3,75 $ ; A : 35 $','35 + 0,6 × 45 = 62 // 20 + 0,85 × 45 = 58,25 // 62 − 58,25 = 3,75','35 + 0,6 × 200 = 155 // 20 + 0,85 × 200 = 190 // 190 − 155 = 35'],
 ['Une troisième compagnie C demande un prix unique de 80 $. Pour quelles distances est-elle la meilleure ?','Plus de 75 km','A dépasse 80 $ : 35 + 0,6x > 80 // x > 75','À 75 km, B coûte déjà plus. // 20 + 0,85 × 75 = 83,75']]},
{n:2,s:'La poursuite',t:'Un camion part à 8 h à 72 km/h. Une auto part du même endroit à 8 h 40 à 96 km/h et suit la même route.',a:[
 ['À quelle heure l’auto rattrape-t-elle le camion ?','10 h 40','Avance du camion. // 72 × 40 ÷ 60 = 48','72t + 48 = 96t // t = 48 ÷ 24 = 2','2 h après 8 h 40.'],
 ['À quelle distance du départ ?','192 km','96 × 2 = 192'],
 ['À quels moments, après le départ de l’auto, sont-ils à 12 km l’un de l’autre ?','À 10 h 10 et à 11 h 10','L’écart est 48 − 24t. // 48 − 24t = 12 // t = 1,5','Après le dépassement. // 24t − 48 = 12 // t = 2,5']]},
{n:3,s:'Animaux et pattes',t:'Dans une ferme, il y a des poules et des lapins : 35 têtes et 94 pattes.',a:[
 ['Trouve combien il y en a de chaque sorte avec un système.','23 poules et 12 lapins','p = 35 − l et 2p + 4l = 94 // 2(35 − l) + 4l = 94 // 70 + 2l = 94 // l = 12'],
 ['Trouve la réponse sans algèbre : imagine que tous les lapins lèvent deux pattes.','12 lapins','Il reste 2 pattes par animal au sol. // 35 × 2 = 70','Les pattes levées appartiennent aux lapins. // (94 − 70) ÷ 2 = 12'],
 ['Peut-il y avoir 35 têtes et 95 pattes ?','Non','Le nombre de pattes est toujours pair.']]},
{n:3,s:'Un triangle formé par trois droites',t:'Soit les droites y = x + 1, y = −x + 7 et y = 1.',a:[
 ['Trouve les trois sommets.','(3, 4), (0, 1) et (6, 1)','x + 1 = −x + 7 // x = 3','x + 1 = 1 // x = 0','−x + 7 = 1 // x = 6'],
 ['Calcule l’aire et le périmètre au centième.','9 unités carrées ; environ 14,49','6 × 3 ÷ 2 = 9','2 × √(3² + 3²) + 6 ≈ 14,49'],
 ['Ce triangle est-il rectangle ? Prouve-le avec Pythagore.','Oui','(√18)² + (√18)² = 36 et 6² = 36']]}],
pythagore:[
{n:1,s:'Trouver un côté',t:'Arrondis au centième si nécessaire.',a:[
 ['Un triangle rectangle a des côtés de l’angle droit de 9 cm et 40 cm. Trouve l’hypoténuse.','41 cm','√(9² + 40²) = 41'],
 ['L’hypoténuse mesure 17 cm et un côté mesure 8 cm. Trouve l’autre.','15 cm','√(17² − 8²) = 15'],
 ['Un triangle a des côtés de 11, 14 et 18 cm. Est-il rectangle ?','Non','11² + 14² = 317 // 18² = 324']]},
{n:2,s:'L’échelle qui glisse',t:'Une échelle de 6,5 m est appuyée contre un mur. Son pied est à 2,5 m du mur.',a:[
 ['À quelle hauteur touche-t-elle le mur ?','6 m','√(6,5² − 2,5²) = 6'],
 ['Le haut glisse de 80 cm. De combien le pied s’éloigne-t-il ?','De 1,4 m','6 − 0,8 = 5,2 // √(6,5² − 5,2²) = 3,9 // 3,9 − 2,5 = 1,4'],
 ['Existe-t-il une position où le pied et le haut sont à la même distance du coin ? Laquelle, au centième ?','Oui, à environ 4,60 m','2x² = 6,5² = 42,25 // √21,125 ≈ 4,60']]},
{n:2,s:'La diagonale de la boîte',t:'Une boîte mesure 30 cm sur 40 cm sur 120 cm.',a:[
 ['Calcule la diagonale du fond de 30 cm sur 40 cm.','50 cm','√(30² + 40²) = 50'],
 ['Quel est le plus long bâton droit qui entre dans la boîte ?','130 cm','√(50² + 120²) = 130'],
 ['Écris la formule pour une boîte de dimensions a, b et c.','√(a² + b² + c²)','La diagonale du fond vaut √(a² + b²). On applique Pythagore une deuxième fois.']]},
{n:2,s:'L’aire sans hauteur',t:'Un triangle isocèle a deux côtés de 13 cm et une base de 10 cm.',a:[
 ['Calcule son aire.','60 cm²','La hauteur coupe la base en deux. // √(13² − 5²) = 12 // 10 × 12 ÷ 2 = 60'],
 ['Trouve un autre triangle isocèle, aux côtés de 13 cm, qui a la même aire.','Base de 24 cm','La hauteur devient 5 et la demi-base 12. // 24 × 5 ÷ 2 = 60'],
 ['Un triangle équilatéral a un côté de 10 cm. Calcule son aire au dixième.','Environ 43,3 cm²','√(10² − 5²) ≈ 8,66 // 10 × 8,66 ÷ 2 = 43,3']]},
{n:3,s:'Le chemin de la fourmi',t:'Une fourmi marche sur la surface d’un cube de 10 cm d’arête, d’un sommet au sommet opposé.',i:'Déplie deux faces voisines du cube.',a:[
 ['Calcule la longueur du chemin qui suit trois arêtes.','30 cm','3 × 10 = 30'],
 ['Trouve le plus court chemin sur la surface, au centième.','Environ 22,36 cm','Deux faces dépliées forment un rectangle de 10 sur 20. // √(10² + 20²) ≈ 22,36'],
 ['Une mouche peut voler à l’intérieur. Quelle distance parcourt-elle au minimum ?','Environ 17,32 cm','√(3 × 10²) ≈ 17,32']]},
{n:3,s:'Une preuve du théorème',t:'On place quatre triangles rectangles isométriques, de côtés a, b et c, dans un grand carré de côté a + b, de façon à laisser au centre un carré de côté c.',a:[
 ['Écris l’aire du grand carré de deux façons.','(a + b)² et 4 × {ab/2} + c²','Côté au carré, puis somme des morceaux.'],
 ['Déduis-en le théorème de Pythagore.','a² + b² = c²','a² + 2ab + b² = 2ab + c²','On soustrait 2ab des deux côtés.'],
 ['Montre que (m² − n², 2mn, m² + n²) sont toujours les côtés d’un triangle rectangle, avec m > n.','La somme des carrés vaut (m² + n²)².','m⁴ − 2m²n² + n⁴ + 4m²n² = m⁴ + 2m²n² + n⁴'],
 ['Trouve le triangle obtenu avec m = 5 et n = 2.','21, 20, 29','25 − 4 = 21 // 2 × 5 × 2 = 20 // 25 + 4 = 29 // 21² + 20² = 29²']]}],
volumes:[
{n:1,s:'Trois volumes',a:[
 ['Un prisme droit a pour base un triangle rectangle de côtés 6, 8 et 10 cm. Sa hauteur est de 15 cm.','360 cm³','6 × 8 ÷ 2 = 24 // 24 × 15 = 360'],
 ['Un cylindre a un diamètre de 10 cm et une hauteur de 12 cm. Réponds au dixième.','Environ 942,5 cm³','π × 5² × 12 ≈ 942,5'],
 ['Convertis 0,75 m³ en litres et 3 400 cm³ en litres.','750 L et 3,4 L','1 m³ = 1000 L et 1 L = 1000 cm³']]},
{n:2,s:'La piscine',t:'Une piscine de 8 m sur 4 m a un fond en pente : la profondeur passe de 1 m à 2,2 m sur la longueur.',i:'Vue de côté, la piscine est un trapèze.',a:[
 ['Calcule son volume.','51,2 m³','(1 + 2,2) × 8 ÷ 2 = 12,8 // 12,8 × 4 = 51,2'],
 ['Une pompe verse 40 L par minute. Combien de temps faut-il pour la remplir, en heures et minutes ?','21 h 20 min','51200 ÷ 40 = 1280 // 1280 = 21 × 60 + 20'],
 ['Pour nettoyer, on baisse le niveau de 30 cm. Combien de litres enlève-t-on ?','9 600 L','8 × 4 × 0,3 = 9,6 // 9,6 × 1000 = 9600']]},
{n:2,s:'La conserve économique',t:'Une boîte de conserve cylindrique contient 540 cm³. On compare un rayon de 4 cm et un rayon de 5 cm.',a:[
 ['Calcule la hauteur de chaque boîte, au centième.','10,74 cm et 6,88 cm','540 ÷ (π × 4²) ≈ 10,74 // 540 ÷ (π × 5²) ≈ 6,88'],
 ['Laquelle demande le moins de métal ?','Celle de 4 cm de rayon : environ 370,5 cm² contre 373,2 cm²','2 × π × 4² + 2 × π × 4 × 10,74 ≈ 370,5 // 2 × π × 5² + 2 × π × 5 × 6,88 ≈ 373,2'],
 ['Montre que l’aire latérale vaut toujours {1080/r}.','2πrh avec h = {540/πr²}','2πr × {540/πr²} = {1080/r}']]},
{n:3,s:'Le tuyau',t:'Un tuyau de béton de 2 m de long a un diamètre extérieur de 80 cm et une épaisseur de 10 cm. La masse volumique du béton est de 2 400 kg/m³.',a:[
 ['Calcule le volume de béton, au millième de mètre cube.','Environ 0,440 m³','Rayons 0,4 m et 0,3 m. // π × 0,4² × 2 − π × 0,3² × 2 ≈ 0,440'],
 ['Calcule sa masse, à la dizaine de kilogrammes près.','Environ 1 060 kg','0,4398 × 2400 ≈ 1056'],
 ['Un camion peut porter 7,5 tonnes. Combien de tuyaux au maximum ?','7','7500 ÷ 1056 ≈ 7,1']]},
{n:3,s:'Changer les dimensions',a:[
 ['On double le rayon d’un cylindre et on divise sa hauteur par 2. Que devient son volume ?','Il double.','π(2r)² × {h/2} = 2πr²h'],
 ['On augmente chaque dimension d’un prisme rectangulaire de 10 %. De quel pourcentage le volume augmente-t-il ?','33,1 %','1,1³ = 1,331'],
 ['Une feuille de 20 cm sur 30 cm est roulée pour former la surface latérale d’un cylindre. De quel côté faut-il la rouler pour obtenir le plus grand volume ?','Le côté de 30 cm forme le cercle : environ 1 432 cm³ contre 955 cm³','r = 30 ÷ (2 × π) ≈ 4,775 // π × 4,775² × 20 ≈ 1432','r = 20 ÷ (2 × π) ≈ 3,183 // π × 3,183² × 30 ≈ 955']]}],
cones:[
{n:1,s:'Pyramide, cône, boule',t:'Réponds au dixième.',a:[
 ['Volume d’une pyramide à base carrée de 9 cm de côté et de 14 cm de hauteur.','378 cm³','9² × 14 ÷ 3 = 378'],
 ['Volume et aire d’une boule de 6 cm de rayon.','Environ 904,8 cm³ et 452,4 cm²','4 × π × 6³ ÷ 3 ≈ 904,8 // 4 × π × 6² ≈ 452,4'],
 ['Volume d’un cône de 5 cm de rayon et de 13 cm d’apothème.','Environ 314,2 cm³','Hauteur. // √(13² − 5²) = 12 // π × 5² × 12 ÷ 3 ≈ 314,2']]},
{n:2,s:'Le cornet de crème glacée',t:'Un cornet conique a un diamètre de 6 cm et une hauteur de 11 cm. On pose dessus une demi-boule de même diamètre, et le cornet est plein.',a:[
 ['Calcule le volume total de crème glacée, au dixième.','Environ 160,2 cm³','π × 3² × 11 ÷ 3 ≈ 103,7 // 2 × π × 3³ ÷ 3 ≈ 56,5 // 103,7 + 56,5 = 160,2'],
 ['Un bac contient 4 L. Combien de cornets peut-on servir ?','24','4000 ÷ 160,2 ≈ 24,97'],
 ['On pose une boule entière sur un cornet vide. Si elle fond, le cornet déborde-t-il ?','Oui','4 × π × 3³ ÷ 3 ≈ 113,1','113,1 cm³ dépasse 103,7 cm³.']]},
{n:2,s:'La tente',t:'Une tente a la forme d’une pyramide à base carrée de 3 m de côté et de 2 m de hauteur.',a:[
 ['Calcule l’apothème.','2,5 m','√(2² + 1,5²) = 2,5'],
 ['Combien de mètres carrés de toile faut-il, plancher compris ?','24 m²','4 × 3 × 2,5 ÷ 2 = 15 // 15 + 3² = 24'],
 ['Il faut 3 m³ d’air par personne. Combien de personnes peuvent y dormir ?','2 personnes','3² × 2 ÷ 3 = 6 // 6 ÷ 3 = 2']]},
{n:3,s:'La boule dans le cylindre',t:'Une boule de rayon r entre exactement dans un cylindre : elle touche le fond, le couvercle et les côtés.',a:[
 ['Quelle fraction du cylindre occupe-t-elle ?','{2/3}','Hauteur du cylindre : 2r. Volume : 2πr³.','{4/3} ÷ 2 = {2/3}'],
 ['Compare l’aire de la boule et l’aire latérale du cylindre.','Elles sont égales : 4πr²','2πr × 2r = 4πr²'],
 ['Trois balles de tennis de 3,3 cm de rayon remplissent un tube. Quel volume d’air reste-t-il, au dixième ?','Environ 225,8 cm³','L’air occupe le tiers du tube. // π × 3,3² × 19,8 ÷ 3 ≈ 225,8']]},
{n:3,s:'L’eau dans le cône',t:'Un verre conique a 4 cm de rayon et 12 cm de hauteur. On le remplit jusqu’à la moitié de sa hauteur.',a:[
 ['Quelle fraction du volume total cela fait-il ?','{1/8}','Le rayon à mi-hauteur est de 2 cm. // ({1/2})³ = {1/8}'],
 ['À quelle hauteur faut-il verser l’eau pour remplir la moitié du volume ? Réponds au dixième.','Environ 9,5 cm','(h ÷ 12)³ = 0,5','La racine cubique de 0,5 est environ 0,794. // 12 × 0,794 ≈ 9,5'],
 ['On enfonce une boule de 1 cm de rayon dans un cylindre d’eau de 4 cm de rayon. De combien l’eau monte-t-elle, au centième ?','Environ 0,08 cm','4 × π × 1³ ÷ 3 ≈ 4,19 // 4,19 ÷ (π × 4²) ≈ 0,083']]}],
solsem:[
{n:1,s:'Les trois rapports',t:'Complète : k est le rapport de similitude, k² celui des aires et k³ celui des volumes.',a:[
 ['k = {5/2}. Trouve k² et k³.','{25/4} et {125/8}','2,5² = 6,25 // 2,5³ = 15,625'],
 ['Le rapport des volumes est 64. Trouve k et k².','4 et 16','4³ = 64'],
 ['Le rapport des aires est {9/25}. Trouve le rapport des volumes.','{27/125}','k = {3/5}']]},
{n:2,s:'La maquette',t:'La maquette d’un bâtiment est à l’échelle 1 : 200.',a:[
 ['La maquette a 18 cm de haut. Quelle est la hauteur réelle ?','36 m','18 × 200 = 3600 // 3600 ÷ 100 = 36'],
 ['Le toit de la maquette a une aire de 50 cm². Quelle est l’aire réelle en m² ?','200 m²','50 × 200² = 2000000 // 2000000 ÷ 10000 = 200'],
 ['Le bâtiment a un volume de 5 600 m³. Quel est le volume de la maquette en cm³ ?','700 cm³','5600 × 10⁶ ÷ 200³ = 700']]},
{n:2,s:'Deux pizzas, deux gâteaux',t:'Un gâteau de 20 cm de diamètre pour 6 personnes utilise 900 g de pâte. On veut un gâteau semblable de 30 cm de diamètre.',a:[
 ['Combien de pâte faut-il ?','3 037,5 g','30 ÷ 20 = 1,5 // 900 × 1,5³ = 3037,5'],
 ['Combien de personnes pourra-t-on servir avec les mêmes portions ?','20 personnes','6 × 1,5³ = 20,25'],
 ['Il faut 240 g de glaçage pour le petit. Combien pour le grand ?','540 g','Le glaçage couvre une surface. // 240 × 1,5² = 540']]},
{n:3,s:'Le cône coupé',t:'Un cône de 15 cm de hauteur a un volume de 500 cm³. On le coupe parallèlement à la base, à 6 cm du sommet.',a:[
 ['Trouve le volume du petit cône et celui du tronc.','32 cm³ et 468 cm³','6 ÷ 15 = 0,4 // 500 × 0,4³ = 32 // 500 − 32 = 468'],
 ['À quelle distance du sommet faut-il couper pour que le petit cône ait {1/8} du volume ?','7,5 cm','k³ = {1/8} donne k = {1/2}. // 15 ÷ 2 = 7,5'],
 ['L’aire de la base est de 100 cm². Quelle est l’aire de la section à 6 cm du sommet ?','16 cm²','100 × 0,4² = 16']]},
{n:3,s:'Pourquoi les géants n’existent pas',t:'On imagine un géant semblable à un humain, mais 10 fois plus grand. L’humain pèse 70 kg et ses os ont une section de 6 cm².',a:[
 ['Calcule la masse du géant et la section de ses os.','70 000 kg et 600 cm²','70 × 10³ = 70000 // 6 × 10² = 600'],
 ['Compare la masse portée par chaque cm² d’os.','11,7 kg/cm² contre 116,7 kg/cm² : 10 fois plus','70 ÷ 6 ≈ 11,7 // 70000 ÷ 600 ≈ 116,7'],
 ['Que peut-on conclure ?','Ses os casseraient.','La masse grandit comme k³, la solidité seulement comme k².']]}],
quartiles:[
{n:1,s:'Construire une boîte à moustaches',t:'Nombre de pages lues par 11 élèves : 12, 15, 18, 20, 22, 25, 26, 30, 34, 38, 55.',a:[
 ['Trouve le minimum, Q1, la médiane, Q3 et le maximum.','12 ; 18 ; 25 ; 34 ; 55','Médiane : 6e donnée. Q1 : 3e donnée. Q3 : 9e donnée.'],
 ['Calcule l’étendue et l’étendue interquartile.','43 et 16','55 − 12 = 43 // 34 − 18 = 16'],
 ['Que se passe-t-il si 55 devient 95 ?','La médiane et les quartiles ne changent pas ; l’étendue devient 83.','95 − 12 = 83']]},
{n:2,s:'Comparer deux classes',t:'Classe A : min 40, Q1 62, médiane 70, Q3 76, max 95. Classe B : min 52, Q1 58, médiane 70, Q3 84, max 90.',a:[
 ['Dans quelle classe les résultats du milieu sont-ils les plus rapprochés ?','A','76 − 62 = 14 // 84 − 58 = 26'],
 ['Quel pourcentage environ des élèves de B a 84 ou plus ? Et de A a au moins 62 ?','25 % et 75 %','Chaque quart contient environ 25 % des données.'],
 ['Un élève affirme : « La moustache de gauche de A est plus longue, donc il y a plus d’élèves dedans. » Corrige-le.','Il y a environ le même nombre d’élèves, 25 %, mais ils sont plus étalés.','La longueur montre la dispersion, pas l’effectif.'],
 ['Peut-on trouver la moyenne à partir de ces boîtes ?','Non','On connaît seulement cinq valeurs, pas toutes les données.']]},
{n:3,s:'Reconstituer les données',t:'Sept nombres entiers ont : minimum 4, Q1 6, médiane 9, Q3 13, maximum 20, et une moyenne de 10.',a:[
 ['Trouve les deux nombres manquants si l’un est le double de l’autre.','6 et 12','Dans l’ordre : 4, 6, a, 9, b, 13, 20.','Somme. // 7 × 10 = 70 // 70 − 4 − 6 − 9 − 13 − 20 = 18','a + b = 18 et b = 2a. // 3a = 18 // a = 6'],
 ['Donne toutes les autres possibilités.','(7, 11) et (8, 10), et aussi (9, 9)','6 ≤ a ≤ 9 et 9 ≤ b ≤ 13, avec a + b = 18.']]},
{n:3,s:'Ajouter une donnée',t:'Une série de 9 données a une médiane de 15 et une moyenne de 16.',a:[
 ['On ajoute 26. Quelle est la nouvelle moyenne ?','17','(9 × 16 + 26) ÷ 10 = 17'],
 ['La médiane peut-elle diminuer ? Augmenter ? Explique.','Elle reste à 15 ou augmente.','Avec 10 données, elle devient la moyenne des 5e et 6e. La 5e est 15 et la 6e est au moins 15.'],
 ['Quelle donnée faut-il ajouter à la série de départ pour que la moyenne devienne 15 ?','6','10 × 15 − 9 × 16 = 6']]}],
classes:[
{n:1,s:'Lire un tableau',t:'Temps de transport de 40 élèves, en minutes : [0, 10[ : 6 ; [10, 20[ : 14 ; [20, 30[ : 11 ; [30, 40[ : 7 ; [40, 50[ : 2.',a:[
 ['Estime la moyenne.','21,25 min','On utilise le milieu des classes. // 5 × 6 + 15 × 14 + 25 × 11 + 35 × 7 + 45 × 2 = 850 // 850 ÷ 40 = 21,25'],
 ['Trouve la classe modale et la classe médiane.','Classe modale : [10, 20[ ; médiane à la limite de [10, 20[ et de [20, 30[','La médiane est entre la 20e et la 21e donnée. Les deux premières classes contiennent 20 données. La 20e est dans [10, 20[ et la 21e dans [20, 30[.','La médiane est donc à la limite : environ 20 min.'],
 ['Quel pourcentage des élèves met au moins 30 minutes ?','22,5 %','(7 + 2) ÷ 40 × 100 = 22,5']]},
{n:2,s:'Du nuage de données au tableau',t:'Masse de 20 sacs d’école, en kg : 3,2 ; 4,1 ; 5,6 ; 2,8 ; 6,3 ; 4,7 ; 5,0 ; 3,9 ; 7,2 ; 4,4 ; 5,8 ; 6,9 ; 3,5 ; 4,9 ; 5,3 ; 6,0 ; 2,5 ; 4,2 ; 5,1 ; 7,8.',a:[
 ['Regroupe les données dans des classes de largeur 1, à partir de 2.','[2, 3[ : 2 ; [3, 4[ : 3 ; [4, 5[ : 5 ; [5, 6[ : 5 ; [6, 7[ : 3 ; [7, 8[ : 2','2 + 3 + 5 + 5 + 3 + 2 = 20'],
 ['Estime la moyenne avec les classes et compare avec la vraie moyenne.','5 kg ; vraie moyenne 4,96 kg','(2,5 × 2 + 3,5 × 3 + 4,5 × 5 + 5,5 × 5 + 6,5 × 3 + 7,5 × 2) ÷ 20 = 5','Somme exacte : 99,2. // 99,2 ÷ 20 = 4,96'],
 ['Un sac ne devrait pas dépasser 10 % de la masse de l’élève. Pour un élève de 48 kg, quel pourcentage de ces sacs seraient trop lourds ?','55 %','Limite : 4,8 kg. Sacs plus lourds : 4,9 ; 5,0 ; 5,1 ; 5,3 ; 5,6 ; 5,8 ; 6,0 ; 6,3 ; 6,9 ; 7,2 ; 7,8. // 11 ÷ 20 × 100 = 55']]},
{n:3,s:'La classe cachée',t:'Le tableau d’un sondage est taché. Classes et effectifs : [0, 4[ : 5 ; [4, 8[ : 12 ; [8, 12[ : ? ; [12, 16[ : 6. La moyenne estimée est de 8.',a:[
 ['Trouve l’effectif manquant.','9','Milieux 2, 6, 10, 14. // 2 × 5 + 6 × 12 + 10n + 14 × 6 = 166 + 10n','166 + 10n = 8(23 + n) // 2n = 18 // n = 9'],
 ['Pourquoi cette moyenne est-elle seulement une estimation ?','On remplace chaque donnée par le milieu de sa classe.','Les vraies valeurs sont perdues quand on regroupe.']]}],
sondage:[
{n:1,s:'Trouver le biais',t:'Pour chaque sondage, nomme la source de biais et propose une correction.',a:[
 ['« Ne trouvez-vous pas que ce règlement injuste devrait être aboli ? »','Question tendancieuse','Demander : « Êtes-vous pour ou contre ce règlement ? »'],
 ['On interroge les clients d’un gymnase sur l’activité physique des adultes de la ville.','Échantillon non représentatif','Ces clients sont plus actifs que la moyenne. Il faut tirer des adultes au hasard dans toute la ville.'],
 ['Sur 2 000 courriels envoyés, 90 personnes répondent.','Faible taux de réponse','90 ÷ 2000 × 100 = 4,5','Les personnes qui répondent ont souvent une opinion forte. Il faut relancer les autres.']]},
{n:2,s:'Un échantillon stratifié',t:'Une école compte 320 élèves de 1re, 280 de 2e, 240 de 3e, 200 de 4e et 160 de 5e secondaire. On veut un échantillon stratifié de 60 élèves.',a:[
 ['Combien d’élèves faut-il choisir dans chaque niveau ?','16, 14, 12, 10 et 8','320 + 280 + 240 + 200 + 160 = 1200 // 60 ÷ 1200 = 0,05','0,05 × 320 = 16 // 0,05 × 280 = 14 // 0,05 × 240 = 12 // 0,05 × 200 = 10 // 0,05 × 160 = 8'],
 ['Explique comment faire un échantillonnage systématique de 60 élèves.','On choisit 1 élève sur 20 dans la liste.','1200 ÷ 60 = 20','On tire au hasard un point de départ entre 1 et 20.'],
 ['Dans l’échantillon, 21 élèves viennent à pied. Estime ce nombre pour toute l’école.','420 élèves','21 ÷ 60 × 1200 = 420']]},
{n:3,s:'Combien de poissons dans le lac ?',t:'Une biologiste capture 80 poissons, les marque et les relâche. Une semaine plus tard, elle capture 120 poissons, dont 15 sont marqués.',a:[
 ['Estime le nombre de poissons.','640','{80/N} = {15/120} // 80 × 120 ÷ 15 = 640'],
 ['Quelles conditions doivent être respectées ?','Les poissons marqués doivent se mélanger aux autres, et la population doit rester stable.','Pas de décès, de naissances ou de marques perdues en grand nombre ; même chance d’être capturé.'],
 ['Si les poissons marqués évitent ensuite les filets, l’estimation est-elle trop haute ou trop basse ?','Trop haute','On retrouve moins de poissons marqués, donc on divise par un nombre plus petit.']]},
{n:3,s:'Un graphique trompeur',t:'Une publicité montre les ventes de deux marques : A 104 000 et B 100 000. L’axe vertical commence à 98 000.',a:[
 ['Calcule le rapport des hauteurs des bandes et le vrai rapport des ventes.','3 et 1,04','104000 − 98000 = 6000 // 100000 − 98000 = 2000 // 6000 ÷ 2000 = 3','104000 ÷ 100000 = 1,04'],
 ['Explique pourquoi le graphique trompe.','La bande A semble 3 fois plus haute, alors que la différence est de 4 %.','L’axe devrait partir de 0, ou la coupure devrait être indiquée clairement.']]}],
denombre:[
{n:1,s:'Compter sans tout écrire',a:[
 ['Un menu offre 3 entrées, 5 plats et 4 desserts. Combien de repas complets sont possibles ?','60','3 × 5 × 4 = 60'],
 ['Combien de façons y a-t-il de placer 5 livres différents sur une tablette ?','120','5 × 4 × 3 × 2 × 1 = 120'],
 ['Combien de codes de 4 chiffres existe-t-il ? Et sans répéter un chiffre ?','10 000 et 5 040','10⁴ = 10000 // 10 × 9 × 8 × 7 = 5040']]},
{n:2,s:'Le comité',t:'Une classe compte 12 filles et 8 garçons.',a:[
 ['On choisit au hasard un président et une vice-présidence différente. Combien de choix ?','380','20 × 19 = 380'],
 ['Quelle est la probabilité que les deux soient des filles ?','{33/95}','12 × 11 = 132 // {132/380} = {33/95}'],
 ['On choisit plutôt deux délégués de même rang. Combien de paires sont possibles ?','190','Chaque paire est comptée deux fois. // 380 ÷ 2 = 190']]},
{n:2,s:'Avec ou sans remise',t:'Un sac contient 4 jetons rouges et 6 jetons bleus. On en tire deux.',a:[
 ['Calcule la probabilité d’obtenir deux rouges avec remise, puis sans remise.','{4/25} et {2/15}','{4/10} × {4/10} = {4/25} // {4/10} × {3/9} = {2/15}'],
 ['Calcule la probabilité d’obtenir deux couleurs différentes, sans remise.','{8/15}','Rouge puis bleu, ou bleu puis rouge. // {4/10} × {6/9} + {6/10} × {4/9} = {8/15}'],
 ['On ajoute des jetons rouges pour que la probabilité de tirer un rouge devienne {3/5}. Combien ?','5','{4 + x/10 + x} = {3/5} // 20 + 5x = 30 + 3x // x = 5']]},
{n:3,s:'La cible',t:'Une cible est formée de trois disques de même centre, de rayons 10, 20 et 30 cm. Une fléchette touche la cible au hasard.',a:[
 ['Calcule la probabilité d’atteindre le centre, la couronne du milieu et la couronne extérieure.','{1/9}, {3/9} et {5/9}','Les aires sont proportionnelles à 100, 400 et 900.','400 − 100 = 300 // 900 − 400 = 500'],
 ['Le centre vaut 9 points, le milieu 3 et l’extérieur 1. Quel est le score moyen attendu par fléchette ?','Environ 2,56 points','(9 × 1 + 3 × 3 + 1 × 5) ÷ 9 ≈ 2,56'],
 ['Quel devrait être le rayon du centre pour que la probabilité de l’atteindre soit {1/4} ?','15 cm','r² ÷ 30² = 0,25 // r = 30 ÷ 2 = 15']]},
{n:3,s:'Au moins un six',a:[
 ['On lance un dé 4 fois. Quelle est la probabilité d’obtenir au moins un 6, au millième ?','Environ 0,518','Événement contraire : aucun 6. // 1 − ({5/6})⁴ ≈ 0,518'],
 ['Un joueur dit : « 4 lancers à {1/6}, donc {4/6}. » Montre que ce raisonnement est faux.','Avec 6 lancers, on trouverait {6/6}, donc une certitude.','Pourtant, on peut lancer 6 fois sans obtenir de 6. // ({5/6})⁶ ≈ 0,335'],
 ['Combien de lancers faut-il pour dépasser 90 % ?','13','1 − ({5/6})¹² ≈ 0,888 // 1 − ({5/6})¹³ ≈ 0,907']]}],
});
