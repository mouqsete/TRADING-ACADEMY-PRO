-- ============================================================
-- TRADING ACADEMY PRO - Comprehensive Seed Data
-- ============================================================

-- --------------------------------------------------------
-- LEARNING LEVELS
-- --------------------------------------------------------
INSERT INTO public.learning_levels (id, title, slug, description, order_index, icon, color, created_at)
VALUES
    (gen_random_uuid(), 'Fondations absolues', 'fondations', 'Comprendre ce qu''est le trading et comment fonctionne un marché', 1, 'Building2', 'hsl(215,80%,60%)', NOW()),
    (gen_random_uuid(), 'Lecture graphique', 'lecture-graphique', 'Apprendre à lire un graphique comme une histoire', 2, 'CandlestickChart', 'hsl(160,60%,45%)', NOW()),
    (gen_random_uuid(), 'Structure du marché', 'structure-marche', 'Comprendre la tendance et la structure des prix', 3, 'TrendingUp', 'hsl(280,60%,55%)', NOW()),
    (gen_random_uuid(), 'Supports et résistances', 'supports-resistances', 'Repérer les zones où le prix réagit', 4, 'Layers', 'hsl(40,80%,55%)', NOW()),
    (gen_random_uuid(), 'Stratégies simples', 'strategies', 'Construire des plans de trading simples et efficaces', 5, 'Target', 'hsl(350,70%,55%)', NOW()),
    (gen_random_uuid(), 'Gestion du risque', 'gestion-risque', 'Protéger son capital avant tout', 6, 'Shield', 'hsl(0,70%,50%)', NOW()),
    (gen_random_uuid(), 'Analyse complète', 'analyse-complete', 'Apprendre à faire une analyse de marché structurée', 7, 'Search', 'hsl(190,80%,50%)', NOW()),
    (gen_random_uuid(), 'Pratique guidée', 'pratique-guidee', 'Appliquer les connaissances sur des cas concrets', 8, 'Play', 'hsl(170,60%,45%)', NOW())
ON CONFLICT DO NOTHING;

