import Link from "next/link";
import { ArrowRight, CheckCircle, ExternalLink } from "lucide-react";
import { BOOKING_URL } from "@/lib/site";
import { CASE_STUDIES } from "@/lib/caseStudies";
import { OFFERS, offerPrice } from "@/lib/offers";
import { Reveal } from "@/components/Reveal";
import { TrackedLink } from "@/components/TrackedLink";

export default function CaseStudiesPage() {
  return (
    <div className="flex flex-col items-center min-h-screen bg-neutral-950 text-white overflow-x-hidden">
      <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-20">
        <header className="text-center mb-10 md:mb-16">
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4 bg-gradient-to-r from-brand-400 to-accent-500 bg-clip-text text-transparent">
            Case studies
          </h1>
          <p className="max-w-2xl mx-auto text-gray-300 text-sm md:text-lg leading-relaxed">
            Each fixed-price engagement is built on a project we&apos;ve shipped in the open. These are those projects:
            the problem, what we built and the numbers you can check yourself.
          </p>
          <p className="max-w-2xl mx-auto text-gray-400 text-xs md:text-sm leading-relaxed mt-3">
            They are our own open-source work, not client engagements, so you can read the code and run it before you hire us.
          </p>
        </header>

        <div className="flex flex-col gap-8 md:gap-10">
          {CASE_STUDIES.map((study) => {
            const offer = OFFERS.find((o) => o.slug === study.offerSlug);
            return (
              <Reveal
                as="article"
                key={study.slug}
                id={study.slug}
                className="scroll-mt-24 rounded-2xl bg-neutral-900 border border-white/10 overflow-hidden"
              >
                <div className="p-6 md:p-8 border-b border-white/5 bg-gradient-to-br from-white/[0.04] to-brand-950/30">
                  <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white">{study.name}</h2>
                  <p className="mt-2 text-gray-300 text-sm md:text-base leading-relaxed">{study.summary}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-5 gap-6 md:gap-8 p-6 md:p-8">
                  <div className="md:col-span-3 flex flex-col gap-5">
                    <section>
                      <h3 className="text-xs font-mono uppercase tracking-widest text-brand-300 mb-2">The problem</h3>
                      <p className="text-gray-300 text-sm leading-relaxed">{study.problem}</p>
                    </section>
                    <section>
                      <h3 className="text-xs font-mono uppercase tracking-widest text-brand-300 mb-2">What we built</h3>
                      <ul className="flex flex-col gap-2">
                        {study.built.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-sm text-gray-300">
                            <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0 text-brand-400" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </section>
                  </div>

                  <div className="md:col-span-2 flex flex-col gap-5">
                    <section>
                      <h3 className="text-xs font-mono uppercase tracking-widest text-brand-300 mb-2">What you can check</h3>
                      <dl className="flex flex-col gap-3">
                        {study.checks.map((check) => (
                          <div key={check.label} className="rounded-lg border border-white/10 bg-black/40 px-4 py-3">
                            <dt className="text-[11px] font-mono uppercase tracking-wide text-gray-400">{check.label}</dt>
                            <dd className="text-base font-bold text-white mt-0.5">{check.value}</dd>
                          </div>
                        ))}
                      </dl>
                    </section>

                    <div className="flex flex-col gap-2">
                      {study.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-300 hover:text-brand-200 hover:underline"
                        >
                          {link.label} <ExternalLink size={13} aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-6 md:px-8 py-5 border-t border-white/10 bg-black/30">
                  <p className="text-sm text-gray-300">
                    Use it on your data:{" "}
                    <Link href={`/services/${study.serviceSlug}`} className="text-brand-300 hover:underline">
                      {study.serviceLabel}
                    </Link>
                  </p>
                  {offer && (
                    <Link
                      href={`/work-with-us#${offer.slug}`}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-brand-400/40 text-brand-300 font-bold text-sm hover:bg-brand-400/10 transition-colors"
                    >
                      {offer.name}, {offerPrice(offer)} <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>

        <section className="mt-12 md:mt-16 rounded-2xl bg-neutral-900 border border-white/10 p-6 md:p-10 text-center">
          <h2 className="text-xl md:text-3xl font-extrabold mb-3 tracking-tight bg-gradient-to-r from-brand-400 to-accent-500 bg-clip-text text-transparent">
            Want this on your own data?
          </h2>
          <p className="text-gray-300 text-sm md:text-base leading-relaxed max-w-xl mx-auto mb-6">
            Book a 30-minute call and get a fixed quote within 48 hours.
          </p>
          <TrackedLink
            href={BOOKING_URL}
            event="book_call_click"
            props={{ location: "case-studies" }}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-brand-400 text-black font-bold rounded-xl hover:scale-105 transition-all text-sm"
          >
            Book a 30-minute call <ArrowRight size={15} aria-hidden="true" />
          </TrackedLink>
        </section>
      </div>
    </div>
  );
}
