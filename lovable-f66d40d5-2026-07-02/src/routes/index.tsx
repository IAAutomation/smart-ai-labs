import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import svcAi from "@/assets/svc-ai.jpg";
import svcApp from "@/assets/svc-app.jpg";
import svcWeb from "@/assets/svc-web.jpg";
import svcUiux from "@/assets/svc-uiux.jpg";
import svcGraphic from "@/assets/svc-graphic.jpg";
import svcSeo from "@/assets/svc-seo.jpg";
import prjEcom from "@/assets/prj-ecom.jpg";
import prjHealth from "@/assets/prj-health.jpg";
import prjRealestate from "@/assets/prj-realestate.jpg";
import prjAutomation from "@/assets/prj-automation.jpg";
import prjFintech from "@/assets/prj-fintech.jpg";
import prjSeo from "@/assets/prj-seo.jpg";
import brandLogo from "@/assets/brand-logo.png";
import heroOffice from "@/assets/hero-office.jpg";
import { waLink } from "@/lib/whatsapp";
import { WhatsAppIcon, MailIcon } from "@/components/whatsapp-fab";

export const Route = createFileRoute("/")({
  component: Home,
});

const services = [
  { n: "01", title: "AI Agents & Automation", body: "Smart automation workflows, intelligent chatbots, and AI-powered business systems that work while you sleep.", tag: "GPT · Claude · n8n · Custom", img: svcAi },
  { n: "02", title: "App Development", body: "Flutter, Android & iOS apps delivering seamless native performance across all platforms.", tag: "Flutter · Swift · Kotlin", img: svcApp },
  { n: "03", title: "Web Development", body: "Modern responsive websites, complex dashboards, and high-performance web applications.", tag: "React · TanStack · Next", img: svcWeb },
  { n: "04", title: "UI / UX Design", body: "Clean, user-focused design systems built for premium digital experiences that convert.", tag: "Figma · Design Systems", img: svcUiux },
  { n: "05", title: "Graphic Designing", body: "Brand identity, social media creatives, and striking visuals that make your brand unforgettable.", tag: "Identity · Motion · Print", img: svcGraphic },
  { n: "06", title: "SEO & ASO Optimization", body: "App Store & website ranking optimization to capture organic traffic and dominate search results.", tag: "Search · App Store", img: svcSeo },
];

const projects = [
  { n: "01", kind: "AI · Automation", name: "E-Commerce AI Assistant", body: "Custom AI chatbot integrated with inventory and order management, handling 500+ customer queries daily without human intervention.", metric: "78% support cost ↓", year: "2024", img: prjEcom },
  { n: "02", kind: "Flutter · Mobile", name: "HealthTrack Pro App", body: "Cross-platform health monitoring app with real-time vitals tracking, doctor connect, and AI health insights. 10k+ downloads in first month.", metric: "4.8★ App Store", year: "2024", img: prjHealth },
  { n: "03", kind: "Web · SaaS", name: "Real Estate Management SaaS", body: "Full-stack property management platform with automated rental workflows, tenant portal, and financial reporting for 200+ properties.", metric: "3× operational efficiency", year: "2024", img: prjRealestate },
  { n: "04", kind: "Automation · n8n", name: "Business Workflow Automation", body: "End-to-end automation of a logistics company's operations: order processing, invoice generation, and WhatsApp notifications.", metric: "12hrs/week saved", year: "2025", img: prjAutomation },
  { n: "05", kind: "Branding · UI/UX", name: "FinTech Brand Identity", body: "Complete brand identity and app UI design for a Pakistan-based fintech startup. Design system, marketing collateral, and app screens.", metric: "$200k seed raised", year: "2025", img: prjFintech },
  { n: "06", kind: "SEO · Growth", name: "SaaS SEO Turnaround", body: "Complete SEO overhaul for a B2B SaaS product. Technical fixes, content strategy, and link building drove 400% organic traffic growth.", metric: "400% organic traffic", year: "2025", img: prjSeo },
];

const testimonials = [
  { quote: "SmartAI Labs built us an AI agent that completely transformed our customer support. Response time went from 6 hours to instant. Absolutely game-changing team.", name: "Ahmed Khan", role: "CEO, TechMart PK" },
  { quote: "The Flutter app they built for us works flawlessly on both iOS and Android. The design is stunning and our users love it. 4.8 stars on App Store says it all.", name: "Sara Raza", role: "Founder, HealthTrack" },
  { quote: "Professional, fast, and incredibly talented. They delivered our property management system in 3 weeks and it's already saving us 30+ hours per week.", name: "Mohammad Faisal", role: "Director, PropManage" },
  { quote: "Our brand identity went from generic to extraordinary. The team at SmartAI Labs really listened and the results helped us raise our seed round.", name: "Zara Ahmad", role: "Co-Founder, PayEase" },
  { quote: "The automation workflows they built saved my logistics business 12 hours every single week. ROI was clear within the first month. Highly recommended.", name: "Usman Haider", role: "Owner, FastMove Logistics" },
  { quote: "Best SEO agency I've worked with. They took our SaaS from page 5 to page 1 on Google in under 4 months. Organic leads are up 400% and still climbing.", name: "Imran Afridi", role: "CTO, Stackify SaaS" },
];

const team = [
  { i: "F", name: "Feras", role: "Founder & Lead Developer", bio: "Full-stack developer and AI systems architect with 3+ years building scalable digital products for clients worldwide. Passionate about making technology genuinely useful." },
  { i: "A", name: "Aisha", role: "UI/UX & Brand Designer", bio: "Creative director specializing in user-centered design, brand identity, and design systems. Turns complex ideas into clean, intuitive visual experiences." },
  { i: "Z", name: "Zain", role: "Mobile & AI Engineer", bio: "Flutter specialist and AI integration expert. Builds cross-platform mobile apps and custom AI pipelines that automate real business workflows." },
];

