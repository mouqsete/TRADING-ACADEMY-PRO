"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import {
  BarChart3,
  TrendingUp,
  CandlestickChart,
  Target,
  PenTool,
  LineChart,
  Brain,
  Activity,
  Eye,
  BookOpen,
  ArrowRight,
  Award,
  Sparkles,
  Shield,
  Zap,
  ChevronRight,
  GraduationCap,
  CheckCircle2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { GradientOrb } from "@/components/ui-premium/GradientOrb"
import { GlowCard } from "@/components/ui-premium/GlowCard"
import { NeonDivider } from "@/components/ui-premium/NeonDivider"
import { FuturisticBackground } from "@/components/ui-premium/FuturisticBackground"

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
}

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}

const scaleIn = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } },
}

const benefits = [
  {
    icon: BarChart3,
    title: "Comprendre les bases du trading",
    description: "Maîtrise le vocabulaire, les concepts fondamentaux et le fonctionnement des marchés financiers.",
    color: "cyan" as const,
  },
  {
    icon: LineChart,
    title: "Lire les graphiques simplement",
    description: "Apprends à interpréter les prix, les volumes et les structures de marché en un coup d'œil.",
    color: "emerald" as const,
  },
  {
    icon: TrendingUp,
    title: "Identifier les tendances",
    description: "Développe ta capacité à repérer les tendances haussières, baissières et les ranges.",
    color: "violet" as const,
  },
  {
    icon: Target,
    title: "Maîtriser les zones clés",
    description: "Découvre comment identifier les zones où le prix rebondit ou inverse.",
    color: "amber" as const,
  },
  {
    icon: CandlestickChart,
    title: "Comprendre les bougies japonaises",
    description: "Interprète les patterns de chandeliers pour anticiper les mouvements de prix.",
    color: "rose" as const,
  },
  {
    icon: PenTool,
    title: "S'entraîner avec des exercices",
    description: "Pratique sur des cas réels avec des exercices interactifs et immédiats.",
    color: "cyan" as const,
  },
  {
    icon: Brain,
    title: "Tester ses connaissances",
    description: "Valide ta progression avec des quiz adaptés à chaque niveau d'apprentissage.",
    color: "violet" as const,
  },
  {
    icon: Activity,
    title: "Suivre sa progression",
    description: "Visualise ton avancement, tes scores et maintiens ta motivation jour après jour.",
    color: "emerald" as const,
  },
]

const methodSteps = [
  {
    step: "01",
    title: "Regarder",
    description: "Observe des exemples concrets et des explications visuelles.",
    icon: Eye,
    color: "cyan" as const,
  },
  {
    step: "02",
    title: "Comprendre",
    description: "Assimile les concepts grâce à des analogies simples et des résumés.",
    icon: Brain,
    color: "violet" as const,
  },
  {
    step: "03",
    title: "Pratiquer",
    description: "Applique immédiatement ce que tu as appris via des exercices guidés.",
    icon: PenTool,
    color: "emerald" as const,
  },
  {
    step: "04",
    title: "Tester",
    description: "Vérifie tes connaissances avec des quiz et des mises en situation.",
    icon: Target,
    color: "amber" as const,
  },
  {
    step: "05",
    title: "Progresser",
    description: "Passe au niveau supérieur et construis ta discipline de trader.",
    icon: TrendingUp,
    color: "rose" as const,
  },
]

