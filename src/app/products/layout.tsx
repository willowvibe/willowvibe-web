import type { Metadata } from "next";

const title = "Products";
const description =
  "Open-source data and AI tools from WillowVibe Data Synapse: ObservaKit, PipelineProbe, rag-docs-chatbot, data-pipeline-template and plm-bom-pipeline, plus other apps we have built, with guided tours of Construction Ledger and Tithi Saathi.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/products" },
  openGraph: { title: `${title} | WillowVibe Data Synapse`, description, url: "/products" },
  twitter: { title: `${title} | WillowVibe Data Synapse`, description },
};

export default function ProductsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