-- --------------------------------------------------------
-- LEVEL 1: FONDATIONS ABSOLUES - Lessons
-- --------------------------------------------------------
INSERT INTO public.lessons (id, level_id, title, slug, description, content, estimated_minutes, order_index, created_at)
VALUES
(
    gen_random_uuid(),
    (SELECT id FROM public.learning_levels WHERE slug = 'fondations'),
    'Qu''est-ce que le trading ?',
    'fondations-quest-ce-que-le-trading',
    'Découvrir la définition du trading et son fonctionnement de base',
    $CONTENT${
        "introduction": "Le trading, c''est tout simplement l''acte d''acheter et de vendre des actifs financiers sur les marchés pour tenter de réaliser un profit. Contrairement à l''investissement long terme, le trading se fait sur des durées beaucoup plus courtes, allant de quelques minutes à plusieurs jours.",
        "explanation": "Le trading consiste à spéculer sur les mouvements de prix des actifs financiers. Un trader achète un actif s''il pense que son prix va monter, et le vend s''il anticipe une baisse. Cette activité se déroule sur des places boursières où des milliers de participants échangent en continu.\n\nLes marchés financiers sont des espaces virtuels où s''équilibrent l''offre et la demande. Lorsqu''il y a plus d''acheteurs que de vendeurs, le prix monte. Inversement, quand les vendeurs sont plus nombreux, le prix baisse. Cette mécanique simple régit l''évolution de toutes les cotations.\n\nUn trader n''achète pas nécessairement pour posséder. Sur certains marchés comme le Forex, on peut spéculer à la hausse comme à la baisse sans jamais détenir physiquement l''actif. C''est ce qu''on appelle le trading de CFD ou le trading à terme.\n\nLe trading diffère de l''investissement par son horizon temporel et ses objectifs. Un investisseur achète une action pour la conserver des années, espérant la croissance de l''entreprise. Un trader, lui, cherche à profiter des fluctuations de court terme, peu importe la direction.\n\nPour réussir, un trader doit comprendre la psychologie des marchés, maîtriser l''analyse technique et fondamentale, et surtout gérer son risque. Le trading n''est pas un jeu de hasard : c''est une compétence qui s''acquiert avec du temps, de la pratique et beaucoup de discipline.",
        "analogy": "Imagine que le trading est comme un marché aux puces géant en ligne. Des vendeurs proposent des objets à certains prix, et des acheteurs cherchent à les acheter à d''autres prix. Le prix change constamment selon l''offre et la demande. Le trading, c''est essayer d''acheter bas et revendre plus cher (ou l''inverse) au bon moment, sans jamais forcément garder l''objet chez toi.",
        "example": "Prenons l''exemple d''Anaïs qui observe l''action Tesla. Le matin, le prix est à 200 dollars. Elle pense qu''il va monter après une annonce positive. Elle achète 10 actions à 200 dollars. Dans l''après-midi, le prix atteint 205 dollars. Elle revend ses 10 actions et réalise un profit de 50 dollars (hors frais). C''est un trade simple à la hausse.",
        "keyTakeaway": "Le trading consiste à spéculer sur la hausse ou la baisse des prix d''un actif sur une durée courte, en achetant et en vendant sur les marchés financiers pour réaliser un profit.",
        "commonMistake": "Beaucoup de débutants pensent que le trading est une façon rapide de devenir riche sans effort. Ils ignorent que le trading demande de l''apprentissage, de la discipline et une gestion stricte du risque. Ce mythe mène souvent à des pertes rapides et au découragement.",
        "summary": "Le trading est l''achat et la vente d''actifs financiers sur des durées courtes pour spéculer sur les prix. Il repose sur l''équilibre entre offre et demande. Contrairement à l''investissement, il vise les fluctuations de court terme et nécessite une solide gestion du risque.",
        "exercise": {
            "question": "Quelle est la principale différence entre le trading et l''investissement ?",
            "options": [
                "Le trading se fait sur de plus courtes durées",
                "Le trading est illégal",
                "L''investissement rapporte toujours plus",
                "Le trading ne concerne que les actions"
            ],
            "correctAnswer": 0,
            "explanation": "Le trading vise à profiter des fluctuations de court terme, tandis que l''investissement consiste à détenir des actifs sur le long terme."
        }
    }$CONTENT$::jsonb,
    15, 1, NOW()
),
(
    gen_random_uuid(),
    (SELECT id FROM public.learning_levels WHERE slug = 'fondations'),
    'Les différents marchés financiers',
    'fondations-les-differents-marches',
    'Comprendre les principaux marchés où le trading a lieu',
    $CONTENT${
        "introduction": "Le trading ne se limite pas à la Bourse de Paris ou de New York. Il existe plusieurs marchés financiers dans le monde, chacun avec ses propres caractéristiques, horaires et actifs. Connaître ces marchés permet de choisir celui qui correspond le mieux à son style.",
        "explanation": "Le marché des actions, aussi appelé bourse, est le plus connu du grand public. C''est là que les entreprises cotées voient leurs titres échangés. On peut trader des actions individuelles ou des indices boursiers comme le CAC 40 ou le S&P 500, qui regroupent les principales entreprises d''un pays.\n\nLe marché des changes, ou Forex, est le plus grand marché financier au monde avec plus de 6 000 milliards de dollars échangés chaque jour. Il permet d''échanger des devises entre elles, comme l''euro contre le dollar. Le Forex est ouvert 24 heures sur 24, 5 jours sur 7.\n\nLes matières premières, comme le pétrole, l''or ou le blé, se tradent sur des marchés spécialisés appelés marchés à terme. Ces actifs sont sensibles aux événements géopolitiques et climatiques. Leur volatilité peut offrir de belles opportunités mais aussi des risques élevés.\n\nLes cryptomonnaies constituent un marché très récent et particulièrement volatil. Le Bitcoin, l''Ethereum et des milliers d''autres tokens s''échangent sur des plateformes dédiées. Ce marché fonctionne 24 heures sur 24, 7 jours sur 7.\n\nChaque marché a ses spécificités : horaires, volatilité, réglementation, frais de transaction. Un bon trader choisit son marché en fonction de ses disponibilités, de son capital et de sa tolérance au risque.",
        "analogy": "Pense aux marchés financiers comme aux différents quartiers d''une immense ville. La Bourse, c''est le centre-ville classique avec ses grandes enseignes. Le Forex, c''est l''aéroport international où circulent toutes les devises du monde. Les matières premières, c''est le port industriel. Les cryptos, c''est le nouveau quartier trendy qui ne dort jamais. Chaque quartier a ses règles et son ambiance.",
        "example": "Marc est disponible le soir après son travail. Il choisit de trader le Forex car ce marché est ouvert en continu et très actif à 20h lors de l''ouverture de la session américaine. Il peut ainsi trader l''EUR/USD pendant quelques heures chaque soir, ce qui ne serait pas possible sur les actions françaises fermées à 17h30.",
        "keyTakeaway": "Les principaux marchés sont les actions, le Forex, les matières premières et les cryptomonnaies. Chacun a ses horaires, sa volatilité et ses règles propres.",
        "commonMistake": "Les débutants essaient souvent de trader tous les marchés en même temps. Ils passent d''une action à une crypto, puis au Forex, sans maîtriser aucun. Cette dispersion empêche de comprendre les spécificités de chaque marché et mène à des erreurs coûteuses.",
        "summary": "Il existe quatre grands marchés financiers : actions, Forex, matières premières et cryptomonnaies. Chacun possède des horaires, une volatilité et une réglementation différents. Choisir un seul marché au début est essentiel pour progresser sereinement.",
        "exercise": {
            "question": "Quel marché financier est ouvert 24 heures sur 24, 5 jours sur 7 ?",
            "options": [
                "Le marché des actions",
                "Le marché des changes (Forex)",
                "Le marché obligataire",
                "Le marché immobilier"
            ],
            "correctAnswer": 1,
            "explanation": "Le Forex est le marché des devises et il fonctionne en continu du dimanche soir au vendredi soir, couvrant les sessions asiatique, européenne et américaine."
        }
    }$CONTENT$::jsonb,
    12, 2, NOW()
),
(
    gen_random_uuid(),
    (SELECT id FROM public.learning_levels WHERE slug = 'fondations'),
    'Les actifs tradables',
    'fondations-les-actifs-tradables',
    'Découvrir les différents types d''actifs que l''on peut acheter et vendre',
    $CONTENT${
        "introduction": "Un actif tradable est tout instrument financier que l''on peut acheter ou vendre sur un marché. Comprendre la nature de chaque actif permet de mieux anticiper son comportement et de choisir ceux qui correspondent à sa stratégie.",
        "explanation": "Les actions représentent une part de propriété dans une entreprise. Quand tu achètes une action Apple, tu deviens très légèrement propriétaire d''Apple. Leur prix fluctue selon les résultats de l''entreprise, les annonces économiques et le sentiment des investisseurs.\n\nLes devises s''échangent par paires sur le Forex. Une paire comme EUR/USD indique combien de dollars il faut pour acheter un euro. Leur prix dépend des politiques monétaires, des taux d''intérêt et de la stabilité économique des pays concernés.\n\nLes indices boursiers mesurent la performance d''un groupe d''actions. Le CAC 40 regroupe les 40 plus grandes entreprises françaises. Trader un indice permet de spéculer sur l''économie d''un pays entier plutôt que sur une seule entreprise.\n\nLes matières premières se divisent en deux catégories : les matières premières dures (or, pétrole, cuivre) et les matières premières agricoles (blé, café, cacao). Leur prix dépend largement de l''offre et de la demande mondiale.\n\nLes cryptomonnaies sont des actifs numériques décentralisés. Elles ne dépendent d''aucune banque centrale. Leur valeur repose sur la confiance des utilisateurs, la technologie blockchain et l''adoption massive. Leur volatilité extrême offre des opportunités mais aussi des dangers importants.",
        "analogy": "Les actifs tradables sont comme différents types de fruits dans un supermarché. Les actions, ce sont les pommes classiques et populaires. Le Forex, c''est le rayon exotique où tu mélanges des saveurs différentes. Les matières premières, ce sont les produits de saison qui varient beaucoup en prix. Les cryptos, ce sont les nouveaux superfruits dont tout le monde parle mais dont personne ne connaît vraiment la valeur.",
        "example": "Sophie décide de diversifier son portefeuille. Elle achète quelques actions LVMH sur le marché français. Elle trade également la paire EUR/USD sur le Forex le soir. Enfin, elle conserve une petite position en Bitcoin. Ainsi, si un marché stagne, les autres peuvent bouger et compenser.",
        "keyTakeaway": "Les principaux actifs tradables sont les actions, les devises, les indices, les matières premières et les cryptomonnaies. Chacun réagit à des facteurs différents et présente un profil de risque unique.",
        "commonMistake": "Les novices se précipitent sur les cryptomonnaies parce qu''elles sont à la mode, sans comprendre leur volatilité extrême. Ils investissent une partie importante de leur capital et paniquent dès le premier mouvement de baisse de 20%, vendant au pire moment.",
        "summary": "Les actifs tradables incluent les actions, devises, indices, matières premières et cryptomonnaies. Chacun a ses propres caractéristiques, facteurs de prix et niveau de risque. La diversification permet de réduire les risques.",
        "exercise": {
            "question": "Que représente une action lorsque tu l''achètes ?",
            "options": [
                "Un prêt accordé à l''entreprise",
                "Une part de propriété dans l''entreprise",
                "Une obligation de travailler pour l''entreprise",
                "Un contrat à terme sur l''entreprise"
            ],
            "correctAnswer": 1,
            "explanation": "Une action représente une fraction de propriété dans une entreprise. En l''achetant, tu deviens actionnaire et possèdes une petite part de cette société."
        }
    }$CONTENT$::jsonb,
    14, 3, NOW()
),
(
    gen_random_uuid(),
    (SELECT id FROM public.learning_levels WHERE slug = 'fondations'),
    'Le fonctionnement des ordres',
    'fondations-le-fonctionnement-des-ordres',
    'Comprendre comment passer un ordre d''achat ou de vente sur les marchés',
    $CONTENT${
        "introduction": "Pour trader, il faut passer des ordres sur une plateforme de trading. Un ordre est une instruction que tu donnes à ton broker pour acheter ou vendre un actif à un certain prix. Comprendre les différents types d''ordres est essentiel pour exécuter ses trades correctement.",
        "explanation": "L''ordre au marché est le plus simple. Il t''assure une exécution immédiate au meilleur prix disponible. C''est rapide mais tu ne maîtrises pas exactement le prix auquel tu seras exécuté, surtout si le marché est volatile.\n\nL''ordre limite te permet de fixer toi-même le prix d''achat ou de vente. Par exemple, tu peux placer un ordre limite d''achat à 150 dollars sur une action cotée actuellement à 155 dollars. Ton ordre ne s''exécutera que si le prix descend à 150 dollars ou en dessous.\n\nL''ordre stop, ou ordre stop-loss, est une protection. Il déclenche automatiquement la vente de ton actif si le prix atteint un niveau que tu as défini. C''est l''un des outils les plus importants pour limiter tes pertes et préserver ton capital.\n\nLe spread est la différence entre le prix d''achat (bid) et le prix de vente (ask) proposés par le marché. Si le bid est à 100 et l''ask à 100,05, le spread est de 0,05. C''est un coût invisible mais réel que tu payes à chaque trade.\n\nLa liquidité représente la facilité avec laquelle un actif peut être acheté ou vendu sans affecter son prix. Un actif très liquide comme l''EUR/USD accepte d''énormes ordres sans bouger. Un actif peu liquide peut monter ou baisser brutalement dès qu''un gros ordre arrive.",
        "analogy": "Passer un ordre, c''est comme commander au drive d''un fast-food. L''ordre au marché, c''est dire : ''Je prends ce qu''il y a de prêt maintenant !'' L''ordre limite, c''est dire : ''Je veux ce burger, mais seulement s''il est à 5 euros, pas 7.'' Le stop loss, c''est dire à ton ami : ''Si la file d''attente dépasse 10 voitures, annule la commande et partons.''",
        "example": "Julien veut acheter l''action TotalEnergies qui cote 60 euros. Il pense que 58 euros serait un meilleur prix d''entrée. Il place un ordre limite d''achat à 58 euros. Deux jours plus tard, le marché baisse et son ordre s''exécute à 58 euros. Il a ainsi obtenu un meilleur prix sans surveiller son écran en permanence.",
        "keyTakeaway": "Les ordres au marché s''exécutent immédiatement, les ordres limites te laissent contrôler ton prix d''entrée, et les stops protègent ton capital. Le spread et la liquidité influencent la qualité de ton exécution.",
        "commonMistake": "Les débutants utilisent presque exclusivement des ordres au marché par impatience. Ils se retrouvent souvent exécutés à un mauvais prix en période de volatilité. Apprendre à utiliser les ordres limites permet d''obtenir de meilleurs prix et d''éviter les exécutions désavantageuses.",
        "summary": "Les ordres sont les instructions envoyées au marché pour acheter ou vendre. Les ordres au marché offrent la rapidité, les ordres limites offrent le contrôle du prix, et les ordres stop protègent contre les pertes excessives. Le spread représente un coût de transaction implicite.",
        "exercise": {
            "question": "Quel type d''ordre permet d''acheter un actif uniquement si son prix atteint un niveau spécifique ?",
            "options": [
                "Un ordre au marché",
                "Un ordre limite",
                "Un ordre stop loss",
                "Un ordre trailing stop"
            ],
            "correctAnswer": 1,
            "explanation": "L''ordre limite te permet de définir le prix exact auquel tu souhaites acheter ou vendre. L''ordre ne s''exécute que si le marché atteint ce prix."
        }
    }$CONTENT$::jsonb,
    16, 4, NOW()
),
(
    gen_random_uuid(),
    (SELECT id FROM public.learning_levels WHERE slug = 'fondations'),
    'Les styles de trading',
    'fondations-les-styles-de-trading',
    'Découvrir les différentes approches temporelles du trading',
    $CONTENT${
        "introduction": "Tous les traders n''opèrent pas sur les mêmes durées. Certains prennent des positions pendant quelques secondes, d''autres les gardent plusieurs semaines. Choisir un style adapté à ta personnalité et à ton emploi du temps est crucial pour réussir.",
        "explanation": "Le scalping est le style le plus rapide. Le scalpeur prend des dizaines de positions par jour, chacune durant de quelques secondes à quelques minutes. Il vise de très petits profits à chaque trade mais accumule ces gains. Ce style demande une concentration extrême, un bon capital et des frais de transaction faibles.\n\nLe day trading consiste à ouvrir et fermer toutes ses positions dans la même journée. Le day trader ne laisse jamais de position ouverte la nuit pour éviter les surprises du lendemain. Il analyse les graphiques sur des timeframes courtes comme la 5 minutes ou la 15 minutes.\n\nLe swing trading se fait sur plusieurs jours à plusieurs semaines. Le swing trader cherche à capturer les mouvements importants entre deux points de retournement. Il utilise des timeframes plus élevées comme l''heure ou la journée et nécessite moins de temps d''écran que le day trading.\n\nLe trading de position ressemble davantage à l''investissement. Les positions sont tenues sur des semaines, des mois voire des années. Ce style se base davantage sur l''analyse fondamentale et les grandes tendances économiques.\n\nIl n''existe pas de meilleur style en soi. Un étudiant avec peu de temps préférera le swing trading le week-end. Un retraité disponible toute la journée pourra tester le day trading. L''important est de rester constant dans son approche et de ne pas changer de style à chaque perte.",
        "analogy": "Les styles de trading sont comme les durées de location d''un véhicule. Le scalping, c''est la location à la minute d''un scooter en ville pour une course rapide. Le day trading, c''est la location d''une voiture pour la journée entière. Le swing trading, c''est louer un van pour un week-end. Le trading de position, c''est acheter une voiture pour plusieurs années. Chaque durée a ses avantages et ses contraintes.",
        "example": "Thomas travaille à temps plein comme comptable. Il ne peut pas surveiller ses écrans toute la journée. Il choisit le swing trading : le dimanche soir, il analyse ses graphiques en daily, place ses ordres avec des stops et des targets, puis laisse le marché travailler pendant la semaine. Il ne consacre que quelques heures par semaine au trading.",
        "keyTakeaway": "Les quatre principaux styles sont le scalping, le day trading, le swing trading et le trading de position. Chacun demande un temps d''écran, un capital et une psychologie différents.",
        "commonMistake": "Beaucoup de débutants choisissent le scalping parce qu''ils pensent que plus on trade, plus on gagne. En réalité, le scalping est le style le plus difficile et le plus stressant. Sans expérience, ces nombreux trades mènent à des pertes répétées à cause des spreads et des frais.",
        "summary": "Le scalping, le day trading, le swing trading et le trading de position correspondent à des durées de détention différentes. Le choix du style dépend de ton temps disponible, de ta capacité à gérer le stress et de ton capital. La constance dans un style est plus importante que le style lui-même.",
        "exercise": {
            "question": "Quel style de trading consiste à ne jamais laisser de position ouverte overnight ?",
            "options": [
                "Le swing trading",
                "Le day trading",
                "Le trading de position",
                "Le scalping uniquement"
            ],
            "correctAnswer": 1,
            "explanation": "Le day trading impose de fermer toutes les positions avant la fin de la session de trading pour éviter les risques liés aux événements nocturnes."
        }
    }$CONTENT$::jsonb,
    13, 5, NOW()
),
-- --------------------------------------------------------
-- LEVEL 2: LECTURE GRAPHIQUE - Lessons
-- --------------------------------------------------------
(
    gen_random_uuid(),
    (SELECT id FROM public.learning_levels WHERE slug = 'lecture-graphique'),
    'Introduction aux graphiques',
    'lecture-graphique-introduction',
    'Apprendre ce qu''est un graphique de prix et pourquoi il est indispensable',
    $CONTENT${
        "introduction": "Un graphique de prix est l''outil de base de tout trader. C''est une représentation visuelle de l''évolution d''un actif sur une période donnée. Savoir lire un graphique, c''est comme savoir lire une carte avant de partir en voyage.",
        "explanation": "Un graphique affiche le prix d''un actif sur l''axe vertical et le temps sur l''axe horizontal. Chaque point du graphique correspond au prix à un moment précis. En reliant ces points, on obtient une ligne qui montre la direction générale du marché.\n\nL''échelle du graphique peut être linéaire ou logarithmique. L''échelle linéaire montre les variations en valeur absolue : un mouvement de 1 euro est toujours représenté par la même distance. L''échelle logarithmique montre les variations en pourcentage : un doublement de prix occupe toujours la même distance visuelle, ce qui est plus adapté aux longues périodes.\n\nLe timeframe, ou unité de temps, détermine ce que représente chaque point ou bougie sur le graphique. Sur un graphique en 1 heure, chaque bougie résume une heure de cotation. En daily, chaque bougie représente une journée entière. Changer de timeframe change complètement la perspective sur le marché.\n\nUn graphique permet d''identifier immédiatement si le prix monte, baisse ou stagne. Il révèle les zones où le prix a rebondi, les niveaux qu''il a eu du mal à franchir, et la force des mouvements. Sans graphique, trader serait comme conduire les yeux bandés.\n\nLes plateformes de trading offrent de nombreux outils pour personnaliser tes graphiques : couleurs, types d''affichage, indicateurs techniques, lignes de dessin. À ce stade, l''important est de garder ton graphique simple et lisible. Trop d''informations visuelles nuisent à l''analyse.",
        "analogy": "Un graphique de trading, c''est comme le compteur de vitesse et le GPS de ta voiture. Sans ça, tu ne sais pas à quelle vitesse tu vas, ni dans quelle direction, ni s''il y a un virage dangereux devant. Le graphique te donne la vitesse du marché, sa direction, et les obstacles à venir.",
        "example": "Karim ouvre son graphique EUR/USD en daily. Il voit immédiatement que le prix est dans une hausse depuis trois mois, avec des pics de plus en plus hauts. Il remarque aussi une ligne horizontale à 1,10 où le prix a déjà rebondi deux fois. Cette information visuelle lui suffit pour anticiper que 1,10 est une zone d''achat intéressante.",
        "keyTakeaway": "Le graphique est la représentation visuelle de l''évolution des prix. Il permet d''identifier la direction, les zones clés et la force du marché en un coup d''œil.",
        "commonMistake": "Les débutants surchargent leurs graphiques avec des dizaines d''indicateurs colorés. Le résultat ressemble à une œuvre d''art abstraite incompréhensible. Un graphique propre avec quelques lignes pertinentes est bien plus efficace qu''un tableau de bord surchargé.",
        "summary": "Le graphique affiche l''évolution du prix dans le temps sur deux axes. Le timeframe choisi change la perspective. Un graphique épuré est l''outil indispensable pour toute analyse technique.",
        "exercise": {
            "question": "Que représente l''axe horizontal sur un graphique de trading ?",
            "options": [
                "Le volume des échanges",
                "Le temps",
                "La volatilité",
                "Le nombre de traders"
            ],
            "correctAnswer": 1,
            "explanation": "L''axe horizontal (abscisse) représente le temps, tandis que l''axe vertical (ordonnée) représente le prix de l''actif."
        }
    }$CONTENT$::jsonb,
    14, 1, NOW()
),
(
    gen_random_uuid(),
    (SELECT id FROM public.learning_levels WHERE slug = 'lecture-graphique'),
    'Les types de graphiques',
    'lecture-graphique-types-de-graphiques',
    'Comparer les graphiques en ligne, en barres et en bougies',
    $CONTENT${
        "introduction": "Il existe plusieurs façons de représenter les prix sur un graphique. Les trois principales sont le graphique en ligne, le graphique en barres et le graphique en bougies japonaises. Chacun offre un niveau d''information différent.",
        "explanation": "Le graphique en ligne est le plus simple. Il relie les prix de clôture successifs par une ligne continue. Il est facile à lire et montre clairement la tendance générale. Cependant, il ne donne aucune information sur ce qui s''est passé entre l''ouverture et la clôture de chaque période.\n\nLe graphique en barres offre plus de détails. Chaque barre verticale représente une période. Le trait horizontal gauche indique le prix d''ouverture, le trait horizontal droit indique le prix de clôture, et les extrémités haute et basse de la barre montrent le plus haut et le plus bas de la période. Si la clôture est au-dessus de l''ouverture, la barre est souvent verte ; sinon, elle est rouge.\n\nLe graphique en bougies japonaises reprend le même principe que les barres mais avec un corps coloré entre l''ouverture et la clôture. Ce corps épais rend la lecture beaucoup plus intuitive. Une bougie verte ou blanche signifie que les acheteurs ont dominé la séance. Une bougie rouge ou noire indique que les vendeurs ont pris le contrôle.\n\nLa bougie japonaise est devenue le standard dans le trading moderne car elle permet de voir immédiatement la force du mouvement et la psychologie du marché. La taille du corps, la longueur des mèches et la couleur donnent des indices précieux sur la balance des forces entre acheteurs et vendeurs.\n\nLe choix du type de graphique dépend de ton niveau et de ton style. Les débutants peuvent commencer par les bougies car elles sont les plus informatives et les plus utilisées. Les graphiques en ligne peuvent servir pour avoir une vue d''ensemble très rapide.",
        "analogy": "Les types de graphiques sont comme les différentes définitions d''une photo. Le graphique en ligne, c''est une photo floue qui te montre juste le sujet général. Le graphique en barres, c''est une photo standard avec quelques détails. Le graphique en bougies, c''est une photo 4K ultra-détaillée où tu vois chaque nuance de lumière et d''ombre.",
        "example": "Lea compare le graphique en ligne et le graphique en bougies de l''action L''Oréal sur une semaine. Sur le graphique en ligne, elle voit simplement une montée progressive. Sur le graphique en bougies, elle remarque qu''une bougie rouge avec une très longue mèche haute a marqué un rejet brutal des prix vers le haut, signalant une forte pression vendeuse à ce niveau. Cette information est invisible sur le graphique en ligne.",
        "keyTakeaway": "Les bougies japonaises sont le type de graphique le plus utilisé car elles montrent l''ouverture, la clôture, le plus haut et le plus bas de chaque période de manière visuelle et intuitive.",
        "commonMistake": "Certains débutants restent bloqués sur les graphiques en ligne parce qu''ils les trouvent plus simples. Ils ratent ainsi des informations cruciales comme les rejets, les mèches et la force relative des sessions. Passer aux bougies est une étape indispensable.",
        "summary": "Les trois types principaux sont la ligne, les barres et les bougies japonaises. Les bougies offrent le plus d''informations visuelles et sont le standard du trading. Le choix dépend du niveau de détail nécessaire à ton analyse.",
        "exercise": {
            "question": "Quel type de graphique montre le prix d''ouverture, de clôture, le plus haut et le plus bas avec un corps coloré ?",
            "options": [
                "Le graphique en ligne",
                "Le graphique en aires",
                "Le graphique en bougies japonaises",
                "Le graphique en points et figures"
            ],
            "correctAnswer": 2,
            "explanation": "Les bougies japonaises affichent ces quatre informations via le corps coloré (open/close) et les mèches (high/low)."
        }
    }$CONTENT$::jsonb,
    12, 2, NOW()
),
(
    gen_random_uuid(),
    (SELECT id FROM public.learning_levels WHERE slug = 'lecture-graphique'),
    'Les bougies japonaises',
    'lecture-graphique-bougies-japonaises',
    'Maîtriser la lecture et l''interprétation des bougies japonaises',
    $CONTENT${
        "introduction": "La bougie japonaise est l''unité de base de l''analyse technique moderne. Chaque bougie raconte une histoire sur la bataille entre acheteurs et vendeurs pendant une période donnée. Apprendre à la lire, c''est apprendre à écouter le marché.",
        "explanation": "Une bougie se compose d''un corps rectangulaire et de deux mèches (ou ombres), une au-dessus et une en dessous. Le haut du corps correspond au prix d''ouverture si la bougie est rouge, ou au prix de clôture si elle est verte. Le bas du corps correspond à l''inverse. Les mèches représentent les extrêmes atteints pendant la période.\n\nUne bougie verte avec un long corps indique que les acheteurs ont été très dominants. Le prix a ouvert bas, est monté fortement et a clôturé près de son maximum. C''est un signe de force haussière. À l''inverse, une bougie rouge avec un long corps montre la domination des vendeurs.\n\nUne bougie avec de longues mèches haute et basse et un petit corps s''appelle un doji. Elle indique une indécision du marché : ni les acheteurs ni les vendeurs n''ont réussi à imposer leur direction. Le doji apparaît souvent aux points de retournement ou de pause dans une tendance.\n\nUne bougie avec une très longue mèche basse et un petit corps en haut s''appelle un marteau. Elle signifie que les vendeurs ont poussé le prix très bas, mais les acheteurs sont revenus fortement pour clôturer près du sommet. C''est un signe potentiel de reprise haussière après une baisse.\n\nLa séquence des bougies est aussi importante que chaque bougie individuelle. Trois bougies rouges de plus en plus petites suivies d''une grosse bougie verte peuvent former un pattern de retournement. L''analyse des bougies nécessite de regarder à la fois la forme individuelle et le contexte global.",
        "analogy": "Une bougie japonaise, c''est comme un résumé sportif d''un match. Le score final (clôture) te dit qui a gagné, mais les statistiques du match (mèches et corps) te disent si la victoire a été facile ou si le match a été très serré. Un match gagné 1-0 avec une possession de 90% n''a pas la même signification qu''un match gagné 1-0 avec une possession de 50%.",
        "example": "Sur le graphique de l''or en 4 heures, Antoine observe une bougie rouge avec une énorme mèche basse à 1 900 dollars. Le prix est descendu jusqu''à 1 885 mais est remonté clôturer à 1 898. Cette longue mèche basse indique un rejet violent des prix bas. Antoine interprète cela comme un signe que les acheteurs défendent ce niveau et il prépare un achat.",
        "keyTakeaway": "Chaque bougie japonaise raconte l''histoire de la bataille entre acheteurs et vendeurs. Le corps montre qui a gagné la session, et les mèches montrent jusqu''où le perdant a poussé avant de reculer.",
        "commonMistake": "Les novices regardent une seule bougie isolée et en tirent des conclusions hâtives. Une bougie marteau n''est haussière que si elle apparaît après une baisse. Dans une tendance haussière, elle peut simplement signaler une pause. Le contexte est toujours plus important que la forme seule.",
        "summary": "Les bougies japonaises composées d''un corps et de mèches informent sur l''ouverture, la clôture, le plus haut et le plus bas. Leur couleur, taille et forme révèlent la psychologie du marché. Il faut toujours les interpréter dans leur contexte.",
        "exercise": {
            "question": "Qu''indique une bougie avec un très petit corps et de longues mèches haute et basse ?",
            "options": [
                "Une forte tendance haussière",
                "Une indécision entre acheteurs et vendeurs",
                "Une domination totale des vendeurs",
                "Un gap de prix important"
            ],
            "correctAnswer": 1,
            "explanation": "Un petit corps avec de longues mèches, appelé doji, signale que ni les acheteurs ni les vendeurs n''ont réussi à imposer leur direction. C''est un signe d''indécision."
        }
    }$CONTENT$::jsonb,
    16, 3, NOW()
),
(
    gen_random_uuid(),
    (SELECT id FROM public.learning_levels WHERE slug = 'lecture-graphique'),
    'Les patterns de bougies',
    'lecture-graphique-patterns-de-bougies',
    'Reconnaître les combinaisons de bougies qui signalent des retournements ou des continuations',
    $CONTENT${
        "introduction": "Certaines combinaisons de bougies forment des patterns récurrents que les traders observent depuis des siècles. Ces patterns ne garantissent pas l''avenir, mais ils indiquent des probabilités intéressantes quand ils apparaissent au bon endroit.",
        "explanation": "L''engulfing haussier se forme lorsqu''une petite bougie rouge est suivie d''une très grande bougie verte qui recouvre entièrement le corps de la première. Cela signifie que les acheteurs ont repris le contrôle brutalement après une phase de faiblesse. Ce pattern est particulièrement fiable en bas de tendance baissière.\n\nL''engulfing baissier est l''inverse : une petite bougie verte suivie d''une grande bougie rouge qui englobe la précédente. Les vendeurs ont pris le dessus. Ce pattern est significatif en haut de tendance haussière, surtout s''il apparaît près d''une résistance.\n\nLe pattern étoile du matin se compose de trois bougies : une longue bougie rouge, une petite bougie avec un gap baissier, puis une longue bougie verte. Il indique un retournement haussier après une baisse prolongée. L''étoile du soir est son inverse et annonce un retournement baissier.\n\nLe pattern de l''homme pendu ressemble au marteau mais apparaît en haut de tendance. Il a un petit corps en haut et une longue mèche basse. Même si les acheteurs ont clôturé haut, la longue mèche basse montre que les vendeurs ont testé les eaux. C''est un avertissement de faiblesse haussière.\n\nIl est crucial de comprendre qu''aucun pattern n''est infaillible. Un engulfing haussier au milieu d''une tendance baissière n''a pas la même valeur qu''en bas de tendance. La confirmation par le volume, la tendance générale et les niveaux techniques augmente considérablement la fiabilité d''un pattern.",
        "analogy": "Les patterns de bougies sont comme les panneaux de signalisation sur la route. Un panneau ''Stop'' à une intersection est très utile, mais un ''Stop'' au milieu d''une autoroute déserte n''a pas le même sens. De même, un pattern de retournement n''est pertinent que s''il apparaît au bon endroit du graphique, comme un stop à un croisement dangereux.",
        "example": "Pierre surveille l''indice S&P 500 après une baisse de deux semaines. Sur le niveau de support des 4 200 points, il observe un pattern étoile du matin parfait : une grosse bougie rouge, un petit doji avec un gap, puis une bougie verte puissante. Le lendemain, le prix continue de monter. Pierre entre en position d''achat avec un stop sous le plus bas du pattern.",
        "keyTakeaway": "Les patterns comme l''engulfing et l''étoile du matin signalent des probabilités de retournement ou de continuation. Ils doivent toujours être confirmés par le contexte, la tendance et les niveaux clés.",
        "commonMistake": "Les débutants apprennent une dizaine de patterns par cœur et les cherchent partout. Ils oublient que la majorité des patterns échouent si le contexte n''est pas favorable. Un pattern sans confirmation de volume et sans support/résistance pertinent n''est qu''une jolie forme sans valeur prédictive.",
        "summary": "Les patterns de bougies sont des combinaisons de deux à trois bougies qui signalent des probabilités de retournement ou de continuation. Leur fiabilité dépend énormément du contexte et de leur emplacement sur le graphique.",
        "exercise": {
            "question": "Quel pattern est composé d''une petite bougie rouge suivie d''une grande bougie verte qui l''englobe ?",
            "options": [
                "L''étoile du matin",
                "L''engulfing haussier",
                "Le doji",
                "L''homme pendu"
            ],
            "correctAnswer": 1,
            "explanation": "L''engulfing haussier se forme quand une grande bougie verte recouvre entièrement le corps d''une petite bougie rouge précédente, signalant un retournement à la hausse."
        }
    }$CONTENT$::jsonb,
    15, 4, NOW()
),
(
    gen_random_uuid(),
    (SELECT id FROM public.learning_levels WHERE slug = 'lecture-graphique'),
    'L''importance du volume',
    'lecture-graphique-importance-du-volume',
    'Comprendre comment le volume confirme ou invalide un mouvement de prix',
    $CONTENT${
        "introduction": "Le volume représente le nombre d''actifs échangés pendant une période. C''est la mesure de la participation au marché. Un mouvement de prix sans volume est comme une voiture qui roule sans carburant : il risque de s''arrêter très vite.",
        "explanation": "Le volume se mesure généralement en nombre d''actions, de lots ou de contrats échangés. Sur le graphique, il apparaît souvent sous forme d''histogramme en bas de l''écran. Une barre de volume haute signifie beaucoup d''échanges, tandis qu''une barre basse indique un marché calme et peu participatif.\n\nUne hausse des prix accompagnée d''un volume croissant est un signe de santé. Cela signifie que de plus en plus de participants croient à la hausse et entrent sur le marché. C''est une confirmation que le mouvement est solide et probablement durable.\n\nÀ l''inverse, une hausse des prix sur un volume décroissant est suspecte. Elle suggère que le mouvement manque de conviction. Peu de traders participent, et la hausse pourrait s''effondrer dès que les derniers acheteurs fatigués auront passé leurs ordres. On appelle cela une divergence baissière.\n\nUn pic de volume brutal lors d''une bougie particulière est souvent significatif. Il peut marquer un point de panique où les vendeurs lâchent leurs positions en masse, ou un point d''euphorie où tout le monde achète. Ces pics marquent généralement des tournants importants du marché.\n\nLe volume est particulièrement utile pour confirmer les breakout. Quand le prix casse une résistance importante, un volume élevé confirme que le mouvement est légitime. Si le breakout se fait sur un volume faible, il y a de fortes chances que ce soit un faux signal, appelé fakeout.",
        "analogy": "Le volume, c''est comme le bruit dans un stade de football. Si une équipe marque un but et que le stade explose de joie, le but est important et motive l''équipe. Si une équipe marque dans un stade silencieux, personne n''y croit vraiment et la motivation manque. Le prix, c''est le but. Le volume, c''est le bruit des supporters.",
        "example": "Le prix de l''action Air Liquide casse une résistance majeure à 160 euros. Clara remarque que le volume de cette session est trois fois supérieur à la moyenne. Elle interprète ce breakout comme solide car beaucoup de participants valident la cassure. Elle achète. Inversement, sur un autre actif, elle voit un breakout sur volume faible et décide d''attendre, évitant ainsi un fakeout.",
        "keyTakeaway": "Le volume mesure la participation au marché. Une hausse avec volume croissant est saine. Une hausse avec volume faible est suspecte. Le volume confirme la force d''un mouvement ou d''un breakout.",
        "commonMistake": "Beaucoup de débutants ignorent complètement le volume et ne regardent que le prix. Ils se font piéger par des mouvements qui semblent puissants mais qui s''effondrent le lendemain parce qu''il n''y avait aucune conviction derrière. Le volume est le détecteur de mensonges du marché.",
        "summary": "Le volume indique le nombre d''actifs échangés et mesure la conviction des participants. Il confirme la solidité des tendances et la légitimité des breakouts. Un mouvement de prix sans volume manque de fiabilité.",
        "exercise": {
            "question": "Que signifie une hausse des prix accompagnée d''un volume décroissant ?",
            "options": [
                "Un mouvement très fort et durable",
                "Un manque de conviction et un mouvement suspect",
                "Une période de accumulation institutionnelle",
                "Un signal d''achat irréfutable"
            ],
            "correctAnswer": 1,
            "explanation": "Une hausse sans volume croissant indique que peu de participants soutiennent le mouvement. C''est une divergence baissière qui suggère que la hausse pourrait s''inverser rapidement."
        }
    }$CONTENT$::jsonb,
    13, 5, NOW()
),
-- --------------------------------------------------------
-- LEVEL 3: STRUCTURE DU MARCHÉ - Lessons
-- --------------------------------------------------------
(
    gen_random_uuid(),
    (SELECT id FROM public.learning_levels WHERE slug = 'structure-marche'),
    'Comprendre la tendance',
    'structure-marche-comprendre-la-tendance',
    'Apprendre à identifier la direction générale du marché',
    $CONTENT${
        "introduction": "La tendance est la direction générale dans laquelle se déplace le prix sur une période donnée. C''est le concept le plus fondamental en analyse technique. Trader dans le sens de la tendance, c''est naviguer avec le vent plutôt que contre lui.",
        "explanation": "Une tendance haussière se caractérise par une série de sommets de plus en plus hauts et de creux de plus en plus hauts. Même s''il y a des baisses temporaires, la direction globale est vers le haut. Les acheteurs contrôlent le marché et chaque correction est rachetée par de nouveaux entrants.\n\nUne tendance baissière se manifeste par des creux de plus en plus bas et des sommets de plus en plus bas. Les vendeurs dominent. Chaque rebond est vendu par ceux qui veulent sortir de leurs positions ou spéculer à la baisse. Trader à la hausse dans une tendance baissière est extrêmement risqué.\n\nUn marché en range, ou sans tendance, évolue entre deux niveaux horizontaux : un support en bas et une résistance en haut. Le prix oscille sans direction claire. Dans ce cas, les traders attendent généralement une cassure de l''un des niveaux pour prendre position dans la nouvelle direction.\n\nLa tendance existe à plusieurs échelles simultanément. Le prix peut être haussier en daily mais baissier en 15 minutes. C''est pourquoi l''analyse multi-timeframe est cruciale. Un trade à l''achat sur la 15 minutes a plus de chances de réussir si la tendance daily est aussi haussière.\n\nUne phrase célèbre dit : ''La tendance est ton amie''. Cela ne signifie pas qu''il faut aveuglément acheter une hausse. Cela signifie que la probabilité est de ton côté quand tu trades dans le sens de la tendance dominante. Les corrections contre la tendance sont des pièges pour les impatients.",
        "analogy": "La tendance, c''est comme le courant d''une rivière. Si tu nages dans le même sens que le courant, tu avances vite sans trop d''effort. Si tu nages contre le courant, tu t''épuises et tu risques de reculer malgré tes efforts. Le trader intelligent nage avec le courant et utilise les petits tourbillons (corrections) pour se repositionner, pas pour aller contre le flux.",
        "example": "Sur le graphique daily du Bitcoin, Lucas observe que depuis six mois, chaque nouveau sommet dépasse le précédent et chaque creux se forme au-dessus du précédent. C''est une tendance haussière claire. Quand le prix corrige de 10%, Lucas ne panique pas. Il voit une opportunité d''achat à meilleur prix dans le sens de la tendance plutôt qu''un signal de vente.",
        "keyTakeaway": "La tendance haussière montre des sommets et creux ascendants. La tendance baissière montre des sommets et creux descendants. Trader dans le sens de la tendance augmente considérablement les probabilités de succès.",
        "commonMistake": "Les débutants essaient constamment de prévoir le retournement de tendance. Ils vendent dès les premiers signes de hausse en pensant que ''ça monte trop''. En réalité, les tendances durent bien plus longtemps qu''on ne le pense. Chercher à les contrer systématiquement mène à des pertes cumulées.",
        "summary": "La tendance est la direction générale du prix définie par les sommets et creux successifs. Elle peut être haussière, baissière ou latérale. La tendance existe à plusieurs timeframes et trader dans son sens est un principe fondamental.",
        "exercise": {
            "question": "Comment se caractérise une tendance haussière ?",
            "options": [
                "Des sommets de plus en plus bas et des creux de plus en plus bas",
                "Des sommets de plus en plus hauts et des creux de plus en plus hauts",
                "Un prix qui oscille entre deux niveaux horizontaux",
                "Des bougies rouges uniquement"
            ],
            "correctAnswer": 1,
            "explanation": "Une tendance haussière se reconnaît à ses sommets ascendants et ses creux ascendants. Même les corrections restent au-dessus des niveaux précédents."
        }
    }$CONTENT$::jsonb,
    14, 1, NOW()
),
(
    gen_random_uuid(),
    (SELECT id FROM public.learning_levels WHERE slug = 'structure-marche'),
    'Les sommets et les creux',
    'structure-marche-sommets-et-creux',
    'Maîtriser l''identification des points de retournement structurels',
    $CONTENT${
        "introduction": "Les sommets et les creux sont les points où le prix change de direction. Ils forment le squelette de la structure du marché. Apprendre à les identifier permet de comprendre où le marché a été et où il pourrait aller.",
        "explanation": "Un sommet, ou ''high'', est un point où le prix monte, s''arrête, puis redescend. C''est un niveau où les vendeurs ont été plus forts que les acheteurs. Sur un graphique, un sommet ressemble à la pointe d''une montagne. Quand un sommet dépasse le précédent, cela confirme la force haussière.\n\nUn creux, ou ''low'', est l''inverse : un point où le prix baisse, s''arrête, puis remonte. C''est là que les acheteurs ont repoussé les vendeurs. Un creux plus haut que le précédent indique que les acheteurs entrent de plus en plus tôt, signe de force.\n\nLes sommets et creux ne sont pas toujours parfaits. Le marché est bruyant et un pic isolé ne constitue pas forcément un sommet significatif. Les traders structuraux regardent plutôt les ''swing highs'' et ''swing lows'', c''est-à-dire les points de retournement visibles sur le timeframe analysé, en ignorant le bruit de court terme.\n\nQuand un sommet précédent est dépassé à la hausse, cela s''appelle un ''break of structure'' haussier. Le marché montre qu''il a assez d''énergie pour franchir un obstacle précédent. Quand un creux précédent est cassé à la baisse, c''est un break of structure baissier, signalant une perte de force des acheteurs.\n\nLa distance entre les sommets et les creux donne une idée de la volatilité. Des oscillations larges indiquent un marché nerveux et imprévisible. Des oscillations resserrées suggèrent une compression qui précède souvent une explosion de volatilité.",
        "analogy": "Les sommets et creux sont comme les vagues de la mer. Chaque vague monte jusqu''à un certain point (sommet) puis se retire jusqu''à un certain point (creux). Si chaque vague monte plus haut sur la plage que la précédente, la marée monte. Si chaque vague atteint moins loin, la marée descend. Le trader lit la marée en observant ces vagues.",
        "example": "Sur le CAC 40 en daily, Nora identifie un creux à 6 800 points, puis un sommet à 7 100. Le prix corrige jusqu''à 6 900 (creux plus haut), puis repart à la hausse. Quand il dépasse 7 100, Nora note un break of structure haussier. Les creux ascendants et la cassure du sommet confirment une tendance haussière solide.",
        "keyTakeaway": "Les sommets et creux sont les points de retournement du prix. Leur organisation définit la structure du marché. Les creux ascendants et les sommets ascendants confirment une tendance haussière.",
        "commonMistake": "Les novices se perdent dans les micro-mouvements et essaient de marquer chaque petit pic comme un sommet. Ils finissent avec une structure illisible. Il faut se concentrer sur les swing highs et lows significatifs, ceux qui sautent aux yeux sans zoomer excessivement.",
        "summary": "Les sommets et creux forment la structure du marché. Leur succession définit la tendance. Les break of structure se produisent quand un sommet ou un creux précédent est dépassé, signalant un changement de force entre acheteurs et vendeurs.",
        "exercise": {
            "question": "Que signifie un creux plus haut que le précédent dans une tendance ?",
            "options": [
                "Que les vendeurs deviennent plus agressifs",
                "Que les acheteurs entrent plus tôt et que la tendance haussière se renforce",
                "Que le marché va forcément s''effondrer",
                "Que le volume est anormalement faible"
            ],
            "correctAnswer": 1,
            "explanation": "Un creux ascendant montre que les acheteurs interviennent à des niveaux de plus en plus élevés, ce qui est un signe de force haussière et de confiance dans la tendance."
        }
    }$CONTENT$::jsonb,
    15, 2, NOW()
),
(
    gen_random_uuid(),
    (SELECT id FROM public.learning_levels WHERE slug = 'structure-marche'),
    'Les phases de marché',
    'structure-marche-phases-de-marche',
    'Comprendre les quatre états du marché : accumulation, tendance, distribution, tendance inverse',
    $CONTENT${
        "introduction": "Le marché n''est jamais totalement aléatoire. Il alterne entre quatre phases distinctes : accumulation, hausse, distribution et baisse. Comprendre dans quelle phase on se trouve permet d''adapter sa stratégie au lieu de lutter contre le marché.",
        "explanation": "L''accumulation est la phase où les ''gros'' joueurs, comme les institutions, achètent discrètement. Le prix oscille dans un range étroit sur une longue période. Le volume est souvent faible car personne ne veut attirer l''attention. C''est une phase de consolidation avant l''explosion haussière.\n\nLa phase de hausse, ou markup, commence quand le prix casse la résistance du range d''accumulation. Le mouvement est souvent rapide et puissant. Les particuliers remarquent enfin la hausse et se précipitent à l''achat, alimentant encore le mouvement. C''est la phase où il faut être positionné à l''achat.\n\nLa distribution est la phase où les institutions commencent à vendre leurs positions aux particuliers euphoriques. Le prix oscille à nouveau dans un range, mais cette fois en haut de la tendance. Les médias sont optimistes, tout le monde parle de cet actif. C''est le moment le plus dangereux pour acheter.\n\nLa phase de baisse, ou markdown, démarre quand le prix casse le support du range de distribution. Les vendeurs prennent le contrôle. Les particuliers qui ont acheté en haut paniquent et vendent, accentuant la chute. C''est la phase où il faut être vendeur ou rester à l''écart.\n\nCes phases ne sont pas toujours parfaitement nettes. Des accumulations peuvent échouer et devenir des distributions. Cependant, reconnaître la structure générale aide à éviter les erreurs classiques comme acheter en haut de distribution ou vendre en bas de accumulation.",
        "analogy": "Les phases de marché sont comme les saisons de l''année. L''accumulation, c''est l''hiver : tout semble mort, mais sous la neige, la vie se prépare. La hausse, c''est le printemps : tout bourgeonne et pousse vite. La distribution, c''est l''été : le soleil brille, tout le monde est dehors, mais l''automne approche. La baisse, c''est l''automne : les feuilles tombent et il fait de plus en plus froid. Un fermier intelligent sème au printemps et récolte en été, pas l''inverse.",
        "example": "L''action Nvidia passe six mois à osciller entre 400 et 450 dollars. Le volume est faible. C''est l''accumulation. Puis elle casse 450 avec un volume énorme et monte en deux mois à 700 dollars. C''est la hausse. Ensuite, elle stagne entre 650 et 700 pendant deux mois avec des médias enthousiastes. C''est la distribution. Enfin, elle casse 650 et retombe à 500. Les traders qui ont reconnu ces phases ont su quand acheter et quand vendre.",
        "keyTakeaway": "Le marché alterne entre accumulation, hausse, distribution et baisse. Chaque phase a ses caractéristiques propres. Acheter en accumulation et vendre en distribution est le principe fondamental du trading de position.",
        "commonMistake": "Le grand public achète généralement en fin de phase de hausse ou en distribution, attiré par les médias et l''euphorie. Ils vendent en panique en pleine phase de baisse, réalisant leurs pertes au pire moment. Comprendre les phases permet d''éviter ce piège psychologique.",
        "summary": "Les quatre phases du marché sont accumulation, hausse, distribution et baisse. Elles reflètent le cycle psychologique des participants. Reconnaître la phase actuelle permet d''adapter sa stratégie et d''éviter d''acheter ou de vendre au mauvais moment.",
        "exercise": {
            "question": "Quelle phase correspond à une consolidation en haut de tendance où les institutions vendent discrètement ?",
            "options": [
                "L''accumulation",
                "La distribution",
                "Le markup",
                "La liquidation"
            ],
            "correctAnswer": 1,
            "explanation": "La distribution est la phase où les gros acteurs vendent leurs positions aux petits investisseurs, généralement après une forte hausse et dans un range en haut de tendance."
        }
    }$CONTENT$::jsonb,
    16, 3, NOW()
),
(
    gen_random_uuid(),
    (SELECT id FROM public.learning_levels WHERE slug = 'structure-marche'),
    'Le Break of Structure (BOS)',
    'structure-marche-break-of-structure',
    'Comprendre le concept de cassure structurelle et son importance',
    $CONTENT${
        "introduction": "Le Break of Structure, ou BOS, est un concept central de l''analyse structurelle. Il se produit quand le prix dépasse un sommet ou un creux précédent, confirmant que la tendance actuelle possède encore assez d''énergie pour se poursuivre.",
        "explanation": "Dans une tendance haussière, un BOS haussier a lieu quand le prix dépasse le dernier sommet. Cela confirme que les acheteurs sont toujours en contrôle et que la tendance se poursuit. Chaque BOS haussier redessine la structure en créant un nouveau sommet plus élevé.\n\nDans une tendance baissière, un BOS baissier se produit quand le prix casse le dernier creux. Cela prouve que les vendeurs dominent toujours et que de nouveaux vendeurs rejoignent probablement le mouvement. Le marché continue sa descente.\n\nLe BOS est différent du CHoCH (Change of Character). Le BOS confirme la tendance actuelle, tandis que le CHoCH signale un changement potentiel de tendance. Ne pas confondre ces deux concepts est essentiel pour ne pas interpréter un signal de continuation comme un signal de retournement.\n\nUn BOS doit être net et clair. Un dépassement du sommet ou du creux par quelques micro-pips n''est pas un vrai BOS. Les traders utilisent souvent un seuil minimum ou attendent la clôture de la bougie pour valider la cassure. Un BOS qui se fait sur un volume important est bien plus fiable.\n\nLe BOS est utilisé pour placer ses stops et ses targets. Par exemple, dans une tendance haussière, le dernier creux avant le BOS devient un niveau de support important. Si ce creux est cassé ensuite, cela invalide la tendance haussière et le trader doit sortir de sa position.",
        "analogy": "Le BOS, c''est comme quand un coureur de fond bat son record personnel. S''il court 10 km en 45 minutes alors qu''avant son record était 46 minutes, il confirme qu''il est en forme et que sa progression se poursuit. S''il ne fait que 45 minutes et demie, ce n''est pas un record : c''est un mouvement dans la tendance mais pas une confirmation structurelle de nouvelle performance.",
        "example": "Sur le graphique de l''EUR/GBP, le dernier sommet était à 0,8650. Le prix corrige, fait un creux à 0,8580, puis remonte et casse 0,8650 pour atteindre 0,8680. Camille note ce BOS haussier. Elle place son stop sous le creux de 0,8580 et son target au prochain niveau de résistance majeur. Tant que 0,8580 tient, sa tendance haussière est valide.",
        "keyTakeaway": "Le BOS confirme la tendance actuelle en dépassant un sommet ou un creux précédent. Il diffère du CHoCH qui signale un changement de tendance. Un BOS clair et net sur volume élevé est un signal de continuation fiable.",
        "commonMistake": "Les débutants confondent BOS et CHoCH. Ils voient un dépassement minime d''un ancien sommet et pensent que la tendance est invalide quand le prix recule ensuite. En réalité, c''était simplement un BOS qui a échoué ou qui était trop faible. Attendre une clôture claire au-delà du niveau évite ces erreurs.",
        "summary": "Le Break of Structure confirme la poursuite d''une tendance en dépassant un sommet ou un creux précédent. Il est utilisé pour valider la force du mouvement, placer les stops et définir les objectifs.",
        "exercise": {
            "question": "Que confirme un Break of Structure (BOS) haussier ?",
            "options": [
                "Un retournement de tendance à la baisse",
                "La poursuite de la tendance haussière",
                "Une phase d''accumulation",
                "Un manque de liquidité"
            ],
            "correctAnswer": 1,
            "explanation": "Un BOS haussier confirme que la tendance haussière se poursuit en dépassant le sommet précédent, prouvant que les acheteurs gardent le contrôle."
        }
    }$CONTENT$::jsonb,
    14, 4, NOW()
),
(
    gen_random_uuid(),
    (SELECT id FROM public.learning_levels WHERE slug = 'structure-marche'),
    'Le Change of Character (CHoCH)',
    'structure-marche-change-of-character',
    'Apprendre à identifier les premiers signes d''un retournement de tendance',
    $CONTENT${
        "introduction": "Le Change of Character, ou CHoCH, est le signal qui indique qu''une tendance pourrait être en train de s''inverser. Contrairement au BOS qui confirme la tendance actuelle, le CHoCH remet en question la validité de cette tendance.",
        "explanation": "Dans une tendance haussière, un CHoCH baissier se produit quand le prix casse le dernier creux significatif à la baisse. Jusqu''alors, chaque creux était plus haut que le précédent. En cassant ce creux, le marché montre que les vendeurs ont réussi à reprendre le contrôle. C''est le premier avertissement sérieux de faiblesse.\n\nDans une tendance baissière, un CHoCH haussier a lieu quand le prix dépasse le dernier sommet significatif. Les acheteurs ont enfin assez de force pour créer un sommet plus haut, ce qui remet en cause la domination vendeuse. C''est souvent le début d''une nouvelle tendance haussière ou d''une correction importante.\n\nLe CHoCH n''est pas un signal d''entrée en soi. C''est une alerte. Un trader prudent attendra une confirmation supplémentaire, comme un retest du niveau cassé ou la formation d''un pattern de continuation dans la nouvelle direction. Trader immédiatement sur un CHoCH peut être prématuré.\n\nLe CHoCH est plus fiable sur des timeframes élevés. Un CHoCH sur un graphique daily a bien plus d''impact qu''un CHoCH sur la 5 minutes. Les traders institutionnels observent les timeframes élevés pour leurs décisions stratégiques. Un CHoCH daily peut marquer un changement de tendance pour des semaines.\n\nIl est important de noter que tous les CHoCH ne mènent pas à un retournement complet. Certains ne font que marquer une correction profonde avant que la tendance initiale ne reprenne. C''est pourquoi le CHoCH doit être combiné avec d''autres outils d''analyse comme les supports, résistances et le volume.",
        "analogy": "Le CHoCH, c''est comme quand le capitaine d''une équipe de football est remplacé pendant un match. Ce n''est pas forcément la fin du match, mais c''est un signe que quelque chose change dans la dynamique. L''équipe adverse peut en profiter, ou l''équipe peut très bien s''adapter. Le CHoCH est ce changement de capitaine : il faut observer comment le match évolue avant de parier sur le résultat final.",
        "example": "Le pétrole est en tendance baissière depuis deux mois avec des sommets de plus en plus bas. Le dernier sommet était à 78 dollars. Un jour, le prix remonte fortement et dépasse 78 dollars pour clôturer à 79,50. Julie identifie ce CHoCH haussier. Elle n''achète pas immédiatement mais attend que le prix reteste 78 dollars et rebondisse. Ce retest confirme le CHoCH et elle entre à l''achat.",
        "keyTakeaway": "Le CHoCH signale un potentiel changement de tendance en cassant le dernier creux ou sommet significatif. Contrairement au BOS, il est un avertissement d''inversion et non une confirmation de continuation.",
        "commonMistake": "Beaucoup de traders vendent tous leurs actifs ou inversent brutalement leur position dès qu''ils voient un CHoCH. En réalité, le CHoCH est une alerte qui demande confirmation. Inverser immédiatement sans retest ni confirmation expose à des faux signaux fréquents.",
        "summary": "Le Change of Character indique un possible retournement de tendance en cassant un creux ou un sommet structurel précédent. Il sert d''alerte précoce et doit être confirmé par d''autres éléments avant de prendre une décision de trading.",
        "exercise": {
            "question": "Quelle est la différence principale entre un BOS et un CHoCH ?",
            "options": [
                "Le BOS confirme la tendance actuelle, le CHoCH signale un possible changement",
                "Le BOS se forme uniquement en tendance baissière",
                "Le CHoCH est toujours un faux signal",
                "Le BOS concerne uniquement les sommets"
            ],
            "correctAnswer": 0,
            "explanation": "Le BOS confirme la poursuite de la tendance actuelle, tandis que le CHoCH remet en question cette tendance en cassant un niveau structurel clé, signalant un possible retournement."
        }
    }$CONTENT$::jsonb,
    15, 5, NOW()
),
-- --------------------------------------------------------
-- LEVEL 4: SUPPORTS ET RÉSISTANCES - Lessons
-- --------------------------------------------------------
(
    gen_random_uuid(),
    (SELECT id FROM public.learning_levels WHERE slug = 'supports-resistances'),
    'Identifier les supports',
    'supports-resistances-identifier-les-supports',
    'Apprendre à repérer les zones où les acheteurs interviennent',
    $CONTENT${
        "introduction": "Un support est une zone de prix où la baisse s''arrête et où les acheteurs reprennent le contrôle. C''est comme un plancher sous le prix. Quand le prix approche d''un support, la probabilité d''un rebond augmente.",
        "explanation": "Un support se forme là où la demande dépasse l''offre. À ce niveau, suffisamment d''acheteurs estiment que le prix est intéressant pour entrer en position. Leurs ordres d''achat absorbent les ventes et empêchent le prix de descendre plus bas.\n\nLes supports ne sont pas des lignes parfaites à un prix exact. Ce sont des zones où le prix a rebondi plusieurs fois. Une mèche qui descend légèrement sous un support ne l''invalide pas forcément. Les traders parlent de ''zones de support'' plutôt que de lignes.\n\nUn support devient plus fort à chaque test réussi. Si le prix rebondit trois fois sur le même niveau, ce support est bien établi. Cependant, plus un support est testé, plus il s''affaiblit. Chaque test épuise un peu les acheteurs. Au bout d''un moment, le support finit par céder.\n\nLes supports peuvent être horizontaux, mais aussi obliques. Une trendline haussière qui relie les creux ascendants forme un support dynamique. Le prix tend à rebondir sur cette ligne oblique. Casser une trendline haussière est souvent un signal de faiblesse.\n\nUne fois qu''un support est cassé, il se transforme souvent en résistance. Ce phénomène d''inversion des rôles est très courant. Les anciens acheteurs qui sont restés coincés dans leurs positions deviennent des vendeurs impatients quand le prix revient à leur prix d''achat, créant une résistance.",
        "analogy": "Un support, c''est comme le rebond d''un ballon sur le sol. Plus tu lances le ballon fort vers le sol, plus il rebondit haut, mais à chaque rebond il perd un peu d''énergie. Finalement, après plusieurs rebonds, le ballon finit par rouler au sol. Le support, c''est le sol. Le ballon, c''est le prix. Et l''énergie, c''est la force des acheteurs.",
        "example": "Sur l''action LVMH, Olivier remarque que le prix a rebondi trois fois sur les 750 euros au cours des six derniers mois. Il trace une zone de support entre 745 et 755 euros. Quand le prix corrige de nouveau vers cette zone avec un volume décroissant, Olivier interprète cela comme une opportunité d''achat. Il place son stop sous 740 euros et vise le dernier sommet.",
        "keyTakeaway": "Un support est une zone où les acheteurs interviennent pour empêcher la baisse. Plus il est testé, plus il devient connu, mais aussi plus fragile. Un support cassé devient souvent résistance.",
        "commonMistake": "Les débutants achètent pile sur un support sans attendre de confirmation de rebond. Le prix peut traverser le support comme un couteau dans du beurre. Attendre une bougie de retournement ou un pattern de rebond sur la zone de support augmente la probabilité de succès.",
        "summary": "Les supports sont des zones où la demande excède l''offre et où le prix tend à rebondir. Ils peuvent être horizontaux ou obliques. Leur force augmente avec le nombre de tests mais finit par s''épuiser. Un support cassé devient résistance.",
        "exercise": {
            "question": "Que se passe-t-il généralement quand un support est clairement cassé ?",
            "options": [
                "Le prix rebondit immédiatement deux fois plus haut",
                "Le support devient souvent une résistance",
                "Le marché se fige complètement",
                "Le volume chute à zéro"
            ],
            "correctAnswer": 1,
            "explanation": "Quand un support est cassé, il se transforme fréquemment en résistance. Les anciens acheteurs bloqués vendent à la reprise, créant une pression vendeuse à ce niveau."
        }
    }$CONTENT$::jsonb,
    14, 1, NOW()
),
(
    gen_random_uuid(),
    (SELECT id FROM public.learning_levels WHERE slug = 'supports-resistances'),
    'Identifier les résistances',
    'supports-resistances-identifier-les-resistances',
    'Apprendre à repérer les zones où les vendeurs reprennent le dessus',
    $CONTENT${
        "introduction": "Une résistance est l''inverse d''un support. C''est une zone de prix où la hausse s''arrête et où les vendeurs reprennent le contrôle. C''est comme un plafond au-dessus du prix que le marché a du mal à franchir.",
        "explanation": "Une résistance se forme là où l''offre dépasse la demande. À ce niveau, suffisamment de vendeurs estiment que le prix est trop élevé et vendent leurs positions. Leurs ordres de vente absorbent les achats et bloquent la progression du prix.\n\nComme pour les supports, les résistances sont des zones, pas des lignes fines. Le prix peut dépasser légèrement une résistance par une mèche avant de repartir à la baisse. Ce rejet, visible sur les bougies, est souvent un signal que la résistance est solide.\n\nUne résistance testée plusieurs fois sans être cassée devient un niveau psychologique fort. Tous les traders le voient et placent leurs ordres autour. Cela crée une sorte de prophétie auto-réalisatrice : tout le monde vend à ce niveau, donc le prix baisse effectivement.\n\nLes résistances peuvent aussi être obliques. Une trendline baissière qui relie les sommets descendants forme une résistance dynamique. Le prix a tendance à rebondir à la baisse sur cette ligne oblique. La cassure d''une trendline baissière est un signal haussier important.\n\nQuand une résistance est franchie avec conviction, elle devient souvent un support. Les anciens vendeurs qui ont vendu trop tôt deviennent des acheteurs quand le prix revient tester leur ancien niveau de vente. C''est le même phénomène d''inversion des rôles que pour les supports.",
        "analogy": "Une résistance, c''est comme le plafond de hauteur d''un gymnase. Quand tu joues au basket, tu sais que tu ne peux pas faire un dunk si le panier est plus haut que le plafond. La balle heurte le plafond et retombe. Mais si un jour le plafond est relevé (cassure de résistance), ce qui était impossible devient possible, et l''ancien plafond devient le nouveau sol.",
        "example": "Sur le graphique du CAC 40, Inès observe que le prix a été rejeté trois fois sous les 7 500 points. Elle trace une zone de résistance entre 7 480 et 7 520. Un jour, le prix monte à 7 550 avec un volume record. La résistance est cassée. Inès attend le retest de 7 520 qui tient, puis achète. L''ancienne résistance est devenue support.",
        "keyTakeaway": "Une résistance est une zone où les vendeurs empêchent la hausse de se poursuivre. Comme les supports, ce sont des zones avec une marge de tolérance. Une résistance cassée devient souvent un support.",
        "commonMistake": "Les débutants vendent pile sur une résistance sans attendre un signal de rejet. Le prix peut la franchir en force. Attendre une confirmation comme un doji, une mèche haute ou une divergence baissière sur la résistance permet de vendre avec une probabilité plus élevée.",
        "summary": "Les résistances sont des zones où l''offre excède la demande et bloque la hausse. Elles peuvent être horizontales ou obliques. Leur cassure nette sur volume élevé est un signal haussier puissant, et l''ancienne résistance devient souvent support.",
        "exercise": {
            "question": "Que devient une résistance après avoir été cassée de manière convaincante ?",
            "options": [
                "Elle disparaît définitivement",
                "Elle devient souvent un support",
                "Elle double de force",
                "Le marché devient illiquide"
            ],
            "correctAnswer": 1,
            "explanation": "Après une cassure convaincante, une résistance s''inverse souvent en support. Les anciens vendeurs rachètent et les nouveaux acheteurs défendent ce niveau."
        }
    }$CONTENT$::jsonb,
    13, 2, NOW()
),
(
    gen_random_uuid(),
    (SELECT id FROM public.learning_levels WHERE slug = 'supports-resistances'),
    'Les zones de prix clés',
    'supports-resistances-zones-de-prix',
    'Comprendre pourquoi les zones sont plus importantes que les lignes exactes',
    $CONTENT${
        "introduction": "Un concept fondamental en trading est que les supports et résistances ne sont pas des lignes mathématiques précises. Ce sont des zones de prix où le marché a réagi historiquement. Apprendre à penser en zones plutôt qu''en lignes change radicalement l''approche du trading.",
        "explanation": "Le marché est piloté par des humains et des algorithmes, pas par des règles exactes. Un ordre d''achat peut être placé à 100,10 et un autre à 100,25. Le support n''existe donc pas exactement à 100,00 mais dans une fourchette autour de ce niveau. Dessiner une ligne fine crée une fausse précision.\n\nLes zones de prix se forment là où plusieurs éléments coïncident. Par exemple, un ancien sommet, un niveau psychologique rond comme 100, et une moyenne mobile peuvent créer une zone de résistance particulièrement forte. Plus il y a de convergence, plus la zone est significative.\n\nLa largeur d''une zone dépend de la volatilité de l''actif et du timeframe. Sur une paire de devises majeure en daily, une zone de 30 pips est raisonnable. Sur une crypto en 15 minutes, la zone peut faire 2% de large. L''expérience et l''observation permettent d''affiner ces fourchettes.\n\nPenser en zones réduit le stress et améliore la gestion du risque. Si tu places ton stop exactement sous une ligne fine et que le prix la traverse de quelques centimes avant de rebondir, tu es stoppé inutilement. Avec une zone, tu acceptes le bruit du marché et places ton stop sous la zone entière.\n\nLes ''order blocks'' et les ''fair value gaps'' sont des concepts avancés qui se basent sur ces zones. Un order block est une zone où des institutions ont accumulé des positions. Ces zones restent des références même des mois après. Le prix a souvent tendance à y revenir pour y puisser de la liquidité.",
        "analogy": "Penser en lignes exactes, c''est comme essayer de marcher sur une corde raide. Penser en zones, c''est comme marcher sur un trottoir large. Sur une corde raide, une petite erreur et tu tombes. Sur un trottoir, tu as de la marge. Le marché est trop imprécis pour la corde raide ; il faut utiliser le trottoir des zones.",
        "example": "David trace un support sur l''or exactement à 1 900 dollars. Le prix descend à 1 898, le stop de David est déclenché, puis le prix remonte à 1 920. David a perdu car il pensait en ligne. Sarah, elle, avait défini une zone de support entre 1 890 et 1 905. Son stop était sous 1 890. Elle a conservé sa position et réalisé un profit de 20 dollars.",
        "keyTakeaway": "Les supports et résistances sont des zones, pas des lignes exactes. Penser en zones permet d''accepter le bruit du marché, d''éviter les stops inutiles et de mieux gérer le risque.",
        "commonMistake": "Les débutants obsessionnels tracent des lignes à des prix exacts comme 50,00 € et s''étonnent que le prix s''arrête à 49,85 € ou 50,12 €. Ils passent leur temps à recaler leurs lignes. Cette recherche de précision absolue est une source de frustration et d''erreurs de trading.",
        "summary": "Les zones de prix sont plus réalistes que les lignes fines car le marché est irrationnel et imprécis. Une zone rassemble plusieurs niveaux de confluence. Accepter cette imprécision améliore la patience et la qualité des trades.",
        "exercise": {
            "question": "Pourquoi est-il préférable de penser en zones plutôt qu''en lignes exactes pour les supports et résistances ?",
            "options": [
                "Parce que les lignes exactes sont réservées aux institutionnels",
                "Parce que le marché est imprécis et les ordres sont répartis sur une fourchette",
                "Parce que les zones sont plus faciles à tracer",
                "Parce que les lignes exactes n''existent pas sur les graphiques"
            ],
            "correctAnswer": 1,
            "explanation": "Le marché est composé d''ordres répartis sur des fourchettes de prix. Les participants ne placent pas tous leurs ordres exactement au même centime. Les zones reflètent cette réalité."
        }
    }$CONTENT$::jsonb,
    15, 3, NOW()
),
(
    gen_random_uuid(),
    (SELECT id FROM public.learning_levels WHERE slug = 'supports-resistances'),
    'Les pullbacks et extensions',
    'supports-resistances-pullbacks-et-extensions',
    'Comprendre les mouvements de correction et d''accélération dans une tendance',
    $CONTENT${
        "introduction": "Dans une tendance, le prix ne monte ou ne baisse jamais en ligne droite. Il avance par à-coups, avec des phases de correction appelées pullbacks et des phases d''accélération appelées extensions. Comprendre cette mécanique permet d''acheter au meilleur prix dans une tendance.",
        "explanation": "Un pullback est un mouvement temporaire contre la tendance principale. Dans une tendance haussière, c''est une petite baisse qui ramène le prix vers une zone de support ou une moyenne mobile. Les pullbacks sont sains : ils permettent au marché de respirer et aux retardataires d''entrer.\n\nUne extension est le mouvement violent dans le sens de la tendance qui suit souvent un pullback. C''est la phase où le prix avance vite, porté par l''énergie accumulée pendant la correction. Les extensions offrent des profits rapides mais sont plus risquées à trader car le prix est déjà loin des niveaux d''entrée optimaux.\n\nLes pullbacks se terminent souvent sur des niveaux techniques précis : ancien sommet devenu support, moyenne mobile, ligne de tendance, ou retracement de Fibonacci. Un trader patient attend que le pullback touche l''un de ces niveaux et montre des signes de reprise avant d''acheter.\n\nIl existe différents types de pullbacks. Le pullback profond reteste un support majeur. Le pullback superficiel effleure seulement une moyenne mobile. Le pullback en drapeau est une consolidation latérale après une extension. Chaque type donne des informations sur la force de la tendance.\n\nTrader les extensions directement, sans attendre de pullback, s''appelle le ''chasing''. C''est une erreur classique car le prix a soutenant déjà parcouru 70% de son mouvement. Le risk/reward devient défavorable et le stop doit être placé loin. Attendre le pullback offre un meilleur prix et un stop plus serré.",
        "analogy": "Une tendance, c''est comme un sprinteur sur une piste. Il ne peut pas courir à fond sur 400 mètres sans ralentir. Il accélère (extension), puis ralentit un peu pour reprendre son souffle (pullback), puis reaccélère. Si tu essaies de courir à côté de lui quand il est déjà à vitesse maximale, tu vas t''épuiser. Il vaut mieux attendre qu''il ralentisse pour te placer à ses côtés.",
        "example": "Dans une tendance haussière sur le Nasdaq, le prix monte de 14 000 à 14 500 points (extension), puis corrige jusqu''à 14 250 (pullback) sur l''ancien sommet. Antoine attend une bougie verte sur ce support. Il achète à 14 270 avec un stop à 14 200. Le prix repart à la hausse jusqu''à 14 800. Antoine a obtenu un excellent risk/reward en patientant pendant le pullback.",
        "keyTakeaway": "Les pullbacks sont des corrections saines contre la tendance qui offrent des points d''entrée optimaux. Les extensions sont les phases d''accélération. Attendre les pullbacks plutôt que de chasser les extensions améliore le risk/reward.",
        "commonMistake": "Les débutants voient une forte bougie verte et achètent immédiatement, croyant que la hausse va continuer. Ils entrent en extension et se retrouvent coincés quand le pullback commence. Leur stop est souvent trop large ou ils paniquent et vendent au creux du pullback.",
        "summary": "Les pullbacks sont des corrections temporaires dans une tendance. Ils offrent des points d''entrée de qualité sur des niveaux techniques. Les extensions sont les phases d''accélération. Patience et attente des pullbacks sont des vertus cardinales du trader tendanciel.",
        "exercise": {
            "question": "Pourquoi est-il généralement préférable d''entrer pendant un pullback plutôt qu''en extension ?",
            "options": [
                "Parce que les extensions sont illégales",
                "Parce que le pullback offre un meilleur prix et un stop plus serré",
                "Parce que le marché ne monte jamais en extension",
                "Parce que les pullbacks durent plus longtemps"
            ],
            "correctAnswer": 1,
            "explanation": "Entrer sur un pullback permet d''obtenir un meilleur prix d''entrée et de placer un stop plus proche, ce qui améliore considérablement le ratio risk/reward du trade."
        }
    }$CONTENT$::jsonb,
    14, 4, NOW()
),
(
    gen_random_uuid(),
    (SELECT id FROM public.learning_levels WHERE slug = 'supports-resistances'),
    'Les faux signaux et fakeouts',
    'supports-resistances-faux-signaux',
    'Apprendre à reconnaître et éviter les pièges du marché',
    $CONTENT${
        "introduction": "Un fakeout est une fausse cassure d''un support ou d''une résistance. Le prix semble franchir un niveau clé pour revenir aussitôt en arrière. Ces pièges sont délibérément créés pour inciter les traders à entrer dans la mauvaise direction avant que le marché ne reparte à l''inverse.",
        "explanation": "Les institutions et les gros traders ont besoin de liquidité pour entrer ou sortir de leurs positions. Un moyen efficace est de pousser le prix au-delà d''un support ou d''une résistance pour déclencher les stops des petits traders. Ces stops deviennent des ordres qui fournissent la liquidité nécessaire aux gros joueurs.\n\nUn fakeout haussier se produit quand le prix dépasse une résistance pour revenir rapidement en dessous. Les traders qui ont acheté la cassure sont piégés. Le fakeout baissier est l''inverse : le prix casse un support puis remonte aussitôt, piégeant les vendeurs.\n\nPour éviter les fakeouts, les traders expérimentés attendent la clôture de la bougie au-delà du niveau. Une mèche qui dépasse temporairement n''est pas suffisante. Ils attendent aussi une augmentation du volume qui confirme que la cassure est légitime.\n\nLe retest est une autre protection contre les fakeouts. Après une cassure, au lieu d''entrer immédiatement, le trader attend que le prix revienne tester l''ancien niveau et qu''il tienne. Si l''ancienne résistance devient support sur le retest, la cassure est probablement valide.\n\nLes fakeouts sont fréquents autour des niveaux psychologiques ronds (100, 1000, 50 000) car beaucoup de traders placent leurs ordres exactement sur ces chiffres. Les institutions savent cela et utilisent ces niveaux comme aimants à liquidité. C''est pourquoi il est conseillé de placer ses stops légèrement au-delà de ces chiffres ronds.",
        "analogy": "Un fakeout, c''est comme un faux départ dans une course de vitesse. Certains coureurs partent trop tôt et sont piégés. Le vrai coureur sage attend le coup de pistolet officiel. Sur le marché, le fakeout est le faux départ. Le vrai trader attend la confirmation avant de courir.",
        "example": "Le prix de l''EUR/USD approche de 1,1000, une résistance majeure. Le prix monte brièvement à 1,1015, déclenchant les stops des vendeurs. Maxime, prudent, n''a pas acheté la cassure. Il attend. Le prix retombe à 1,0980 en deux heures. C''était un fakeout. Maxime a évité une perte en attendant la confirmation qui n''est jamais venue.",
        "keyTakeaway": "Un fakeout est une fausse cassure de niveau qui piège les traders impatients. Attendre une clôture confirmée, un volume élevé ou un retest réussi permet d''éviter ces pièges.",
        "commonMistake": "Les débutants achètent instantanément dès que le prix touche un centime au-dessus d''une résistance. Ils se font piéger par les mèches et les fakeouts. Apprendre à attendre la confirmation sauve plus de capital que n''importe quel indicateur.",
        "summary": "Les fakeouts sont des cassures trompeuses utilisées pour générer de la liquidité. Attendre une clôture au-delà du niveau, un volume confirmé et un retest réussi permet d''éviter d''être piégé. La patience est la meilleure protection.",
        "exercise": {
            "question": "Quelle est une méthode efficace pour éviter les fakeouts ?",
            "options": [
                "Acheter instantanément dès le franchissement",
                "Attendre la clôture de la bougie au-delà du niveau",
                "Augmenter le levier pour compenser",
                "Ignorer les supports et résistances"
            ],
            "correctAnswer": 1,
            "explanation": "Attendre la clôture d''une bougie au-delà du niveau filtre de nombreux fakeouts temporaires causés par des mèches isolées."
        }
    }$CONTENT$::jsonb,
    16, 5, NOW()
),
-- --------------------------------------------------------
-- LEVEL 5: STRATÉGIES SIMPLES - Lessons
-- --------------------------------------------------------
(
    gen_random_uuid(),
    (SELECT id FROM public.learning_levels WHERE slug = 'strategies'),
    'Stratégie de suivi de tendance',
    'strategies-suivi-de-tendance',
    'Apprendre à trader dans le sens de la tendance dominante',
    $CONTENT${
        "introduction": "La stratégie de suivi de tendance est la plus intuitive et la plus utilisée par les traders débutants comme professionnels. Elle consiste simplement à acheter dans une tendance haussière et à vendre dans une tendance baissière. C''est le ''vent dans les voiles'' du trading.",
        "explanation": "La première étape est d''identifier la tendance sur le timeframe de référence. Si les sommets et les creux sont ascendants, la tendance est haussière. Si les sommets et les creux sont descendants, elle est baissière. Trader dans le sens de cette tendance, c''est choisir le chemin de la moindre résistance.\n\nLe point d''entrée optimal dans une tendance haussière se situe sur un pullback vers un support. Cela peut être une ancienne résistance devenue support, une moyenne mobile, ou une trendline haussière. Le trader attend que le pullback s''arrête et qu''une bougie de reprise se forme.\n\nLe stop loss se place sous le dernier creux significatif ou sous la zone de support où le pullback s''est arrêté. Si ce niveau est cassé, cela signifie que la tendance est probablement terminée ou que le pullback était en réalité un retournement.\n\nL''objectif de prise de profit peut être le prochain sommet connu, une résistance majeure, ou un ratio risk/reward fixe comme 1:2 ou 1:3. Certains traders préfèrent laisser courir leur position tant que la structure haussière reste intacte, en déplaçant leur stop au fur et à mesure.\n\nCette stratégie demande de la patience car les meilleurs points d''entrée n''apparaissent pas tous les jours. Un trader tendanciel passe souvent plus de temps à attendre qu''à trader. L''erreur est de vouloir forcer des trades quand le prix est déjà en extension, loin de tout niveau d''entrée raisonnable.",
        "analogy": "Trader avec la tendance, c''est comme faire du surf. Tu ne nages pas contre les vagues pour attraper une vague. Tu attends la bonne vague, tu te positionnes dans le bon sens, et tu laisses la vague te porter. Si tu essaies de surfer contre la vague, tu te fais écraser. La tendance, c''est la vague. Le trader, c''est le surfeur.",
        "example": "Le pétrole est en tendance haussière daily avec des sommets et creux ascendants. Un pullback ramène le prix à la trendline haussière. Laura attend une bougie marteau sur cette trendline avec un volume en hausse. Elle achète à 82 dollars, place son stop à 79,50 et vise 88 dollars. La tendance repart et elle atteint son target en deux semaines.",
        "keyTakeaway": "La stratégie de suivi de tendance consiste à acheter les pullbacks dans une tendance haussière et à vendre les rebonds dans une tendance baissière. C''est la stratégie la plus intuitive et statistiquement la plus fiable.",
        "commonMistake": "Les débutants comprennent le concept mais manquent de patience. Ils achètent en pleine extension car ils ont peur de manquer le mouvement. Résultat : ils entrent à un prix défavorable avec un stop trop loin. Quand le pullback arrive, ils paniquent et vendent au pire moment.",
        "summary": "La stratégie de suivi de tendance vise à entrer sur des pullbacks dans le sens de la tendance dominante. Le stop se place sous le dernier creux et le target sur la prochaine résistance. La patience est le facteur clé de succès.",
        "exercise": {
            "question": "Où se place idéalement le point d''entrée dans une stratégie de suivi de tendance haussière ?",
            "options": [
                "En pleine extension haussière",
                "Sur un pullback vers un support",
                "Quand le prix casse un support",
                "Aléatoirement n''importe où"
            ],
            "correctAnswer": 1,
            "explanation": "Dans une stratégie de suivi de tendance, on attend que le prix corrige (pullback) vers un support ou une trendline pour entrer au meilleur prix avec un stop serré."
        }
    }$CONTENT$::jsonb,
    14, 1, NOW()
),
(
    gen_random_uuid(),
    (SELECT id FROM public.learning_levels WHERE slug = 'strategies'),
    'Stratégie de trading en range',
    'strategies-trading-en-range',
    'Apprendre à trader les marchés sans tendance entre un support et une résistance',
    $CONTENT${
        "introduction": "Quand le prix n''a pas de direction claire, il oscille souvent entre un support et une résistance. On dit alors que le marché est en range ou en consolidation. Cette configuration offre une stratégie simple : acheter le support et vendre la résistance.",
        "explanation": "Un range se forme quand l''offre et la demande sont équilibrées. Ni les acheteurs ni les vendeurs n''arrivent à prendre le contrôle. Le prix rebondit entre un plancher (support) et un plafond (résistance). Ces oscillations peuvent durer des jours, des semaines ou des mois.\n\nLa stratégie de base consiste à acheter près du support avec un stop légèrement en dessous, et à vendre près de la résistance avec un stop légèrement au-dessus. Le profit potentiel est la hauteur du range moins les stops. C''est une stratégie mécanique qui fonctionne tant que le range tient.\n\nIl est crucial d''attendre des signaux de rejet aux extrémités du range. Acheter pile sur le support sans attendre un rebond expose à un risque de cassure. Une bougie de rejet, un doji ou une divergence sur les oscillateurs peut confirmer que le rebond est probable.\n\nLa cassure d''un range est un événement majeur. Si le prix franchit la résistance avec force, il libère souvent un mouvement puissant égal à la hauteur du range. Certains traders attendent cette cassure plutôt que de trader à l''intérieur du range. C''est une stratégie de breakout que nous verrons dans la leçon suivante.\n\nUn range devient plus risquable au fil du temps. Après plusieurs allers-retours, la probabilité de cassure augmente. Le marché finit toujours par sortir d''un range. Le trader en range doit donc rester vigilant et réduire sa taille de position à chaque test des extrémités.",
        "analogy": "Un range, c''est comme une balle dans un couloir étroit. Elle rebondit sur le mur de gauche, puis sur le mur de droite. Tant que les murs tiennent, tu sais à peu près où elle va aller. Mais si un mur s''effondre, la balle part très vite dans cette direction. Trader le range, c''est jouer avec les rebonds. Trader le breakout, c''est attendre que le mur s''effondre.",
        "example": "L''action Sanofi oscille entre 90 et 95 euros depuis un mois. Chaque fois que le prix approche de 90, il rebondit. Chaque fois qu''il approche de 95, il baisse. Thomas achète à 91 avec un stop à 89,50. Il vend à 94. Il répète cette opération trois fois avec succès. Au quatrième test de 90, le prix casse et tombe à 87. Thomas perd sur ce trade, mais ses trois gains précédents couvrent largement cette perte.",
        "keyTakeaway": "La stratégie de range consiste à acheter près du support et vendre près de la résistance. Elle est mécanique mais nécessite des signaux de confirmation aux extrémités. Le range finit toujours par casser.",
        "commonMistake": "Les débutants achètent au milieu du range parce que ''le prix a l''air bon marché''. Ils se retrouvent coincés dans une zone sans momentum, où le prix peut stagner longtemps. Les meilleurs points d''entrée en range sont proches des extrémités, pas au centre.",
        "summary": "Le trading en range exploite les oscillations entre un support et une résistance. La stratégie achète le support et vend la résistance avec des signaux de confirmation. La vigilance est de mise car tout range finit par être cassé.",
        "exercise": {
            "question": "Quelle est la stratégie de base dans un marché en range ?",
            "options": [
                "Acheter le support et vendre la résistance",
                "Acheter la résistance et vendre le support",
                "Acheter au milieu du range",
                "Attendre sans rien faire"
            ],
            "correctAnswer": 0,
            "explanation": "Dans un range, la stratégie classique consiste à acheter près du support (bas du range) et à vendre ou prendre ses profits près de la résistance (haut du range)."
        }
    }$CONTENT$::jsonb,
    13, 2, NOW()
),
(
    gen_random_uuid(),
    (SELECT id FROM public.learning_levels WHERE slug = 'strategies'),
    'Stratégie de breakout',
    'strategies-breakout',
    'Apprendre à trader la cassure des niveaux clés pour capturer les grands mouvements',
    $CONTENT${
        "introduction": "Un breakout se produit quand le prix franchit de manière convaincante un support ou une résistance importante. Ces cassures libèrent souvent de puissants mouvements directionnels. Savoir trader les breakouts permet de capturer les départs de tendance au bon moment.",
        "explanation": "Un breakout haussier survient quand le prix casse une résistance avec force et conviction. Cela signifie que l''équilibre entre acheteurs et vendeurs a été rompu au profit des acheteurs. De nouveaux entrants se joignent au mouvement, créant une bouffée d''oxygène haussière.\n\nTous les breakouts ne sont pas égaux. Un breakout convaincant se caractérise par un volume élevé, une bougie avec un long corps, et une clôture nette au-delà du niveau. Un breakout sur volume faible ou avec une mèche seulement est suspect et risque d''être un fakeout.\n\nDeux approches existent pour trader un breakout. La première consiste à acheter dès la cassure avec un stop sous le niveau cassé. La deuxième, plus prudente, attend le retest de l''ancienne résistance devenue support. Cette seconde approche offre un meilleur prix d''entrée mais risque de manquer le mouvement si le prix ne reteste pas.\n\nLa taille du mouvement attendu après un breakout est souvent égale à la hauteur de la consolidation précédente. Si le prix a consolidé 10 euros entre 50 et 60, et qu''il casse 60, le target théorique est à 70 euros. Cette mesure s''appelle l''objectif de breakout ou projection de range.\n\nLes breakouts baissiers fonctionnent de la même manière mais à l''envers. Le prix casse un support majeur, souvent avec une accélération brutale. Les stops des acheteurs se déclenchent en cascade, alimentant la baisse. Vendre un breakout baissier demande une grande discipline car aller à contre-courant de l''optimisme naturel est psychologiquement difficile.",
        "analogy": "Un breakout, c''est comme quand trop de monde essaie de sortir d''une salle par une porte étroite. Tant que la porte est fermée, tout le monde reste coincé et patiente. Mais dès que quelqu''un l''ouvre suffisamment, tout le monde se précipite vers la sortie en même temps, créant un flot puissant et rapide. La porte, c''est la résistance. La foule, c''est le prix.",
        "example": "Le prix de l''or consolide pendant trois mois entre 1 900 et 2 000 dollars. Un jour, avec l''annonce d''une baisse des taux d''intérêt, le prix casse 2 000 avec un volume triplé. Sarah attend le retest de 2 000 qui tient parfaitement. Elle achète à 2 010, place son stop à 1 980 et vise 2 100 (hauteur du range ajoutée au point de cassure). Le mouvement se déroule sur deux semaines.",
        "keyTakeaway": "Un breakout est la cassure convaincante d''un niveau clé, souvent suivie d''un mouvement directionnel puissant. Le volume et la clôture nette confirment sa validité. Le retest offre une entrée plus sûre.",
        "commonMistake": "Les débutants achètent chaque micro-dépassement d''un niveau. Ils ne vérifient pas le volume ni la clôture. Résultat : ils se font piéger par des dizaines de fakeouts. Un vrai breakout est rare et spectaculaire. Il ne faut pas trader chaque petite mèche au-delà d''une résistance.",
        "summary": "La stratégie de breakout vise à entrer quand le prix casse un support ou une résistance avec conviction. Le volume confirme, le retest offre une entrée sûre, et la hauteur de la consolidation donne un target. C''est une stratégie de capture des grands mouvements.",
        "exercise": {
            "question": "Quelle est la meilleure confirmation d''un breakout valide ?",
            "options": [
                "Une mèche qui dépasse brièvement le niveau",
                "Une clôture nette au-delà du niveau avec volume élevé",
                "Un tweet d''un influenceur",
                "Une bougie doji sur le niveau"
            ],
            "correctAnswer": 1,
            "explanation": "Une clôture nette au-delà du niveau avec un volume supérieur à la moyenne confirme que la cassure est soutenue par de vrais participants, pas juste une mèche temporaire."
        }
    }$CONTENT$::jsonb,
    15, 3, NOW()
),
(
    gen_random_uuid(),
    (SELECT id FROM public.learning_levels WHERE slug = 'strategies'),
    'Critères d''entrée en position',
    'strategies-criteres-dentree',
    'Apprendre à vérifier plusieurs conditions avant d''ouvrir un trade',
    $CONTENT${
        "introduction": "Un bon trader ne se précipite pas. Avant chaque entrée, il vérifie une liste de critères qui augmentent la probabilité de succès. Ces critères forment ce qu''on appelle un ''plan de trading'' ou une ''checklist''. Suivre cette discipline évite les trades impulsifs et émotionnels.",
        "explanation": "Le premier critère est la tendance. Le prix doit être dans une tendance claire ou sur le point de former un breakout. Entrer dans un marché sans direction, où le prix oscille aléatoirement, revient à jouer à pile ou face. La tendance est le fondement de tout trade.\n\nLe deuxième critère est le niveau technique. Le prix doit se trouver sur une zone de support, de résistance, ou de breakout clairement identifiée. Un trade sans niveau de référence est un trade sans boussole. Le niveau définit où placer le stop et le target.\n\nLe troisième critère est le signal d''entrée. C''est la confirmation que le prix réagit sur le niveau. Cela peut être une bougie de rejet, un pattern de retournement, un CHoCH, ou un croisement d''indicateurs. Ce signal est le feu vert qui autorise l''entrée.\n\nLe quatrième critère est le ratio risk/reward. Avant d''entrer, le trader calcule le profit potentiel par rapport au risque pris. Si le stop est à 100 et le target à 102, le ratio est de 1:1, ce qui est insuffisant. Les traders professionnels visent un minimum de 1:2 ou 1:3.\n\nLe cinquième critère est le contexte global. Y a-t-il une news économique majeure dans cinq minutes ? Le marché est-il dans une période de faible liquidité comme le midi ? Ces facteurs externes peuvent invalider un setup technique parfait. Un bon trader regarde le calendrier économique avant de trader.",
        "analogy": "Les critères d''entrée, c''est comme la checklist d''un pilote d''avion avant le décollage. Il vérifie le carburant, les ailes, le moteur, la météo, et les instruments. Si un seul élément critique est défaillant, il ne décolle pas. Le pilote impulsif qui saute dans le cockpit sans vérifier finit généralement mal. Le trader, c''est le pilote. Le trade, c''est le décollage.",
        "example": "Emma veut acheter l''EUR/USD. Elle vérifie : 1) La tendance daily est haussière. 2) Le prix est sur un support à 1,0850. 3) Une bougie marteau s''est formée sur la 4 heures. 4) Son target est à 1,0950 et son stop à 1,0820, soit un ratio de 1:3,3. 5) Il n''y a pas de news majeure aujourd''hui. Tous les feux sont au vert. Elle entre en position avec confiance.",
        "keyTakeaway": "Avant chaque trade, vérifie la tendance, le niveau technique, le signal d''entrée, le ratio risk/reward et le contexte global. Cette checklist discipline évite les erreurs impulsives et améliore la constance des résultats.",
        "commonMistake": "Les débutants voient une belle bougie verte et entrent immédiatement sans vérifier aucun critère. Ils ignorent la tendance générale, n''ont pas de niveau de stop clair, et ne savent même pas où prendre leurs profits. Ces trades ''au feeling'' sont responsables de la majorité des pertes.",
        "summary": "Les critères d''entrée forment une checklist obligatoire avant chaque trade : tendance, niveau, signal, risk/reward et contexte. Respecter cette discipline sépare le trader amateur du trader professionnel.",
        "exercise": {
            "question": "Pourquoi le ratio risk/reward est-il un critère important avant d''entrer en position ?",
            "options": [
                "Il détermine la couleur des bougies",
                "Il mesure si le potentiel de gain vaut le risque pris",
                "Il empêche les ordres limites de s''exécuter",
                "Il est obligatoire par la loi"
            ],
            "correctAnswer": 1,
            "explanation": "Le ratio risk/reward compare le profit potentiel (distance jusqu''au target) au risque (distance jusqu''au stop). Un ratio favorable comme 1:2 signifie que tu risques 1 pour gagner 2."
        }
    }$CONTENT$::jsonb,
    14, 4, NOW()
),
(
    gen_random_uuid(),
    (SELECT id FROM public.learning_levels WHERE slug = 'strategies'),
    'Construire un plan de trade',
    'strategies-plan-de-trade',
    'Apprendre à structurer chaque décision de trading avant de cliquer',
    $CONTENT${
        "introduction": "Un plan de trade est la feuille de route écrite avant chaque opération. Il définit pourquoi tu entres, où tu places ton stop, où tu prends tes profits, et quelle part de ton capital tu risques. Trader sans plan, c''est comme naviguer sans carte ni boussole.",
        "explanation": "La première partie du plan est la raison d''entrée. Elle doit être objective et basée sur ton analyse. Par exemple : ''Achat sur retest du support 1,0850 avec bougie marteau en 4H dans une tendance daily haussière.'' Cette phrase résume tout le raisonnement. Si tu ne peux pas l''écrire simplement, ton setup n''est pas clair.\n\nLa deuxième partie définit le stop loss. Il doit être placé à un niveau qui invalide ton raisonnement. Si tu achètes sur un support, ton stop va sous ce support. Le stop n''est pas un coût à minimiser : c''est ton filet de sécurité. Le calcul du risque en pourcentage de ton capital se fait à partir de cette distance.\n\nLa troisième partie fixe le ou les objectifs de profit. Le premier target peut être une résistance proche. Le deuxième target peut être une résistance majeure ou une projection de mouvement. Certains traders ferment une partie de leur position au premier target et laissent courir le reste avec un stop suiveur.\n\nLa quatrième partie concerne la taille de la position. Elle dépend de ton capital, du risque que tu acceptes de prendre (généralement 1 à 2% par trade), et de la distance jusqu''au stop. Une distance de stop large impose une position plus petite pour conserver le même risque en euros.\n\nLa cinquième partie inclut les scénarios alternatifs. Que fais-tu si le prix stagne ? Si une news survient ? Si le prix atteint ton target plus vite que prévu ? Anticiper ces situations évite de prendre des décisions émotionnelles en cours de trade. Un bon plan couvre le meilleur scénario comme le pire.",
        "analogy": "Un plan de trade, c''est comme le script d''un film. Le réalisateur sait exactement quelles scènes il doit tourner, où placer la caméra, et comment les acteurs doivent jouer. S''il improvisait sur le plateau, le film serait chaotique. Le trader est le réalisateur. Le marché est le décor. Le plan de trade est le script qui garde le contrôle de la situation.",
        "example": "Avant d''acheter l''action Apple, Noémie écrit son plan : ''Entrée à 185$ sur support daily. Stop à 179$ (risque 6$). Target 1 à 195$ (ratio 1:1,6). Target 2 à 205$ (ratio 1:3,3). Taille : 50 actions pour risquer 300$ sur un capital de 30 000$ (1%). Si la news iPhone sort demain, je ferme Target 1 avant la news et je laisse courir le reste avec stop à l''entrée.''",
        "keyTakeaway": "Un plan de trade écrit définit la raison d''entrée, le stop, les targets, la taille de position et les scénarios alternatifs. Il transforme le trading émotionnel en activité disciplinée et reproductible.",
        "commonMistake": "Les débutants pensent qu''un plan de trade est réservé aux professionnels. Ils entrent avec juste une idée vague : ''Ça a l''air de monter.'' Sans niveau de stop précis, ils paniquent à la première correction. Sans target, ils prennent leurs profits trop tôt ou trop tard. L''absence de plan est la principale cause des pertes répétées.",
        "summary": "Le plan de trade est un document écrit qui structure chaque décision avant l''exécution. Il inclut l''analyse, le stop, les targets, le sizing et la gestion des imprévus. C''est l''outil fondamental de la discipline en trading.",
        "exercise": {
            "question": "Que doit toujours contenir un plan de trade minimal ?",
            "options": [
                "La raison d''entrée, le stop loss, le take profit et la taille de position",
                "Uniquement le prix d''entrée",
                "Les prévisions astrologiques du jour",
                "Les opinions de tes amis"
            ],
            "correctAnswer": 0,
            "explanation": "Un plan de trade minimal doit inclure la raison d''entrée (analyse), le niveau de stop loss, le niveau de take profit et la taille de position calculée en fonction du risque accepté."
        }
    }$CONTENT$::jsonb,
    16, 5, NOW()
),
-- --------------------------------------------------------
-- LEVEL 6: GESTION DU RISQUE - Lessons
-- --------------------------------------------------------
(
    gen_random_uuid(),
    (SELECT id FROM public.learning_levels WHERE slug = 'gestion-risque'),
    'Calculer le risque par trade',
    'gestion-risque-calculer-le-risque',
    'Apprendre à définir combien de capital risquer sur chaque opération',
    $CONTENT${
        "introduction": "La gestion du risque est le pilier invisible qui sépare les traders gagnants des traders perdants. Un trader avec une stratégie moyenne mais une excellente gestion du risque survivra et progressera. Un trader avec une excellente stratégie mais une mauvaise gestion du risque finira ruiné.",
        "explanation": "Le risque par trade se mesure en pourcentage de ton capital total. La règle d''or du trading est de ne jamais risquer plus de 1 à 2% de son capital sur un seul trade. Si tu as 10 000 euros, 1% représente 100 euros de risque maximum. Cela signifie que si ton stop est déclenché, tu perds 100 euros, pas 1 000.\n\nCette règle protège contre les séries de pertes inévitables. Même les meilleurs traders perdent 40% de leurs trades. En risquant 1% par trade, une série de 10 pertes consécutives ne représente qu''une baisse de 10% du capital. Un capital réduit de 10% peut être reconquis. Un capital réduit de 50% nécessite un gain de 100% pour revenir à l''équilibre.\n\nLe risque en pourcentage ne doit pas être confondu avec la taille de la position. Tu peux acheter pour 5 000 euros d''actions en ne risquant que 100 euros. Cela dépend de la distance entre ton prix d''entrée et ton stop loss. Plus le stop est loin, plus la position doit être petite pour maintenir le même risque en euros.\n\nLa volatilité de l''actif influence aussi le risque réel. Un actif très volatile peut sauter de 5% en quelques minutes. Si ton stop est à 2% mais que l''actif a des gaps fréquents, ton risque réel est supérieur à ce que tu penses. Adapter le risque à la volatilité est essentiel, surtout sur les cryptomonnaies.\n\nEnfin, le risque total exposé est la somme des risques de toutes les positions ouvertes. Si tu as 5 trades ouverts risquant chacun 2%, ton risque total est de 10%. C''est élevé. La plupart des traders professionnels limitent leur exposition totale à 5 ou 6% en même temps. Cela évite de perdre une part trop importante du capital si tous les marchés baissent simultanément.",
        "analogy": "La gestion du risque, c''est comme la ceinture de sécurité en voiture. Tu ne mets pas la ceinture parce que tu t''attends à avoir un accident à chaque trajet. Tu la mets parce que si un accident arrive, il ne doit pas être fatal. Le risque à 1%, c''est la ceinture. Le crash, c''est la perte. La ruine, c''est la mort.",
        "example": "Paul a un capital de 20 000 euros. Il décide de risquer 1% par trade, soit 200 euros. Il veut acheter une action à 100 euros avec un stop à 95 euros. La distance de risque est de 5 euros par action. Il peut donc acheter 40 actions (200 / 5 = 40). Sa position vaut 4 000 euros mais son risque réel est de 200 euros. Si l''action chute à 95, il perd 200 euros exactement.",
        "keyTakeaway": "Ne risque jamais plus de 1 à 2% de ton capital par trade. Le risque se calcule en fonction de la distance jusqu''au stop et de la taille de la position. La protection du capital prime sur les profits.",
        "commonMistake": "Les débutants risquent 10, 20 ou même 50% de leur capital sur un seul trade, convaincus d''avoir trouvé ''le bon''. Quand le trade tourne mal, ils perdent une part irremplaçable de leur capital. La survie en trading passe par des pertes petites et contrôlées.",
        "summary": "Le risque par trade se limite idéalement à 1-2% du capital. Il se calcule à partir de la distance stop et de la taille de position. L''exposition totale sur plusieurs trades doit aussi être contrôlée. La gestion du risque assure la survie à long terme.",
        "exercise": {
            "question": "Pourquoi est-il recommandé de ne risquer que 1 à 2% du capital par trade ?",
            "options": [
                "Parce que c''est la loi",
                "Pour survivre aux séries de pertes inévitables et protéger le capital",
                "Parce que les brokers l''imposent",
                "Parce qu''on ne peut pas risquer plus"
            ],
            "correctAnswer": 1,
            "explanation": "En risquant peu par trade, une série de pertes consécutives n''entraîne pas une ruin du capital. La survie à long terme est plus importante que le profit sur un seul trade."
        }
    }$CONTENT$::jsonb,
    15, 1, NOW()
),
(
    gen_random_uuid(),
    (SELECT id FROM public.learning_levels WHERE slug = 'gestion-risque'),
    'Le position sizing',
    'gestion-risque-position-sizing',
    'Maîtriser le calcul de la taille de position en fonction du risque',
    $CONTENT${
        "introduction": "Le position sizing est le calcul qui détermine combien d''actions, de lots ou de contrats tu achètes. C''est la traduction concrète de ta gestion du risque. Un sizing correct permet de prendre une grande position tout en risquant peu. Un sizing incorrect expose trop de capital au danger.",
        "explanation": "La formule de base est simple : Taille de position = Risque en euros / Distance jusqu''au stop. Si tu acceptes de risquer 100 euros et que ton stop est placé à 2 euros sous ton prix d''entrée, tu peux acheter 50 actions (100 / 2 = 50). C''est un calcul que tout trader doit faire avant chaque trade.\n\nLe levier modifie cette équation. Avec un levier de 10, tu contrôles 10 000 euros avec seulement 1 000 euros de marge. Le levier amplifie à la fois les gains et les pertes. Un stop à 2% avec un levier de 10 équivaut à une perte de 20% sur ta marge. Le levier est un outil dangereux entre les mains d''un débutant.\n\nLa taille de position doit aussi tenir compte de la volatilité moyenne de l''actif, mesurée par l''ATR (Average True Range). Si l''actif bouge naturellement de 3% par jour, un stop à 1% sera fréquemment touché par le bruit normal du marché. Dans ce cas, il faut soit élargir le stop et réduire la taille, soit accepter d''être stoppé plus souvent.\n\nLa règle du ''sizing proportionnel'' consiste à augmenter légèrement la taille quand tu gagnes et à la réduire quand tu perds. Cela permet de capitaliser sur les périodes de réussite et de se protéger pendant les mauvaises passes. Certains systèmes de sizing avancés, comme le Kelly Criterion, optimisent mathématiquement cette proportion.\n\nEnfin, ne jamais augmenter la taille de position par émotion. Après une série de pertes, le réflexe naturel est de vouloir ''récupérer'' en prenant une position plus grosse. C''est le chemin le plus rapide vers la ruine. La taille de position doit être mécanique, froide, et dictée par le plan avant le trade.",
        "analogy": "Le position sizing, c''est comme doser les ingrédients d''une recette. Si la recette dit ''100g de sucre'', tu ne mets pas 500g parce que tu as faim. Le goût serait imbuvable. En trading, le sizing est la quantité d''ingrédient. Le plan est la recette. Respecter les dosages garantit un résultat constant.",
        "example": "Fatima a 15 000 euros de capital. Elle risque 1%, soit 150 euros. Elle veut trader le Forex sur l''EUR/USD à 1,1000 avec un stop à 1,0950, soit 50 pips de risque. Avec un lot standard (100 000 unités), 1 pip vaut 10 euros. Elle peut donc prendre 0,03 lot (150 / (50 × 10) = 0,03). Elle contrôle 3 000 euros mais ne risque que 150 euros.",
        "keyTakeaway": "Le position sizing se calcule en divisant le risque accepté par la distance jusqu''au stop. Le levier et la volatilité doivent être pris en compte. Le sizing doit rester mécanique et froid, jamais émotionnel.",
        "commonMistake": "Les débutants fixent arbitrairement une taille de position : ''J''achète 100 actions.'' Ils ne se demandent pas ce que représente 100 actions en termes de risque. Si le stop est à 10 euros, ils risquent 1 000 euros sans le savoir. Le sizing doit partir du risque, pas du nombre d''actions rond.",
        "summary": "Le position sizing détermine le nombre d''unités achetées en fonction du risque accepté et de la distance au stop. C''est l''application concrète de la gestion du risque. Le levier amplifie les dangers et doit être utilisé avec prudence.",
        "exercise": {
            "question": "Si tu acceptes de risquer 200 euros et que ton stop est à 4 euros de ton prix d''entrée, combien d''actions peux-tu acheter ?",
            "options": [
                "20 actions",
                "50 actions",
                "100 actions",
                "800 actions"
            ],
            "correctAnswer": 1,
            "explanation": "200 euros de risque divisés par 4 euros de distance au stop donnent 50 actions. C''est le calcul de base du position sizing."
        }
    }$CONTENT$::jsonb,
    14, 2, NOW()
),
(
    gen_random_uuid(),
    (SELECT id FROM public.learning_levels WHERE slug = 'gestion-risque'),
    'Le stop loss',
    'gestion-risque-stop-loss',
    'Comprendre l''importance du stop loss et comment le placer intelligemment',
    $CONTENT${
        "introduction": "Le stop loss est l''ordre qui ferme automatiquement ta position si le prix évolue contre toi. C''est ton parachute. Sans stop loss, une seule mauvaise décision peut entraîner des pertes catastrophiques. Avec un stop loss bien placé, chaque perte est contrôlée et calculée à l''avance.",
        "explanation": "Le stop loss doit être placé à un niveau technique qui invalide ton raisonnement d''entrée. Si tu achètes sur un support, le stop va sous ce support. Si tu achètes sur un breakout, le stop retourne sous l''ancienne résistance. Le stop n''est pas une punition : c''est la reconnaissance que ton analyse était fausse.\n\nUn stop loss trop serré est stoppé par le bruit normal du marché. Si tu places ton stop à quelques centimes sous ton entrée, une micro-volatilité te sort de position avant que le trade ne fonctionne. Le stop doit laisser au prix l''espace de respirer tout en protégeant ton capital.\n\nUn stop loss trop large expose trop de capital. Si ton analyse est fausse, tu perds une somme importante. Le stop doit trouver l''équilibre entre protection du capital et tolérance au bruit de marché. L''ATR (Average True Range) aide à définir cette distance optimale.\n\nLe stop suiveur, ou trailing stop, est un stop qui se déplace dans le sens du profit. Si tu achètes à 100 et que le prix monte à 105, tu peux remonter ton stop à 102. Ainsi, même si le prix retombe, tu emportes un profit de 2 au lieu d''une perte. Le trailing stop protège les gains sans limiter artificiellement l''upside.\n\nPsychologiquement, accepter le stop loss est difficile. Personne n''aime admettre qu''il a tort. Mais le trader professionnel sait que les pertes font partie du jeu. Un stop déclenché n''est pas un échec : c''est le respect du plan. L''échec, c''est de déplacer son stop plus loin en espérant un retournement miraculeux.",
        "analogy": "Le stop loss, c''est comme le extincteur dans une cuisine. Tu ne l''utilises pas tous les jours, et tu espères ne jamais en avoir besoin. Mais s''il y a un incendie, il sauve ta maison. Un trader sans stop loss, c''est un chef sans extincteur : une petite étincelle peut tout détruire.",
        "example": "Sophie achète l''action Airbus à 150 euros sur un support majeur. Elle place son stop à 145 euros, sous le support. Son raisonnement : si 145 casse, le support n''était pas valide et la tendance s''inverse. Deux jours plus tard, une mauvaise news fait chuter l''action à 142. Le stop de Sophie se déclenche à 145. Elle perd 5 euros par action, soit 3,3%, alors que le marché a baissé de 5,3%. Son stop l''a protégée.",
        "keyTakeaway": "Le stop loss ferme une position perdante automatiquement. Il doit être placé sous un niveau technique qui invalide le trade. Ni trop serré ni trop large, il protège le capital tout en laissant au prix l''espace de respirer.",
        "commonMistake": "Le piège le plus dangereux est de déplacer son stop plus loin quand le prix approche. Le trader dit : ''Encore un peu, ça va revenir.'' Il transforme une petite perte contrôlée en une grosse perte destructrice. Respecter le stop initial est la règle d''or de la survie.",
        "summary": "Le stop loss est un ordre de protection qui ferme une position si le prix évolue défavorablement. Il se place sous un niveau technique clé. Le trailing stop protège les gains. Accepter les stops fait partie de la discipline professionnelle.",
        "exercise": {
            "question": "Où doit idéalement être placé un stop loss ?",
            "options": [
                "Au hasard sous le prix d''entrée",
                "À un niveau technique qui invalide le raisonnement du trade",
                "Exactement au prix d''entrée",
                "Très loin pour ne jamais être touché"
            ],
            "correctAnswer": 1,
            "explanation": "Le stop loss doit être positionné à un niveau technique qui prouve que le raisonnement initial était faux, comme sous un support ou sous une trendline."
        }
    }$CONTENT$::jsonb,
    16, 3, NOW()
),
(
    gen_random_uuid(),
    (SELECT id FROM public.learning_levels WHERE slug = 'gestion-risque'),
    'Le take profit',
    'gestion-risque-take-profit',
    'Apprendre à fixer des objectifs de profit réalistes et disciplinés',
    $CONTENT${
        "introduction": "Le take profit est l''ordre qui ferme ta position quand le prix atteint ton objectif de gain. C''est le pendant positif du stop loss. Savoir prendre ses profits est aussi difficile que savoir couper ses pertes. La cupidité pousse à viser trop haut ; la peur pousse à prendre ses profits trop tôt.",
        "explanation": "Un objectif de profit doit être fondé sur l''analyse technique, pas sur l''envie. Les zones de résistance, les anciens sommets, les projections de Fibonacci et la hauteur des patterns sont des bases solides pour fixer un target. Un target arbitraire comme ''Je veux gagner 500 euros'' n''a aucune valeur technique.\n\nLa stratégie du target unique consiste à fixer un seul objectif et à fermer toute la position une fois atteint. C''est simple et discipliné. Le trader sait exactement quel profit il visait et pourquoi. Cette approche convient aux débutants car elle élimine l''hésitation en cours de trade.\n\nLa stratégie du délestage consiste à fermer une partie de la position au premier target et à laisser courir le reste. Par exemple, fermer 50% au premier objectif pour sécuriser un profit, et laisser le reste viser un deuxième target avec un stop suiveur. Cette méthode combine sécurité et potentiel de gain accru.\n\nLe contexte du marché doit influencer la prise de profit. Si le prix atteint ton target mais que le volume explosé et que la tendance semble très forte, il peut être pertinent de laisser courir une partie de la position. Inversement, si une news majeure approche, prendre ses profits avant la news est sage.\n\nLa peur de rater un plus grand gain, appelée FOMO (Fear Of Missing Out), pousse à ne jamais prendre ses profits. Le prix monte, atteint le target, et le trader dit : ''Encore un peu.'' Puis le marché retourne et le profit s''évapore. Un target pré défini et respecté transforme le profit potentiel en profit réel.",
        "analogy": "Le take profit, c''est comme cueillir un fruit à maturité. Si tu le cueilles trop tôt, il est vert et pas bon. Si tu attends trop, il tombe de l''arbre et pourrit par terre. Le bon moment est quand il est mûr. Le trader qui attend trop longtemps voit ses profits pourrir sur l''arbre du marché.",
        "example": "Marc achète l''or à 1 950 dollars avec un target sur la résistance à 2 000 dollars. Quand le prix atteint 2 000, il est tenté de laisser courir. Mais il se souvient que 2 000 est une résistance testée trois fois auparavant. Il ferme 60% de sa position à 2 000 et laisse le reste avec un stop suiveur à 1 980. Le prix baisse ensuite à 1 970. Marc a sécurisé la majorité de son profit au meilleur moment.",
        "keyTakeaway": "Le take profit ferme une position gagnante à un objectif pré défini basé sur l''analyse technique. Les stratégies de délestage permettent de sécuriser des gains tout en conservant un potentiel de hausse.",
        "commonMistake": "Les débutants ferment leurs positions gagnantes trop tôt par peur de voir le profit disparaître. Ils prennent 2% de gain au lieu de 8% simplement parce qu''ils n''ont pas confiance en leur target. Apprendre à laisser courir les winners est aussi important que couper les losers.",
        "summary": "Le take profit est l''objectif de gain qui ferme une position. Il se base sur des niveaux techniques. Le délestage permet de prendre des profits partiels. Le respect des targets transforme les gains potentiels en gains réels et luttent contre la cupidité.",
        "exercise": {
            "question": "Quel est l''avantage de la stratégie de délestage (fermer une partie de la position au premier target) ?",
            "options": [
                "Elle garantit un profit maximum",
                "Elle sécurise une partie du profit tout en laissant courir le reste",
                "Elle évite d''avoir à placer un stop loss",
                "Elle est obligatoire pour tous les traders"
            ],
            "correctAnswer": 1,
            "explanation": "Le délestage permet de transformer une partie du profit potentiel en profit réel sécurisé, tout en conservant l''exposition au mouvement pour le reste de la position."
        }
    }$CONTENT$::jsonb,
    13, 4, NOW()
),
(
    gen_random_uuid(),
    (SELECT id FROM public.learning_levels WHERE slug = 'gestion-risque'),
    'Le ratio risk/reward',
    'gestion-risque-risk-reward',
    'Comprendre comment évaluer la qualité d''un trade avant de l''exécuter',
    $CONTENT${
        "introduction": "Le ratio risk/reward (ou rapport gain/perte) compare le profit potentiel d''un trade au risque pris. C''est la pierre angulaire de la rentabilité à long terme. Un trader peut gagner sur seulement 40% de ses trades et être très rentable s''il a un excellent risk/reward.",
        "explanation": "Le ratio risk/reward se calcule en divisant la distance jusqu''au take profit par la distance jusqu''au stop loss. Si ton stop est à 10 euros de risque et ton target à 30 euros de gain, le ratio est de 1:3. Cela signifie que pour chaque euro risqué, tu espères en gagner trois.\n\nUn ratio de 1:1 signifie que tu risques autant que tu espères gagner. Avec ce ratio, tu dois gagner plus de 50% de tes trades pour être rentable à cause des frais de transaction. C''est difficile à maintenir sur le long terme. La plupart des traders professionnels visent un minimum de 1:2.\n\nUn ratio de 1:3 ou supérieur offre une grande marge de confort. Même si tu ne gagnes que 35% de tes trades, tu peux être globalement profitable. Par exemple, sur 10 trades à 1:3 avec un taux de réussite de 40% : 4 gains de 300 = 1200, et 6 pertes de 100 = 600. Le résultat net est positif de 600.\n\nLe ratio ne doit pas être artificiellement gonflé. Viser un target à 1:5 en plaçant un stop ridiculement serré ne fonctionne pas car le stop sera constamment touché par le bruit. Le ratio doit être naturel, basé sur des niveaux techniques réels et une distance de stop réaliste.\n\nChaque trade ne mérite pas d''être pris. Si ton analyse ne te permet pas d''atteindre au moins un ratio de 1:2 avec un stop logique, il vaut mieux passer ton tour. Le marché offre constamment de nouvelles opportunités. Attendre le trade parfait avec un excellent risk/reward est une compétence en soi.",
        "analogy": "Le risk/reward, c''est comme choisir un pari. Si je te propose de lancer une pièce : tu perds 10 euros si c''est pile, tu gagnes 10 euros si c''est face, vas-tu jouer ? Probablement pas, car le jeu n''est pas avantageux. Mais si tu perds 10 euros si c''est pile et gagnes 30 euros si c''est face, le jeu devient intéressant même si tu perds parfois. Le trading, c''est accepter de perdre des pièces pour gagner des billets.",
        "example": "Julia identifie une opportunité sur l''action Danone. L''entrée est à 65 euros, le support est à 62 euros (stop à 3 euros de risque), et la résistance est à 71 euros (target à 6 euros de gain). Le ratio est de 1:2 (6/3). Elle considère que le trade vaut le coup. Si le ratio avait été de 1:0,8 (target à 2,40 euros), elle aurait passé son tour car le risque ne valait pas la peine.",
        "keyTakeaway": "Le ratio risk/reward compare le gain potentiel au risque pris. Un ratio d''au moins 1:2 est recommandé. Un bon ratio permet d''être rentable même avec un taux de réussite modeste.",
        "commonMistake": "Les débutants prennent des trades avec un ratio de 1:0,5 ou pire. Ils risquent 100 euros pour espérer gagner 30. Même s''ils gagnent souvent, une seule perte efface trois gains. Le manque de patience pour attendre les bons setups est la cause principale de ce déséquilibre.",
        "summary": "Le ratio risk/reward mesure la qualité d''un trade en comparant le profit potentiel au risque. Un minimum de 1:2 est souhaitable. Ce ratio permet d''être globalement rentable même en gagnant moins de la moitié des trades. La patience à attendre les bons setups est essentielle.",
        "exercise": {
            "question": "Un trader gagne 40% de ses trades avec un ratio moyen de 1:3. Quel est son résultat probable sur 10 trades de 100 euros de risque chacun ?",
            "options": [
                "Il perd de l''argent",
                "Il est à l''équilibre",
                "Il gagne de l''argent",
                "Le résultat est impossible à prévoir"
            ],
            "correctAnswer": 2,
            "explanation": "4 gains × 300 euros = 1200 euros. 6 pertes × 100 euros = 600 euros. Résultat net = +600 euros. Un bon ratio compense un taux de réussite inférieur à 50%."
        }
    }$CONTENT$::jsonb,
    14, 5, NOW()
),
-- --------------------------------------------------------
-- LEVEL 7: ANALYSE COMPLÈTE - Lessons
-- --------------------------------------------------------
(
    gen_random_uuid(),
    (SELECT id FROM public.learning_levels WHERE slug = 'analyse-complete'),
    'Analyse multi-timeframe',
    'analyse-complete-multi-timeframe',
    'Apprendre à analyser le marché sur plusieurs échelles de temps simultanément',
    $CONTENT${
        "introduction": "Le prix ne se comporte pas de la même manière selon l''échelle de temps que tu observes. Une tendance haussière sur le graphique daily peut être une simple correction dans une tendance baissière hebdomadaire. L''analyse multi-timeframe consiste à superposer ces perspectives pour prendre des décisions éclairées.",
        "explanation": "Le timeframe supérieur, souvent le weekly ou le daily, définit la tendance de fond. C''est la ''grosse vague'' sur laquelle tu navigues. Si cette tendance est haussière, tu privilégieras les achats. Si elle est baissière, tu resteras prudent ou tu chercheras des ventes. Trader contre le timeframe supérieur, c''est nager contre le courant.\n\nLe timeframe de trading, généralement le 4H ou le 1H, est celui où tu recherches tes setups. Il doit être en accord avec la tendance du timeframe supérieur. Par exemple, tu chercheras des pullbacks haussiers sur le 4H quand le daily est haussier. Cette harmonisation augmente la probabilité de succès.\n\nLe timeframe d''entrée, comme la 15 minutes ou la 5 minutes, sert à affiner ton timing. Une fois que ton setup est validé sur le 4H, tu passes sur la 15 minutes pour trouver le moment précis où entrer. Cette approche ''top-down'' évite d''entrer au hasard.\n\nUn principe clé est que les supports et résistances du timeframe supérieur sont bien plus puissants que ceux des timeframes inférieurs. Une résistance daily ne sera pas enlevée par un simple mouvement de la 5 minutes. Lorsque plusieurs timeframes convergent sur le même niveau, la zone devient extrêmement significative.\n\nL''analyse multi-timeframe demande de la discipline. Il est tentant de passer sa journée à changer de timeframe pour trouver une excuse à un trade. La méthode correcte est de commencer par le haut et de descendre progressivement. Si le weekly n''est pas clair, passer à la 5 minutes ne résoudra rien.",
        "analogy": "L''analyse multi-timeframe, c''est comme regarder une ville à différentes échelles. Le weekly, c''est la vue satellite : tu vois les grandes autoroutes et les quartiers. Le daily, c''est la vue d''un drone : tu vois les rues principales. Le 1H, c''est la vue du trottoir : tu vois les entrées des immeubles. Tu ne choisis pas ton restaurant en regardant uniquement la vue satellite.",
        "example": "Le Bitcoin est en tendance baissière sur le weekly. Sur le daily, il semble former un rebond. Sur le 4H, un beau pattern haussier apparaît. Hugo décide de ne pas trader ce rebond car le weekly contredit la direction. Deux jours plus tard, le rebond daily s''effondre et repart à la baisse. Hugo a évité une perte en respectant la hiérarchie des timeframes.",
        "keyTakeaway": "L''analyse multi-timeframe superpose les perspectives du weekly, daily et intraday. Le timeframe supérieur domine. Chercher des setups dans le sens de la tendance de fond augmente drastiquement les probabilités de succès.",
        "commonMistake": "Les débutants ne regardent qu''un seul timeframe, souvent très court comme la 5 minutes. Ils ignorent complètement que le daily est en pleine tendance inverse. Leur trade a l''air parfait sur la 5 minutes mais se fait détruire par le momentum du timeframe supérieur.",
        "summary": "L''analyse multi-timeframe hiérarchise les perspectives. Le weekly/daily définit la tendance de fond. Le 4H/1H fournit les setups. Le 15M/5M affine le timing. Trader dans le sens du timeframe supérieur est une règle d''or.",
        "exercise": {
            "question": "Pourquoi une résistance sur le graphique daily est-elle plus forte qu''une résistance sur le graphique 5 minutes ?",
            "options": [
                "Parce que le daily est plus coloré",
                "Parce qu''elle est observée par beaucoup plus de participants et de capital",
                "Parce que le 5 minutes n''existe pas",
                "Parce que les brokers préfèrent le daily"
            ],
            "correctAnswer": 1,
            "explanation": "Les niveaux sur les timeframes élevés sont vus par tous les types de participants, des institutionnels aux particuliers. Ils concentrent donc beaucoup plus d''ordres et de liquidité."
        }
    }$CONTENT$::jsonb,
    16, 1, NOW()
),
(
    gen_random_uuid(),
    (SELECT id FROM public.learning_levels WHERE slug = 'analyse-complete'),
    'La confluence de facteurs',
    'analyse-complete-confluence',
    'Apprendre à superposer plusieurs signaux pour augmenter la probabilité d''un trade',
    $CONTENT${
        "introduction": "La confluence est le rassemblement de plusieurs éléments techniques sur une même zone ou un même setup. Un trade basé sur une seule raison est fragile. Un trade basé sur trois, quatre ou cinq raisons convergentes devient beaucoup plus solide. C''est la différence entre une corde à un fil et une corde à plusieurs torons.",
        "explanation": "La confluence peut impliquer plusieurs types d''éléments. Par exemple, une résistance horizontale ancienne coïncide avec une trendline baissière, une moyenne mobile à 200 périodes et un niveau de retracement de Fibonacci à 61,8%. Quatre raisons différentes indiquent le même niveau. La probabilité d''un rejet à cet endroit est bien plus forte que si une seule de ces raisons existait.\n\nLa confluence peut aussi concerner les timeframes. Un support sur le daily qui correspond exactement à un support sur le 4H crée une zone hyper-solide. Les traders de court terme et de moyen terme défendent la même zone. Cela amplifie la réaction du prix.\n\nLa confluence ne garantit pas le succès. Elle augmente simplement la probabilité. Un trade avec une forte confluence peut tout de même échouer. C''est pourquoi la gestion du risque reste indispensable même sur les setups les plus convaincants. La confluence améliore les odds, elle ne les rend pas certains.\n\nIl est important de ne pas forcer la confluence. Un débutant qui veut absolument trouver cinq raisons va en inventer deux ou trois. La vraie confluence saute aux yeux. Elle ne nécessite pas de chercher pendant des heures. Si tu dois forcer les éléments à s''aligner, c''est qu''il n''y a pas de confluence réelle.\n\nLes facteurs de confluence les plus utilisés sont : supports/résistances, lignes de tendance, moyennes mobiles, Fibonacci, patterns de bougies, divergences d''indicateurs, et niveaux psychologiques. Savoir les combiner intelligemment est un signe de maturité technique.",
        "analogy": "La confluence, c''est comme plusieurs témoins qui décrivent le même coupable. Un seul témoin peut se tromper ou mentir. Mais si cinq témoins indépendants décrivent la même personne avec les mêmes détails, la probabilité qu''ils aient tous tort devient infime. En trading, chaque élément technique est un témoin. Quand ils s''accordent, le verdict est plus fiable.",
        "example": "Sur le graphique de l''USD/JPY, Élodie identifie une zone à 148,50. C''est un ancien sommet (1), une trendline haussière (2), le niveau 61,8% de Fibonacci (3), et la moyenne mobile 200 jours (4). Elle attend en plus un doji sur cette zone en 4H (5). Cinq facteurs convergent. Elle vend avec un stop au-dessus de 149. Le prix chute de 200 pips. Sa confluence lui a donné la confiance nécessaire pour tenir sa position.",
        "keyTakeaway": "La confluence est le rassemblement de plusieurs éléments techniques pointant vers la même conclusion. Elle augmente la probabilité de succès mais ne garantit pas le résultat. Il ne faut jamais forcer la confluence.",
        "commonMistake": "Les traders débutants surchargent leurs analyses pour créer une fausse confluence. Ils ajoutent des indicateurs inutiles jusqu''à ce que tout ''semble'' aligné. En réalité, ils noient le signal dans le bruit. La vraie confluence est élégante et évidente, pas artificielle et forcée.",
        "summary": "La confluence superpose plusieurs signaux techniques (support, trendline, Fibonacci, etc.) pour renforcer un setup. Elle augmente la probabilité de succès sans la garantir. La simplicité et l''évidence sont les marques d''une vraie zone de confluence.",
        "exercise": {
            "question": "Pourquoi un trade basé sur plusieurs facteurs convergents est-il généralement préférable ?",
            "options": [
                "Parce qu''il garantit 100% de réussite",
                "Parce qu''il augmente la probabilité que la zone soit respectée",
                "Parce que les brokers offrent des bonus sur ces trades",
                "Parce qu''il est obligatoire par la réglementation"
            ],
            "correctAnswer": 1,
            "explanation": "La confluence de plusieurs facteurs techniques signifie que différents types de traders et d''analyses identifient la même zone, ce qui renforce la probabilité d''une réaction du prix."
        }
    }$CONTENT$::jsonb,
    15, 2, NOW()
),
(
    gen_random_uuid(),
    (SELECT id FROM public.learning_levels WHERE slug = 'analyse-complete'),
    'Les order blocks',
    'analyse-complete-order-blocks',
    'Comprendre les zones d''intérêt institutionnel et leur rôle dans le prix',
    $CONTENT${
        "introduction": "Les order blocks sont des zones de prix où les institutions ont placé d''importants ordres d''achat ou de vente. Ces blocs laissent une empreinte durable sur le marché. Quand le prix revient y puiser de la liquidité, il réagit souvent de manière prévisible.",
        "explanation": "Un order block haussier se forme généralement juste avant une forte impulsion haussière. C''est la dernière bougie baissière (ou le dernier petit range) avant que les institutions ne poussent le prix vers le haut. Cette zone est considérée comme un prix ''favorable'' pour les gros acheteurs.\n\nUn order block baissier est l''inverse : c''est la dernière bougie haussière avant une forte chute. Les institutions y ont accumulé des positions vendeuses. Quand le prix revient dans cette zone, il rencontre souvent une forte pression vendeuse.\n\nLes order blocks ne sont pas toujours respectés au centime près. Le prix peut ''sweeper'' le plus bas du block avec une mèche avant de repartir. Ce ''sweep'' est une tactique de récupération de liquidité. Les traders patients attendent ce sweep pour entrer, car il offre un meilleur prix et un stop plus serré.\n\nLa force d''un order block dépend du timeframe. Un block formé sur le daily est bien plus significatif qu''un block sur la 15 minutes. Plus le mouvement qui suit le block est violent et bien dirigé, plus le block est considéré comme fort et fiable pour les retests futurs.\n\nLes order blocks s''utilisent souvent en combinaison avec les concepts de liquidité et de fair value gaps. Une zone où un order block coïncide avec un niveau de liquidité proche crée un setup particulièrement attractif pour les traders de structure. C''est un exemple avancé de confluence.",
        "analogy": "Un order block, c''est comme l''emplacement où un camion de livraison s''est arrêté pour charger des marchandises. Plus le camion était gros, plus la trace sur la route est profonde. Quand le camion repasse par là, il ralentit souvent à cet endroit familier. Le prix, c''est le camion. L''order block, c''est l''empreinte sur la route.",
        "example": "Sur le Nasdaq en daily, une forte impulsion haussière a démarré après une consolidation à 14 200 points. Quelques semaines plus tard, le prix corrige et reteste 14 200 avec une longue mèche basse. Thomas identifie cet order block. Il achète sur le retest avec un stop sous la mèche. Le prix rebondit et repart à la hausse. L''ancienne zone d''accumulation institutionnelle a servi de propulseur.",
        "keyTakeaway": "Les order blocks sont les zones où les institutions ont accumulé des positions avant un mouvement violent. Le prix y retourne souvent pour y puiser de la liquidité. Le timeframe et le contexte déterminent leur force.",
        "commonMistake": "Les débutants marquent chaque petite consolidation comme un order block sans vérifier si un mouvement significatif a suivi. Un vrai order block est précédé d''un momentum clair et identifiable. Sans ce momentum, ce n''est qu''une zone banale parmi d''autres.",
        "summary": "Les order blocks sont des zones d''intérêt institutionnel formées avant de grands mouvements. Ils servent de supports ou résistances lors des retests. Leur force varie avec le timeframe et le contexte. Le sweep du block offre souvent le meilleur point d''entrée.",
        "exercise": {
            "question": "Qu''est-ce qu''un order block haussier ?",
            "options": [
                "Une bougie verte très longue",
                "La dernière zone de consolidation avant une forte impulsion haussière",
                "Un niveau de résistance majeur",
                "Une divergence haussière sur le RSI"
            ],
            "correctAnswer": 1,
            "explanation": "Un order block haussier est la zone de consolidation ou la dernière bougie baissière juste avant qu''une forte impulsion haussière ne démarre, marquant l''accumulation institutionnelle."
        }
    }$CONTENT$::jsonb,
    16, 3, NOW()
),
(
    gen_random_uuid(),
    (SELECT id FROM public.learning_levels WHERE slug = 'analyse-complete'),
    'Comprendre la liquidité',
    'analyse-complete-liquidite',
    'Découvrir comment la liquidité influence les mouvements de prix',
    $CONTENT${
        "introduction": "La liquidité est le carburant des marchés. Sans elle, aucun ordre ne peut être exécuté à un prix équitable. Comprendre où se trouve la liquidité et comment les grands acteurs l''utilisent donne un avantage considérable dans l''analyse du prix.",
        "explanation": "La liquidité désigne la facilité avec laquelle un actif peut être acheté ou vendu sans affecter son prix. Un marché liquide comme le Forex majeur absorbe de gros ordres sans bouger. Un marché illiquide comme une petite crypto peut exploser de 20% sur un seul achat important.\n\nLes ''pools de liquidité'' sont des zones où se concentrent les stops et les ordres en attente. Ce sont généralement les sommets et les creux récents, les niveaux psychologiques ronds, et les plus hauts historiques. Les institutions ciblent ces pools pour exécuter leurs gros ordres sans faire bouger le marché contre elles.\n\nUn ''liquidity sweep'' ou ''liquidity grab'' se produit quand le prix pousse brièvement au-delà d''un sommet ou d''un creux pour déclencher les stops, puis revient immédiatement dans l''autre sens. Ceux qui ont placé leurs stops juste au-delà des extrêmes se font piéger. Les traders avisés placent leurs stops un peu plus loin ou utilisent des structures différentes.\n\nLa liquidité peut aussi être interne. À l''intérieur d''un range, les ordres d''achat s''accumulent près du support et les ordres de vente près de la résistance. Quand le prix casse un côté, il libère la liquidité de l''autre côté. C''est pourquoi les breakouts attirent souvent un mouvement rapide.\n\nComprendre la liquidité change la façon de placer ses stops. Placer un stop juste sous un creux évident, là où tout le monde le met, expose à un sweep. Placer son stop sous une vraie structure, là où la liquidité est moins évidente, offre une meilleure protection.",
        "analogy": "La liquidité, c''est comme l''eau dans un verre avec de la glace. Quand tu verses de l''eau, elle remplit d''abord les espaces vides autour de la glace. Sur le marché, la glace, ce sont les gros ordres institutionnels. L''eau, ce sont les petits ordres des traders. Les institutions versent leur eau là où il y a le plus d''espace vide, c''est-à-dire là où la liquidité est concentrée.",
        "example": "L''EUR/USD forme un double sommet évident à 1,1200. Tous les traders placent leurs stops juste au-dessus à 1,1210. Le prix monte brièvement à 1,1220, déclenche tous ces stops, puis s''effondre à 1,1100. Ceux qui avaient leurs stops à 1,1210 ont été stoppés juste avant le vrai mouvement. Les traders avisés avaient anticipé ce sweep et avaient soit placé leurs stops plus loin, soit attendu le retour sous 1,1200 pour vendre.",
        "keyTakeaway": "La liquidité se concentre aux sommets, creux et niveaux psychologiques. Les institutions l''utilisent pour exécuter leurs ordres via les sweeps. Placer ses stops en évitant les zones de liquidité évidentes réduit le risque d''être piégé.",
        "commonMistake": "Les débutants placent mécaniquement leurs stops juste au-dessus du dernier sommet ou juste sous le dernier creux. Ces emplacements sont des aimants à liquidité. Le marché les balaie souvent avant de repartir dans la vraie direction, stoppant les novices au pire moment.",
        "summary": "La liquidité est la facilité d''échange sans impact sur le prix. Elle se concentre aux extrêmes et aux niveaux clés. Les sweeps de liquidité piègent les stops mal placés. Anticiper la liquidité permet de mieux positionner ses entrées et ses stops.",
        "exercise": {
            "question": "Qu''est-ce qu''un ''liquidity sweep'' ?",
            "options": [
                "Un ordre très large",
                "Un mouvement au-delà d''un extrême pour déclencher les stops avant de revenir",
                "Une période de très haut volume",
                "Un changement de tendance confirmé"
            ],
            "correctAnswer": 1,
            "explanation": "Un liquidity sweep pousse le prix brièvement au-delà d''un sommet ou d''un creux pour déclencher les stops accumulés, puis revient immédiatement, piégeant ceux qui avaient leurs stops aux endroits évidents."
        }
    }$CONTENT$::jsonb,
    15, 4, NOW()
),
(
    gen_random_uuid(),
    (SELECT id FROM public.learning_levels WHERE slug = 'analyse-complete'),
    'Le journal de trading',
    'analyse-complete-journal-de-trading',
    'Comprendre l''importance de tenir un registre de toutes ses opérations',
    $CONTENT${
        "introduction": "Le journal de trading est l''outil d''amélioration continue le plus sous-estimé. C''est le miroir qui reflète tes forces, tes faiblesses et tes habitudes. Un trader qui tient un journal sincère progresse dix fois plus vite qu''un trader qui oublie ses trades passés.",
        "explanation": "Un journal de trading doit contenir au minimum : la date, l''actif, la direction, le prix d''entrée, le stop, le target, la taille, le résultat, et une capture d''écran du graphique au moment de l''entrée. Ces données objectives permettent d''analyser statistiquement ses performances sur des centaines de trades.\n\nAu-delà des chiffres, le journal doit inclure l''état émotionnel. Étais-tu stressé, confiant, énervé, fatigué ? Les émotions influencent énormément les décisions. Un trader peut découvrir qu''il perd systématiquement le vendredi soir parce qu''il est fatigué, ou qu''il surtrade après une victoire par excès de confiance.\n\nL''analyse rétrospective des trades perdants est cruciale. Pourquoi as-tu perdu ? Le setup était-il mauvais ? As-tu respecté ton plan ? Le marché a-t-il changé de régime ? Chaque perte est une leçon si tu prends le temps de l''analyser. Les traders qui culpabilisent ou ignorent leurs pertes répètent les mêmes erreurs indéfiniment.\n\nLe journal révèle aussi les biais cognitifs. Par exemple, le biais de confirmation pousse à ne noter que les trades qui vont dans le sens de sa conviction. Le biais de récence fait croire que la dernière perte représente l''avenir. En objectivant les données sur le long terme, le journal combat ces illusions mentales.\n\nIl existe de nombreux modèles de journal, du simple tableur Excel aux applications dédiées. L''important n''est pas la forme mais la régularité. Tenir un journal pendant un mois est inutile. Le vrai pouvoir apparaît après six mois ou un an, quand les tendances deviennent statistiquement significatives.",
        "analogy": "Le journal de trading, c''est comme le carnet d''entraînement d''un athlète. Il note ses temps, ses séries, son alimentation, et comment il se sentait. Au bout de quelques mois, il voit clairement ce qui fonctionne et ce qui le ralentit. Sans ce carnet, il court dans le noir, répétant les mêmes erreurs sans s''en apercevoir.",
        "example": "Après six mois de journal, Lucas remarque qu''il gagne 65% de ses trades sur le Forex mais seulement 30% sur les actions. Il se rend compte qu''il n''a pas assez étudié les spécificités des actions individuelles. Il décide de se concentrer sur le Forex. En trois mois, son capital progresse de 15% car il a joué sur son point fort identifié grâce à son journal.",
        "keyTakeaway": "Le journal de trading enregistre les données objectives et subjectives de chaque trade. Il révèle les patterns de réussite et d''échec, les biais émotionnels et les zones d''amélioration. La régularité est la clé de son efficacité.",
        "commonMistake": "Les traders tiennent un journal pendant une semaine, le trouvent fastidieux, et abandonnent. Ou bien ils ne notent que les trades gagnants pour se rassurer. Un journal incomplet ou biaisé est pire que pas de journal du tout car il donne une fausse image de ses compétences.",
        "summary": "Le journal de trading est un outil d''introspection et d''amélioration continue. Il combine données techniques et émotionnelles. Analysé sur le long terme, il révèle les forces, faiblesses et biais du trader. La sincérité et la régularité sont indispensables.",
        "exercise": {
            "question": "Pourquoi est-il utile de noter son état émotionnel dans son journal de trading ?",
            "options": [
                "Pour impressionner ses amis",
                "Parce que les émotions influencent les décisions et créent des patterns répétables",
                "Parce que c''est obligatoire fiscalement",
                "Pour prédire le marché"
            ],
            "correctAnswer": 1,
            "explanation": "L''état émotionnel affecte grandement la qualité des décisions. Un journal permet d''identifier si tu perds plus quand tu es fatigué, énervé ou surexcité, et d''adapter ton comportement."
        }
    }$CONTENT$::jsonb,
    14, 5, NOW()
)
ON CONFLICT DO NOTHING;

