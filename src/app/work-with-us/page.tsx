import {
  ArrowRight,
  CheckCircle,
  ChevronDown,
  Clock,
  ExternalLink,
  Globe,
  Sparkles,
  Wrench,
} from "lucide-react";
import { BOOKING_URL } from "@/lib/site";
import { OFFERS, type Offer } from "@/lib/offers";
import { FAQ } from "@/lib/faq";
import { TrackedLink } from "@/components/TrackedLink";
import { Reveal } from "@/components/Reveal";

type OfferStyle = {
  border: string;
  glow: string;
  accent: string;
  titleGradient: string;
  badgeColor: string;
  textColor: string;
  linkColor: string;
  bulletColor: string;
  ctaColor: string;
};

const OFFER_STYLES: Record<string, OfferStyle> = {
  "ai-pilot": {
    border: "border-brand-500/30",
    glow: "shadow-[0_0_40px_rgba(34,211,238,0.08)]",
    accent: "from-white/10 to-brand-950/60",
    titleGradient: "from-brand-400 to-brand-400",
    badgeColor: "border-brand-500/40 bg-brand-950/50 text-brand-300",
    textColor: "text-brand-300",
    linkColor: "text-brand-300 hover:text-brand-200",
    bulletColor: "text-brand-400",
    ctaColor: "bg-brand-400 hover:bg-brand-300 text-black",
  },
  "pipeline-audit": {
    border: "border-accent-500/30",
    glow: "shadow-[0_0_40px_rgba(168,85,247,0.08)]",
    accent: "from-white/10 to-accent-950/60",
    titleGradient: "from-accent-400 to-pink-400",
    badgeColor: "border-accent-500/40 bg-accent-950/50 text-accent-300",
    textColor: "text-accent-300",
    linkColor: "text-accent-300 hover:text-accent-200",
    bulletColor: "text-accent-400",
    ctaColor: "bg-accent-400 hover:bg-accent-300 text-black",
  },
  "data-stack": {
    border: "border-amber-500/30",
    glow: "shadow-[0_0_40px_rgba(245,158,11,0.08)]",
    accent: "from-white/10 to-amber-950/60",
    titleGradient: "from-amber-400 to-orange-400",
    badgeColor: "border-amber-500/40 bg-amber-950/50 text-amber-300",
    textColor: "text-amber-300",
    linkColor: "text-amber-300 hover:text-amber-200",
    bulletColor: "text-amber-400",
    ctaColor: "bg-amber-400 hover:bg-amber-300 text-black",
  },
  "plm-readiness": {
    border: "border-brand-500/30",
    glow: "shadow-[0_0_40px_rgba(20,184,166,0.08)]",
    accent: "from-white/10 to-brand-950/60",
    titleGradient: "from-brand-400 to-emerald-400",
    badgeColor: "border-brand-500/40 bg-brand-950/50 text-brand-300",
    textColor: "text-brand-300",
    linkColor: "text-brand-300 hover:text-brand-200",
    bulletColor: "text-brand-400",
    ctaColor: "bg-brand-400 hover:bg-brand-300 text-black",
  },
};

const STEPS = [
  {
    title: "30-minute call",
    desc: "We talk through the problem, your stack and what a good result looks like.",
  },
  {
    title: "Fixed proposal within 48 hours",
    desc: "Scope, price, timeline and deliverables in writing, with no hourly surprises.",
  },
  {
    title: "Build with weekly demos",
    desc: "Working software every week, so you can steer the build as it happens.",
  },
  {
    title: "Handover with docs",
    desc: "Code, runbooks and a walkthrough so your team can run and extend it.",
  },
];

