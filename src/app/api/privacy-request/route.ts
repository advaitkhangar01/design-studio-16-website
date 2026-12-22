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
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const requestType =
      typeof body.requestType === "string" ? body.requestType.trim() : "";
    const relationship =
      typeof body.relationship === "string" ? body.relationship.trim() : "";
    const details = typeof body.details === "string" ? body.details.trim() : "";
    const processingConsent = body.processingConsent === true;
    const noticeVersion =
      typeof body.noticeVersion === "string"
        ? body.noticeVersion.trim().slice(0, 32)
        : "2026-12-22";
    const honeypot =
      typeof body.companyWebsite === "string" ? body.companyWebsite.trim() : "";

    if (honeypot.length > 0) {
      return NextResponse.json(
        { ok: false, error: "Invalid submission." },
        { status: 400 }
      );
    }

    if (name.length < 2 || name.length > 120) {
      return NextResponse.json(
        { ok: false, error: "Please provide a valid full name." },
        { status: 400 }
      );
    }

    if (!email.includes("@") || email.length < 5 || email.length > 160) {
      return NextResponse.json(
        { ok: false, error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (!requestType || requestType.length > 120) {
      return NextResponse.json(
        { ok: false, error: "Please select a valid request category." },
        { status: 400 }
      );
    }

    if (details.length < 15 || details.length > 4000) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please describe your request (15–4000 characters).",
        },
        { status: 400 }
      );
    }

    if (!processingConsent) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Explicit consent to process this privacy request is required.",
        },
        { status: 400 }
      );
    }

    const referenceId = `DS16-PR-${crypto
      .randomBytes(3)
      .toString("hex")
      .toUpperCase()}`;
    const receivedAt = new Date().toISOString();

    const record = {
      referenceId,
      receivedAt,
      name,
      email,
      phone,
      relationship: relationship.slice(0, 80),
      requestType,
      details,
      processingConsent: true,
      noticeVersion,
      status: "received",
    };

    const logDir = path.resolve(process.cwd(), ".enquiries");
    await fs.mkdir(logDir, { recursive: true });
    await fs.appendFile(
      path.join(logDir, "privacy-requests.ndjson"),
      JSON.stringify(record) + "\n",
      "utf-8"
    );

    return NextResponse.json(
      { ok: true, referenceId, receivedAt },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to process your request. Please try again or email us directly.",
      },
      { status: 400 }
    );
  }
}
