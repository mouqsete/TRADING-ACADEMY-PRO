"use client";

import Link from "next/link";
import { motion } from "framer-motion";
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
} from "lucide-react";
import { Button } from "@/components/ui/button";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const benefits = [
  {
    icon: BarChart3,
    title: "Comprendre les bases du trading",
    description:
      "Maîtrise le vocabulaire, les concepts fondamentaux et le fonctionnement des marchés financiers.",
  },
  {
    icon: LineChart,
    title: "Lire les graphiques simplement",
    description:
      "Apprends à interpréter les prix, les volumes et les structures de marché en un coup d'œil.",
  },
  {
    icon: TrendingUp,
    title: "Identifier les tendances",
    description:
      "Développe ta capacité à repérer les tendances haussières, baissières et les ranges.",
  },
  {
    icon: Target,
    title: "Apprendre les supports et résistances",
    description:
      "Découvre comment identifier les zones clés où le prix rebondit ou inverse.",
  },
  {
    icon: CandlestickChart,
    title: "Comprendre les bougies japonaises",
    description:
      "Interprète les patterns de chandeliers pour anticiper les mouvements de prix.",
  },
  {
    icon: PenTool,
    title: "S'entraîner avec des exercices",
    description:
      "Pratique sur des cas réels avec des exercices interactifs et immédiats.",
  },
  {
    icon: Brain,
    title: "Tester ses connaissances avec des quiz",
    description:
      "Valide ta progression avec des quiz adaptés à chaque niveau d'apprentissage.",
  },
  {
    icon: Activity,
    title: "Suivre sa progression",
    description:
      "Visualise ton avancement, tes scores et maintiens ta motivation jour après jour.",
  },
];

const methodSteps = [
  {
    step: "01",
    title: "Regarder",
    description: "Observe des exemples concrets et des explications visuelles.",
  },
  {
    step: "02",
    title: "Comprendre",
    description: "Assimile les concepts grâce à des analogies simples et des résumés.",
  },
  {
    step: "03",
    title: "Pratiquer",
    description: "Applique immédiatement ce que tu as appris via des exercices guidés.",
  },
  {
    step: "04",
    title: "Tester",
    description: "Vérifie tes connaissances avec des quiz et des mises en situation.",
  },
  {
    step: "05",
    title: "Progresser",
    description: "Passe au niveau supérieur et construis ta discipline de trader.",
  },
];

const levels = [
  {
    icon: Eye,
    title: "Découverte",
    description: "Les bases du trading et du vocabulaire",
    color: "text-blue-400",
  },
  {
    icon: BookOpen,
    title: "Graphiques",
    description: "Lire et comprendre un graphique",
    color: "text-cyan-400",
  },
  {
    icon: TrendingUp,
    title: "Tendances",
    description: "Identifier la direction du marché",
    color: "text-emerald-400",
  },
  {
    icon: Target,
    title: "Zones clés",
    description: "Supports, résistances et zones de prix",
    color: "text-amber-400",
  },
  {
    icon: CandlestickChart,
    title: "Bougies",
    description: "Les chandeliers japonais et leurs patterns",
    color: "text-orange-400",
  },
  {
    icon: BarChart3,
    title: "Indicateurs",
    description: "Les outils d'analyse technique",
    color: "text-violet-400",
  },
  {
    icon: Brain,
    title: "Psychologie",
    description: "Gérer ses émotions et sa discipline",
    color: "text-rose-400",
  },
  {
    icon: Award,
    title: "Expert",
    description: "Construire son plan de trading complet",
    color: "text-yellow-400",
  },
];

const stats = [
  { label: "50+ leçons", description: "Contenu riche et progressif" },
  { label: "8 niveaux", description: "De débutant à expert" },
  { label: "Quiz interactifs", description: "Validation des connaissances" },
  { label: "Exercices pratiques", description: "Apprentissage par la pratique" },
];