-- --------------------------------------------------------
-- QUIZZES (8 quizzes - one per level)
-- --------------------------------------------------------
INSERT INTO public.quizzes (id, lesson_id, level_id, title, description, passing_score, created_at)
VALUES
    (gen_random_uuid(), null, (SELECT id FROM public.learning_levels WHERE slug = 'fondations'), 'Quiz : Fondations absolues', 'Teste tes connaissances sur les bases du trading', 70, NOW()),
    (gen_random_uuid(), null, (SELECT id FROM public.learning_levels WHERE slug = 'lecture-graphique'), 'Quiz : Lecture graphique', 'Vérifie si tu sais lire un graphique correctement', 70, NOW()),
    (gen_random_uuid(), null, (SELECT id FROM public.learning_levels WHERE slug = 'structure-marche'), 'Quiz : Structure du marché', 'Teste ta compréhension de la tendance et de la structure', 70, NOW()),
    (gen_random_uuid(), null, (SELECT id FROM public.learning_levels WHERE slug = 'supports-resistances'), 'Quiz : Supports et résistances', 'Évalue ta capacité à repérer les zones clés', 70, NOW()),
    (gen_random_uuid(), null, (SELECT id FROM public.learning_levels WHERE slug = 'strategies'), 'Quiz : Stratégies simples', 'Teste tes connaissances sur les stratégies de trading', 70, NOW()),
    (gen_random_uuid(), null, (SELECT id FROM public.learning_levels WHERE slug = 'gestion-risque'), 'Quiz : Gestion du risque', 'Vérifie si tu maîtrises la protection du capital', 70, NOW()),
    (gen_random_uuid(), null, (SELECT id FROM public.learning_levels WHERE slug = 'analyse-complete'), 'Quiz : Analyse complète', 'Teste ta capacité à faire une analyse structurée', 70, NOW()),
    (gen_random_uuid(), null, (SELECT id FROM public.learning_levels WHERE slug = 'pratique-guidee'), 'Quiz : Pratique guidée', 'Évalue ton application des concepts sur des cas concrets', 70, NOW())
