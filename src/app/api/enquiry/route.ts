import { NextRequest, NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 5;
const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (ipHits.get(ip) ?? []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS
  );
  if (recent.length >= RATE_LIMIT_MAX) {
    ipHits.set(ip, recent);
    return true;
  }
  recent.push(now);
  ipHits.set(ip, recent);
  return false;
}

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          ok: false,
          error: "Too many requests. Please wait a minute before trying again.",
        },
        { status: 429 }
      );
    }

    const body = await request.json();
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const contact = typeof body.contact === "string" ? body.contact.trim() : "";
    const projectType =
      typeof body.projectType === "string" ? body.projectType.trim() : "";
    const location =
      typeof body.location === "string" ? body.location.trim() : "";
    const description =
      typeof body.description === "string" ? body.description.trim() : "";
    const honeypot =
      typeof body.companyWebsite === "string" ? body.companyWebsite.trim() : "";
    const marketingConsent = body.marketingConsent === true;
    const privacyNoticeVersion =
      typeof body.privacyNoticeVersion === "string"
        ? body.privacyNoticeVersion.trim().slice(0, 32)
        : undefined;

    if (honeypot.length > 0) {
      return NextResponse.json(
        { ok: false, error: "Invalid submission." },
        { status: 400 }
      );
    }

    if (name.length < 2 || name.length > 120) {
      return NextResponse.json(
        { ok: false, error: "Please provide a valid name (2–120 characters)." },
        { status: 400 }
      );
    }

    if (contact.length < 5 || contact.length > 160) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please provide a valid phone number or email address.",
        },
        { status: 400 }
      );
    }

    if (!projectType || projectType.length > 100) {
      return NextResponse.json(
        { ok: false, error: "Please select a project type." },
        { status: 400 }
      );
    }

    if (description.length < 10 || description.length > 3000) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please provide a project description (10–3000 characters).",
        },
        { status: 400 }
      );
    }

    const referenceId = `DS16-${crypto
      .randomBytes(3)
      .toString("hex")
      .toUpperCase()}`;

    const record = {
      referenceId,
      receivedAt: new Date().toISOString(),
      name,
      contact,
      projectType,
      location,
      description,
      marketingConsent,
      privacyNoticeVersion: privacyNoticeVersion ?? "2026-12-22",
    };

    const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL;
    let deliveredVia = "studio-log";

    if (webhookUrl) {
      const upstream = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
      });
      if (!upstream.ok) {
        return NextResponse.json(
          {
            ok: false,
            error:
              "Upstream enquiry delivery failed. Please contact +91 89567 72051 or ddesignstudio.16@gmail.com.",
          },
          { status: 502 }
        );
      }
      deliveredVia = "webhook+studio-log";
    }

    const logDir = path.resolve(process.cwd(), ".enquiries");
    await fs.mkdir(logDir, { recursive: true });
    await fs.appendFile(
      path.join(logDir, "enquiries.ndjson"),
      JSON.stringify(record) + "\n",
      "utf-8"
    );

    return NextResponse.json(
      { ok: true, referenceId, deliveredVia },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to process your enquiry. Please try again.",
      },
      { status: 400 }
    );
  }
}
