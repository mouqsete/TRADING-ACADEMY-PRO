import { ChartCard } from "@/components/trading-visuals/ChartCard"
import { CandlestickChartDemo } from "@/components/trading-visuals/CandlestickChartDemo"
import { BullishTrendChart } from "@/components/trading-visuals/BullishTrendChart"
import { BearishTrendChart } from "@/components/trading-visuals/BearishTrendChart"
import { RangeMarketChart } from "@/components/trading-visuals/RangeMarketChart"
import { SupportResistanceChart } from "@/components/trading-visuals/SupportResistanceChart"
import { BosChart } from "@/components/trading-visuals/BosChart"
import { ChochChart } from "@/components/trading-visuals/ChochChart"
import { FakeBreakoutChart } from "@/components/trading-visuals/FakeBreakoutChart"
import { OrderBlockChart } from "@/components/trading-visuals/OrderBlockChart"
import { LiquiditySweepChart } from "@/components/trading-visuals/LiquiditySweepChart"
import { RiskRewardChart } from "@/components/trading-visuals/RiskRewardChart"
import { PullbackExtensionChart } from "@/components/trading-visuals/PullbackExtensionChart"

export default function GraphiquesPage() {
  return (
    <div className="flex flex-col gap-8 p-4 md:p-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
          Bibliothèque graphique
        </h1>
        <p className="text-lg font-medium text-muted-foreground">
          Apprends à lire les graphiques
        </p>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Une collection de schémas pédagogiques pour comprendre le trading visuellement.
          Chaque carte représente un concept clé utilisé par les traders professionnels.
        </p>
      </div>

      {/* Bougies japonaises */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold">Bougies japonaises</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <ChartCard
            title="Bougies japonaises"
            description="Les chandeliers représentent l'ouverture, la clôture, le plus haut et le plus bas sur une période donnée."
          >
            <CandlestickChartDemo />
          </ChartCard>
        </div>
      </section>

      {/* Tendances */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold">Tendances</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <ChartCard
            title="Tendance haussière"
            description="Série de plus hauts et plus hauts de plus en plus élevés."
          >
            <BullishTrendChart />
          </ChartCard>
          <ChartCard
            title="Tendance baissière"
            description="Série de plus bas et plus bas de plus en plus bas."
          >
            <BearishTrendChart />
          </ChartCard>
          <ChartCard
            title="Range / Consolidation"
            description="Le prix oscille entre un support et une résistance horizontaux."
          >
            <RangeMarketChart />
          </ChartCard>
        </div>
      </section>

      {/* Supports/Résistances */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold">Supports et Résistances</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <ChartCard
            title="Support & Résistance"
            description="Niveaux clés où le prix a historiquement rebondi ou été rejeté."
          >
            <SupportResistanceChart />
          </ChartCard>
        </div>
      </section>

      {/* Structure */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold">Structure de marché</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <ChartCard
            title="Break of Structure (BOS)"
            description="Cassure d'un plus haut précédent confirmant la continuation haussière."
          >
            <BosChart />
          </ChartCard>
          <ChartCard
            title="Change of Character (CHoCH)"
            description="Cassure d'un plus bas précédent signalant un retournement baissier."
          >
            <ChochChart />
          </ChartCard>
        </div>
      </section>

      {/* Cassures */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold">Cassures</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <ChartCard
            title="Fausse cassure (Fakeout)"
            description="Le prix casse un niveau puis revient rapidement : c'est un piège."
          >
            <FakeBreakoutChart />
          </ChartCard>
        </div>
      </section>

      {/* Zones */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold">Zones clés</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <ChartCard
            title="Order Block"
            description="Zone de liquidité institutionnelle créée avant un mouvement impulsif."
          >
            <OrderBlockChart />
          </ChartCard>
          <ChartCard
            title="Liquidity Sweep"
            description="Le prix piège les stops sous un support avant de reversal fortement."
          >
            <LiquiditySweepChart />
          </ChartCard>
        </div>
      </section>

      {/* Risk/Reward */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold">Risk / Reward</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <ChartCard
            title="Risk/Reward Ratio"
            description="Visualisation du ratio risque/rendement pour un setup de trading."
          >
            <RiskRewardChart />
          </ChartCard>
        </div>
      </section>

      {/* Pullbacks */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold">Pullbacks</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <ChartCard
            title="Pullback & Extension"
            description="Retour sur la tendance avant continuation du mouvement principal."
          >
            <PullbackExtensionChart />
          </ChartCard>
        </div>
      </section>
    </div>
  )
}