ON CONFLICT DO NOTHING;

-- --------------------------------------------------------
-- QUIZ QUESTIONS for Level 1: Fondations
-- --------------------------------------------------------
INSERT INTO public.quiz_questions (id, quiz_id, question, options, correct_answer, explanation, order_index, created_at)
SELECT gen_random_uuid(), q.id, 'Quelle est la principale différence entre le trading et l''investissement ?', '["Le trading se fait sur de plus courtes durées", "Le trading est illégal", "L''investissement rapporte toujours plus", "Le trading ne concerne que les actions"]'::jsonb, 0, 'Le trading vise à profiter des fluctuations de court terme, tandis que l''investissement consiste à détenir des actifs sur le long terme.', 1, NOW()
FROM public.quizzes q WHERE q.level_id = (SELECT id FROM public.learning_levels WHERE slug = 'fondations')
UNION ALL
SELECT gen_random_uuid(), q.id, 'Que signifie le ''spread'' sur un marché ?', '["La différence entre le prix d''achat et le prix de vente", "Le volume total échangé", "La volatilité du marché", "Le nombre de traders actifs"]'::jsonb, 0, 'Le spread est l''écart entre le prix auquel on peut acheter (ask) et le prix auquel on peut vendre (bid). C''est une commission indirecte du marché.', 2, NOW()
FROM public.quizzes q WHERE q.level_id = (SELECT id FROM public.learning_levels WHERE slug = 'fondations')
UNION ALL
SELECT gen_random_uuid(), q.id, 'Quel est le marché le plus liquide au monde ?', '["Le marché des changes (Forex)", "Le marché des actions", "Le marché des cryptomonnaies", "Le marché des matières premières"]'::jsonb, 0, 'Le Forex est le marché le plus liquide avec plus de 6 000 milliards de dollars échangés chaque jour.', 3, NOW()
FROM public.quizzes q WHERE q.level_id = (SELECT id FROM public.learning_levels WHERE slug = 'fondations')
UNION ALL
SELECT gen_random_uuid(), q.id, 'Pourquoi la majorité des débutants perdent de l''argent ?', '["Manque d''éducation et de discipline", "Le marché est truqué", "Ils n''ont pas assez de capital", "Les courtiers les arnaquent"]'::jsonb, 0, 'La plupart des débutants perdent car ils ne prennent pas le temps d''apprendre, ne gèrent pas leur risque et laissent leurs émotions dicter leurs décisions.', 4, NOW()
FROM public.quizzes q WHERE q.level_id = (SELECT id FROM public.learning_levels WHERE slug = 'fondations')
UNION ALL
SELECT gen_random_uuid(), q.id, 'Que signifie ''aller long'' (go long) ?', '["Acheter dans l''espoir que le prix monte", "Vendre dans l''espoir que le prix baisse", "Ne rien faire", "Fermer une position"]'::jsonb, 0, 'Aller long signifie acheter un actif en espérant que son prix augmente pour pouvoir le revendre plus cher.', 5, NOW()
FROM public.quizzes q WHERE q.level_id = (SELECT id FROM public.learning_levels WHERE slug = 'fondations')
ON CONFLICT DO NOTHING;

