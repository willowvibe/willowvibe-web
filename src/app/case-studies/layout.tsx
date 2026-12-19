import type { Metadata } from "next";

const title = "Case studies";
const description =
  "How WillowVibe Data Synapse approaches document Q&A, pipeline audits, data observability and PLM data checks, shown through open-source projects you can run yourself.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/case-studies" },
  openGraph: { title: `${title} | WillowVibe Data Synapse`, description, url: "/case-studies" },
  twitter: { title: `${title} | WillowVibe Data Synapse`, description },
};

export default function CaseStudiesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
