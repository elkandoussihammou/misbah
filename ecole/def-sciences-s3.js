/* Sciences, 3e secondaire : problèmes et défis, à résoudre sur papier. Voir DEF dans moteur.js. Énoncés écrits pour Misbah. */
DEF('sciences-s3',{
cellule:[
{n:1,s:'La cellule comme une ville',t:'On compare la cellule à une ville : mairie, centrale électrique, douane, entrepôt.',a:[
 ['Associe chaque lieu à une partie de la cellule et explique ton choix.','Mairie : noyau ; centrale : mitochondrie ; douane : membrane cellulaire ; entrepôt : vacuole','Le noyau contient l’ADN et dirige. La mitochondrie libère l’énergie du glucose. La membrane contrôle les entrées et les sorties. La vacuole met en réserve.'],
 ['Donne une limite de cette comparaison.','Par exemple, une ville ne se divise pas en deux villes identiques.','Un modèle aide à comprendre, mais il ne montre pas tout.']]},
{n:2,s:'Des niveaux d’organisation',t:'Place dans l’ordre : estomac, cellule musculaire, système digestif, corps humain, tissu musculaire.',a:[
 ['Écris l’ordre du plus petit au plus grand et définis « tissu ».','Cellule, tissu, organe, système, organisme','Cellule musculaire, tissu musculaire, estomac, système digestif, corps humain.','Un tissu est un ensemble de cellules semblables qui font le même travail.'],
 ['Un neurone est long et ramifié, un globule rouge est petit et souple. Relie chaque forme à sa fonction.','Le neurone transmet des messages loin ; le globule rouge passe dans les capillaires.','La forme d’une cellule convient à son rôle.']]},
{n:2,s:'Le corps en chiffres',t:'Une cellule humaine moyenne a un diamètre de 0,02 mm.',a:[
 ['Combien de cellules alignées font 1 cm ?','500','10 ÷ 0,02 = 500'],
 ['Au microscope, avec un grossissement total de 400×, quelle est la taille de l’image ?','8 mm','0,02 × 400 = 8'],
 ['L’oculaire grossit 10×. Quel objectif utilise-t-on ?','40×','400 ÷ 10 = 40']]},
{n:3,s:'Une cellule géante ?',t:'On imagine une cellule en forme de cube. Compare une arête de 1 unité et une arête de 10 unités.',a:[
 ['Calcule l’aire et le volume de chaque cube, puis le rapport aire ÷ volume.','6 et 1, rapport 6 ; 600 et 1 000, rapport 0,6','6 × 1² = 6 // 6 × 10² = 600 // 10³ = 1000 // 600 ÷ 1000 = 0,6'],
 ['Explique pourquoi les cellules restent petites.','Une grande cellule n’a pas assez de membrane pour nourrir tout son volume.','Les échanges passent par la membrane. Dix fois plus grande, la cellule a dix fois moins de surface par unité de volume.']]}],
division:[
{n:1,s:'Mitose ou méiose ?',a:[
 ['Fais un tableau : but, nombre de divisions, nombre de cellules filles, nombre de chromosomes chez l’humain.','Mitose : croissance et réparation, 1, 2 cellules, 46 ; méiose : gamètes, 2, 4 cellules, 23','La méiose divise par 2 le nombre de chromosomes.'],
 ['Pourquoi les gamètes doivent-ils avoir 23 chromosomes ?','Pour que l’enfant en ait 46','23 + 23 = 46','Avec 46 dans chaque gamète, le nombre doublerait à chaque génération.']]},
{n:2,s:'Compter les cellules',t:'Une cellule se divise toutes les 20 heures.',a:[
 ['Combien de cellules obtient-on après 5 jours ?','64','5 × 24 ÷ 20 = 6 // 2⁶ = 64'],
 ['Après combien de jours dépasse-t-on 1 000 cellules, au dixième ?','Environ 8,3 jours','2⁹ = 512 // 2¹⁰ = 1024 // 10 × 20 ÷ 24 ≈ 8,3'],
 ['Chaque cellule a 46 chromosomes au départ. Combien chaque cellule fille en a-t-elle après 6 mitoses ?','46','L’ADN est copié avant chaque mitose.']]},
{n:2,s:'Le message de l’ADN',t:'Un brin d’ADN porte la suite ATTCGGAC.',a:[
 ['Écris le brin complémentaire.','TAAGCCTG','A va avec T, C va avec G.'],
 ['Un ADN contient 30 % d’adénine. Trouve le pourcentage des trois autres bases.','T 30 %, C 20 %, G 20 %','A = T et C = G. // 100 − 30 − 30 = 40 // 40 ÷ 2 = 20']]},
{n:3,s:'Pourquoi sommes-nous différents ?',a:[
 ['Deux sœurs ont les mêmes parents, mais ne se ressemblent pas tout à fait. Explique avec la méiose et la fécondation.','Chaque gamète reçoit un mélange différent de chromosomes, et la rencontre des gamètes se fait au hasard.','À la méiose, chaque paire se sépare au hasard. Des morceaux de chromosomes s’échangent aussi.'],
 ['Avec 23 paires, combien de sortes de gamètes le hasard peut-il former, sans compter les échanges ?','Plus de 8 millions','2²³ = 8388608'],
 ['Et les jumeaux identiques ?','Ils viennent d’un seul œuf fécondé qui s’est séparé en deux.','Leurs cellules ont été produites par mitose à partir du même zygote : même ADN.']]}],
reproduction:[
{n:1,s:'Les hormones de la puberté',a:[
 ['Nomme l’hormone principale produite par les testicules et les deux produites par les ovaires. Donne un effet de chacune.','Testostérone ; œstrogènes et progestérone','Testostérone : barbe, voix grave, spermatozoïdes.','Œstrogènes : développement des seins, épaississement de l’endomètre. Progestérone : maintien de l’endomètre.'],
 ['Quelle glande déclenche la puberté ?','L’hypophyse, avec la FSH et la LH','Ces hormones voyagent dans le sang jusqu’aux glandes sexuelles.']]},
{n:2,s:'Lire un cycle menstruel',t:'Une femme a un cycle régulier de 30 jours. Ses règles commencent le 4 mars. L’ovulation a lieu environ 14 jours avant les règles suivantes.',a:[
 ['Trouve la date des prochaines règles et celle de l’ovulation.','3 avril ; vers le 20 mars','4 mars + 30 jours = 3 avril, car mars a 31 jours.','3 avril − 14 jours = 20 mars.'],
 ['Que devient l’endomètre s’il n’y a pas de fécondation ? Pourquoi ?','Il se détache : ce sont les règles.','Le taux de progestérone et d’œstrogènes baisse à la fin du cycle.'],
 ['Pourquoi cette méthode de calcul est-elle peu fiable pour éviter une grossesse ?','L’ovulation peut varier, et les spermatozoïdes vivent plusieurs jours.','Le stress ou une maladie peut déplacer l’ovulation.']]},
{n:2,s:'La grossesse',a:[
 ['Place dans l’ordre : nidation, fécondation, fœtus, embryon, zygote. Précise où a lieu chaque étape.','Fécondation, zygote, nidation, embryon, fœtus','Fécondation : trompe de Fallope. Nidation : endomètre de l’utérus. Embryon jusqu’à 8 semaines, puis fœtus.'],
 ['Explique deux rôles du placenta et pourquoi l’alcool est dangereux pour le bébé.','Il apporte nutriments et dioxygène, et emporte les déchets.','L’alcool traverse le placenta et nuit au développement du cerveau.']]},
{n:3,s:'Comparer des moyens de contraception',t:'Efficacité dans la vie courante, sur 100 femmes pendant un an : condom 87, pilule 93, stérilet plus de 99.',a:[
 ['Dans un groupe de 1 000 femmes, combien de grossesses par an peut-on prévoir avec le condom et avec la pilule ?','130 et 70','1000 × 0,13 = 130 // 1000 × 0,07 = 70'],
 ['Pourquoi les médecins recommandent-ils quand même le condom ?','Il protège aussi des ITSS.','La pilule et le stérilet n’empêchent pas la transmission des infections.'],
 ['Pourquoi l’efficacité « dans la vie courante » est-elle plus basse que l’efficacité « parfaite » ?','À cause des oublis et des erreurs d’utilisation','En laboratoire ou avec un usage parfait, il n’y a pas d’oubli.']]}],
aliments:[
{n:1,s:'Lire une étiquette',t:'Une portion de céréales (55 g) contient 6 g de protéines, 38 g de glucides et 5 g de lipides. Protéines et glucides : 17 kJ/g ; lipides : 37 kJ/g.',a:[
 ['Calcule l’énergie de la portion.','933 kJ','(6 + 38) × 17 = 748 // 5 × 37 = 185 // 748 + 185 = 933'],
 ['Quel pourcentage de l’énergie vient des lipides, au dixième ?','19,8 %','185 ÷ 933 ≈ 0,198'],
 ['La somme des trois masses ne donne pas 55 g. Que contient le reste ?','Eau, fibres, minéraux et vitamines','55 − 6 − 38 − 5 = 6']]},
{n:2,s:'Brûler une collation',t:'Une barre de chocolat apporte 1 050 kJ. La marche dépense environ 1 000 kJ par heure et la course 2 800 kJ par heure.',a:[
 ['Combien de temps faut-il marcher pour dépenser cette énergie ? Et courir ?','63 min ; 22,5 min','1050 ÷ 1000 × 60 = 63 // 1050 ÷ 2800 × 60 = 22,5'],
 ['Même sans bouger, le corps dépense de l’énergie. À quoi sert-elle ?','Au métabolisme de base','Respirer, faire battre le cœur, garder 37 °C, faire fonctionner le cerveau.']]},
{n:2,s:'Un menu à corriger',t:'Menu d’une journée : céréales sucrées ; frites et boisson gazeuse ; pâtes au beurre et biscuit.',a:[
 ['Nomme trois manques et leurs conséquences possibles.','Peu de protéines, de fibres et de vitamines','Protéines : construction des tissus. Fibres : transit. Vitamine C et fer : fatigue et défenses affaiblies.'],
 ['Propose un menu amélioré avec des aliments simples et halal.','Par exemple : gruau, fruit et lait ; lentilles, riz et salade ; poulet, légumes et pain complet','Chaque repas a une source de protéines, un légume ou un fruit et un grain entier.']]},
{n:3,s:'Mesurer l’énergie d’une noix',t:'On brûle une noix de 0,5 g sous une éprouvette de 20 mL d’eau. L’eau passe de 22 °C à 58 °C. Il faut 4,19 J pour chauffer 1 g d’eau de 1 °C.',a:[
 ['Calcule l’énergie reçue par l’eau, puis l’énergie par gramme de noix, en kJ.','3 016,8 J ; environ 6 kJ/g','20 × 4,19 × 36 = 3016,8 // 3016,8 ÷ 0,5 ÷ 1000 ≈ 6,03'],
 ['L’étiquette indique 27 kJ/g. Explique l’écart.','La plus grande partie de la chaleur part dans l’air.','La noix peut aussi ne pas brûler complètement.'],
 ['Propose deux améliorations du montage.','Entourer l’éprouvette d’un écran isolant ; rapprocher la noix ; utiliser un couvercle','C’est le principe du calorimètre.']]}],
digestion:[
{n:1,s:'Le voyage d’un sandwich',t:'Un sandwich contient du pain, du poulet et du beurre.',l:8,a:[
 ['Pour chaque aliment, dis où commence sa digestion chimique, quelle enzyme agit et quel est le produit final.','Pain : bouche, glucose ; poulet : estomac, acides aminés ; beurre : intestin grêle, acides gras et glycérol','Amidon : amylase salivaire, puis intestin grêle.','Protéines : pepsine, dans le milieu acide de l’estomac.','Lipides : la bile les sépare en gouttelettes, puis la lipase agit.'],
 ['Où ces produits passent-ils dans le corps ?','À travers les villosités de l’intestin grêle, vers le sang et la lymphe','Glucose et acides aminés vont dans le sang, la plupart des lipides dans la lymphe.']]},
{n:2,s:'Une surface immense',t:'Un tube lisse de 6 m de long et de 3 cm de diamètre a une surface intérieure de π × d × L. Les replis et les villosités la multiplient par environ 60.',a:[
 ['Calcule la surface du tube lisse, puis la surface réelle, en m², au dixième.','Environ 0,6 m² ; 33,9 m²','π × 0,03 × 6 ≈ 0,565 // 0,565 × 60 = 33,9'],
 ['Pourquoi une si grande surface est-elle utile ?','Elle accélère l’absorption des nutriments.','Une maladie comme la maladie cœliaque aplatit les villosités : la personne absorbe mal et maigrit.']]},
{n:2,s:'L’expérience de l’amylase',t:'On met de l’amidon et de la salive dans quatre tubes : 5 °C, 37 °C, 37 °C sans salive, et salive bouillie à 37 °C. L’iode devient bleu-noir en présence d’amidon.',a:[
 ['Prédis la couleur de chaque tube après 20 minutes et explique.','Bleu-noir, sauf dans le tube à 37 °C avec salive','À 5 °C, l’enzyme est très lente.','Sans salive, rien ne transforme l’amidon : c’est le témoin.','L’ébullition détruit l’enzyme.'],
 ['À quoi sert le tube sans salive ?','À prouver que c’est bien la salive qui agit','Un témoin est identique, sauf pour le facteur étudié.']]},
{n:3,s:'Sans vésicule biliaire',t:'Un médecin enlève la vésicule biliaire d’un patient. Le foie continue à produire de la bile.',a:[
 ['La digestion des lipides est-elle impossible ? Explique et propose un conseil.','Non, mais elle est moins efficace pour un repas gras.','La bile coule en continu, sans réserve. Mieux vaut plusieurs petits repas peu gras.'],
 ['La bile contient-elle une enzyme ? Compare son action avec celle du savon.','Non : elle sépare les graisses en petites gouttes, comme le savon.','La surface augmente, et la lipase agit plus vite.']]}],
respiration:[
{n:1,s:'L’air qui entre et l’air qui sort',t:'Air inspiré : 21 % de O₂ et 0,04 % de CO₂. Air expiré : 16 % de O₂ et 4 % de CO₂.',a:[
 ['Une personne respire 15 fois par minute, 0,5 L à chaque fois. Combien de litres de O₂ utilise-t-elle par heure ?','22,5 L','15 × 0,5 × 60 = 450 // 450 × 0,05 = 22,5'],
 ['Par combien la quantité de CO₂ est-elle multipliée ?','Environ 100','4 ÷ 0,04 = 100'],
 ['Pourquoi peut-on faire le bouche-à-bouche avec de l’air expiré ?','Il contient encore 16 % de O₂.','16 ÷ 21 ≈ 0,76']]},
{n:2,s:'La mécanique du souffle',a:[
 ['Décris ce que font le diaphragme, les côtes, le volume et la pression pendant l’inspiration.','Le diaphragme descend, les côtes se soulèvent, le volume augmente, la pression diminue et l’air entre.','L’air va de la haute pression vers la basse pression.'],
 ['Une blessure laisse entrer de l’air entre les poumons et les côtes. Pourquoi le poumon s’affaisse-t-il ?','La différence de pression qui le gardait gonflé disparaît.','C’est un pneumothorax : il faut enlever cet air.']]},
{n:2,s:'Au cœur des alvéoles',a:[
 ['Explique par diffusion les échanges entre l’alvéole et le sang.','Le O₂ va de l’alvéole vers le sang, le CO₂ du sang vers l’alvéole.','Chaque gaz va d’où il est plus concentré vers où il l’est moins.'],
 ['Donne trois caractéristiques qui rendent ces échanges efficaces.','Très grande surface, paroi très mince, beaucoup de capillaires','La paroi est aussi humide, ce qui aide les gaz à passer.'],
 ['L’emphysème détruit la paroi des alvéoles. Quelle est la conséquence ?','La surface diminue et la personne manque de souffle.','La fumée du tabac en est la cause principale.']]},
{n:3,s:'Concevoir une expérience',t:'On veut savoir si l’exercice augmente la fréquence respiratoire.',l:9,a:[
 ['Écris une hypothèse, les variables, un protocole et un tableau de résultats vide.','Hypothèse : la fréquence augmente, car les muscles ont besoin de plus de O₂.','Variable indépendante : la durée de l’exercice (0, 1, 2 et 3 minutes de sauts). Variable dépendante : le nombre de respirations par minute.','Gardées constantes : la personne, le rythme, le lieu. Repos complet entre deux essais.','Trois essais par durée, puis la moyenne.'],
 ['Pourquoi vaut-il mieux tester plusieurs personnes ?','Une seule personne ne représente pas tout le monde.','L’âge, la forme physique et la santé changent les résultats.']]}],
circulation:[
{n:1,s:'Le trajet du sang',a:[
 ['Une goutte de sang est dans l’oreillette droite. Écris son trajet jusqu’à son retour au même endroit.','Oreillette droite, ventricule droit, artère pulmonaire, poumons, veines pulmonaires, oreillette gauche, ventricule gauche, aorte, organes, veines caves, oreillette droite','Petite circulation : cœur et poumons. Grande circulation : cœur et reste du corps.'],
 ['Où devient-elle riche en dioxygène ? Pourquoi la paroi du ventricule gauche est-elle plus épaisse ?','Dans les poumons ; il pousse le sang dans tout le corps.','Le ventricule droit envoie le sang seulement aux poumons, tout près.']]},
{n:2,s:'Le débit du cœur',t:'Au repos, un cœur bat 70 fois par minute et pousse 70 mL à chaque battement. À l’effort, il bat 160 fois et pousse 110 mL.',a:[
 ['Calcule le débit dans chaque cas, en litres par minute.','4,9 L/min et 17,6 L/min','70 × 70 ÷ 1000 = 4,9 // 160 × 110 ÷ 1000 = 17,6'],
 ['Une athlète a le même débit au repos avec 50 battements. Quel volume pousse-t-elle à chaque fois ?','98 mL','4900 ÷ 50 = 98'],
 ['Que peut-on dire de son cœur ?','Il est plus fort et plus économe.','L’entraînement augmente le volume poussé à chaque battement.']]},
{n:2,s:'Qui peut donner à qui ?',t:'Le sang O− peut être donné à tous. Une personne AB+ peut recevoir de tous.',a:[
 ['Une personne A+ a besoin de sang. Quels groupes peuvent lui en donner ?','A+, A−, O+ et O−','Elle ne doit pas recevoir l’antigène B. Comme elle est Rh positif, elle accepte + et −.'],
 ['Explique pourquoi donner du sang B à une personne A est dangereux.','Ses anticorps anti-B attaquent les globules reçus.','Les globules s’agglutinent et bloquent les vaisseaux.'],
 ['Sur 1 000 donneurs, 7 % sont O−. Combien de dons de O− de 450 mL cela fait-il, en litres ?','31,5 L','1000 × 0,07 = 70 // 70 × 0,45 = 31,5']]},
{n:3,s:'Le vaccin et les anticorps',t:'Taux d’anticorps d’une personne : 0 avant le vaccin, 20 après 2 semaines, 8 après 6 mois. Elle rencontre alors le vrai virus : 10 jours plus tard, le taux est de 300 et elle n’est presque pas malade.',a:[
 ['Explique ces chiffres.','Le vaccin a créé des cellules mémoire.','Premier contact : la réponse est lente et faible.','Deuxième contact : les cellules mémoire produisent vite beaucoup d’anticorps.'],
 ['Quelle est la différence entre l’immunité par vaccin et un sérum contenant des anticorps ?','Vaccin : immunité active et durable ; sérum : passive, rapide et temporaire','Avec le sérum, le corps n’apprend pas à fabriquer les anticorps.']]}],
excretion:[
{n:1,s:'Le néphron au travail',t:'Chaque jour, les reins filtrent 180 L de liquide et on produit 1,5 L d’urine.',a:[
 ['Quel pourcentage du liquide est réabsorbé, au dixième ?','99,2 %','(180 − 1,5) ÷ 180 ≈ 0,992'],
 ['Le corps contient environ 5 L de sang, dont 3 L de plasma. Combien de fois par jour le plasma est-il filtré ?','60 fois','180 ÷ 3 = 60'],
 ['Nomme deux substances réabsorbées et une substance éliminée.','Eau et glucose ; urée','Les sels minéraux sont en partie réabsorbés selon les besoins.']]},
{n:2,s:'L’analyse d’urine',t:'Une analyse montre du glucose dans l’urine d’une patiente. Une autre montre des protéines.',a:[
 ['À quoi chaque résultat peut-il faire penser ?','Glucose : diabète ; protéines : filtre du rein abîmé','Trop de glucose dans le sang : le rein ne peut pas tout reprendre.','Les protéines sont trop grosses pour traverser un filtre en bon état.'],
 ['Pourquoi ne peut-on pas poser un diagnostic avec ce seul test ?','Il faut confirmer avec d’autres analyses.','Un repas, un effort ou une infection peut changer un résultat.']]},
{n:3,s:'L’équilibre pendant un jeûne',t:'Pendant une journée de jeûne en été, une personne ne boit pas pendant 16 heures.',a:[
 ['Comment son corps limite-t-il les pertes d’eau ?','Le rein réabsorbe plus d’eau : l’urine est peu abondante et foncée.','Le cerveau détecte un sang plus concentré et libère une hormone qui agit sur le rein.'],
 ['Elle perd environ 60 mL par heure. Combien de litres doit-elle remplacer le soir et la nuit ?','0,96 L, en plus de ses besoins habituels','60 × 16 ÷ 1000 = 0,96'],
 ['Donne trois conseils pour bien s’hydrater entre la rupture du jeûne et l’aube, et dis qui doit demander un avis médical.','Boire un peu à la fois, manger des fruits et des soupes, limiter le sel et le café','Les personnes diabétiques, enceintes ou malades des reins doivent parler à un médecin avant de jeûner.']]}],
nerveux:[
{n:1,s:'Réflexe ou acte volontaire ?',a:[
 ['Décris le trajet du message quand on retire sa main d’une plaque chaude.','Récepteur de la peau, neurone sensitif, moelle épinière, neurone moteur, muscle','La moelle répond sans attendre le cerveau : c’est l’arc réflexe.'],
 ['Pourquoi sent-on la douleur après avoir retiré la main ?','Le message arrive au cerveau un peu plus tard.','Le trajet jusqu’au cerveau est plus long.']]},
{n:2,s:'Le temps de réaction',t:'Une règle tombe et un élève l’attrape. La distance de chute d, en mètres, donne le temps t = √(d ÷ 4,9), en secondes.',a:[
 ['Calcule t pour une chute de 19,6 cm.','0,2 s','√(0,196 ÷ 4,9) = 0,2'],
 ['Une auto roule à 90 km/h. Quelle distance parcourt-elle pendant ce temps ? Et pendant 1,2 s si le conducteur regarde son téléphone ?','5 m ; 30 m','90 ÷ 3,6 = 25 // 25 × 0,2 = 5 // 25 × 1,2 = 30'],
 ['Nomme trois facteurs qui allongent le temps de réaction.','Fatigue, alcool ou drogues, distraction','Ils ralentissent le traitement de l’information dans le cerveau.']]},
{n:3,s:'Localiser une lésion',t:'Trois patients ont eu un accident. A : il perd l’équilibre. B : il ne peut plus bouger ni sentir ses jambes, mais ses bras vont bien. C : il ne voit plus, alors que ses yeux sont intacts.',a:[
 ['Propose l’endroit de chaque lésion et justifie.','A : cervelet ; B : moelle épinière, au milieu du dos ; C : arrière du cerveau (aire visuelle)','Le cervelet coordonne l’équilibre.','Sous la blessure de la moelle, les messages ne passent plus.','L’œil envoie bien le message, mais le cerveau ne le traite pas.'],
 ['Pourquoi une blessure de la moelle au cou est-elle plus grave que dans le bas du dos ?','Tout ce qui est en dessous est touché : bras, respiration et jambes.','Le diaphragme est commandé par des nerfs du cou.']]}],
oeil:[
{n:1,s:'Corriger la vue',a:[
 ['Une élève voit bien de près, mais mal de loin. Quel est son défaut ? Où se forme l’image ? Quelle lentille faut-il ?','Myopie ; devant la rétine ; lentille divergente','L’œil est trop long ou fait trop converger la lumière. La lentille divergente recule l’image sur la rétine.'],
 ['Son grand-père doit éloigner son journal pour lire. Explique.','Presbytie : le cristallin est moins souple.','Il ne se bombe plus assez pour voir de près. Une lentille convergente aide.']]},
{n:2,s:'La loupe et le Soleil',t:'Une lentille convergente a une distance focale de 10 cm.',a:[
 ['Où faut-il placer une feuille pour enflammer un point avec la lumière du Soleil ? Pourquoi ?','À 10 cm','Les rayons du Soleil arrivent parallèles et se croisent au foyer.'],
 ['Calcule la vergence en dioptries (C = 1 ÷ f, avec f en mètres).','10 dioptries','1 ÷ 0,1 = 10'],
 ['Des lunettes ont une vergence de −2,5 dioptries. Quelle est la distance focale ? Quel défaut corrigent-elles ?','−0,4 m ; la myopie','1 ÷ (−2,5) = −0,4','Une vergence négative indique une lentille divergente.']]},
{n:3,s:'L’image dans l’œil',a:[
 ['Trace le trajet de deux rayons d’un arbre jusqu’à la rétine. Comment est l’image ?','Renversée et plus petite','Le rayon du haut arrive en bas de la rétine et l’inverse. Le cerveau interprète l’image à l’endroit.'],
 ['On entre dans une pièce sombre et on ne voit presque rien, puis on voit mieux. Explique deux mécanismes.','La pupille s’agrandit et les bâtonnets deviennent plus sensibles.','Les bâtonnets voient en faible lumière, sans couleur : la nuit, tout semble gris.']]}],
sens:[
{n:1,s:'Du son au cerveau',a:[
 ['Écris le trajet d’un son, du pavillon au cerveau.','Pavillon, conduit auditif, tympan, osselets, cochlée, nerf auditif, cerveau','Le tympan et les osselets vibrent. Dans la cochlée, des cellules ciliées transforment la vibration en message nerveux.'],
 ['Pourquoi a-t-on parfois des vertiges quand l’oreille interne est malade ?','Les canaux semi-circulaires servent à l’équilibre.','Ils envoient au cerveau de fausses informations sur les mouvements.']]},
{n:2,s:'Goûter sans odorat',t:'Un groupe goûte des morceaux de pomme et de poire, yeux fermés. Nez libre : 18 bonnes réponses sur 20. Nez bouché : 9 sur 20.',a:[
 ['Compare les résultats en pourcentage et conclus.','90 % contre 45 % ; l’odorat aide beaucoup à reconnaître les aliments.','18 ÷ 20 = 0,9 // 9 ÷ 20 = 0,45'],
 ['Que donnerait le hasard seul ? Que penser de 45 % ?','50 % : sans odorat, les gens devinent.','Il y a seulement deux réponses possibles.'],
 ['Nomme deux variables à contrôler.','La texture et la taille des morceaux','On peut aussi râper les fruits, pour que la texture ne donne pas d’indice.']]},
{n:3,s:'La carte du toucher',t:'Avec deux pointes, on mesure la plus petite distance à laquelle on sent deux points : 2 mm au bout du doigt, 40 mm dans le dos.',a:[
 ['Explique cette différence.','Le bout des doigts a beaucoup plus de récepteurs.','Les récepteurs sont plus serrés : deux points proches touchent deux récepteurs différents.'],
 ['Pourquoi le braille se lit-il avec les doigts ? Les points d’une lettre sont à 2,5 mm.','Le doigt peut les distinguer, car 2,5 mm > 2 mm.','Avec le dos de la main ou le bras, les points seraient confondus.'],
 ['Pourquoi oublie-t-on rapidement ses vêtements sur la peau ?','Les récepteurs s’adaptent à une stimulation constante.','Le cerveau garde son attention pour les changements.']]}],
muscles:[
{n:1,s:'Plier et étendre',a:[
 ['Explique le travail du biceps et du triceps quand on plie, puis étend le bras.','Ils sont antagonistes : l’un se contracte pendant que l’autre se relâche.','Un muscle peut seulement tirer, jamais pousser. Il en faut donc deux.'],
 ['Quelle est la différence entre un tendon et un ligament ?','Le tendon attache un muscle à un os ; le ligament relie deux os.','Une entorse touche les ligaments.']]},
{n:2,s:'Le bras est un levier',t:'Un poids de 40 N est dans la main, à 32 cm du coude. Le biceps s’attache à 4 cm du coude. À l’équilibre : force × distance est égal des deux côtés.',a:[
 ['Trouve la force du biceps.','320 N','40 × 32 ÷ 4 = 320'],
 ['Quel avantage y a-t-il à un système aussi peu économe en force ?','La main bouge vite et loin.','Quand le muscle raccourcit de 1 cm, la main se déplace de 8 cm. // 32 ÷ 4 = 8']]},
{n:3,s:'Dans l’espace',t:'Après 6 mois en apesanteur, un astronaute perd environ 1,5 % de masse osseuse par mois.',a:[
 ['Quel pourcentage a-t-il perdu en tout, au dixième (perte composée) ?','Environ 8,7 %','1 − 0,985⁶ ≈ 0,087'],
 ['Explique pourquoi, puis propose une prévention.','L’os se renouvelle selon l’effort qu’il subit.','Sans poids à porter, il se défait plus vite qu’il ne se refait. Exercice avec élastiques, calcium et vitamine D.'],
 ['Que nous apprend ce fait pour les personnes âgées ?','Marcher et porter des charges légères protège les os.','L’inactivité affaiblit les os sur Terre aussi.']]}],
masse:[
{n:1,s:'Trois calculs',a:[
 ['Un bloc de 351 g a un volume de 130 cm³. Trouve sa masse volumique et le métal : aluminium 2,7 ; fer 7,9 ; cuivre 8,9 g/cm³.','2,7 g/cm³ : aluminium','351 ÷ 130 = 2,7'],
 ['Quel est le volume de 1 kg de fer, au dixième ?','Environ 126,6 cm³','1000 ÷ 7,9 ≈ 126,6'],
 ['Quelle est la masse de 2 L d’huile (0,92 g/mL) ?','1,84 kg','2000 × 0,92 = 1840']]},
{n:2,s:'La couronne',t:'Une couronne pèse 965 g. Plongée dans l’eau, elle fait monter le niveau de 400 mL à 460 mL. Or : 19,3 g/cm³ ; argent : 10,5 g/cm³.',a:[
 ['Est-elle en or pur ?','Non : 16,1 g/cm³','460 − 400 = 60 // 965 ÷ 60 ≈ 16,1'],
 ['Quel volume aurait une couronne d’or pur de même masse ?','50 cm³','965 ÷ 19,3 = 50'],
 ['Si elle est faite d’or et d’argent, trouve la masse d’or, au gramme près.','Environ 735 g','x : volume d’or. // 19,3x + 10,5(60 − x) = 965 // 8,8x = 335 // 335 ÷ 8,8 ≈ 38,07','38,07 × 19,3 ≈ 734,7']]},
{n:3,s:'Identifier des liquides incolores',t:'Quatre bouteilles sans étiquette contiennent de l’eau, de l’eau salée, de l’éthanol et de l’eau oxygénée.',l:8,a:[
 ['Écris une démarche sûre pour les identifier avec des propriétés caractéristiques.','Masse volumique, point d’ébullition, test chimique ; jamais le goût','Mesurer la masse de 50 mL : l’éthanol donne environ 0,79 g/mL, l’eau 1,00, l’eau salée plus de 1,00.','Évaporer quelques gouttes : l’eau salée laisse un résidu.','Ajouter un peu de levure : l’eau oxygénée mousse et rallume un tison, car elle libère du O₂.','Lunettes, gants, aucune flamme près de l’éthanol.'],
 ['Pourquoi la masse seule n’est-elle pas une propriété caractéristique ?','Elle dépend de la quantité.','La masse volumique, elle, est la même pour 10 mL ou pour 1 L.']]}],
solutions:[
{n:1,s:'Concentrations',a:[
 ['On dissout 18 g de sucre dans 450 mL de solution. Trouve la concentration en g/L.','40 g/L','18 ÷ 0,45 = 40'],
 ['Quelle masse de sel faut-il pour 2,5 L à 9 g/L ?','22,5 g','9 × 2,5 = 22,5'],
 ['Quel volume d’une solution à 60 g/L contient 15 g ?','250 mL','15 ÷ 60 = 0,25']]},
{n:2,s:'Le jus trop sucré',t:'Un jus contient 110 g/L de sucre. On veut 1,5 L de boisson à 44 g/L.',a:[
 ['Quel volume de jus faut-il ? Combien d’eau ?','0,6 L de jus et 0,9 L d’eau','44 × 1,5 ÷ 110 = 0,6 // 1,5 − 0,6 = 0,9'],
 ['Un verre de 250 mL de jus pur contient combien de cubes de sucre de 4 g ?','Presque 7','110 × 0,25 = 27,5 // 27,5 ÷ 4 ≈ 6,9']]},
{n:3,s:'Évaporer puis diluer',t:'Un bécher contient 800 mL d’une solution à 25 g/L.',a:[
 ['On chauffe jusqu’à ce qu’il reste 500 mL. Quelle est la nouvelle concentration ?','40 g/L','25 × 0,8 = 20 // 20 ÷ 0,5 = 40'],
 ['On prélève 100 mL et on complète à 400 mL. Quelle est la concentration ?','10 g/L','40 × 100 ÷ 400 = 10'],
 ['La solubilité de ce sel est de 360 g/L. À quel volume la solution de départ commencerait-elle à former des cristaux, au mL près ?','Environ 56 mL','20 ÷ 360 ≈ 0,0556']]}],
transformations:[
{n:1,s:'Physique ou chimique ?',a:[
 ['Classe et justifie : glace qui fond, pain qui grille, sel qui se dissout, œuf qui cuit, verre qui casse, fruit qui pourrit.','Physiques : glace, sel, verre ; chimiques : pain, œuf, fruit','Chimique : une nouvelle substance apparaît (couleur, odeur, gaz).','Le sel dissous est toujours du sel : on le retrouve en évaporant l’eau.']]},
{n:2,s:'Conserver la masse',t:'On chauffe 24,3 g de magnésium dans l’air. Il se forme 40,3 g de poudre blanche.',a:[
 ['D’où vient la masse ajoutée ? Combien ?','Du dioxygène de l’air : 16 g','40,3 − 24,3 = 16'],
 ['Combien de poudre obtient-on avec 6 g de magnésium, au dixième ?','Environ 10 g','6 × 40,3 ÷ 24,3 ≈ 9,95'],
 ['On brûle 6 g de papier et il reste 0,5 g de cendre. La loi de conservation est-elle respectée ?','Oui','Des gaz, le CO₂ et la vapeur d’eau, sont partis dans l’air.']]},
{n:3,s:'La courbe de chauffage',t:'On chauffe un solide de façon régulière. Température : 20 °C à 0 min, 80 °C à 4 min, 80 °C à 10 min, 120 °C à 14 min.',a:[
 ['Trace la courbe. Que se passe-t-il entre 4 et 10 minutes ?','La fusion : la substance passe de solide à liquide à 80 °C.','La température reste constante, car l’énergie sert à séparer les particules.'],
 ['Calcule la vitesse de réchauffement du solide et du liquide.','15 °C/min et 10 °C/min','(80 − 20) ÷ 4 = 15 // (120 − 80) ÷ (14 − 10) = 10'],
 ['La substance est-elle pure ? Que verrait-on avec un mélange ?','Oui, probablement ; un mélange n’aurait pas de palier bien plat.','Une substance pure fond à une température précise.']]}],
ondes:[
{n:1,s:'Calculs d’ondes',t:'Vitesse du son dans l’air : 340 m/s.',a:[
 ['Un son a une fréquence de 850 Hz. Quelle est sa longueur d’onde ?','0,4 m','340 ÷ 850 = 0,4'],
 ['On voit un éclair et on entend le tonnerre 6 s plus tard. À quelle distance est l’orage ?','2 040 m','340 × 6 = 2040'],
 ['Une onde fait 45 oscillations en 9 s. Quelle est sa fréquence ?','5 Hz','45 ÷ 9 = 5']]},
{n:2,s:'Le sonar',t:'Un bateau envoie un ultrason vers le fond. L’écho revient après 0,8 s. Le son va à 1 500 m/s dans l’eau.',a:[
 ['Trouve la profondeur.','600 m','L’onde fait l’aller et le retour. // 1500 × 0,8 ÷ 2 = 600'],
 ['Un banc de poissons renvoie un écho après 0,3 s. À quelle hauteur du fond est-il ?','375 m','1500 × 0,3 ÷ 2 = 225 // 600 − 225 = 375'],
 ['Pourquoi le son va-t-il plus vite dans l’eau que dans l’air ?','Les particules y sont beaucoup plus proches.','La vibration se transmet plus rapidement de l’une à l’autre. Dans le vide, il n’y a pas de son.']]},
{n:3,s:'Les décibels',t:'Chaque hausse de 10 dB multiplie l’intensité du son par 10. Une conversation : 60 dB. Un concert : 100 dB.',a:[
 ['Combien de fois le concert est-il plus intense ?','10 000 fois','(100 − 60) ÷ 10 = 4 // 10⁴ = 10000'],
 ['La durée sûre est de 8 h à 85 dB et est divisée par 2 tous les 3 dB. Quelle durée est sûre à 100 dB ?','15 minutes','(100 − 85) ÷ 3 = 5 // 8 × 60 ÷ 2⁵ = 15'],
 ['Pourquoi une perte d’audition causée par le bruit ne se guérit-elle pas ?','Les cellules ciliées de la cochlée ne repoussent pas.','Il faut prévenir : bouchons, volume plus bas, pauses.']]}],
pression:[
{n:1,s:'Force et surface',t:'Pression = force ÷ aire.',a:[
 ['Une personne de 600 N se tient sur deux souliers de 150 cm² chacun. Trouve la pression en pascals.','20 000 Pa','300 cm² = 0,03 m² // 600 ÷ 0,03 = 20000'],
 ['Et avec des raquettes de 1 500 cm² chacune ?','2 000 Pa','600 ÷ 0,3 = 2000'],
 ['Explique pourquoi elle ne s’enfonce plus dans la neige.','La même force est répartie sur une surface 10 fois plus grande.','1500 ÷ 150 = 10']]},
{n:2,s:'Le gaz comprimé',t:'Une seringue fermée contient 60 mL d’air à 100 kPa. La température ne change pas : pression × volume reste constant.',a:[
 ['Trouve la pression à 40 mL, puis à 15 mL.','150 kPa et 400 kPa','100 × 60 ÷ 40 = 150 // 100 × 60 ÷ 15 = 400'],
 ['Explique avec le modèle particulaire.','Les particules frappent les parois plus souvent.','Même nombre de particules dans un plus petit espace.'],
 ['Pourquoi ne peut-on pas faire la même chose avec de l’eau ?','Un liquide est presque incompressible.','Ses particules se touchent déjà presque.']]},
{n:3,s:'La plongée',t:'La pression augmente de 100 kPa tous les 10 m de profondeur. À la surface, elle est de 100 kPa.',a:[
 ['Un ballon contient 6 L d’air à la surface. Quel est son volume à 20 m ?','2 L','100 + 2 × 100 = 300 // 100 × 6 ÷ 300 = 2'],
 ['Un plongeur remplit ses poumons (5 L) à 30 m et remonte en bloquant sa respiration. Quel volume l’air voudrait-il prendre à la surface ?','20 L','400 × 5 ÷ 100 = 20'],
 ['Quelle règle de sécurité en tires-tu ?','Ne jamais bloquer sa respiration en remontant, et remonter lentement','Les poumons pourraient se déchirer. Des bulles d’azote pourraient aussi se former dans le sang.']]}],
materiaux:[
{n:1,s:'Choisir un matériau',a:[
 ['Pour un casque de vélo, un câble électrique et une casserole, choisis les matériaux et justifie par une propriété.','Casque : mousse et plastique rigide ; câble : cuivre et gaine de plastique ; casserole : acier ou aluminium et manche de plastique','La mousse absorbe le choc. Le cuivre conduit l’électricité, la gaine isole. Le métal conduit la chaleur, le manche isole.'],
 ['Nomme la contrainte subie par la corde d’une balançoire et par son siège.','Traction ; flexion','La corde est étirée. Le siège plie sous le poids.']]},
{n:2,s:'Analyser une paire de ciseaux',a:[
 ['Décris la liaison entre les deux lames avec les quatre caractéristiques des liaisons.','Directe ou indirecte selon le modèle (vis : indirecte), démontable si c’est une vis, rigide, partielle','Partielle : les lames peuvent tourner l’une par rapport à l’autre.'],
 ['Pourquoi coupe-t-on mieux un carton près de l’axe ?','C’est un levier : plus la résistance est proche du pivot, plus la force est grande.','Force × distance reste égal des deux côtés du pivot.']]},
{n:3,s:'Concevoir un pont de papier',t:'Avec 5 feuilles et du ruban, on veut un pont de 25 cm de portée qui supporte 1 kg.',l:9,a:[
 ['Propose un dessin et explique les contraintes et les formes utiles.','Rouler ou plier le papier en tubes ou en accordéon','Une feuille plate fléchit. Un pli vertical résiste mieux à la flexion.','Le dessus travaille en compression, le dessous en traction. Des tubes en triangles répartissent la charge.'],
 ['Écris une façon juste de comparer deux ponts de masses différentes.','Charge maximale ÷ masse du pont','Un pont de 30 g qui porte 1 200 g a un rapport de 40. // 1200 ÷ 30 = 40']]}],
biotech:[
{n:1,s:'Des techniques à expliquer',a:[
 ['Explique la pasteurisation et la fermentation avec un exemple chacune.','Pasteurisation : chauffer le lait puis le refroidir vite ; fermentation : des bactéries changent le lait en yogourt.','La première détruit les microbes dangereux en gardant le goût. La deuxième utilise des micro-organismes utiles.'],
 ['Pourquoi un vaccin est-il préventif et non curatif ?','Il prépare le corps avant la maladie.','Il faut quelques semaines pour fabriquer les anticorps et les cellules mémoire.']]},
{n:2,s:'L’insuline par les bactéries',a:[
 ['Explique comment on fait produire de l’insuline humaine par une bactérie.','On place le gène humain dans l’ADN de la bactérie, qui se multiplie et fabrique l’insuline.','C’est la transformation génétique. On purifie ensuite l’insuline.'],
 ['Une bactérie se divise toutes les 30 minutes. Combien y en a-t-il après 12 heures à partir d’une seule ?','16 777 216','12 × 2 = 24 // 2²⁴ = 16777216'],
 ['Donne un avantage par rapport à l’ancienne insuline, tirée du porc.','Elle est identique à l’insuline humaine, sans produit animal.','Il y a moins d’allergies, la production est grande, et elle convient aux personnes qui évitent le porc.']]},
{n:3,s:'Un débat sur les OGM',t:'Une plante modifiée résiste à la sécheresse. Un village veut décider s’il la cultive.',l:9,a:[
 ['Présente deux arguments pour, deux contre et ta conclusion.','Pour : récoltes plus sûres, moins d’eau ; contre : semences à racheter, mélange avec les plantes voisines','Un bon argument donne un fait et une conséquence.','Conclusion possible : faire un essai sur une petite parcelle isolée, mesurer les récoltes et garder les semences locales.'],
 ['Quelles données faudrait-il demander avant de décider ?','Rendement avec et sans sécheresse, études sur la santé, coût, effets sur les insectes','Il faut vérifier qui a payé les études et si d’autres équipes les ont refaites.']]}],
});
