/* Quiz du Réveillon 2027 : culture générale en famille, chacun son niveau (enfant ou adulte), sur un seul téléphone.
   Ouvert depuis l'accueil ou par le lien malino.paceapp.fr/reveillon, sans compte.
   Défi du soir : 15 min de jeu le 31/12 (jusqu'au 1er janvier 6 h) = 1 mois de Malino+ (vérifié par la fonction SQL malino_reveillon). */
(function(){
// [question, bonne réponse, 3 mauvaises, le petit plus]
const ENF=[
['Combien de pattes a une araignée ?','8',['6','10','4'],'Les insectes, eux, en ont 6.'],
['Quel est le plus grand animal du monde ?','La baleine bleue',['L’éléphant','La girafe','Le requin blanc'],'Elle peut mesurer 30 mètres !'],
['Quelle est la capitale de la France ?','Paris',['Lyon','Marseille','Lille'],''],
['Combien y a-t-il de mois dans une année ?','12',['10','7','24'],''],
['Quel est le premier mois de l’année ?','Janvier',['Décembre','Mars','Septembre'],'Et il commence cette nuit !'],
['Quelle couleur fait-on avec du bleu et du jaune ?','Le vert',['Le violet','L’orange','Le marron'],''],
['Comment s’appelle notre planète ?','La Terre',['Mars','La Lune','Jupiter'],''],
['Quel animal fabrique le miel ?','L’abeille',['La mouche','La fourmi','Le papillon'],''],
['Combien y a-t-il de jours dans une semaine ?','7',['5','10','12'],''],
['Quel animal chante « cocorico » ?','Le coq',['Le canard','Le hibou','Le pigeon'],''],
['Où vivent les manchots empereurs ?','En Antarctique',['Dans le désert','Dans la jungle','À la ferme'],'C’est tout au sud de la Terre, et il y fait très froid.'],
['Combien de côtés a un triangle ?','3',['4','5','6'],''],
['Quel animal porte sa maison sur son dos ?','L’escargot',['Le lapin','Le hérisson','La grenouille'],''],
['En quelle saison beaucoup d’arbres perdent-ils leurs feuilles ?','En automne',['Au printemps','En été','Jamais'],''],
['Comment s’appelle le bébé de la vache ?','Le veau',['Le poulain','L’agneau','Le chaton'],''],
['Comment s’appelle le bébé de la brebis ?','L’agneau',['Le veau','Le chevreau','Le poussin'],''],
['Quelle étoile nous éclaire le jour ?','Le Soleil',['La Lune','Mars','Saturne'],'Le Soleil est bien une étoile !'],
['Combien as-tu de doigts sur tes deux mains ?','10',['5','8','20'],''],
['Quel animal court le plus vite ?','Le guépard',['Le cheval','La tortue','L’éléphant'],'Il peut dépasser 100 km/h.'],
['Que devient la chenille ?','Un papillon',['Une araignée','Un oiseau','Un escargot'],''],
['Avec quel légume fait-on des frites ?','La pomme de terre',['La carotte','La tomate','Le concombre'],''],
['Que dit-on à minuit, le 31 décembre ?','Bonne année !',['Bon appétit !','Bonne rentrée !','À tes souhaits !'],''],
['Quel animal vit dans le désert avec une bosse ?','Le dromadaire',['Le pingouin','Le kangourou','L’ours polaire'],'Le chameau de Bactriane, lui, en a deux.'],
['Que devient l’eau quand elle gèle ?','De la glace',['Du sable','De la vapeur','Du sel'],'Elle gèle à 0 degré.'],
['Quel animal a une trompe ?','L’éléphant',['Le lion','Le zèbre','Le singe'],''],
['Quel monument en fer trouve-t-on à Paris ?','La tour Eiffel',['La tour de Pise','Les pyramides','Big Ben'],''],
['Quelle couleur fait-on avec du rouge et du blanc ?','Le rose',['Le vert','Le bleu','Le noir'],''],
['Combien de roues a un vélo ?','2',['3','4','1'],''],
['Sur quel continent vivent les girafes sauvages ?','En Afrique',['En Europe','En Antarctique','En Océanie'],''],
['Quel animal a un très long cou ?','La girafe',['Le cochon','La vache','Le lapin'],''],
['Quel est le double de 6 ?','12',['8','10','16'],'6 + 6 = 12'],
['Comment dit-on « bonjour » en anglais ?','Hello',['Ciao','Hola','Goodbye'],''],
['Comment dit-on « merci » en arabe ?','Choukran',['Hello','Gracias','Ciao'],''],
['Comment dit-on « un » en arabe ?','Wahid',['Thalatha','Khamsa','Achara'],'Les trois autres veulent dire trois, cinq et dix.'],
['De quelle couleur est le panneau « STOP » ?','Rouge',['Bleu','Vert','Jaune'],''],
['Quel organe fait circuler le sang ?','Le cœur',['L’estomac','Le nez','Le genou'],''],
['Avec quoi sent-on les odeurs ?','Le nez',['Les oreilles','Les yeux','Les coudes'],''],
['Quel animal peut changer de couleur ?','Le caméléon',['Le chien','La poule','Le cheval'],''],
['Combien de couleurs a un feu tricolore ?','3',['2','4','5'],'« Tri » veut dire trois.'],
['Où l’oiseau pond-il souvent ses œufs ?','Dans un nid',['Dans un terrier','Dans une ruche','Dans une coquille'],''],
['Qui éteint les incendies ?','Les pompiers',['Les boulangers','Les facteurs','Les coiffeurs'],''],
['Quel jour vient après mercredi ?','Jeudi',['Mardi','Vendredi','Lundi'],''],
['Quelle lettre vient après le D ?','E',['C','F','B'],''],
['Quel animal vole mais n’est pas un oiseau ?','La chauve-souris',['La mouette','Le pigeon','L’aigle'],'C’est un mammifère.'],
['Quel dinosaure avait trois cornes ?','Le tricératops',['Le diplodocus','Le tyrannosaure','Le vélociraptor'],''],
['Combien y a-t-il d’heures dans une journée ?','24',['12','60','10'],'Le jour et la nuit ensemble.'],
['Qui se déguise en grand-mère dans Le Petit Chaperon rouge ?','Le loup',['Le renard','L’ours','Le chasseur'],''],
['Que commence-t-on souvent à perdre vers 6 ans ?','Ses dents de lait',['Ses cheveux','Ses ongles','Ses oreilles'],''],
['Quel goût a l’eau de mer ?','Salé',['Sucré','Acide','Aucun goût'],''],
['Avec quoi fait-on le beurre ?','Du lait',['De la farine','Des œufs','Du miel'],'Plus précisément avec la crème du lait.'],
['Quel animal noir et blanc mange du bambou ?','Le panda',['Le zèbre','La vache','Le manchot'],''],
['Combien y a-t-il de minutes dans une heure ?','60',['30','100','24'],''],
['Quel animal dort tout l’hiver ?','La marmotte',['La poule','Le cheval','Le chat'],'On dit qu’elle hiberne.'],
['En quelle année entre-t-on à minuit, le 31 décembre 2026 ?','2027',['2026','2028','2017'],''],
['Quel fruit jaune faut-il éplucher ?','La banane',['La fraise','La cerise','La myrtille'],''],
['Quel sport se joue avec une raquette ?','Le tennis',['Le football','Le judo','La natation'],''],
['Combien de pattes a une abeille ?','6',['4','8','2'],'Comme tous les insectes.'],
['Dans quel pays peut-on voir la pyramide de Khéops ?','En Égypte',['En Italie','Au Canada','En Suède'],''],
['Quel animal saute et porte son bébé dans une poche ?','Le kangourou',['Le lièvre','La grenouille','L’écureuil'],'Il vit en Australie.'],
['Que voit-on souvent quand il y a du soleil et de la pluie ?','Un arc-en-ciel',['Une étoile filante','De la neige','Un volcan'],''],
// islam
['Comment s’appelle le livre sacré des musulmans ?','Le Coran',['La Torah','Les Fables','L’Odyssée'],''],
['Combien de prières les musulmans font-ils chaque jour ?','5',['2','3','10'],'De l’aube jusqu’à la nuit.'],
['Pendant quel mois les musulmans jeûnent-ils ?','Ramadan',['Chaabane','Chawwal','Mouharram'],'Du lever du jour au coucher du soleil.'],
['Quelle fête marque la fin du Ramadan ?','L’Aïd el-Fitr',['L’Aïd el-Adha','Le Mawlid','Achoura'],''],
['Où les musulmans se retrouvent-ils pour prier ?','À la mosquée',['À la synagogue','À la mairie','À la bibliothèque'],''],
['Dans quelle ville se trouve la Kaaba ?','La Mecque',['Médine','Le Caire','Istanbul'],'En Arabie saoudite.'],
['Que veut dire « Salam alaykoum » ?','Que la paix soit sur vous',['Bon appétit à tous','Merci beaucoup','À demain'],'On répond : « Wa alaykoum salam ».'],
['Que dit un musulman avant de manger ?','Bismillah',['Aïd moubarak','Salam alaykoum','Ramadan moubarak'],'Cela veut dire « au nom de Dieu ».'],
['Qui est le dernier prophète de l’islam ?','Mohammed',['Moussa','Nouh','Ibrahim'],'Après son nom, les musulmans disent « paix et salut sur lui ».'],
['Quel prophète a construit une arche ?','Nouh (Noé)',['Moussa (Moïse)','Issa (Jésus)','Youssouf (Joseph)'],''],
['Quel prophète a été avalé par un très grand poisson ?','Younous (Jonas)',['Nouh (Noé)','Issa (Jésus)','Ibrahim (Abraham)'],''],
['Combien l’islam a-t-il de piliers ?','5',['3','7','12'],'La foi, la prière, l’aumône, le jeûne et le pèlerinage.'],
['Quel fruit mange-t-on souvent pour rompre le jeûne ?','La datte',['La fraise','La cerise','Le kiwi'],''],
['Comment s’appelle le repas pris avant l’aube pendant le Ramadan ?','Le souhour',['L’iftar','Le goûter','Le brunch'],'L’iftar, c’est le repas du soir.'],
['Quel compagnon du Prophète est connu comme le premier muezzin ?','Bilal',['Omar','Ali','Abou Bakr'],'Le muezzin appelle à la prière.'],
['Quel jour a lieu la grande prière de la semaine à la mosquée ?','Le vendredi',['Le lundi','Le mercredi','Le mardi'],''],
// actualité 2026
['Quel pays a gagné la Coupe du monde de football 2026 ?','L’Espagne',['L’Argentine','La France','Le Brésil'],'1-0 contre l’Argentine, après prolongation.'],
['Qui a marqué le plus de buts à la Coupe du monde 2026 ?','Kylian Mbappé',['Lionel Messi','Erling Haaland','Harry Kane'],'Il en a marqué 10.'],
['La Coupe du monde 2026 s’est jouée aux États-Unis, au Canada et dans quel autre pays ?','Le Mexique',['Le Brésil','Le Japon','Le Maroc'],''],
['Quel club a gagné la Ligue des champions de football en 2026 ?','Le Paris Saint-Germain',['Le Real Madrid','Le Bayern Munich','Le FC Barcelone'],'Pour la deuxième année de suite.'],
['Dans quel pays ont eu lieu les Jeux olympiques d’hiver 2026 ?','En Italie',['En France','En Chine','Au Canada'],'À Milan et à Cortina.'],
['Autour de quoi les astronautes d’Artemis II ont-ils voyagé en 2026 ?','La Lune',['Mars','Le Soleil','Jupiter'],''],
['Combien d’astronautes sont partis avec la mission Artemis II ?','4',['1','2','10'],'Trois Américains et un Canadien.'],
['Le 12 août 2026, la Lune a caché le Soleil. Comment appelle-t-on cela ?','Une éclipse',['Une comète','Une aurore','Une marée'],'On la regarde toujours avec des lunettes spéciales.'],
['Qui a gagné le Tour de France 2026 ?','Tadej Pogačar',['Remco Evenepoel','Paul Seixas','Jonas Vingegaard'],'C’est sa cinquième victoire.'],
['Quel sport pratique le champion Léon Marchand ?','La natation',['Le tennis','Le judo','Le ski'],''],
['Quel sport pratique le jeune Paul Seixas ?','Le cyclisme',['Le football','La natation','Le basket'],'Quatrième du Tour de France 2026, à 19 ans !'],
['Quelle équipe a gagné l’Euro féminin de handball en décembre 2026 ?','La France',['L’Allemagne','La Norvège','Le Danemark'],'28 à 18 en finale contre l’Allemagne.'],
// culture générale
['Combien de pattes a un chien ?','4',['2','6','8'],''],
['Comment s’appelle la maison des abeilles ?','La ruche',['La niche','Le terrier','L’étable'],''],
['Combien font 5 plus 4 ?','9',['8','10','7'],''],
['Quelle planète a de grands anneaux bien visibles ?','Saturne',['Mars','Vénus','La Terre'],''],
['Comment s’appelle le cri du chien ?','L’aboiement',['Le miaulement','Le hennissement','Le rugissement'],''],
['Comment s’appelle le bébé du cheval ?','Le poulain',['Le veau','L’agneau','Le chiot'],''],
['Combien y a-t-il de saisons en France ?','4',['2','3','6'],'Printemps, été, automne, hiver.'],
['Quelle saison vient après l’hiver ?','Le printemps',['L’été','L’automne','La rentrée'],''],
['Quelle est la capitale de l’Algérie ?','Alger',['Oran','Tunis','Rabat'],''],
['Quelle est la capitale de l’Espagne ?','Madrid',['Barcelone','Lisbonne','Rome'],''],
['Quelle est la capitale de l’Italie ?','Rome',['Milan','Venise','Athènes'],''],
['Quelle est la moitié de 20 ?','10',['5','12','40'],''],
['Qui fabrique le pain ?','Le boulanger',['Le boucher','Le coiffeur','Le plombier'],''],
['Qui soigne les animaux ?','Le vétérinaire',['Le dentiste','Le facteur','Le pilote'],''],
['Quel instrument a des touches noires et blanches ?','Le piano',['La flûte','Le tambour','La guitare'],''],
['Combien de lettres a l’alphabet français ?','26',['20','24','30'],''],
['Combien de lettres a l’alphabet arabe ?','28',['26','20','35'],'Il se lit de droite à gauche.'],
['De quelle couleur est une émeraude ?','Verte',['Rouge','Bleue','Jaune'],''],
['Quel est le plus grand oiseau du monde ?','L’autruche',['L’aigle','Le cygne','Le flamant rose'],'Elle ne vole pas, mais elle court très vite.'],
['Quel animal marin a huit bras ?','La pieuvre',['Le dauphin','La baleine','Le crabe'],''],
['Quel petit insecte est rouge avec des points noirs ?','La coccinelle',['La fourmi','Le moustique','La libellule'],''],
['Combien y a-t-il de centimètres dans un mètre ?','100',['10','50','1 000'],''],
['Quel pays a la forme d’une botte ?','L’Italie',['La Suisse','La France','L’Égypte'],''],
['Dans Cendrillon, que devient la citrouille ?','Un carrosse',['Un château','Un cheval','Une robe'],''],
['Quel arbre donne des olives ?','L’olivier',['Le pommier','Le sapin','Le palmier'],''],
['Combien de faces a un dé à jouer ?','6',['4','8','10'],''],
['Que mange surtout une vache ?','De l’herbe',['De la viande','Du poisson','Des fourmis'],''],
['Quelle est la forme d’un ballon de football ?','Une boule',['Un cube','Une pyramide','Un cylindre'],'En géométrie, on dit une sphère.'],
['Quel mot est le contraire de « rapide » ?','Lent',['Grand','Fort','Léger'],''],
['Avec quoi se brosse-t-on les dents ?','Une brosse à dents',['Un peigne','Une éponge','Une fourchette'],'Deux fois par jour, matin et soir.'],
['Que pond la poule ?','Un œuf',['Du lait','Du miel','De la laine'],''],
['Quel objet donne l’heure ?','Une montre',['Une règle','Une balance','Une boussole'],'La boussole, elle, indique le nord.']
];
const ADU=[
['Quelle est la capitale de l’Australie ?','Canberra',['Sydney','Melbourne','Perth'],''],
['Quel élément chimique a pour symbole Au ?','L’or',['L’argent','L’aluminium','Le cuivre'],'Du latin « aurum ».'],
['Qui a peint le plafond de la chapelle Sixtine ?','Michel-Ange',['Raphaël','Léonard de Vinci','Botticelli'],''],
['En quelle année le mur de Berlin est-il tombé ?','1989',['1991','1985','1979'],'Le 9 novembre 1989.'],
['Quel est le plus grand océan ?','Le Pacifique',['L’Atlantique','L’océan Indien','L’Arctique'],''],
['Quel élément chimique a pour symbole K ?','Le potassium',['Le krypton','Le calcium','Le phosphore'],'Du latin « kalium », lui-même tiré de l’arabe « al-qali ».'],
['Dans quel roman trouve-t-on Jean Valjean ?','Les Misérables',['Germinal','Le Père Goriot','Notre-Dame de Paris'],'De Victor Hugo, 1862.'],
['Quel est le plus haut sommet d’Afrique ?','Le Kilimandjaro',['Le mont Kenya','Le Toubkal','Le mont Cameroun'],'5 895 mètres, en Tanzanie.'],
['Combien d’os compte le corps d’un adulte ?','206',['186','256','312'],'Un bébé en a davantage : certains se soudent en grandissant.'],
['Quelle est la plus grande planète du système solaire ?','Jupiter',['Saturne','Neptune','Uranus'],''],
['Le mot « algèbre » vient du titre d’un livre. De quel savant ?','Al-Khwarizmi',['Ibn Battuta','Averroès','Ibn Khaldoun'],'Son nom a aussi donné le mot « algorithme ».'],
['Lequel de ces mots français vient de l’arabe ?','Sucre',['Table','Fenêtre','Pain'],'De « sukkar », passé par l’italien.'],
['Quelle est la capitale du Canada ?','Ottawa',['Toronto','Montréal','Vancouver'],''],
['Quel est le plus grand pays du monde par sa superficie ?','La Russie',['Le Canada','La Chine','Les États-Unis'],''],
['Qui fut le premier homme dans l’espace ?','Youri Gagarine',['Neil Armstrong','John Glenn','Alan Shepard'],'Le 12 avril 1961.'],
['En quelle année l’homme a-t-il marché sur la Lune pour la première fois ?','1969',['1965','1972','1959'],''],
['Quel pays a accueilli la Coupe du monde de football 2022 ?','Le Qatar',['La Russie','Le Brésil','L’Afrique du Sud'],''],
['Quelle est la capitale du Maroc ?','Rabat',['Casablanca','Marrakech','Fès'],''],
['Quelle est la capitale de la Turquie ?','Ankara',['Istanbul','Izmir','Antalya'],''],
['Quel est le plus grand désert chaud du monde ?','Le Sahara',['Le Gobi','Le Kalahari','Le désert d’Arabie'],''],
['Quel est le plus grand pays d’Afrique par sa superficie ?','L’Algérie',['L’Égypte','Le Nigeria','Le Mali'],'Environ 2,38 millions de km².'],
['Quel fleuve traverse Le Caire ?','Le Nil',['Le Congo','Le Niger','L’Euphrate'],''],
['Qui a découvert la pénicilline ?','Alexander Fleming',['Louis Pasteur','Robert Koch','Marie Curie'],'En 1928, en partie par hasard.'],
['Qui a reçu un prix Nobel de physique puis un prix Nobel de chimie ?','Marie Curie',['Albert Einstein','Niels Bohr','Irène Joliot-Curie'],'En 1903 et en 1911.'],
['En quelle année la Bastille a-t-elle été prise ?','1789',['1793','1776','1804'],''],
['Quelle est, environ, la vitesse de la lumière dans le vide ?','300 000 km/s',['30 000 km/s','3 000 km/s','3 millions de km/s'],''],
['Quel gaz est le plus présent dans l’air ?','L’azote',['L’oxygène','Le gaz carbonique','L’argon'],'Environ 78 %, contre 21 % d’oxygène.'],
['Dans quel musée se trouve La Joconde ?','Le Louvre',['Le musée d’Orsay','Le Prado','Les Offices'],''],
['Qui a écrit « L’Étranger » ?','Albert Camus',['Jean-Paul Sartre','André Malraux','Boris Vian'],'Le roman se passe à Alger.'],
['Quelle langue a le plus de locuteurs de naissance ?','Le mandarin',['L’anglais','L’espagnol','L’hindi'],''],
['Quelle est la monnaie du Japon ?','Le yen',['Le yuan','Le won','Le baht'],''],
['Combien de touches a un piano classique ?','88',['76','92','100'],'52 blanches et 36 noires.'],
['Quelle est la distance d’un marathon ?','42,195 km',['40 km','45,5 km','38,195 km'],''],
['Combien de joueurs par équipe sur un terrain de handball ?','7',['6','5','9'],'Gardien compris.'],
['Qui a écrit « Candide » ?','Voltaire',['Rousseau','Diderot','Montesquieu'],''],
['Dans quel pays se trouve la cité de Pétra ?','La Jordanie',['La Syrie','Le Liban','L’Égypte'],''],
['Dans quelle ville se trouve le palais de l’Alhambra ?','Grenade',['Séville','Cordoue','Tolède'],''],
['Quel grand voyageur est né à Tanger en 1304 ?','Ibn Battuta',['Marco Polo','Al-Idrissi','Avicenne'],''],
['Lequel de ces pays passe à la nouvelle année en premier ?','Les Kiribati',['Le Japon','L’Islande','Le Brésil'],'Une partie de l’archipel a 13 heures d’avance sur Paris en hiver.'],
['Quel roi de France a fixé le début de l’année au 1er janvier ?','Charles IX',['Louis XIV','François Ier','Henri IV'],'Par l’édit de Roussillon, en 1564.'],
['De quel dieu romain le mois de janvier tire-t-il son nom ?','Janus',['Jupiter','Junon','Mars'],'Le dieu à deux visages, tourné vers le passé et l’avenir.'],
['Quelle est la particularité du nombre 2027 ?','Il est premier',['Il est divisible par 3','Il est divisible par 7','C’est un carré parfait'],'Il n’est divisible que par 1 et par lui-même.'],
['Quel jour de la semaine tombe le 1er janvier 2027 ?','Un vendredi',['Un jeudi','Un samedi','Un lundi'],''],
['Quelle planète est surnommée la planète rouge ?','Mars',['Vénus','Mercure','Saturne'],''],
['Qui a composé « Les Quatre Saisons » ?','Vivaldi',['Mozart','Bach','Beethoven'],''],
['Qui a peint « Guernica » ?','Picasso',['Dalí','Miró','Goya'],'En 1937.'],
['Combien de cordes a un violon ?','4',['5','6','3'],''],
['Quel est l’os le plus long du corps humain ?','Le fémur',['Le tibia','L’humérus','Le radius'],''],
['Quelle est la capitale du Brésil ?','Brasília',['Rio de Janeiro','São Paulo','Salvador'],''],
['Quel détroit sépare l’Espagne du Maroc ?','Gibraltar',['Le Bosphore','Ormuz','Messine'],'Le nom vient de l’arabe « Djebel Tariq », la montagne de Tariq.'],
['Qui a mis au point l’imprimerie à caractères mobiles en Europe ?','Gutenberg',['Galilée','Copernic','Érasme'],'Vers 1450.'],
['Dans quel recueil Shéhérazade raconte-t-elle des histoires ?','Les Mille et Une Nuits',['Les Fables','Le Décaméron','L’Odyssée'],''],
['Quel est le pH de l’eau pure à 25 °C ?','7',['0','5','10'],'Ni acide, ni basique.'],
['Dans quel pays se trouve la ville de Tombouctou ?','Le Mali',['Le Niger','Le Tchad','Le Sénégal'],''],
['Quelle reine d’Égypte s’est alliée à Jules César puis à Marc Antoine ?','Cléopâtre VII',['Néfertiti','Hatchepsout','Néfertari'],''],
['Quel est le nom courant de H₂O₂ en solution ?','L’eau oxygénée',['L’eau de Javel','L’eau distillée','L’ammoniaque'],''],
['Combien de zéros faut-il pour écrire un milliard ?','9',['6','8','12'],''],
['Dans quelle ville se trouve la tour Burj Khalifa ?','Dubaï',['Abou Dhabi','Doha','Riyad'],'Elle mesure 828 mètres.'],
['Quelle est la capitale de la Nouvelle-Zélande ?','Wellington',['Auckland','Christchurch','Dunedin'],''],
['Qui a écrit « Le Petit Prince » ?','Antoine de Saint-Exupéry',['Jules Verne','Marcel Pagnol','Jacques Prévert'],''],
// islam
['Combien de sourates compte le Coran ?','114',['99','100','124'],''],
['Quelle est la première sourate du Coran ?','Al-Fatiha',['Al-Baqara','Al-Ikhlas','An-Nas'],'« L’Ouverture » : elle est récitée dans chaque prière.'],
['Quelle est la plus longue sourate du Coran ?','Al-Baqara',['An-Nisa','Yassine','Al-Kahf'],'286 versets.'],
['Vers quelle ville le Prophète a-t-il émigré lors de l’Hégire ?','Médine',['La Mecque','Jérusalem','Damas'],'En 622 : c’est le point de départ du calendrier musulman.'],
['Qui est devenu calife en 632, après la mort du Prophète ?','Abou Bakr',['Omar','Othman','Ali'],''],
['Comment s’appelait la première épouse du Prophète ?','Khadija',['Aïcha','Hafsa','Fatima'],'C’était une commerçante de La Mecque.'],
['Comment s’appelle l’aumône obligatoire, un des piliers de l’islam ?','La zakat',['La chahada','Le hajj','Le wudu'],''],
['Sur quel astre se règle le calendrier musulman ?','La Lune',['Le Soleil','Vénus','L’étoile Polaire'],'Le Ramadan avance donc d’environ 11 jours chaque année.'],
['Combien de tours fait-on autour de la Kaaba pendant le pèlerinage ?','7',['3','5','10'],'Cela s’appelle le tawaf.'],
['Dans quelle ville se trouve la mosquée Al-Aqsa ?','Jérusalem',['Médine','Damas','Bagdad'],''],
['Comment appelle-t-on la direction de la prière ?','La qibla',['Le minbar','Le mihrab','La fitra'],'Elle indique la Kaaba, à La Mecque.'],
['Dans quelle grotte le Coran a-t-il commencé à être révélé ?','Hira',['Thawr','Lascaux','Qumrân'],'Près de La Mecque.'],
['Quel prophète est au cœur de l’Aïd el-Adha ?','Ibrahim (Abraham)',['Younous (Jonas)','Nouh (Noé)','Souleymane (Salomon)'],''],
['Quelle femme donne son nom à la sourate 19 du Coran ?','Maryam (Marie)',['Khadija','Assia','Aïcha'],''],
['Pendant quel mois se trouve la Nuit du Destin ?','Ramadan',['Rajab','Chaabane','Mouharram'],'Laylat al-Qadr, dans les dix dernières nuits.'],
['En quelle année du calendrier musulman est-on le 31 décembre 2026 ?','1448',['1426','1440','1462'],''],
['Comment appelle-t-on une personne qui connaît tout le Coran par cœur ?','Un hafiz',['Un muezzin','Un calife','Un cadi'],''],
['Dans quelle ville se trouve la mosquée-université Al Quaraouiyine ?','Fès',['Tunis','Le Caire','Kairouan'],'La tradition attribue sa fondation, en 859, à Fatima al-Fihri.'],
// actualité 2026
['Qui a reçu le Ballon d’or masculin 2026 ?','Harry Kane',['Kylian Mbappé','Lamine Yamal','Ousmane Dembélé'],'Le premier Anglais depuis 2001.'],
['Qui a marqué le but de la victoire en finale de la Coupe du monde 2026 ?','Ferran Torres',['Lamine Yamal','Lionel Messi','Rodri'],'À la 106e minute.'],
['Combien de médailles la France a-t-elle gagnées aux Jeux d’hiver 2026 ?','23',['8','15','31'],'Dont 8 en or : un record.'],
['De quel pays vient Navi Pillay, prix Nobel de la paix 2026 ?','L’Afrique du Sud',['L’Inde','Le Canada','Le Kenya'],'Elle est juriste.'],
['Qui a reçu le prix Nobel de littérature 2026 ?','Anne Carson',['Margaret Atwood','Annie Ernaux','Haruki Murakami'],'Une poétesse canadienne.'],
['Quel film a gagné la Palme d’or à Cannes en 2026 ?','Fjord',['Minotaure','Anatomie d’une chute','Un simple accident'],'De Cristian Mungiu.'],
['Qui dirige l’ONU par intérim à partir du 1er janvier 2027 ?','Catherine Pollard',['Rebeca Grynspan','Michelle Bachelet','Rafael Grossi'],'Elle vient du Guyana et remplace António Guterres.'],
['De quel pays vient Jeremy Hansen, astronaute d’Artemis II ?','Le Canada',['L’Australie','Le Danemark','Le Royaume-Uni'],'Le premier non-Américain à voyager autour de la Lune.'],
['Quel monument est devenu l’église la plus haute du monde en 2026 ?','La Sagrada Família',['Notre-Dame de Paris','La cathédrale de Cologne','Saint-Pierre de Rome'],'172,5 mètres, à Barcelone.'],
['De quel architecte fêtait-on les 100 ans de la mort en 2026 ?','Antoni Gaudí',['Le Corbusier','Gustave Eiffel','Jean Nouvel'],'Mort le 10 juin 1926.'],
['De quel pays vient Tadej Pogačar, vainqueur du Tour de France 2026 ?','La Slovénie',['La Slovaquie','La Croatie','La Tchéquie'],''],
['Quel pays a adopté l’euro le 1er janvier 2026 ?','La Bulgarie',['La Pologne','La Suède','La Roumanie'],'C’est le 21e pays de la zone euro.'],
['Quel pape est venu en France en septembre 2026 ?','Léon XIV',['François','Benoît XVI','Jean-Paul II'],''],
['Dans quel pays pourra-t-on voir l’éclipse totale du 2 août 2027 ?','L’Algérie',['La Norvège','Le Canada','Le Japon'],'Elle passera aussi par le Maroc, l’Égypte et le sud de l’Espagne.'],
['Quel joueur détient le record de buts en Coupe du monde depuis 2026 ?','Kylian Mbappé',['Miroslav Klose','Ronaldo','Lionel Messi'],'22 buts en tout.'],
['Contre qui les Françaises ont-elles gagné la finale de l’Euro de handball 2026 ?','L’Allemagne',['La Norvège','Le Danemark','Les Pays-Bas'],'28 à 18.'],
// culture générale
['Quelle est la capitale de la Suisse ?','Berne',['Genève','Zurich','Lausanne'],'Officiellement, on dit « ville fédérale ».'],
['Quelle est la capitale du Sénégal ?','Dakar',['Bamako','Abidjan','Saint-Louis'],''],
['Quel canal relie la Méditerranée à la mer Rouge ?','Le canal de Suez',['Le canal de Panama','Le canal de Corinthe','Le canal du Midi'],'Ouvert en 1869.'],
['Qui a écrit « Les Fleurs du mal » ?','Baudelaire',['Verlaine','Rimbaud','Victor Hugo'],''],
['Quelle est la formule du sel de table ?','NaCl',['CO₂','H₂O','CaCO₃'],'Du chlorure de sodium.'],
['Qui a formulé la théorie de la relativité générale ?','Albert Einstein',['Isaac Newton','Niels Bohr','Galilée'],'En 1915.'],
['Combien de points vaut un essai au rugby à quinze ?','5',['3','4','7'],'Et 2 de plus avec la transformation.'],
['Dans quel pays se trouve le Machu Picchu ?','Le Pérou',['Le Mexique','La Bolivie','Le Chili'],''],
['Quel organe produit l’insuline ?','Le pancréas',['Le foie','La rate','Les reins'],''],
['Combien de cavités a le cœur humain ?','4',['2','3','6'],'Deux oreillettes et deux ventricules.'],
['En quelle année la Première Guerre mondiale s’est-elle terminée ?','1918',['1914','1916','1945'],''],
['En quelle année l’Algérie est-elle devenue indépendante ?','1962',['1954','1956','1968'],'Le 5 juillet 1962.'],
['Qui a peint « La Nuit étoilée » ?','Vincent van Gogh',['Claude Monet','Paul Cézanne','Paul Gauguin'],''],
['Qui a composé le « Boléro » ?','Maurice Ravel',['Claude Debussy','Georges Bizet','Hector Berlioz'],''],
['Qui a écrit le roman « Nedjma » ?','Kateb Yacine',['Mohammed Dib','Assia Djebar','Mouloud Feraoun'],'Publié en 1956.'],
['Quel savant a écrit le « Canon de la médecine » ?','Ibn Sina (Avicenne)',['Ibn Rochd (Averroès)','Al-Biruni','Ibn Khaldoun'],''],
['Quel savant a écrit un grand livre d’optique, au onzième siècle ?','Ibn al-Haytham',['Ibn Battuta','Al-Khwarizmi','Omar Khayyam'],''],
['Combien de côtés a un heptagone ?','7',['6','8','9'],''],
['Quelle est la racine carrée de 144 ?','12',['14','11','72'],''],
['Quel est le plus petit État du monde ?','Le Vatican',['Monaco','Saint-Marin','Malte'],'Moins d’un demi-kilomètre carré.'],
['Quel est le lac le plus profond du monde ?','Le lac Baïkal',['Le lac Victoria','Le lac Léman','Le lac Tanganyika'],'En Russie, plus de 1 600 mètres.'],
['Quelle planète est la plus proche du Soleil ?','Mercure',['Vénus','Mars','La Terre'],''],
['Combien de pays compte l’Union européenne en 2026 ?','27',['25','28','30'],''],
['De quel empire Istanbul était-elle la capitale jusqu’en 1922 ?','L’Empire ottoman',['L’Empire perse','L’Empire russe','L’Empire moghol'],''],
['Quel fleuve est le plus long de France ?','La Loire',['La Seine','Le Rhône','La Garonne'],'Environ 1 000 kilomètres.'],
['Quelle ville était la capitale d’Al-Andalus sous les Omeyyades ?','Cordoue',['Grenade','Séville','Tolède'],'']
];
const MINUIT=Date.parse('2027-01-01T00:00:00+01:00'),FIN_DEFI=Date.parse('2027-01-01T06:00:00+01:00'),FIN_RECLAME=Date.parse('2027-01-05T00:00:00+01:00'),CIBLE=900;
const AV=['🦉','🦁','🐼','🦊','🐸','🐯','🦄','🐙'],LK='malino_rev_vu';
const e=s=>esc(String(s)).replace(/« /g,'«\u00a0').replace(/ ([»?!:%])/g,'\u00a0$1');
const PC=()=>{try{return matchMedia('(min-width:1000px) and (min-height:560px)').matches;}catch(x){return false;}};
const calme=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches;}catch(x){return false;}};
const REB='cubic-bezier(.34,1.56,.64,1)',DOUX='cubic-bezier(.22,1,.36,1)';
// mouvement réduit : seuls les fondus sont gardés
const anim=(el,k,ms,o)=>{if(!el||!el.animate)return;if(calme()){k=k.map(x=>x.opacity==null?null:{opacity:x.opacity}).filter(Boolean);if(k.length<2)return;ms=120;}try{return el.animate(k,Object.assign({duration:ms,easing:DOUX,fill:'backwards'},o));}catch(x){}};
const vib=v=>{try{if(navigator.vibrate)navigator.vibrate(v);}catch(x){}};
const lire=()=>{try{return JSON.parse(localStorage.getItem(LK))||{};}catch(x){return {};}};
const css=`#rev .vrc{box-shadow:0 0 0 3px #FFC02E,0 6px 0 1px #A87200}#rev .vro{margin-top:6px}#rev .vro.g2{grid-template-columns:1fr 1fr}#rev .vro.g2 button{text-align:center;font-size:23px;padding:19px 8px}#rev .vro.g2 .mk{right:6px}#revF{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:0}#rev .vrw{position:relative;z-index:1}#rev .vro button{position:relative;transition:opacity .2s}#rev .vro.fige button{pointer-events:none}#rev .vro.fige button.off{opacity:.45}#rev .vro button.sel{background:#FFF1B8;outline:3px solid #FFD45C;outline-offset:-3px;opacity:1}#rev .vro button.ok,#rev .vro button.ko{outline:0}#rev .vro button.ok{opacity:1}#rev .vro .mk{position:absolute;right:12px;top:50%;margin-top:-15px;width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:900;background:#fff;color:#1F9A4B;line-height:1}#rev .vro .ko .mk{color:#C94A4A}#rev .halo{position:absolute;inset:0;border-radius:15px;border:4px solid #4ADE80;pointer-events:none;opacity:0}#rev .sc{display:inline-block}#rev .vrf{min-height:124px!important}#rev .vol{position:fixed;left:0;top:0;font-size:34px;line-height:1;z-index:9550;pointer-events:none}#rev .serie{align-self:center;background:linear-gradient(180deg,#FFE58A,#FFC02E);border-radius:99px;padding:5px 14px;font-weight:800;font-size:15px;position:absolute;left:50%;top:-14px;white-space:nowrap;color:#3A2600}#rev .vrs{text-wrap:balance}body.rev-on #confetti{z-index:9600}body.rev-on #toast{z-index:9700}#rev{position:fixed;inset:0;z-index:9500;overflow:auto;color:#fff;font-family:inherit;background:radial-gradient(90% 50% at 80% 0%,#5B3FE0 0%,rgba(91,63,224,0) 70%),radial-gradient(90% 45% at 10% 100%,#3B27A6 0%,rgba(59,39,166,0) 70%),#120C3C;padding:calc(10px + env(safe-area-inset-top)) 14px calc(16px + env(safe-area-inset-bottom))}
#rev *{box-sizing:border-box}#rev button,#rev input{font-family:inherit}#rev .vrw{max-width:460px;margin:0 auto;display:flex;flex-direction:column;gap:10px;min-height:100%}
#rev .vrt{display:flex;align-items:center;gap:8px}#rev .vrt b{flex:1;font-size:15px;color:#FFD86B}#rev .vrx{width:38px;height:38px;border:0;border-radius:12px;background:rgba(255,255,255,.14);color:#fff;font-size:17px;cursor:pointer}
#rev h2{margin:0;font-size:25px;line-height:1.15;color:#FFD86B;text-align:center}#rev .vrs{margin:0;text-align:center;font-size:14px;opacity:.88}
#rev .r27{display:block;text-align:center;font-size:44px;line-height:1;margin:2px 0}
#rev .vrp{display:flex;align-items:center;gap:7px;background:rgba(255,255,255,.1);border-radius:14px;padding:6px 8px}#rev .vrp .a{font-size:23px;border:0;background:none;padding:2px;cursor:pointer}
#rev .vrp input{flex:1;min-width:0;border:0;border-radius:10px;background:rgba(255,255,255,.95);color:#24263A;font-size:16px;font-weight:700;padding:8px 9px}
#rev .vrn{border:0;border-radius:10px;padding:9px 9px;font-size:13px;font-weight:800;cursor:pointer;background:#fff;color:#3A2599;white-space:nowrap}#rev .vrn.g{background:#6B4DF0;color:#fff}
#rev .vrd{border:0;background:none;color:#fff;opacity:.75;font-size:16px;padding:8px 4px;cursor:pointer}
#rev .vrl{display:flex;gap:6px;justify-content:center;align-items:center;font-size:13px}#rev .vrl button{border:0;border-radius:99px;padding:8px 14px;font-size:14px;font-weight:800;background:rgba(255,255,255,.14);color:#fff;cursor:pointer}#rev .vrl button.on{background:#fff;color:#2B2160}
#rev .vrb{border:0;border-radius:16px;padding:14px;font-size:17px;font-weight:800;cursor:pointer;color:#3A2600;background:linear-gradient(180deg,#FFE58A,#FFC02E);box-shadow:0 4px 0 #B97F00}#rev .vrb:active{transform:translateY(2px);box-shadow:0 2px 0 #B97F00}
#rev .vrb.s{background:rgba(255,255,255,.14);color:#fff;box-shadow:none;font-size:15px;padding:11px}
#rev .vrj{background:rgba(255,255,255,.1);border-radius:14px;padding:8px 11px;font-size:13px;line-height:1.35}#rev .vrj i{display:block;height:8px;border-radius:9px;background:rgba(255,255,255,.18);overflow:hidden;margin-top:6px}#rev .vrj i u{display:block;height:100%;border-radius:9px;background:linear-gradient(90deg,#4ADE80,#FFD45C);transition:width .4s}
#rev .vrj button{border:0;border-radius:10px;padding:8px 12px;margin-top:7px;font-weight:800;font-size:14px;background:#fff;color:#2B2160;cursor:pointer}
#rev .vrq{display:flex;flex-direction:column;align-items:center;gap:5px;margin-top:4px}#rev .vrq .a{font-size:38px;line-height:1}#rev .vrq .n{font-size:15px;font-weight:800}#rev .vrq small{font-size:12px;opacity:.8}
#rev .vrc{background:#fff;color:#24263A;border-radius:20px;padding:18px 14px;text-align:center;font-size:19px;font-weight:800;line-height:1.3;position:relative}#rev .vrc .v{border:0;background:#F1EDFF;border-radius:10px;font-size:17px;padding:6px 9px;margin-top:9px;cursor:pointer}
#rev .vro{display:grid;gap:8px}#rev .vro button{border:0;border-radius:15px;padding:13px 12px;font-size:16.5px;font-weight:800;text-align:left;background:#EDE7FF;color:#2B2160;cursor:pointer;box-shadow:0 3px 0 #B9A8FF}
#rev .vro button:disabled{cursor:default;opacity:.55}#rev .vro button.ok{background:#4ADE80;color:#083B1B;box-shadow:0 3px 0 #1F9A4B;opacity:1}#rev .vro button.ko{background:#FF8A8A;color:#5A0A0A;box-shadow:0 3px 0 #C94A4A;opacity:1}
#rev .vrf{min-height:42px;text-align:center;font-size:15px;line-height:1.35}#rev .vrf b{color:#FFD86B}
#rev .vrr{display:flex;align-items:center;gap:10px;background:rgba(255,255,255,.1);border-radius:14px;padding:9px 12px;font-size:16px;font-weight:700}#rev .vrr.w{background:linear-gradient(180deg,#FFE58A,#FFC02E);color:#3A2600}#rev .vrr span:nth-child(3){flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis}#rev .vrr small{font-weight:600;opacity:.75}
#rev .vrg{list-style:none;margin:0;padding:9px 0 0;display:flex;gap:6px;align-items:stretch}#rev .vrg li{position:relative;flex:1 1 0;min-width:0;display:flex;flex-direction:column;align-items:center;gap:1px;border-radius:13px;padding:7px 3px 5px;background:rgba(255,255,255,.12);font-size:12px;font-weight:800;line-height:1.15;will-change:transform}#rev .vrg li.t{flex-grow:1.5}#rev .vrg .a{font-size:21px;line-height:1.1}#rev .vrg .t .a{font-size:25px}#rev .vrg .p{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:0 2px}#rev .vrg .c{font-size:13.5px;white-space:nowrap}
#rev .vrg .r{position:absolute;top:-8px;left:50%;margin-left:-13px;min-width:26px;padding:2px 5px;border-radius:99px;text-align:center;font-size:11px;line-height:1.2;background:#5B4A9E;color:#fff}#rev .vrg .r1{background:linear-gradient(180deg,#FFE58A,#FFC02E);color:#3A2600;box-shadow:0 2px 0 #B97F00}#rev .vrg .r1 .r{background:#fff;color:#3A2600}#rev .vrg .r2 .r{background:#DCE3EE;color:#24263A}#rev .vrg .r3 .r{background:#E8A56B;color:#3A1E00}#rev .vrg .moi{outline:3px solid #4ADE80;outline-offset:1px}#rev .vrg .pl{position:absolute;right:2px;top:2px;color:#083B1B;background:#4ADE80;border-radius:99px;padding:1px 6px;font-size:13px}
#rev .vrg.gd{gap:4px}#rev .vrg.gd li:not(.t) .p{display:none}#rev .vrg.gd li:not(.t){justify-content:center}#rev .vrg.gd li:not(.t) .c{font-size:11px;letter-spacing:-.3px}#rev .vrg .r1 .c{background:#3A2600;color:#FFE58A;border-radius:99px;padding:1px 7px}#rev .vrq.c{display:grid;grid-template-columns:auto auto;justify-content:center;align-items:center;gap:0 9px;margin-top:2px}#rev .vrq.c .a{font-size:32px;grid-row:1/3}#rev .vrq.c .n,#rev .vrq.c small{line-height:1.25}#rev .dep{color:#FFD86B}
.fete.rev{background:linear-gradient(150deg,#5B3FE0,#1B1460 70%);padding-top:12px}.fete.rev .fb{color:#3A2600;background:linear-gradient(180deg,#FFE58A,#FFC02E);box-shadow:0 3px 0 #B97F00}
.rvh{position:relative;display:block;width:100%;box-sizing:border-box;border:0;font-family:inherit;text-align:center;color:#fff;cursor:pointer;margin:2px 0 12px;padding:14px 14px 15px;border-radius:24px;overflow:hidden;isolation:isolate;background:radial-gradient(110% 90% at 50% -10%,#6B4DF0 0%,rgba(107,77,240,0) 65%),#170F4D;box-shadow:0 0 0 3px #FFC02E,0 7px 0 1px #A87200,0 0 34px rgba(255,192,46,.5);animation:rvG 2.6s ease-in-out infinite}
.rvh:active{transform:translateY(2px)}
.rvh .rvf{position:absolute;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none}
.rvh .rvt{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:12.5px;font-weight:800}
.rvh .rvt span{border-radius:99px;padding:4px 10px;background:rgba(255,255,255,.14)}.rvh .rvt .o{background:#FFC02E;color:#3A2600}
.rvh .rva{display:block;margin:10px 0 0;font-size:19px;font-weight:800;line-height:1.1}
.rvh .rvn{display:block;font-size:58px;line-height:1;font-weight:900;letter-spacing:1px;color:#FFC02E;text-shadow:0 3px 0 #A87200,0 0 26px rgba(255,192,46,.65)}.rvh .rvn i{display:inline-block;font-style:normal;animation:rvS 2.6s ease-in-out infinite;animation-delay:calc(var(--i)*.12s)}
.rvh .rvs{display:block;margin:4px 0 10px;font-size:13.5px;font-weight:700;opacity:.95}
.rvh .rvc{position:relative;display:block;overflow:hidden;border-radius:16px;padding:13px 10px;font-size:18px;font-weight:900;color:#3A2600;background:linear-gradient(180deg,#FFE58A,#FFC02E);box-shadow:0 4px 0 #A87200}
.rvh .rvc:after{content:'';position:absolute;top:0;bottom:0;width:60px;left:-90px;background:linear-gradient(100deg,transparent,rgba(255,255,255,.75),transparent);animation:rvB 2.8s ease-in-out infinite}
.rvh .rvp{display:block;margin-top:11px;font-size:13px;font-weight:700}.rvh .rvp b{display:block;margin-top:4px;font-size:12px;color:#FFC02E}.rvh .rvp u{display:block;height:9px;margin-top:6px;box-shadow:0 0 0 1.5px #FFC02E;border-radius:9px;background:rgba(255,255,255,.2);overflow:hidden;text-decoration:none}.rvh .rvp u i{display:block;height:100%;border-radius:9px;background:#FFC02E}
@keyframes rvG{50%{box-shadow:0 0 0 3px #FFE58A,0 7px 0 1px #A87200,0 0 54px rgba(255,192,46,.85)}}@keyframes rvS{0%,30%,100%{transform:none}12%{transform:translateY(-9px) scale(1.08)}}@keyframes rvB{0%,35%{left:-90px}75%,100%{left:110%}}
@media (prefers-reduced-motion:reduce){.rvh,.rvh .rvn i,.rvh .rvc:after{animation:none}}.vA,.vP,.vB{display:contents}#rev .vk,#rev .nk{display:none}body.rev-on #tidio-chat,body.rev-on iframe[id^=tidio]{display:none!important}
@media (min-width:700px) and (min-height:700px){#rev .vrw{max-width:620px;gap:13px}#rev h2{font-size:32px}#rev .vrs{font-size:17px}#rev .vrc{font-size:25px;padding:24px 20px}#rev .vro button{font-size:21px;padding:17px 16px}#rev .vrf{font-size:18px}}
@media (min-width:1000px) and (min-height:560px){
#rev{padding:14px 32px 16px;overflow:auto}#rev .vrw{max-width:1200px;min-height:0;height:100%;display:grid;gap:12px 24px;align-content:start}
#rev .vrt{grid-column:1/-1;height:46px}#rev .vrt b{font-size:21px}#rev .vrx{width:44px;height:44px;font-size:19px}
#rev .vk{display:block;margin:0;text-align:center;font-size:16px;opacity:.85}#rev kbd{font:inherit;font-weight:800;background:rgba(255,255,255,.16);border-radius:7px;padding:2px 8px}
#rev .vA,#rev .vP,#rev .vB{display:flex;flex-direction:column;gap:10px;min-width:0}
#rev .vrj{font-size:16px;padding:12px 14px}#rev .vrj button{font-size:16px}
#rev button:focus-visible{outline:3px solid #fff;outline-offset:2px}
#rev .pj,#rev .pf{max-width:1100px}#rev .pj{grid-template-columns:minmax(0,1fr) 400px;grid-template-rows:46px auto 1fr;column-gap:36px}
#rev .pj .vP{grid-column:1;grid-row:2/4}#rev .pj .vA{grid-column:2;grid-row:2;gap:6px}#rev .pj .vB{grid-column:2;grid-row:3;gap:16px;padding-top:6px}
#rev .r27{font-size:56px}#rev h2{font-size:36px}#rev .vrs{font-size:18px}
#rev .vrp{padding:9px 14px;gap:12px;border-radius:18px;min-height:64px}#rev .vrp .a{font-size:34px}#rev .vrp input{font-size:22px;padding:9px 14px}#rev .vrn{font-size:18px;padding:11px 14px}#rev .vrd{font-size:20px;padding:8px}
#rev .vP .vrb.s{font-size:20px;min-height:60px}#rev .vrl{font-size:18px;gap:10px}#rev .vrl button{font-size:20px;padding:9px 20px}
#rev .vB .vrb{font-size:24px;min-height:64px}#rev .vB .vrb.s{font-size:18px;min-height:52px}
#rev .pq{grid-template-columns:minmax(0,1fr) 280px;grid-template-rows:46px 52px minmax(120px,190px) auto auto 1fr}#rev .pq.solo{max-width:920px;grid-template-columns:1fr}
#rev .pq .vrq{grid-column:1;grid-row:2;margin:0;display:grid;grid-template-columns:auto auto 1fr;justify-content:start;align-items:center;gap:0 14px}#rev .pq .vrq .a{font-size:42px;grid-row:auto}#rev .pq .vrq .n{font-size:27px}#rev .pq .vrq small{font-size:18px}
#rev .pq .vrc{grid-column:1;grid-row:3;display:flex;align-items:center;justify-content:center;font-size:32px;line-height:1.25;padding:16px 76px;text-wrap:balance}#rev .vrc br{display:none}#rev .vrc .v{position:absolute;right:14px;top:14px;margin:0;width:48px;height:48px;font-size:22px;padding:0}
#rev .pq .vro,#rev .pq .vro.g2{grid-column:1;grid-row:4;grid-template-columns:1fr 1fr;gap:12px;margin:4px 0 0}#rev .pq .vro button{display:flex;align-items:center;gap:14px;text-align:left;font-size:26px;line-height:1.15;min-height:86px;padding:10px 52px 10px 16px}#rev .pq .vro.lg button{font-size:21px}
#rev .pq .vro button:hover{background:#fff}#rev .pq .vro button.ok:hover{background:#4ADE80}#rev .pq .vro button.ko:hover{background:#FF8A8A}#rev .pq .vro.fige button.off{opacity:.6}
#rev .nk{display:flex;flex:none;width:38px;height:38px;border-radius:11px;align-items:center;justify-content:center;background:#6B4DF0;color:#fff;font-size:20px}
#rev .pq .vrf{grid-column:1;grid-row:5;min-height:96px!important;display:flex;align-items:center;justify-content:space-between;gap:20px;text-align:left;font-size:20px}#rev .pq .vrf .vk{flex:1}#rev .pq .vrf .tx>b:first-child{font-size:24px}#rev .pq .vrf .vrb{width:auto!important;flex:none;min-width:300px;max-width:420px;min-height:64px;margin:0!important;font-size:22px}
#rev .pq .vrg{grid-column:2;grid-row:2/6;flex-direction:column;justify-content:flex-start;gap:9px;padding:0}#rev .pq .vrg li,#rev .pq .vrg.gd li:not(.t){flex:0 0 58px;display:grid;grid-template-columns:38px 36px minmax(0,1fr) auto;align-items:center;justify-content:stretch;gap:7px;padding:0 14px 0 10px;border-radius:16px}
#rev .pq .vrg .r{position:static;margin:0;font-size:15px;padding:4px 5px}#rev .pq .vrg .a,#rev .pq .vrg .t .a{font-size:29px}#rev .pq .vrg .p,#rev .pq .vrg.gd li:not(.t) .p{display:block;font-size:20px;text-align:left}#rev .pq .vrg .c,#rev .pq .vrg.gd li:not(.t) .c{font-size:20px;letter-spacing:0}#rev .pq .vrg .pl{right:-8px;top:-8px;font-size:16px;padding:2px 9px}
#rev .pq .vrj{grid-column:2;grid-row:5/7;align-self:start}#rev .pq.solo .vrj{grid-column:1;grid-row:6}#rev .pq .vrg{grid-row:2/5}
#rev .vol{font-size:46px}#rev .serie{font-size:20px}
#rev .pf{grid-template-columns:minmax(0,1fr) 340px;grid-template-rows:46px auto 1fr;column-gap:32px;row-gap:18px}#rev .pf .vA{grid-column:1/-1;display:grid;grid-template-columns:auto auto;justify-content:center;align-items:center;gap:2px 18px}#rev .pf .r27{grid-row:1/3;font-size:72px}#rev .pf h2{font-size:44px;text-align:left}#rev .pf .vrs{font-size:20px;text-align:left}
#rev .pf .vrr{font-size:22px;min-height:58px;padding:8px 18px;gap:16px;border-radius:18px}#rev .pf .vrr.w{font-size:30px;min-height:84px}#rev .pf .vrr.w:has(+.w),#rev .pf .vrr.w+.w{min-height:60px;font-size:24px}#rev .pf .vB{gap:12px}#rev .pj .vP,#rev .pj .vA,#rev .pf .vA{margin-top:clamp(0px,calc((100vh - 640px)/2.5),120px)}}
`;
// Lecture des questions : voix enregistrées (dossier quiz/), voix du téléphone seulement si le fichier n'arrive pas en 2,5 s.
const Lect={b:{},cur:null,tok:0,
  charge(f){if(!f)return Promise.resolve(null);if(this.b[f])return this.b[f];try{Sound.unlock();}catch(x){}const c=Sound.ctx;if(!c)return Promise.resolve(null);
    return this.b[f]=fetch('quiz/'+f+'.mp3?v=2').then(r=>r.ok?r.arrayBuffer():Promise.reject()).then(a=>new Promise((ok,ko)=>c.decodeAudioData(a,ok,ko))).catch(()=>{delete this.b[f];return null;});},
  stop(){this.tok++;const s=this.cur;this.cur=null;if(s)try{s.stop();}catch(x){}},
  joue(f,secours){this.stop();try{Voice.stop();}catch(x){}const my=this.tok;
    Promise.race([this.charge(f),new Promise(r=>setTimeout(()=>r(null),2500))]).then(async b=>{if(my!==this.tok||!window.REV_ON)return;const c=Sound.ctx;if(!b||!c)return secours();
      try{if(c.state!=='running'){await Promise.race([c.resume(),new Promise(r=>setTimeout(r,500))]);if(my!==this.tok)return;if(c.state!=='running')return secours();}
      const rs=Sons.reste();if(rs>.05){await new Promise(r=>setTimeout(r,rs*1000+60));if(my!==this.tok||!window.REV_ON)return;} // un son court finit d'abord
      try{Sons.stop(.2);Sound.coupeLong();}catch(x){} // les musiques s'effacent devant la question
      const s=c.createBufferSource();s.buffer=b;s.connect(c.destination);s.start();this.cur=s;s.onended=()=>{if(this.cur===s)this.cur=null;};}catch(x){secours();}});}
};
if(!document.getElementById('revCss')){const s=document.createElement('style');s.id='revCss';s.textContent=css;document.head.appendChild(s);}
const R=window.Rev={tm:[],J:null,n:5,o:0,sec:0,last:0,gagne:false,
  defi(){return Date.now()<FIN_DEFI;},
  visible(){return window.MLANG!=='en'&&typeof Fete!=='undefined'&&Fete.on();},
  // temps du défi : tous les jeux Malino du 31/12 (et de la nuit), plus le temps passé dans le quiz
  temps(){let t=0;try{t=(+(S.rev&&S.rev.s)||0)+TimeT.sec('2026-12-31')+(this.defi()?TimeT.sec('2027-01-01'):0);}catch(x){}return t+this.sec;},
  // grande affiche le soir de l'événement (jusqu'au 1er janvier 6 h), puis petite carte
  soir(){return this.visible()&&this.defi();},
  cd(){const m=MINUIT-Date.now();if(m<=0)return '🎉 Bonne année !';const p=x=>String(x).padStart(2,'0'),t=Math.floor(m/1000);return t<86400?`⏳ 2027 dans ${p(Math.floor(t/3600))}:${p(Math.floor(t/60)%60)}:${p(t%60)}`:'🎆 Bientôt 2027';},
  affiche(){const t=Math.min(CIBLE,this.temps()),ok=this.fait();
    return `<button class="rvh" data-act="reveillon" aria-label="Événement : quiz du Réveillon 2027, à jouer en famille ce soir"><canvas class="rvf" aria-hidden="true"></canvas><span class="rvt"><span class="o">${Date.now()<MINUIT?'🎆 Événement ce soir':'🎆 Nuit du Nouvel An'}</span><span id="rvCd">${this.cd()}</span></span><span class="rva">Le grand quiz du Réveillon</span><span class="rvn" aria-hidden="true">${[...'2027'].map((c,i)=>`<i style="--i:${i}">${c}</i>`).join('')}</span><span class="rvs">240 questions, enfants contre parents !</span><span class="rvc">Jouer en famille ▶</span><span class="rvp">${ok?'🎁 Bravo, ton mois de Malino+ est gagné !':`🎁 Jouez 15 min ce soir = 1 mois de Malino+ offert<u><i style="width:${Math.round(t/CIBLE*100)}%"></i></u><b>${Math.floor(t/60)} / 15 min</b>`}</span></button>`;},
  card(){if(!this.visible())return '';if(this.soir())return this.affiche();const d=this.defi()&&!this.fait();
    return `<button class="fete rev" data-act="reveillon" aria-label="Quiz du Réveillon 2027 : à jouer en famille"><span class="fi" aria-hidden="true">🎆</span><span class="ft"><b>Quiz du Réveillon 2027</b><span class="fp"><span>👨‍👩‍👧 En famille</span>${d?'<span>🎁 15 min = 1 mois offert</span>':'<span>🧠 Enfants et adultes</span>'}</span></span><span class="fb">Jouer ▶</span></button>`;},
  fait(){return !!(S&&S.rev&&S.rev.ok);},
  open(){if(window.REV_ON)return;try{if(typeof modalOpen!=='undefined'&&modalOpen)closeAllModals();}catch(x){}
    const d=document.createElement('div');d.id='rev';d.setAttribute('role','dialog');d.setAttribute('aria-label','Quiz du Réveillon 2027');document.body.appendChild(d);document.body.style.overflow='hidden';window.REV_ON=true;document.body.classList.add('rev-on');this.o=1;this.last=Date.now();
    d.addEventListener('click',ev=>{this.last=Date.now();const b=ev.target.closest('[data-r]');if(b&&!b.disabled)this.act(b.dataset.r,b.dataset.v,b);});
    d.addEventListener('input',ev=>{const i=ev.target.dataset.i;if(i!=null)this.J[+i].nom=ev.target.value.slice(0,14);});
    if(!this.J)this.J=[{nom:S.name||'',a:AV[0],g:false},{nom:'',a:AV[1],g:true}];
    this.iv=setInterval(()=>this.tic(),1000);this.setup();try{PH('reveillon_ouvert',{});}catch(x){}},
  plus(ms,fn){this.tm.push(setTimeout(fn,ms));},vide(){this.tm.forEach(clearTimeout);this.tm=[];document.querySelectorAll('#rev .vol').forEach(x=>x.remove());},
  close(){this.vide();this.garde();clearInterval(this.iv);Lect.stop();try{Sons.stop(.4,1);}catch(x){}try{Voice.stop&&Voice.stop();}catch(x){}const d=document.getElementById('rev');if(d)d.remove();document.body.style.overflow='';window.REV_ON=false;document.body.classList.remove('rev-on');try{TimeT.touch();if(SCR==='home')render();}catch(x){}},
  // le quiz a son propre compteur : le jeu des parents ne gonfle pas le temps d'écran de l'enfant
  tic(){if(document.visibilityState!=='visible'||Date.now()-this.last>60000||!this.defi())return;this.sec++;if(this.sec>=20)this.garde();
    const t=this.temps(),u=document.querySelector('#rev .vrj u'),m=document.querySelector('#rev .vrj .m');if(u)u.style.width=Math.min(100,t/CIBLE*100)+'%';if(m)m.textContent=Math.min(15,Math.floor(t/60));
    if(t>=CIBLE&&!this.fait()&&!this._at){this._at=1;this.garde();this.maj();}
    if(t>=CIBLE&&!this.fait()&&Date.now()-(this._es||0)>12000)this.reclame();},
  garde(){if(!this.sec)return;S.rev=S.rev||{s:0};S.rev.s=(S.rev.s||0)+this.sec;this.sec=0;save();},
  async reclame(){if(this.fait()||!Acct.user||!Acct.sb||this._rq||Date.now()>FIN_RECLAME)return;this._rq=1;this._es=Date.now();
    try{const {data}=await Acct.sb.rpc('malino_reveillon');if(data&&data.ok){S.rev=S.rev||{s:0};S.rev.ok=1;save();this.maj();try{Plan.refresh();}catch(x){}
      if(data.nouveau){const f=new Date(data.fin).toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'});try{Confetti.burst(160);Sound.play('epic');}catch(x){}toast('🎁 Défi réussi : Malino+ offert jusqu’au '+f);try{PH('reveillon_gagne',{});}catch(x){}}}}catch(x){}this._rq=0;},
  jauge(){if(this.fait())return '<div class="vrj">🎁 <b>Défi réussi !</b> 1 mois de Malino+ a été ajouté à votre compte.</div>';if(!this.defi())return '';
    const t=this.temps(),co=!!Acct.user;if(t>=CIBLE)return co?'<div class="vrj">🎁 <b>15 minutes atteintes !</b> On ajoute votre mois de Malino+…</div>':'<div class="vrj">🎁 <b>15 minutes atteintes !</b> Un parent se connecte pour recevoir le mois offert.<br><button data-r="login">Recevoir mon mois</button></div>';
    return `<div class="vrj">🎁 <b>Défi du soir :</b> 15 min de jeu = 1 mois de Malino+ offert · <b><span class="m">${Math.floor(t/60)}</span>/15 min</b><i><u style="width:${Math.min(100,t/CIBLE*100)}%"></u></i></div>`;},
  maj(){const j=document.querySelector('#rev .vrj');if(j){const d=document.createElement('div');d.innerHTML=this.jauge();if(d.firstChild)j.replaceWith(d.firstChild);}},
  page(h,t){const d=document.getElementById('rev');if(!d)return;this.vide();d.innerHTML=`<canvas id="revF" aria-hidden="true"></canvas><div class="vrw ${t||''}"><div class="vrt"><b>🎆 Quiz du Réveillon</b><button class="vrx" data-r="close" aria-label="Fermer">✕</button></div>${h}</div>`;d.scrollTop=0;},
  nom(p,i){return (p.nom||'').trim()||(p.g?'Adulte':'Enfant')+' '+(i+1);},
  setup(){this.etat='setup';const J=this.J;
    this.page(`<div class="vA"><span class="r27" aria-hidden="true">🥳</span><h2>${Date.now()<MINUIT?'En route vers 2027 !':'Bonne année 2027 !'}</h2><p class="vrs">Un seul écran, chacun son tour, chacun son niveau.</p></div><div class="vP">
    ${J.map((p,i)=>`<div class="vrp"><button class="a" data-r="av" data-v="${i}" aria-label="Changer d’animal">${p.a}</button><input data-i="${i}" maxlength="14" value="${e(p.nom)}" placeholder="${p.g?'Papa, maman…':'Prénom'}" aria-label="Prénom du joueur ${i+1}"><button class="vrn${p.g?' g':''}" data-r="niv" data-v="${i}" aria-label="Niveau : ${p.g?'adulte':'enfant'}, toucher pour changer">${p.g?'🧠 Adulte':'🧒 Enfant'} ⇄</button>${J.length>1?`<button class="vrd" data-r="del" data-v="${i}" aria-label="Retirer ce joueur">✕</button>`:''}</div>`).join('')}
    ${J.length<6?'<button class="vrb s" data-r="add">＋ Ajouter un joueur</button>':''}</div>
    <div class="vB"><div class="vrl"><span>Questions chacun</span>${[5,10,15].map(n=>`<button data-r="nb" data-v="${n}" class="${this.n===n?'on':''}">${n}</button>`).join('')}</div>
    <button class="vrb" data-r="go">C’est parti ! 🎉</button><p class="vk">⌨️ <kbd>Entrée</kbd> pour lancer</p>${this.jauge()}</div>`,'pj');},
  // les questions déjà vues ne reviennent qu'une fois toute la liste jouée
  tire(g,k){const B=g?ADU:ENF,c=g?'a':'e',L=lire();let vu=new Set(L[c]||[]),r=[];
    while(r.length<k){let l=B.map((_,i)=>i).filter(i=>!vu.has(i)&&!r.includes(i));if(!l.length){vu=new Set(r);l=B.map((_,i)=>i).filter(i=>!r.includes(i));}r.push(l[Math.floor(Math.random()*l.length)]);}
    return r;},
  note(g,i){const c=g?'a':'e',L=lire(),B=g?ADU:ENF;let v=(L[c]||[]).filter(x=>x!==i);v.push(i);if(v.length>=B.length)v=[i];L[c]=v;try{localStorage.setItem(LK,JSON.stringify(L));}catch(x){}},
  go(){const J=this.J,ne=J.filter(p=>!p.g).length*this.n,na=J.filter(p=>p.g).length*this.n;
    const E=this.tire(false,Math.min(ne,ENF.length)),A=this.tire(true,Math.min(na,ADU.length));let ie=0,ia=0;
    J.forEach(p=>{p.s=0;p.serie=0;});this.ord=J.map((_,i)=>i);this.Q=[];for(let t=0;t<this.n;t++)J.forEach((p,i)=>{const k=p.g?A[ia++%A.length]:E[ie++%E.length];this.Q.push([i,k]);});
    this.k=0;this.question();try{PH('reveillon_partie',{joueurs:J.length,adultes:J.filter(p=>p.g).length,questions:this.n});}catch(x){}},
  // classement en direct : à points égaux, celui qui y est arrivé le premier reste devant
  rang(i){const p=this.J[i].s;return this.J.some(x=>x.s)?this.J.filter(x=>x.s>p).length+1:0;},
  trie(){const o=this.ord;return o.slice().sort((a,b)=>this.J[b].s-this.J[a].s||o.indexOf(a)-o.indexOf(b));},
  pastille(i,x,moi){const p=this.J[i],r=this.rang(i);return `<li data-j="${i}" class="${x<3?'t':''} r${r}${i===moi?' moi':''}"><span class="r">${r?(r===1?'1er':r+'e'):'–'}</span><span class="a" aria-hidden="true">${p.a}</span><span class="p">${e(this.nom(p,i))}</span><span class="c"><span class="k">${p.s}</span> ⭐</span></li>`;},
  course(moi){return this.J.length<2?'':`<ol class="vrg${this.J.length>4?' gd':''}" aria-label="Classement">${this.ord.map((i,x)=>this.pastille(i,x,moi)).join('')}</ol>`;},
  // les joueurs glissent vers leur nouvelle place ; celui qui double saute par-dessus les autres
  double(moi,dep){const L=document.querySelector('#rev .vrg');if(!L)return;const A={};L.querySelectorAll('li').forEach(l=>{A[l.dataset.j]=l.getBoundingClientRect();});
    L.innerHTML=this.ord.map((i,x)=>this.pastille(i,x,moi)).join('');
    L.querySelectorAll('li').forEach(l=>{const a=A[l.dataset.j],b=l.getBoundingClientRect(),dx=a.left+a.width/2-b.left-b.width/2,dy=a.top-b.top,h=+l.dataset.j===moi;if(h){l.style.zIndex=3;const n=document.createElement('span');n.className='pl';n.textContent='+1';n.setAttribute('aria-hidden','true');l.appendChild(n);const x=anim(n,[{transform:'scale(0)',opacity:0},{transform:'scale(1.25)',opacity:1,offset:.25},{transform:'none',opacity:1,offset:.75},{transform:'translateY(-10px)',opacity:0}],1000,{fill:'both'});if(x)x.onfinish=()=>n.remove();else n.remove();}
      if(h&&dep)anim(l,[{transform:`translate(${dx}px,${dy}px)`},{transform:`translate(${dx}px,${dy-9}px) scale(1.12)`,offset:.2},{transform:'translate(0,-9px) scale(1.12)',offset:.75},{transform:'none'}],720,{easing:'ease-in-out'});
      else if(h)anim(l,[{transform:'none'},{transform:'scale(1.14)',offset:.4},{transform:'none'}],340,{easing:REB});
      else if(Math.abs(dx)>1||Math.abs(dy)>1)anim(l,[{transform:`translate(${dx}px,${dy}px)`},{transform:`translate(${dx}px,${dy}px)`,offset:.3},{transform:`translate(${-dx*.06}px,${-dy*.06}px)`,offset:.85},{transform:'none'}],720,{easing:'ease-in-out'});});
    if(dep){try{Sound.play('level');}catch(x){}vib([15,30,15]);}},
  question(){this.etat='q';const [i,k]=this.Q[this.k],p=this.J[i],q=(p.g?ADU:ENF)[k];this.rep=0;this.opts=shuffle([q[1]].concat(q[2]));
    const multi=this.J.length>1;this.page(`${this.course(i)}<div class="vrq${multi?' c':''}"><span class="a" aria-hidden="true">${p.a}</span><span class="n">${this.J.length>1?'À toi, ':''}${e(this.nom(p,i))}${this.J.length>1?' !':''}</span><small>${p.g?'🧠 Adulte':'🧒 Enfant'} · question ${Math.floor(this.k/this.J.length)+1} / ${this.n}${multi?'':` · <span class="sc"><span class="nb">${p.s}</span> ⭐</span>`}</small></div>
    <div class="vrc">${e(q[0])}<br><button class="v" data-r="lire" aria-label="Écouter la question">🔊</button></div>
    <div class="vro${this.opts.every(o=>String(o).length<9)?' g2':''}${this.opts.some(o=>String(o).length>26)?' lg':''}">${this.opts.map((o,j)=>`<button data-r="rep" data-v="${j}"><span class="nk" aria-hidden="true">${j+1}</span>${e(o)}</button>`).join('')}</div><div class="vrf" aria-live="polite"><p class="vk">⌨️ <kbd>1</kbd> à <kbd>4</kbd> pour répondre · <kbd>L</kbd> pour réécouter</p></div>${this.jauge()}`,'pq'+(multi?'':' solo'));
    this.last=Date.now();const d=document.getElementById('rev');
    anim(d.querySelector('.vrq .a'),[{transform:'scale(.4) rotate(-20deg)',opacity:0},{transform:'scale(1.18) rotate(6deg)',opacity:1,offset:.6},{transform:'none',opacity:1}],420);
    anim(d.querySelector('.vrc'),[{transform:'translateY(18px) scale(.95)',opacity:0},{transform:'none',opacity:1}],280,{delay:60});
    d.querySelectorAll('.vro button').forEach((b,x)=>anim(b,[{transform:`translateX(${x%2?40:-40}px)`,opacity:0},{transform:'none',opacity:1}],260,{delay:140+x*60}));
    this.lit();for(let i=1;i<4;i++)Lect.charge(this.cle(this.k+i));},
  cle(n){const t=this.Q[n];return t?(this.J[t[0]].g?'a':'e')+String(t[1]).padStart(2,'0'):'';},
  lit(){const [i,k]=this.Q[this.k],q=(this.J[i].g?ADU:ENF)[k];if(!S.settings.voice)return;Lect.joue(this.cle(this.k),()=>{try{Voice.say(q[0],{lang:'fr-FR'});}catch(x){}});},
  // appui → petit suspense → révélation → réaction → suite (1 s si c'est juste, 1,6 s si c'est faux, pour voir la bonne réponse)
  repond(j){if(this.rep)return;this.rep=1;const [i,k]=this.Q[this.k],p=this.J[i],q=(p.g?ADU:ENF)[k],ok=this.opts[j]===q[1];this.note(p.g,k);if(ok)p.s++;p.serie=ok?(p.serie||0)+1:0;
    const av0=this.ord,ord=this.trie(),x0=av0.indexOf(i),x1=ord.indexOf(i),dep=x1<x0,vu=av0[x1],ex=ok&&this.J.length>1?this.J.findIndex((q,j)=>j!==i&&q.s===p.s):-1;this.ord=ord;
    const D=document.getElementById('rev'),O=D.querySelector('.vro'),B=[...O.querySelectorAll('button')],b=B[+j],g=B[this.opts.indexOf(q[1])],av=D.querySelector('.vrq .a'),c=calme(),T=c?{r:250,g:450,t:500,s:500}:ok?{r:500,g:500,t:1000,s:this.J.length<2?1000:dep?2200:1500}:{r:500,g:950,t:1250,s:1550};
    Lect.stop();try{Voice.stop&&Voice.stop();}catch(x){}try{Sound.play('tap');}catch(x){}vib(10);
    O.classList.add('fige');b.classList.add('sel');B.forEach(x=>{if(x!==b)x.classList.add('off');});
    anim(b,[{transform:'none'},{transform:'scale(.95)',offset:.12},{transform:'scale(1.02)',offset:.34},{transform:'scale(1.05)',offset:.62},{transform:'scale(1.02)',offset:.85},{transform:'scale(1.02)'}],500);
    const marque=(el,t)=>{const m=document.createElement('span');m.className='mk';m.setAttribute('aria-hidden','true');m.textContent=t;el.appendChild(m);anim(m,[{transform:'scale(0) rotate(-90deg)',opacity:0},{transform:'scale(1.35) rotate(8deg)',opacity:1,offset:.6},{transform:'none',opacity:1}],340);};
    const vert=()=>{g.classList.remove('off','sel');g.classList.add('ok');marque(g,'✓');anim(g,[{transform:'scale(.96)'},{transform:'scale(1.08)',offset:.45},{transform:'none'}],420,{easing:REB});
      const h=document.createElement('span');h.className='halo';g.appendChild(h);if(!c)anim(h,[{transform:'none',opacity:.9},{transform:'scale(1.12,1.5)',opacity:0}],560);};
    this.plus(T.r,()=>{
      if(ok){vert();const s5=p.serie>=5;try{Sound.play(s5?'epic':'good');}catch(x){}vib(25);
        anim(av,[{transform:'none'},{transform:'translateY(-18px) rotate(-8deg) scale(1.12)',offset:.35},{transform:'translateY(0) rotate(6deg)',offset:.7},{transform:'none'}],480);
        if(p.serie===3||p.serie===5){const z=document.createElement('span');z.className='serie';z.textContent=`🔥 ${p.serie} de suite !`;const V=D.querySelector('.vrc');V.appendChild(z);z.style.transform='translateX(-50%)';anim(z,[{transform:'translateX(-50%) scale(0)',opacity:0},{transform:'translateX(-50%) scale(1.2)',opacity:1,offset:.6},{transform:'translateX(-50%)',opacity:1}],420);try{Confetti.burst(p.serie*12);}catch(x){}}
      }else{b.classList.remove('sel');b.classList.add('ko');marque(b,'✕');try{Sound.play('bad');}catch(x){}vib([30,40,30]);
        anim(b,[0,-10,9,-7,5,-2,0].map(x=>({transform:`translateX(${x}px)`})),420,{easing:'linear'});
        anim(av,[{transform:'none'},{transform:'rotate(-14deg)',offset:.3},{transform:'rotate(10deg)',offset:.65},{transform:'none'}],560);}});
    if(ok){this.plus(T.r+100,()=>{if(c)return;const A=b.getBoundingClientRect(),Z=(D.querySelector('.sc')||D.querySelector('.vrg .moi .c')).getBoundingClientRect(),v=document.createElement('span');v.className='vol';v.textContent='⭐';v.setAttribute('aria-hidden','true');D.appendChild(v);
        const x0=A.left+A.width/2-17,y0=A.top+A.height/2-17,x1=Z.right-24,y1=Z.top-8,an=anim(v,[{transform:`translate(${x0}px,${y0}px) scale(.3)`,opacity:0},{transform:`translate(${x0}px,${y0-34}px) scale(1.5) rotate(40deg)`,opacity:1,offset:.3},{transform:`translate(${x1}px,${y1}px) scale(.6) rotate(360deg)`,opacity:1}],560,{fill:'both',easing:'ease-in-out'});if(an)an.onfinish=()=>v.remove();else v.remove();});
      this.plus(c?T.t:T.r+640,()=>{const n=D.querySelector('.nb');if(!n)return this.double(i,dep);n.textContent=p.s;anim(D.querySelector('.sc'),[{transform:'none'},{transform:'scale(1.5)',offset:.4},{transform:'none'}],300,{easing:REB});});}
    else this.plus(T.g,()=>{b.classList.add('off');vert();});
    const der=this.k===this.Q.length-1,sv=der?null:this.J[this.Q[this.k+1][0]],f=D.querySelector('.vrf'),monte=[{transform:'translateY(12px)',opacity:0},{transform:'none',opacity:1}];
    this.plus(T.t,()=>{f.innerHTML=`<div class="tx"><b>${ok?(p.serie>=3?'🔥 ':'')+'Bravo ! +1 ⭐':(p.g?'Raté ! ':'Presque ! ')+'C’était : '+e(q[1])}</b>${ex>=0?`<br><b class="dep">🤝 ${e(this.nom(p,i))} rejoint ${e(this.nom(this.J[ex],ex))}${this.rang(i)===1?' en tête':''} !</b>`:dep?`<br><b class="dep">🏁 ${e(this.nom(p,i))} passe devant ${e(this.nom(this.J[vu],vu))} !</b>`:''}${q[3]?'<br>'+e(q[3]):''}</div>`;anim(f.firstChild,monte,240);});
    this.plus(T.s,()=>{f.insertAdjacentHTML('beforeend',`<button class="vrb" data-r="suite" style="width:100%;margin-top:9px">${der?'Voir le résultat 🏆':this.J.length>1?`${PC()?'Au tour de':'Passe le téléphone à'} ${e(this.nom(sv,this.J.indexOf(sv)))} ${sv.a}`:'Question suivante ▶'}</button>`);
      const z=f.lastChild;anim(z,[{transform:'translateY(16px) scale(.94)',opacity:0},{transform:'scale(1.03)',opacity:1,offset:.7},{transform:'none',opacity:1}],320);z.scrollIntoView({block:'nearest',behavior:'smooth'});});},
  // passage au joueur suivant : l'écran glisse, puis la nouvelle question arrive
  suite(){if(this._s)return;this._s=1;const w=document.querySelector('#rev .vrw');this.k++;const go=()=>{this._s=0;if(!window.REV_ON)return;this.k>=this.Q.length?this.fin():this.question();};
    if(calme()||!w)return go();anim(w,[{transform:'none',opacity:1},{transform:'translateX(-40px)',opacity:0}],150,{fill:'both',easing:'ease-in'});setTimeout(go,150);},
  fin(){this.etat='fin';const L=this.trie().map(i=>({p:this.J[i],i})),mx=L[0].p.s,G=L.filter(x=>x.p.s===mx),seul=this.J.length===1;
    this.page(`<div class="vA"><span class="r27" aria-hidden="true">🏆</span><h2>${seul?`${mx} / ${this.n}, bravo !`:G.length>1?'Égalité !':e(this.nom(G[0].p,G[0].i))+' gagne !'}</h2><p class="vrs">Bonne année 2027 à toute la famille 🎉</p></div><div class="vP">
    ${L.map(x=>{const r=L.filter(y=>y.p.s>x.p.s).length;return `<div class="vrr${r===0&&mx?' w':''}"><span>${['🥇','🥈','🥉'][r]||'🎈'}</span><span>${x.p.a}</span><span>${e(this.nom(x.p,x.i))} <small>${x.p.g?'adulte':'enfant'}</small></span><span>${x.p.s} / ${this.n}</span></div>`;}).join('')}</div>
    <div class="vB"><button class="vrb" data-r="go">Rejouer 🔁</button><button class="vrb s" data-r="partage">📲 Défier une autre famille</button><button class="vrb s" data-r="setup">Changer les joueurs</button>${this.jauge()}</div>`,'pf');
    const D=document.getElementById('rev'),W=[...D.querySelectorAll('.vrr')],pas=calme()?0:350,tf=calme()?0:Math.min(1700,(W.length-1)*pas+350);
    W.forEach((el,x)=>{const n=W.length-1-x;anim(el,x?[{transform:'translateY(24px)',opacity:0},{transform:'none',opacity:1}]:[{transform:'scale(.6)',opacity:0},{transform:'scale(1.08)',opacity:1,offset:.6},{transform:'none',opacity:1}],x?300:520,{delay:x?Math.min(n*pas,tf-200):tf});if(x&&pas)this.plus(Math.min(n*pas,tf-200),()=>{try{Sound.play('tick');}catch(z){}});});
    anim(D.querySelector('.r27'),[{transform:'scale(0) rotate(-40deg)',opacity:0},{transform:'scale(1.4) rotate(10deg)',opacity:1,offset:.6},{transform:'none',opacity:1}],560,{delay:tf});
    anim(D.querySelector('h2'),[{transform:'scale(.5)',opacity:0},{transform:'scale(1.1)',opacity:1,offset:.6},{transform:'none',opacity:1}],480,{delay:tf+80});
    this.plus(tf+120,()=>{try{Confetti.burst(140);if(Sons.ok())Sons.fin(14);else Sound.play('epic');}catch(x){}vib([40,60,80]);});this.garde();},
  async partage(){const u='https://malino.paceapp.fr/reveillon',t='🎆 On joue au Quiz du Réveillon 2027 en famille ! Enfants contre parents, chacun son niveau. À vous :';try{PH('reveillon_partage',{});}catch(x){}
    if(navigator.share){try{await navigator.share({text:t,url:u});}catch(x){}return;}try{await navigator.clipboard.writeText(t+' '+u);toast('Lien copié ✅');}catch(x){toast(u);}},
  act(r,v){const J=this.J;
    if(r==='close'){this.close();return;}if(r==='setup')return this.setup();if(r==='go')return this.go();if(r==='lire')return this.lit();if(r==='partage')return this.partage();
    if(r==='rep')return this.repond(v);if(r==='suite')return this.suite();
    if(r==='login'){this.close();Acct.note='🎁 Crée ton compte (ou connecte-toi) pour recevoir ton mois de Malino+.';Acct.show('login');return;}
    try{Sound.play('tap');}catch(x){}
    if(r==='niv')J[v].g=!J[v].g;if(r==='av')J[v].a=AV[(AV.indexOf(J[v].a)+1)%AV.length];if(r==='del')J.splice(+v,1);if(r==='nb')this.n=+v;
    if(r==='add')J.push({nom:'',a:AV.find(a=>!J.some(p=>p.a===a))||AV[0],g:J.filter(p=>p.g).length<J.filter(p=>!p.g).length});
    this.setup();}
};
R.B={ENF,ADU};
// clavier (ordinateur) : 1 à 4 répondre, Entrée ou Espace continuer, L réécouter, Échap quitter (deux fois en pleine partie)
document.addEventListener('keydown',ev=>{if(!window.REV_ON||ev.repeat||ev.ctrlKey||ev.metaKey||ev.altKey||(typeof modalOpen!=='undefined'&&modalOpen))return;const D=document.getElementById('rev');if(!D)return;
  const t=ev.target,ch=t&&t.tagName==='INPUT',m=/^(?:Digit|Numpad)([1-4])$/.exec(ev.code||''),va=q=>{const b=D.querySelector(q);if(!b)return;ev.preventDefault();b.click();};
  if(ev.key==='Escape'){if(ch){t.blur();return;}if(R.etat==='q'&&Date.now()-(R._ech||0)>3000){R._ech=Date.now();try{toast('Appuie encore sur Échap pour quitter la partie');}catch(x){}return;}return va('[data-r="close"]');}
  if(ch){if(ev.key==='Enter'){ev.preventDefault();const L=[...D.querySelectorAll('.vrp input')],n=L[L.indexOf(t)+1];n?n.focus():t.blur();}return;}
  if(R.etat==='q'&&m)return va(`.vro:not(.fige) button[data-v="${m[1]-1}"]`);
  if(R.etat==='q'&&(ev.key==='l'||ev.key==='L'))return va('[data-r="lire"]');
  if(ev.key==='Enter'||ev.key===' '){if(t&&t.tagName==='BUTTON'&&t!==document.body&&D.contains(t)&&R.etat!=='q')return;va(R.etat==='q'?'[data-r="suite"]':'[data-r="go"]');}});
// feux d'artifice (or, blanc, violet) derrière l'affiche et dans le quiz ; arrêtés dès qu'ils ne sont plus à l'écran
const Feux={F:[],n:0,
  tir(w,h){const q=window.REV_ON,pc=q&&w>=1000,x=pc?w*(Math.random()<.5?.02+Math.random()*.06:.92+Math.random()*.06):q?w*(.12+Math.random()*.76):w*(Math.random()<.5?.06+Math.random()*.14:.8+Math.random()*.14),y=h*(pc?.2+Math.random()*.6:q?.72+Math.random()*.2:.28+Math.random()*.34),c=['#FFC02E','#9B7BFF','#FFE58A'][this.n++%3],k=26+Math.floor(Math.random()*12),v=(window.REV_ON?1.7:1)+Math.random()*.9;for(let i=0;i<k;i++){const a=i/k*6.283,u=v*(.75+Math.random()*.35);this.F.push({x,y,a:u*Math.cos(a),b:u*Math.sin(a),l:1,c});}},
  pas(t){requestAnimationFrame(x=>this.pas(x));if(t-(this.t||0)<33)return;this.t=t;const c=document.querySelector(window.REV_ON?'#revF':'.rvh .rvf');if(!c||document.hidden){this.F=[];return;}
    if(!window.REV_ON){const b=c.getBoundingClientRect();if(b.bottom<0||b.top>innerHeight)return;}
    const w=c.clientWidth,h=c.clientHeight,d=Math.min(2,devicePixelRatio||1);if(!w)return;if(c.width!==Math.round(w*d)){c.width=Math.round(w*d);c.height=Math.round(h*d);}
    if(this.c!==c){this.c=c;this.F=[];this.q=0;}const g=c.getContext('2d');g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h);
    if(t>(this.q||0)){this.tir(w,h);this.q=t+(window.REV_ON?1000:650)+Math.random()*500;}
    const op=window.REV_ON?.75:.95;this.F=this.F.filter(p=>{p.x+=p.a;p.y+=p.b;p.b+=.022;p.a*=.985;p.b*=.985;p.l-=.02;if(p.l<=0)return false;g.globalAlpha=p.l*op;g.fillStyle=p.c;g.strokeStyle=p.c;g.lineWidth=1+p.l*1.8;g.lineCap='round';g.beginPath();g.moveTo(p.x-p.a*4,p.y-p.b*4);g.lineTo(p.x,p.y);g.stroke();return true;});g.globalAlpha=1;}
};
if(!calme())requestAnimationFrame(t=>Feux.pas(t));
setInterval(()=>{const e=document.getElementById('rvCd');if(!e||document.hidden)return;const t=R.cd();if(e.textContent!==t)e.textContent=t;
  // minuit : la fête se déclenche toute seule sur l'accueil
  if(Date.now()>=MINUIT&&Date.now()<MINUIT+6e4&&!R._mn){R._mn=1;try{Confetti.burst(260);setTimeout(()=>Confetti.burst(200),700);Sound.play('epic');}catch(x){}}},1000);
// le mois est aussi crédité si les 15 minutes ont été faites dans les autres jeux, ou si le parent se connecte après coup
setInterval(()=>{try{if(!window.REV_ON&&S&&!R.fait()&&R.temps()>=CIBLE&&Date.now()<FIN_RECLAME&&Date.now()-(R._es||0)>20000)R.reclame();}catch(x){}},5000);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')try{R.garde();}catch(x){}});
try{if(new URLSearchParams(location.search).has('reveillon')){history.replaceState(null,'',location.pathname);setTimeout(()=>R.open(),500);}}catch(x){}
try{if(R.visible()&&SCR==='home'&&!modalOpen)render();}catch(x){}
})();
