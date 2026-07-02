import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import type { ReactNode } from "react";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — SmartAI Labs" },
      {
        name: "description",
        content:
          "How SmartAI Labs collects, uses and protects your data across all our apps and services. Last updated May 2026.",
      },
      { property: "og:title", content: "Privacy Policy — SmartAI Labs" },
      {
        property: "og:description",
        content:
          "A plain-language privacy policy covering data, cookies, SDKs, GDPR rights and how to opt out.",
      },
    ],
  }),
  component: PrivacyPolicy,
});

const sections = [
  { id: "who-we-are", n: "1", title: "Who we are" },
  { id: "what-we-collect", n: "2", title: "What information we collect" },
  { id: "how-we-use", n: "3", title: "How we use your information" },
  { id: "who-we-share", n: "4", title: "Who we share it with" },
  { id: "sdks", n: "5", title: "Third-party SDKs we use" },
  { id: "opt-out", n: "6", title: "How to opt out" },
  { id: "retention", n: "7", title: "How long we keep your data" },
  { id: "your-rights", n: "8", title: "Your rights" },
  { id: "gdpr", n: "9", title: "GDPR (for users in Europe)" },
  { id: "children", n: "10", title: "Children's privacy" },
  { id: "protection", n: "11", title: "How we protect your data" },
  { id: "changes", n: "12", title: "Changes to this policy" },
  { id: "contact", n: "13", title: "Contact us" },
];