function OfferCard({ offer, index }: { offer: Offer & OfferStyle; index: number }) {
  return (
    <Reveal
      as="article"
      id={offer.slug}
      delay={index * 80}
      className={`group relative flex flex-col scroll-mt-24 rounded-2xl bg-neutral-900 border ${offer.border} ${offer.glow} overflow-hidden`}
    >
      <div className={`relative p-6 border-b border-white/5 bg-gradient-to-br ${offer.accent}`}>
        {offer.badge && (
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[10px] font-mono tracking-wide ${offer.badgeColor}`}
          >
            <Sparkles size={11} /> {offer.badge}
          </span>
        )}
        <h2
          className={`mt-3 text-xl md:text-2xl font-extrabold tracking-tight bg-gradient-to-r ${offer.titleGradient} bg-clip-text text-transparent leading-tight`}
        >
          {offer.name}
        </h2>
        <div className="flex flex-wrap items-baseline gap-3 mt-3">
          <span className="flex items-baseline gap-1.5">
            {offer.pricePrefix && (
              <span className="text-xs font-mono text-gray-400">{offer.pricePrefix}</span>
            )}
            <span className="text-2xl md:text-3xl font-extrabold text-white">
              {offer.price}
            </span>
          </span>
          <span className={`inline-flex items-center gap-1.5 text-xs font-mono ${offer.textColor}`}>
            <Clock size={12} /> {offer.duration}
          </span>
        </div>
      </div>

      <div className="flex flex-col flex-grow gap-4 p-6">
        <p className="text-gray-300 text-sm leading-relaxed">{offer.audience}</p>

        <ul className="flex flex-col gap-2">
          {offer.deliverables.map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm text-gray-300">
              <CheckCircle className={`w-4 h-4 mt-0.5 flex-shrink-0 ${offer.bulletColor}`} />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-col gap-4 pt-4 border-t border-white/10">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono">
            <span className="text-gray-400 uppercase tracking-widest text-[10px]">
              Built on
            </span>
            {offer.builtOn.map((repo, repoIndex) => (
              <span key={repo.href} className="inline-flex items-center gap-2">
                {repoIndex > 0 && <span className="text-gray-700">·</span>}
                <a
                  href={repo.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1 ${offer.linkColor} transition-colors hover:underline`}
                >
                  {repo.label} <ExternalLink size={10} aria-hidden="true" />
                </a>
              </span>
            ))}
          </div>

          <TrackedLink
            href={`/contact?offer=${offer.slug}`}
            event="quote_click"
            props={{ offer: offer.slug }}
            className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-sm ${offer.ctaColor} hover:scale-[1.02] transition-all shadow-lg`}
          >
            Get a quote <ArrowRight size={15} />
          </TrackedLink>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </Reveal>
  );
}

export default function WorkWithUsPage() {
  return (
    <div className="flex flex-col items-center min-h-screen bg-black text-white overflow-x-hidden">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-4 md:px-8 py-8 md:py-16">

        {/* Hero */}
        <div className="text-center mb-10 md:mb-16 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-brand-400/10 rounded-full blur-[80px] -z-10 pointer-events-none animate-pulse" />
          <h1
            className="anim-fade-up text-3xl md:text-6xl font-extrabold tracking-tight mb-4 bg-gradient-to-r from-brand-400 to-accent-500 bg-clip-text text-transparent"
          >
            Fixed-scope engagements, fixed prices
          </h1>
          <p
            className="anim-fade-up anim-delay-1 max-w-3xl mx-auto text-gray-300 text-sm md:text-lg leading-relaxed"
          >
            Small data and AI projects with a clear scope, a fixed price and a
            working result. Every offer is backed by open-source tools
            we&apos;ve already built and shipped.
          </p>
          <div
            className="anim-fade-up anim-delay-2 mt-5 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-gray-400 text-xs font-mono"
          >
            <Globe size={12} className="text-brand-400" />
            Remote, working across US, UK, EU and Australian hours.
          </div>
        </div>

        {/* Offers */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          {OFFERS.map((offer, index) => (
            <OfferCard
              key={offer.slug}
              offer={{ ...offer, ...OFFER_STYLES[offer.slug] }}
              index={index}
            />
          ))}
        </div>

        <div className="mt-4 flex flex-col items-center gap-4">
          <p className="text-center text-xs md:text-sm text-gray-400">
            Fixed quote within 48 hours of a 30-minute call.
          </p>
          <TrackedLink
            href={BOOKING_URL}
            event="book_call_click"
            props={{ location: "work-with-us" }}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-brand-400 text-black font-bold rounded-xl hover:scale-105 transition-all text-sm shadow-[0_0_25px_rgba(34,211,238,0.3)]"
          >
            Book a 30-minute call <ArrowRight size={15} />
          </TrackedLink>
        </div>

        {/* Need something else */}
        <Reveal as="section" className="mt-16 md:mt-24">
          <div className="relative overflow-hidden rounded-2xl bg-neutral-900 border border-white/10 p-6 md:p-10">
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-accent-500/10 rounded-full blur-[80px] pointer-events-none" />
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center gap-8">
              <div className="lg:w-1/2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-400 mb-4 text-xs font-mono">
                  <Wrench size={12} /> Flexible engagement
                </div>
                <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight mb-3 bg-gradient-to-r from-brand-400 to-accent-500 bg-clip-text text-transparent">
                  Need something else?
                </h2>
                <p className="text-gray-300 text-sm md:text-base leading-relaxed max-w-xl">
                  Not every job needs a fixed-scope package. We also take on
                  smaller pieces of work or an ongoing part-time slot.
                </p>
              </div>

              <div className="lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl bg-black/40 border border-brand-500/30 p-5">
                  <div className="text-2xl font-extrabold text-white">$70<span className="text-sm text-gray-400 font-normal">/hr</span></div>
                  <div className="text-sm font-semibold text-brand-300 mt-1">Hourly work</div>
                  <p className="text-xs text-gray-400 leading-relaxed mt-2">
                    Fixes and small builds: web apps, dashboards and integrations.
                  </p>
                </div>
                <div className="rounded-xl bg-black/40 border border-accent-500/30 p-5">
                  <div className="text-2xl font-extrabold text-white">$1,300<span className="text-sm text-gray-400 font-normal">/month</span></div>
                  <div className="text-sm font-semibold text-accent-300 mt-1">Part-time retainer</div>
                  <p className="text-xs text-gray-400 leading-relaxed mt-2">
                    20 h/month for steady improvements, maintenance and support.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-8">
              <TrackedLink
                href={BOOKING_URL}
                event="book_call_click"
                props={{ location: "work-with-us" }}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-brand-400 text-black font-bold rounded-xl hover:scale-105 transition-all text-sm shadow-[0_0_25px_rgba(34,211,238,0.3)]"
              >
                Talk about your project <ArrowRight size={15} />
              </TrackedLink>
            </div>
          </div>
        </Reveal>

        {/* How it works */}
        <Reveal as="section" className="mt-16 md:mt-24">
          <div className="text-center mb-8 md:mb-10">
            <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight mb-2">
              How it works
            </h2>
            <p className="text-gray-400 text-sm md:text-base max-w-xl mx-auto">
              Four steps from first call to a working handover.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {STEPS.map((step, index) => (
              <Reveal
                key={step.title}
                delay={index * 80}
                className="relative rounded-xl bg-neutral-900 border border-white/10 p-5 hover:border-brand-400/40 transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-brand-400/10 border border-brand-400/40 flex items-center justify-center text-brand-300 text-xs font-mono font-bold mb-3">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <h3 className="text-sm md:text-base font-bold text-white leading-snug mb-1.5">
                  {step.title}
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed">
                  {step.desc}
                </p>
              </Reveal>
            ))}
          </div>
        </Reveal>

        {/* FAQ */}
        <Reveal as="section" className="mt-16 md:mt-24">
          <div className="text-center mb-8 md:mb-10">
            <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight mb-2">
              Frequently asked questions
            </h2>
            <p className="text-gray-400 text-sm md:text-base max-w-xl mx-auto">
              The practical details before we start.
            </p>
          </div>

          <div className="max-w-3xl mx-auto flex flex-col gap-3">
            {FAQ.map((item) => (
              <details
                key={item.question}
                className="group rounded-xl bg-neutral-900 border border-white/10 open:border-brand-400/40 transition-colors"
              >
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-5 py-4 text-sm md:text-base font-semibold text-white [&::-webkit-details-marker]:hidden">
                  <span>{item.question}</span>
                  <ChevronDown
                    size={18}
                    aria-hidden="true"
                    className="flex-shrink-0 text-brand-300 transition-transform duration-300 group-open:rotate-180"
                  />
                </summary>
                <p className="px-5 pb-5 text-sm text-gray-300 leading-relaxed">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </Reveal>

      </div>
    </div>
  );
}
