"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Mic, Zap, BarChart3, Shield, Clock, Users, TrendingUp,
  ChevronRight, Check, X, ArrowRight, Car, Monitor, Brain,
  Globe, Lock, Server, MessageSquare, Eye, Target
} from "lucide-react";

// Animation wrapper
function FadeIn({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  return (
    <motion.span
      ref={ref}
      className="font-mono text-4xl md:text-5xl font-bold text-[var(--color-lime)]"
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
    >
      {isInView ? (
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {value}{suffix}
        </motion.span>
      ) : "0"}
    </motion.span>
  );
}

// Nav
function Navbar() {
  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-[var(--color-dark)]/80 border-b border-white/5"
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="text-xl font-bold tracking-tight">
          <span className="text-[var(--color-lime)]">⚡</span> SIEA
        </a>
        <div className="hidden md:flex items-center gap-8 text-sm text-white/60">
          {[
            ["Problème", "#problem"],
            ["Solution", "#solution"],
            ["Process", "#how"],
            ["Résultats", "#results"],
            ["Techno", "#tech"],
            ["Tarifs", "#pricing"],
          ].map(([label, href]) => (
            <a key={href} href={href} className="hover:text-white transition-colors">{label}</a>
          ))}
        </div>
        <a
          href="#cta-final"
          className="bg-[var(--color-lime)] text-black text-sm font-semibold px-5 py-2.5 rounded-full hover:brightness-110 transition-all"
        >
          Demander une démo
        </a>
      </div>
    </motion.nav>
  );
}

