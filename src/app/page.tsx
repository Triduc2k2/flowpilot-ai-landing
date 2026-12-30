import LeadForm from "@/components/LeadForm";

const WORKFLOWS = [
  {
    badge: "Most Popular",
    title: "AI Lead Qualification",
    description:
      "Capture every inquiry from your website, score it with GPT-4o-mini, log to Google Sheets, send a tailored email reply, and ping Telegram for Hot leads.",
    flow: ["Form", "AI", "Sheets", "Telegram"],
  },
  {
    badge: "Scheduled",
    title: "Daily AI News Digest",
    description:
      "Automatically fetch RSS feeds or competitor blogs every morning, summarize the top 5 stories under 300 words, and post a crisp briefing to Telegram or Slack.",
    flow: ["8 AM Cron", "RSS", "AI Summary", "Telegram"],
  },
  {
    badge: "Custom Build",
    title: "Custom API & Webhooks",
    description:
      "Connect CRMs, forms, Notion, Airtable, Gmail, and internal tools with resilient n8n or Make.com automations built for fast, zero-maintenance execution.",
    flow: ["Webhook", "Transform", "API Sync", "Alerts"],
  },
];

const METRICS = [
  { value: "48h", label: "Typical turnaround for MVP workflows" },
  { value: "<10s", label: "Automated AI lead response speed" },
  { value: "24/7", label: "Hands-off execution with logging" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100">
      {/* Navbar */}
      <header className="sticky top-0 z-30 border-b border-zinc-800/80 bg-[#09090b]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#" className="flex items-center gap-2.5 font-semibold tracking-tight">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/15 text-sm font-bold text-emerald-400 ring-1 ring-emerald-500/30">
              FP
            </span>
            <span className="text-zinc-100">FlowPilot AI</span>
          </a>

          <nav className="hidden items-center gap-7 text-sm text-zinc-400 sm:flex">
            <a href="#workflows" className="transition hover:text-zinc-100">
              Workflows
            </a>
            <a href="#demo-form" className="transition hover:text-zinc-100">
              Live Demo
            </a>
          </nav>

          <a
            href="#demo-form"
            className="rounded-lg bg-emerald-500 px-4 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-emerald-400 sm:text-sm"
          >
            Try Live Demo
          </a>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-zinc-900">
          <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.16),transparent_65%)]" />
          <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                n8n • Make.com • OpenAI API • Next.js
              </div>

              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl leading-[1.1]">
                Automate Your Busywork in{" "}
                <span className="text-emerald-400">48 Hours</span>
              </h1>

              <p className="mt-6 text-base text-zinc-400 sm:text-lg leading-relaxed">
                We build reliable AI-powered workflows and high-converting landing pages
                wired directly into your CRM, Google Sheets, Gmail, and Telegram — so
                your operations run 24/7 without manual copy-pasting.
              </p>

              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href="#demo-form"
                  className="inline-flex w-full items-center justify-center rounded-xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-400 sm:w-auto"
                >
                  Test the Live Automation Form →
                </a>
                <a
                  href="#workflows"
                  className="inline-flex w-full items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900/70 px-6 py-3 text-sm font-medium text-zinc-200 transition hover:border-zinc-700 hover:bg-zinc-900 sm:w-auto"
                >
                  Explore Workflows
                </a>
              </div>
            </div>

            <div className="mx-auto mt-16 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">
              {METRICS.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-5 text-center"
                >
                  <p className="text-2xl font-bold text-white sm:text-3xl">
                    {item.value}
                  </p>
                  <p className="mt-1 text-xs text-zinc-400">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Workflow Showcase */}
        <section id="workflows" className="mx-auto max-w-6xl px-6 py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
              Proven Blueprints
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Workflows built for real ROI
            </h2>
            <p className="mt-3 text-zinc-400">
              Clean, well-documented automations designed to be handed off cleanly
              and expanded as your team grows.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {WORKFLOWS.map((wf) => (
              <article
                key={wf.title}
                className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 transition hover:border-emerald-500/40"
              >
                <div>
                  <span className="inline-block rounded-full border border-zinc-700 bg-zinc-800/80 px-2.5 py-0.5 text-[11px] font-medium text-zinc-300">
                    {wf.badge}
                  </span>
                  <h3 className="mt-4 text-xl font-semibold text-white">
                    {wf.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                    {wf.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-1.5 border-t border-zinc-800/80 pt-4 font-mono text-[11px] text-emerald-300">
                  {wf.flow.map((step, index) => (
                    <span key={step} className="inline-flex items-center gap-1.5">
                      <span className="rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5">
                        {step}
                      </span>
                      {index < wf.flow.length - 1 && (
                        <span className="text-zinc-600">→</span>
                      )}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Live Interactive Form */}
        <section
          id="demo-form"
          className="border-t border-zinc-900 bg-zinc-950/60 py-20"
        >
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
                Interactive Demo
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Test the AI Lead Pipeline
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
                Submit this form to see our lead-qualification workflow in action.
                When connected to n8n via <code className="font-mono text-emerald-300">N8N_WEBHOOK_URL</code>,
                it triggers real OpenAI scoring, Google Sheets logging, Gmail
                auto-reply, and Telegram Hot-Lead alerts.
              </p>

              <ul className="mt-6 space-y-3 text-sm text-zinc-300">
                <li className="flex items-start gap-2.5">
                  <span className="mt-0.5 text-emerald-400">✓</span>
                  Instant Hot / Warm / Cold lead qualification preview
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-0.5 text-emerald-400">✓</span>
                  Graceful demo fallback when no webhook URL is configured
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-0.5 text-emerald-400">✓</span>
                  Built with Next.js App Router, TypeScript &amp; Tailwind CSS
                </li>
              </ul>
            </div>

            <div className="lg:col-span-7">
              <LeadForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-900 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 text-xs text-zinc-500 sm:flex-row">
          <p>FlowPilot AI — Portfolio Demo (Next.js + n8n Webhook)</p>
          <p>Ready for Vercel deployment</p>
        </div>
      </footer>
    </div>
  );
}
