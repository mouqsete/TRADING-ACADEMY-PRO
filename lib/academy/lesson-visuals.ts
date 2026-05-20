export type VisualType = "chart" | "illustration" | "image" | "diagram" | "interactive"
export type Placement = "hero" | "inline" | "after-section" | "summary-block"

export interface LessonVisual {
  id: string
  type: VisualType
  title: string
  caption?: string
  explanation?: string
  componentName?: string
  visualKey?: string
  imageUrl?: string
  alt?: string
  placement: Placement
  theme?: "dark" | "light" | "accent"
}

export interface LessonVisualConfig {
  heroVisual?: LessonVisual
  inlineVisuals: LessonVisual[]
  summaryVisuals: LessonVisual[]
  accentColor?: string
  objective?: string
}

// Mapping de chaque leçon à sa configuration visuelle
export const lessonVisualMap: Record<string, LessonVisualConfig> = {
  // === NIVEAU 1 : FONDATIONS ===
  "fondations-quest-ce-que-le-trading": {
    objective: "Comprendre ce qu'est le trading et comment fonctionne un marché",
    accentColor: "hsl(215,80%,60%)",
    heroVisual: {
      id: "hero-trading-intro",
      type: "image",
      title: "Le marché en mouvement",
      caption: "Acheteurs et vendeurs se rencontrent constamment, fixant le prix par l'offre et la demande.",
      imageUrl: "/academy-images/trading-intro.jpg",
      alt: "Vue panoramique d'un écran de trading moderne avec des graphiques et des données en temps réel",
      placement: "hero",
    },
    inlineVisuals: [
      {
        id: "buyers-sellers",
        type: "diagram",
        title: "Acheteurs vs Vendeurs",
        caption: "Quand les acheteurs sont plus nombreux, le prix monte. Quand les vendeurs dominent, le prix baisse.",
        placement: "inline",
      },
    ],
    summaryVisuals: [],
  },

  "fondations-acheter-vendre-simplement": {
    objective: "Apprendre à acheter et vendre sur un marché simplement",
    accentColor: "hsl(215,80%,60%)",
    heroVisual: {
      id: "hero-buy-sell",
      type: "image",
      title: "Acheter bas, vendre haut",
      caption: "Le principe fondamental du trading : acheter quand le prix est bas et vendre quand il est plus haut.",
      imageUrl: "/academy-images/buy-sell-concept.jpg",
      alt: "Illustration stylisée du concept acheter bas vendre haut avec une flèche ascendante",
      placement: "hero",
    },
    inlineVisuals: [
      {
        id: "long-vs-short",
        type: "diagram",
        title: "Long vs Short",
        caption: "Aller 'long' = parier sur la hausse. Aller 'short' = parier sur la baisse.",
        placement: "inline",
      },
    ],
    summaryVisuals: [],
  },

  "fondations-prix-marche-acteurs": {
    objective: "Comprendre les acteurs du marché et la fixation des prix",
    accentColor: "hsl(215,80%,60%)",
    heroVisual: {
      id: "hero-market-actors",
      type: "image",
      title: "Les acteurs du marché",
      caption: "Banques, fonds, traders retail — chacun influence le prix à sa manière.",
      imageUrl: "/academy-images/market-participants.jpg",
      alt: "Représentation des différents acteurs du marché financier interconnectés",
      placement: "hero",
    },
    inlineVisuals: [],
    summaryVisuals: [],
  },

  "fondations-risque-capital-discipline": {
    objective: "Comprendre l'importance du risque, du capital et de la discipline",
    accentColor: "hsl(215,80%,60%)",
    heroVisual: {
      id: "hero-risk",
      type: "image",
      title: "Protéger son capital",
      caption: "La gestion du risque est plus importante que la recherche du profit.",
      imageUrl: "/academy-images/risk-management.jpg",
      alt: "Illustration d'un bouclier protégeant un capital financier avec des graphiques en arrière-plan",
      placement: "hero",
    },
    inlineVisuals: [
      {
        id: "risk-pyramid",
        type: "diagram",
        title: "La pyramide du trading",
        caption: "Sans discipline et gestion du risque, même la meilleure stratégie échoue.",
        placement: "inline",
      },
    ],
    summaryVisuals: [],
  },

  "fondations-investissement-vs-trading": {
    objective: "Différencier l'investissement long terme du trading court terme",
    accentColor: "hsl(215,80%,60%)",
    heroVisual: {
      id: "hero-invest-vs-trade",
      type: "image",
      title: "Investissement vs Trading",
      caption: "L'investisseur détient des années. Le trader spécule sur des minutes, heures ou jours.",
      imageUrl: "/academy-images/invest-vs-trading.jpg",
      alt: "Comparaison visuelle entre un investisseur à long terme et un trader actif",
      placement: "hero",
    },
    inlineVisuals: [],
    summaryVisuals: [],
  },

  "fondations-marches-principaux": {
    objective: "Découvrir les principaux marchés financiers",
    accentColor: "hsl(215,80%,60%)",
    heroVisual: {
      id: "hero-markets-overview",
      type: "image",
      title: "Les grands marchés financiers",
      caption: "Forex, Actions, Indices, Crypto, Matières premières — chacun a ses spécificités.",
      imageUrl: "/academy-images/financial-markets.jpg",
      alt: "Vue d'ensemble des différents marchés financiers avec leurs icônes représentatives",
      placement: "hero",
    },
    inlineVisuals: [],
    summaryVisuals: [],
  },

  "fondations-spread-lot-levier-marge": {
    objective: "Comprendre les mécanismes de base : spread, lot, levier et marge",
    accentColor: "hsl(215,80%,60%)",
    heroVisual: {
      id: "hero-spread-leverage",
      type: "image",
      title: "Les mécanismes du trading",
      caption: "Spread, lot, levier et marge — les 4 piliers techniques à maîtriser.",
      imageUrl: "/academy-images/spread-leverage.jpg",
      alt: "Illustration des mécanismes de spread, lot, levier et marge dans le trading",
      placement: "hero",
    },
    inlineVisuals: [],
    summaryVisuals: [],
  },

  "fondations-pourquoi-debutants-perdent": {
    objective: "Comprendre pourquoi la plupart des débutants perdent de l'argent",
    accentColor: "hsl(215,80%,60%)",
    heroVisual: {
      id: "hero-beginner-traps",
      type: "image",
      title: "Les pièges du débutant",
      caption: "Reconnaître les erreurs courantes est la première étape pour les éviter.",
      imageUrl: "/academy-images/beginner-mistakes.jpg",
      alt: "Illustration des pièges émotionnels du trading pour débutants",
      placement: "hero",
    },
    inlineVisuals: [],
    summaryVisuals: [],
  },

  // === NIVEAU 2 : LECTURE GRAPHIQUE ===
  "lecture-graphique-quest-ce-quun-graphique": {
    objective: "Comprendre ce qu'est un graphique de trading",
    accentColor: "hsl(160,60%,45%)",
    heroVisual: {
      id: "hero-chart-intro",
      type: "chart",
      title: "Un graphique, c'est une histoire",
      caption: "Chaque bougie raconte ce qui s'est passé sur le marché pendant une période donnée.",
      placement: "hero",
    },
    inlineVisuals: [],
    summaryVisuals: [],
  },

  "lecture-graphique-unites-de-temps": {
    objective: "Comprendre les différentes unités de temps (timeframes)",
    accentColor: "hsl(160,60%,45%)",
    inlineVisuals: [
      {
        id: "timeframes-comparison",
        type: "diagram",
        title: "Du 1 minute au mensuel",
        caption: "Une même zone apparaît différemment selon l'échelle de temps choisie.",
        placement: "inline",
      },
    ],
    summaryVisuals: [],
  },

  "lecture-graphique-bougies-japonaises": {
    objective: "Apprendre à lire une bougie japonaise de A à Z",
    accentColor: "hsl(160,60%,45%)",
    heroVisual: {
      id: "hero-candlestick",
      type: "chart",
      title: "Anatomie d'une bougie japonaise",
      caption: "Open, High, Low, Close — les 4 informations essentielles en un coup d'œil.",
      placement: "hero",
    },
    inlineVisuals: [
      {
        id: "bullish-candle",
        type: "chart",
        title: "Bougie haussière",
        caption: "Le prix a clôturé au-dessus de l'ouverture. Les acheteurs ont dominé.",
        placement: "inline",
      },
      {
        id: "bearish-candle",
        type: "chart",
        title: "Bougie baissière",
        caption: "Le prix a clôturé en dessous de l'ouverture. Les vendeurs ont dominé.",
        placement: "inline",
      },
    ],
    summaryVisuals: [],
  },

  "lecture-graphique-corps-meches-ouverture-cloture": {
    objective: "Comprendre le corps, les mèches, l'ouverture et la clôture",
    accentColor: "hsl(160,60%,45%)",
    heroVisual: {
      id: "hero-candle-anatomy",
      type: "chart",
      title: "Corps, mèches, open et close",
      caption: "Chaque élément de la bougie raconte une partie de l'histoire du marché.",
      placement: "hero",
    },
    inlineVisuals: [],
    summaryVisuals: [],
  },

  "lecture-graphique-bougies-haussieres-baissieres": {
    objective: "Différencier les bougies haussières et baissières",
    accentColor: "hsl(160,60%,45%)",
    heroVisual: {
      id: "hero-bullish-bearish",
      type: "chart",
      title: "Haussière vs Baissière",
      caption: "Vert = les acheteurs gagnent. Rouge = les vendeurs gagnent.",
      placement: "hero",
    },
    inlineVisuals: [],
    summaryVisuals: [],
  },

  "lecture-graphique-impulsion-correction": {
    objective: "Comprendre l'impulsion et la correction",
    accentColor: "hsl(160,60%,45%)",
    heroVisual: {
      id: "hero-impulse-correction",
      type: "chart",
      title: "Impulsion et correction",
      caption: "Le marché avance par vagues : impulsion dans le sens de la tendance, puis correction à contre-courant.",
      placement: "hero",
    },
    inlineVisuals: [],
    summaryVisuals: [],
  },

  // === NIVEAU 3 : STRUCTURE DU MARCHÉ ===
  "structure-marche-tendance-haussiere": {
    objective: "Identifier une tendance haussière et ses composants",
    accentColor: "hsl(280,60%,55%)",
    heroVisual: {
      id: "hero-uptrend",
      type: "chart",
      title: "Tendance haussière",
      caption: "Sommets de plus en plus hauts (HH) et creux de plus en plus hauts (HL).",
      placement: "hero",
    },
    inlineVisuals: [
      {
        id: "hh-hl-labels",
        type: "chart",
        title: "Higher Highs et Higher Lows",
        caption: "Chaque nouveau sommet dépasse le précédent. Chaque creux reste au-dessus de l'ancien.",
        placement: "inline",
      },
    ],
    summaryVisuals: [],
  },

  "structure-marche-tendance-baissiere": {
    objective: "Identifier une tendance baissière et ses composants",
    accentColor: "hsl(280,60%,55%)",
    heroVisual: {
      id: "hero-downtrend",
      type: "chart",
      title: "Tendance baissière",
      caption: "Sommets de plus en plus bas (LH) et creux de plus en plus bas (LL).",
      placement: "hero",
    },
    inlineVisuals: [
      {
        id: "lh-ll-labels",
        type: "chart",
        title: "Lower Highs et Lower Lows",
        caption: "Chaque rebond est plus faible que le précédent. Chaque creux creuse plus bas.",
        placement: "inline",
      },
    ],
    summaryVisuals: [],
  },

  "structure-marche-marche-en-range": {
    objective: "Reconnaître un marché en range (latéral)",
    accentColor: "hsl(280,60%,55%)",
    heroVisual: {
      id: "hero-range",
      type: "chart",
      title: "Marché en range",
      caption: "Le prix oscille entre un support et une résistance sans direction claire.",
      placement: "hero",
    },
    inlineVisuals: [],
    summaryVisuals: [],
  },

  "structure-marche-sommets-creux": {
    objective: "Identifier les sommets et les creux sur un graphique",
    accentColor: "hsl(280,60%,55%)",
    inlineVisuals: [],
    summaryVisuals: [],
  },

  "structure-marche-higher-high-higher-low": {
    objective: "Comprendre le Higher High et le Higher Low",
    accentColor: "hsl(280,60%,55%)",
    heroVisual: {
      id: "hero-hh-hl",
      type: "chart",
      title: "Higher High (HH) et Higher Low (HL)",
      caption: "Les deux ingrédients d'une tendance haussière saine.",
      placement: "hero",
    },
    inlineVisuals: [],
    summaryVisuals: [],
  },

  "structure-marche-lower-high-lower-low": {
    objective: "Comprendre le Lower High et le Lower Low",
    accentColor: "hsl(280,60%,55%)",
    heroVisual: {
      id: "hero-lh-ll",
      type: "chart",
      title: "Lower High (LH) et Lower Low (LL)",
      caption: "Les deux signes d'une tendance baissière en cours.",
      placement: "hero",
    },
    inlineVisuals: [],
    summaryVisuals: [],
  },

  "structure-marche-bos-break-of-structure": {
    objective: "Comprendre le Break of Structure (BOS)",
    accentColor: "hsl(280,60%,55%)",
    heroVisual: {
      id: "hero-bos",
      type: "chart",
      title: "Break of Structure (BOS)",
      caption: "Quand le prix casse un sommet précédent, cela confirme que la tendance haussière continue.",
      placement: "hero",
    },
    inlineVisuals: [
      {
        id: "bos-vs-choch",
        type: "diagram",
        title: "BOS vs CHoCH",
        caption: "BOS = continuation de la tendance. CHoCH = possible changement de tendance.",
        placement: "inline",
      },
    ],
    summaryVisuals: [],
  },

  "structure-marche-choch-change-of-character": {
    objective: "Comprendre le Change of Character (CHoCH)",
    accentColor: "hsl(280,60%,55%)",
    heroVisual: {
      id: "hero-choch",
      type: "chart",
      title: "Change of Character (CHoCH)",
      caption: "Le premier signal que la tendance actuelle pourrait s'inverser.",
      placement: "hero",
    },
    inlineVisuals: [],
    summaryVisuals: [],
  },

  // === NIVEAU 4 : SUPPORTS ET RÉSISTANCES ===
  "supports-resistances-support": {
    objective: "Identifier une zone de support",
    accentColor: "hsl(40,80%,55%)",
    heroVisual: {
      id: "hero-support",
      type: "chart",
      title: "Zone de support",
      caption: "Un niveau où les acheteurs interviennent et empêchent le prix de baisser davantage.",
      placement: "hero",
    },
    inlineVisuals: [],
    summaryVisuals: [],
  },

  "supports-resistances-resistance": {
    objective: "Identifier une zone de résistance",
    accentColor: "hsl(40,80%,55%)",
    heroVisual: {
      id: "hero-resistance",
      type: "chart",
      title: "Zone de résistance",
      caption: "Un niveau où les vendeurs interviennent et empêchent le prix de monter davantage.",
      placement: "hero",
    },
    inlineVisuals: [],
    summaryVisuals: [],
  },

  "supports-resistances-zone-plutot-que-ligne": {
    objective: "Comprendre qu'une zone est plus fiable qu'une ligne exacte",
    accentColor: "hsl(40,80%,55%)",
    heroVisual: {
      id: "hero-zone-vs-line",
      type: "chart",
      title: "Zone vs Ligne",
      caption: "Le prix ne rebondit jamais exactement sur un chiffre. Il réagit dans une zone.",
      placement: "hero",
    },
    inlineVisuals: [],
    summaryVisuals: [],
  },

  "supports-resistances-cassure-retest": {
    objective: "Comprendre la cassure et le retest",
    accentColor: "hsl(40,80%,55%)",
    heroVisual: {
      id: "hero-break-retest",
      type: "chart",
      title: "Cassure + Retest",
      caption: "Une ancienne résistance cassée devient souvent un support. Le retest confirme la validité.",
      placement: "hero",
    },
    inlineVisuals: [],
    summaryVisuals: [],
  },

  "supports-resistances-fausse-cassure": {
    objective: "Reconnaître une fausse cassure",
    accentColor: "hsl(40,80%,55%)",
    heroVisual: {
      id: "hero-fakeout",
      type: "chart",
      title: "Fausse cassure (Fakeout)",
      caption: "Le prix franchit brièvement une zone clé puis revient en arrière. Un piège classique.",
      placement: "hero",
    },
    inlineVisuals: [],
    summaryVisuals: [],
  },

  "supports-resistances-order-block-simple": {
    objective: "Comprendre l'Order Block de manière simple",
    accentColor: "hsl(40,80%,55%)",
    heroVisual: {
      id: "hero-order-block",
      type: "chart",
      title: "Order Block (OB)",
      caption: "La dernière bougie opposée avant une forte impulsion. Une zone d'intérêt pour les traders.",
      placement: "hero",
    },
    inlineVisuals: [],
    summaryVisuals: [],
  },

  // === NIVEAU 5 : STRATÉGIES ===
  "strategies-strategie-tendance-pullback": {
    objective: "Appliquer la stratégie tendance + pullback",
    accentColor: "hsl(350,70%,55%)",
    heroVisual: {
      id: "hero-trend-pullback",
      type: "chart",
      title: "Stratégie : Tendance + Pullback",
      caption: "Attendre une correction dans une tendance claire pour reprendre position dans le sens de la tendance.",
      placement: "hero",
    },
    inlineVisuals: [],
    summaryVisuals: [],
  },

  "strategies-strategie-support-resistance": {
    objective: "Utiliser les supports et résistances comme stratégie",
    accentColor: "hsl(350,70%,55%)",
    heroVisual: {
      id: "hero-sr-strategy",
      type: "chart",
      title: "Stratégie Support/Résistance",
      caption: "Acheter sur le support et vendre sur la résistance, ou trader les cassures.",
      placement: "hero",
    },
    inlineVisuals: [],
    summaryVisuals: [],
  },

  "strategies-strategie-cassure-retest": {
    objective: "Trader la cassure avec retest",
    accentColor: "hsl(350,70%,55%)",
    heroVisual: {
      id: "hero-breakout-retest",
      type: "chart",
      title: "Stratégie Cassure + Retest",
      caption: "Attendre que le prix casse une zone, puis revenir tester cette zone avant d'entrer.",
      placement: "hero",
    },
    inlineVisuals: [],
    summaryVisuals: [],
  },

  "strategies-strategie-bos-pullback": {
    objective: "Utiliser le BOS avec un pullback",
    accentColor: "hsl(350,70%,55%)",
    inlineVisuals: [],
    summaryVisuals: [],
  },

  "strategies-confirmation-bougie": {
    objective: "Confirmer un setup avec une bougie de confirmation",
    accentColor: "hsl(350,70%,55%)",
    inlineVisuals: [],
    summaryVisuals: [],
  },

  "strategies-entree-stop-loss-take-profit": {
    objective: "Placer son entrée, son stop loss et son take profit",
    accentColor: "hsl(350,70%,55%)",
    heroVisual: {
      id: "hero-entry-sl-tp",
      type: "chart",
      title: "Entrée, Stop Loss et Take Profit",
      caption: "Trois piliers de chaque trade planifié. Chacun doit être défini AVANT d'entrer.",
      placement: "hero",
    },
    inlineVisuals: [
      {
        id: "risk-reward-diagram",
        type: "chart",
        title: "Ratio Risque/Rendement",
        caption: "Vise toujours un ratio minimum de 1:2. Risquer 1€ pour gagner 2€.",
        placement: "inline",
      },
    ],
    summaryVisuals: [],
  },

  // === NIVEAU 6 : GESTION DU RISQUE ===
  "gestion-risque-risque-plus-important-que-entree": {
    objective: "Comprendre pourquoi le risque est plus important que l'entrée",
    accentColor: "hsl(0,70%,50%)",
    heroVisual: {
      id: "hero-risk-importance",
      type: "image",
      title: "Le risque avant tout",
      caption: "Une bonne entrée avec une mauvaise gestion du risque = perte garantie.",
      imageUrl: "/academy-images/risk-first.jpg",
      alt: "Illustration de la protection du capital avant les profits avec un bouclier stylisé",
      placement: "hero",
    },
    inlineVisuals: [
      {
        id: "risk-first",
        type: "diagram",
        title: "La règle d'or",
        caption: "Protège ton capital. Les profits suivront naturellement avec la discipline.",
        placement: "inline",
      },
    ],
    summaryVisuals: [],
  },

  "gestion-risque-risquer-faible-pourcentage": {
    objective: "Apprendre à risquer un faible pourcentage par trade",
    accentColor: "hsl(0,70%,50%)",
    inlineVisuals: [
      {
        id: "risk-percentage",
        type: "diagram",
        title: "1% à 2% maximum par trade",
        caption: "Même 10 trades perdants d'affilée ne doivent pas te mettre en danger.",
        placement: "inline",
      },
    ],
    summaryVisuals: [],
  },

  "gestion-risque-calcul-stop-loss-take-profit": {
    objective: "Calculer correctement son stop loss et son take profit",
    accentColor: "hsl(0,70%,50%)",
    heroVisual: {
      id: "hero-sl-tp-calc",
      type: "chart",
      title: "Calcul du SL et TP",
      caption: "Le stop loss se place sur une zone technique invalide. Le TP sur une zone d'intérêt opposée.",
      placement: "hero",
    },
    inlineVisuals: [],
    summaryVisuals: [],
  },

  "gestion-risque-ratio-risque-rendement": {
    objective: "Comprendre et appliquer le ratio risque/rendement",
    accentColor: "hsl(0,70%,50%)",
    heroVisual: {
      id: "hero-risk-reward",
      type: "chart",
      title: "Ratio 1:2 minimum",
      caption: "Avec un winrate de 40% et un ratio 1:2, tu es profitable sur le long terme.",
      placement: "hero",
    },
    inlineVisuals: [],
    summaryVisuals: [],
  },

  "gestion-risque-drawdown-overtrading-revenge": {
    objective: "Comprendre le drawdown, l'overtrading et le revenge trading",
    accentColor: "hsl(0,70%,50%)",
    heroVisual: {
      id: "hero-emotions",
      type: "image",
      title: "Les émotions au trading",
      caption: "La peur et la cupidité sont les deux ennemis les plus dangereux du trader.",
      imageUrl: "/academy-images/emotional-discipline.jpg",
      alt: "Illustration des émotions de trading : peur, impatience, discipline avec un visage abstrait",
      placement: "hero",
    },
    inlineVisuals: [
      {
        id: "emotional-cycle",
        type: "diagram",
        title: "Le cycle émotionnel",
        caption: "Euphorie → Overconfidence → Perte → Peur → Revenge trading → Spiral négative.",
        placement: "inline",
      },
    ],
    summaryVisuals: [],
  },

  "gestion-risque-journal-trading-discipline": {
    objective: "Tenir un journal de trading et cultiver la discipline",
    accentColor: "hsl(0,70%,50%)",
    inlineVisuals: [
      {
        id: "journal-benefits",
        type: "diagram",
        title: "Le pouvoir du journal",
        caption: "Un journal honnête révèle tes patterns de réussite et tes biais émotionnels.",
        placement: "inline",
      },
    ],
    summaryVisuals: [],
  },

  // === NIVEAU 7 : ANALYSE COMPLÈTE ===
  "analyse-complete-identifier-tendance-principale": {
    objective: "Identifier la tendance principale d'un marché",
    accentColor: "hsl(190,80%,50%)",
    heroVisual: {
      id: "hero-trend-analysis",
      type: "chart",
      title: "Étape 1 : La tendance",
      caption: "Toujours commencer par répondre à cette question : le marché monte, baisse ou range ?",
      placement: "hero",
    },
    inlineVisuals: [],
    summaryVisuals: [],
  },

  "analyse-complete-identifier-zones-cles": {
    objective: "Repérer les zones clés sur un graphique",
    accentColor: "hsl(190,80%,50%)",
    heroVisual: {
      id: "hero-key-zones",
      type: "chart",
      title: "Étape 2 : Les zones clés",
      caption: "Marque les supports, résistances et order blocks qui comptent vraiment.",
      placement: "hero",
    },
    inlineVisuals: [],
    summaryVisuals: [],
  },

  "analyse-complete-construire-plan-acheteur": {
    objective: "Construire un plan de trade acheteur complet",
    accentColor: "hsl(190,80%,50%)",
    inlineVisuals: [
      {
        id: "buyer-plan",
        type: "chart",
        title: "Plan acheteur (Long)",
        caption: "Tendance haussière + zone support + confirmation = plan acheteur.",
        placement: "inline",
      },
    ],
    summaryVisuals: [],
  },

  "analyse-complete-construire-plan-vendeur": {
    objective: "Construire un plan de trade vendeur complet",
    accentColor: "hsl(190,80%,50%)",
    inlineVisuals: [
      {
        id: "seller-plan",
        type: "chart",
        title: "Plan vendeur (Short)",
        caption: "Tendance baissière + zone résistance + confirmation = plan vendeur.",
        placement: "inline",
      },
    ],
    summaryVisuals: [],
  },

  "analyse-complete-attendre-confirmation": {
    objective: "Apprendre à attendre la confirmation avant d'entrer",
    accentColor: "hsl(190,80%,50%)",
    heroVisual: {
      id: "hero-confirmation",
      type: "image",
      title: "La patience paie",
      caption: "Entrer trop tôt, c'est comme sauter dans un train en marche sans être sûr de la direction.",
      imageUrl: "/academy-images/patience-trading.jpg",
      alt: "Illustration de la patience et de l'attente d'un signal de confirmation en trading avec une horloge stylisée",
      placement: "hero",
    },
    inlineVisuals: [],
    summaryVisuals: [],
  },

  "analyse-complete-exemple-analyse-complete": {
    objective: "Analyser un graphique complet de A à Z",
    accentColor: "hsl(190,80%,50%)",
    heroVisual: {
      id: "hero-full-analysis",
      type: "chart",
      title: "Analyse complète sur un graphique",
      caption: "Tendance + Zones + Scénarios + Confirmation = Décision éclairée.",
      placement: "hero",
    },
    inlineVisuals: [],
    summaryVisuals: [],
  },

  // === NIVEAU 8 : PRATIQUE GUIDÉE ===
  "pratique-guidee-lire-graphique-simple": {
    objective: "Lire un graphique simple de manière structurée",
    accentColor: "hsl(170,60%,45%)",
    heroVisual: {
      id: "hero-practice-chart",
      type: "chart",
      title: "Pratique : Lire un graphique",
      caption: "Applique ce que tu as appris sur un vrai graphique simplifié.",
      placement: "hero",
    },
    inlineVisuals: [],
    summaryVisuals: [],
  },

  "pratique-guidee-trouver-tendance-zones": {
    objective: "Trouver la tendance et les zones clés sur un graphique",
    accentColor: "hsl(170,60%,45%)",
    heroVisual: {
      id: "hero-practice-zones",
      type: "chart",
      title: "Pratique : Tendances et zones",
      caption: "Entraîne-toi à repérer la tendance et les zones qui comptent.",
      placement: "hero",
    },
    inlineVisuals: [],
    summaryVisuals: [],
  },

  "pratique-guidee-identifier-bos-choch": {
    objective: "Identifier un BOS et un CHoCH sur un graphique",
    accentColor: "hsl(170,60%,45%)",
    heroVisual: {
      id: "hero-practice-bos-choch",
      type: "chart",
      title: "Pratique : BOS et CHoCH",
      caption: "Peux-tu repérer la cassure de structure et le changement de caractère ?",
      placement: "hero",
    },
    inlineVisuals: [],
    summaryVisuals: [],
  },

  "pratique-guidee-construire-plan-trade": {
    objective: "Construire un plan de trade complet sur un graphique",
    accentColor: "hsl(170,60%,45%)",
    heroVisual: {
      id: "hero-practice-plan",
      type: "chart",
      title: "Pratique : Plan de trade",
      caption: "Construis ton plan : entrée, SL, TP, risque, ratio.",
      placement: "hero",
    },
    inlineVisuals: [],
    summaryVisuals: [],
  },

  "pratique-guidee-decider-acheter-vendre-rien": {
    objective: "Décider : acheter, vendre ou ne rien faire",
    accentColor: "hsl(170,60%,45%)",
    heroVisual: {
      id: "hero-practice-decision",
      type: "image",
      title: "La meilleure décision",
      caption: "Parfois, ne rien faire est la décision la plus intelligente.",
      imageUrl: "/academy-images/patient-decision.jpg",
      alt: "Illustration d'un trader patient attendant le bon moment pour agir devant un écran",
      placement: "hero",
    },
    inlineVisuals: [],
    summaryVisuals: [],
  },
}