export default function LandingPage() {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 glass-light">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
          <Link
            href="/"
            className="font-heading text-lg font-bold text-foreground"
          >
            Trading Academy Pro
          </Link>
          <nav className="hidden items-center gap-6 md:flex">
            <Link
              href="#programme"
              className="text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              Programme
            </Link>
            <Link
              href="#fonctionnalites"
              className="text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              Fonctionnalités
            </Link>
            <Link href="/login">
              <Button variant="ghost" size="sm">
                Connexion
              </Button>
            </Link>
            <Link href="/register">
              <Button size="sm" className="gradient-primary text-white">
                S'inscrire
              </Button>
            </Link>
          </nav>
          <div className="flex items-center gap-2 md:hidden">
            <Link href="/login">
              <Button variant="ghost" size="sm">
                Connexion
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-28 pb-20 gradient-hero">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="mx-auto max-w-4xl text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl md:text-6xl">
              Apprends le trading étape par étape,{" "}
              <span className="text-gradient">
                sans te perdre dans la complexité.
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
              Une méthode visuelle, simple et progressive pour comprendre les
              marchés, lire les graphiques et construire une vraie discipline.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/register">
                <Button size="lg" className="gradient-primary gap-2 text-white">
                  Commencer gratuitement
                  <ArrowRight className="size-4" />
                </Button>
              </Link>
              <Link href="#programme">
                <Button size="lg" variant="outline">
                  Voir le programme
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="fonctionnalites" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <motion.div
            className="mb-12 text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h2 className="text-3xl font-bold tracking-tight">
              Ce que tu vas apprendre
            </h2>
            <p className="mt-3 text-muted-foreground">
              Un programme complet pour devenir autonome sur les marchés
            </p>
          </motion.div>
          <motion.div
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {benefits.map((benefit) => (
              <motion.div
                key={benefit.title}
                variants={fadeInUp}
                className="gradient-card rounded-xl p-6 transition-transform hover:-translate-y-1"
              >
                <benefit.icon className="size-8 text-primary" />
                <h3 className="mt-4 font-semibold text-foreground">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Method Section */}
      <section className="border-y border-border/50 bg-muted/20 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div
            className="mb-12 text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h2 className="text-3xl font-bold tracking-tight">
              Notre méthode pédagogique
            </h2>
            <p className="mt-3 text-muted-foreground">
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
                transition={{ delay: i * 0.1 }}
                className="relative flex flex-col items-center text-center"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-lg font-bold text-primary">
                  {step.step}
                </div>
                {i < methodSteps.length - 1 && (
                  <div className="absolute top-7 left-full hidden h-px w-full -translate-y-1/2 bg-border lg:block" />
                )}
                <h3 className="mt-4 font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Levels Section */}
      <section id="programme" className="py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <motion.div
            className="mb-12 text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h2 className="text-3xl font-bold tracking-tight">
              Ton parcours d'apprentissage
            </h2>
            <p className="mt-3 text-muted-foreground">
              8 niveaux pour passer de débutant à trader discipliné
            </p>
          </motion.div>
          <div className="relative space-y-8">
            <div className="absolute top-0 bottom-0 left-6 w-px bg-border md:left-1/2" />
            {levels.map((level, i) => {
              const isEven = i % 2 === 0;
              return (
                <motion.div
                  key={level.title}
                  initial={{ opacity: 0, x: isEven ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="relative flex items-center gap-6 md:gap-0"
                >
                  <div
                    className={`flex-1 ${isEven ? "md:pr-12 md:text-right" : "md:order-3 md:pl-12 md:text-left"}`}
                  >
                    <h3 className="text-lg font-semibold">{level.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {level.description}
                    </p>
                  </div>

                  <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-card ring-1 ring-border md:order-2">
                    <level.icon className={`size-5 ${level.color}`} />
                  </div>

                  <div
                    className={`hidden flex-1 md:block ${isEven ? "" : "md:order-1"}`}
                  />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y border-border/50 bg-muted/20 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div
            className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                variants={fadeInUp}
                className="text-center"
              >
                <div className="text-3xl font-bold text-gradient">
                  {stat.label}
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  {stat.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h2 className="text-3xl font-bold tracking-tight">
              Prêt à commencer ton parcours ?
            </h2>
            <p className="mt-4 text-muted-foreground">
              Rejoins des centaines d'apprenants et construis tes compétences en
              trading pas à pas.
            </p>
            <div className="mt-8">
              <Link href="/register">
                <Button size="lg" className="gradient-primary gap-2 text-white">
                  Créer mon compte gratuit
                  <ArrowRight className="size-4" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/30 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <h4 className="font-heading font-semibold">
                Trading Academy Pro
              </h4>
              <p className="mt-3 text-sm text-muted-foreground">
                La plateforme d'apprentissage du trading pour les débutants
                ambitieux.
              </p>
            </div>
            <div>
              <h4 className="font-semibold">Navigation</h4>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/academy" className="hover:text-foreground">
                    Académie
                  </Link>
                </li>
                <li>
                  <Link href="/exercises" className="hover:text-foreground">
                    Exercices
                  </Link>
                </li>
                <li>
                  <Link href="/quiz" className="hover:text-foreground">
                    Quiz
                  </Link>
                </li>
                <li>
                  <Link href="/glossary" className="hover:text-foreground">
                    Glossaire
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold">Compte</h4>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/login" className="hover:text-foreground">
                    Connexion
                  </Link>
                </li>
                <li>
                  <Link href="/register" className="hover:text-foreground">
                    Inscription
                  </Link>
                </li>
                <li>
                  <Link href="/profile" className="hover:text-foreground">
                    Profil
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold">Légal</h4>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Mentions légales
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Politique de confidentialité
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-10 rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-center text-sm text-destructive">
            Cette application est destinée à l'apprentissage. Elle ne constitue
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
  );
}
