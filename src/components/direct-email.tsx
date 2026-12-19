import { useEffect, useRef, useState } from "react";
import { CONTACT_EMAIL } from "@/lib/contact";

export function DirectEmail() {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current !== null) clearTimeout(timer.current);
    },
    [],
  );

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setError("");
      setCopied(true);
      if (timer.current !== null) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      setError("Could not copy. Please select and copy the email address.");
    }
  }

  return (
    <div className="mb-8 rounded-2xl border bg-card p-5">
      <h2 className="font-display text-3xl">Email us directly</h2>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="break-all text-sm font-bold underline underline-offset-4"
        >
          {CONTACT_EMAIL}
        </a>
        <button
          type="button"
          onClick={copyEmail}
          className="min-h-11 rounded-full border px-4 py-2 text-xs font-bold"
          aria-live="polite"
        >
          {copied ? "Copied" : "Copy email"}
        </button>
      </div>
      {error && (
        <p role="status" className="mt-2 text-xs text-muted-foreground">
          {error}
        </p>
      )}
    </div>
  );
}
