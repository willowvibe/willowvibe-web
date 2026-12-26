"use client";

import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle, Github, Lock, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PhoneFrame } from "@/components/PhoneFrame";
import { Reveal } from "@/components/Reveal";
import { PRODUCTS, type Product, type ProductKind } from "@/lib/products";

const FILTERS: { value: ProductKind | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "mobile", label: "Mobile apps" },
  { value: "web", label: "Web apps" },
  { value: "data", label: "Data & AI tools" },
];

function ProductCard({
  product,
  delay,
  onSelect,
}: {
  product: Product;
  delay: number;
  onSelect: (product: Product) => void;
}) {
  const isSvg = product.illustration.endsWith(".svg");
  const className = `group relative flex flex-col w-full h-full text-left rounded-2xl bg-neutral-900 border ${product.border} ${product.glow} transition-all duration-500 overflow-hidden hover:-translate-y-2 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-400`;

  const content = (
    <>
        {/* Status badge */}
        <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5 px-2 py-1 rounded-full bg-black/60 border border-white/10 text-[10px] font-mono text-gray-300">
          <div className={`w-1.5 h-1.5 rounded-full ${product.statusColor} ${product.status === "In Development" ? "animate-pulse" : ""}`} />
          {product.status}
        </div>

        {/* Badge */}
        <div className="absolute top-3 left-3 z-10 px-2 py-1 rounded-full bg-black/60 border border-white/10 text-[10px] font-mono text-gray-300">
          {product.badge}
        </div>

        {/* Illustration area */}
        <div className={`w-full flex items-center justify-center p-6 bg-gradient-to-br ${product.accent} border-b border-white/5`}>
          {product.slug ? (
            <div className="h-32 w-40 overflow-hidden">
              <PhoneFrame className="mx-auto w-32 rounded-[1.25rem] p-1 [&>div]:rounded-[1rem]">
                <Image src={product.illustration} alt="" fill sizes="128px" unoptimized className="object-cover" />
              </PhoneFrame>
            </div>
          ) : (
            <Image
              src={product.illustration}
              alt={product.name}
              width={128}
              height={128}
              unoptimized={isSvg}
              className="w-32 h-32 object-contain group-hover:scale-105 transition-transform duration-500"
            />
          )}
        </div>

        {/* Content */}
        <div className="flex flex-col flex-grow p-5 gap-3">
          <span className={`text-[10px] font-mono tracking-widest ${product.tagColor.split(" ").find(c => c.startsWith("text-")) ?? "text-brand-300"}`}>
            {product.category}
          </span>
          <h3 className={`text-lg font-extrabold tracking-tight bg-gradient-to-r ${product.titleGradient} bg-clip-text text-transparent leading-tight`}>
            {product.name}
          </h3>
          <p className="text-gray-400 text-xs leading-relaxed flex-grow">
            {product.tagline}
          </p>

          {/* Animated arrow */}
          <span
            className={`mt-2 flex items-center gap-2 text-xs font-bold px-4 py-2.5 rounded-xl border-2 ${product.tagColor} group-hover:scale-105 transition-all duration-300 w-full justify-center`}
          >
            <span>{product.slug ? "Try the demo" : "Explore Product"}</span>
            <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>

        {/* Bottom glow line */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-400/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </>
  );

  return (
    <Reveal delay={delay} className="h-full">
      {product.slug ? (
        <Link href={`/products/${product.slug}`} aria-label={`Try the ${product.name} demo`} className={className}>
          {content}
        </Link>
      ) : (
        <button
          type="button"
          onClick={() => onSelect(product)}
          aria-label={`Open details for ${product.name}`}
          className={className}
        >
          {content}
        </button>
      )}
    </Reveal>
  );
}

function ProductSection({
  title,
  subtitle,
  products,
  onSelect,
}: {
  title: string;
  subtitle: string;
  products: Product[];
  onSelect: (product: Product) => void;
}) {
  if (products.length === 0) return null;

  return (
    <section className="mb-16 md:mb-20">
      <div className="mb-6 md:mb-8">
        <Reveal
          as="h2"
          className="text-2xl md:text-3xl font-extrabold tracking-tight"
        >
          {title}
        </Reveal>
        <Reveal
          as="p"
          delay={80}
          className="text-gray-400 text-sm md:text-base mt-2"
        >
          {subtitle}
        </Reveal>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product, idx) => (
          <ProductCard
            key={product.id}
            product={product}
            delay={idx * 100}
            onSelect={onSelect}
          />
        ))}
      </div>
    </section>
  );
}