const faqs = [
  { q: "How long does a typical project take?", a: "Landing pages ship in ~2 weeks. Full web/mobile apps in 4–6 weeks. Enterprise systems with AI agents typically run 8–12 weeks with weekly demos throughout." },
  { q: "Do you work with clients outside Pakistan?", a: "Yes — we're based in Peshawar but ship globally. Roughly 60% of our clients are from the US, EU, UAE and UK. All communication happens in English over Slack, email, or WhatsApp." },
  { q: "What's included in your pricing?", a: "Every plan includes discovery, design, development, deployment, and post-launch support. No hidden fees. You'll get a fixed quote upfront after a 20-minute discovery call." },
  { q: "Do you provide support after launch?", a: "Absolutely. Starter includes 14 days, Professional includes 1 month, Enterprise includes 3 months of free support. Extended retainers are available for ongoing partnerships." },
  { q: "Can you integrate AI into my existing app?", a: "Yes. We regularly retrofit AI agents, smart search, automation, and chatbots into legacy apps and websites without rewriting them from scratch." },
  { q: "What if I only have an idea, no designs?", a: "Perfect — most of our clients start there. We handle discovery, strategy, UX, branding and engineering end-to-end so you don't need to hire multiple vendors." },
];

const stack = ["Flutter", "React", "TanStack", "Next.js", "OpenAI", "Anthropic", "Supabase", "Node", "Figma", "n8n", "Postgres", "Tailwind", "TypeScript", "Swift"];

