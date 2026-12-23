"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { STUDIO_INFO } from "@/data/studio";
import { LEGAL_META } from "@/data/legal";
import { trackEvent } from "@/lib/analytics";

interface EnquiryFormProps {
  compact?: boolean;
  defaultProjectType?: string;
}

const PROJECT_TYPES = [
  "Architectural Planning & Design",
  "Residential Bungalow",
  "Commercial / Mixed-Use",
  "Interior Design",
  "Urban Design / Public Space",
  "Layout Development",
  "Sanction & Approvals",
  "3D Visualization",
  "Other",
];

export function EnquiryForm({
  compact = false,
  defaultProjectType = "",
}: EnquiryFormProps) {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [projectType, setProjectType] = useState(defaultProjectType);
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [marketingConsent, setMarketingConsent] = useState(false);
  const [websiteField, setWebsiteField] = useState("");
  const [started, setStarted] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successInfo, setSuccessInfo] = useState<{
    referenceId: string;
    deliveredVia: string;
  } | null>(null);

  const handleFirstFocus = () => {
    if (!started) {
      setStarted(true);
      trackEvent("enquiry_start");
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessInfo(null);

    if (name.trim().length < 2) {
      setErrorMessage("Please enter your full name.");
      return;
    }
    if (contact.trim().length < 5) {
      setErrorMessage("Please provide a valid phone number or email address.");
      return;
    }
    if (!projectType) {
      setErrorMessage("Please select a project type.");
      return;
    }
    if (description.trim().length < 10) {
      setErrorMessage("Please share a brief description of your project (at least 10 characters).");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          contact: contact.trim(),
          projectType,
          location: location.trim(),
          description: description.trim(),
          marketingConsent,
          privacyNoticeVersion: LEGAL_META.lastUpdatedIso,
          companyWebsite: websiteField,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.ok) {
        setErrorMessage(
          data.error ||
            "Your enquiry could not be submitted right now. Please contact us directly via email or phone."
        );
        return;
      }

      trackEvent("enquiry_submit", projectType);
      setSuccessInfo({
        referenceId: data.referenceId,
        deliveredVia: data.deliveredVia,
      });
      setName("");
      setContact("");
      setProjectType(defaultProjectType);
      setLocation("");
      setDescription("");
      setMarketingConsent(false);
    } catch {
      setErrorMessage(
        "Network error while submitting your enquiry. Please try again or reach us via phone or WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      onFocus={handleFirstFocus}
      noValidate
      className="space-y-5"
    >
      {/* Honeypot field for spam protection */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="companyWebsite">Leave this blank</label>
        <input
          id="companyWebsite"
          name="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={websiteField}
          onChange={(e) => setWebsiteField(e.target.value)}
        />
      </div>

      <div className={`grid grid-cols-1 gap-5 ${compact ? "sm:grid-cols-2" : "md:grid-cols-2"}`}>
        <div>
          <label
            htmlFor="enquiry-name"
            className="font-mono mb-2 block text-xs uppercase tracking-[0.1em] text-[#242424]"
          >
            Your Name *
          </label>
          <input
            id="enquiry-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
            className="min-h-[44px] w-full border border-[#B9B5AF] bg-[#FFFFFF] px-4 py-3 text-base text-[#0B0B0D] placeholder:text-[#77736E] focus:border-[#DF6A34] focus:outline-none sm:text-sm"
          />
        </div>

        <div>
          <label
            htmlFor="enquiry-contact"
            className="font-mono mb-2 block text-xs uppercase tracking-[0.1em] text-[#242424]"
          >
            Phone or Email *
          </label>
          <input
            id="enquiry-contact"
            name="contact"
            type="text"
            required
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder="+91 ... or email@domain.com"
            className="min-h-[44px] w-full border border-[#B9B5AF] bg-[#FFFFFF] px-4 py-3 text-base text-[#0B0B0D] placeholder:text-[#77736E] focus:border-[#DF6A34] focus:outline-none sm:text-sm"
          />
        </div>
      </div>

      <div className={`grid grid-cols-1 gap-5 ${compact ? "sm:grid-cols-2" : "md:grid-cols-2"}`}>
        <div>
          <label
            htmlFor="enquiry-type"
            className="font-mono mb-2 block text-xs uppercase tracking-[0.1em] text-[#242424]"
          >
            Project Type *
          </label>
          <select
            id="enquiry-type"
            name="projectType"
            required
            value={projectType}
            onChange={(e) => setProjectType(e.target.value)}
            className="min-h-[44px] w-full border border-[#B9B5AF] bg-[#FFFFFF] px-4 py-3 text-base text-[#0B0B0D] focus:border-[#DF6A34] focus:outline-none sm:text-sm"
          >
            <option value="">Select service or typology</option>
            {PROJECT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="enquiry-location"
            className="font-mono mb-2 block text-xs uppercase tracking-[0.1em] text-[#242424]"
          >
            Project Location
          </label>
          <input
            id="enquiry-location"
            name="location"
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="City or neighbourhood (e.g., Nagpur)"
            className="min-h-[44px] w-full border border-[#B9B5AF] bg-[#FFFFFF] px-4 py-3 text-base text-[#0B0B0D] placeholder:text-[#77736E] focus:border-[#DF6A34] focus:outline-none sm:text-sm"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="enquiry-description"
          className="font-mono mb-2 block text-xs uppercase tracking-[0.1em] text-[#242424]"
        >
          Brief Project Description *
        </label>
        <textarea
          id="enquiry-description"
          name="description"
          rows={compact ? 3 : 4}
          required
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Site status, approximate scale, and what you would like to discuss."
          className="w-full border border-[#B9B5AF] bg-[#FFFFFF] px-4 py-3 text-base text-[#0B0B0D] placeholder:text-[#77736E] focus:border-[#DF6A34] focus:outline-none sm:text-sm"
        />
      </div>

      <div className="space-y-3 border-t border-[#B9B5AF]/60 pt-4 text-xs leading-relaxed text-[#77736E]">
        <p>
          <strong className="text-[#0B0B0D]">Privacy Notice:</strong> Details
          entered above are collected solely to review and respond to your
          project enquiry. Please do not submit sensitive personal data (such as
          passwords, financial credentials, or government ID numbers). See our{" "}
          <Link
            href="/privacy-policy"
            className="text-[#0B0B0D] underline underline-offset-4 hover:text-[#DF6A34]"
          >
            Privacy Policy
          </Link>{" "}
          and{" "}
          <Link
            href="/data-protection-and-grievance-redressal"
            className="text-[#0B0B0D] underline underline-offset-4 hover:text-[#DF6A34]"
          >
            Data Protection &amp; Grievance Redressal
          </Link>
          .
        </p>

        <label className="flex cursor-pointer items-start gap-2.5 text-[#242424]">
          <input
            type="checkbox"
            checked={marketingConsent}
            onChange={(e) => setMarketingConsent(e.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 accent-[#DF6A34]"
          />
          <span>
            <em>(Optional)</em> I would like to receive occasional studio
            updates, portfolio announcements, or architectural articles from{" "}
            {STUDIO_INFO.brandName}. You may withdraw this consent at any time.
          </span>
        </label>
      </div>

      {errorMessage && (
        <div
          role="alert"
          className="border border-[#DF6A34] bg-[#FFFFFF] px-4 py-3 text-sm text-[#0B0B0D]"
        >
          {errorMessage}
        </div>
      )}

      {successInfo && (
        <div
          role="status"
          className="border border-[#0B0B0D] bg-[#FFFFFF] px-4 py-4 text-sm text-[#0B0B0D]"
        >
          <p className="font-semibold">
            Enquiry received — Reference {successInfo.referenceId}
          </p>
          <p className="mt-1 text-[#77736E]">
            Thank you. Your project enquiry has been logged ({successInfo.deliveredVia}) for{" "}
            {STUDIO_INFO.principalNameShort}. For immediate assistance, call{" "}
            <a href={STUDIO_INFO.phoneHref} className="underline">
              {STUDIO_INFO.phoneDisplay}
            </a>
            .
          </p>
        </div>
      )}

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-[46px] w-full items-center justify-center bg-[#0B0B0D] px-7 py-3.5 text-sm font-semibold tracking-[0.03em] text-[#FFFFFF] transition-colors duration-200 hover:bg-[#DF6A34] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {submitting ? "Sending Enquiry..." : "Submit Project Enquiry"}
        </button>
        <span className="text-xs text-[#77736E]">
          Direct email:{" "}
          <a
            href={`mailto:${STUDIO_INFO.email}`}
            className="break-all text-[#0B0B0D] underline underline-offset-4 hover:text-[#DF6A34]"
          >
            {STUDIO_INFO.email}
          </a>
        </span>
      </div>
    </form>
  );
}