-- --------------------------------------------------------
-- QUIZ QUESTIONS for Level 2: Lecture graphique
-- --------------------------------------------------------
INSERT INTO public.quiz_questions (id, quiz_id, question, options, correct_answer, explanation, order_index, created_at)
SELECT gen_random_uuid(), q.id, 'Que représente le corps d''une bougie japonaise ?', '["La différence entre l''ouverture et la clôture", "Le prix le plus haut atteint", "Le prix le plus bas atteint", "Le volume échangé"]'::jsonb, 0, 'Le corps (ou rectangle) d''une bougie représente la différence entre le prix d''ouverture et le prix de clôture de la période.', 1, NOW()
FROM public.quizzes q WHERE q.level_id = (SELECT id FROM public.learning_levels WHERE slug = 'lecture-graphique')
UNION ALL
SELECT gen_random_uuid(), q.id, 'Une bougie haussière a un corps de quelle couleur traditionnellement ?', '["Vert ou blanc", "Rouge ou noir", "Bleu", "Jaune"]'::jsonb, 0, 'Les bougies haussières (prix qui monte) sont traditionnellement vertes ou blanches.', 2, NOW()
FROM public.quizzes q WHERE q.level_id = (SELECT id FROM public.learning_levels WHERE slug = 'lecture-graphique')
UNION ALL
SELECT gen_random_uuid(), q.id, 'Que représentent les mèches (wicks) d''une bougie ?', '["Les prix extrêmes atteints pendant la période", "Le volume", "Le spread", "La volatilité moyenne"]'::jsonb, 0, 'Les mèches montrent les prix les plus hauts et les plus bas atteints pendant la période de la bougie, au-delà de l''ouverture et de la clôture.', 3, NOW()
FROM public.quizzes q WHERE q.level_id = (SELECT id FROM public.learning_levels WHERE slug = 'lecture-graphique')
UNION ALL
SELECT gen_random_uuid(), q.id, 'Sur quel type de graphique chaque période est-elle représentée par une barre verticale avec tirets ?', '["Graphique en barres (bar chart)", "Graphique en ligne", "Graphique en aires", "Graphique en points et figures"]'::jsonb, 0, 'Le graphique en barres (ou OHLC) représente chaque période par une barre verticale avec des tirets horizontaux pour l''ouverture et la clôture.', 4, NOW()
FROM public.quizzes q WHERE q.level_id = (SELECT id FROM public.learning_levels WHERE slug = 'lecture-graphique')
UNION ALL
SELECT gen_random_uuid(), q.id, 'Qu''est-ce qu''une correction dans un marché en tendance ?', '["Un mouvement temporaire à l''envers de la tendance principale", "Un changement de tendance", "Une panne du marché", "Une nouvelle hausse"]'::jsonb, 0, 'Une correction est un mouvement temporaire contre la tendance principale avant que le mouvement initial ne reprenne.', 5, NOW()
FROM public.quizzes q WHERE q.level_id = (SELECT id FROM public.learning_levels WHERE slug = 'lecture-graphique')
ON CONFLICT DO NOTHING;

