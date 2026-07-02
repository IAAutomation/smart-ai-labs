import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import type { ReactNode } from "react";
import brandLogo from "@/assets/brand-logo.png";

export const Route = createFileRoute("/terms-conditions")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions — SmartAI Labs" },
      { name: "description", content: "The terms and conditions that govern your use of SmartAI Labs services, websites and deliverables." },
      { property: "og:title", content: "Terms & Conditions — SmartAI Labs" },
      { property: "og:description", content: "Read the terms that govern our engagements, deliverables, payments and intellectual property." },
    ],
  }),
  component: TermsConditions,
});

const sections = [
  { id: "acceptance", n: "1", title: "Acceptance of terms" },
  { id: "services", n: "2", title: "Scope of services" },
  { id: "engagement", n: "3", title: "Engagements & proposals" },
  { id: "payments", n: "4", title: "Fees, invoices & payments" },
  { id: "revisions", n: "5", title: "Revisions & change requests" },
  { id: "delivery", n: "6", title: "Delivery & timelines" },
  { id: "ip", n: "7", title: "Intellectual property" },
  { id: "confidentiality", n: "8", title: "Confidentiality & NDA" },
  { id: "warranty", n: "9", title: "Warranty & disclaimers" },
  { id: "liability", n: "10", title: "Limitation of liability" },
  { id: "termination", n: "11", title: "Termination" },
  { id: "law", n: "12", title: "Governing law" },
  { id: "changes", n: "13", title: "Changes to these terms" },
  { id: "contact", n: "14", title: "Contact us" },
];

