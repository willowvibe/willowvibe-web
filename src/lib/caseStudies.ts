// Case studies built only from facts the site already states about each
// open-source project (see src/components/ProductGrid.tsx and src/lib/home.ts).
// TODO(harish): when a client engagement finishes, add it here with the
// client's permission, a measured result and a short quote.

export type CaseStudy = {
  slug: string;
  name: string;
  summary: string;
  problem: string;
  built: string[];
  checks: { label: string; value: string }[];
  links: { label: string; href: string }[];
  offerSlug: string;
  serviceSlug: string;
  serviceLabel: string;
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "rag-docs-chatbot",
    name: "rag-docs-chatbot",
    summary: "Answers from a document set, with the exact page cited, or an explicit \"I don't know\".",
    problem:
      "Teams want to ask questions of their own documents, but a chatbot that guesses or can't show its source can't be trusted with policy or compliance text.",
    built: [
      "A retrieval-augmented chatbot over the public NIST digital-identity guidelines (SP 800-63B / 800-63-4)",
      "FastAPI and Postgres pgvector with local BGE embeddings",
      "Optional hybrid search and a cross-encoder reranker, switchable by flag",
      "Answers carry [n] citations to the source page, and the bot says it doesn't know instead of guessing",
      "Self-hosting with Docker Compose and your own model key",
    ],
    checks: [
      { label: "Evaluation set", value: "40 questions" },
      { label: "Right passage in the top 5", value: "87.5%" },
      { label: "Status", value: "Live demo" },
    ],
    links: [
      { label: "Try the live demo", href: "https://rag-docs-chatbot-three.vercel.app" },
      { label: "Code on GitHub", href: "https://github.com/willowvibe/rag-docs-chatbot" },
    ],
    offerSlug: "ai-pilot",
    serviceSlug: "ai-on-your-data",
    serviceLabel: "AI on your own data",
  },
  {
    slug: "pipelineprobe",
    name: "PipelineProbe",
    summary: "A one-command, read-only health audit of Airflow, dbt and the warehouse.",
    problem:
      "When pipelines fail, run slowly or can't be trusted, teams need a clear picture of what's wrong before anyone changes production.",
    built: [
      "A read-only audit that connects to Airflow, dbt and the warehouse with zero agents installed",
      "A single health report with a 0 to 100 score, as HTML and JSON",
      "A CI quality gate that fails builds on critical issues",
      "Regression detection by diffing two reports",
    ],
    checks: [
      { label: "Health score", value: "0 to 100" },
      { label: "Install", value: "pip install pipelineprobe" },
      { label: "Changes to your stack", value: "None (read-only)" },
    ],
    links: [{ label: "Code on GitHub", href: "https://github.com/willowvibe/pipelineprobe" }],
    offerSlug: "pipeline-audit",
    serviceSlug: "data-pipelines",
    serviceLabel: "Data pipelines",
  },
  {
    slug: "observakit",
    name: "ObservaKit",
    summary: "Self-hosted data observability for 1 to 5 person data teams.",
    problem:
      "Small data teams need freshness, volume and schema alerts, but commercial observability platforms typically charge five figures a year and move data out of their systems.",
    built: [
      "Freshness, volume and schema checks that run on your own infrastructure",
      "Alerts to Slack, Email, Discord, Teams and PagerDuty",
      "Native dbt integration with no extra packages",
      "Postgres, Prometheus and Grafana, started with Docker",
    ],
    checks: [
      { label: "Setup time", value: "Under 10 minutes" },
      { label: "Team size", value: "1 to 5 people" },
      { label: "Data leaving your systems", value: "None" },
    ],
    links: [{ label: "Code on GitHub", href: "https://github.com/willowvibe/ObservaKit" }],
    offerSlug: "data-stack",
    serviceSlug: "data-pipelines",
    serviceLabel: "Data pipelines",
  },
  {
    slug: "plm-bom-pipeline",
    name: "plm-bom-pipeline",
    summary: "PLM exports turned into tested BOM and change-control analytics in one command.",
    problem:
      "Before a Windchill or Teamcenter migration, bad BOM and change-record data has to be found and sized, or it moves into the new system with everything else.",
    built: [
      "Deterministic synthetic PLM data for a bicycle manufacturer: parts, revisions, five-level BOMs and ECR → ECO → ECN change control",
      "dbt on DuckDB modelling it into seven tested marts",
      "Recursive BOM explosion with cost and weight rollups, ECO cycle times and PLM to ERP BOM reconciliation",
      "A self-contained HTML report and dbt docs, with no server to run",
    ],
    checks: [
      { label: "Parts", value: "2,000" },
      { label: "Data-quality checks", value: "195" },
      { label: "Seeded defects", value: "7, each caught by its own test" },
    ],
    links: [{ label: "Code on GitHub", href: "https://github.com/willowvibe/plm-bom-pipeline" }],
    offerSlug: "plm-readiness",
    serviceSlug: "plm-data-migration",
    serviceLabel: "PLM data migration",
  },
];
