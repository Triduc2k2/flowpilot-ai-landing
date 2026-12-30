import { NextResponse } from "next/server";

type LeadPayload = {
  name: string;
  email: string;
  company?: string;
  budget?: string;
  message: string;
};

type Qualification = {
  score: "Hot" | "Warm" | "Cold";
  summary: string;
  reply_email: string;
};

function buildSimulatedQualification(lead: LeadPayload): Qualification {
  const budget = lead.budget ?? "";
  const lowerMessage = lead.message.toLowerCase();
  const isUrgent =
    lowerMessage.includes("urgent") ||
    lowerMessage.includes("asap") ||
    lowerMessage.includes("this week") ||
    lowerMessage.includes("immediately");

  let score: Qualification["score"] = "Warm";
  if (
    budget.includes("$1,000") ||
    budget.includes("$3,000+") ||
    isUrgent
  ) {
    score = "Hot";
  } else if (budget.includes("<$500") && lead.message.trim().length < 25) {
    score = "Cold";
  }

  const companyText = lead.company?.trim() ? ` from ${lead.company.trim()}` : "";
  const summary = `${lead.name}${companyText} requested workflow automation (${budget || "budget unspecified"}).`;
  const reply_email = `Hi ${lead.name}, thanks for reaching out! We reviewed your automation request${companyText} and can map out a working n8n/Make prototype within 48 hours. Would you like to share one example of your current manual process so we can propose the exact workflow?`;

  return { score, summary, reply_email };
}

export async function POST(request: Request) {
  let body: Partial<LeadPayload>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const company = typeof body.company === "string" ? body.company.trim() : "";
  const budget = typeof body.budget === "string" ? body.budget.trim() : "$500–$1,000";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || !email || !message) {
    return NextResponse.json(
      { ok: false, error: "Name, email, and project details are required." },
      { status: 400 }
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  const payload: LeadPayload = { name, email, company, budget, message };
  const webhookUrl = process.env.N8N_WEBHOOK_URL?.trim();

  if (webhookUrl) {
    try {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...payload,
          source: "flowpilot-demo-landing",
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        return NextResponse.json(
          {
            ok: false,
            error: `Upstream n8n webhook returned status ${response.status}.`,
          },
          { status: 502 }
        );
      }

      const qualification = buildSimulatedQualification(payload);
      return NextResponse.json({
        ok: true,
        mode: "live",
        message: "Sent to live n8n workflow. Check your email for an instant AI reply.",
        qualification,
      });
    } catch {
      return NextResponse.json(
        {
          ok: false,
          error: "Could not reach the configured n8n webhook URL.",
        },
        { status: 502 }
      );
    }
  }

  // Graceful demo mode when N8N_WEBHOOK_URL is not configured
  await new Promise((resolve) => setTimeout(resolve, 650));
  const qualification = buildSimulatedQualification(payload);

  return NextResponse.json({
    ok: true,
    mode: "demo",
    message:
      "Demo mode: AI qualification preview generated. Set N8N_WEBHOOK_URL to trigger your live n8n workflow.",
    qualification,
  });
}