function PrivacyPolicy() {
  return (
    <main className="relative min-h-screen text-foreground">
      <TopNav />

      {/* Hero */}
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
              <span style={{ color: "var(--lime)" }}>Privacy</span>
            </div>
            <h1 className="mt-6 font-serif text-6xl leading-[0.95] md:text-8xl">
              Privacy <em className="italic">Policy</em>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed md:text-lg" style={{ color: "color-mix(in oklab, var(--lime) 82%, transparent)" }}>
              A plain-language overview of what we collect, why, and the controls
              you have. Applies to all SmartAI Labs apps and services.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <span className="chip" style={{ background: "color-mix(in oklab, var(--lime) 18%, transparent)", color: "var(--lime)", borderColor: "color-mix(in oklab, var(--lime) 30%, transparent)" }}>
                Last updated · May 2026
              </span>
              <a
                href="mailto:info@smartailabs.site"
                className="pill-btn text-sm"
                style={{ background: "var(--lime)", color: "var(--forest-1)" }}
              >
                info@smartailabs.site →
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Body */}
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[240px_1fr] md:gap-16 md:py-24">
        {/* TOC */}
        <aside className="md:sticky md:top-24 md:self-start">
          <div className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Contents</div>
          <ol className="mt-4 space-y-2 text-sm">
            {sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="group flex items-baseline gap-3 transition-colors hover:opacity-80"
                  style={{ color: "var(--forest-1)" }}
                >
                  <span className="font-serif italic text-muted-foreground group-hover:opacity-100">{s.n}</span>
                  <span>{s.title}</span>
                </a>
              </li>
            ))}
          </ol>
        </aside>

        {/* Content */}
        <div className="min-w-0 space-y-12">
          <Sec id="who-we-are" n="1" title="Who we are">
            <p>
              SmartAI Labs is an independent digital studio. We build mobile apps,
              AI tools, productivity apps, and online services for everyday users
              around the world. This policy covers every app and service we
              publish — past, present, and future.
            </p>
            <p>
              If you ever have a question or concern about your privacy, you can
              reach us directly at{" "}
              <MailLink /> — we actually read those emails.
            </p>
          </Sec>

          <Sec id="what-we-collect" n="2" title="What information we collect">
            <p>
              We don't collect anything we don't need. Here's a plain breakdown of
              what we may collect and why.
            </p>
            <h4>Information you give us directly</h4>
            <ul>
              <li>Your name and email address — if you contact support, create an account, or sign up for updates.</li>
              <li>Any content you choose to submit or upload inside our apps.</li>
              <li>Payment details — only if you make a purchase. These are processed securely by Google Play or Apple Pay. We never see or store your full card number.</li>
              <li>Biometric data (like Face ID or fingerprint) — only if your device uses it for authentication. This data never leaves your device. We do not store it.</li>
            </ul>
            <h4>Information collected automatically</h4>
            <ul>
              <li>Device model, operating system, and language.</li>
              <li>App version and session length.</li>
              <li>Features you use and how often.</li>
              <li>Crash reports and error logs.</li>
              <li>IP address and approximate location (city-level) — only if location is enabled for a specific feature.</li>
              <li>Advertising ID — used for ad personalization, which you can turn off (see section 6).</li>
              <li>Cookies and tracking data — used for analytics and to improve ad relevance.</li>
            </ul>
            <p>
              We never collect your precise GPS location without asking first. And we never collect more than what the feature actually needs.
            </p>
          </Sec>

          <Sec id="how-we-use" n="3" title="How we use your information">
            <ul>
              <li>To make our apps work properly and keep improving them.</li>
              <li>To personalize your experience — show relevant content and recommendations.</li>
              <li>To serve ads (where applicable) — and make them less random and more useful.</li>
              <li>To detect fraud and keep our services secure.</li>
              <li>To respond to your support requests.</li>
              <li>To power AI-based features when you use them.</li>
            </ul>
          </Sec>

          <Sec id="who-we-share" n="4" title="Who we share it with">
            <p><strong>We do not sell your personal information. Period.</strong> We may share data only in these situations:</p>
            <ul>
              <li>With trusted service providers who help us run our apps (analytics, hosting, crash reporting, ads).</li>
              <li>When required by law or a valid legal process.</li>
              <li>If SmartAI Labs is acquired or merges with another company — your data would transfer as part of that, and you would be notified.</li>
              <li>Anonymized or aggregated data (data that can't identify you) may be shared for research or business purposes.</li>
            </ul>
          </Sec>

          <Sec id="sdks" n="5" title="Third-party SDKs we use">
            <p>Depending on the app, we may integrate the following services. Each operates under its own privacy policy:</p>
            <div className="not-prose mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {["AdMob (Google)", "AppLovin", "Google Analytics", "Firebase", "Crashlytics", "AI providers (OpenAI, Anthropic)"].map((s) => (
                <div key={s} className="rounded-2xl px-4 py-3 text-sm" style={{ background: "color-mix(in oklab, var(--lime) 30%, var(--cream))", border: "1px solid color-mix(in oklab, var(--forest-1) 12%, transparent)", color: "var(--forest-1)" }}>
                  {s}
                </div>
              ))}
            </div>
            <p className="mt-4">We encourage you to review their individual policies to understand how they handle data.</p>
          </Sec>

          <Sec id="opt-out" n="6" title="How to opt out">
            <p>You are in control. Here's how to limit tracking and ad personalization:</p>
            <ul>
              <li><strong>On iPhone:</strong> Settings → Privacy &amp; Security → Tracking → turn off "Allow Apps to Request to Track".</li>
              <li><strong>On Android:</strong> Settings → Google → Ads → "Opt out of Ads Personalization".</li>
              <li><strong>Inside our apps:</strong> where available, you'll find a privacy or tracking settings option in the app menu.</li>
            </ul>
          </Sec>

          <Sec id="retention" n="7" title="How long we keep your data">
            <p>
              We keep your data only as long as we genuinely need it. If your
              account has been inactive for more than 24 months, we will delete
              your personal data — unless we are legally required to keep it for
              longer.
            </p>
            <p>You can also request deletion at any time by contacting us (see section 13).</p>
          </Sec>

          <Sec id="your-rights" n="8" title="Your rights">
            <p>No matter where you live, you have the right to:</p>
            <ul>
              <li><strong>Access:</strong> ask us what personal data we have about you.</li>
              <li><strong>Correction:</strong> ask us to fix any data that is wrong or incomplete.</li>
              <li><strong>Deletion:</strong> ask us to delete your personal data.</li>
              <li><strong>Portability:</strong> get a copy of your data in a readable format.</li>
              <li><strong>Objection:</strong> tell us to stop using your data for certain purposes.</li>
            </ul>
            <p>To use any of these rights, just email us at <MailLink />. We will respond within 30 days.</p>
          </Sec>

          <Sec id="gdpr" n="9" title="GDPR — for users in Europe">
            <p>
              If you are based in the European Economic Area (EEA), the UK, or
              Switzerland, we process your personal data in accordance with the
              General Data Protection Regulation (GDPR). This means:
            </p>
            <ul>
              <li>We only process your data when we have a legal basis (consent, contract, legitimate interest, or legal obligation).</li>
              <li>You have full rights as listed in section 8 above.</li>
              <li>You can withdraw your consent at any time.</li>
              <li>If you feel your rights have been violated, you can lodge a complaint with your local data protection authority.</li>
            </ul>
          </Sec>

          <Sec id="children" n="10" title="Children's privacy">
            <p>
              Our apps are not intended for children under the age of 13 (or 16 in
              certain EU countries). We do not knowingly collect any personal
              information from children.
            </p>
            <p>
              If you are a parent or guardian and believe your child has shared
              personal data with us, please contact us immediately at{" "}
              <MailLink /> and we will delete it promptly.
            </p>
          </Sec>

          <Sec id="protection" n="11" title="How we protect your data">
            <p>
              We use encryption, access controls, and secure infrastructure to
              protect your information. Sensitive actions (like payments) go
              through certified third-party processors — we never touch your raw
              financial data.
            </p>
            <p>
              No system on the internet is 100% hack-proof. If a breach ever
              affects you, we will notify you as quickly as legally required.
            </p>
          </Sec>

          <Sec id="changes" n="12" title="Changes to this policy">
            <p>
              If we update this policy in a meaningful way, we will post the new
              version here with a fresh "Last updated" date. For major changes,
              we'll try to notify you in-app as well.
            </p>
            <p>We recommend checking this page every few months if you want to stay fully informed.</p>
          </Sec>

          <Sec id="contact" n="13" title="Contact us">
            <p>
              Have a question, a concern, or a privacy request? We're a real team
              and we read every message.
            </p>
            <div className="not-prose mt-5 rounded-3xl p-6 md:p-8" style={{ background: "var(--forest-1)", color: "var(--lime)" }}>
              <div className="font-serif text-3xl">SmartAI Labs</div>
              <div className="mt-1 text-sm" style={{ color: "color-mix(in oklab, var(--lime) 75%, transparent)" }}>Independent digital studio</div>
              <div className="mt-5 flex flex-col gap-2 text-sm">
                <a href="mailto:info@smartailabs.site" className="hover:opacity-80">✉️  info@smartailabs.site</a>
                <a href="https://smartailabs.site" className="hover:opacity-80">🌐  https://smartailabs.site</a>
              </div>
            </div>
          </Sec>

          <div className="pt-6">
            <Link to="/" className="pill-btn" style={{ background: "var(--forest-1)", color: "var(--lime)" }}>
              ← Back to home
            </Link>
          </div>
        </div>
      </section>

      <MiniFooter />
    </main>
  );
}