// Hero
function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      {/* Grid background */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
        backgroundSize: "60px 60px"
      }} />
      {/* Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--color-lime)]/5 rounded-full blur-[120px]" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <FadeIn>
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 text-sm text-white/70 mb-8">
            <span className="w-2 h-2 bg-[var(--color-lime)] rounded-full animate-pulse" />
            POC fonctionnel disponible
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.05] mb-6">
            Votre drive.
            <br />
            Sans friction.
            <br />
            <span className="text-[var(--color-lime)]">Avec l&apos;IA.</span>
          </h1>
        </FadeIn>

        <FadeIn delay={0.2}>
          <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto mb-4">
            <span className="text-white/80 font-medium">Système Intelligent d&apos;Écoute & d&apos;Analyse</span>
          </p>
          <p className="text-base md:text-lg text-white/40 max-w-2xl mx-auto mb-10">
            L&apos;assistant vocal qui prend les commandes, réduit les erreurs et optimise votre débit. Sans changer votre infrastructure.
          </p>
        </FadeIn>

        <FadeIn delay={0.3}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <a href="#cta-final" className="bg-[var(--color-lime)] text-black font-semibold px-8 py-4 rounded-full text-lg hover:brightness-110 hover:scale-105 transition-all flex items-center gap-2">
              Demander une démo <ArrowRight className="w-5 h-5" />
            </a>
            <a href="#poc" className="text-white/60 hover:text-white transition-colors flex items-center gap-2 text-lg">
              Voir le POC <ChevronRight className="w-5 h-5" />
            </a>
          </div>
        </FadeIn>

        <FadeIn delay={0.4}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto">
            {[
              ["-40%", "Temps de service"],
              ["98%", "Précision commandes"],
              ["-60%", "Erreurs humaines"],
              ["24/7", "Disponibilité"],
            ].map(([val, label], i) => (
              <div key={i} className="text-center">
                <div className="font-mono text-2xl md:text-3xl font-bold text-[var(--color-lime)] mb-1">{val}</div>
                <div className="text-xs text-white/40">{label}</div>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[var(--color-dark)] to-transparent" />
    </section>
  );
}

// Problem section
function Problem() {
  const problems = [
    { icon: Clock, title: "Files d'attente chroniques", desc: "Le goulot d'étranglement à la borne coûte en moyenne 23% de commandes perdues aux heures de pointe." },
    { icon: X, title: "Erreurs de commande répétées", desc: "7 à 12% des commandes drive contiennent au moins une erreur. Chaque erreur nuit à la satisfaction client." },
    { icon: Users, title: "Pression RH insoutenable", desc: "Turn-over élevé, difficultés de recrutement, coûts de formation en hausse constante." },
    { icon: TrendingUp, title: "Coûts main d'œuvre en hausse", desc: "L'augmentation du SMIC et des charges comprime les marges opérationnelles des franchisés." },
    { icon: Target, title: "Expérience client inégale", desc: "La qualité varie selon l'opérateur, l'horaire, le stress. Impossible de garantir un standard uniforme." },
    { icon: Eye, title: "Zéro données exploitables", desc: "Les interactions drive ne sont pas tracées. Aucune donnée client, aucun insight comportemental." },
  ];

  return (
    <section id="problem" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn>
          <p className="text-sm font-medium text-[var(--color-lime)] mb-4 tracking-widest uppercase">Le constat</p>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Le drive d&apos;aujourd&apos;hui a un <span className="text-[var(--color-lime)]">problème structurel</span>.
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mb-16">
            Les grandes chaînes perdent chaque jour des revenus à cause de frictions opérationnelles que la technologie peut résoudre.
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {problems.map((p, i) => (
            <FadeIn key={i} delay={i * 0.08}>
              <div className="group bg-white/[0.02] border border-white/5 rounded-2xl p-6 hover:border-[var(--color-lime)]/20 hover:bg-white/[0.04] transition-all duration-300">
                <div className="w-10 h-10 bg-[var(--color-lime)]/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-[var(--color-lime)]/20 transition-colors">
                  <p.icon className="w-5 h-5 text-[var(--color-lime)]" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{p.title}</h3>
                <p className="text-sm text-white/40 leading-relaxed">{p.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

// Solution
function Solution() {
  const features = [
    { icon: Mic, text: "Dialogue naturel en temps réel, même en environnement bruyant" },
    { icon: Monitor, text: "Connexion native POS, KDS et systèmes existants" },
    { icon: Car, text: "Reconnaissance plaque d'immatriculation et fidélisation client" },
    { icon: BarChart3, text: "Gestion dynamique des promotions et menus en temps réel" },
    { icon: Globe, text: "Infrastructure cloud scalable, de 1 à 1000 sites" },
  ];

  return (
    <section id="solution" className="py-24 md:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--color-lime)]/[0.02] to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6">
        <FadeIn>
          <p className="text-sm font-medium text-[var(--color-lime)] mb-4 tracking-widest uppercase">La solution</p>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Un assistant IA qui ne rate <span className="text-[var(--color-lime)]">jamais</span> une commande.
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mb-16">
            SIEA prend en charge l&apos;intégralité de l&apos;interaction client, de la détection du véhicule à la transmission cuisine, avec une précision impossible à atteindre manuellement.
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((f, i) => (
            <FadeIn key={i} delay={i * 0.08}>
              <div className="flex items-start gap-4 bg-white/[0.02] border border-white/5 rounded-xl p-5 hover:border-[var(--color-lime)]/20 transition-all">
                <div className="w-10 h-10 bg-[var(--color-lime)]/10 rounded-lg flex items-center justify-center shrink-0">
                  <f.icon className="w-5 h-5 text-[var(--color-lime)]" />
                </div>
                <p className="text-sm text-white/70 leading-relaxed">{f.text}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

// Process/How
function Process() {
  const steps = [
    { num: "01", title: "Détection véhicule", desc: "Capteur de présence + lecture optionnelle de la plaque. Identification du profil client fidélisé.", icon: Car },
    { num: "02", title: "Dialogue vocal IA", desc: "L'assistant salue, propose, guide et reformule. Voix naturelle, faible latence, multi-accent.", icon: Mic },
    { num: "03", title: "Validation commande", desc: "Récapitulatif vocal + affichage écran. Upsell automatique contextuel selon le profil.", icon: Check },
    { num: "04", title: "Transmission cuisine", desc: "Push instantané vers KDS et POS. Aucune ressaisie, zéro délai.", icon: Zap },
    { num: "05", title: "Paiement & data", desc: "Redirection vers guichet. Capture complète des données : durée, items, profil.", icon: BarChart3 },
  ];

  return (
    <section id="how" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn>
          <p className="text-sm font-medium text-[var(--color-lime)] mb-4 tracking-widest uppercase">Processus</p>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            5 secondes. <span className="text-[var(--color-lime)]">5 étapes.</span> 0 friction.
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mb-16">
            Du détecteur de présence à la cuisine, tout est automatisé et orchestré par notre moteur IA.
          </p>
        </FadeIn>

        <div className="relative">
          {/* Vertical line */}
          <div className="hidden md:block absolute left-[39px] top-0 bottom-0 w-px bg-gradient-to-b from-[var(--color-lime)]/30 via-[var(--color-lime)]/10 to-transparent" />

          <div className="space-y-6">
            {steps.map((step, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="flex gap-6 items-start group">
                  <div className="relative z-10 w-20 h-20 bg-[var(--color-dark-card)] border-2 border-[var(--color-lime)]/20 rounded-2xl flex flex-col items-center justify-center shrink-0 group-hover:border-[var(--color-lime)]/50 transition-colors">
                    <span className="font-mono text-xs text-[var(--color-lime)]/60">{step.num}</span>
                    <step.icon className="w-5 h-5 text-[var(--color-lime)] mt-1" />
                  </div>
                  <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6 flex-1 group-hover:border-[var(--color-lime)]/10 transition-colors">
                    <h4 className="text-lg font-semibold mb-2">{step.title}</h4>
                    <p className="text-sm text-white/40">{step.desc}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Results
function Results() {
  const stats = [
    { value: "-40%", label: "Temps de service réduit", desc: "L'IA traite une commande complète en 45 à 70 secondes." },
    { value: "+18%", label: "Débit horaire augmenté", desc: "Plus de commandes servies, files réduites, meilleure rotation." },
    { value: "-62%", label: "Erreurs de commande", desc: "Validation systématique avant transmission. Reformulation automatique." },
    { value: "100%", label: "Consistance de service", desc: "Le même niveau à 11h00 et 23h45, en semaine et le week-end." },
  ];

  return (
    <section id="results" className="py-24 md:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--color-lime)]/[0.02] to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6">
        <FadeIn>
          <p className="text-sm font-medium text-[var(--color-lime)] mb-4 tracking-widest uppercase">Bénéfices</p>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Un impact mesurable dès le <span className="text-[var(--color-lime)]">premier mois</span>.
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mb-16">
            Chiffres simulés sur la base d&apos;un restaurant à 600 commandes drive/jour.
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6 text-center hover:border-[var(--color-lime)]/20 transition-all group">
                <div className="font-mono text-4xl md:text-5xl font-bold text-[var(--color-lime)] mb-2 group-hover:scale-110 transition-transform">{s.value}</div>
                <div className="text-sm font-semibold mb-2">{s.label}</div>
                <p className="text-xs text-white/40">{s.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

// Tech
function Tech() {
  const techs = [
    { icon: Brain, title: "Moteur vocal NLP/NLU", desc: "Temps réel, < 300ms latence" },
    { icon: Server, title: "API REST / WebSocket", desc: "POS, KDS, LCMS" },
    { icon: Car, title: "OCR plaque", desc: "Computer Vision, Plug & Play" },
    { icon: BarChart3, title: "Dashboard analytics", desc: "Temps réel, Multi-site" },
    { icon: Lock, title: "Conformité RGPD", desc: "Données EU, Chiffrement E2E" },
    { icon: Globe, title: "Cloud scalable", desc: "99.9% SLA, Multi-région" },
  ];

  const codeSnippet = `POST /api/v1/order/create
{
  "session_id": "drv_8f3k2",
  "plate": "AB-123-CD",
  "items": [
    { "id": "BIG_MAC", "qty": 2 },
    { "id": "FRIES_L", "qty": 2 }
  ],
  "promo": "MENU_DEAL_3",
  "pos_sync": true
}

// → KDS push: 12ms
// → POS sync: confirmed
// → Analytics: logged`;

  return (
    <section id="tech" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn>
          <p className="text-sm font-medium text-[var(--color-lime)] mb-4 tracking-widest uppercase">Architecture</p>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Conçu pour l&apos;<span className="text-[var(--color-lime)]">industrie</span>, pas pour le lab.
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mb-16">
            Architecture modulaire, API-first, cloud-native. Intégration avec vos systèmes existants sans refonte.
          </p>
        </FadeIn>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="grid grid-cols-2 gap-4">
            {techs.map((t, i) => (
              <FadeIn key={i} delay={i * 0.06}>
                <div className="bg-white/[0.02] border border-white/5 rounded-xl p-5 hover:border-[var(--color-lime)]/20 transition-all">
                  <t.icon className="w-5 h-5 text-[var(--color-lime)] mb-3" />
                  <div className="text-sm font-semibold mb-1">{t.title}</div>
                  <div className="text-xs text-white/40">{t.desc}</div>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.2}>
            <div className="bg-[var(--color-dark-card)] border border-white/5 rounded-2xl p-6 overflow-hidden">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                <div className="w-3 h-3 rounded-full bg-green-500/60" />
                <span className="text-xs text-white/30 ml-2 font-mono">api/v1/order</span>
              </div>
              <pre className="text-sm font-mono text-white/60 overflow-x-auto leading-relaxed">
                <code>{codeSnippet}</code>
              </pre>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

// POC Demo
function POCDemo() {
  const messages = [
    { role: "ai", text: "Bonjour ! Bienvenue chez SIEA. Je suis prêt à prendre votre commande. Que désirez-vous ?" },
    { role: "user", text: "Je voudrais un menu Big Mac, avec un Coca sans sucre et des frites grandes, s'il vous plaît." },
    { role: "ai", text: "Parfait ! Un menu Big Mac, Coca Zéro et frites grandes. Avez-vous la carte fidélité ? Et souhaitez-vous un dessert ? Les McFlurry sont à 1,90€ aujourd'hui." },
  ];

  return (
    <section id="poc" className="py-24 md:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--color-lime)]/[0.02] to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6">
        <FadeIn>
          <p className="text-sm font-medium text-[var(--color-lime)] mb-4 tracking-widest uppercase">POC Fonctionnel</p>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Testez le prototype. <span className="text-[var(--color-lime)]">Grandeur nature.</span>
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mb-16">
            Notre POC est déployé et opérationnel. Écoutez l&apos;assistant, interagissez et observez la transmission en temps réel.
          </p>
        </FadeIn>

        <div className="grid lg:grid-cols-2 gap-8">
          <FadeIn>
            <div className="bg-[var(--color-dark-card)] border border-white/5 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-6">
                <h3 className="text-lg font-semibold">Démonstration interactive</h3>
                <span className="bg-[var(--color-lime)]/10 text-[var(--color-lime)] text-xs font-mono px-2 py-1 rounded-full">LIVE</span>
              </div>

              <div className="flex gap-2 mb-6">
                {["NLP français", "KDS simulé", "Upsell auto"].map(tag => (
                  <span key={tag} className="text-xs bg-white/5 text-white/50 px-3 py-1 rounded-full">{tag}</span>
                ))}
              </div>

              <div className="space-y-4 mb-6">
                {messages.map((m, i) => (
                  <FadeIn key={i} delay={i * 0.15}>
                    <div className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                      <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                        m.role === "user"
                          ? "bg-[var(--color-lime)]/10 text-[var(--color-lime)] border border-[var(--color-lime)]/20"
                          : "bg-white/5 text-white/70 border border-white/5"
                      }`}>
                        <span className="text-[10px] font-mono text-white/30 block mb-1">{m.role === "ai" ? "AI" : "Client"}</span>
                        {m.text}
                      </div>
                    </div>
                  </FadeIn>
                ))}
              </div>

              <div className="flex items-center gap-2 text-xs text-white/30 font-mono">
                <span className="w-2 h-2 bg-[var(--color-lime)] rounded-full animate-pulse" />
                Latence: 280ms
              </div>
            </div>
          </FadeIn>

          <div className="space-y-4">
            {[
              { icon: Mic, title: "Dialogue vocal natif", desc: "Compréhension contextuelle, gestion des hésitations, reformulations et accents régionaux." },
              { icon: Zap, title: "Transmission instantanée", desc: "Visualisez la commande apparaître sur le KDS simulé en temps réel à la validation." },
              { icon: Shield, title: "Test en accès privé", desc: "Accès au POC sur site ou à distance. Nous adaptons la démo à vos menus et systèmes." },
            ].map((f, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="bg-white/[0.02] border border-white/5 rounded-xl p-5 flex items-start gap-4 hover:border-[var(--color-lime)]/20 transition-all">
                  <div className="w-10 h-10 bg-[var(--color-lime)]/10 rounded-lg flex items-center justify-center shrink-0">
                    <f.icon className="w-5 h-5 text-[var(--color-lime)]" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">{f.title}</h4>
                    <p className="text-sm text-white/40">{f.desc}</p>
                  </div>
                </div>
              </FadeIn>
            ))}

            <FadeIn delay={0.4}>
              <div className="bg-[var(--color-lime)]/5 border border-[var(--color-lime)]/20 rounded-xl p-5">
                <p className="text-sm text-white/70 mb-3">
                  <strong className="text-white">Prêt à tester sur vos propres menus ?</strong> La démo prend 30 minutes. Sans engagement.
                </p>
                <a href="#cta-final" className="text-[var(--color-lime)] text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all">
                  Accéder au test privé <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}

// Pricing
function Pricing() {
  const plans = [
    {
      name: "Starter",
      desc: "Idéal pour valider sur un premier site",
      price: "690",
      setup: "1 500",
      features: ["Dashboard analytique temps réel", "3 rapports par semaine", "Alertes seuils simples", "Support email (48h)"],
      missing: ["Alertes temps réel", "API POS", "Module RH"],
      cta: "Commencer",
      popular: false,
    },
    {
      name: "Business",
      desc: "Le standard pour un réseau en croissance",
      price: "1 190",
      setup: "2 500",
      features: ["Tout Starter +", "Alertes temps réel push", "API POS intégrée", "Rapport quotidien automatisé", "Support téléphonique", "Analyse sentiment client"],
      missing: ["IA prédictive"],
      cta: "Choisir Business",
      popular: true,
    },
    {
      name: "Premium",
      desc: "Multi-sites avec intelligence avancée",
      price: "1 690",
      setup: "3 500",
      features: ["Tout Business +", "IA prédictive flux", "Module RH basique", "Multi-sites (2-3)", "Revue mensuelle dédiée"],
      missing: ["Account manager", "Dashboard consolidé"],
      cta: "Contacter les ventes",
      popular: false,
    },
    {
      name: "Enterprise",
      desc: "Déploiement national, sur-mesure",
      price: "2 490",
      setup: "4 500",
      features: ["Tout Premium +", "Account manager dédié", "Dashboard multi-sites consolidé", "IA prédictive avancée", "Intégration RH complète", "SLA 99,9% garanti", "4+ sites inclus", "Support prioritaire 4h"],
      missing: [],
      cta: "Sur-mesure",
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn>
          <p className="text-sm font-medium text-[var(--color-lime)] mb-4 tracking-widest uppercase">Tarifs</p>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Un plan pour chaque étape de votre <span className="text-[var(--color-lime)]">croissance</span>.
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mb-16">
            Du pilote gratuit au déploiement national. Pas de capex, pas de serveurs. Tout est inclus.
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan, i) => (
            <FadeIn key={i} delay={i * 0.08}>
              <div className={`relative bg-white/[0.02] border rounded-2xl p-6 flex flex-col h-full transition-all hover:scale-[1.02] ${
                plan.popular ? "border-[var(--color-lime)]/40 bg-[var(--color-lime)]/[0.03]" : "border-white/5"
              }`}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[var(--color-lime)] text-black text-xs font-semibold px-3 py-1 rounded-full">
                    Recommandé
                  </div>
                )}
                <div className="mb-6">
                  <h3 className="text-lg font-bold mb-1">{plan.name}</h3>
                  <p className="text-xs text-white/40">{plan.desc}</p>
                </div>
                <div className="mb-6">
                  <span className="font-mono text-4xl font-bold">{plan.price}</span>
                  <span className="text-white/40 text-sm"> €/mois HT</span>
                  <div className="text-xs text-white/30 mt-1">+ {plan.setup} € setup unique</div>
                </div>
                <a href="#cta-final" className={`block text-center py-3 rounded-full text-sm font-semibold mb-6 transition-all ${
                  plan.popular
                    ? "bg-[var(--color-lime)] text-black hover:brightness-110"
                    : "bg-white/5 text-white hover:bg-white/10"
                }`}>
                  {plan.cta} →
                </a>
                <div className="space-y-2.5 flex-1">
                  {plan.features.map((f, j) => (
                    <div key={j} className="flex items-start gap-2 text-sm">
                      <Check className="w-4 h-4 text-[var(--color-lime)] shrink-0 mt-0.5" />
                      <span className="text-white/60">{f}</span>
                    </div>
                  ))}
                  {plan.missing.map((f, j) => (
                    <div key={j} className="flex items-start gap-2 text-sm">
                      <X className="w-4 h-4 text-white/20 shrink-0 mt-0.5" />
                      <span className="text-white/30">{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

// CTA Final
function CTAFinal() {
  return (
    <section id="cta-final" className="py-24 md:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--color-lime)]/[0.03] to-transparent" />
      <div className="relative max-w-3xl mx-auto px-6 text-center">
        <FadeIn>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Prêt à transformer votre <span className="text-[var(--color-lime)]">drive</span> ?
          </h2>
          <p className="text-white/50 text-lg mb-10">
            Planifiez une démonstration de 30 minutes. Nous adaptons le POC à vos menus, vos systèmes et vos contraintes réelles.
          </p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <a href="mailto:demo@siea.tech" className="bg-[var(--color-lime)] text-black font-semibold px-8 py-4 rounded-full text-lg hover:brightness-110 hover:scale-105 transition-all flex items-center gap-2">
              Planifier une démonstration <ArrowRight className="w-5 h-5" />
            </a>
            <a href="mailto:contact@siea.tech" className="text-white/60 hover:text-white transition-colors border border-white/10 px-8 py-4 rounded-full text-lg hover:border-white/20">
              Contacter l&apos;équipe
            </a>
          </div>
          <p className="text-sm text-white/30">
            POC disponible immédiatement · Sans engagement · NDA disponible sur demande
          </p>
        </FadeIn>
      </div>
    </section>
  );
}

// Footer
function Footer() {
  return (
    <footer className="border-t border-white/5 py-8">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/30">
        <p>© 2025 SIEA — Système Intelligent d&apos;Écoute & d&apos;Analyse</p>
        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-white/60 transition-colors">Mentions légales</a>
          <a href="#" className="hover:text-white/60 transition-colors">RGPD</a>
          <a href="mailto:contact@siea.tech" className="hover:text-white/60 transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  );
}

// Main page
export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Problem />
      <Solution />
      <Process />
      <Results />
      <Tech />
      <POCDemo />
      <Pricing />
      <CTAFinal />
      <Footer />
    </main>
  );
}
