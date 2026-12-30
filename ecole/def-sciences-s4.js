/* Sciences, 4e secondaire (ST et STE) : problèmes et défis, à résoudre sur papier. Voir DEF dans moteur.js. Énoncés écrits pour Misbah. */
DEF('sciences-s4',{
atome:[
{n:1,s:'Carte d’identité de trois atomes',t:'Complète pour le sodium (Z = 11, A = 23), le chlore (Z = 17, A = 35) et l’argon (Z = 18, A = 40).',a:[
 ['Donne le nombre de protons, de neutrons et d’électrons de chaque atome neutre.','Na : 11, 12, 11 ; Cl : 17, 18, 17 ; Ar : 18, 22, 18','Neutrons = A − Z. // 23 − 11 = 12 // 35 − 17 = 18 // 40 − 18 = 22','Un atome neutre a autant d’électrons que de protons.'],
 ['Représente chaque atome selon le modèle de Rutherford-Bohr.','Na : 2, 8, 1 ; Cl : 2, 8, 7 ; Ar : 2, 8, 8','La première couche contient au plus 2 électrons, la deuxième 8.'],
 ['Lequel réagit le moins ? Pourquoi ?','L’argon','Sa dernière couche contient 8 électrons : il n’a pas besoin d’en gagner ni d’en perdre.']]},
{n:2,s:'La feuille d’or',t:'Rutherford a bombardé une mince feuille d’or avec des particules positives. La plupart l’ont traversée tout droit, quelques-unes ont dévié et très peu ont rebondi.',a:[
 ['Que prévoyait le modèle de Thomson (le « pain aux raisins ») ?','Presque toutes les particules devaient passer sans grande déviation.','Dans ce modèle, la charge positive est étalée dans tout l’atome : rien n’est assez concentré pour repousser fortement.'],
 ['Explique chaque observation avec le modèle de Rutherford.','L’atome est surtout vide, avec un noyau petit, dense et positif.','Traversée : l’atome est presque vide.','Déviation : la particule passe près d’un noyau positif, qui la repousse.','Rebond : elle arrive presque de face sur un noyau très dense.'],
 ['Quel problème Bohr a-t-il corrigé dans le modèle ?','Il a placé les électrons sur des couches d’énergie.','Dans le modèle de Rutherford, la position des électrons autour du noyau n’était pas expliquée.']]},
{n:2,s:'Si l’atome était un stade',t:'Le diamètre d’un atome est environ 100 000 fois celui de son noyau.',a:[
 ['Si le noyau était une bille de 1 cm, quel serait le diamètre de l’atome, en kilomètres ?','1 km','1 cm × 100 000 = 100 000 cm','100000 ÷ 100 = 1000'],
 ['Où se trouve presque toute la masse de l’atome ? Justifie avec les particules.','Dans le noyau','Un proton et un neutron ont chacun une masse d’environ 1 u. Un électron est environ 1 800 fois plus léger.']]},
{n:3,s:'Un modèle, est-ce vrai ?',t:'Un ami affirme : « Si les scientifiques changent de modèle, c’est qu’ils se trompaient et que la science ne vaut rien. »',a:[
 ['Réponds-lui en t’appuyant sur l’histoire du modèle atomique, de Dalton à Rutherford-Bohr.','Un modèle est une représentation qu’on améliore quand de nouvelles observations arrivent.','Dalton : une sphère indivisible, utile pour expliquer les réactions.','Thomson découvre l’électron : la sphère ne suffit plus.','Rutherford découvre le noyau ; Bohr ajoute les couches.','Chaque modèle garde ce qui marchait et explique plus de faits. Changer d’idée devant des preuves est une force de la science.']]}],
tableau:[
{n:1,s:'Lire sa position',t:'Un élément est dans la 3e période et dans la famille des halogènes (VII A).',a:[
 ['Combien a-t-il de couches et d’électrons de valence ? Quel est cet élément ?','3 couches, 7 électrons de valence : le chlore','Période = nombre de couches occupées. Groupe A = électrons de valence.'],
 ['Donne un élément qui a des propriétés chimiques semblables et explique pourquoi.','Le fluor ou le brome','Même famille, donc même nombre d’électrons de valence.']]},
{n:2,s:'L’enquête sur quatre substances',t:'W est brillante, malléable et conduit le courant. X est un gaz qui ne réagit avec rien. Y est un solide jaune, cassant, qui ne conduit pas. Z réagit violemment avec l’eau et se coupe au couteau.',a:[
 ['Classe chaque substance (métal, non-métal, famille si possible) et justifie.','W : métal ; X : gaz inerte ; Y : non-métal ; Z : métal alcalin','W a les trois propriétés des métaux.','X ne réagit pas : sa dernière couche est complète.','Y est cassant et isolant.','Z est un métal mou, très réactif avec l’eau.'],
 ['Quel test permettrait de confirmer que Z et l’eau produisent une base ?','Un papier tournesol rouge qui devient bleu','La réaction donne un hydroxyde et du dihydrogène.']]},
{n:2,s:'Des tendances à expliquer',a:[
 ['Le potassium réagit plus fort avec l’eau que le lithium. Explique avec les couches.','Son électron de valence est plus loin du noyau.','Le potassium a 4 couches, le lithium 2. Plus l’électron est loin, moins il est retenu et plus il est facile à perdre.'],
 ['Le rayon des atomes diminue de gauche à droite dans une période. Pourquoi ?','Le noyau attire plus fort les électrons.','Le nombre de protons augmente, mais les électrons s’ajoutent sur la même couche.']]},
{n:3,s:'Prédire comme Mendeleïev',t:'Mendeleïev a laissé des cases vides et prédit des éléments inconnus. Pour l’élément sous le silicium (masse 28,1) et au-dessus de l’étain (masse 118,7), il a utilisé les voisins.',a:[
 ['Estime sa masse avec la moyenne du silicium et de l’étain.','Environ 73,4','(28,1 + 118,7) ÷ 2 = 73,4'],
 ['L’élément réel, le germanium, a une masse de 72,6. Calcule l’écart en pourcentage, au dixième.','Environ 1,1 %','(73,4 − 72,6) ÷ 72,6 ≈ 0,011'],
 ['Pourquoi cette prédiction a-t-elle convaincu les savants ?','Une théorie qui prédit correctement un fait inconnu est solide.','Le germanium a été découvert après la prédiction, avec les propriétés annoncées.']]}],
ions:[
{n:1,s:'De l’atome à l’ion',t:'Pour chaque atome, trouve l’ion le plus probable et le nombre d’électrons qu’il lui reste.',a:[
 ['Calcium (Z = 20)','Ca²⁺ ; 18 électrons','2 électrons de valence : il les donne. // 20 − 2 = 18'],
 ['Soufre (Z = 16)','S²⁻ ; 18 électrons','6 électrons de valence : il en capte 2. // 16 + 2 = 18'],
 ['Aluminium (Z = 13)','Al³⁺ ; 10 électrons','13 − 3 = 10']]},
{n:2,s:'Écrire des formules',t:'Un composé ionique est neutre : les charges s’annulent.',a:[
 ['Calcium et chlore ; aluminium et oxygène ; sodium et soufre','CaCl₂ ; Al₂O₃ ; Na₂S','Ca²⁺ avec 2 Cl⁻. // 2 − 2 × 1 = 0','2 Al³⁺ avec 3 O²⁻. // 2 × 3 − 3 × 2 = 0','2 Na⁺ avec S²⁻.'],
 ['Écris la dissociation de CaCl₂ dans l’eau. Combien d’ions chaque unité libère-t-elle ?','CaCl₂ → Ca²⁺ + 2 Cl⁻ ; 3 ions','1 ion calcium et 2 ions chlorure.']]},
{n:2,s:'Qui conduit le courant ?',t:'On teste cinq béchers : eau distillée, eau salée, eau sucrée, sel solide, vinaigre dilué.',a:[
 ['Prédis lesquels laissent passer le courant et justifie.','L’eau salée et, plus faiblement, le vinaigre','Il faut des ions libres de se déplacer.','Le sucre se dissout sans former d’ions. Dans le sel solide, les ions sont fixes. L’eau distillée contient presque aucun ion.'],
 ['Décris un montage pour le vérifier, avec les variables à contrôler.','Pile, ampoule ou ampèremètre, deux électrodes et fils en série','On garde le même volume, la même température, la même distance entre les électrodes et la même pile.','On rince les électrodes à l’eau distillée entre deux essais.'],
 ['L’ampoule ne s’allume pas avec le vinaigre, mais un ampèremètre indique 5 mA. Explique.','Le vinaigre est un électrolyte faible.','Il contient peu d’ions : le courant existe, mais il est trop petit pour l’ampoule.']]},
{n:3,s:'La solution mystère',t:'Une solution incolore conduit le courant, laisse le papier tournesol bleu inchangé et fait passer le tournesol rouge au bleu. Une goutte dans du CuSO₄ forme un solide bleu, Cu(OH)₂.',a:[
 ['Est-ce un acide, une base ou un sel ? Nomme deux indices.','Une base','Elle bleuit le tournesol rouge et elle fournit des ions OH⁻ pour former Cu(OH)₂.'],
 ['Propose une formule possible et sa dissociation.','NaOH → Na⁺ + OH⁻','KOH est aussi accepté.'],
 ['Quel ion est commun à tous les acides ? Quelle différence observerais-tu avec HCl ?','H⁺ ; le tournesol bleu deviendrait rouge','La solution conduirait aussi le courant.']]}],
concentration:[
{n:1,s:'Trois façons de dire la même chose',t:'On dissout 15 g de sel dans l’eau pour obtenir 600 mL de solution.',a:[
 ['Calcule la concentration en g/L et en pourcentage masse/volume.','25 g/L ; 2,5 % m/V','15 ÷ 0,6 = 25 // 15 ÷ 600 × 100 = 2,5'],
 ['Quelle masse de sel y a-t-il dans 250 mL de cette solution ?','6,25 g','25 × 0,25 = 6,25'],
 ['Exprime cette concentration en ppm.','25 000 ppm','1 ppm = 1 mg/L. // 25 × 1000 = 25000']]},
{n:2,s:'Le plomb dans l’eau',t:'La norme québécoise pour l’eau potable est de 0,005 mg de plomb par litre. Une analyse trouve 0,003 mg dans un échantillon de 250 mL.',a:[
 ['L’eau respecte-t-elle la norme ?','Non : 0,012 mg/L','0,003 ÷ 0,25 = 0,012'],
 ['Par combien la norme est-elle dépassée ?','Elle est dépassée 2,4 fois.','0,012 ÷ 0,005 = 2,4'],
 ['Une personne boit 1,5 L par jour. Combien de milligrammes de plomb absorbe-t-elle en un an ?','6,57 mg','0,012 × 1,5 × 365 = 6,57']]},
{n:2,s:'Préparer une dilution',t:'Au laboratoire, on a une solution d’acide à 12 % V/V. Il faut 300 mL à 2 % V/V.',a:[
 ['Quel volume de solution concentrée faut-il prélever ?','50 mL','C₁V₁ = C₂V₂ // 2 × 300 ÷ 12 = 50'],
 ['Écris le protocole complet, avec les mesures de sécurité.','Prélever 50 mL, les verser dans de l’eau, compléter à 300 mL','Porter lunettes, gants et sarrau.','Mettre environ 200 mL d’eau distillée dans une fiole jaugée ou un cylindre.','Prélever 50 mL d’acide avec une pipette et les verser lentement dans l’eau, jamais l’inverse.','Compléter jusqu’à 300 mL, mélanger et étiqueter.']]},
{n:3,s:'Le lac acidifié',t:'Un lac a un pH de 7 en 1970 et de 5 aujourd’hui. Les jeunes truites meurent sous un pH de 5,5.',a:[
 ['Combien de fois le lac est-il plus acide ?','100 fois','Chaque unité de pH multiplie l’acidité par 10. // 10² = 100'],
 ['Un élève propose de verser de l’acide très dilué pour « équilibrer ». Corrige-le et propose une solution.','Il faut une base, par exemple de la chaux ou du calcaire.','Un acide, même dilué, ajoute des ions H⁺. Une base les neutralise.'],
 ['Que se passerait-il si on ajoutait trop de chaux ?','Le lac deviendrait basique, ce qui nuit aussi à la vie.','Il faut en ajouter peu à peu et mesurer le pH.'],
 ['Nomme la cause la plus probable de cette acidification.','Les pluies acides','Les oxydes de soufre et d’azote des industries et des véhicules réagissent avec l’eau de l’air.']]}],
reactions:[
{n:1,s:'Cinq équations à balancer',a:[
 ['N₂ + H₂ → NH₃','N₂ + 3 H₂ → 2 NH₃','Azote : 2 et 2. Hydrogène : 6 et 6.'],
 ['Al + O₂ → Al₂O₃','4 Al + 3 O₂ → 2 Al₂O₃','Oxygène : PPCM de 2 et 3, soit 6.'],
 ['C₃H₈ + O₂ → CO₂ + H₂O','C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O','Carbone, puis hydrogène, puis oxygène. // 3 × 2 + 4 = 10'],
 ['Fe₂O₃ + CO → Fe + CO₂','Fe₂O₃ + 3 CO → 2 Fe + 3 CO₂','Chaque CO prend 1 oxygène, et il y en a 3 à prendre.'],
 ['Ca(OH)₂ + HCl → CaCl₂ + H₂O','Ca(OH)₂ + 2 HCl → CaCl₂ + 2 H₂O','Chlore : 2 de chaque côté. Hydrogène : 4 de chaque côté.']]},
{n:2,s:'Le sac fermé',t:'On met 8,4 g de bicarbonate de soude et 60,0 g de vinaigre dans un sac bien fermé. Le sac gonfle.',a:[
 ['Quelle est la masse du contenu après la réaction ? Quelle loi le justifie ?','68,4 g ; loi de la conservation de la masse','8,4 + 60 = 68,4'],
 ['On refait l’expérience dans un bécher ouvert et on mesure 64,0 g. Que s’est-il passé ?','4,4 g de CO₂ se sont échappés.','68,4 − 64 = 4,4'],
 ['La loi est-elle fausse dans le bécher ouvert ?','Non','Le gaz a quitté le bécher, mais il existe toujours. La loi vaut pour un système fermé.']]},
{n:3,s:'Combien de molécules ?',t:'La combustion du méthane s’écrit CH₄ + 2 O₂ → CO₂ + 2 H₂O.',a:[
 ['On a 10 molécules de CH₄ et 14 molécules de O₂. Combien de molécules de CO₂ obtient-on ? Que reste-t-il ?','7 molécules de CO₂ ; il reste 3 molécules de CH₄','14 ÷ 2 = 7 // 10 − 7 = 3','Le dioxygène manque en premier.'],
 ['Dessine la situation avant et après, puis compte les atomes pour vérifier.','Avant et après : 10 C, 40 H, 28 O','Après : 3 CH₄, 7 CO₂ et 14 H₂O. // 3 + 7 = 10 // 3 × 4 + 14 × 2 = 40 // 7 × 2 + 14 = 28']]}],
transfo:[
{n:1,s:'Nommer et justifier',t:'Pour chaque situation, nomme la transformation et donne un indice.',a:[
 ['Un clou rouille ; une bougie brûle ; on verse du HCl dans du NaOH ; une feuille verte produit du sucre au soleil.','Oxydation ; combustion ; neutralisation ; photosynthèse','Rouille : combinaison lente avec le dioxygène.','Bougie : dégagement rapide de chaleur et de lumière.','Acide + base → sel + eau.','La plante utilise l’énergie lumineuse, le CO₂ et l’eau.']]},
{n:2,s:'Le triangle du feu',t:'Une poêle pleine d’huile s’enflamme sur la cuisinière.',a:[
 ['Nomme les trois éléments du triangle du feu dans cette situation.','Combustible : l’huile ; comburant : le dioxygène de l’air ; température d’ignition : la chaleur du rond','Les trois sont nécessaires en même temps.'],
 ['Explique pourquoi il faut mettre un couvercle, et jamais de l’eau.','Le couvercle prive le feu de dioxygène ; l’eau projette l’huile brûlante.','L’eau, plus dense, coule sous l’huile, se transforme aussitôt en vapeur et projette des gouttes en feu.'],
 ['Un foin humide entassé peut s’enflammer seul. De quelle combustion s’agit-il ?','Une combustion spontanée','La chaleur produite lentement s’accumule jusqu’à la température d’ignition.']]},
{n:2,s:'Photosynthèse et respiration en serre',t:'On mesure le CO₂ d’une serre fermée : 400 ppm à 6 h, 250 ppm à 14 h, 330 ppm à 22 h et 410 ppm à 5 h.',a:[
 ['Explique la baisse, puis la hausse.','Le jour, la photosynthèse consomme du CO₂ ; la nuit, il ne reste que la respiration.','Le jour, les deux ont lieu, mais la photosynthèse est plus rapide.'],
 ['Écris les deux équations balancées.','6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂, et l’inverse pour la respiration','La première absorbe de l’énergie lumineuse, la seconde libère de l’énergie.'],
 ['Un producteur ajoute du CO₂ le jour. Pourquoi ? Est-ce utile la nuit ?','Pour accélérer la photosynthèse ; inutile la nuit','Sans lumière, il n’y a pas de photosynthèse.']]},
{n:3,s:'Neutraliser un déversement',t:'Un camion répand 200 L d’acide chlorhydrique. On sait que 1 kg de soude caustique (NaOH) neutralise 9 L de cet acide.',a:[
 ['Combien de NaOH faut-il, au kilogramme supérieur ?','23 kg','200 ÷ 9 ≈ 22,2'],
 ['Écris l’équation et nomme les produits.','HCl + NaOH → NaCl + H₂O ; sel et eau','Le H⁺ de l’acide et le OH⁻ de la base forment l’eau.'],
 ['Les pompiers utilisent souvent du bicarbonate ou de la chaux plutôt que du NaOH. Propose une raison.','Le NaOH est corrosif : un excès serait dangereux.','Le bicarbonate est une base faible : un surplus cause peu de dommages.']]}],
statique:[
{n:1,s:'Expliquer trois phénomènes',a:[
 ['On frotte une règle de plastique avec de la laine et elle attire de petits papiers. Explique avec les électrons.','La règle gagne des électrons et devient négative ; elle attire les charges positives du papier.','Frottement : des électrons passent de la laine au plastique.','Près de la règle, les électrons du papier s’éloignent un peu : c’est l’induction. Le côté proche est positif.'],
 ['Pourquoi des cheveux frottés avec un ballon se dressent-ils ?','Ils ont tous la même charge et se repoussent.','Le ballon a pris des électrons aux cheveux, qui sont tous positifs.'],
 ['Pourquoi ces expériences marchent-elles mieux en hiver ?','L’air est sec.','L’humidité permet aux charges de s’échapper.']]},
{n:2,s:'Les sphères suspendues',t:'Quatre petites boules sont suspendues à des fils isolants. A repousse B. B attire C. C repousse D. D est positive.',a:[
 ['Trouve le signe de chaque charge.','A : négative ; B : négative ; C : positive ; D : positive','C repousse D, qui est positive : C est positive.','B attire C : B est négative, ou neutre. A repousse B : B est donc chargée, négative. A est négative aussi.'],
 ['Que se passe-t-il si A touche une boule neutre E, toute semblable ?','Les deux se partagent la charge négative, puis se repoussent.','C’est la charge par conduction.']]},
{n:3,s:'La loi de Coulomb (STE)',t:'Deux charges q₁ = 3 × 10⁻⁶ C et q₂ = 2 × 10⁻⁶ C sont à 0,30 m. On utilise F = k q₁q₂ ÷ r², avec k = 9 × 10⁹ N·m²/C².',a:[
 ['Calcule la force.','0,6 N','9 × 10⁹ × 3 × 10⁻⁶ × 2 × 10⁻⁶ ÷ 0,3² = 0,6','Mêmes signes : elles se repoussent.'],
 ['Que devient la force si la distance est doublée ? divisée par 3 ?','Divisée par 4 : 0,15 N ; multipliée par 9 : 5,4 N','0,6 ÷ 2² = 0,15 // 0,6 × 3² = 5,4'],
 ['À quelle distance la force serait-elle de 2,4 N ?','0,15 m','2,4 ÷ 0,6 = 4','4 fois plus forte : distance divisée par 2. // 0,3 ÷ 2 = 0,15']]}],
ohm:[
{n:1,s:'Trois calculs',a:[
 ['Un grille-pain de 12 Ω est branché sur 120 V. Quelle est l’intensité ?','10 A','120 ÷ 12 = 10'],
 ['Un courant de 0,25 A traverse une résistance de 36 Ω. Quelle est la tension ?','9 V','36 × 0,25 = 9'],
 ['Une ampoule laisse passer 150 mA sous 4,5 V. Quelle est sa résistance ?','30 Ω','4,5 ÷ 0,15 = 30']]},
{n:2,s:'Analyser des mesures',t:'On mesure une résistance inconnue : (2 V ; 0,05 A), (4 V ; 0,10 A), (6 V ; 0,15 A), (8 V ; 0,26 A), (10 V ; 0,25 A).',a:[
 ['Trace le graphique de U en fonction de I et trouve la résistance.','40 Ω','Le taux de variation donne R. // 2 ÷ 0,05 = 40 // 10 ÷ 0,25 = 40'],
 ['Une mesure est suspecte. Laquelle ? Que devrait-elle être ?','8 V : 0,20 A au lieu de 0,26 A','8 ÷ 40 = 0,2'],
 ['Place l’ampèremètre et le voltmètre dans le montage.','Ampèremètre en série, voltmètre en parallèle avec la résistance','L’ampèremètre doit être traversé par le courant. Le voltmètre compare deux points.']]},
{n:2,s:'Le fil trop long',t:'Un fil de rallonge de 10 m a une résistance de 0,8 Ω.',a:[
 ['Quelle est la résistance d’un fil identique de 25 m ?','2 Ω','La résistance est proportionnelle à la longueur. // 0,8 × 25 ÷ 10 = 2'],
 ['Un outil a besoin de 10 A. Quelle tension est perdue dans la rallonge de 25 m ?','20 V','2 × 10 = 20'],
 ['Que conseilles-tu ? Donne deux solutions.','Une rallonge plus courte ou un fil plus gros','Un fil de plus grand diamètre a une résistance plus faible.']]},
{n:3,s:'Quand la résistance n’est pas constante',t:'Une ampoule à filament laisse passer 0,20 A sous 2 V et 0,50 A sous 12 V.',a:[
 ['Calcule la résistance dans les deux cas.','10 Ω et 24 Ω','2 ÷ 0,2 = 10 // 12 ÷ 0,5 = 24'],
 ['Explique la différence.','Le filament chauffe, et sa résistance augmente avec la température.','Les particules du métal vibrent plus et gênent davantage le passage des électrons.'],
 ['Pourquoi les ampoules grillent-elles souvent au moment où on les allume ?','Le filament froid a une faible résistance : le courant de départ est très fort.','I = U ÷ R : plus R est petite, plus I est grande.']]}],
circuits:[
{n:1,s:'Série et parallèle',t:'Deux résistances de 6 Ω et 12 Ω sont branchées à une source de 36 V.',a:[
 ['En série : trouve la résistance équivalente, l’intensité et la tension aux bornes de chacune.','18 Ω ; 2 A ; 12 V et 24 V','6 + 12 = 18 // 36 ÷ 18 = 2 // 6 × 2 = 12 // 12 × 2 = 24'],
 ['En parallèle : trouve l’intensité dans chacune, l’intensité totale et la résistance équivalente.','6 A et 3 A ; 9 A ; 4 Ω','36 ÷ 6 = 6 // 36 ÷ 12 = 3 // 6 + 3 = 9 // 36 ÷ 9 = 4'],
 ['Compare les deux résistances équivalentes et explique.','18 Ω contre 4 Ω','En parallèle, le courant a deux chemins : il passe plus facilement.']]},
{n:2,s:'La guirlande',t:'Une guirlande a 20 ampoules identiques de 6 Ω branchées en série sur 120 V.',a:[
 ['Trouve l’intensité et la tension de chaque ampoule.','1 A ; 6 V','20 × 6 = 120 // 120 ÷ 120 = 1 // 120 ÷ 20 = 6'],
 ['Une ampoule grille. Que se passe-t-il ? Et si on la remplace par un simple fil ?','Tout s’éteint ; avec un fil, les autres brillent plus fort.','Résistance totale. // 19 × 6 = 114 // 120 ÷ 114 ≈ 1,05'],
 ['Pourquoi est-il dangereux d’en remplacer beaucoup par des fils ?','La résistance baisse, le courant augmente et les fils chauffent.','Avec 5 ampoules, on aurait 4 A. // 120 ÷ 30 = 4']]},
{n:3,s:'Un circuit mixte (STE)',t:'Une résistance R₁ = 4 Ω est en série avec un groupe formé de R₂ = 6 Ω et R₃ = 3 Ω en parallèle. La source est de 18 V.',i:'Remplace d’abord le groupe en parallèle par une seule résistance.',a:[
 ['Trouve la résistance équivalente et l’intensité totale.','6 Ω ; 3 A','{1/6} + {1/3} = {1/2}, donc 2 Ω. // 4 + 2 = 6 // 18 ÷ 6 = 3'],
 ['Trouve la tension et l’intensité de chaque résistance.','R₁ : 12 V, 3 A ; R₂ : 6 V, 1 A ; R₃ : 6 V, 2 A','4 × 3 = 12 // 18 − 12 = 6 // 6 ÷ 6 = 1 // 6 ÷ 3 = 2'],
 ['Vérifie avec les deux lois de Kirchhoff.','1 A + 2 A = 3 A ; 12 V + 6 V = 18 V','Au nœud, les courants qui entrent égalent ceux qui sortent. Dans une boucle, les tensions s’additionnent.']]},
{n:3,s:'La boîte noire',t:'Une boîte fermée a deux bornes. À l’intérieur, il y a deux résistances de 10 Ω et 15 Ω. Une pile de 12 V fait passer 2 A.',a:[
 ['Comment les résistances sont-elles branchées ? Prouve-le.','En parallèle','12 ÷ 2 = 6','En série, on aurait 25 Ω. En parallèle. // 10 × 15 ÷ (10 + 15) = 6'],
 ['Quelle intensité mesurerait-on si elles étaient en série ?','0,48 A','12 ÷ 25 = 0,48']]}],
puissance:[
{n:1,s:'La facture',t:'Une bouilloire de 1 500 W fonctionne 12 minutes par jour. L’électricité coûte 0,08 $ le kWh.',a:[
 ['Calcule l’énergie consommée en un jour, en kWh et en joules.','0,3 kWh ; 1 080 000 J','1,5 × 0,2 = 0,3 // 1500 × 720 = 1080000'],
 ['Combien coûte-t-elle en un an ?','8,76 $','0,3 × 365 × 0,08 = 8,76'],
 ['Quelle intensité la traverse sous 120 V ?','12,5 A','1500 ÷ 120 = 12,5']]},
{n:2,s:'Le rendement de la bouilloire',t:'La même bouilloire porte 1,5 L d’eau de 20 °C à 100 °C en 6 minutes. L’eau a une capacité thermique de 4,19 J/(g·°C).',a:[
 ['Calcule l’énergie reçue par l’eau.','502 800 J','1500 × 4,19 × 80 = 502800'],
 ['Calcule l’énergie consommée et le rendement, au dixième.','540 000 J ; 93,1 %','1500 × 360 = 540000 // 502800 ÷ 540000 ≈ 0,931'],
 ['Où va le reste de l’énergie ?','Dans la bouilloire elle-même et dans l’air','37200 = 540000 − 502800']]},
{n:2,s:'Changer les ampoules',t:'Une maison a 20 ampoules de 60 W allumées 4 h par jour. On les remplace par des DEL de 9 W à 5 $ chacune. Le kWh coûte 0,08 $.',a:[
 ['Calcule l’énergie économisée en un an.','1 489,2 kWh','60 − 9 = 51 // 20 × 51 × 4 × 365 ÷ 1000 = 1489,2'],
 ['En combien de mois l’achat est-il remboursé, au dixième ?','Environ 10,1 mois','1489,2 × 0,08 ≈ 119,14 // 20 × 5 ÷ 119,14 × 12 ≈ 10,1'],
 ['En hiver, l’économie réelle est plus faible si la maison est chauffée à l’électricité. Pourquoi ?','La chaleur perdue par les vieilles ampoules chauffait la maison.','Le chauffage doit maintenant fournir cette chaleur.']]},
{n:3,s:'Le disjoncteur',t:'Un circuit de cuisine de 120 V est protégé par un disjoncteur de 15 A.',a:[
 ['Peut-on faire fonctionner ensemble un micro-ondes de 1 000 W et un grille-pain de 900 W ?','Non','120 × 15 = 1800 // 1000 + 900 = 1900'],
 ['Quelle puissance maximale peut-on ajouter au micro-ondes ?','800 W','1800 − 1000 = 800'],
 ['Un bricoleur veut remplacer le disjoncteur par un de 30 A. Explique le danger.','Les fils, prévus pour 15 A, chaufferaient sans que rien ne coupe le courant : risque d’incendie.','Le disjoncteur protège les fils, pas les appareils.']]}],
magnetisme:[
{n:1,s:'La boussole et le fil',a:[
 ['Une boussole placée près d’un fil dévie quand on ferme le circuit. Qu’est-ce que cela prouve ?','Un courant électrique crée un champ magnétique.','C’est l’expérience d’Œrsted.'],
 ['Que se passe-t-il si on inverse les bornes de la pile ? Si on éloigne la boussole ?','Elle dévie dans l’autre sens ; elle dévie moins.','Le sens du champ dépend du sens du courant, et sa force diminue avec la distance.'],
 ['Énonce la règle de la main droite pour un fil droit (sens conventionnel).','Le pouce suit le courant ; les doigts s’enroulent dans le sens du champ.','Le courant conventionnel va de la borne positive à la borne négative.']]},
{n:2,s:'Régler un électroaimant',t:'Un électroaimant soulève 12 trombones avec 50 spires, un noyau de fer et 1 A. On suppose que la force est proportionnelle au nombre de spires et à l’intensité.',a:[
 ['Combien de trombones soulèverait-il avec 100 spires et 1,5 A ?','36','12 × 2 × 1,5 = 36'],
 ['On remplace le noyau de fer par du bois. Que prévois-tu ?','Il en soulève beaucoup moins.','Le bois n’est pas ferromagnétique : il ne renforce pas le champ.'],
 ['Planifie une expérience pour vérifier l’effet du nombre de spires.','On change seulement le nombre de spires et on compte les trombones, trois essais chaque fois.','Variables gardées constantes : intensité, noyau, type de fil, trombones.','On trace le nombre de trombones selon le nombre de spires.']]},
{n:3,s:'Analyser la sonnette',t:'Dans une sonnette, un électroaimant attire un marteau de fer qui frappe une cloche. En bougeant, le marteau ouvre le circuit.',a:[
 ['Explique pourquoi le marteau frappe plusieurs fois par seconde.','Le circuit s’ouvre et se ferme sans arrêt.','Circuit fermé : l’électroaimant attire le marteau, qui frappe la cloche.','Le mouvement ouvre le circuit : le champ disparaît et le ressort ramène le marteau.','Le circuit se referme et tout recommence.'],
 ['Pourquoi un aimant permanent ne conviendrait-il pas ?','On ne peut pas couper son champ.','Le marteau resterait collé.'],
 ['Nomme deux autres objets qui utilisent un électroaimant.','Par exemple une grue à ferraille et un haut-parleur','Aussi : moteur, serrure électrique, disjoncteur.']]}],
carbone:[
{n:1,s:'Suivre un atome de carbone',t:'Un atome de carbone est dans le CO₂ de l’air. Raconte son voyage jusqu’à ce qu’il revienne dans l’air, en passant par au moins quatre étapes.',l:8,a:[
 ['','Exemple : air, feuille, lièvre, sol, air','Photosynthèse : le CO₂ entre dans une feuille et devient du sucre.','Consommation : un lièvre mange la feuille.','Déchets ou mort : le carbone arrive dans le sol.','Décomposition et respiration des décomposeurs : le CO₂ retourne dans l’air.']]},
{n:2,s:'Le bilan du carbone',t:'Chaque année, en milliards de tonnes de carbone : la photosynthèse retire 120, la respiration et la décomposition rejettent 118,5, les océans absorbent 2 de plus qu’ils ne rejettent, et les activités humaines rejettent 10.',a:[
 ['De combien le carbone de l’air augmente-t-il par an ?','6,5 milliards de tonnes','118,5 + 10 − 120 − 2 = 6,5'],
 ['Quelle fraction des rejets humains reste dans l’air ?','65 %','6,5 ÷ 10 = 0,65'],
 ['Les échanges naturels sont beaucoup plus grands que les rejets humains. Pourquoi ces rejets comptent-ils quand même ?','Les échanges naturels s’équilibrent presque ; les rejets humains s’accumulent.','Ils viennent d’un réservoir qui dormait depuis des millions d’années : les combustibles fossiles.']]},
{n:2,s:'Le cycle de l’azote au champ',a:[
 ['L’air contient 78 % de diazote. Pourquoi les plantes manquent-elles souvent d’azote ?','Elles ne peuvent pas utiliser N₂ directement.','Des bactéries doivent le fixer : ammoniac, puis nitrites et nitrates (nitrification).'],
 ['Un agriculteur plante du trèfle une année sur trois. Explique cette pratique.','Les racines du trèfle portent des bactéries qui fixent l’azote.','Le sol s’enrichit et l’agriculteur utilise moins d’engrais.'],
 ['Un lac près du champ se couvre d’algues. Relie ce fait aux engrais, étape par étape.','C’est l’eutrophisation.','La pluie entraîne nitrates et phosphates vers le lac.','Les algues se multiplient, puis meurent.','Les décomposeurs consomment le dioxygène : les poissons manquent d’air.']]},
{n:3,s:'Compenser un vol',t:'Un vol Montréal-Paris aller-retour rejette environ 1,1 t de CO₂ par passager. Un arbre absorbe environ 20 kg de CO₂ par an.',a:[
 ['Combien d’arbres faut-il pour absorber cette quantité en un an ? en 25 ans ?','55 arbres ; 3 arbres','1100 ÷ 20 = 55 // 55 ÷ 25 = 2,2'],
 ['Donne deux limites de la compensation par les arbres.','L’arbre met des années à absorber le carbone, et il peut brûler ou être coupé.','Le CO₂ du vol, lui, est rejeté tout de suite. Réduire à la source reste plus sûr.']]}],
serre:[
{n:1,s:'Expliquer avec un schéma',t:'Fais un schéma du Soleil, de la Terre et de l’atmosphère.',l:8,a:[
 ['Explique l’effet de serre naturel en quatre étapes.','Sans lui, la Terre serait à environ −18 °C au lieu de 15 °C.','Le Soleil envoie surtout de la lumière visible.','Une partie est réfléchie ; le sol absorbe le reste et se réchauffe.','Le sol émet des rayons infrarouges.','Les gaz à effet de serre en absorbent une partie et la renvoient vers le sol.'],
 ['Quelle est la différence entre l’effet de serre et son renforcement ?','Le premier est naturel et utile ; le second vient de l’ajout de gaz par l’humain.','Plus de CO₂, de CH₄ et de N₂O retiennent plus de chaleur.']]},
{n:2,s:'Analyser la hausse du CO₂',t:'Concentration de CO₂ : 280 ppm en 1800, 317 ppm en 1960, 370 ppm en 2000 et 415 ppm en 2021.',a:[
 ['Calcule la hausse moyenne par an pour 1960-2000 et 2000-2021, au centième.','1,33 ppm et 2,14 ppm','(370 − 317) ÷ 40 ≈ 1,33 // (415 − 370) ÷ 21 ≈ 2,14'],
 ['La hausse accélère-t-elle ? De quel pourcentage la concentration a-t-elle augmenté depuis 1800 ?','Oui ; environ 48 %','(415 − 280) ÷ 280 ≈ 0,48'],
 ['Avec le rythme de 2000-2021, quand atteindrait-on 500 ppm ? Critique cette prévision.','Vers 2061','(500 − 415) ÷ 2,14 ≈ 39,7 // 2021 + 40 = 2061','Le rythme peut changer selon nos choix : la prévision est une prolongation, pas une certitude.']]},
{n:2,s:'Comparer des gaz',t:'Sur 100 ans, 1 kg de méthane réchauffe environ 28 fois plus que 1 kg de CO₂. Une vache rejette environ 100 kg de méthane par an.',a:[
 ['À combien de CO₂ cela correspond-il par an ?','2 800 kg','100 × 28 = 2800'],
 ['Une auto rejette 180 g de CO₂ par km. Quelle distance donne le même effet ?','Environ 15 556 km','2800 ÷ 0,18 ≈ 15556']]},
{n:3,s:'La banquise et les glaciers',a:[
 ['La banquise fond : le niveau de la mer monte-t-il ? Et si un glacier du Groenland fond ? Propose une expérience.','Banquise : presque pas ; glacier : oui','La banquise flotte et déplace déjà son poids d’eau.','Expérience : deux verres d’eau, un glaçon qui flotte dans l’un et un glaçon posé sur une pierre qui dépasse dans l’autre. On marque le niveau avant et après.'],
 ['Explique la boucle de l’albédo.','Moins de glace, donc plus de chaleur absorbée, donc encore moins de glace','La glace réfléchit la lumière. L’eau, plus sombre, l’absorbe et se réchauffe.']]}],
hydro:[
{n:1,s:'Le bassin versant',t:'Il tombe 30 mm de pluie sur un bassin versant de 12 km².',a:[
 ['Quel volume d’eau cela représente-t-il ?','360 000 m³','12 km² = 12 000 000 m² // 12000000 × 0,03 = 360000'],
 ['Le tiers s’infiltre dans le sol et le quart s’évapore. Combien rejoint la rivière ?','150 000 m³','360000 ÷ 3 = 120000 // 360000 ÷ 4 = 90000 // 360000 − 120000 − 90000 = 150000'],
 ['On remplace une forêt par un stationnement. Que devient la rivière pendant l’orage ? Explique.','Elle monte plus vite et plus haut.','L’asphalte empêche l’infiltration : presque toute l’eau ruisselle d’un coup.']]},
{n:2,s:'La circulation océanique',a:[
 ['Explique pourquoi l’eau de l’Atlantique Nord plonge en profondeur.','Elle est froide et salée, donc plus dense.','Le vent la refroidit. Quand l’eau gèle, le sel reste dans l’eau liquide.'],
 ['La fonte des glaces ajoute de l’eau douce à cet endroit. Quel effet cela pourrait-il avoir ?','La circulation pourrait ralentir et le climat de l’Europe changer.','L’eau moins salée est moins dense : elle plonge moins.'],
 ['Bordeaux et Halifax sont presque à la même latitude, mais Halifax a des hivers bien plus froids. Donne deux causes.','Les courants marins et les vents dominants','Le courant froid du Labrador longe la côte canadienne.','Les vents d’ouest apportent à Halifax l’air froid du continent, et à Bordeaux l’air doux de l’océan.']]},
{n:3,s:'L’énergie d’un barrage',t:'Une centrale fait tomber 200 m³ d’eau par seconde d’une hauteur de 50 m. L’énergie potentielle est E = mgh, avec g = 9,8 N/kg.',a:[
 ['Calcule la puissance disponible, en mégawatts.','98 MW','200 m³ d’eau ont une masse de 200 000 kg. // 200000 × 9,8 × 50 = 98000000'],
 ['Le rendement est de 90 %. Combien de maisons de 5 kW peut-elle alimenter ?','17 640','98000 × 0,9 = 88200 // 88200 ÷ 5 = 17640'],
 ['Nomme un avantage et deux inconvénients des grands barrages.','Énergie renouvelable avec peu de CO₂ ; territoires inondés, passage des poissons bloqué','Dans un réservoir neuf, la végétation noyée peut aussi libérer du méthane et du mercure.']]}],
energies:[
{n:1,s:'Classer et comparer',a:[
 ['Classe ces sources : vent, uranium, pétrole, Soleil, gaz naturel, eau, bois, chaleur de la Terre. Renouvelable ou non ?','Renouvelables : vent, Soleil, eau, bois, chaleur de la Terre ; non renouvelables : uranium, pétrole, gaz naturel','Renouvelable : la source se reconstitue à l’échelle d’une vie humaine. Le bois l’est si on replante.'],
 ['Explique la chaîne de transformation de l’énergie dans une centrale à charbon et dans une éolienne.','Charbon : chimique, thermique, mécanique, électrique ; éolienne : mécanique du vent, mécanique de rotation, électrique','Dans la centrale, l’eau devient de la vapeur qui fait tourner une turbine.']]},
{n:2,s:'Le choix du village',t:'Un village isolé du Nord consomme 2 GWh par an. Il hésite entre des génératrices au diesel, qui rejettent 0,8 kg de CO₂ par kWh, et des éoliennes de 500 kW qui produisent 30 % du temps à pleine puissance.',a:[
 ['Combien de tonnes de CO₂ le diesel rejette-t-il par an ?','1 600 t','2000000 × 0,8 = 1600000 // 1600000 ÷ 1000 = 1600'],
 ['Combien d’éoliennes faut-il au minimum ?','2','Énergie d’une éolienne par an. // 500 × 0,3 × 8760 = 1314000 // 2000000 ÷ 1314000 ≈ 1,52'],
 ['Pourquoi garder quand même une génératrice ? Que recommandes-tu ?','Le vent n’est pas constant.','Une solution mixte : éoliennes, batteries et diesel en secours. Il faut comparer les coûts, le climat et l’avis des habitants.']]},
{n:2,s:'Le sol en danger',a:[
 ['Décris les horizons O, A, B et C et leur rôle.','O : matière organique ; A : terre riche en humus ; B : minéraux accumulés ; C : fragments de la roche mère','Les racines se nourrissent surtout dans les horizons O et A.'],
 ['Une terre perd 2 mm de sol par an par érosion, et il s’en forme 0,1 mm. Combien de temps faut-il pour perdre les 20 cm de terre fertile ?','Environ 105 ans','2 − 0,1 = 1,9 // 200 ÷ 1,9 ≈ 105'],
 ['Propose trois moyens de protéger ce sol.','Cultures de couverture, haies contre le vent, rotation des cultures','On peut aussi labourer moins et suivre les courbes de niveau.']]},
{n:3,s:'Le pergélisol',a:[
 ['Explique comment la fonte du pergélisol peut accélérer le réchauffement.','Elle libère du CO₂ et du méthane.','La matière organique gelée se décompose quand elle dégèle. Les gaz renforcent l’effet de serre, ce qui fait fondre encore plus de sol gelé.'],
 ['Nomme deux conséquences pour les communautés du Nord.','Maisons et routes qui s’affaissent ; chemins de glace moins sûrs','Aussi : glissements de terrain, accès plus difficile à la chasse.']]}],
atmosphere:[
{n:1,s:'Haute et basse pression',a:[
 ['Compare un anticyclone et une dépression : pression, mouvement vertical de l’air, temps qu’il fait.','Anticyclone : haute pression, air qui descend, ciel dégagé ; dépression : basse pression, air qui monte, nuages et précipitations','L’air qui monte se refroidit : sa vapeur d’eau se condense.'],
 ['Dans l’hémisphère Nord, dans quel sens tournent les vents autour d’une dépression ? Pourquoi ?','Dans le sens contraire des aiguilles d’une montre','C’est l’effet de Coriolis, dû à la rotation de la Terre.']]},
{n:2,s:'La brise de mer',t:'Une journée d’été au bord de la mer : à 14 h, le sable est à 40 °C et l’eau à 20 °C.',a:[
 ['D’où souffle le vent l’après-midi ? Explique.','De la mer vers la terre','Le sable chauffe l’air, qui monte : basse pression sur la terre.','L’air plus frais de la mer prend sa place.'],
 ['Que se passe-t-il la nuit ?','Le vent s’inverse : de la terre vers la mer.','Le sable se refroidit plus vite que l’eau.'],
 ['Pourquoi l’eau change-t-elle de température plus lentement que le sable ?','Sa capacité thermique est beaucoup plus grande.','Il faut 4,19 J pour chauffer 1 g d’eau de 1 °C, et moins de 1 J pour le sable.']]},
{n:2,s:'La pression en montagne',t:'La pression est de 101 kPa au niveau de la mer et diminue de moitié environ tous les 5,5 km.',a:[
 ['Estime la pression à 5,5 km et à 11 km.','50,5 kPa et 25,25 kPa','101 ÷ 2 = 50,5 // 50,5 ÷ 2 = 25,25'],
 ['Un sac de croustilles gonfle en montagne. Explique avec le modèle particulaire.','L’air extérieur pousse moins ; le gaz du sac prend plus de place.','Il y a moins de collisions sur l’extérieur du sac.'],
 ['Pourquoi les alpinistes s’essoufflent-ils ?','Chaque inspiration contient moins de molécules de dioxygène.','Le pourcentage reste de 21 %, mais l’air est plus rare.']]},
{n:3,s:'Les marées et l’énergie',a:[
 ['Explique pourquoi il y a deux marées hautes par jour environ.','La Lune étire l’eau des deux côtés de la Terre, qui tourne sur elle-même.','Du côté de la Lune, l’attraction est plus forte. Du côté opposé, elle est plus faible : l’eau reste en arrière.'],
 ['À quels moments les marées sont-elles les plus fortes ?','À la pleine lune et à la nouvelle lune','Le Soleil, la Terre et la Lune sont alors alignés : leurs effets s’ajoutent.'],
 ['Donne un avantage de l’énergie des marées sur l’énergie du vent.','Elle est prévisible.','On connaît l’heure des marées des années à l’avance.']]}],
populations:[
{n:1,s:'Estimer deux populations',a:[
 ['Dans 8 carrés de 1 m², on compte 5, 3, 7, 4, 6, 2, 5 et 8 pissenlits. Estime leur nombre sur un terrain de 1 200 m².','6 000','(5 + 3 + 7 + 4 + 6 + 2 + 5 + 8) ÷ 8 = 5 // 5 × 1200 = 6000'],
 ['On marque 60 souris. Plus tard, sur 50 souris capturées, 12 sont marquées. Estime la population.','250','60 × 50 ÷ 12 = 250'],
 ['Pourquoi n’utilise-t-on pas les mêmes méthodes pour les deux ?','Les pissenlits ne bougent pas, les souris oui.','Méthode des parcelles pour les êtres immobiles, capture-recapture pour les animaux mobiles.']]},
{n:2,s:'Le bilan d’un troupeau',t:'Un troupeau de 800 caribous a, en un an, 160 naissances, 210 morts, 15 arrivées et 45 départs.',a:[
 ['Calcule la population à la fin de l’année et la variation en pourcentage.','720 ; −10 %','800 + 160 − 210 + 15 − 45 = 720 // 80 ÷ 800 = 0,1'],
 ['Si cela continue au même pourcentage, combien en reste-t-il après 3 ans, à l’unité près ?','583','800 × 0,9³ ≈ 583'],
 ['Nomme deux facteurs biotiques et deux abiotiques qui peuvent expliquer ce déclin.','Biotiques : loups, manque de lichen ; abiotiques : neige verglacée, chaleur','Biotique : lié au vivant. Abiotique : non vivant. Les routes et les coupes forestières jouent aussi un rôle.']]},
{n:2,s:'Proies et prédateurs',t:'Sur une île, on suit les lièvres (L) et les lynx (Y). An 0 : 2 000 L, 40 Y. An 3 : 6 000 L, 90 Y. An 5 : 3 000 L, 180 Y. An 7 : 1 000 L, 100 Y. An 10 : 2 100 L, 42 Y.',a:[
 ['Trace les deux courbes et décris le cycle.','Les lynx suivent les lièvres avec un retard.','Beaucoup de lièvres, donc plus de lynx, donc moins de lièvres, donc moins de lynx.','Le cycle dure environ 10 ans.'],
 ['Que se passerait-il si on éliminait tous les lynx ?','Les lièvres augmenteraient, puis manqueraient de nourriture.','La population dépasserait la capacité du milieu, puis chuterait. La végétation serait abîmée.']]},
{n:3,s:'Mesurer la biodiversité',t:'Forêt A : 50 érables, 48 bouleaux, 52 sapins. Forêt B : 140 érables, 5 bouleaux, 5 sapins.',a:[
 ['Compare la richesse en espèces et la répartition. Quelle forêt a la plus grande biodiversité ?','Même richesse (3 espèces) ; A est plus diversifiée.','Les espèces de A ont des effectifs semblables. Dans B, l’érable domine. // 140 ÷ 150 ≈ 0,93'],
 ['Une maladie tue tous les érables. Que reste-t-il de chaque forêt, en pourcentage ?','A : 66,7 % ; B : 6,7 %','100 ÷ 150 ≈ 0,667 // 10 ÷ 150 ≈ 0,067'],
 ['Que montre cet exemple ?','La biodiversité rend un écosystème plus résistant.','C’est aussi vrai pour les cultures : une seule espèce plantée partout est fragile.']]}],
dynamique:[
{n:1,s:'La pyramide d’énergie',t:'Dans une prairie, les plantes contiennent 50 000 kJ. À chaque niveau, environ 10 % de l’énergie passe au suivant.',a:[
 ['Calcule l’énergie disponible pour les sauterelles, les mésanges et les faucons.','5 000 kJ, 500 kJ et 50 kJ','50000 × 0,1 = 5000 // 5000 × 0,1 = 500 // 500 × 0,1 = 50'],
 ['Où vont les 90 % restants ?','Chaleur, mouvement, déchets et parties non mangées','La respiration cellulaire transforme une grande partie de l’énergie en chaleur.'],
 ['Pourquoi y a-t-il rarement plus de cinq niveaux ?','Il ne reste presque plus d’énergie.','50000 × 0,1⁵ = 0,5']]},
{n:2,s:'Le mercure qui monte',t:'Dans un lac, le plancton contient 0,01 ppm de mercure, les petits poissons 0,08 ppm, les perches 0,5 ppm et les brochets 1,2 ppm. La limite de consommation est de 0,5 ppm.',a:[
 ['Par combien la concentration est-elle multipliée du plancton au brochet ?','120 fois','1,2 ÷ 0,01 = 120'],
 ['Explique ce phénomène.','C’est la bioamplification.','Le mercure s’élimine très mal. Chaque prédateur mange beaucoup de proies et accumule leur mercure.'],
 ['Quel poisson conseiller à une famille de pêcheurs ? Pourquoi ?','Les petites espèces, bas dans la chaîne','La perche est à la limite et le brochet la dépasse 2,4 fois. // 1,2 ÷ 0,5 = 2,4']]},
{n:2,s:'Après le feu',a:[
 ['Une forêt brûle entièrement. Décris les étapes de son retour sur 100 ans.','Herbes, arbustes, arbres de lumière, puis arbres d’ombre','Premières années : herbes et bleuets profitent de la lumière et des cendres.','Ensuite : arbustes, puis bouleaux et peupliers.','Enfin : sapins et érables, qui poussent à l’ombre. C’est la succession écologique.'],
 ['Un feu est-il toujours une catastrophe pour l’écosystème ?','Non','Il libère des minéraux et ouvre les cônes du pin gris. Des feux trop fréquents empêchent toutefois la forêt de se refaire.']]},
{n:3,s:'L’empreinte écologique',t:'Une personne a une empreinte de 8,1 hectares globaux. La Terre offre 1,6 hectare global par personne.',a:[
 ['Combien de planètes faudrait-il si tout le monde vivait ainsi ?','Environ 5,1','8,1 ÷ 1,6 ≈ 5,06'],
 ['À quelle date de l’année cette personne aurait-elle utilisé sa part ?','Vers le 13 mars','365 ÷ 5,06 ≈ 72','Le 72e jour de l’année.'],
 ['Elle réduit de 40 % son transport (30 % de l’empreinte) et de 25 % son alimentation (25 % de l’empreinte). Quelle est sa nouvelle empreinte ?','Environ 6,6 hectares globaux','0,4 × 0,3 + 0,25 × 0,25 = 0,1825 // 8,1 × (1 − 0,1825) ≈ 6,62']]}],
mecanique:[
{n:1,s:'Roues dentées',t:'Un pignon moteur de 15 dents entraîne une roue de 45 dents. Le moteur tourne à 900 tours par minute.',a:[
 ['Trouve le rapport de vitesse et la vitesse de la grande roue.','3 ; 300 tours par minute','45 ÷ 15 = 3 // 900 ÷ 3 = 300'],
 ['Tourne-t-elle dans le même sens ? Comment garder le même sens ?','Non ; avec une roue intermédiaire ou une chaîne','Deux roues dentées qui se touchent tournent en sens contraires.'],
 ['Que gagne-t-on en ralentissant ?','Un couple plus grand','La force de rotation est multipliée par 3 environ.']]},
{n:2,s:'Le vélo',t:'Un vélo a un plateau de 42 dents, des pignons de 14, 21 et 28 dents et des roues de 2,1 m de tour.',a:[
 ['Quelle distance parcourt-on par tour de pédale avec chaque pignon ?','6,3 m ; 4,2 m ; 3,15 m','42 ÷ 14 × 2,1 = 6,3 // 42 ÷ 21 × 2,1 = 4,2 // 42 ÷ 28 × 2,1 = 3,15'],
 ['Lequel choisir pour une côte raide ? Justifie.','28 dents','On avance moins par tour, mais on force moins.'],
 ['À 80 tours de pédale par minute avec 14 dents, quelle est la vitesse en km/h ?','Environ 30,2 km/h','80 × 6,3 × 60 ÷ 1000 = 30,24']]},
{n:2,s:'Choisir un mécanisme',t:'Pour chaque besoin, choisis un système et justifie : bielle et manivelle, vis et écrou, came et tige-poussoir, pignon et crémaillère.',a:[
 ['Soulever lentement une auto avec un cric.','Vis et écrou','Grande force, et le système est irréversible : l’auto ne redescend pas seule.'],
 ['Transformer le va-et-vient d’un piston en rotation.','Bielle et manivelle','Ce système est réversible.'],
 ['Ouvrir une soupape de façon régulière.','Came et tige-poussoir','La forme de la came règle le moment et la durée de l’ouverture.'],
 ['Ouvrir une porte de garage coulissante avec un moteur.','Pignon et crémaillère','La rotation devient une translation, dans les deux sens.']]},
{n:3,s:'Un train de roues',t:'Un moteur à 1 200 tours par minute porte une roue A de 12 dents, qui entraîne B de 48 dents. Sur le même axe que B, une roue C de 10 dents entraîne D de 50 dents.',a:[
 ['Trouve la vitesse de D.','60 tours par minute','B. // 1200 × 12 ÷ 48 = 300','C tourne comme B. D. // 300 × 10 ÷ 50 = 60'],
 ['On veut 120 tours par minute en changeant seulement D. Combien de dents faut-il ?','25','300 × 10 ÷ 120 = 25'],
 ['Pourquoi utilise-t-on deux étages plutôt qu’une seule paire de roues ?','Une seule paire demanderait une roue énorme.','Rapport total. // 1200 ÷ 60 = 20 // 12 × 20 = 240']]}],
electrique:[
{n:1,s:'Tracer un schéma',t:'Une lampe de poche a deux piles, une ampoule et un interrupteur.',l:6,a:[
 ['Trace le schéma électrique et nomme la fonction de chaque composant.','Un seul circuit en série','Piles : alimentation. Fils : conduction. Interrupteur : commande. Ampoule : transformation de l’énergie électrique en lumière. Boîtier de plastique : isolation.'],
 ['Où ajouter un fusible, et pourquoi ?','En série, près de la pile','Il coupe tout le circuit si le courant est trop fort.']]},
{n:2,s:'Deux interrupteurs dans l’escalier',t:'On veut allumer ou éteindre la même lampe du bas et du haut d’un escalier.',a:[
 ['Pourquoi deux interrupteurs simples en série ne conviennent-ils pas ?','Si l’un est ouvert, l’autre ne peut rien allumer.','Les deux doivent être fermés en même temps.'],
 ['Décris le montage avec deux interrupteurs à deux directions (va-et-vient).','Deux fils relient les deux interrupteurs ; la lampe s’allume quand les deux touchent le même fil.','Changer n’importe lequel des deux inverse l’état de la lampe.']]},
{n:2,s:'Choisir les composants',t:'Une veilleuse doit s’allumer seule la nuit, être alimentée par une prise de 120 V et contenir une DEL de 3 V.',a:[
 ['Nomme un composant pour chaque besoin : abaisser la tension, laisser passer le courant dans un seul sens, limiter le courant, détecter la nuit.','Transformateur, diode, résistance, capteur de lumière','Le transistor peut servir à commander la DEL à partir du capteur.'],
 ['Le transformateur a 1 200 spires au primaire. Combien au secondaire pour obtenir 6 V ?','60','1200 × 6 ÷ 120 = 60'],
 ['La DEL demande 20 mA. Quelle résistance faut-il en série avec elle sous 6 V ?','150 Ω','(6 − 3) ÷ 0,02 = 150']]},
{n:3,s:'La panne',t:'Un grille-pain ne chauffe plus. On a un multimètre.',a:[
 ['Écris une démarche de dépannage en ordre, en toute sécurité.','Prise, cordon, interrupteur, éléments chauffants, soudures','Vérifier la prise avec un autre appareil, puis débrancher le grille-pain.','Mesurer la résistance du cordon : presque 0 Ω si le fil est bon.','Tester l’interrupteur en position fermée, puis chaque élément chauffant.','Une résistance infinie indique un fil coupé.'],
 ['L’élément doit avoir 16 Ω. Quelle puissance donne-t-il sous 120 V ?','900 W','120² ÷ 16 = 900'],
 ['On mesure 16 Ω partout, mais il fait sauter le disjoncteur. Que soupçonnes-tu ?','Un court-circuit ailleurs, par exemple un fil dénudé','Le courant prend un chemin presque sans résistance.']]}],
materiaux4:[
{n:1,s:'Les contraintes',t:'Pour chaque situation, nomme la contrainte principale.',a:[
 ['Le câble d’un ascenseur ; une tablette chargée de livres ; un pilier de pont ; une vis qu’on serre ; du papier coupé aux ciseaux','Traction ; flexion ; compression ; torsion ; cisaillement','Traction : on étire. Compression : on écrase. Torsion : on tord. Flexion : on plie. Cisaillement : deux forces opposées décalées.']]},
{n:2,s:'Lire un essai de traction',t:'Trois tiges identiques sont étirées. A s’allonge peu et casse net à 900 N. B s’allonge beaucoup et casse à 600 N. C s’allonge beaucoup et casse à 850 N.',a:[
 ['Décris chaque matériau avec les mots fragile, ductile, résistant.','A : résistant et fragile ; B : ductile, peu résistant ; C : ductile et résistant','Fragile : il casse sans se déformer. Ductile : il s’étire sans casser.'],
 ['Lequel choisir pour une pièce de carrosserie qui doit absorber un choc ?','C','Il absorbe de l’énergie en se déformant et supporte une grande force.'],
 ['Une tige supporte 850 N. On exige un facteur de sécurité de 4. Quelle charge peut-on y suspendre ?','212,5 N, soit environ 21,7 kg','850 ÷ 4 = 212,5 // 212,5 ÷ 9,8 ≈ 21,7']]},
{n:2,s:'Protéger de la dégradation',t:'Propose une protection pour chaque objet et explique son action.',a:[
 ['Une clôture d’acier ; une terrasse de bois ; une chaise de plastique au soleil ; un pot de céramique','Galvanisation ou peinture ; huile ou teinture ; ajout de pigments anti-UV ; éviter les chocs thermiques','Acier : on empêche le contact avec l’eau et le dioxygène.','Bois : on bloque l’humidité et les champignons.','Plastique : les pigments absorbent les rayons UV.','Céramique : elle se fissure si la température change brusquement.']]},
{n:3,s:'Le cahier des charges d’une gourde',t:'Une gourde doit être légère, résister aux chutes, ne pas donner de goût et garder l’eau froide 6 heures. On compare l’aluminium, l’acier inoxydable à double paroi, le verre et un plastique.',a:[
 ['Fais un tableau de décision et choisis. Justifie avec au moins trois propriétés.','L’acier inoxydable à double paroi','Il résiste aux chocs et à la corrosion, et le vide entre les parois isole.','Verre : fragile. Aluminium : léger, mais conducteur, et il lui faut un revêtement. Plastique : léger, mais il isole moins bien et peut garder des odeurs.','Son défaut : il est plus lourd et plus cher.'],
 ['Que faire de l’objet en fin de vie ? Compare deux matériaux.','L’acier et l’aluminium se recyclent presque sans fin.','Beaucoup de plastiques perdent en qualité à chaque recyclage.']]}],
mole:[
{n:1,s:'Masse molaire et moles',t:'H : 1 ; C : 12 ; N : 14 ; O : 16 ; Na : 23 ; Cl : 35,5 ; Ca : 40 (g/mol).',a:[
 ['Trouve la masse molaire de H₂O, de CaCO₃ et de C₆H₁₂O₆.','18, 100 et 180 g/mol','2 × 1 + 16 = 18 // 40 + 12 + 3 × 16 = 100 // 6 × 12 + 12 × 1 + 6 × 16 = 180'],
 ['Combien de moles y a-t-il dans 90 g d’eau ? Et de molécules ?','5 mol ; environ 3,01 × 10²⁴','90 ÷ 18 = 5 // 5 × 6,02 × 10²³ = 3,01 × 10²⁴'],
 ['Quelle est la masse de 0,25 mol de NaCl ?','14,625 g','0,25 × 58,5 = 14,625']]},
{n:2,s:'Brûler du propane',t:'C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O. Un barbecue brûle 220 g de propane.',a:[
 ['Combien de moles de propane cela fait-il ?','5 mol','3 × 12 + 8 = 44 // 220 ÷ 44 = 5'],
 ['Quelle masse de CO₂ est produite ?','660 g','5 × 3 = 15 // 15 × 44 = 660'],
 ['Quelle masse de O₂ est consommée ? Vérifie avec la conservation de la masse.','800 g ; 1 020 g des deux côtés','5 × 5 × 32 = 800','Eau. // 5 × 4 × 18 = 360 // 220 + 800 = 1020 // 660 + 360 = 1020']]},
{n:2,s:'Concentration molaire',a:[
 ['On dissout 8 g de NaOH (40 g/mol) dans 500 mL. Trouve la concentration en mol/L.','0,4 mol/L','8 ÷ 40 = 0,2 // 0,2 ÷ 0,5 = 0,4'],
 ['Quel volume de HCl à 0,25 mol/L neutralise 40 mL de cette solution ?','64 mL','HCl + NaOH → NaCl + H₂O : 1 mole pour 1 mole. // 0,4 × 40 ÷ 0,25 = 64']]},
{n:3,s:'Le comprimé antiacide',t:'Un comprimé contient 500 mg de CaCO₃ (100 g/mol). La réaction est CaCO₃ + 2 HCl → CaCl₂ + H₂O + CO₂. Le suc gastrique contient 0,10 mol/L de HCl.',a:[
 ['Quel volume de suc gastrique le comprimé neutralise-t-il ?','100 mL','0,5 ÷ 100 = 0,005 // 0,005 × 2 = 0,01 // 0,01 ÷ 0,1 = 0,1'],
 ['Quelle masse de CO₂ se forme ? Quel effet cela a-t-il ?','0,22 g ; un petit gaz','0,005 × 44 = 0,22'],
 ['On mélange 2 g de CaCO₃ et 100 mL de HCl à 0,20 mol/L. Quel réactif est en excès ? Combien en reste-t-il ?','CaCO₃ ; il en reste 1 g','CaCO₃. // 2 ÷ 100 = 0,02','HCl. // 0,1 × 0,2 = 0,02','0,02 mol de HCl utilise 0,01 mol de CaCO₃. // 0,02 − 0,01 = 0,01 // 0,01 × 100 = 1']]}],
chaleur4:[
{n:1,s:'Chaleur, travail, énergie',a:[
 ['Quelle énergie faut-il pour chauffer 800 g d’eau de 15 °C à 65 °C ? (c = 4,19 J/(g·°C))','167 600 J','800 × 4,19 × 50 = 167600'],
 ['Une grue soulève 250 kg à 12 m. Quel travail fait-elle ? (g = 9,8 N/kg)','29 400 J','250 × 9,8 × 12 = 29400'],
 ['Quelle est l’énergie cinétique d’un vélo de 80 kg à 18 km/h ?','1 000 J','18 ÷ 3,6 = 5 // 80 × 5² ÷ 2 = 1000']]},
{n:2,s:'Le métal inconnu',t:'Un bloc de 200 g à 100 °C est plongé dans 300 g d’eau à 20 °C. La température finale est de 24,6 °C.',a:[
 ['Calcule la chaleur gagnée par l’eau.','Environ 5 782 J','300 × 4,19 × 4,6 ≈ 5782'],
 ['Trouve la capacité thermique du métal, au centième, si aucune chaleur n’est perdue.','Environ 0,38 J/(g·°C)','5782 ÷ (200 × 75,4) ≈ 0,38'],
 ['Cuivre : 0,39 ; fer : 0,45 ; aluminium : 0,90. Quel est ce métal ? Pourquoi la valeur obtenue est-elle un peu basse ?','Le cuivre ; une partie de la chaleur part dans l’air et le récipient.','L’eau reçoit moins de chaleur que le métal n’en perd.']]},
{n:2,s:'Les montagnes russes',t:'Un wagon de 500 kg part, sans vitesse, d’une hauteur de 40 m. On néglige le frottement. g = 9,8 N/kg.',a:[
 ['Trouve sa vitesse au sol, au dixième.','28 m/s','mgh = {mv²/2} // √(2 × 9,8 × 40) = 28'],
 ['Quelle est sa vitesse au sommet d’une boucle de 25 m de haut, au dixième ?','Environ 17,1 m/s','√(2 × 9,8 × 15) ≈ 17,1'],
 ['Un wagon de 1 000 kg irait-il plus vite ?','Non','La masse se simplifie des deux côtés.'],
 ['En réalité, le wagon arrive au sol à 25 m/s. Quelle énergie le frottement a-t-il transformée en chaleur ?','39 750 J','500 × 9,8 × 40 = 196000 // 500 × 25² ÷ 2 = 156250 // 196000 − 156250 = 39750']]},
{n:3,s:'La force oblique',t:'On tire une luge sur 50 m avec une corde qui fait un angle de 30° avec le sol. La force est de 80 N et le frottement est de 45 N.',a:[
 ['Trouve la force efficace et son travail, à l’unité près.','Environ 69,3 N ; 3 464 J','80 × cos 30° ≈ 69,3 // 80 × cos 30° × 50 ≈ 3464'],
 ['Quelle énergie cinétique la luge gagne-t-elle ?','Environ 1 214 J','45 × 50 = 2250 // 3464 − 2250 = 1214'],
 ['La luge a une masse de 30 kg et part de l’arrêt. Quelle est sa vitesse finale, au dixième ?','9 m/s','√(2 × 1214 ÷ 30) ≈ 9']]}],
genetique:[
{n:1,s:'La grille de Punnett',t:'Chez le pois, la couleur jaune (J) domine le vert (j).',a:[
 ['On croise deux plants Jj. Donne les génotypes et les phénotypes, avec leurs probabilités.','{1/4} JJ, {1/2} Jj, {1/4} jj ; {3/4} jaunes, {1/4} verts','Chaque parent donne J ou j une fois sur deux.'],
 ['On obtient 320 pois. Combien de verts attend-on ? On en compte 74 : est-ce surprenant ?','80 ; non','320 ÷ 4 = 80','La probabilité donne une prévision, pas un résultat exact.']]},
{n:2,s:'Le croisement test',t:'On a un plant à pois jaunes dont on ignore le génotype.',a:[
 ['Avec quel plant faut-il le croiser pour le découvrir ? Explique les deux résultats possibles.','Avec un plant vert, jj','S’il est JJ, tous les descendants sont jaunes.','S’il est Jj, environ la moitié sont verts.'],
 ['Sur 6 descendants, tous sont jaunes. Peut-on être certain qu’il est JJ ?','Non','Avec Jj, la probabilité d’avoir 6 jaunes est ({1/2})⁶ = {1/64}, environ 1,6 %. C’est peu probable, mais possible.']]},
{n:2,s:'L’arbre généalogique',t:'Une maladie récessive (m) apparaît chez une fille. Ses deux parents sont en bonne santé. Elle a un frère en bonne santé.',a:[
 ['Trouve le génotype des parents et de la fille.','Mm, Mm et mm','La fille a reçu un m de chaque parent. Les parents ne sont pas malades, donc ils ont aussi M.'],
 ['Quelle est la probabilité que le frère soit porteur ?','{2/3}','Il n’est pas mm. Il reste MM, Mm et mM : 2 cas sur 3.'],
 ['Le frère a un enfant avec une femme porteuse. Quelle est la probabilité que l’enfant soit malade ?','{1/6}','Il faut que le frère soit porteur, puis que l’enfant soit mm. // {2/3} × {1/4} = {1/6}']]},
{n:3,s:'De l’ADN à la protéine',t:'Un brin d’ADN à transcrire est TAC GGA CTT ATT. Code : AUG = Met (début), CCU = Pro, GAA = Glu, UAA = fin.',a:[
 ['Écris l’ARN messager et la chaîne d’acides aminés.','AUG CCU GAA UAA ; Met-Pro-Glu','A donne U, T donne A, C donne G, G donne C.'],
 ['La 7e base, C, devient A. Quel est l’effet ?','GAA devient UAA : la protéine s’arrête trop tôt.','Il ne reste que Met-Pro.'],
 ['Une base est ajoutée après TAC. Pourquoi l’effet est-il souvent grave ?','Tous les groupes de trois bases qui suivent sont décalés.','Presque tous les acides aminés changent.']]}],
});
