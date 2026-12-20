import { useMemo, useState, type FormEvent } from "react";
import { Check, Clipboard, FileText } from "lucide-react";
import { buttonClasses } from "@/components/brand";
import {
  CONTACT_EMAIL,
  ENQUIRY_NOTE_LIMIT,
  ENQUIRY_NOTE_WARNING,
  enquiryEmailLinks,
  limitEnquiryNote,
} from "@/lib/contact";

const inputClass = "mt-2 min-h-12 w-full rounded-xl border bg-card px-4 text-sm";

export function EnquiryForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    degree: "MBA",
    service: "Free consultation",
    note: "",
  });
  const [prepared, setPrepared] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState("");
  const brief = useMemo(
    () =>
      `NailAdmits enquiry\n\nName: ${form.name}\nEmail: ${form.email}\nTarget degree: ${form.degree}\nService: ${form.service}\n\nContext and goals:\n${form.note || "I would like to discuss my admissions goals."}`,
    [form],
  );
  const emailLinks = enquiryEmailLinks(form.service, form.degree, brief);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPrepared(true);
    setCopied(false);
  }

  async function copyBrief() {
    try {
      await navigator.clipboard.writeText(brief);
      setCopied(true);
      setCopyError("");
    } catch {
      setCopyError("Could not copy. Please select and copy the brief above.");
    }
  }

  return (
    <div className="rounded-3xl border bg-card p-6 shadow-editorial sm:p-9">
      {!prepared ? (
        <form onSubmit={submit}>
          <div className="flex items-center gap-3">
            <FileText className="size-6 text-coral" />
            <h2 className="font-display text-4xl">Prepare your enquiry</h2>
          </div>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            Create a concise brief you can copy into your preferred email or messaging app. Your
            details stay in this browser until you choose to email them.
          </p>
          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            <label className="text-sm font-bold">
              Your name
              <input
                required
                className={inputClass}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your full name"
              />
            </label>
            <label className="text-sm font-bold">
              Email address
              <input
                required
                type="email"
                className={inputClass}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
              />
            </label>
            <label className="text-sm font-bold">
              Target degree
              <select
                className={inputClass}
                value={form.degree}
                onChange={(e) => setForm({ ...form, degree: e.target.value })}
              >
                <option>MBA</option>
                <option>MiM</option>
                <option>Other</option>
                <option>Not decided yet</option>
              </select>
            </label>
            <label className="text-sm font-bold">
              I’m interested in
              <select
                className={inputClass}
                value={form.service}
                onChange={(e) => setForm({ ...form, service: e.target.value })}
              >
                <option>Free consultation</option>
                <option>Application prep — 1 school ($199)</option>
                <option>Application prep — 3 schools ($349)</option>
                <option>Application prep — 5 schools ($549)</option>
                <option>Interview prep — first mock ($99)</option>
                <option>Interview prep — additional mocks ($79 each)</option>
                <option>Free profile discussion</option>
              </select>
            </label>
            <label className="text-sm font-bold sm:col-span-2">
              What would you like help with?
              <textarea
                required
                rows={5}
                maxLength={ENQUIRY_NOTE_LIMIT}
                aria-label="What would you like help with?"
                aria-describedby="enquiry-note-count"
                className={`${inputClass} resize-y py-3`}
                value={form.note}
                onChange={(e) => setForm({ ...form, note: limitEnquiryNote(e.target.value) })}
                placeholder="Target schools, application timeline, current GMAT/GRE, and the challenge you want to solve…"
              />
              <span
                id="enquiry-note-count"
                className={`mt-1 block text-right text-xs font-normal ${form.note.length >= ENQUIRY_NOTE_WARNING ? "text-coral" : "text-muted-foreground"}`}
              >
                {form.note.length} / {ENQUIRY_NOTE_LIMIT}
              </span>
            </label>
          </div>
          <button type="submit" className={`${buttonClasses.primary} mt-7 w-full`}>
            Create my enquiry brief
          </button>
        </form>
      ) : (
        <div className="animate-rise">
          <span className="grid size-12 place-items-center rounded-full bg-lime">
            <Check className="size-6" />
          </span>
          <h2 className="mt-5 font-display text-4xl">Your brief is ready.</h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            Your brief is ready. Send it to us by email, or copy it and share it your way. Nothing
            is sent until you press send in your email app.
          </p>
          <textarea
            aria-label="Prepared enquiry brief"
            readOnly
            value={brief}
            rows={11}
            className="mt-6 w-full resize-none rounded-xl border bg-muted/50 p-4 font-mono text-xs leading-5"
          />
          <div className="mt-5 flex flex-wrap gap-3">
            <a href={emailLinks.mailto} className={buttonClasses.primary}>
              Email this enquiry
            </a>
            <button type="button" onClick={copyBrief} className={buttonClasses.outline}>
              {copied ? <Check className="size-4" /> : <Clipboard className="size-4" />}
              {copied ? "Copied" : "Copy enquiry"}
            </button>
            <button
              type="button"
              onClick={() => {
                setForm((current) => ({ ...current, note: limitEnquiryNote(current.note) }));
                setPrepared(false);
                setCopyError("");
              }}
              className={buttonClasses.outline}
            >
              Edit details
            </button>
          </div>
          {copyError && (
            <p role="status" className="mt-3 text-xs text-muted-foreground">
              {copyError}
            </p>
          )}
          <a
            href={emailLinks.gmail}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block min-h-11 py-3 text-sm font-bold underline underline-offset-4"
          >
            Open in Gmail instead
          </a>
          <p className="mt-2 text-xs leading-5 text-muted-foreground">
            Prefer to write it yourself? Email us at{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="break-all underline underline-offset-4">
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>
      )}
    </div>
  );
}