-- --------------------------------------------------------
-- EXERCISES
-- --------------------------------------------------------
INSERT INTO public.exercises (id, title, description, type, content, level_id, difficulty, created_at)
VALUES
    (gen_random_uuid(), 'Identifier la tendance', 'Regarde ce graphique et dis-moi quelle est la tendance principale.', 'trend', '{"question": "Quelle est la tendance sur ce graphique ?", "options": ["Haussière", "Baissière", "Range"], "correctAnswer": 0, "explanation": "Le prix fait des sommets et des creux de plus en plus hauts. C''est une tendance haussière.", "chartType": "uptrend", "visualKey": "bullishTrend"}'::jsonb, (SELECT id FROM public.learning_levels WHERE slug = 'structure-marche'), 1, NOW()),
    (gen_random_uuid(), 'Tendance baissière', 'Analyse ce graphique et identifie la tendance.', 'trend', '{"question": "Quelle est la tendance ici ?", "options": ["Haussière", "Baissière", "Range"], "correctAnswer": 1, "explanation": "Les sommets et les creux descendent progressivement. C''est une tendance baissière.", "chartType": "downtrend", "visualKey": "bearishTrend"}'::jsonb, (SELECT id FROM public.learning_levels WHERE slug = 'structure-marche'), 1, NOW()),
    (gen_random_uuid(), 'Reconnaître un support', 'Où se trouve la zone de support sur ce graphique ?', 'support_resistance', '{"question": "Clique sur la zone de support", "options": ["Zone A (100)", "Zone B (105)", "Zone C (110)"], "correctAnswer": 0, "explanation": "Le prix rebondit plusieurs fois sur la zone de 100. C''est un support clair.", "visualKey": "supportResistance"}'::jsonb, (SELECT id FROM public.learning_levels WHERE slug = 'supports-resistances'), 1, NOW()),
    (gen_random_uuid(), 'Reconnaître une résistance', 'Identifie la résistance sur ce graphique.', 'support_resistance', '{"question": "Où se trouve la résistance ?", "options": ["Zone A (100)", "Zone B (105)", "Zone C (110)"], "correctAnswer": 2, "explanation": "Le prix bute plusieurs fois contre 110 sans parvenir à le dépasser durablement. C''est une résistance.", "visualKey": "supportResistance"}'::jsonb, (SELECT id FROM public.learning_levels WHERE slug = 'supports-resistances'), 1, NOW()),
    (gen_random_uuid(), 'Bougie haussière ou baissière ?', 'Analyse cette bougie et identifie sa nature.', 'candlestick', '{"question": "Cette bougie est-elle haussière ou baissière ?", "options": ["Haussière", "Baissière"], "correctAnswer": 0, "explanation": "Le prix a clôturé au-dessus de son ouverture, formant une bougie haussière.", "visualKey": "candlestickBasics"}'::jsonb, (SELECT id FROM public.learning_levels WHERE slug = 'lecture-graphique'), 1, NOW()),
    (gen_random_uuid(), 'Bougie baissière', 'Quel type de bougie vois-tu ici ?', 'candlestick', '{"question": "Cette bougie est-elle haussière ou baissière ?", "options": ["Haussière", "Baissière"], "correctAnswer": 1, "explanation": "Le prix a clôturé en dessous de son ouverture. C''est une bougie baissière.", "visualKey": "candlestickBasics"}'::jsonb, (SELECT id FROM public.learning_levels WHERE slug = 'lecture-graphique'), 1, NOW()),
    (gen_random_uuid(), 'Identifier un BOS', 'Où vois-tu un Break of Structure sur ce graphique ?', 'bos_choch', '{"question": "Où se produit le BOS ?", "options": ["Point A", "Point B", "Point C"], "correctAnswer": 1, "explanation": "Le BOS se produit quand le prix casse le dernier sommet dans une tendance haussière, signalant la continuation de la tendance.", "chartType": "bos", "visualKey": "bos"}'::jsonb, (SELECT id FROM public.learning_levels WHERE slug = 'structure-marche'), 2, NOW()),
    (gen_random_uuid(), 'Identifier un CHoCH', 'Où vois-tu un Change of Character ?', 'bos_choch', '{"question": "Où se produit le CHoCH ?", "options": ["Point A", "Point B", "Point C"], "correctAnswer": 0, "explanation": "Le CHoCH apparaît lorsque le prix casse le dernier creux important après une tendance haussière. C''est le premier signe que les vendeurs peuvent reprendre la main.", "chartType": "choch", "visualKey": "choch"}'::jsonb, (SELECT id FROM public.learning_levels WHERE slug = 'structure-marche'), 2, NOW()),
    (gen_random_uuid(), 'Décision de trading : Achat, Vente ou Attendre ?', 'Face à ce scénario, que ferais-tu ?', 'trade_decision', '{"question": "Le prix est en tendance haussière, fait un pullback sur un support. Que fais-tu ?", "options": ["Acheter", "Vendre", "Attendre"], "correctAnswer": 0, "explanation": "Un pullback sur un support dans une tendance haussière est souvent une bonne opportunité d''achat, à condition d''avoir une confirmation.", "scenario": "Le prix est en tendance haussière claire avec des sommets et creux ascendants. Il vient de faire un pullback sur l''ancienne résistance devenue support.", "chartType": "uptrend", "visualKey": "bullishTrend"}'::jsonb, (SELECT id FROM public.learning_levels WHERE slug = 'strategies'), 2, NOW()),
    (gen_random_uuid(), 'Décision de trading : Le range', 'Le prix est en range sans signal clair.', 'trade_decision', '{"question": "Le prix évolue en range sans direction claire. Que fais-tu ?", "options": ["Acheter en bas du range", "Vendre en haut du range", "Attendre un breakout confirmé"], "correctAnswer": 2, "explanation": "Dans un range sans confirmation, il est plus sûr d''attendre un breakout confirmé avec volume avant de prendre position.", "scenario": "Le prix oscille entre 100 et 120 depuis plusieurs semaines sans direction claire. Aucune tendance n''est établie.", "chartType": "range", "visualKey": "rangeMarket"}'::jsonb, (SELECT id FROM public.learning_levels WHERE slug = 'strategies'), 2, NOW())
