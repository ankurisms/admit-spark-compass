import { useMemo, useState, type FormEvent } from "react";
import { Check, Clipboard, FileText } from "lucide-react";
import { buttonClasses } from "@/components/brand";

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
  const brief = useMemo(
    () =>
      `NailAdmits enquiry\n\nName: ${form.name}\nEmail: ${form.email}\nTarget degree: ${form.degree}\nService: ${form.service}\n\nContext and goals:\n${form.note || "I would like to discuss my admissions goals."}`,
    [form],
  );

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPrepared(true);
    setCopied(false);
  }

  async function copyBrief() {
    await navigator.clipboard.writeText(brief);
    setCopied(true);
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
            details stay in this browser.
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
                className={`${inputClass} resize-y py-3`}
                value={form.note}
                onChange={(e) => setForm({ ...form, note: e.target.value })}
                placeholder="Target schools, application timeline, current GMAT/GRE, and the challenge you want to solve…"
              />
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
            Nothing has been sent. Copy this summary and share it through your preferred channel.
          </p>
          <textarea
            aria-label="Prepared enquiry brief"
            readOnly
            value={brief}
            rows={11}
            className="mt-6 w-full resize-none rounded-xl border bg-muted/50 p-4 font-mono text-xs leading-5"
          />
          <div className="mt-5 flex flex-wrap gap-3">
            <button type="button" onClick={copyBrief} className={buttonClasses.primary}>
              {copied ? <Check className="size-4" /> : <Clipboard className="size-4" />}
              {copied ? "Copied" : "Copy enquiry"}
            </button>
            <button
              type="button"
              onClick={() => setPrepared(false)}
              className={buttonClasses.outline}
            >
              Edit details
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