const levels = [
  { icon: Eye, title: "Découverte", description: "Les bases du trading et du vocabulaire", color: "text-cyan-400", bg: "bg-cyan-500/10", border: "border-cyan-500/20" },
  { icon: BookOpen, title: "Graphiques", description: "Lire et comprendre un graphique", color: "text-cyan-400", bg: "bg-cyan-500/10", border: "border-cyan-500/20" },
  { icon: TrendingUp, title: "Tendances", description: "Identifier la direction du marché", color: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/20" },
  { icon: Target, title: "Zones clés", description: "Supports, résistances et zones de prix", color: "text-amber-400", bg: "bg-amber-500/10", border: "border-amber-500/20" },
  { icon: CandlestickChart, title: "Bougies", description: "Les chandeliers japonais et leurs patterns", color: "text-orange-400", bg: "bg-orange-500/10", border: "border-orange-500/20" },
  { icon: BarChart3, title: "Indicateurs", description: "Les outils d'analyse technique", color: "text-violet-400", bg: "bg-violet-500/10", border: "border-violet-500/20" },
  { icon: Brain, title: "Psychologie", description: "Gérer ses émotions et sa discipline", color: "text-rose-400", bg: "bg-rose-500/10", border: "border-rose-500/20" },
  { icon: Award, title: "Expert", description: "Construire son plan de trading complet", color: "text-yellow-400", bg: "bg-yellow-500/10", border: "border-yellow-500/20" },
]

const colorMap: Record<string, string> = {
  cyan: "text-cyan-400",
  emerald: "text-emerald-400",
  violet: "text-violet-400",
  amber: "text-amber-400",
  rose: "text-rose-400",
}

const bgColorMap: Record<string, string> = {
  cyan: "bg-cyan-500/10",
  emerald: "bg-emerald-500/10",
  violet: "bg-violet-500/10",
  amber: "bg-amber-500/10",
  rose: "bg-rose-500/10",
}

export default function LandingPage() {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.06] bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg gradient-primary">
              <TrendingUp className="size-4 text-white" />
            </div>
            <span className="text-lg font-bold tracking-tight">Trading Academy</span>
          </Link>
          <nav className="hidden items-center gap-8 md:flex">
            <Link href="#programme" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
              Programme
            </Link>
            <Link href="#methode" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
              Méthode
            </Link>
            <Link href="#fonctionnalites" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
              Fonctionnalités
            </Link>
            <Link href="/login">
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                Connexion
              </Button>
            </Link>
            <Link href="/register">
              <Button size="sm" className="gradient-primary gap-1.5 border-0 font-semibold text-white shadow-lg shadow-cyan-500/20">
                S&apos;inscrire
                <ArrowRight className="size-3.5" />
              </Button>
            </Link>
          </nav>
          <div className="flex items-center gap-2 md:hidden">
            <Link href="/login">
              <Button variant="ghost" size="sm" className="text-muted-foreground">
                Connexion
              </Button>
            </Link>
            <Link href="/register">
              <Button size="sm" className="gradient-primary gap-1.5 border-0 font-semibold text-white">
                S&apos;inscrire
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <FuturisticBackground variant="minimal" intensity="strong" className="min-h-[90vh] overflow-hidden pt-16">
        <GradientOrb color="cyan" size="xl" opacity={0.15} position="top-right" />
        <GradientOrb color="violet" size="lg" opacity={0.1} position="bottom-left" />

        <div className="relative z-10 mx-auto flex min-h-[90vh] max-w-7xl flex-col items-center justify-center px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/5 px-4 py-1.5">
              <Sparkles className="size-3.5 text-cyan-400" />
              <span className="text-xs font-medium text-cyan-400">Plateforme d&apos;apprentissage immersive</span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-4xl text-center text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Maîtrise le trading{" "}
            <span className="text-gradient">pas à pas</span>
            <span className="mt-2 block text-foreground/80">dans une académie visuelle et moderne</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mx-auto mt-6 max-w-2xl text-center text-lg text-muted-foreground"
          >
            Une méthode visuelle, simple et progressive pour comprendre les
            marchés, lire les graphiques et construire une vraie discipline.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Link href="/register">
              <Button size="lg" className="gradient-primary gap-2 border-0 px-8 text-base font-semibold text-white shadow-lg shadow-cyan-500/25 hover:shadow-xl hover:shadow-cyan-500/30">
                Commencer gratuitement
                <ArrowRight className="size-4" />
              </Button>
            </Link>
            <Link href="#programme">
              <Button size="lg" variant="outline" className="gap-2 border-white/10 px-8 text-base font-medium text-muted-foreground hover:border-white/20 hover:text-foreground">
                Découvrir le programme
                <ChevronRight className="size-4" />
              </Button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="mt-12 flex items-center gap-8 text-sm text-muted-foreground"
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="size-4 text-emerald-400" />
              <span>Gratuit</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="size-4 text-cyan-400" />
              <span>Sans risque</span>
            </div>
            <div className="hidden items-center gap-2 sm:flex">
              <Zap className="size-4 text-amber-400" />
              <span>Progressif</span>
            </div>
          </motion.div>
        </div>
      </FuturisticBackground>

      <NeonDivider color="gradient" />

      {/* Benefits Section */}
      <section id="fonctionnalites" className="relative py-24">
        <FuturisticBackground variant="mesh" intensity="subtle" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
          <motion.div
            className="mb-16 text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/5 px-4 py-1.5">
              <GraduationCap className="size-3.5 text-violet-400" />
              <span className="text-xs font-medium text-violet-400">Apprentissage complet</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Ce que tu vas <span className="text-gradient">apprendre</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              Un programme complet pour devenir autonome sur les marchés
            </p>
          </motion.div>

          <motion.div
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {benefits.map((benefit) => (
              <motion.div key={benefit.title} variants={scaleIn}>
                <GlowCard glowColor={benefit.color} borderGradient className="h-full">
                  <div className="p-6">
                    <div className={cn("mb-4 inline-flex rounded-xl p-3", bgColorMap[benefit.color])}>
                      <benefit.icon className={cn("size-5", colorMap[benefit.color])} />
                    </div>
                    <h3 className="font-semibold text-foreground">
                      {benefit.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {benefit.description}
                    </p>
                  </div>
                </GlowCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <NeonDivider color="gradient" />

      {/* Method Section */}
      <section id="methode" className="relative py-24">
        <FuturisticBackground variant="grid" intensity="subtle" />
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div
            className="mb-16 text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-4 py-1.5">
              <Zap className="size-3.5 text-emerald-400" />
              <span className="text-xs font-medium text-emerald-400">Méthode éprouvée</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Notre méthode <span className="text-gradient">pédagogique</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              5 étapes pour maîtriser le trading
            </p>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {methodSteps.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="group relative"
              >
                <div className="relative overflow-hidden rounded-xl border border-white/[0.06] bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-white/[0.1]">
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{
                    background: `radial-gradient(circle at 50% 30%, currentColor / 3%, transparent 60%)`
                  }} />
                  <div className={cn("relative z-10 mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl", bgColorMap[step.color])}>
                    <step.icon className={cn("size-6", colorMap[step.color])} />
                  </div>
                  <div className="relative z-10 mb-1 text-xs font-bold uppercase tracking-widest text-muted-foreground">
                    Étape {step.step}
                  </div>
                  <h3 className="relative z-10 text-base font-semibold">{step.title}</h3>
                  <p className="relative z-10 mt-2 text-sm text-muted-foreground">
                    {step.description}
                  </p>
                </div>
                {i < methodSteps.length - 1 && (
                  <div className="absolute top-1/2 -right-3 hidden h-px w-6 lg:block">
                    <ChevronRight className="size-4 text-muted-foreground/30" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <NeonDivider color="gradient" />

      {/* Levels Section */}
      <section id="programme" className="relative py-24">
        <FuturisticBackground variant="minimal" intensity="medium" />
        <GradientOrb color="violet" size="xl" opacity={0.08} position="bottom-right" />

        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6">
          <motion.div
            className="mb-16 text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/5 px-4 py-1.5">
              <TrendingUp className="size-3.5 text-cyan-400" />
              <span className="text-xs font-medium text-cyan-400">Parcours structuré</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Ton parcours <span className="text-gradient">d&apos;apprentissage</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              8 niveaux pour passer de débutant à trader discipliné
            </p>
          </motion.div>

          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/30 via-violet-500/20 to-transparent md:left-1/2" />

            <div className="space-y-4">
              {levels.map((level, i) => {
                const isEven = i % 2 === 0
                return (
                  <motion.div
                    key={level.title}
                    initial={{ opacity: 0, x: isEven ? -20 : 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                    className="relative flex items-stretch gap-6 md:gap-0"
                  >
                    <div
                      className={`flex-1 ${isEven ? "md:pr-10 md:text-right" : "md:order-3 md:pl-10 md:text-left"}`}
                    >
                      <div className={`overflow-hidden rounded-xl border border-white/[0.06] bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-5 transition-all duration-300 hover:border-white/[0.1] hover:shadow-lg hover:shadow-black/30 ${level.border}`}>
                        <h3 className="text-lg font-semibold">{level.title}</h3>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {level.description}
                        </p>
                      </div>
                    </div>

                    <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-gradient-to-br from-white/[0.06] to-white/[0.02] md:order-2">
                      <level.icon className={`size-5 ${level.color}`} />
                    </div>

                    <div
                      className={`hidden flex-1 md:block ${isEven ? "" : "md:order-1"}`}
                    />
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      <NeonDivider color="gradient" />

      {/* Stats Section */}
      <section className="relative py-24">
        <FuturisticBackground variant="dots" intensity="subtle" />
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div
            className="mb-16 text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Des résultats <span className="text-gradient">concrets</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              Une plateforme conçue pour la progression réelle
            </p>
          </motion.div>

          <motion.div
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              { value: "50+", label: "Leçons", desc: "Contenu riche et progressif", color: "cyan" as const },
              { value: "8", label: "Niveaux", desc: "De débutant à expert", color: "violet" as const },
              { value: "100+", label: "Quiz", desc: "Validation des connaissances", color: "emerald" as const },
              { value: "∞", label: "Progression", desc: "Apprentissage par la pratique", color: "amber" as const },
            ].map((stat) => (
              <motion.div key={stat.label} variants={scaleIn}>
                <GlowCard glowColor={stat.color} borderGradient className="p-8 text-center">
                  <div className={cn("text-4xl font-bold", colorMap[stat.color])}>
                    {stat.value}
                  </div>
                  <div className="mt-1 text-lg font-semibold">{stat.label}</div>
                  <p className="mt-1 text-sm text-muted-foreground">{stat.desc}</p>
                </GlowCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <NeonDivider color="gradient" />

      {/* CTA Section */}
      <section className="relative py-24">
        <FuturisticBackground variant="minimal" intensity="strong" />
        <GradientOrb color="cyan" size="lg" opacity={0.1} position="center" />
        <GradientOrb color="violet" size="md" opacity={0.08} position="bottom-right" />

        <div className="relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/5 px-4 py-1.5">
              <Sparkles className="size-3.5 text-cyan-400" />
              <span className="text-xs font-medium text-cyan-400">Rejoins l&apos;académie</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              Prêt à commencer <span className="text-gradient">ton parcours</span> ?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Rejoins des centaines d&apos;apprenants et construis tes compétences en
              trading pas à pas.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/register">
                <Button size="lg" className="gradient-primary gap-2 border-0 px-8 text-base font-semibold text-white shadow-lg shadow-cyan-500/25 hover:shadow-xl hover:shadow-cyan-500/30">
                  Créer mon compte gratuit
                  <ArrowRight className="size-4" />
                </Button>
              </Link>
              <Link href="#programme">
                <Button size="lg" variant="outline" className="gap-2 border-white/10 px-8 font-medium text-muted-foreground hover:border-white/20 hover:text-foreground">
                  En savoir plus
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.06] bg-background py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg gradient-primary">
                  <TrendingUp className="size-4 text-white" />
                </div>
                <span className="text-lg font-bold tracking-tight">Trading Academy</span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                La plateforme d&apos;apprentissage du trading pour les débutants
                ambitieux.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground">Navigation</h4>
              <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                <li><Link href="/academy" className="transition-colors hover:text-foreground">Académie</Link></li>
                <li><Link href="/exercises" className="transition-colors hover:text-foreground">Exercices</Link></li>
                <li><Link href="/quiz" className="transition-colors hover:text-foreground">Quiz</Link></li>
                <li><Link href="/glossary" className="transition-colors hover:text-foreground">Glossaire</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground">Compte</h4>
              <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                <li><Link href="/login" className="transition-colors hover:text-foreground">Connexion</Link></li>
                <li><Link href="/register" className="transition-colors hover:text-foreground">Inscription</Link></li>
                <li><Link href="/profile" className="transition-colors hover:text-foreground">Profil</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground">Légal</h4>
              <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                <li><Link href="#" className="transition-colors hover:text-foreground">Mentions légales</Link></li>
                <li><Link href="#" className="transition-colors hover:text-foreground">Politique de confidentialité</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-10 rounded-xl border border-destructive/20 bg-destructive/5 p-4 text-center text-sm text-destructive/90">
            Cette application est destinée à l&apos;apprentissage. Elle ne constitue
            pas un conseil financier. Le trading comporte des risques
            importants.
          </div>
          <p className="mt-8 text-center text-xs text-muted-foreground">
            © {new Date().getFullYear()} Trading Academy Pro. Tous droits
            réservés.
          </p>
        </div>
      </footer>
    </div>
  )
}