ON CONFLICT DO NOTHING;

-- --------------------------------------------------------
-- BADGES
-- --------------------------------------------------------
INSERT INTO public.badges (id, title, description, icon, color, criteria, created_at)
VALUES
    (gen_random_uuid(), 'Premier Pas', 'Tu as terminé ta première leçon', 'Footprints', 'blue', 'Complete first lesson', NOW()),
    (gen_random_uuid(), 'Lecteur de Graphique', 'Tu maîtrises la lecture des graphiques', 'CandlestickChart', 'emerald', 'Complete Level 2', NOW()),
    (gen_random_uuid(), 'Maître des Bougies', 'Tu comprends les bougies japonaises', 'Flame', 'amber', 'Score 90%+ on candlestick quiz', NOW()),
    (gen_random_uuid(), 'Chasseur de Tendance', 'Tu sais identifier les tendances', 'TrendingUp', 'violet', 'Complete Level 3', NOW()),
    (gen_random_uuid(), 'Discipline de Fer', 'Tu as utilisé ton journal 7 jours de suite', 'Shield', 'red', 'Use journal 7 days in a row', NOW()),
    (gen_random_uuid(), 'Gestionnaire du Risque', 'Tu maîtrises la gestion du risque', 'Calculator', 'orange', 'Complete Level 6', NOW()),
    (gen_random_uuid(), 'Analyste Débutant', 'Tu sais faire une analyse complète', 'Search', 'cyan', 'Complete Level 7', NOW()),
    (gen_random_uuid(), 'Planificateur Sérieux', 'Tu as créé 5 plans de trade', 'Clipboard', 'teal', 'Create 5 trade plans', NOW())
