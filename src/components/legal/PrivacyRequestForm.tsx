"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { STUDIO_INFO } from "@/data/studio";
import { LEGAL_META } from "@/data/legal";

const REQUEST_TYPES = [
  "Access / Summary of Personal Data",
  "Correction or Updating of Personal Data",
  "Erasure / Deletion of Personal Data",
  "Withdrawal of Consent",
  "Nomination of Authorised Representative (DPDP s. 14)",
  "Privacy Complaint / Grievance",
  "Other Data Protection Enquiry",
];

export function PrivacyRequestForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [requestType, setRequestType] = useState("");
  const [relationship, setRelationship] = useState("Website Visitor / Enquirer");
  const [details, setDetails] = useState("");
  const [processingConsent, setProcessingConsent] = useState(false);
  const [companyWebsite, setCompanyWebsite] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successInfo, setSuccessInfo] = useState<{
    referenceId: string;
    receivedAt: string;
  } | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessInfo(null);

    if (name.trim().length < 2) {
      setErrorMessage("Please enter your full name.");
      return;
    }
    if (!email.trim().includes("@") || email.trim().length < 5) {
      setErrorMessage("Please provide a valid email address for our response.");
      return;
    }
    if (!requestType) {
      setErrorMessage("Please select the type of privacy or grievance request.");
      return;
    }
    if (details.trim().length < 15) {
      setErrorMessage(
        "Please describe your request or concern (at least 15 characters)."
      );
      return;
    }
    if (!processingConsent) {
      setErrorMessage(
        "Please confirm consent to process the information submitted in this form solely to handle your request."
      );
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/privacy-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          requestType,
          relationship,
          details: details.trim(),
          processingConsent: true,
          noticeVersion: LEGAL_META.lastUpdatedIso,
          companyWebsite,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.ok) {
        setErrorMessage(
          data.error ||
            "Your request could not be submitted. Please email us directly."
        );
        return;
      }

      setSuccessInfo({
        referenceId: data.referenceId,
        receivedAt: data.receivedAt,
      });
      setName("");
      setEmail("");
      setPhone("");
      setRequestType("");
      setDetails("");
      setProcessingConsent(false);
    } catch {
      setErrorMessage(
        "Network error while submitting your request. Please try again or email us directly."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="ds16-glass-panel ds16-corner-ticks my-6 space-y-5 p-6 sm:p-7 print:hidden"
    >
      <div className="border-b border-[#B9B5AF]/60 pb-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#DF6A34]">
          Standalone Privacy Notice &amp; Request Form
        </p>
        <p className="mt-2 text-xs leading-relaxed text-[#242424]">
          <strong>Purpose:</strong> Personal details entered below are collected
          solely to verify your identity, respond to your data protection
          request or grievance, and maintain an audit record of compliance
          actions. For details, see our{" "}
          <Link
            href="/privacy-policy"
            className="text-[#0B0B0D] underline underline-offset-4 hover:text-[#DF6A34]"
          >
            Privacy Policy
          </Link>
          .
        </p>
      </div>

      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="pr-companyWebsite">Leave blank</label>
        <input
          id="pr-companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={companyWebsite}
          onChange={(e) => setCompanyWebsite(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="pr-name"
            className="font-mono mb-1.5 block text-[11px] uppercase tracking-[0.1em] text-[#242424]"
          >
            Full Name *
          </label>
          <input
            id="pr-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="min-h-[44px] w-full border border-[#B9B5AF] bg-[#FFFFFF] px-3.5 py-2.5 text-base text-[#0B0B0D] placeholder:text-[#77736E] focus:border-[#DF6A34] focus:outline-none sm:text-sm"
          />
        </div>

        <div>
          <label
            htmlFor="pr-email"
            className="font-mono mb-1.5 block text-[11px] uppercase tracking-[0.1em] text-[#242424]"
          >
            Email Address *
          </label>
          <input
            id="pr-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@domain.com"
            className="min-h-[44px] w-full border border-[#B9B5AF] bg-[#FFFFFF] px-3.5 py-2.5 text-base text-[#0B0B0D] placeholder:text-[#77736E] focus:border-[#DF6A34] focus:outline-none sm:text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="pr-phone"
            className="font-mono mb-1.5 block text-[11px] uppercase tracking-[0.1em] text-[#242424]"
          >
            Phone (Optional)
          </label>
          <input
            id="pr-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 ..."
            className="min-h-[44px] w-full border border-[#B9B5AF] bg-[#FFFFFF] px-3.5 py-2.5 text-base text-[#0B0B0D] placeholder:text-[#77736E] focus:border-[#DF6A34] focus:outline-none sm:text-sm"
          />
        </div>

        <div>
          <label
            htmlFor="pr-relationship"
            className="font-mono mb-1.5 block text-[11px] uppercase tracking-[0.1em] text-[#242424]"
          >
            Relationship With Studio
          </label>
          <select
            id="pr-relationship"
            value={relationship}
            onChange={(e) => setRelationship(e.target.value)}
            className="min-h-[44px] w-full border border-[#B9B5AF] bg-[#FFFFFF] px-3.5 py-2.5 text-base text-[#0B0B0D] focus:border-[#DF6A34] focus:outline-none sm:text-sm"
          >
            <option value="Website Visitor / Enquirer">
              Website Visitor / Enquirer
            </option>
            <option value="Existing / Former Client">
              Existing / Former Client
            </option>
            <option value="Consultant / Vendor">Consultant / Vendor</option>
            <option value="Authorised Representative">
              Authorised Representative
            </option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="pr-type"
          className="font-mono mb-1.5 block text-[11px] uppercase tracking-[0.1em] text-[#242424]"
        >
          Request / Grievance Type *
        </label>
        <select
          id="pr-type"
          required
          value={requestType}
          onChange={(e) => setRequestType(e.target.value)}
          className="min-h-[44px] w-full border border-[#B9B5AF] bg-[#FFFFFF] px-3.5 py-2.5 text-base text-[#0B0B0D] focus:border-[#DF6A34] focus:outline-none sm:text-sm"
        >
          <option value="">Select request category</option>
          {REQUEST_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="pr-details"
          className="font-mono mb-1.5 block text-[11px] uppercase tracking-[0.1em] text-[#242424]"
        >
          Request Details &amp; Reference ID (If Any) *
        </label>
        <textarea
          id="pr-details"
          rows={4}
          required
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder="Please describe the specific personal data, enquiry reference ID (e.g., DS16-XXXXXX), consent withdrawal request, or privacy concern."
          className="w-full border border-[#B9B5AF] bg-[#FFFFFF] px-3.5 py-2.5 text-base text-[#0B0B0D] placeholder:text-[#77736E] focus:border-[#DF6A34] focus:outline-none sm:text-sm"
        />
      </div>

      <label className="flex cursor-pointer items-start gap-3 border border-[#B9B5AF]/70 bg-[#FFFFFF] p-3.5 text-xs leading-relaxed text-[#242424]">
        <input
          type="checkbox"
          checked={processingConsent}
          onChange={(e) => setProcessingConsent(e.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 accent-[#DF6A34]"
        />
        <span>
          I request {STUDIO_INFO.brandName} to process the personal information
          submitted in this form solely to verify my identity, address this data
          protection request or grievance, and maintain necessary compliance
          records. I understand I may withdraw consent where applicable. *
        </span>
      </label>

      {errorMessage && (
        <div
          role="alert"
          className="border border-[#DF6A34] bg-[#FFFFFF] px-4 py-3 text-xs text-[#0B0B0D]"
        >
          {errorMessage}
        </div>
      )}

      {successInfo && (
        <div
          role="status"
          className="border border-[#0B0B0D] bg-[#FFFFFF] px-4 py-4 text-xs text-[#0B0B0D]"
        >
          <p className="font-semibold">
            Privacy Request Logged — Reference {successInfo.referenceId}
          </p>
          <p className="mt-1 text-[#77736E]">
            Received on {new Date(successInfo.receivedAt).toLocaleString("en-IN")}.
            Please retain this reference number for follow-up communication with{" "}
            <a href={`mailto:${STUDIO_INFO.email}`} className="underline">
              {STUDIO_INFO.email}
            </a>
            .
          </p>
        </div>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
        <button
          type="submit"
          disabled={submitting}
          className="min-h-[46px] w-full bg-[#0B0B0D] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#FFFFFF] transition-colors hover:bg-[#DF6A34] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {submitting ? "Submitting Request..." : "Submit Privacy Request"}
        </button>
        <span className="text-xs text-[#77736E]">
          You may also email{" "}
          <a
            href={`mailto:${STUDIO_INFO.email}`}
            className="text-[#0B0B0D] underline underline-offset-4 hover:text-[#DF6A34]"
          >
            {STUDIO_INFO.email}
          </a>
        </span>
      </div>
    </form>
  );
}
