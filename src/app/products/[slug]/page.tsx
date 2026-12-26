import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle } from "lucide-react";
import { PhoneTour } from "@/components/PhoneTour";
import { DEMOS, getDemo } from "@/lib/demos";
import { getProductBySlug } from "@/lib/products";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return DEMOS.map((demo) => ({ slug: demo.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {};
  }

  const title = `${product.name} guided tour`;
  const description = `${product.tagline} Tap through real screens with sample data. Nothing to install.`;
  const url = `/products/${slug}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title: `${title} | WillowVibe Data Synapse`, description, url },
    twitter: { title: `${title} | WillowVibe Data Synapse`, description },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  const demo = getDemo(slug);

  if (!product || !demo) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col items-center overflow-x-hidden bg-black text-white">
      <article className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 md:py-16 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-2 font-mono text-xs text-gray-400">
            <li>
              <Link href="/" className="transition-colors hover:text-brand-300">
                Home
              </Link>
            </li>
            <li aria-hidden="true" className="text-gray-600">
              ›
            </li>
            <li>
              <Link href="/products" className="transition-colors hover:text-brand-300">
                Products
              </Link>
            </li>
            <li aria-hidden="true" className="text-gray-600">
              ›
            </li>
            <li aria-current="page" className="text-gray-200">
              {product.name}
            </li>
          </ol>
        </nav>

        <header>
          <h1 className="text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">{product.name}</h1>
          <p className="mt-4 text-base leading-relaxed text-gray-300 md:text-lg">{product.tagline}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {["Guided tour", "Sample data", product.status].map((label) => (
              <li key={label} className="rounded-full border border-white/15 px-3 py-1 font-mono text-xs text-gray-300">
                {label}
              </li>
            ))}
          </ul>
        </header>

        <section aria-label="Guided tour" className="mt-10 md:mt-14">
          <PhoneTour demo={demo} />
          <p className="mt-8 text-center text-sm text-gray-400">
            Real screens from the app, with sample data. Nothing you tap here is saved.
          </p>
          <details className="mx-auto mt-4 max-w-2xl rounded-xl border border-white/10 px-5 py-3">
            <summary className="cursor-pointer py-1 text-sm font-bold text-gray-200">Read all steps</summary>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-gray-300">
              {demo.steps.map((step) => (
                <li key={step.image}>
                  <strong className="text-gray-100">{step.title}.</strong> {step.caption}
                </li>
              ))}
            </ol>
          </details>
        </section>

        <section className="mt-14 md:mt-20">
          <h2 className="text-2xl font-extrabold tracking-tight md:text-3xl">What it does</h2>
          <p className="mt-4 text-sm leading-relaxed text-gray-300 md:text-base">{product.description}</p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {product.highlights.map((highlight) => (
              <li key={highlight} className="flex items-start gap-2 text-sm text-gray-300">
                <CheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-400" aria-hidden="true" />
                {highlight}
              </li>
            ))}
          </ul>
          <p className="mt-6 font-mono text-xs text-gray-400">Built with {product.tags.join(", ")}</p>
          <Link
            href="/contact"
            className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-xl bg-brand-400 px-6 text-sm font-bold text-black transition-colors hover:bg-brand-300"
          >
            Ask about this app <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </section>
      </article>
    </div>
  );
}