ON CONFLICT DO NOTHING;

-- --------------------------------------------------------
-- GLOSSARY TERMS
-- --------------------------------------------------------
INSERT INTO public.glossary_terms (id, term, definition, example, difficulty, slug, created_at)
VALUES
    (gen_random_uuid(), 'Trading', 'L''acte d''acheter et de vendre des actifs financiers sur les marchés pour réaliser un profit sur le court terme.', 'Pierre fait du trading sur le Forex en spéculant sur la hausse de l''euro.', 1, 'trading', NOW()),
    (gen_random_uuid(), 'Marché', 'Un espace où acheteurs et vendeurs se rencontrent pour échanger des actifs à un prix déterminé par l''offre et la demande.', 'Le marché des changes est ouvert 24 heures sur 24.', 1, 'marche', NOW()),
    (gen_random_uuid(), 'Prix', 'La valeur monétaire d''un actif à un moment donné, fixée par l''équilibre entre acheteurs et vendeurs.', 'Le prix de l''action Apple est actuellement de 175 dollars.', 1, 'prix', NOW()),
    (gen_random_uuid(), 'Achat', 'L''action d''acquérir un actif financier en espérant que sa valeur augmente.', 'Marie décide d''acheter 10 actions Tesla.', 1, 'achat', NOW()),
    (gen_random_uuid(), 'Vente', 'L''action de céder un actif financier, soit pour réaliser un profit, soit pour limiter une perte.', 'Paul vend ses actions après une hausse de 10%.', 1, 'vente', NOW()),
    (gen_random_uuid(), 'Bougie japonaise', 'Une représentation graphique du prix sur une période donnée, composée d''un corps et de mèches.', 'La bougie japonaise montre que le prix a ouvert à 100 et clôturé à 105.', 1, 'bougie-japonaise', NOW()),
    (gen_random_uuid(), 'Open', 'Le prix d''ouverture d''une période de trading, c''est-à-dire le premier prix échangé.', 'L''open du jour sur EUR/USD était à 1,0850.', 1, 'open', NOW()),
    (gen_random_uuid(), 'Close', 'Le prix de clôture d''une période, c''est-à-dire le dernier prix échangé avant la fin de la période.', 'Le close de la bougie est à 1,0900.', 1, 'close', NOW()),
    (gen_random_uuid(), 'High', 'Le prix le plus haut atteint pendant une période de trading donnée.', 'Le high de la journée a été atteint à 1,0950.', 1, 'high', NOW()),
    (gen_random_uuid(), 'Low', 'Le prix le plus bas atteint pendant une période de trading donnée.', 'Le low de la séance était à 1,0800.', 1, 'low', NOW()),
    (gen_random_uuid(), 'Spread', 'La différence entre le prix d''achat (ask) et le prix de vente (bid) d''un actif.', 'Le spread sur EUR/USD est de 0,2 pip chez ce courtier.', 2, 'spread', NOW()),
    (gen_random_uuid(), 'Levier', 'Un mécanisme qui permet de contrôler une position plus grande que son capital réel.', 'Avec un levier de 1:10, 1000 euros permettent de contrôler 10 000 euros.', 2, 'levier', NOW()),
    (gen_random_uuid(), 'Marge', 'Le capital nécessaire pour ouvrir et maintenir une position avec effet de levier.', 'La marge requise pour ce trade est de 500 dollars.', 2, 'marge', NOW()),
    (gen_random_uuid(), 'Lot', 'L''unité standard de mesure du volume d''une position sur le marché des changes.', 'Un lot standard sur le Forex représente 100 000 unités de devise.', 2, 'lot', NOW()),
    (gen_random_uuid(), 'Pip', 'La plus petite unité de variation d''un prix sur le marché des changes.', 'Le prix est monté de 50 pips, passant de 1,0800 à 1,0850.', 2, 'pip', NOW()),
    (gen_random_uuid(), 'Support', 'Une zone de prix où la demande est suffisamment forte pour empêcher le prix de baisser davantage.', 'Le prix a rebondi trois fois sur le support à 1,2000.', 2, 'support', NOW()),
    (gen_random_uuid(), 'Résistance', 'Une zone de prix où l''offre est suffisamment forte pour empêcher le prix de monter davantage.', 'Le prix bute contre la résistance à 1,2500 depuis deux semaines.', 2, 'resistance', NOW()),
    (gen_random_uuid(), 'Pullback', 'Un mouvement temporaire du prix dans le sens inverse de la tendance principale.', 'Après la hausse, le prix fait un pullback sur l''ancienne résistance devenue support.', 2, 'pullback', NOW()),
    (gen_random_uuid(), 'Extension', 'Le mouvement principal d''un prix dans le sens de la tendance, après une correction ou un pullback.', 'L''extension haussière a porté le prix de 1,20 à 1,30.', 2, 'extension', NOW()),
    (gen_random_uuid(), 'Breakout', 'Le franchissement d''une zone clé (support ou résistance) avec force, souvent suivi d''un mouvement directionnel.', 'Le breakout au-dessus de 1,3000 a déclenché une forte hausse.', 2, 'breakout', NOW()),
    (gen_random_uuid(), 'Fakeout', 'Un faux breakout où le prix franchit brièvement une zone clé avant de revenir en arrière.', 'Le prix a cassé la résistance de 2 minutes avant de replonger : c''était un fakeout.', 3, 'fakeout', NOW()),
    (gen_random_uuid(), 'BOS', 'Break of Structure : la rupture d''un creux précédent dans une tendance baissière, signalant un changement de structure.', 'Le BOS s''est produit quand le prix a cassé le dernier creux à la hausse.', 3, 'bos', NOW()),
    (gen_random_uuid(), 'CHoCH', 'Change of Character : la rupture d''un creux précédent dans une tendance haussière, signalant un changement de caractère.', 'Le CHoCH a confirmé que la tendance haussière était terminée.', 3, 'choch', NOW()),
    (gen_random_uuid(), 'Liquidité', 'L''ensemble des ordres d''achat et de vente disponibles à un prix donné sur le marché.', 'Une forte liquidité permet d''entrer et de sortir facilement sans impacter le prix.', 3, 'liquidite', NOW()),
    (gen_random_uuid(), 'Order Block', 'Une zone de prix où de gros ordres institutionnels ont été exécutés, créant souvent un support ou une résistance future.', 'Le prix est revenu tester l''order block avant de repartir à la hausse.', 3, 'order-block', NOW()),
    (gen_random_uuid(), 'Stop Loss', 'Un ordre automatique qui ferme une position si le prix atteint un niveau prédéfini, limitant la perte.', 'J''ai placé mon stop loss à 1,2000 pour limiter ma perte à 50 pips.', 1, 'stop-loss', NOW()),
    (gen_random_uuid(), 'Take Profit', 'Un ordre automatique qui ferme une position si le prix atteint un niveau de profit prédéfini.', 'Mon take profit est fixé à 1,3000 pour sécuriser mes gains.', 1, 'take-profit', NOW()),
    (gen_random_uuid(), 'Risk Reward', 'Le rapport entre le risque potentiel (distance jusqu''au stop loss) et le gain potentiel (distance jusqu''au take profit).', 'Un ratio risque/rendement de 1:2 signifie que je risque 1 pour gagner 2.', 2, 'risk-reward', NOW()),
    (gen_random_uuid(), 'Drawdown', 'La baisse maximale du capital par rapport à son pic le plus récent, exprimée en pourcentage.', 'Après une série de pertes, son drawdown a atteint 15%.', 3, 'drawdown', NOW()),
    (gen_random_uuid(), 'Overtrading', 'La pratique consistant à effectuer trop de trades, souvent due à l''impatience ou à la vengeance émotionnelle.', 'Son overtrading après une perte a érodé 20% de son capital en une journée.', 3, 'overtrading', NOW()),
    (gen_random_uuid(), 'Backtest', 'L''analyse rétrospective d''une stratégie de trading sur des données historiques.', 'Le backtest de sa stratégie sur 5 ans montre un winrate de 55%.', 3, 'backtest', NOW()),
    (gen_random_uuid(), 'Journal de trading', 'Un registre détaillé de tous les trades effectués, incluant les raisons, les émotions et les résultats.', 'Son journal de trading lui a révélé qu''il perdait systématiquement le vendredi.', 2, 'journal-de-trading', NOW())
ON CONFLICT DO NOTHING;