export function ProductGrid() {
  const [selected, setSelected] = useState<Product | null>(null);
  const [filter, setFilter] = useState<ProductKind | "all">("all");
  const visible = filter === "all" ? PRODUCTS : PRODUCTS.filter((product) => product.kinds.includes(filter));

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [selected]);

  return (
    <>
      <div role="group" aria-label="Filter products" className="mb-10 flex flex-wrap justify-center gap-2 md:mb-12">
        {FILTERS.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            aria-pressed={filter === value}
            onClick={() => setFilter(value)}
            className={`min-h-11 rounded-full border px-5 text-sm font-bold transition-colors ${
              filter === value
                ? "border-brand-400 bg-brand-400 text-black"
                : "border-white/15 text-gray-300 hover:border-white/40 hover:text-white"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Open-source tools */}
      <ProductSection
        title="Open-source tools"
        subtitle="Free, self-hostable tools we build and maintain in the open."
        products={visible.filter((product) => product.badge === "Free and Open Source")}
        onSelect={setSelected}
      />

      {/* Other apps. These were labelled "Client Project"; set a card's badge
          back to "Client Project" only where a paying client commissioned it. */}
      <ProductSection
        title="Other apps we've built"
        subtitle="Web and mobile apps we've designed, built and run, beyond our data work."
        products={visible.filter((product) => product.badge !== "Free and Open Source")}
        onSelect={setSelected}
      />

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-8">
          <div
            onClick={() => setSelected(null)}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-modal-title"
            className={`relative w-full max-w-3xl max-h-[85vh] overflow-y-auto bg-neutral-900 border ${selected.border} ${selected.glow} rounded-3xl shadow-2xl z-10`}
          >
            <button
              onClick={() => setSelected(null)}
              aria-label="Close"
              className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
            >
              <X size={20} />
            </button>
            <div className={`flex flex-col md:flex-row items-center gap-6 p-6 md:p-10 bg-gradient-to-br ${selected.accent} rounded-t-3xl border-b border-white/5`}>
              <Image
                src={selected.illustration}
                alt={selected.name}
                width={176}
                height={176}
                unoptimized={selected.illustration.endsWith(".svg")}
                className="w-32 h-32 md:w-44 md:h-44 object-contain flex-shrink-0"
              />
              <div className="flex flex-col gap-3 text-center md:text-left">
                <div className="flex items-center gap-2 flex-wrap justify-center md:justify-start">
                  <span className={`text-xs font-mono px-3 py-1 rounded-full border ${selected.tagColor}`}>
                    {selected.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1 rounded-full bg-black border border-white/10 text-gray-300">
                    <div className={`w-1.5 h-1.5 rounded-full ${selected.statusColor} ${selected.status === "In Development" ? "animate-pulse" : ""}`} />
                    {selected.status}
                  </span>
                </div>
                <h2 id="product-modal-title" className={`text-2xl md:text-4xl font-extrabold tracking-tight bg-gradient-to-r ${selected.titleGradient} bg-clip-text text-transparent`}>
                  {selected.name}
                </h2>
                <p className="text-gray-200 text-sm md:text-base font-medium leading-relaxed">
                  {selected.tagline}
                </p>
              </div>
            </div>
            <div className="p-6 md:p-10 flex flex-col gap-5">
              <p className="text-gray-300 text-sm leading-relaxed">
                {selected.description}
              </p>
              <ul className="flex flex-col gap-2">
                {selected.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                    <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0 text-emerald-400" />
                    {h}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2">
                {selected.tags.map((tag) => (
                  <span key={tag} className={`text-xs font-mono px-2.5 py-1 rounded-lg border ${selected.tagColor}`}>
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-3 pt-2 border-t border-white/10">
                {selected.cta ? (
                  <>
                    <a href={selected.cta.href} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm ${selected.ctaColor} hover:scale-105 transition-all shadow-lg`}>
                      {selected.cta.label} <ArrowRight size={14} />
                    </a>
                    {selected.cta.github && (
                      <a href={selected.cta.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/20 text-gray-300 hover:text-white hover:border-white/40 text-sm transition-all font-mono">
                        <Github size={14} /> View on GitHub
                      </a>
                    )}
                  </>
                ) : (
                  <>
                    <Link href="/contact" onClick={() => setSelected(null)} className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm ${selected.ctaColor} hover:scale-105 transition-all shadow-lg`}>
                      Enquire About This <ArrowRight size={14} />
                    </Link>
                    <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/10 text-gray-500 text-sm font-mono cursor-not-allowed">
                      <Lock size={13} /> Private Project
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