export function getLessonVisualConfig(slug: string): LessonVisualConfig | undefined {
  return lessonVisualMap[slug]
}

export function hasVisuals(slug: string): boolean {
  const config = lessonVisualMap[slug]
  if (!config) return false
  return !!(
    config.heroVisual ||
    config.inlineVisuals.length > 0 ||
    config.summaryVisuals.length > 0
  )
}

// Liste des slugs qui doivent ABSOLUMENT avoir un chart selon leur contenu
export const mandatoryChartSlugs = [
  "lecture-graphique-bougies-japonaises",
  "lecture-graphique-corps-meches-ouverture-cloture",
  "lecture-graphique-bougies-haussieres-baissieres",
  "lecture-graphique-impulsion-correction",
  "structure-marche-tendance-haussiere",
  "structure-marche-tendance-baissiere",
  "structure-marche-marche-en-range",
  "structure-marche-higher-high-higher-low",
  "structure-marche-lower-high-lower-low",
  "structure-marche-bos-break-of-structure",
  "structure-marche-choch-change-of-character",
  "supports-resistances-support",
  "supports-resistances-resistance",
  "supports-resistances-zone-plutot-que-ligne",
  "supports-resistances-cassure-retest",
  "supports-resistances-fausse-cassure",
  "supports-resistances-order-block-simple",
  "strategies-strategie-tendance-pullback",
  "strategies-strategie-support-resistance",
  "strategies-strategie-cassure-retest",
  "strategies-entree-stop-loss-take-profit",
  "gestion-risque-calcul-stop-loss-take-profit",
  "gestion-risque-ratio-risque-rendement",
  "analyse-complete-identifier-tendance-principale",
  "analyse-complete-identifier-zones-cles",
  "analyse-complete-exemple-analyse-complete",
  "pratique-guidee-lire-graphique-simple",
  "pratique-guidee-trouver-tendance-zones",
  "pratique-guidee-identifier-bos-choch",
  "pratique-guidee-construire-plan-trade",
]