function Sec({ id, n, title, children }: { id: string; n: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28">
      <div className="flex items-baseline gap-4">
        <span className="font-serif text-4xl italic" style={{ color: "color-mix(in oklab, var(--forest-1) 45%, transparent)" }}>{n}</span>
        <h2 className="font-serif text-3xl md:text-4xl" style={{ color: "var(--forest-1)" }}>{title}</h2>
      </div>
      <div className="policy-prose mt-5">
        {children}
      </div>
    </section>
  );
}

function MailLink() {
  return (
    <a href="mailto:info@smartailabs.site" className="underline decoration-dotted underline-offset-4" style={{ color: "var(--forest-1)" }}>
      info@smartailabs.site
    </a>
  );
}

function TopNav() {
  return (
    <header className="sticky top-3 z-50 w-full px-4">
      <div className="mx-auto flex max-w-6xl items-center justify-between rounded-full px-5 py-2.5" style={{ background: "color-mix(in oklab, var(--cream) 80%, transparent)", backdropFilter: "blur(20px)", border: "1px solid color-mix(in oklab, var(--forest-1) 12%, transparent)" }}>
        <Link to="/" className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-full" style={{ background: "var(--forest-1)" }}>
            <span className="font-serif italic text-lg leading-none" style={{ color: "var(--lime)" }}>s</span>
          </span>
          <span className="font-serif text-xl" style={{ color: "var(--forest-1)" }}>Smart<em className="italic">AI</em> Labs</span>
        </Link>
        <Link to="/" className="pill-btn text-sm" style={{ background: "var(--forest-1)", color: "var(--lime)" }}>
          ← Home
        </Link>
      </div>
    </header>
  );
}

function MiniFooter() {
  return (
    <footer className="border-t py-8 text-sm text-muted-foreground" style={{ borderColor: "color-mix(in oklab, var(--forest-1) 10%, transparent)" }}>
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 md:flex-row">
        <div>© {new Date().getFullYear()} SmartAI Labs. All rights reserved.</div>
        <div className="flex gap-4">
          <Link to="/privacy-policy" className="hover:opacity-70" style={{ color: "var(--forest-1)" }}>Privacy</Link>
          <a href="/#contact" className="hover:opacity-70" style={{ color: "var(--forest-1)" }}>Contact</a>
        </div>
      </div>
    </footer>
  );
}
