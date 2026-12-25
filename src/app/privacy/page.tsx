import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
const title = "Privacy Policy";
const description = "How WillowVibe Data Synapse collects and protects your personal information.";
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/privacy" },
  openGraph: { title: `${title} | WillowVibe Data Synapse`, description, url: "/privacy" },
  twitter: { title: `${title} | WillowVibe Data Synapse`, description },
};
export default function PrivacyPage() {
    return (
        <div className="min-h-screen bg-neutral-950 text-white">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 md:py-20">
                <div className="mb-10">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-400/10 border border-brand-400/30 text-brand-400 mb-5 text-xs font-mono tracking-wider"><ShieldCheck size={14} /><span>LEGAL_DOCUMENT</span></div>
                    <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-3">Privacy Policy</h1>
                    <p className="text-gray-400 font-mono text-xs">Last updated: November 21, 2026</p>
                </div>
                <div className="space-y-8">
                    {[["1. Who We Are", "WillowVibe | Data Synapse is a data engineering services company at www.willowvibe.com. Contact us at contact@willowvibe.com."], ["2. Information We Collect", "We collect information you provide via contact forms (name, email, phone, message) and anonymous usage data (pages visited, browser type). We do not collect payment or sensitive personal data."], ["3. How We Use Your Information", "We use your information to respond to enquiries, communicate about projects, improve our website, and comply with legal obligations. We do not sell or share your data with third parties."], ["4. Data Retention", "Contact form submissions are retained for up to 3 years then securely deleted. You may request deletion at any time."], ["5. Data Security", "All data is transmitted via HTTPS/TLS. Form submissions are delivered to our secure business email and not stored on third-party servers."], ["6. AI Chat Assistant", "Our website includes an AI chat assistant. Messages you type into the chat are processed by OpenRouter and the AI model providers it routes to, used only to answer your question. We keep no chat transcripts beyond short-lived rate-limit data: a hashed IP and timestamps for up to one hour."], ["7. Your Rights", "You may request access to, correction of, or deletion of your personal data. Contact us at contact@willowvibe.com."], ["8. Cookies", "We use only essential functional cookies. No advertising or cross-site tracking cookies are used."], ["9. Analytics", "We use Vercel Web Analytics, which is cookieless and collects aggregated, anonymous page-view and click data."], ["10. Changes", "We may update this policy from time to time. Changes will be posted here with an updated date."]].map(([title, text]) => (
                        <div key={title} className="space-y-2">
                            <h2 className="text-base md:text-lg font-bold text-white border-l-4 border-brand-400 pl-4">{title}</h2>
                            <p className="text-gray-300 text-sm leading-relaxed pl-4">{text}</p>
                        </div>
                    ))}
                </div>
                <div className="mt-12 pt-6 border-t border-white/5"><Link href="/" className="text-brand-400 font-mono text-sm hover:underline">← Back to Home</Link></div>
            </div>
        </div>
    );
}
