"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";

interface FormState {
  name: string;
  email: string;
  phone: string;
  message: string;
  company: string; // honeypot
}

const INITIAL_STATE: FormState = {
  name: "",
  email: "",
  phone: "",
  message: "",
  company: "",
};

export function ContactForm() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch("/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setStatus("error");
        setFeedback(
          data.error || "Something went wrong while sending your message. Please try again."
        );
        return;
      }

      setStatus("success");
      setFeedback("Message received! Thank you for reaching out — I will get back to you soon.");
      setForm(INITIAL_STATE);
    } catch {
      setStatus("error");
      setFeedback("Network error while submitting the form. Please try again shortly.");
    }
  };

  const inputBaseClass =
    "w-full rounded-md border border-[#5409DA]/15 bg-[#FAF8FC] px-3.5 py-2.5 font-body text-sm text-light-on-surface placeholder-light-on-surface-muted/70 transition-colors focus:border-[#5409DA] focus:bg-white focus:outline-none dark:border-white/10 dark:bg-dark-surface-secondary dark:text-white dark:placeholder-dark-on-surface-muted/60 dark:focus:border-[#C4B5FD] dark:focus:bg-dark-surface";

  return (
    <div className="rounded-lg border border-black/[0.06] bg-white p-5 shadow-xs sm:p-7 dark:border-white/10 dark:bg-dark-surface-elevated">
      <div className="mb-5 flex items-center justify-between gap-3 border-b border-black/[0.06] pb-3.5 dark:border-white/10">
        <div>
          <h3 className="font-headline text-lg font-semibold text-light-on-surface dark:text-white">
            Send a Message
          </h3>
          <p className="font-body text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
            Share a few details about your project or inquiry.
          </p>
        </div>
        <span className="shrink-0 rounded-md bg-[#FFF4E6] px-2.5 py-1 font-label text-[11px] font-semibold text-[#B45309] dark:bg-[#2A1F14] dark:text-[#FBBF24]">
          Direct Reply
        </span>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {/* Honeypot field hidden from screen readers and keyboard users */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="contact-company">Company</label>
          <input
            id="contact-company"
            type="text"
            name="company"
            tabIndex={-1}
            autoComplete="off"
            value={form.company}
            onChange={(e) => setForm((prev) => ({ ...prev, company: e.target.value }))}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="contact-name"
              className="font-label text-xs font-medium text-light-on-surface dark:text-dark-on-surface"
            >
              Name <span className="text-[#D97706]">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              minLength={2}
              maxLength={120}
              placeholder="Your full name"
              value={form.name}
              onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
              className={inputBaseClass}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="contact-email"
              className="font-label text-xs font-medium text-light-on-surface dark:text-dark-on-surface"
            >
              Email <span className="text-[#D97706]">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              maxLength={160}
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
              className={inputBaseClass}
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <label
              htmlFor="contact-phone"
              className="font-label text-xs font-medium text-light-on-surface dark:text-dark-on-surface"
            >
              Phone Number
            </label>
            <span className="font-label text-[11px] text-light-on-surface-muted dark:text-dark-on-surface-muted">
              Optional
            </span>
          </div>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            maxLength={40}
            placeholder="+91 98765 43210"
            value={form.phone}
            onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
            className={inputBaseClass}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="contact-message"
            className="font-label text-xs font-medium text-light-on-surface dark:text-dark-on-surface"
          >
            Message <span className="text-[#D97706]">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={4}
            minLength={5}
            maxLength={3000}
            placeholder="Tell me about your project, timeline, or question..."
            value={form.message}
            onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
            className={`${inputBaseClass} resize-y`}
          />
        </div>

        {status === "success" && (
          <div
            role="status"
            className="flex items-start gap-2.5 rounded-md border border-[#5409DA]/20 bg-[#F4F0FA] px-3.5 py-2.5 font-body text-xs text-[#5409DA] dark:border-[#C4B5FD]/25 dark:bg-[#201836] dark:text-[#C4B5FD]"
          >
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{feedback}</span>
          </div>
        )}

        {status === "error" && (
          <div
            role="alert"
            className="rounded-md border border-[#D97706]/30 bg-[#FFF4E6] px-3.5 py-2.5 font-body text-xs text-[#B45309] dark:border-[#FBBF24]/30 dark:bg-[#2A1F14] dark:text-[#FBBF24]"
          >
            {feedback}
          </div>
        )}

        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#5409DA] px-6 font-label text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#4307B0] disabled:cursor-not-allowed disabled:opacity-65 dark:bg-[#C4B5FD] dark:text-[#0D0A16] dark:hover:bg-[#DDD6FE]"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Send Message</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
