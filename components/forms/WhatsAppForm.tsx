"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { CheckCircle2, MessageCircle, Lock } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { contact } from "@/lib/content";
import { formsContent } from "@/lib/formsContent";
import { formRules, validate, makeRef, type ErrorCode, type FormId, type Values } from "@/lib/forms";

export type Labeler = {
  title: string;
  label: (key: string) => string;
  display?: (key: string, value: Values[string]) => string | null;
};

function buildMessage(form: FormId, values: Values, ref: string, l: Labeler, refLabel: string) {
  const lines = [`*${l.title}*`, `${refLabel}: ${ref}`, ""];
  for (const r of formRules[form]) {
    if (r.kind === "bool") continue;
    const v = values[r.key];
    const shown = l.display?.(r.key, v) ?? (Array.isArray(v) ? v.join(", ") : v == null ? "" : String(v));
    if (shown) lines.push(`*${l.label(r.key)}:* ${shown}`);
  }
  return lines.join("\n");
}

/**
 * Validates the form, then opens WhatsApp with all details pre-filled
 * so the user only has to press send.
 */
export default function WhatsAppForm({
  form,
  labeler,
  children,
  footer,
}: {
  form: FormId;
  labeler: Labeler;
  children: (errors: Record<string, string>) => ReactNode;
  footer?: ReactNode;
}) {
  const { lang } = useLang();
  const f = formsContent[lang].common;
  const ref = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Record<string, ErrorCode>>({});
  const [done, setDone] = useState<{ ref: string; url: string } | null>(null);

  const errorText = Object.fromEntries(Object.entries(errors).map(([k, c]) => [k, f.errors[c]]));

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (String(fd.get("website") ?? "")) return; // honeypot

    const { values, errors } = validate(form, (k) => fd.getAll(k).map(String));
    setErrors(errors);
    const first = Object.keys(errors)[0];
    if (first) {
      const el = ref.current?.querySelector<HTMLElement>(`#${first}, [name="${first}"]`);
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
      el?.focus({ preventScroll: true });
      return;
    }

    const refNo = makeRef(form);
    const text = buildMessage(form, values, refNo, labeler, f.refLabel);
    const url = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`;
    const win = window.open(url, "_blank", "noopener");
    if (!win) window.location.href = url;
    setDone({ ref: refNo, url });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (done) {
    return (
      <div className="rounded-2xl bg-white p-6 text-center shadow-lg ring-1 ring-gray-100 sm:p-10">
        <CheckCircle2 className="mx-auto h-14 w-14 text-brand" aria-hidden />
        <h2 className="mt-4 text-2xl font-bold text-brand-dark">{f.successTitle}</h2>
        <p className="mt-4 text-sm text-gray-500">{f.refLabel}</p>
        <p className="ltr mt-1 text-2xl font-bold tracking-wider text-gold">{done.ref}</p>
        <p className="mx-auto mt-4 max-w-md text-gray-600">{f.successNote}</p>
        <p className="mt-6 text-sm text-gray-500">{f.notOpened}</p>
        <div className="mt-3 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <a
            href={done.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-md bg-[#25D366] px-6 py-3 font-semibold text-white hover:brightness-105"
          >
            <MessageCircle className="h-5 w-5" aria-hidden /> {f.openAgain}
          </a>
          <button
            onClick={() => {
              setDone(null);
              setErrors({});
            }}
            className="rounded-md border border-gray-200 px-6 py-3 font-semibold text-gray-700 hover:border-brand hover:text-brand"
          >
            {f.another}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      ref={ref}
      onSubmit={submit}
      noValidate
      className="space-y-6 rounded-2xl bg-white p-5 shadow-lg ring-1 ring-gray-100 sm:p-8"
    >
      {/* Honeypot field, hidden from people */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      {children(errorText)}

      {Object.keys(errors).length > 0 && (
        <p role="alert" className="rounded-md bg-red-50 p-3 text-sm text-red-700">
          {f.errors.fix}
        </p>
      )}

      {footer}

      <div>
        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-md bg-[#25D366] px-6 py-3.5 text-lg font-semibold text-white shadow hover:brightness-105"
        >
          <MessageCircle className="h-5 w-5" aria-hidden />
          {f.submit}
        </button>
        <p className="mt-2 text-center text-xs text-gray-500">{f.whatsappNote}</p>
        <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-gray-400">
          <Lock className="h-3.5 w-3.5" aria-hidden /> {f.privacy}
        </p>
      </div>
    </form>
  );
}