function TermsConditions() {
  return (
    <main className="relative min-h-screen text-foreground">
      <TopNav />

      <section className="mx-auto max-w-6xl px-5 pt-14 md:pt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-4xl p-8 md:p-14"
          style={{ background: "var(--forest-1)", color: "var(--lime)" }}
        >
          <div className="pointer-events-none absolute -right-20 -top-16 h-72 w-72 blob" style={{ background: "var(--lime)", opacity: 0.18 }} />
          <div className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 blob spin-slow" style={{ background: "var(--lime)", opacity: 0.1 }} />

          <div className="relative">
            <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.25em]" style={{ color: "color-mix(in oklab, var(--lime) 75%, transparent)" }}>
              <Link to="/" className="hover:opacity-80">Home</Link>
              <span>/</span>
              <span>Legal</span>
              <span>/</span>
              <span style={{ color: "var(--lime)" }}>Terms</span>
            </div>
            <h1 className="mt-6 font-serif text-6xl leading-[0.95] md:text-8xl">
              Terms &amp; <em className="italic">Conditions</em>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed md:text-lg" style={{ color: "color-mix(in oklab, var(--lime) 82%, transparent)" }}>
              The agreement that governs every SmartAI Labs engagement — from AI agents and web builds to design, SEO and ongoing support.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <span className="chip" style={{ background: "color-mix(in oklab, var(--lime) 18%, transparent)", color: "var(--lime)", borderColor: "color-mix(in oklab, var(--lime) 30%, transparent)" }}>
                Last updated · May 2026
              </span>
              <a href="https://wa.me/923028825662?text=Hi%20SmartAI%20Labs%2C%20I%20have%20a%20question%20about%20your%20terms." className="pill-btn text-sm" style={{ background: "var(--lime)", color: "var(--forest-1)" }}>
                Questions? WhatsApp us →
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[260px_1fr] md:py-20">
        <aside className="md:sticky md:top-24 md:self-start">
          <div className="text-[11px] uppercase tracking-[0.22em]" style={{ color: "var(--forest-1)" }}>Contents</div>
          <ol className="mt-4 space-y-2 text-sm">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="flex gap-3 rounded-xl px-3 py-2 transition-colors hover:opacity-80" style={{ color: "var(--forest-1)" }}>
                  <span className="w-6 shrink-0 opacity-50">{s.n}</span>
                  <span>{s.title}</span>
                </a>
              </li>
            ))}
          </ol>
        </aside>

        <div className="space-y-10">
          <Block id="acceptance" n="1" title="Acceptance of terms">
            <p>By engaging SmartAI Labs, visiting our websites, requesting a proposal, or accepting any deliverable, you agree to be bound by these Terms &amp; Conditions and our <Link to="/privacy-policy" className="underline">Privacy Policy</Link>. If you do not agree, please do not use our services.</p>
          </Block>

          <Block id="services" n="2" title="Scope of services">
            <p>SmartAI Labs provides AI agents &amp; automation, web development, mobile app development, UI/UX design, graphic design, SEO, ASO and related digital services. The specific deliverables, timelines and pricing for each project are defined in a written proposal or Statement of Work (SOW).</p>
          </Block>

          <Block id="engagement" n="3" title="Engagements & proposals">
            <p>Every project begins with a discovery call and a written proposal. Work only starts once the proposal has been approved in writing (email or WhatsApp confirmation is acceptable) and the agreed advance payment has been received.</p>
          </Block>

          <Block id="payments" n="4" title="Fees, invoices & payments">
            <ul className="list-disc space-y-2 pl-6">
              <li>A 50% advance is required to lock the schedule; the remaining 50% is due on delivery, unless otherwise agreed.</li>
              <li>Larger projects may be split into milestone-based invoices.</li>
              <li>All prices are quoted in PKR or USD and exclude taxes unless stated otherwise.</li>
              <li>Late invoices (past 14 days) may pause active work until payment is settled.</li>
            </ul>
          </Block>

          <Block id="revisions" n="5" title="Revisions & change requests">
            <p>Each deliverable includes a defined number of revision rounds (usually 2–3). Additional revisions, or scope beyond the approved SOW, are billed separately at our standard hourly rate and require written approval before we proceed.</p>
          </Block>

          <Block id="delivery" n="6" title="Delivery & timelines">
            <p>We commit to realistic timelines shared upfront. Delays caused by pending client feedback, third-party dependencies or scope changes are not counted against agreed delivery dates.</p>
          </Block>

          <Block id="ip" n="7" title="Intellectual property">
            <p>Upon full payment, all custom source code, design files and assets created specifically for your project are transferred to you. SmartAI Labs retains the right to reference the work in our portfolio and case studies unless an NDA restricts it. Pre-existing frameworks, libraries or internal tooling remain the property of SmartAI Labs.</p>
          </Block>

          <Block id="confidentiality" n="8" title="Confidentiality & NDA">
            <p>We treat all client information, credentials and business details as strictly confidential. We are happy to sign a mutual NDA before sharing sensitive information.</p>
          </Block>

          <Block id="warranty" n="9" title="Warranty & disclaimers">
            <p>We provide a 30-day post-launch warranty covering bugs in the delivered scope. This does not cover changes to third-party APIs, new feature requests, hosting issues outside our control, or content added after handover.</p>
          </Block>

          <Block id="liability" n="10" title="Limitation of liability">
            <p>To the maximum extent permitted by law, SmartAI Labs' total liability for any claim arising out of an engagement is limited to the fees paid by the client for the specific project giving rise to the claim. We are not liable for indirect, incidental or consequential damages.</p>
          </Block>

          <Block id="termination" n="11" title="Termination">
            <p>Either party may terminate an engagement with written notice. The client remains responsible for payment of all work completed up to the termination date, and any non-refundable third-party costs already incurred.</p>
          </Block>

          <Block id="law" n="12" title="Governing law">
            <p>These terms are governed by the laws of the Islamic Republic of Pakistan. Disputes will first be attempted to be resolved amicably; if that fails, they will be subject to the exclusive jurisdiction of the courts of Peshawar, Pakistan.</p>
          </Block>

          <Block id="changes" n="13" title="Changes to these terms">
            <p>We may update these Terms &amp; Conditions from time to time. Material changes will be posted here with an updated revision date. Continued use of our services after changes constitutes acceptance.</p>
          </Block>

          <Block id="contact" n="14" title="Contact us">
            <p>Questions about these terms?</p>
            <ul className="mt-3 space-y-1">
              <li>Email: <a className="underline" href="mailto:info@smartailabs.site">info@smartailabs.site</a></li>
              <li>WhatsApp: <a className="inline-flex items-center gap-2 underline" href="https://wa.me/923028825662?text=Hi%20SmartAI%20Labs%2C%20I%20have%20a%20question."><span className="grid h-6 w-6 place-items-center rounded-full" style={{ background: "#25D366" }}><svg viewBox="0 0 32 32" className="h-4 w-4 text-white" fill="currentColor"><path d="M16.003 3C9.376 3 4 8.373 4 15c0 2.375.694 4.583 1.884 6.451L4 29l7.744-1.851A11.94 11.94 0 0 0 16.003 27C22.63 27 28 21.627 28 15S22.63 3 16.003 3z"/></svg></span> Chat with us on WhatsApp</a></li>
              <li>Office: SmartAI Labs, Peshawar, Pakistan</li>
            </ul>
          </Block>

          <div className="rounded-3xl p-8" style={{ background: "var(--forest-1)", color: "var(--lime)" }}>
            <div className="font-serif text-3xl">Ready to start a project?</div>
            <p className="mt-3 text-sm" style={{ color: "color-mix(in oklab, var(--lime) 80%, transparent)" }}>Message us on WhatsApp for a same-day reply.</p>
            <a href="https://wa.me/923028825662?text=Hi%20SmartAI%20Labs%2C%20I%27d%20like%20to%20discuss%20a%20project." className="pill-btn mt-6" style={{ background: "var(--lime)", color: "var(--forest-1)" }}>
              Chat on WhatsApp →
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

function TopNav() {
  return (
    <header className="sticky top-4 z-40 mx-auto max-w-6xl px-5">
      <div className="flex items-center justify-between rounded-full px-5 py-3 glass">
        <Link to="/" className="flex items-center gap-2.5">
          <img src={brandLogo} alt="SmartAI Labs" width={32} height={32} className="h-8 w-8 rounded-lg object-cover" />
          <span className="font-serif text-lg" style={{ color: "var(--forest-1)" }}>Smart<em className="italic">AI</em> Labs</span>
        </Link>
        <Link to="/" className="pill-btn text-sm" style={{ background: "var(--forest-1)", color: "var(--lime)" }}>Back to Home →</Link>
      </div>
    </header>
  );
}

function Block({ id, n, title, children }: { id: string; n: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28">
      <div className="flex items-baseline gap-4">
        <span className="font-serif text-3xl italic opacity-40" style={{ color: "var(--forest-1)" }}>{n}</span>
        <h2 className="font-serif text-3xl md:text-4xl" style={{ color: "var(--forest-1)" }}>{title}</h2>
      </div>
      <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-muted-foreground">{children}</div>
    </section>
  );
}
