"use client";

import { useState, type FormEvent } from "react";

type LeadResponse = {
  ok: boolean;
  mode?: "live" | "demo";
  message?: string;
  error?: string;
  qualification?: {
    score: "Hot" | "Warm" | "Cold";
    summary: string;
    reply_email: string;
  };
};

const BUDGET_OPTIONS = ["<$500", "$500–$1,000", "$1,000–$3,000", "$3,000+"];

export default function LeadForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [budget, setBudget] = useState("$1,000–$3,000");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<LeadResponse | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, company, budget, message }),
      });

      const data: LeadResponse = await res.json();
      setResult(data);

      if (data.ok) {
        setName("");
        setEmail("");
        setCompany("");
        setMessage("");
      }
    } catch {
      setResult({
        ok: false,
        error: "Network error. Please try again in a moment.",
      });
    } finally {
      setLoading(false);
    }
  }

  const scoreStyles: Record<"Hot" | "Warm" | "Cold", string> = {
    Hot: "border-emerald-500/40 bg-emerald-500/15 text-emerald-300",
    Warm: "border-amber-500/40 bg-amber-500/15 text-amber-300",
    Cold: "border-sky-500/40 bg-sky-500/15 text-sky-300",
  };

  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6 sm:p-8 shadow-2xl shadow-black/40">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="lead-name"
              className="mb-1.5 block text-sm font-medium text-zinc-300"
            >
              Name <span className="text-emerald-400">*</span>
            </label>
            <input
              id="lead-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Alex Nguyen"
              className="w-full rounded-xl border border-zinc-700/80 bg-zinc-950/90 px-4 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
            />
          </div>

          <div>
            <label
              htmlFor="lead-email"
              className="mb-1.5 block text-sm font-medium text-zinc-300"
            >
              Work Email <span className="text-emerald-400">*</span>
            </label>
            <input
              id="lead-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="alex@company.com"
              className="w-full rounded-xl border border-zinc-700/80 bg-zinc-950/90 px-4 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="lead-company"
              className="mb-1.5 block text-sm font-medium text-zinc-300"
            >
              Company
            </label>
            <input
              id="lead-company"
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Acme Studio"
              className="w-full rounded-xl border border-zinc-700/80 bg-zinc-950/90 px-4 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
            />
          </div>

          <div>
            <label
              htmlFor="lead-budget"
              className="mb-1.5 block text-sm font-medium text-zinc-300"
            >
              Estimated Budget
            </label>
            <select
              id="lead-budget"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="w-full rounded-xl border border-zinc-700/80 bg-zinc-950/90 px-4 py-2.5 text-sm text-zinc-100 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
            >
              {BUDGET_OPTIONS.map((option) => (
                <option key={option} value={option} className="bg-zinc-950">
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="lead-message"
            className="mb-1.5 block text-sm font-medium text-zinc-300"
          >
            Project Details <span className="text-emerald-400">*</span>
          </label>
          <textarea
            id="lead-message"
            required
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us what repetitive workflow you want to automate (e.g., form → AI summary → Google Sheets → Telegram alert)..."
            className="w-full resize-none rounded-xl border border-zinc-700/80 bg-zinc-950/90 px-4 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-zinc-950/30 border-t-zinc-950" />
              Running AI Qualification...
            </>
          ) : (
            "Send & Trigger AI Workflow →"
          )}
        </button>
      </form>

      {result && !result.ok && (
        <div className="mt-5 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
          {result.error || "Something went wrong. Please try again."}
        </div>
      )}

      {result && result.ok && result.qualification && (
        <div className="mt-6 space-y-4 rounded-xl border border-emerald-500/30 bg-zinc-950/90 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-semibold text-emerald-400">
              {result.mode === "live"
                ? "✓ Sent to live n8n workflow"
                : "✓ Demo Mode — AI Preview Ready"}
            </p>
            <span
              className={`rounded-full border px-3 py-0.5 text-xs font-semibold ${
                scoreStyles[result.qualification.score]
              }`}
            >
              Lead Score: {result.qualification.score}
            </span>
          </div>

          <p className="text-xs text-zinc-400">{result.message}</p>

          <div className="space-y-3 border-t border-zinc-800 pt-3 text-sm">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                AI Summary
              </p>
              <p className="mt-1 text-zinc-200">{result.qualification.summary}</p>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                Generated Auto-Reply Email
              </p>
              <p className="mt-1 rounded-lg border border-zinc-800 bg-zinc-900/70 p-3 text-zinc-300 leading-relaxed">
                {result.qualification.reply_email}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
