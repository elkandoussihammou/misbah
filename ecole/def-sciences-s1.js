/* Sciences, 1re secondaire : problèmes et défis, à résoudre sur papier. Voir DEF dans moteur.js. Énoncés écrits pour Misbah. */
DEF('sciences-s1',{
masse:[
{n:1,s:'Mesurer un caillou',t:'Un cylindre gradué contient 40 mL d’eau. On y plonge un caillou et l’eau monte à 58 mL.',a:[
 ['Quel est le volume du caillou ? Écris-le en mL et en cm³.','18 mL = 18 cm³','58 − 40 = 18'],
 ['Cette méthode marche-t-elle pour un cube de sucre ? Que proposes-tu ?','Non, il se dissout. On peut le mesurer à la règle.','Volume d’un cube : côté × côté × côté.']]},
{n:2,s:'Peser un liquide',t:'Un bécher vide a une masse de 105 g. Avec 80 mL d’huile, la balance indique 178,6 g.',a:[
 ['Quelle est la masse de l’huile ? Et celle de 1 mL ?','73,6 g ; 0,92 g','178,6 − 105 = 73,6 // 73,6 ÷ 80 = 0,92'],
 ['80 mL d’eau ont une masse de 80 g. Pourquoi l’huile flotte-t-elle ?','Pour le même volume, elle est moins lourde.','73,6 < 80']]},
{n:3,s:'Sans balance précise',t:'La balance de la classe n’affiche que les grammes entiers.',a:[
 ['Comment trouver la masse d’un seul trombone ?','Peser 100 trombones et diviser par 100','Si 100 trombones pèsent 47 g, un trombone pèse 0,47 g. // 47 ÷ 100 = 0,47'],
 ['Et le volume d’une goutte d’eau ?','Compter les gouttes pour remplir 10 mL, puis diviser','Si l’on compte 200 gouttes : // 10 ÷ 200 = 0,05'],
 ['Sur la Lune, la masse d’un astronaute de 80 kg change-t-elle ? Et son poids ?','Masse : non ; poids : oui, environ 6 fois plus petit','La masse est la quantité de matière. Le poids est l’attraction.']]}],
etats:[
{n:1,s:'Solide, liquide ou gaz ?',a:[
 ['Le sable coule comme un liquide. Est-ce un liquide ? Explique.','Non : chaque grain garde sa forme.','C’est un ensemble de petits solides.'],
 ['Compare un solide, un liquide et un gaz selon la forme et le volume.','Solide : forme et volume fixes ; liquide : volume fixe ; gaz : ni forme ni volume fixe','Le gaz occupe toute la place offerte.']]},
{n:2,s:'La seringue bouchée',t:'On bouche une seringue avec son doigt et on pousse. Avec de l’air, le volume passe de 20 mL à 8 mL. Avec de l’eau, il reste à 20 mL.',a:[
 ['Explique la différence avec les particules.','Celles du gaz sont éloignées et peuvent se rapprocher ; celles de l’eau se touchent presque.','On dit que le gaz est compressible.'],
 ['De combien de pour cent le volume d’air a-t-il diminué ?','60 %','(20 − 8) ÷ 20 = 0,6']]},
{n:3,s:'Un drôle de mélange',t:'La fécule de maïs mouillée coule quand on la laisse tranquille et durcit quand on la frappe.',a:[
 ['Pourquoi est-il difficile de la classer ?','Elle a des propriétés d’un liquide et d’un solide.','Les catégories des scientifiques sont utiles, mais la nature a des cas spéciaux.'],
 ['Propose un test pour montrer chacune des deux propriétés.','Pencher le bol ; laisser tomber une bille lentement puis fort','Garder la même quantité d’eau et de fécule pour tous les essais.']]}],
phases:[
{n:1,s:'Nommer les changements',a:[
 ['Nomme le changement : buée sur un miroir, flaque qui sèche, chocolat qui fond, givre qui apparaît sur la vitre, lac qui gèle.','Condensation liquide ; vaporisation ; fusion ; condensation solide ; solidification','Regarde l’état de départ et l’état d’arrivée.'],
 ['Lesquels demandent de la chaleur ?','La fusion et la vaporisation','Les autres en libèrent.']]},
{n:2,s:'Chauffer de la glace',t:'On chauffe de la glace. Température : −10 °C à 0 min, 0 °C à 2 min, 0 °C à 7 min, 100 °C à 17 min, 100 °C à 25 min.',a:[
 ['Trace le graphique. Que se passe-t-il pendant les deux paliers ?','Fusion à 0 °C ; ébullition à 100 °C','La chaleur sert à changer d’état : la température ne monte pas.'],
 ['Combien de temps dure la fusion ? À quelle vitesse l’eau liquide se réchauffe-t-elle ?','5 min ; 10 °C par minute','7 − 2 = 5 // 100 ÷ (17 − 7) = 10']]},
{n:3,s:'L’eau du désert',t:'Tu es dans le désert avec une bâche de plastique, un gobelet, un caillou et de la terre humide.',a:[
 ['Dessine et explique un montage pour obtenir de l’eau potable.','Trou, gobelet au milieu, bâche par-dessus, caillou au centre de la bâche','Le Soleil fait évaporer l’eau. La vapeur se condense sous la bâche et coule vers le gobelet.'],
 ['Compare avec le cycle de l’eau.','Évaporation, condensation, précipitation : c’est un petit cycle de l’eau.','Le sel et la terre restent au fond.']]}],
ph:[
{n:1,s:'Classer par pH',t:'Jus de citron 2 ; eau de Javel 12 ; lait 6,5 ; eau pure 7 ; savon 10 ; vinaigre 3.',a:[
 ['Range du plus acide au plus basique et classe en trois groupes.','2, 3, 6,5, 7, 10, 12','Acides : citron, vinaigre, lait. Neutre : eau pure. Basiques : savon, eau de Javel.'],
 ['Entre un pH de 3 et un pH de 5, combien de fois le premier est-il plus acide ?','100 fois','10 × 10 = 100']]},
{n:2,s:'L’indicateur maison',t:'Le jus de chou rouge devient rouge dans un acide, violet dans un neutre et vert dans une base.',a:[
 ['Prédis la couleur avec du vinaigre, de l’eau, du bicarbonate dissous.','Rouge, violet, vert','Le bicarbonate est une base faible, de pH 8 environ.'],
 ['On verse du vinaigre goutte à goutte dans le tube vert. Décris et explique.','Il passe au violet, puis au rouge.','L’acide neutralise la base, puis il y en a trop.']]},
{n:3,s:'Un lac trop acide',t:'Le pH d’un lac est passé de 6,5 à 5. Les truites ne vivent plus sous 5,5.',a:[
 ['Propose une cause et une solution.','Pluies acides dues à la pollution ; ajouter du calcaire broyé, qui est basique','Le calcaire neutralise l’acide. Il faut surtout réduire la pollution.'],
 ['Un voisin veut verser de l’eau de Javel. Que lui réponds-tu ?','C’est une base trop forte et toxique.','Elle tuerait les êtres vivants. Une base douce, en petite quantité et sous contrôle, est nécessaire.']]}],
proprietes:[
{n:1,s:'Caractéristique ou non ?',a:[
 ['Classe : masse, point d’ébullition, couleur, masse volumique, volume, température. Justifie.','Caractéristiques : point d’ébullition, masse volumique','Elles permettent d’identifier une substance. La couleur, la masse et la température se retrouvent chez beaucoup d’objets.']]},
{n:2,s:'Trois poudres blanches',t:'Trois pots contiennent du sucre, du sel et du bicarbonate, mais les étiquettes sont tombées. Tu as de l’eau, du vinaigre et une cuillère de métal chauffée par un adulte.',a:[
 ['Écris une démarche pour les reconnaître sans goûter.','Vinaigre : le bicarbonate mousse. Chaleur : le sucre brunit et fond. Celui qui reste est le sel.','On teste une petite quantité de chaque poudre à la fois.'],
 ['Pourquoi ne doit-on jamais goûter au laboratoire ?','La substance peut être toxique.','Même un produit connu peut avoir été contaminé.']]},
{n:3,s:'Vrai or ?',t:'Une bague de 11,4 g fait monter l’eau de 1 mL. L’or a une masse de 19,3 g par cm³, le plomb 11,3 et l’argent 10,5.',a:[
 ['Est-ce de l’or pur ? De quel métal s’agit-il peut-être ?','Non ; environ celle du plomb','11,4 ÷ 1 = 11,4'],
 ['La lecture du volume peut varier de 0,1 mL. Peut-on exclure l’argent ?','Non, pas avec certitude','11,4 ÷ 1,1 ≈ 10,4','Une mesure n’est jamais parfaite. Il faut un volume plus grand ou un autre test.']]}],
melanges:[
{n:1,s:'Homogène ou hétérogène ?',a:[
 ['Classe : lait au chocolat bien mélangé, vinaigrette, air, salade, eau salée, granite.','Homogènes à l’œil : air, eau salée ; hétérogènes : vinaigrette, salade, granite','Le lait au chocolat semble homogène, mais une poudre se dépose au fond avec le temps.']]},
{n:2,s:'Séparer un mélange',t:'Un sac contient du sable, du sel, des clous de fer et des copeaux de bois.',l:8,a:[
 ['Écris une démarche complète et dessine les étapes.','Aimant, eau, écumer, filtrer, évaporer','Aimant : les clous. Dans l’eau : le bois flotte et le sel se dissout.','Le filtre retient le sable. On fait évaporer l’eau pour retrouver le sel.'],
 ['Au départ : 200 g. On récupère 90 g de sable, 48 g de clous, 12 g de bois et 47 g de sel. Quelle masse est perdue ? Pourquoi ?','3 g','90 + 48 + 12 + 47 = 197 // 200 − 197 = 3','Un peu de matière reste sur le filtre et dans les contenants.']]},
{n:3,s:'De l’eau de mer à l’eau potable',t:'L’eau de mer contient 35 g de sel par litre.',a:[
 ['La filtration suffit-elle ? Quelle technique faut-il ?','Non ; la distillation','Le sel dissous traverse le filtre. En chauffant, l’eau devient vapeur, puis se condense ailleurs.'],
 ['Quelle masse de sel reste après la distillation de 20 L ?','700 g','35 × 20 = 700'],
 ['Pourquoi cette méthode est-elle peu utilisée pour une grande ville ?','Elle demande beaucoup d’énergie.','On préfère des membranes très fines, sous pression. Il faut aussi savoir où mettre le sel.']]}],
ecologie:[
{n:1,s:'Population, communauté, écosystème',a:[
 ['Donne un exemple de chaque dans une forêt du Québec.','Population : les orignaux ; communauté : orignaux, loups, sapins, champignons ; écosystème : la communauté avec le sol, l’eau et l’air','Une population est formée d’une seule espèce.']]},
{n:2,s:'Compter sans tout compter',t:'Un champ mesure 50 m sur 40 m. On lance dix fois un carré de 1 m² et on compte les pissenlits : 3, 5, 2, 4, 6, 3, 4, 5, 4, 4.',a:[
 ['Estime le nombre de pissenlits du champ.','8 000','(3 + 5 + 2 + 4 + 6 + 3 + 4 + 5 + 4 + 4) ÷ 10 = 4 // 50 × 40 × 4 = 8000'],
 ['Pourquoi lancer le carré au hasard ?','Pour ne pas choisir seulement les endroits pleins de fleurs','Le résultat représente mieux tout le champ.']]},
{n:3,s:'Capturer et relâcher',t:'On marque 40 tortues d’un étang et on les relâche. Une semaine plus tard, on en capture 50, dont 10 sont marquées.',a:[
 ['Estime la population.','200 tortues','10 sur 50, c’est 1/5. // 40 × 5 = 200'],
 ['Que se passerait-il si les marques s’effaçaient ?','On estimerait trop de tortues.','On trouverait moins de tortues marquées qu’en réalité.'],
 ['Nomme deux autres conditions pour que ce calcul soit juste.','Les tortues marquées se sont bien mélangées ; peu de naissances, de morts ou de départs','C’est pourquoi on attend quelques jours, mais pas trop longtemps.']]}],
adaptation:[
{n:1,s:'Physique ou comportementale ?',a:[
 ['Classe et explique : fourrure blanche du lièvre en hiver, migration des oies, épines du cactus, ours qui dort l’hiver.','Physiques : fourrure, épines ; comportementales : migration, sommeil d’hiver','Une adaptation aide à survivre ou à se reproduire.']]},
{n:2,s:'Des papillons et des troncs',t:'Dans une forêt, les troncs sont noircis par la fumée. Papillons clairs : 90 sur 100 au départ, 20 sur 100 après 40 ans.',a:[
 ['Explique ce changement étape par étape.','Les oiseaux voient mieux les clairs sur les troncs noirs ; les foncés survivent et ont plus de petits.','C’est la sélection naturelle. Aucun papillon n’a décidé de changer de couleur.'],
 ['La pollution cesse et les troncs redeviennent clairs. Prédis la suite.','Les clairs redeviennent plus nombreux.','L’avantage dépend du milieu.']]},
{n:3,s:'Inventer un animal',t:'Une planète est froide, venteuse et sombre. Les plantes poussent sous la glace.',l:8,a:[
 ['Dessine un animal avec quatre adaptations et explique chacune.','Exemples : graisse épaisse, griffes pour creuser, odorat développé, corps bas et rond','Chaque adaptation doit répondre à une difficulté : froid, glace, noir, vent.'],
 ['Que lui arriverait-il si la planète se réchauffait vite ?','Il pourrait avoir trop chaud et disparaître.','L’adaptation d’une espèce prend beaucoup de générations.']]}],
taxonomie:[
{n:1,s:'Classer des animaux',a:[
 ['Classe : chauve-souris, dauphin, pingouin, salamandre, serpent, requin. Donne le critère.','Mammifères : chauve-souris, dauphin ; oiseau : pingouin ; amphibien : salamandre ; reptile : serpent ; poisson : requin','Mammifère : allaitement et poils. Oiseau : plumes. Voler ou nager n’est pas un bon critère.']]},
{n:2,s:'Une clé d’identification',t:'Écris une clé avec des questions oui ou non pour distinguer : araignée, fourmi, ver de terre, escargot, mille-pattes.',l:8,a:[
 ['Écris ta clé.','Exemple : a-t-il des pattes ? Oui : plus de 8 ? Oui : mille-pattes. Non : 8 pattes ? Oui : araignée ; non : fourmi. Pas de pattes : une coquille ? Oui : escargot ; non : ver.','Chaque question partage les animaux en deux groupes. Quatre questions suffisent pour cinq animaux.'],
 ['Pourquoi « est-il grand ? » est-elle une mauvaise question ?','« Grand » n’est pas précis.','Deux personnes pourraient répondre autrement.']]},
{n:3,s:'Même espèce ?',t:'Un cheval et une ânesse peuvent avoir un petit, le bardot, qui est presque toujours stérile. Un caniche et un labrador peuvent avoir des chiots, qui auront eux aussi des petits.',a:[
 ['Le cheval et l’âne sont-ils de la même espèce ? Et les deux chiens ?','Non ; oui','Même espèce : les petits doivent pouvoir se reproduire.'],
 ['Deux plantes se ressemblent beaucoup. Est-ce une preuve suffisante ?','Non','Il faut vérifier la reproduction ou comparer l’ADN.']]}],
cellule:[
{n:1,s:'Animale ou végétale ?',a:[
 ['Dessine les deux cellules et entoure ce que la cellule végétale a de plus.','Paroi, chloroplastes, grande vacuole','Les deux ont une membrane, un cytoplasme et un noyau.'],
 ['Une cellule de racine a une paroi, mais pas de chloroplastes. Est-ce normal ?','Oui : elle ne reçoit pas de lumière.','Sans lumière, il n’y a pas de photosynthèse.']]},
{n:2,s:'Au microscope',t:'Le champ de vision est de 2 mm à 40×.',a:[
 ['On voit 8 cellules alignées sur toute la largeur. Quelle est la longueur d’une cellule ?','0,25 mm','2 ÷ 8 = 0,25'],
 ['À 400×, quel est le champ de vision ? Combien de cellules voit-on ?','0,2 mm ; moins d’une cellule','2 ÷ 10 = 0,2 // 0,2 < 0,25'],
 ['Pourquoi commence-t-on toujours avec le petit grossissement ?','Pour trouver l’objet et ne pas briser la lame','Le champ est plus grand et l’objectif est plus loin.']]},
{n:3,s:'Vivant ou non ?',t:'Compare une bougie allumée, une graine sèche et un robot qui se recharge seul.',a:[
 ['Lequel est vivant ? Justifie avec les caractéristiques des êtres vivants.','La graine','Elle est faite de cellules, respire très lentement et peut grandir et se reproduire.','La flamme et le robot utilisent de l’énergie, mais n’ont pas de cellules.'],
 ['Propose une expérience pour montrer que la graine est vivante.','La placer dans un coton humide et comparer avec une graine bouillie','La graine bouillie sert de témoin : elle ne germera pas.']]}],
reproplante:[
{n:1,s:'De la fleur au fruit',a:[
 ['Place dans l’ordre : graine, pollinisation, fruit, germination, fécondation. Explique chaque mot en une phrase.','Pollinisation, fécondation, graine et fruit, germination','Le pollen arrive sur le pistil. Il rejoint l’ovule. L’ovule devient graine et l’ovaire devient fruit.']]},
{n:2,s:'Les graines ont-elles besoin de lumière ?',t:'On sème 20 graines à la lumière et 20 dans le noir. Germées : 17 et 18.',a:[
 ['Calcule les pourcentages et conclus.','85 % et 90 % : la lumière n’est pas nécessaire pour germer.','17 ÷ 20 = 0,85 // 18 ÷ 20 = 0,9'],
 ['Deux semaines plus tard, les plants du noir sont longs, jaunes et faibles. Pourquoi ?','Ils n’ont pas pu faire de photosynthèse.','Les réserves de la graine s’épuisent.']]},
{n:3,s:'Sans les abeilles',t:'Un verger de pommes donne 12 tonnes par an avec les abeilles et 3 tonnes sans elles.',a:[
 ['Quel pourcentage de la récolte dépend d’elles ? Que perd-on si la tonne vaut 900 $ ?','75 % ; 8 100 $','(12 − 3) ÷ 12 = 0,75 // 9 × 900 = 8100'],
 ['Propose trois gestes pour les aider et explique.','Fleurs variées, moins de pesticides, coins sauvages','Elles trouvent à manger du printemps à l’automne et des endroits pour nicher.'],
 ['Un fraisier peut aussi se multiplier par ses tiges rampantes. Compare avec la graine.','Reproduction asexuée : rapide, mais plants identiques','Une maladie pourrait tous les toucher. Les graines donnent de la diversité.']]}],
reproanimal:[
{n:1,s:'Interne ou externe ?',a:[
 ['Compare la fécondation du saumon et celle de la poule : lieu, nombre d’œufs, chances de survie.','Saumon : externe, des milliers d’œufs, peu survivent ; poule : interne, peu d’œufs, mieux protégés','Pondre beaucoup compense les pertes.']]},
{n:2,s:'Les œufs du saumon',t:'Une femelle pond 5 000 œufs. 80 % sont fécondés, 10 % de ceux-ci deviennent des jeunes, et 1 % des jeunes reviennent adultes.',a:[
 ['Combien reviennent ?','4','5000 × 0,8 = 4000 // 4000 × 0,1 = 400 // 400 × 0,01 = 4'],
 ['La population est-elle stable ? Que se passerait-il si un barrage bloquait la rivière ?','Il faut au moins 2 adultes pour remplacer les parents ; avec un barrage, ils ne peuvent plus pondre.','4 > 2','On construit des passes à poissons.']]},
{n:3,s:'Ovipare, vivipare, ovovivipare',a:[
 ['Explique les trois mots avec un exemple. L’ornithorynque pond des œufs et allaite : comment le classer ?','Poule ; chat ; certains requins. L’ornithorynque est un mammifère ovipare.','Ovovivipare : l’œuf éclot dans le corps de la mère. L’allaitement est le critère des mammifères.'],
 ['Quel avantage et quel coût a la gestation longue d’une baleine (12 mois, un seul petit) ?','Le petit naît grand et protégé, mais la mère a peu de petits.','La population se rétablit donc lentement après la chasse.']]}],
terre:[
{n:1,s:'Les couches de la Terre',t:'Rayon de la Terre : 6 370 km. Croûte : jusqu’à 70 km. Manteau : jusqu’à 2 900 km de profondeur.',a:[
 ['Dans un dessin où la Terre a un rayon de 10 cm, quelle épaisseur aurait la croûte, en mm ?','Environ 1 mm','70 ÷ 6370 × 100 ≈ 1,1'],
 ['Quelle est l’épaisseur du noyau, du centre jusqu’au manteau ?','3 470 km','6370 − 2900 = 3470'],
 ['Le plus profond forage est de 12 km. Comment connaît-on l’intérieur ?','Grâce aux ondes des séismes','Elles changent de vitesse et de direction selon les couches.']]},
{n:2,s:'Le sol',a:[
 ['On agite de la terre dans un bocal d’eau et on laisse reposer. Dessine le résultat et explique.','Cailloux et sable au fond, puis limon, argile, et l’humus qui flotte','Les plus grosses particules tombent en premier.'],
 ['Pourquoi l’humus est-il précieux pour le jardinier ?','Il garde l’eau et nourrit les plantes.','Il vient de la décomposition des êtres vivants.']]},
{n:3,s:'L’érosion au champ',t:'Sur une pente, on verse 2 L d’eau sur de la terre nue et sur du gazon. Terre emportée : 60 g et 5 g.',a:[
 ['Compare et explique.','12 fois moins avec le gazon','60 ÷ 5 = 12','Les racines retiennent la terre et les feuilles freinent l’eau.'],
 ['Propose deux solutions pour un agriculteur sur une colline.','Labourer en travers de la pente, planter des haies, couvrir le sol l’hiver','L’eau descend moins vite et emporte moins de terre.']]}],
eau:[
{n:1,s:'L’eau douce est rare',t:'Sur 100 L d’eau de la Terre, 97,5 L sont salés. Du reste, 69 % est de la glace.',a:[
 ['Quelle quantité d’eau douce n’est pas gelée, au centième ?','Environ 0,78 L','100 − 97,5 = 2,5 // 2,5 × 0,31 = 0,775'],
 ['Où se trouve presque toute cette eau ?','Sous la terre, dans les nappes','Les lacs et rivières n’en sont qu’une très petite partie.']]},
{n:2,s:'Le voyage d’une goutte',a:[
 ['Raconte le trajet d’une goutte, de la mer au robinet, avec cinq mots du cycle de l’eau.','Évaporation, condensation, précipitation, ruissellement, infiltration','L’eau est ensuite puisée et traitée avant d’arriver au robinet.'],
 ['L’eau que tu bois a-t-elle pu être bue par un dinosaure ?','Oui','La même eau circule depuis des milliards d’années.']]},
{n:3,s:'L’eau d’une famille',t:'Une chasse d’eau utilise 13 L, une nouvelle 6 L. Une famille de cinq tire la chasse 5 fois par personne chaque jour.',a:[
 ['Combien d’eau la nouvelle chasse fait-elle économiser par an ?','63 875 L','5 × 5 × (13 − 6) = 175 // 175 × 365 = 63875'],
 ['Combien de piscines de 40 m³ cela fait-il, au dixième ?','Environ 1,6','63,875 ÷ 40 ≈ 1,6'],
 ['Pour les ablutions, un robinet ouvert donne 6 L par minute. Compare 3 minutes au robinet et un bol de 1 L.','18 fois moins avec le bol','6 × 3 = 18','Ne pas gaspiller l’eau fait partie des bonnes manières, même au bord d’une rivière.']]}],
air:[
{n:1,s:'De quoi est fait l’air ?',t:'L’air contient 78 % de diazote, 21 % de dioxygène et 1 % d’autres gaz. Une classe mesure 10 m sur 8 m sur 3 m.',a:[
 ['Trouve le volume d’air et le volume de dioxygène.','240 m³ ; 50,4 m³','10 × 8 × 3 = 240 // 240 × 0,21 = 50,4'],
 ['Un mètre cube d’air pèse 1,2 kg. Quelle est la masse d’air de la classe ?','288 kg','240 × 1,2 = 288']]},
{n:2,s:'Plus haut, plus froid',t:'Dans la basse atmosphère, la température baisse d’environ 6,5 °C par kilomètre.',a:[
 ['Il fait 18 °C au bord de la mer. Quelle température fait-il à 4 km d’altitude ?','−8 °C','18 − 6,5 × 4 = −8'],
 ['À quelle altitude fait-il 0 °C, au dixième ?','Environ 2,8 km','18 ÷ 6,5 ≈ 2,8'],
 ['Pourquoi les alpinistes portent-ils parfois une bouteille de dioxygène ?','L’air est moins dense en haut.','Il y a toujours 21 % de dioxygène, mais moins de particules dans chaque respiration.']]},
{n:3,s:'La bougie sous le verre',t:'Une bougie sous un verre s’éteint. Verre de 250 mL : 8 s ; 500 mL : 16 s ; 1 L : 31 s.',a:[
 ['Trace le graphique. Que remarques-tu ?','Le temps double quand le volume double.','8 × 2 = 16','16 × 2 = 32, presque 31.'],
 ['Prédis le temps pour 750 mL.','Environ 24 s','8 × 3 = 24'],
 ['Reste-t-il du dioxygène quand elle s’éteint ?','Oui, un peu, mais plus assez pour la flamme','Il y a aussi plus de dioxyde de carbone.']]}],
plaques:[
{n:1,s:'Trois rencontres',a:[
 ['Dessine deux plaques qui s’écartent, se rapprochent et glissent. Donne une conséquence de chaque.','S’écartent : nouvelle croûte ; se rapprochent : montagnes ou volcans ; glissent : séismes','Exemples : Islande, Himalaya, Californie.']]},
{n:2,s:'Le Maroc et le Québec s’éloignent',t:'L’Atlantique s’élargit d’environ 2,5 cm par an.',a:[
 ['De combien s’élargit-il en 80 ans, le temps d’une vie ?','2 m','2,5 × 80 = 200'],
 ['L’océan a 5 000 km de large ici. Depuis quand s’ouvre-t-il, si la vitesse est constante ?','200 millions d’années','5 000 km = 500 000 000 cm.','500000000 ÷ 2,5 = 200000000'],
 ['Donne deux indices que les continents étaient réunis.','Côtes qui s’emboîtent ; mêmes fossiles et mêmes roches des deux côtés','C’était la Pangée.']]},
{n:3,s:'Localiser un séisme',t:'Trois villes mesurent leur distance au séisme : A 100 km, B 150 km, C 80 km.',a:[
 ['Comment trouver l’endroit sur une carte ?','Tracer un cercle autour de chaque ville','Le séisme est au point où les trois cercles se croisent.'],
 ['Pourquoi deux villes ne suffisent-elles pas ?','Deux cercles se croisent en deux points.','La troisième ville indique lequel est le bon.'],
 ['Écris trois consignes pour un séisme à l’école.','Se mettre sous une table, s’éloigner des vitres, sortir après les secousses','On se rassemble dehors, loin des murs.']]}],
saisons:[
{n:1,s:'D’où viennent les saisons ?',a:[
 ['Un ami dit : « L’été, la Terre est plus proche du Soleil. » Corrige-le avec un dessin.','C’est l’inclinaison de l’axe qui crée les saisons.','La Terre est même plus loin du Soleil en juillet. L’été, le Soleil est plus haut et les jours sont plus longs.'],
 ['Quand il fait été au Québec, quelle saison est-ce en Australie ?','L’hiver','L’autre moitié de la Terre est penchée à l’opposé.']]},
{n:2,s:'La lampe et le carton',t:'Une lampe éclaire droit un rond de 50 cm². Quand on l’incline, la tache mesure 100 cm².',a:[
 ['Combien d’énergie reçoit chaque cm² dans le deuxième cas ?','Deux fois moins','50 ÷ 100 = 0,5'],
 ['Relie ce résultat aux saisons.','En hiver, les rayons arrivent penchés et chauffent moins.','La même lumière est étalée sur une plus grande surface.']]},
{n:3,s:'L’ombre du bâton',t:'À midi solaire, un bâton de 1 m a une ombre de 0,5 m en juin et de 2,6 m en décembre.',a:[
 ['Explique la différence.','En décembre, le Soleil est bas sur l’horizon.','L’ombre est plus longue quand le Soleil est plus bas.'],
 ['Un minaret a une ombre de 13 m en décembre, au même moment. Quelle est sa hauteur ?','5 m','13 ÷ 2,6 = 5'],
 ['Comment l’ombre aide-t-elle à connaître l’heure du dhouhr et de l’asr ?','Le dhouhr commence quand l’ombre recommence à s’allonger ; l’asr, quand elle a grandi de la longueur du bâton.','On ajoute la longueur du bâton à l’ombre de midi.']]}],
lune:[
{n:1,s:'Les phases',a:[
 ['Dessine le Soleil, la Terre et la Lune pour la nouvelle lune, le premier quartier et la pleine lune.','Nouvelle : entre la Terre et le Soleil ; quartier : à angle droit ; pleine : à l’opposé du Soleil','Une moitié de la Lune est toujours éclairée. Nous voyons plus ou moins cette moitié.']]},
{n:2,s:'Le calendrier de la Lune',t:'Un mois lunaire dure 29,53 jours en moyenne. L’année solaire a 365,24 jours.',a:[
 ['Combien de jours dure une année lunaire de 12 mois, au dixième ? Quel est l’écart avec l’année solaire ?','354,4 jours ; environ 10,9 jours','29,53 × 12 = 354,36 // 365,24 − 354,36 = 10,88'],
 ['Pourquoi le ramadan avance-t-il chaque année dans les saisons ?','L’année lunaire est plus courte d’environ 11 jours.','Il commence donc environ 11 jours plus tôt chaque année.'],
 ['Après combien d’années revient-il à peu près à la même date solaire ?','Environ 33 ans','365,24 ÷ 10,88 ≈ 33,6']]},
{n:3,s:'Éclipses',a:[
 ['Dessine une éclipse de Soleil et une éclipse de Lune. À quelle phase chacune arrive-t-elle ?','Soleil : nouvelle lune ; Lune : pleine lune','Soleil : la Lune cache le Soleil. Lune : elle passe dans l’ombre de la Terre.'],
 ['Pourquoi n’y en a-t-il pas chaque mois ?','L’orbite de la Lune est un peu penchée.','La Lune passe le plus souvent un peu au-dessus ou au-dessous de la ligne Soleil-Terre.'],
 ['Le Soleil est 400 fois plus large que la Lune. Pourquoi semblent-ils de la même taille ?','Il est aussi environ 400 fois plus loin.','150000000 ÷ 384400 ≈ 390']]}],
forces:[
{n:1,s:'Dessiner les forces',a:[
 ['Dessine un livre sur une table, puis une boîte qu’on pousse. Indique les forces par des flèches et explique.','Livre : poids et appui de la table, égaux ; boîte : poussée, frottement, poids, appui','La longueur de la flèche montre la grandeur de la force.']]},
{n:2,s:'Tirer à la corde',t:'Équipe A : 220 N, 180 N et 250 N. Équipe B : 300 N, 210 N et 160 N.',a:[
 ['Quelle est la force résultante ? Vers qui ?','20 N vers B','220 + 180 + 250 = 650 // 300 + 210 + 160 = 670 // 670 − 650 = 20'],
 ['Un élève de 45 N s’ajoute à A. Que se passe-t-il ?','A gagne avec 25 N.','650 + 45 − 670 = 25']]},
{n:3,s:'Le ressort',t:'Un ressort de 10 cm s’allonge de 2 cm par tranche de 5 N.',a:[
 ['Quelle est sa longueur avec un objet de 20 N ?','18 cm','20 ÷ 5 × 2 = 8 // 10 + 8 = 18'],
 ['Il mesure 15 cm. Quel est le poids de l’objet ? Et sa masse, si 1 kg pèse 10 N ?','12,5 N ; 1,25 kg','(15 − 10) ÷ 2 × 5 = 12,5 // 12,5 ÷ 10 = 1,25'],
 ['Sur la Lune, 1 kg pèse 1,6 N. Quelle serait la longueur du ressort avec ce même objet ?','10,8 cm','1,25 × 1,6 = 2 // 2 ÷ 5 × 2 = 0,8 // 10 + 0,8 = 10,8']]}],
objet:[
{n:1,s:'Observer un objet',t:'Choisis un stylo à ressort.',a:[
 ['Nomme sa fonction, ses pièces et le rôle de chacune.','Écrire ; corps, cartouche, ressort, bouton, pointe','Le corps protège et se tient en main. Le ressort repousse la cartouche. Le bouton la fait sortir.'],
 ['Fais un dessin éclaté.','Les pièces sont dessinées séparées, dans l’ordre du montage.','Ajoute les noms avec des lignes droites.']]},
{n:2,s:'Dessiner à l’échelle',t:'Une table mesure 150 cm de long, 80 cm de large et 75 cm de haut.',a:[
 ['Quelles sont les mesures sur un plan à l’échelle 1 : 10 ?','15 cm, 8 cm et 7,5 cm','150 ÷ 10 = 15 // 80 ÷ 10 = 8 // 75 ÷ 10 = 7,5'],
 ['À quelle échelle faut-il dessiner pour que la longueur soit de 6 cm ?','1 : 25','150 ÷ 6 = 25']]},
{n:3,s:'Concevoir un appui pour téléphone',t:'Matériel : carton, élastiques, trombones. L’objet doit tenir un téléphone de 200 g, incliné, et coûter moins de 2 $.',l:8,a:[
 ['Écris le cahier des charges, dessine deux idées et choisis-en une avec raisons.','Stable, facile à ranger, charge de 200 g, moins de 2 $','Une base large et un bord qui retient le téléphone sont utiles. Un pli en triangle rend le carton solide.'],
 ['Comment vérifier qu’il est solide ?','Y poser une charge plus grande, par exemple 400 g pendant 10 minutes','Une marge de sécurité protège l’objet en cas de choc. // 2 × 200 = 400']]}],
labo:[
{n:1,s:'Trouver les erreurs',t:'Sami arrive en retard, met son sac dans l’allée, boit son jus, attache mal ses cheveux longs, chauffe un tube bouché en le pointant vers Lina, puis jette le verre brisé dans la corbeille.',a:[
 ['Trouve au moins cinq dangers et corrige-les.','Sac dans l’allée, boisson, cheveux, tube bouché, tube pointé vers quelqu’un, verre dans la corbeille','Ranger le sac, ne rien boire, attacher les cheveux, laisser le tube ouvert et loin des gens, utiliser le contenant à verre. Porter aussi des lunettes.']]},
{n:2,s:'Choisir le bon instrument',a:[
 ['Un bécher est gradué tous les 25 mL et un cylindre tous les 1 mL. Lequel choisir pour 37 mL ? Pourquoi ?','Le cylindre','Avec le bécher, l’erreur peut être de plus de 10 mL.'],
 ['Où faut-il placer son œil pour lire le niveau ?','À la hauteur du liquide, au bas de la courbe','C’est le bas du ménisque.'],
 ['On lit 37 mL alors que le vrai volume est 40 mL. Quel est le pourcentage d’erreur ?','7,5 %','(40 − 37) ÷ 40 = 0,075']]},
{n:3,s:'Comprendre un pictogramme',t:'Une bouteille porte une flamme, un point d’exclamation et un arbre mort avec un poisson.',a:[
 ['Que signifie chaque symbole ? Quelles précautions prends-tu ?','Inflammable ; irritant ou nocif ; dangereux pour l’environnement','Pas de flamme ; gants et lunettes ; ne pas verser dans l’évier.'],
 ['Un élève verse le produit dans une bouteille d’eau vide pour la ranger. Pourquoi est-ce très grave ?','Quelqu’un pourrait le boire.','On garde un produit dans son contenant étiqueté.']]}],
demarche:[
{n:1,s:'Une bonne question',a:[
 ['Transforme en questions qu’on peut tester : « Les plantes aiment-elles la musique ? », « Quel savon est le meilleur ? »','Exemples : « Un plant de haricot grandit-il plus avec 2 h de musique par jour ? » ; « Quel savon enlève le mieux une tache d’huile en 5 minutes ? »','Il faut une chose à changer et une chose à mesurer.']]},
{n:2,s:'Le haricot et l’eau',t:'Hauteur après 2 semaines selon l’eau par jour : 0 mL, 1 cm ; 10 mL, 9 cm ; 20 mL, 15 cm ; 30 mL, 16 cm ; 60 mL, 6 cm.',a:[
 ['Trace le graphique et décris-le.','La hauteur augmente jusqu’à 30 mL environ, puis diminue.','Le graphique monte, puis redescend.'],
 ['Pourquoi trop d’eau nuit-elle ?','Les racines manquent d’air.','Elles respirent aussi et peuvent pourrir.'],
 ['Il n’y avait qu’un plant par quantité. Que faut-il améliorer ?','Utiliser plusieurs plants par quantité et faire la moyenne','Un seul plant peut être faible pour une autre raison.']]},
{n:3,s:'Mener ta propre recherche',t:'« Le papier d’une avionnette change-t-il la distance de vol ? »',l:9,a:[
 ['Écris hypothèse, matériel, étapes, variables et tableau.','Trois papiers, même pliage, même lanceur, cinq lancers chacun','Indépendante : le papier. Dépendante : la distance. Constantes : pliage, taille, personne, lieu sans vent.'],
 ['Résultats en mètres : mince 6,2 ; 5,8 ; 6,0 ; 6,4 ; 5,6 ; cartonné 4,1 ; 7,0 ; 3,2 ; 5,0 ; 4,7. Calcule les moyennes et compare.','6 m et 4,8 m','(6,2 + 5,8 + 6 + 6,4 + 5,6) ÷ 5 = 6 // (4,1 + 7 + 3,2 + 5 + 4,7) ÷ 5 = 4,8'],
 ['Quel papier est le plus régulier ? Comment le vois-tu ?','Le papier mince','Écart entre le plus long et le plus court : // 6,4 − 5,6 = 0,8 // 7 − 3,2 = 3,8']]}],
});