function Home() {
  return (
    <main className="relative min-h-screen overflow-x-clip text-foreground">
      <Announcement />
      <Nav />
      <Hero />
      <StackMarquee />
      <ServicesRow />
      <CaseStudies />
      <MetricsBand />
      <Process />
      <Testimonials />
      <Pricing />
      <About />
      <Team />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}

/* ---------------- ANNOUNCEMENT ---------------- */
function Announcement() {
  return (
    <div className="w-full py-2 text-center text-[11px] uppercase tracking-[0.25em]" style={{ background: "var(--forest-1)", color: "var(--lime)" }}>
      <span className="inline-flex items-center gap-2">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full" style={{ background: "var(--lime)" }} />
        Booking Q3 2026 · 2 slots left · <a href="#contact" className="underline decoration-dotted underline-offset-4">Reserve yours →</a>
      </span>
    </div>
  );
}

/* ---------------- NAV ---------------- */
function Nav() {
  const items = [
    { label: "Home", href: "#top" },
    { label: "Services", href: "#services" },
    { label: "Portfolio", href: "#work" },
    { label: "About", href: "#about" },
    { label: "Team", href: "#team" },
    { label: "FAQ", href: "#faq" },
  ];
  return (
    <header className="sticky top-3 z-50 w-full px-4">
      <div className="mx-auto flex max-w-6xl items-center justify-between rounded-full px-5 py-2.5" style={{ background: "color-mix(in oklab, var(--cream) 75%, transparent)", backdropFilter: "blur(20px)", border: "1px solid color-mix(in oklab, var(--forest-1) 12%, transparent)", boxShadow: "0 20px 60px -30px color-mix(in oklab, var(--forest-1) 40%, transparent)" }}>
        <a href="#top" className="flex items-center gap-2.5">
          <img src={brandLogo} alt="SmartAI Labs" width={36} height={36} className="h-9 w-9 rounded-full object-cover" />
          <span className="font-serif text-xl" style={{ color: "var(--forest-1)" }}>Smart<em className="not-italic italic">AI</em> Labs</span>
        </a>
        <nav className="hidden gap-6 text-sm lg:flex">
          {items.map((n) => (
            <a key={n.label} href={n.href} className="transition-opacity hover:opacity-60" style={{ color: "var(--forest-1)" }}>{n.label}</a>
          ))}
          <Link to="/privacy-policy" className="transition-opacity hover:opacity-60" style={{ color: "var(--forest-1)" }}>Privacy</Link>
        </nav>
        <a href="#contact" className="pill-btn text-sm" style={{ background: "var(--forest-1)", color: "var(--lime)" }}>
          Start Project
        </a>
      </div>
    </header>
  );
}

/* ---------------- HERO ---------------- */
function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-1, 1], [12, -12]), { stiffness: 80, damping: 15 });
  const ry = useSpring(useTransform(mx, [-1, 1], [-16, 16]), { stiffness: 80, damping: 15 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const r = ref.current?.getBoundingClientRect();
      if (!r) return;
      mx.set(((e.clientX - r.left) / r.width - 0.5) * 2);
      my.set(((e.clientY - r.top) / r.height - 0.5) * 2);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my]);

  return (
    <section id="top" ref={ref} className="relative mx-auto max-w-7xl px-5 pb-16 pt-10 md:pt-16">
      <div className="grid gap-6 md:grid-cols-12 md:gap-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="md:col-span-8"
        >
          <div className="chip"><span className="h-1.5 w-1.5 rounded-full" style={{ background: "var(--forest-1)" }} /> Pakistan's AI-First Digital Studio · Peshawar → Worldwide</div>
          <h1 className="mt-6 font-serif text-[15vw] leading-[0.88] tracking-tight md:text-[9rem]">
            <span style={{ color: "var(--forest-1)" }}>Architecting</span>
            <br />
            <em className="italic" style={{ color: "var(--forest-1)" }}>Tomorrow.</em>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            We don't just build software. We craft intelligent, deeply integrated digital ecosystems designed to accelerate your growth.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#contact" className="pill-btn" style={{ background: "var(--forest-1)", color: "var(--lime)" }}>
              Start Your Project →
            </a>
            <a href="#work" className="pill-btn" style={{ background: "var(--lime)", color: "var(--forest-1)" }}>View Our Work</a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="relative flex aspect-square items-end overflow-hidden rounded-4xl md:col-span-4 md:aspect-auto"
          style={{ background: "var(--forest-1)" }}
        >
          <motion.img
            src={heroOffice}
            alt="SmartAI Labs headquarters — modern glass office building at golden hour"
            width={1600}
            height={1200}
            style={{ rotateX: rx, rotateY: ry, transformPerspective: 1200 }}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent 45%, color-mix(in oklab, var(--forest-1) 85%, transparent) 100%)" }} />
          <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 4, repeat: Infinity }} className="absolute right-4 top-4 flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium" style={{ background: "var(--lime)", color: "var(--forest-1)" }}>
            <img src={brandLogo} alt="" width={16} height={16} className="h-4 w-4 rounded-full" /> SmartAI HQ
          </motion.div>
          <div className="relative z-10 p-5 text-left">
            <div className="font-serif text-2xl italic" style={{ color: "var(--lime)" }}>Peshawar</div>
            <div className="text-xs" style={{ color: "color-mix(in oklab, var(--lime) 80%, white)" }}>Studio · Pakistan → Worldwide</div>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 gap-3 md:col-span-12 md:grid-cols-4">
          {[
            { v: "1k+", l: "Systems Deployed" },
            { v: "50+", l: "Happy Clients" },
            { v: "3yrs", l: "Experience" },
            { v: "98%", l: "Client Satisfaction" },
          ].map((m, i) => (
            <motion.div
              key={m.l}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 + i * 0.06 }}
              className="rounded-2xl border p-4"
              style={{ borderColor: "color-mix(in oklab, var(--forest-1) 15%, transparent)", background: "color-mix(in oklab, var(--cream) 60%, transparent)" }}
            >
              <div className="font-serif text-4xl" style={{ color: "var(--forest-1)" }}>{m.v}</div>
              <div className="mt-1 text-xs text-muted-foreground">{m.l}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- MARQUEE ---------------- */
function StackMarquee() {
  return (
    <section className="overflow-hidden border-y py-5" style={{ background: "var(--forest-1)", borderColor: "color-mix(in oklab, var(--lime) 20%, transparent)" }}>
      <div className="flex">
        <div className="marquee flex shrink-0 gap-10 pr-10">
          {[...stack, ...stack].map((s, i) => (
            <span key={i} className="font-serif text-2xl italic md:text-3xl" style={{ color: "color-mix(in oklab, var(--lime) 80%, transparent)" }}>
              {s} <span style={{ color: "var(--lime)" }}>✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- SERVICES ROW ---------------- */
function ServicesRow() {
  return (
    <Section id="services" eyebrow="What We Do" title={<>Our <em className="italic" style={{ color: "var(--forest-1)" }}>Services</em>.</>} kicker="From AI agents to pixel-perfect apps — we cover the full spectrum of digital innovation.">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <motion.div
            key={s.n}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="group relative flex flex-col overflow-hidden rounded-3xl transition-transform hover:-translate-y-1"
            style={{ background: i === 1 || i === 4 ? "var(--forest-1)" : "color-mix(in oklab, var(--lime) 35%, var(--cream))", color: i === 1 || i === 4 ? "var(--lime)" : "var(--forest-1)", border: "1px solid color-mix(in oklab, var(--forest-1) 12%, transparent)" }}
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <img src={s.img} alt={s.title} loading="lazy" width={1024} height={1024} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full text-sm transition-transform group-hover:rotate-45" style={{ background: "var(--lime)", color: "var(--forest-1)" }}>→</span>
              <span className="absolute left-3 top-3 rounded-full px-2.5 py-1 font-serif text-sm italic" style={{ background: "color-mix(in oklab, var(--forest-1) 85%, transparent)", color: "var(--lime)" }}>{s.n}</span>
            </div>
            <div className="p-7">
              <h3 className="font-serif text-2xl leading-tight md:text-3xl">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed" style={{ color: i === 1 || i === 4 ? "color-mix(in oklab, var(--lime) 75%, transparent)" : "color-mix(in oklab, var(--forest-1) 70%, transparent)" }}>{s.body}</p>
              <div className="mt-6 text-[11px] uppercase tracking-[0.2em]" style={{ opacity: 0.6 }}>{s.tag}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- CASE STUDIES ---------------- */
function CaseStudies() {
  return (
    <Section id="work" eyebrow="Our Work" title={<>Recent <em className="italic" style={{ color: "var(--forest-1)" }}>Projects</em>.</>} kicker="Real solutions, real results. Here's what we've built for our clients.">
      <div className="flex flex-col gap-6">
        {projects.map((p, i) => {
          const flipped = i % 2 === 1;
          return (
            <motion.article
              key={p.n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
              className={`grid gap-4 md:grid-cols-12 md:gap-6 ${flipped ? "md:[&>div:first-child]:order-2" : ""}`}
            >
              <div className="relative overflow-hidden rounded-3xl p-8 md:col-span-7 md:p-12" style={{ background: flipped ? "var(--forest-1)" : "color-mix(in oklab, var(--lime) 40%, var(--cream))", color: flipped ? "var(--lime)" : "var(--forest-1)", minHeight: 320 }}>
                <div className="flex items-center gap-3 text-xs uppercase tracking-widest" style={{ opacity: 0.7 }}>
                  <span>{p.n}</span><span>·</span><span>{p.kind}</span><span>·</span><span>{p.year}</span>
                </div>
                <h3 className="mt-8 font-serif text-4xl leading-tight md:text-5xl">{p.name}</h3>
                <p className="mt-4 max-w-lg text-base leading-relaxed" style={{ opacity: 0.75 }}>{p.body}</p>
                <div className="mt-8 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium" style={{ background: flipped ? "var(--lime)" : "var(--forest-1)", color: flipped ? "var(--forest-1)" : "var(--lime)" }}>
                  ↑ {p.metric}
                </div>
                <div className="pointer-events-none absolute -right-16 -bottom-16 h-56 w-56 blob" style={{ background: flipped ? "color-mix(in oklab, var(--lime) 20%, transparent)" : "color-mix(in oklab, var(--forest-1) 20%, transparent)", opacity: 0.5 }} />
              </div>
              <div className="relative overflow-hidden rounded-3xl md:col-span-5" style={{ background: flipped ? "color-mix(in oklab, var(--lime) 40%, var(--cream))" : "var(--forest-1)", minHeight: 320 }}>
                <img src={p.img} alt={p.name} loading="lazy" width={1024} height={1024} className="h-full w-full object-cover" />
                <span className="pointer-events-none absolute right-5 top-5 font-serif text-6xl italic drop-shadow" style={{ color: "var(--lime)", opacity: 0.9 }}>{p.n}</span>
              </div>
            </motion.article>
          );
        })}
      </div>
      <div className="mt-10 text-center">
        <a href="#contact" className="pill-btn" style={{ background: "var(--forest-1)", color: "var(--lime)" }}>Have a project in mind? Let's talk →</a>
      </div>
    </Section>
  );
}

/* ---------------- METRICS BAND ---------------- */
function MetricsBand() {
  const items = [
    { v: "1k+", l: "Systems Deployed" },
    { v: "50+", l: "Happy Clients" },
    { v: "24h", l: "Reply Promise" },
    { v: "98%", l: "Satisfaction" },
  ];
  return (
    <section className="mx-auto max-w-7xl px-5 py-10">
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-4xl md:grid-cols-4" style={{ background: "var(--forest-1)" }}>
        {items.map((m, i) => (
          <motion.div
            key={m.l}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            className="p-8 text-center md:p-12"
            style={{ background: "var(--forest-1)" }}
          >
            <div className="font-serif text-6xl leading-none md:text-7xl" style={{ color: "var(--lime)" }}>{m.v}</div>
            <div className="mt-3 text-xs uppercase tracking-[0.2em]" style={{ color: "color-mix(in oklab, var(--lime) 70%, transparent)" }}>{m.l}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- PROCESS ---------------- */
function Process() {
  const steps = [
    { n: "01", t: "Listen", d: "A real conversation — no forms, no funnels. We understand your product before quoting." },
    { n: "02", t: "Sketch", d: "Fast, tactile prototypes. You see, feel and click the idea within days." },
    { n: "03", t: "Build", d: "Weekly demos, clean code, and design decisions you're part of." },
    { n: "04", t: "Grow", d: "We stay after launch — measuring, tuning, shipping what matters." },
  ];
  return (
    <Section id="process" eyebrow="How We Work" title={<>A calm, <em className="italic" style={{ color: "var(--forest-1)" }}>studio-style</em> process.</>}>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
        {steps.map((s, i) => (
          <motion.div
            key={s.n}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.07 }}
            className="relative overflow-hidden rounded-3xl p-6"
            style={{ background: "color-mix(in oklab, var(--lime) 25%, var(--cream))", border: "1px solid color-mix(in oklab, var(--forest-1) 12%, transparent)" }}
          >
            <div className="font-serif text-6xl italic" style={{ color: "var(--forest-1)", opacity: 0.7 }}>{s.n}</div>
            <h4 className="mt-2 font-serif text-2xl" style={{ color: "var(--forest-1)" }}>{s.t}</h4>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- TESTIMONIALS ---------------- */
function Testimonials() {
  return (
    <Section eyebrow="Client Love" title={<>What Our <em className="italic" style={{ color: "var(--forest-1)" }}>Clients Say</em>.</>} kicker="Don't take our word for it — hear from the businesses we've helped grow.">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t, i) => {
          const dark = i % 3 === 1;
          return (
            <motion.blockquote
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
              className="relative overflow-hidden rounded-3xl p-7"
              style={{ background: dark ? "var(--forest-1)" : "color-mix(in oklab, var(--lime) 35%, var(--cream))", color: dark ? "var(--lime)" : "var(--forest-1)", border: "1px solid color-mix(in oklab, var(--forest-1) 12%, transparent)" }}
            >
              <div className="text-sm tracking-widest" style={{ color: dark ? "var(--lime)" : "var(--forest-1)" }}>★★★★★</div>
              <p className="mt-4 font-serif text-lg leading-snug">&ldquo;{t.quote}&rdquo;</p>
              <footer className="mt-6 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full font-serif text-lg" style={{ background: dark ? "var(--lime)" : "var(--forest-1)", color: dark ? "var(--forest-1)" : "var(--lime)" }}>{t.name.split(" ").map(w=>w[0]).join("").slice(0,2)}</span>
                <div className="text-sm">
                  <div className="font-medium">{t.name}</div>
                  <div style={{ opacity: 0.7 }}>{t.role}</div>
                </div>
              </footer>
            </motion.blockquote>
          );
        })}
      </div>
    </Section>
  );
}

/* ---------------- PRICING ---------------- */
function Pricing() {
  const plans = [
    {
      name: "Starter",
      price: "PKR 15k",
      per: "/ project",
      blurb: "For individuals & small projects. Perfect for landing pages, simple automation, or basic mobile apps with essential features.",
      pts: [
        { on: true, t: "Landing page or simple web app" },
        { on: true, t: "Mobile-responsive design" },
        { on: true, t: "Basic contact form & WhatsApp" },
        { on: true, t: "2 revision rounds" },
        { on: true, t: "14-day delivery" },
        { on: false, t: "AI / Automation features" },
        { on: false, t: "Backend / database" },
      ],
      cta: "Get Started",
    },
    {
      name: "Professional",
      price: "PKR 50k",
      per: "/ project",
      blurb: "For growing businesses. Full web or mobile app with backend, database, admin panel, and smart integrations.",
      pts: [
        { on: true, t: "Full web or mobile app" },
        { on: true, t: "Backend + database" },
        { on: true, t: "Admin dashboard" },
        { on: true, t: "AI chatbot or automation" },
        { on: true, t: "5 revision rounds" },
        { on: true, t: "30-day delivery" },
        { on: true, t: "1 month free support" },
      ],
      cta: "Most Popular — Start Now",
      featured: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      per: "pricing",
      blurb: "For scaling companies. Full-scale digital ecosystems with AI agents, complex workflows, multiple integrations and dedicated support.",
      pts: [
        { on: true, t: "Everything in Professional" },
        { on: true, t: "Advanced AI agents" },
        { on: true, t: "Custom integrations & APIs" },
        { on: true, t: "Multi-platform deployment" },
        { on: true, t: "Unlimited revisions" },
        { on: true, t: "3 months free support" },
        { on: true, t: "Dedicated project manager" },
      ],
      cta: "Contact for Quote",
    },
  ];

  return (
    <section id="pricing" className="mx-auto max-w-7xl px-5 py-24 md:py-32">
      <div className="mb-14 grid gap-8 md:grid-cols-[1.1fr_1fr] md:items-end">
        <div>
          <span className="chip">Transparent Pricing</span>
          <h2 className="mt-5 font-serif text-5xl leading-[0.95] md:text-7xl" style={{ color: "var(--forest-1)" }}>
            Simple, honest <em className="italic">packages</em>.
          </h2>
        </div>
        <p className="max-w-md text-base leading-relaxed text-muted-foreground">
          No hidden costs. No surprises. Just smart solutions at fair prices — with weekly demos and a founder-level partner on every project.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:items-stretch">
        {plans.map((p, i) => {
          const isFeat = !!p.featured;
          return (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className={`relative flex flex-col overflow-hidden rounded-4xl p-8 md:p-9 ${isFeat ? "md:-translate-y-4 md:scale-[1.02]" : ""}`}
              style={{
                background: isFeat ? "var(--forest-1)" : "color-mix(in oklab, var(--lime) 35%, var(--cream))",
                color: isFeat ? "var(--lime)" : "var(--forest-1)",
                border: isFeat ? "1px solid color-mix(in oklab, var(--lime) 30%, transparent)" : "1px solid color-mix(in oklab, var(--forest-1) 15%, transparent)",
                boxShadow: isFeat ? "0 30px 80px -30px color-mix(in oklab, var(--forest-1) 70%, transparent)" : "0 18px 50px -22px color-mix(in oklab, var(--forest-1) 20%, transparent)",
              }}
            >
              {isFeat && (
                <motion.span animate={{ y: [0, -4, 0] }} transition={{ duration: 3, repeat: Infinity }} className="absolute right-6 top-6 rounded-full px-3 py-1 text-[10px] font-medium uppercase tracking-widest" style={{ background: "var(--lime)", color: "var(--forest-1)" }}>★ Most Popular</motion.span>
              )}

              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full font-serif text-lg italic" style={{ background: isFeat ? "var(--lime)" : "var(--forest-1)", color: isFeat ? "var(--forest-1)" : "var(--lime)" }}>{p.name[0]}</span>
                <h4 className="font-serif text-2xl">{p.name}</h4>
              </div>

              <p className="mt-4 text-sm leading-relaxed" style={{ opacity: 0.75 }}>{p.blurb}</p>

              <div className="mt-6 flex items-baseline gap-2 border-b pb-6" style={{ borderColor: isFeat ? "color-mix(in oklab, var(--lime) 20%, transparent)" : "color-mix(in oklab, var(--forest-1) 15%, transparent)" }}>
                <span className="font-serif text-5xl leading-none">{p.price}</span>
                <span className="text-xs uppercase tracking-widest" style={{ opacity: 0.75 }}>{p.per}</span>
              </div>

              <ul className="mt-6 flex-1 space-y-3 text-sm">
                {p.pts.map((pt) => (
                  <li key={pt.t} className="flex items-start gap-3" style={{ opacity: pt.on ? 1 : 0.45 }}>
                    <span className="mt-1 grid h-4 w-4 shrink-0 place-items-center rounded-full text-[9px] font-bold" style={{ background: pt.on ? (isFeat ? "var(--lime)" : "var(--forest-1)") : "transparent", color: pt.on ? (isFeat ? "var(--forest-1)" : "var(--lime)") : "currentColor", border: pt.on ? "none" : "1px solid currentColor" }}>
                      {pt.on ? "✓" : "✗"}
                    </span>
                    <span>{pt.t}</span>
                  </li>
                ))}
              </ul>

              <a href="#contact" className="pill-btn mt-8 w-full justify-center" style={{ background: isFeat ? "var(--lime)" : "var(--forest-1)", color: isFeat ? "var(--forest-1)" : "var(--lime)" }}>
                {p.cta} →
              </a>
            </motion.div>
          );
        })}
      </div>

      <p className="mt-8 text-center text-sm text-muted-foreground">
        Not sure which fits? <a href="#contact" className="underline decoration-dotted underline-offset-4" style={{ color: "var(--forest-1)" }}>Book a 20-min call</a> — we'll help you pick.
      </p>
    </section>
  );
}

/* ---------------- ABOUT ---------------- */
function About() {
  return (
    <Section id="about" eyebrow="Our Story" title={<>Technology that feels <em className="italic" style={{ color: "var(--forest-1)" }}>human</em>.</>}>
      <div className="grid gap-6 md:grid-cols-12">
        <div className="md:col-span-7">
          <div className="rounded-3xl p-8 md:p-12" style={{ background: "color-mix(in oklab, var(--lime) 30%, var(--cream))", border: "1px solid color-mix(in oklab, var(--forest-1) 12%, transparent)" }}>
            <p className="text-lg leading-relaxed" style={{ color: "var(--forest-1)" }}>
              At <strong>SmartAI Labs</strong>, we believe technology should feel simple, useful, and genuinely helpful — not complicated or overwhelming.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              We started with a clear idea: most businesses don't need more tools — they need better, smarter solutions that actually solve real problems. That's why we focus on AI-powered systems, modern websites, and automation that is practical, efficient, and easy to use.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                { t: "Clarity first", d: "We don't overcomplicate. Every feature, every line of code has a purpose." },
                { t: "Long-term value", d: "We build things that grow with you, not quick fixes." },
                { t: "Constant evolution", d: "We stay ahead of technology so you don't have to." },
              ].map((v) => (
                <li key={v.t} className="flex gap-4">
                  <span className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs" style={{ background: "var(--forest-1)", color: "var(--lime)" }}>✓</span>
                  <div>
                    <div className="font-serif text-xl" style={{ color: "var(--forest-1)" }}>{v.t}</div>
                    <div className="text-sm text-muted-foreground">{v.d}</div>
                  </div>
                </li>
              ))}
            </ul>
            <a href="#contact" className="pill-btn mt-8" style={{ background: "var(--forest-1)", color: "var(--lime)" }}>Work With Us →</a>
          </div>
        </div>
        <div className="grid gap-4 md:col-span-5">
          <div className="rounded-3xl p-8" style={{ background: "var(--forest-1)", color: "var(--lime)" }}>
            <div className="text-xs uppercase tracking-[0.25em]" style={{ opacity: 0.6 }}>Studio</div>
            <div className="mt-3 font-serif text-4xl">Peshawar, Pakistan</div>
            <div className="mt-2 text-sm" style={{ opacity: 0.75 }}>AI & Automation Experts — Working Globally.</div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-3xl p-6" style={{ background: "color-mix(in oklab, var(--lime) 35%, var(--cream))", color: "var(--forest-1)" }}>
              <div className="font-serif text-4xl">3<span className="italic">+</span></div>
              <div className="mt-1 text-xs uppercase tracking-widest">Years crafting</div>
            </div>
            <div className="rounded-3xl p-6" style={{ background: "color-mix(in oklab, var(--lime) 35%, var(--cream))", color: "var(--forest-1)" }}>
              <div className="font-serif text-4xl">12<span className="italic">+</span></div>
              <div className="mt-1 text-xs uppercase tracking-widest">Countries</div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ---------------- TEAM ---------------- */
function Team() {
  return (
    <Section id="team" eyebrow="The People" title={<>Meet our <em className="italic" style={{ color: "var(--forest-1)" }}>team</em>.</>} kicker="The minds behind every smart system we build.">
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {team.map((m, i) => (
          <motion.div
            key={m.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="relative overflow-hidden rounded-3xl p-8"
            style={{ background: i === 1 ? "var(--forest-1)" : "color-mix(in oklab, var(--lime) 35%, var(--cream))", color: i === 1 ? "var(--lime)" : "var(--forest-1)", border: "1px solid color-mix(in oklab, var(--forest-1) 12%, transparent)" }}
          >
            <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 6, repeat: Infinity, delay: i * 0.4 }} className="blob mx-auto grid h-28 w-28 place-items-center font-serif text-5xl italic" style={{ background: i === 1 ? "var(--lime)" : "var(--forest-1)", color: i === 1 ? "var(--forest-1)" : "var(--lime)" }}>
              {m.i}
            </motion.div>
            <div className="mt-6 text-center">
              <div className="font-serif text-3xl">{m.name}</div>
              <div className="mt-1 text-xs uppercase tracking-[0.2em]" style={{ opacity: 0.7 }}>{m.role}</div>
              <p className="mt-4 text-sm leading-relaxed" style={{ opacity: 0.8 }}>{m.bio}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- FAQ ---------------- */
function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Section id="faq" eyebrow="FAQ" title={<>Common <em className="italic" style={{ color: "var(--forest-1)" }}>questions</em>.</>} kicker="Everything you need to know before starting your project.">
      <div className="mx-auto max-w-3xl space-y-3">
        {faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <motion.div
              key={f.q}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              className="overflow-hidden rounded-3xl"
              style={{ background: isOpen ? "var(--forest-1)" : "color-mix(in oklab, var(--lime) 30%, var(--cream))", color: isOpen ? "var(--lime)" : "var(--forest-1)", border: "1px solid color-mix(in oklab, var(--forest-1) 12%, transparent)" }}
            >
              <button onClick={() => setOpen(isOpen ? null : i)} className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left">
                <span className="font-serif text-xl md:text-2xl">{f.q}</span>
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-lg transition-transform" style={{ background: isOpen ? "var(--lime)" : "var(--forest-1)", color: isOpen ? "var(--forest-1)" : "var(--lime)", transform: isOpen ? "rotate(45deg)" : "none" }}>+</span>
              </button>
              {isOpen && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} transition={{ duration: 0.3 }} className="px-6 pb-6 text-sm leading-relaxed" style={{ opacity: 0.85 }}>
                  {f.a}
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}

/* ---------------- CONTACT ---------------- */
function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-7xl px-5 py-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative overflow-hidden rounded-4xl grain"
        style={{ background: "linear-gradient(160deg, var(--forest-1) 0%, var(--forest-deep) 100%)", boxShadow: "0 40px 120px -40px color-mix(in oklab, var(--forest-1) 80%, transparent)" }}
      >
        <motion.div animate={{ y: [0, -22, 0], rotate: [0, 8, 0] }} transition={{ duration: 9, repeat: Infinity }} className="absolute -left-14 top-10 h-56 w-56 blob" style={{ background: "var(--lime)", opacity: 0.35 }} />
        <motion.div animate={{ y: [0, 24, 0], rotate: [0, -6, 0] }} transition={{ duration: 11, repeat: Infinity }} className="absolute -right-16 -bottom-20 h-72 w-72 blob" style={{ background: "var(--lime)", opacity: 0.25 }} />
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }} className="absolute right-24 top-16 h-24 w-24 rounded-full border border-dashed" style={{ borderColor: "color-mix(in oklab, var(--lime) 60%, transparent)" }} />

        <div className="relative grid gap-12 p-8 md:grid-cols-[1.05fr_1fr] md:gap-16 md:p-16">
          <div>
            <span className="chip" style={{ background: "color-mix(in oklab, var(--lime) 20%, transparent)", color: "var(--lime)", borderColor: "color-mix(in oklab, var(--lime) 30%, transparent)" }}>
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: "var(--lime)" }} /> Get In Touch
            </span>
            <h2 className="mt-6 font-serif text-5xl leading-[0.95] md:text-[5rem]" style={{ color: "var(--linen)" }}>
              Let's build <br />
              <em className="italic" style={{ color: "var(--lime)" }}>something smart.</em>
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed" style={{ color: "color-mix(in oklab, var(--linen) 82%, transparent)" }}>
              Drop us an inquiry and let's start planning your next project.
            </p>

            <div className="mt-10 space-y-4">
              <div className="rounded-2xl p-4" style={{ background: "color-mix(in oklab, var(--linen) 8%, transparent)", border: "1px solid color-mix(in oklab, var(--lime) 18%, transparent)" }}>
                <div className="text-[11px] uppercase tracking-widest" style={{ color: "color-mix(in oklab, var(--lime) 75%, transparent)" }}>Email</div>
                <a href="mailto:info@smartailabs.site" className="mt-1 flex items-center gap-3 font-serif text-xl" style={{ color: "var(--linen)" }}>
                  <MailIcon className="h-5 w-5" />
                  info@smartailabs.site
                </a>
              </div>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="block rounded-2xl p-4 transition-transform hover:-translate-y-0.5" style={{ background: "color-mix(in oklab, var(--linen) 8%, transparent)", border: "1px solid color-mix(in oklab, var(--lime) 18%, transparent)" }}>
                <div className="text-[11px] uppercase tracking-widest" style={{ color: "color-mix(in oklab, var(--lime) 75%, transparent)" }}>WhatsApp</div>
                <div className="mt-1 flex items-center gap-3 font-serif text-xl" style={{ color: "var(--linen)" }}>
                  <span className="grid h-8 w-8 place-items-center rounded-full" style={{ background: "#25D366" }}>
                    <WhatsAppIcon className="h-5 w-5 text-white" />
                  </span>
                  Chat with us on WhatsApp
                </div>
              </a>
              <div className="rounded-2xl p-4" style={{ background: "color-mix(in oklab, var(--linen) 8%, transparent)", border: "1px solid color-mix(in oklab, var(--lime) 18%, transparent)" }}>
                <div className="text-[11px] uppercase tracking-widest" style={{ color: "color-mix(in oklab, var(--lime) 75%, transparent)" }}>Location</div>
                <div className="mt-1 font-serif text-xl" style={{ color: "var(--linen)" }}>Peshawar, KPK, Pakistan</div>
              </div>
              <div className="rounded-2xl p-4" style={{ background: "color-mix(in oklab, var(--linen) 8%, transparent)", border: "1px solid color-mix(in oklab, var(--lime) 18%, transparent)" }}>
                <div className="text-[11px] uppercase tracking-widest" style={{ color: "color-mix(in oklab, var(--lime) 75%, transparent)" }}>Response Time</div>
                <div className="mt-1 font-serif text-xl" style={{ color: "var(--linen)" }}>● Online Now — Usually within 1 hour</div>
              </div>
            </div>

            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="pill-btn mt-8 inline-flex items-center gap-2" style={{ background: "var(--lime)", color: "var(--forest-1)" }}>
              <WhatsAppIcon className="h-5 w-5" />
              Chat on WhatsApp Now →
            </a>
          </div>

          <div className="relative rounded-3xl p-6 md:p-8" style={{ background: "color-mix(in oklab, var(--linen) 8%, transparent)", border: "1px solid color-mix(in oklab, var(--lime) 25%, transparent)", backdropFilter: "blur(20px)" }}>
            <div className="text-xs uppercase tracking-[0.2em]" style={{ color: "color-mix(in oklab, var(--lime) 90%, transparent)" }}>Send a Message · replies on WhatsApp</div>
            <form
              className="mt-5 space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                const f = e.currentTarget as HTMLFormElement;
                const val = (id: string) => (f.elements.namedItem(id) as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | null)?.value || "";
                const msg = `Hi SmartAI Labs 👋\n\nI'd like to start a conversation.\n\n• Name: ${val("name")}\n• Email: ${val("email")}\n• Service: ${val("service")}\n• Budget: ${val("budget")}\n\nProject details:\n${val("idea")}\n\nLooking forward to your reply!`;
                window.open(waLink(msg), "_blank");
              }}
            >
              <Field id="name" label="Your Name *" placeholder="Muhammad Ali" />
              <Field id="email" label="Email Address *" type="email" placeholder="you@company.com" />
              <SelectField id="service" label="Service Needed *" options={["Select a service...", "AI Agents & Automation", "App Development", "Web Development", "UI/UX Design", "Graphic Designing", "SEO & ASO"]} />
              <SelectField id="budget" label="Budget Range" options={["Select budget...", "PKR 15k – 50k", "PKR 50k – 150k", "PKR 150k – 500k", "PKR 500k+"]} />
              <div>
                <label htmlFor="idea" className="text-[11px] uppercase tracking-widest" style={{ color: "color-mix(in oklab, var(--lime) 75%, transparent)" }}>Project Details *</label>
                <textarea id="idea" name="idea" rows={4} placeholder="Tell us about your project idea, goals, and any specific requirements..." className="mt-1.5 w-full resize-none rounded-2xl px-4 py-3 text-sm outline-none" style={{ background: "color-mix(in oklab, var(--linen) 10%, transparent)", border: "1px solid color-mix(in oklab, var(--lime) 22%, transparent)", color: "var(--linen)" }} />
              </div>
              <button type="submit" className="pill-btn mt-2 w-full justify-center" style={{ background: "var(--lime)", color: "var(--forest-1)" }}>
                Send via WhatsApp →
              </button>
              <p className="text-center text-[11px]" style={{ color: "color-mix(in oklab, var(--lime) 60%, transparent)" }}>
                Opens WhatsApp with your message pre-filled · replies within a few hours
              </p>
            </form>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function Field({ id, label, type = "text", placeholder }: { id: string; label: string; type?: string; placeholder?: string }) {
  return (
    <div>
      <label htmlFor={id} className="text-[11px] uppercase tracking-widest" style={{ color: "color-mix(in oklab, var(--lime) 75%, transparent)" }}>{label}</label>
      <input id={id} name={id} type={type} placeholder={placeholder} className="mt-1.5 w-full rounded-2xl px-4 py-3 text-sm outline-none" style={{ background: "color-mix(in oklab, var(--linen) 10%, transparent)", border: "1px solid color-mix(in oklab, var(--lime) 22%, transparent)", color: "var(--linen)" }} />
    </div>
  );
}

function SelectField({ id, label, options }: { id: string; label: string; options: string[] }) {
  return (
    <div>
      <label htmlFor={id} className="text-[11px] uppercase tracking-widest" style={{ color: "color-mix(in oklab, var(--lime) 75%, transparent)" }}>{label}</label>
      <select id={id} name={id} className="mt-1.5 w-full rounded-2xl px-4 py-3 text-sm outline-none" style={{ background: "color-mix(in oklab, var(--linen) 10%, transparent)", border: "1px solid color-mix(in oklab, var(--lime) 22%, transparent)", color: "var(--linen)" }}>
        {options.map((o) => <option key={o} value={o} style={{ background: "var(--forest-1)", color: "var(--lime)" }}>{o}</option>)}
      </select>
    </div>
  );
}

/* ---------------- FOOTER ---------------- */
function Footer() {
  const cols = [
    { title: "Services", links: [
      { label: "AI Agents", href: "#services" },
      { label: "Web Development", href: "#services" },
      { label: "App Development", href: "#services" },
      { label: "UI/UX Design", href: "#services" },
      { label: "SEO & ASO", href: "#services" },
    ] },
    { title: "Company", links: [
      { label: "About Us", href: "#about" },
      { label: "Portfolio", href: "#work" },
      { label: "Team", href: "#team" },
      { label: "Testimonials", href: "#top" },
      { label: "FAQ", href: "#faq" },
    ] },
    { title: "Legal", links: [
      { label: "Privacy Policy", to: "/privacy-policy" as const },
      { label: "Terms & Conditions", to: "/terms-conditions" as const },
      { label: "Contact", href: "#contact" },
    ] },
  ];
  const social = [
    { name: "Instagram", href: "#" },
    { name: "LinkedIn", href: "#" },
    { name: "Dribbble", href: "#" },
    { name: "X / Twitter", href: "#" },
  ];

  return (
    <footer className="relative mt-10">
      <div className="mx-auto max-w-7xl px-5">
        <div className="relative overflow-hidden rounded-t-4xl px-8 py-14 md:px-14 md:py-16" style={{ background: "linear-gradient(180deg, var(--forest-1) 0%, var(--forest-deep) 100%)", color: "var(--lime)" }}>
          <div className="pointer-events-none absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap font-serif italic leading-none opacity-[0.1]" style={{ color: "var(--lime)", fontSize: "clamp(6rem, 22vw, 20rem)" }}>
            SmartAI Labs
          </div>

          <div className="relative grid gap-12 md:grid-cols-[1.3fr_2fr]">
            <div>
              <a href="#top" className="flex items-center gap-2">
                <img src={brandLogo} alt="SmartAI Labs" width={40} height={40} className="h-10 w-10 rounded-full object-cover ring-2" style={{ boxShadow: "0 0 0 2px var(--lime)" }} />
                <span className="font-serif text-2xl" style={{ color: "var(--lime)" }}>
                  Smart<em className="not-italic italic">AI</em> Labs
                </span>
              </a>
              <p className="mt-5 max-w-sm text-sm leading-relaxed" style={{ color: "color-mix(in oklab, var(--lime) 75%, transparent)" }}>
                We craft intelligent, deeply integrated digital ecosystems designed to accelerate your growth. Based in Pakistan, building for the world.
              </p>
              <div className="mt-6 flex gap-2">
                <a href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="grid h-10 w-10 place-items-center rounded-full transition-transform hover:scale-110" style={{ background: "#25D366", color: "white" }}>
                  <WhatsAppIcon className="h-5 w-5" />
                </a>
                <a href="mailto:info@smartailabs.site" aria-label="Email" className="grid h-10 w-10 place-items-center rounded-full transition-transform hover:scale-110" style={{ background: "color-mix(in oklab, var(--lime) 20%, transparent)", color: "var(--lime)" }}>
                  <MailIcon className="h-5 w-5" />
                </a>
              </div>
              <div className="mt-6 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs" style={{ background: "color-mix(in oklab, var(--lime) 12%, transparent)", color: "var(--lime)" }}>
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75" style={{ background: "var(--lime)" }} />
                  <span className="relative inline-flex h-2 w-2 rounded-full" style={{ background: "var(--lime)" }} />
                </span>
                Available · 2 slots in Q3
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 md:grid-cols-3">
              {cols.map((c) => (
                <div key={c.title}>
                  <div className="text-[11px] uppercase tracking-[0.2em]" style={{ color: "color-mix(in oklab, var(--lime) 65%, transparent)" }}>{c.title}</div>
                  <ul className="mt-4 space-y-2.5 text-sm">
                    {c.links.map((l) => (
                      <li key={l.label}>
                        {"to" in l ? (
                          <Link to={l.to} className="transition-opacity hover:opacity-70" style={{ color: "var(--lime)" }}>{l.label}</Link>
                        ) : (
                          <a href={l.href} className="transition-opacity hover:opacity-70" style={{ color: "var(--lime)" }}>{l.label}</a>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mt-14 flex flex-col items-start justify-between gap-6 border-t pt-6 md:flex-row md:items-center" style={{ borderColor: "color-mix(in oklab, var(--lime) 15%, transparent)" }}>
            <div className="text-xs" style={{ color: "color-mix(in oklab, var(--lime) 70%, transparent)" }}>
              © {new Date().getFullYear()} SmartAI Labs. All rights reserved.
            </div>
            <div className="flex flex-wrap gap-2">
              {social.map((s) => (
                <a key={s.name} href={s.href} className="rounded-full px-3.5 py-1.5 text-xs transition-colors" style={{ border: "1px solid color-mix(in oklab, var(--lime) 25%, transparent)", color: "var(--lime)" }}>
                  {s.name}
                </a>
              ))}
            </div>
            <div className="flex gap-4 text-xs" style={{ color: "color-mix(in oklab, var(--lime) 70%, transparent)" }}>
              <Link to="/privacy-policy" className="hover:opacity-70">Privacy</Link>
              <Link to="/terms-conditions" className="hover:opacity-70">Terms</Link>
              <a href="#contact" className="hover:opacity-70">Contact</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ---------------- SECTION SHELL ---------------- */
function Section({ id, eyebrow, title, kicker, children }: { id?: string; eyebrow: string; title: ReactNode; kicker?: string; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-7xl px-5 py-20 md:py-28">
      <div className="mb-10 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="chip">{eyebrow}</span>
          <h2 className="mt-4 max-w-3xl font-serif text-5xl leading-[0.95] md:text-6xl" style={{ color: "var(--forest-1)" }}>{title}</h2>
        </div>
        {kicker && <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">{kicker}</p>}
      </div>
      {children}
    </section>
  );
}
