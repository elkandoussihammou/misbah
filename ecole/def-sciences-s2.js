/* Sciences, 2e secondaire : problèmes et défis, à résoudre sur papier. Voir DEF dans moteur.js. Énoncés écrits pour Misbah. */
DEF('sciences-s2',{
particules:[
{n:1,s:'Dessiner la matière',a:[
 ['Dessine dix particules d’un solide, d’un liquide et d’un gaz. Écris une phrase sous chaque dessin.','Solide : serrées et ordonnées ; liquide : proches et désordonnées ; gaz : très éloignées','Dans un solide, elles vibrent sur place. Dans un liquide, elles glissent. Dans un gaz, elles se déplacent librement.'],
 ['Pourquoi un liquide prend-il la forme de son contenant, mais pas un solide ?','Ses particules peuvent glisser les unes sur les autres.','Celles du solide restent à leur place.']]},
{n:2,s:'Le ballon et le froid',t:'On met un ballon gonflé au congélateur. Son volume passe de 3 L à 2,7 L. Sa masse reste de 5 g.',a:[
 ['Explique la diminution avec les particules. Le nombre de particules a-t-il changé ?','Elles bougent moins vite et se rapprochent. Leur nombre ne change pas.','La masse est la même, donc aucune particule n’est partie.'],
 ['De quel pourcentage le volume a-t-il diminué ?','10 %','(3 − 2,7) ÷ 3 = 0,1'],
 ['Que se passe-t-il si on le ressort ?','Il reprend son volume.','C’est un changement physique, réversible.']]},
{n:3,s:'Eau + alcool',t:'On mélange 50 mL d’eau et 50 mL d’alcool. On obtient 96 mL. La masse totale n’a pas changé.',a:[
 ['Propose une explication, comme si on mélangeait des billes et du sable.','De petites particules se glissent entre les plus grosses.','Le volume diminue, mais aucune particule ne disparaît.'],
 ['Un élève conclut : « 4 mL se sont évaporés. » Comment vérifier ?','Peser avant et après, dans un contenant fermé','Si la masse est égale, rien ne s’est évaporé.']]}],
chimique:[
{n:1,s:'Chercher les indices',a:[
 ['Nomme quatre indices d’un changement chimique et donne un exemple de la maison pour chacun.','Gaz, chaleur ou lumière, changement de couleur, formation d’un solide','Gaz : bicarbonate et vinaigre. Lumière : bougie. Couleur : pomme qui brunit. Solide : dépôt de calcaire dans la bouilloire.'],
 ['L’eau qui bout fait des bulles. Est-ce un changement chimique ?','Non : c’est de la vapeur d’eau.','La substance est toujours de l’eau. Un seul indice ne suffit pas.']]},
{n:2,s:'Vinaigre et bicarbonate',t:'Une bouteille contient 60 g de vinaigre. On ajoute 5 g de bicarbonate. Après la réaction, bouteille ouverte, il reste 62,6 g.',a:[
 ['Quelle masse de gaz s’est échappée ?','2,4 g','60 + 5 − 62,6 = 2,4'],
 ['Quelle masse aurait-on avec un ballon attaché au goulot ?','65 g, plus la masse du ballon','La masse se conserve quand rien ne peut sortir.'],
 ['Comment vérifier que ce gaz est du dioxyde de carbone ?','Le faire passer dans l’eau de chaux, qui devient trouble','Il éteint aussi une allumette.']]},
{n:3,s:'La rouille à l’enquête',t:'Un clou est placé dans quatre tubes : air sec, eau bouillie recouverte d’huile, eau et air, eau salée et air. Après une semaine, seuls les deux derniers ont rouillé, et le dernier beaucoup plus.',a:[
 ['Que faut-il pour que le fer rouille ? Justifie avec les tubes.','De l’eau et du dioxygène','Air sec : pas d’eau. Eau bouillie sous huile : pas de dioxygène.'],
 ['Pourquoi les autos rouillent-elles plus vite l’hiver au Québec ?','À cause du sel sur les routes','Le quatrième tube montre que le sel accélère la réaction.'],
 ['Donne deux façons de protéger un vélo.','Peinture ou huile ; le garder au sec','On empêche l’eau et l’air de toucher le fer.']]}],
solutions:[
{n:1,s:'Trouver les mots',a:[
 ['On met 30 g de sucre dans 200 g d’eau. Nomme le soluté et le solvant, et trouve la masse de la solution.','Soluté : sucre ; solvant : eau ; 230 g','30 + 200 = 230'],
 ['Le sucre a-t-il disparu ?','Non, il est dissous.','Ses particules sont réparties entre celles de l’eau. On le retrouve en faisant évaporer l’eau.']]},
{n:2,s:'Deux limonades',t:'Limonade A : 24 g de sucre dans 300 mL. Limonade B : 35 g dans 500 mL.',a:[
 ['Laquelle est la plus concentrée ? Compare en g par 100 mL.','A : 8 g contre 7 g','24 ÷ 3 = 8 // 35 ÷ 5 = 7'],
 ['On mélange les deux. Quelle est la concentration, au dixième ?','Environ 7,4 g par 100 mL','24 + 35 = 59 // 59 ÷ 8 ≈ 7,4'],
 ['Combien d’eau faut-il ajouter à A pour obtenir 6 g par 100 mL ?','100 mL','24 ÷ 6 × 100 = 400 // 400 − 300 = 100']]},
{n:3,s:'Saturation',t:'À 20 °C, 100 mL d’eau peuvent dissoudre 36 g de sel. À 100 °C, environ 39 g. Pour le sucre : 200 g à 20 °C et 480 g à 100 °C.',a:[
 ['On verse 100 g de sel dans 250 mL d’eau à 20 °C. Quelle masse reste au fond ?','10 g','36 × 2,5 = 90 // 100 − 90 = 10'],
 ['Chauffer aidera-t-il à dissoudre ce reste ?','À peine : il resterait 2,5 g','39 × 2,5 = 97,5 // 100 − 97,5 = 2,5'],
 ['On sature 100 mL d’eau bouillante avec du sucre, puis on refroidit à 20 °C. Que se passe-t-il ?','280 g de sucre forment des cristaux.','480 − 200 = 280','C’est ainsi qu’on fabrique le sucre candi.']]}],
energie:[
{n:1,s:'Des chaînes d’énergie',a:[
 ['Écris la chaîne des transformations pour une lampe de poche, un vélo qui freine et un barrage.','Pile : chimique, électrique, lumineuse et thermique ; vélo : mécanique, thermique ; barrage : mécanique, électrique','À chaque étape, une partie devient de la chaleur.']]},
{n:2,s:'Le rendement des ampoules',t:'Pour la même lumière, une ampoule à incandescence consomme 60 J chaque seconde et donne 3 J de lumière. Une ampoule DEL consomme 9 J et donne 3 J.',a:[
 ['Calcule le rendement de chacune.','5 % et environ 33 %','3 ÷ 60 = 0,05 // 3 ÷ 9 ≈ 0,33'],
 ['Où va le reste de l’énergie ?','En chaleur','L’énergie ne disparaît pas, elle se transforme.'],
 ['Une DEL reste allumée 5 h par jour pendant un an. Combien économise-t-on d’argent à 0,08 $ le kWh ? (60 W = 0,06 kW)','Environ 7,45 $','0,06 − 0,009 = 0,051 // 0,051 × 5 × 365 ≈ 93,1 // 93,075 × 0,08 ≈ 7,45']]},
{n:3,s:'Les montagnes russes',t:'Un wagon de 500 kg part du haut d’une bosse de 30 m. Énergie potentielle = masse × 9,8 × hauteur.',a:[
 ['Calcule son énergie potentielle au départ.','147 000 J','500 × 9,8 × 30 = 147000'],
 ['La bosse suivante mesure 32 m. Le wagon peut-il la franchir ? Et une bosse de 20 m ?','32 m : non ; 20 m : oui, si le frottement n’est pas trop grand','Il ne peut pas avoir plus d’énergie qu’au départ. // 500 × 9,8 × 20 = 98000'],
 ['Le frottement fait perdre 20 % de l’énergie. Quelle hauteur maximale peut-il atteindre ?','24 m','147000 × 0,8 = 117600 // 117600 ÷ (500 × 9,8) = 24']]}],
chaleur:[
{n:1,s:'Conduction, convection, rayonnement',a:[
 ['Nomme le mode dans chaque cas et explique : cuillère de métal dans la soupe, calorifère qui chauffe une pièce, Soleil sur la peau.','Conduction ; convection ; rayonnement','Conduction : de particule en particule. Convection : l’air chaud monte. Rayonnement : sans matière, même dans le vide.'],
 ['Pourquoi le banc de métal semble-t-il plus froid que le banc de bois, dehors, à la même température ?','Le métal prend plus vite la chaleur de la main.','C’est un bon conducteur. Le bois est un isolant.']]},
{n:2,s:'Mélanger des eaux',t:'On mélange de l’eau à 80 °C et de l’eau à 20 °C. On suppose qu’il n’y a pas de perte.',a:[
 ['Trouve la température finale avec 100 g de chaque, puis avec 200 g d’eau chaude et 100 g d’eau froide.','50 °C ; 60 °C','(80 + 20) ÷ 2 = 50 // (200 × 80 + 100 × 20) ÷ 300 = 60'],
 ['La chaleur et la température sont-elles la même chose ? Compare une baignoire tiède et une tasse brûlante.','Non : la baignoire contient plus d’énergie thermique, même si elle est moins chaude.','La température mesure l’agitation des particules. L’énergie thermique dépend aussi de leur nombre.']]},
{n:3,s:'Le meilleur gobelet',t:'On veut comparer trois gobelets : carton, plastique mousse, métal.',l:8,a:[
 ['Écris un protocole complet avec les variables.','Verser la même quantité d’eau à la même température et mesurer toutes les 2 minutes pendant 20 minutes','Variable indépendante : le matériau. Variable dépendante : la température.','Constantes : volume d’eau, température de départ, taille du gobelet, couvercle, lieu.'],
 ['L’eau passe de 80 °C à 62 °C, 70 °C et 50 °C (carton, mousse, métal). Conclus et explique.','La mousse isole le mieux.','80 − 70 = 10 // 80 − 62 = 18 // 80 − 50 = 30','L’air emprisonné dans la mousse conduit très mal la chaleur.']]}],
machines:[
{n:1,s:'Trouver la machine simple',a:[
 ['Associe et explique l’avantage : rampe, brouette, hache, poulie, vis.','Plan incliné ; levier ; coin ; poulie ; plan incliné enroulé','Rampe : moins de force sur une plus longue distance. Brouette : levier. Coin : il change la direction de la force. Poulie : tirer vers le bas est plus facile. Vis : elle serre fort.']]},
{n:2,s:'La balançoire à bascule',t:'Lina pèse 300 N et s’assoit à 2 m du pivot. Son père pèse 750 N. À l’équilibre, force × distance est égal des deux côtés.',a:[
 ['Où le père doit-il s’asseoir ?','À 0,8 m du pivot','300 × 2 = 600 // 600 ÷ 750 = 0,8'],
 ['Le petit frère de 200 N s’ajoute à côté de Lina, à 1,5 m du pivot. Où le père va-t-il maintenant ?','À 1,2 m','200 × 1,5 = 300 // (600 + 300) ÷ 750 = 1,2']]},
{n:3,s:'Déménager un coffre',t:'On monte un coffre de 900 N dans un camion, à 1,2 m de haut, avec une rampe de 4 m. Travail = force × distance.',a:[
 ['Calcule le travail pour le soulever tout droit, puis la force nécessaire sur la rampe, sans frottement.','1 080 J ; 270 N','900 × 1,2 = 1080 // 1080 ÷ 4 = 270'],
 ['En réalité, on pousse avec 360 N. Calcule le travail fourni et le rendement.','1 440 J ; 75 %','360 × 4 = 1440 // 1080 ÷ 1440 = 0,75'],
 ['Propose une amélioration et explique.','Des roulettes sous le coffre','Elles diminuent le frottement, donc la force à fournir.']]}],
photosynthese:[
{n:1,s:'L’équation en mots',a:[
 ['Écris les équations de la photosynthèse et de la respiration, puis compare-les.','Dioxyde de carbone + eau + lumière donnent glucose + dioxygène ; la respiration fait l’inverse et libère de l’énergie.','La photosynthèse se passe dans les chloroplastes, la respiration dans les mitochondries.'],
 ['Une plante respire-t-elle le jour, la nuit ou tout le temps ?','Tout le temps','La photosynthèse, elle, a besoin de lumière.']]},
{n:2,s:'Compter les bulles',t:'Une plante aquatique est éclairée. Bulles par minute selon la distance de la lampe : 10 cm, 40 ; 20 cm, 24 ; 30 cm, 13 ; 40 cm, 6.',a:[
 ['Trace le graphique, décris la relation et conclus.','Plus la lampe est loin, moins il y a de bulles.','La lumière diminue, donc la photosynthèse ralentit et produit moins de dioxygène.'],
 ['Estime le nombre de bulles à 25 cm.','Environ 18','(24 + 13) ÷ 2 = 18,5'],
 ['La lampe chauffe l’eau. Pourquoi est-ce un problème ? Que faire ?','La température change aussi ; mettre une vitre d’eau entre la lampe et la plante, ou utiliser une DEL','On ne doit changer qu’un seul facteur à la fois.']]},
{n:3,s:'L’arbre de Van Helmont',t:'Vers 1640, un savant plante un saule de 2,3 kg dans 90 kg de terre sèche. Il l’arrose pendant 5 ans. L’arbre pèse 76,8 kg et la terre a perdu 0,06 kg.',a:[
 ['Combien l’arbre a-t-il gagné ? La terre explique-t-elle ce gain ?','74,5 kg ; non','76,8 − 2,3 = 74,5'],
 ['Il a conclu que tout venait de l’eau. Qu’a-t-il oublié ?','Le dioxyde de carbone de l’air','Le glucose est fabriqué avec l’eau et le CO₂. Le carbone du bois vient de l’air.'],
 ['À quoi sert la petite masse perdue par la terre ?','Ce sont des minéraux utiles à la plante.','C’est pourquoi on ajoute de l’engrais ou du compost.']]}],
osmose:[
{n:1,s:'Diffusion ou osmose ?',a:[
 ['Nomme le phénomène : parfum dans une pièce, raisin sec qui gonfle dans l’eau, thé qui colore l’eau. Explique.','Diffusion ; osmose ; diffusion','L’osmose est le passage de l’eau à travers une membrane.','L’eau va vers le côté le plus concentré en soluté.']]},
{n:2,s:'Les bâtonnets de pomme de terre',t:'Des bâtonnets de 10 g sont laissés une nuit dans de l’eau plus ou moins salée. Masses finales : 0 g/L, 11,5 g ; 5 g/L, 10,6 g ; 10 g/L, 9,8 g ; 20 g/L, 8,4 g.',a:[
 ['Calcule la variation en pourcentage pour chacun.','+15 %, +6 %, −2 %, −16 %','(11,5 − 10) ÷ 10 = 0,15 // (8,4 − 10) ÷ 10 = −0,16'],
 ['Explique les deux cas extrêmes.','Eau pure : l’eau entre ; eau très salée : l’eau sort.','L’eau va vers le milieu le plus concentré.'],
 ['Estime la concentration à l’intérieur des cellules.','Entre 5 et 10 g/L, environ 9 g/L','À cette concentration, la masse ne changerait pas.']]},
{n:3,s:'Pourquoi pas l’eau de mer ?',t:'L’eau de mer contient 35 g/L de sel ; notre sang environ 9 g/L.',a:[
 ['Explique pourquoi boire de l’eau de mer déshydrate.','L’eau des cellules sort vers le milieu plus salé.','Le rein doit aussi utiliser beaucoup d’eau pour éliminer le sel.'],
 ['Pourquoi les perfusions à l’hôpital sont-elles à 9 g/L et non d’eau pure ?','Pour que les globules rouges ne gonflent ni ne rétrécissent','Dans l’eau pure, l’eau entrerait et ils éclateraient.'],
 ['Pourquoi sale-t-on certains aliments pour les conserver ?','Le sel fait sortir l’eau des bactéries.','Sans eau, elles ne peuvent plus se multiplier.']]}],
ecosysteme:[
{n:1,s:'Construire un réseau',t:'Dans un étang : algues, têtards, moustiques, grenouilles, brochets, hérons.',a:[
 ['Dessine un réseau alimentaire d’au moins six flèches et nomme les rôles.','Producteur : algues ; consommateurs 1 : têtards, moustiques ; ensuite grenouilles, brochets, hérons','La flèche va de ce qui est mangé vers celui qui mange.','Exemples : algues vers têtards, têtards vers brochets, moustiques vers grenouilles, grenouilles vers hérons, grenouilles vers brochets, brochets vers hérons.'],
 ['Qui manque pour recycler la matière ?','Les décomposeurs : bactéries et champignons','Ils rendent les minéraux aux algues.']]},
{n:2,s:'La règle des 10 %',t:'À chaque niveau, environ 10 % de l’énergie passe au suivant. Les plantes d’un champ stockent 500 000 kJ.',a:[
 ['Combien d’énergie reçoivent les sauterelles, les oiseaux, puis les faucons ?','50 000 ; 5 000 ; 500 kJ','500000 × 0,1 = 50000 // 50000 × 0,1 = 5000 // 5000 × 0,1 = 500'],
 ['Pourquoi y a-t-il rarement plus de quatre ou cinq niveaux ?','Il reste trop peu d’énergie.','Le reste est perdu en chaleur, en mouvement et dans les déchets.']]},
{n:3,s:'Des loups et des cerfs',t:'Une île compte 100 cerfs et 20 loups. On retire les loups. Cerfs : 100, 180, 320, 400, puis 150 après 10 ans.',a:[
 ['Trace le graphique et explique la montée, puis la chute.','Sans prédateur, les cerfs augmentent, puis manquent de nourriture.','L’île ne peut nourrir qu’un certain nombre d’animaux.'],
 ['Quels effets y a-t-il sur les plantes et les autres animaux ?','Moins de jeunes arbres, moins d’abris et de nourriture pour d’autres espèces','Un changement touche tout le réseau.'],
 ['Propose une solution et une limite.','Ramener quelques loups ; ils peuvent attaquer les troupeaux.','Une chasse contrôlée est possible, mais il faut compter les cerfs chaque année.']]}],
humain:[
{n:1,s:'Mon empreinte',a:[
 ['Un robinet qui fuit perd une goutte (0,05 mL) par seconde. Combien de litres par jour ?','4,32 L','0,05 × 86400 = 4320 // 4320 ÷ 1000 = 4,32'],
 ['Propose trois gestes pour la classe et explique lequel est le plus utile, à ton avis.','Exemples : réparer les fuites, éviter les objets jetables, venir à pied','Une bonne réponse compare des quantités : litres, kilos ou nombre de personnes.']]},
{n:2,s:'La marée d’engrais',t:'Un lac reçoit de l’engrais des champs. Trois étés de suite, les algues couvrent 5 %, 20 %, puis 60 % du lac, et le dioxygène passe de 9 à 6, puis à 2 mg/L.',a:[
 ['Explique le lien entre les engrais, les algues et le dioxygène.','L’engrais nourrit les algues ; quand elles meurent, les bactéries les décomposent en utilisant le dioxygène.','C’est l’eutrophisation.'],
 ['Les truites ont besoin de 6 mg/L. Que leur arrive-t-il ?','Elles meurent ou partent la troisième année.','2 < 6'],
 ['Donne deux solutions.','Une bande d’arbres au bord de l’eau ; moins d’engrais, au bon moment','Les racines retiennent l’engrais avant qu’il arrive au lac.']]},
{n:3,s:'Débattre avec des chiffres',t:'Fabriquer un sac de coton produit environ 50 fois plus de CO₂ qu’un sac de plastique mince.',l:8,a:[
 ['Le sac de coton est-il un mauvais choix ? Réponds avec un calcul pour une famille qui utilise 4 sacs par semaine.','Cela dépend du nombre d’utilisations : un sac réutilisé plus de 50 fois devient meilleur.','Un même sac de coton utilisé chaque semaine atteint 50 usages en moins d’un an. // 50 < 52'],
 ['Quel autre problème ce chiffre oublie-t-il ?','Le plastique perdu dans la nature','Il met des siècles à se défaire et des animaux l’avalent.']]}],
climat:[
{n:1,s:'Météo ou climat ?',a:[
 ['Classe : « Il neige ce matin », « Les hivers de Québec sont froids », « Orage ce soir », « Il pleut peu au Sahara ». Justifie.','Météo : 1 et 3 ; climat : 2 et 4','La météo est l’état du moment. Le climat est une moyenne sur environ 30 ans.'],
 ['Un voisin dit : « Il fait −30 °C, donc la planète ne se réchauffe pas. » Réponds-lui.','Une seule journée ne montre pas le climat.','Il faut comparer des moyennes sur de longues périodes et sur toute la Terre.']]},
{n:2,s:'La courbe du CO₂',t:'Le CO₂ dans l’air : 316 ppm en 1959, 354 en 1990, 389 en 2010, 412 en 2020.',a:[
 ['Calcule la hausse moyenne par an de 1959 à 1990, puis de 2010 à 2020, au dixième.','Environ 1,2 et 2,3 ppm par an','(354 − 316) ÷ 31 ≈ 1,2 // (412 − 389) ÷ 10 = 2,3'],
 ['La hausse ralentit-elle ?','Non, elle accélère.','2,3 > 1,2'],
 ['Au rythme de 2,3 ppm par an, en quelle année atteindrait-on 450 ppm ?','Vers 2037','(450 − 412) ÷ 2,3 ≈ 16,5 // 2020 + 17 = 2037']]},
{n:3,s:'Glace de mer, glace de terre',t:'Tu as des glaçons, de l’eau, deux bacs et des cailloux.',a:[
 ['Imagine une expérience pour savoir quelle glace fait monter le niveau de la mer en fondant.','Bac 1 : glaçons qui flottent ; bac 2 : mêmes glaçons posés sur des cailloux hors de l’eau. Marquer le niveau avant et après.','Même quantité d’eau et de glace dans les deux bacs.'],
 ['Prédis et explique le résultat.','Le niveau monte seulement dans le bac 2.','La glace qui flotte occupe déjà la place de l’eau qu’elle donnera.'],
 ['L’eau chaude prend un peu plus de place. Qu’est-ce que cela ajoute ?','La mer monte aussi parce qu’elle se réchauffe.','C’est la dilatation de l’eau.']]}],
roches:[
{n:1,s:'Le cycle des roches',a:[
 ['Explique comment un grain de granite peut devenir du grès, puis une roche métamorphique, puis du magma.','Érosion, transport, dépôt et compaction ; chaleur et pression ; fusion','Le granite est ignée, le grès est sédimentaire, et le grès devient du quartzite.'],
 ['Pourquoi trouve-t-on des fossiles dans le calcaire et presque jamais dans le granite ?','Le calcaire se forme au fond de l’eau ; le granite vient du magma.','La chaleur du magma détruit les restes vivants.']]},
{n:2,s:'Lire des couches',t:'Une falaise montre, du bas vers le haut : grès avec coquillages (12 m), calcaire (8 m), argile (3 m). Il se dépose environ 0,2 mm de sédiments par an.',a:[
 ['Quelle couche est la plus ancienne ? Pourquoi ?','Le grès, tout en bas','Les couches se déposent les unes sur les autres.'],
 ['En combien d’années le calcaire s’est-il déposé ?','40 000 ans','8 × 1000 = 8000 // 8000 ÷ 0,2 = 40000'],
 ['Que nous apprennent les coquillages en haut d’une montagne ?','Cet endroit était autrefois sous la mer.','Le mouvement des plaques a soulevé les roches.']]},
{n:3,s:'Dater avec la radioactivité',t:'Le carbone 14 d’un os diminue de moitié tous les 5 700 ans.',a:[
 ['Il reste un quart du carbone 14. Quel est l’âge de l’os ?','11 400 ans','(1/2)² = 1/4 // 2 × 5700 = 11400'],
 ['Quelle fraction reste après 22 800 ans ?','1/16','22800 ÷ 5700 = 4 // (1/2)⁴ = 1/16'],
 ['Peut-on dater un os de dinosaure de cette façon ?','Non : il n’en reste presque plus après 50 000 ans.','Les dinosaures ont disparu il y a 66 millions d’années. On utilise d’autres éléments, dans les roches.']]}],
univers:[
{n:1,s:'Des échelles',t:'La lumière parcourt 300 000 km par seconde. Le Soleil est à 150 millions de km de la Terre et la Lune à 384 000 km.',a:[
 ['Combien de temps met la lumière du Soleil à arriver ? Et celle de la Lune ?','500 s, soit 8 min 20 s ; environ 1,3 s','150000000 ÷ 300000 = 500 // 384000 ÷ 300000 = 1,28'],
 ['Pourquoi dit-on que regarder loin, c’est regarder dans le passé ?','La lumière a mis du temps à venir.','Une étoile à 100 années-lumière est vue comme elle était il y a 100 ans.']]},
{n:2,s:'Un modèle réduit',t:'On représente le Soleil (1 400 000 km de diamètre) par un ballon de 28 cm.',a:[
 ['Quel est le diamètre de la Terre (12 800 km) dans ce modèle ?','Environ 0,26 cm','1 cm représente 50 000 km. // 1400000 ÷ 28 = 50000 // 12800 ÷ 50000 = 0,256'],
 ['À quelle distance faut-il la placer ?','30 m','150000000 ÷ 50000 = 3000','3 000 cm = 30 m.'],
 ['Pourquoi les dessins des livres ne respectent-ils presque jamais l’échelle ?','Les planètes seraient invisibles ou la page immense.','Un modèle fait des choix. Il faut dire lesquels.']]},
{n:3,s:'Chercher une planète habitable',t:'Planète X : même taille que la Terre, −60 °C, pas d’air. Planète Y : 1,5 fois la Terre, 15 °C, eau liquide, tourne autour d’une étoile qui a de fortes éruptions.',a:[
 ['Choisis la meilleure candidate et justifie avec trois critères.','Y : température, eau liquide, probablement assez de masse pour garder un air','X est trop froide et n’a pas d’atmosphère.'],
 ['Quel danger reste-t-il ? Comment la vie pourrait-elle s’en protéger ?','Le rayonnement de l’étoile ; dans l’eau, sous le sol ou grâce à un champ magnétique','Sur Terre, le champ magnétique et l’ozone nous protègent.'],
 ['Y est à 40 années-lumière. Une sonde va à 60 000 km/h. Pourquoi ne l’enverra-t-on pas ? (1 année-lumière = 9,5 × 10¹² km)','Le voyage durerait environ 720 000 ans.','40 × 9,5 × 10¹² = 3,8 × 10¹⁴ // 3,8 × 10¹⁴ ÷ 60000 ÷ 8760 ≈ 723000']]}],
mouvement:[
{n:1,s:'Transmettre ou transformer ?',a:[
 ['Classe : chaîne de vélo, bielle et manivelle, engrenages, vis d’un étau, pignon et crémaillère. Justifie.','Transmission : chaîne, engrenages ; transformation : bielle, vis, crémaillère','Transmettre : le mouvement garde sa nature. Transformer : une rotation devient une translation, ou l’inverse.']]},
{n:2,s:'Les vitesses du vélo',t:'Un pédalier a 48 dents. Les pignons arrière en ont 12, 16 et 24. La roue a une circonférence de 2,1 m.',a:[
 ['Combien de tours la roue fait-elle par tour de pédale avec chaque pignon ?','4 ; 3 ; 2','48 ÷ 12 = 4 // 48 ÷ 16 = 3 // 48 ÷ 24 = 2'],
 ['Avec 60 tours de pédale par minute et le pignon de 12 dents, quelle est la vitesse en km/h ?','Environ 30,2 km/h','60 × 4 × 2,1 = 504 // 504 × 60 ÷ 1000 = 30,24'],
 ['Quel pignon choisir pour monter une côte ? Pourquoi ?','Celui de 24 dents','On avance moins à chaque tour, mais il faut moins de force.']]},
{n:3,s:'Inventer un mécanisme',t:'On veut une porte de poulailler qui monte de 30 cm quand on tourne une manivelle.',l:8,a:[
 ['Dessine un schéma de principe et nomme le mécanisme.','Manivelle, tambour et corde, ou pignon et crémaillère','Sur le schéma, indique les mouvements par des flèches : rotation, puis translation.'],
 ['Le tambour a un diamètre de 5 cm. Combien de tours faut-il, au dixième ?','Environ 1,9 tour','π × 5 ≈ 15,7 // 30 ÷ 15,7 ≈ 1,9'],
 ['Comment empêcher la porte de redescendre toute seule ?','Un crochet, un cliquet ou un contrepoids','Une vis sans fin bloque aussi le mouvement dans un sens.']]}],
conception:[
{n:1,s:'Le cahier des charges',t:'On te demande une mangeoire pour oiseaux.',a:[
 ['Écris six exigences précises et vérifiables.','Exemples : contenir 500 g de graines, résister à la pluie, coûter moins de 10 $, se remplir en 1 minute, être hors de portée des chats, durer deux hivers','« Être solide » est trop vague. « Résister à une charge de 1 kg » se vérifie.']]},
{n:2,s:'Une gamme de fabrication',t:'On découpe quatre côtés de 12 cm sur 8 cm et un fond carré de 12 cm de côté dans une planche de 60 cm sur 20 cm.',a:[
 ['Calcule l’aire de bois utilisée et le pourcentage de pertes.','528 cm² ; 56 %','4 × 12 × 8 + 12 × 12 = 528 // 60 × 20 = 1200 // (1200 − 528) ÷ 1200 = 0,56'],
 ['Écris les étapes de fabrication dans l’ordre, avec les outils et une règle de sécurité.','Mesurer et tracer, scier, poncer, percer, assembler, vérifier','Règle et équerre, scie, papier de verre, perceuse, vis. Lunettes de sécurité et pièce bien serrée.']]},
{n:3,s:'Choisir entre deux prototypes',t:'Notes sur 5 (solidité, coût, facilité) : A : 5, 2, 3 ; B : 3, 5, 4. La solidité compte double.',a:[
 ['Calcule les totaux et choisis.','A : 15 ; B : 15, égalité','5 × 2 + 2 + 3 = 15 // 3 × 2 + 5 + 4 = 15'],
 ['Propose une façon juste de les départager.','Ajouter un critère utile, comme la durée ou l’écologie, ou faire un essai réel','Il faut choisir le critère avant de voir le résultat, sinon on triche.'],
 ['Si la solidité comptait triple, qui gagnerait ?','A : 20 contre 18','5 × 3 + 2 + 3 = 20 // 3 × 3 + 5 + 4 = 18']]}],
recherche:[
{n:1,s:'Trouver les variables',t:'« L’eau salée gèle-t-elle plus lentement que l’eau douce ? »',a:[
 ['Écris une hypothèse, la variable indépendante, la variable dépendante et trois constantes.','Hypothèse : oui, car le sel gêne la formation de la glace. Indépendante : quantité de sel. Dépendante : temps pour geler.','Constantes : volume d’eau, contenant, température de départ, place au congélateur.']]},
{n:2,s:'Des mesures à traiter',t:'Temps de chute d’un parachute de papier, en secondes : 2,1 ; 2,3 ; 2,2 ; 3,9 ; 2,2.',a:[
 ['Quelle mesure semble fausse ? Que faire ?','3,9 s ; refaire l’essai et noter ce qui s’est passé','Un courant d’air ou une erreur de chronomètre est possible.'],
 ['Compare la moyenne avec et sans cette mesure.','2,54 s et 2,2 s','(2,1 + 2,3 + 2,2 + 3,9 + 2,2) ÷ 5 = 2,54 // (2,1 + 2,3 + 2,2 + 2,2) ÷ 4 = 2,2'],
 ['A-t-on le droit de l’enlever sans le dire ?','Non','Un rapport honnête indique toutes les mesures et explique les choix.']]},
{n:3,s:'Critiquer une étude',t:'Une publicité : « 9 élèves sur 10 ont de meilleures notes avec notre jus ! » L’étude : 10 élèves, sans comparaison, payée par la compagnie.',a:[
 ['Trouve trois faiblesses.','Très peu d’élèves ; pas de groupe témoin ; conflit d’intérêts','Les notes ont pu monter pour une autre raison, comme plus de révision.'],
 ['Décris une meilleure étude.','200 élèves tirés au hasard : la moitié boit le jus, l’autre une boisson de même goût, sans savoir laquelle','On compare ensuite les notes des deux groupes. Une autre équipe refait l’étude.'],
 ['Corrélation ou cause : les élèves qui déjeunent ont de meilleures notes. Que peut-on conclure ?','Il y a un lien, mais pas forcément une cause.','Le sommeil ou l’organisation à la maison peut expliquer les deux.']]}],
});
