// Form definitions + validation. Forms are sent to the trust on WhatsApp (no database yet).

export type FormId = "member" | "help" | "donation";

type Kind = "text" | "longtext" | "cnic" | "phone" | "email" | "number" | "date" | "enum" | "enumList" | "bool";

export type Rule = {
  key: string;
  kind: Kind;
  required?: boolean;
  options?: readonly string[];
  max?: number; // max length for text / max value for number
};

export type ErrorCode = "required" | "cnic" | "phone" | "email" | "number" | "declare";

export const HELP_TYPES = ["ration", "medical", "education", "marriage", "emergency", "other"] as const;
export const INTERESTS = ["ration", "medical", "education", "events", "fundraising", "media"] as const;
export const DONATION_TYPES = ["zakat", "sadqa", "atiya"] as const;
export const METHODS = ["bank", "jazzcash", "easypaisa", "cash"] as const;

export const formRules: Record<FormId, Rule[]> = {
  member: [
    { key: "join_as", kind: "enum", required: true, options: ["member", "volunteer"] },
    { key: "full_name", kind: "text", required: true, max: 100 },
    { key: "father_name", kind: "text", required: true, max: 100 },
    { key: "cnic", kind: "cnic", required: true },
    { key: "phone", kind: "phone", required: true },
    { key: "whatsapp", kind: "phone" },
    { key: "email", kind: "email" },
    { key: "gender", kind: "enum", required: true, options: ["male", "female"] },
    { key: "dob", kind: "date" },
    { key: "occupation", kind: "text", max: 100 },
    { key: "area", kind: "text", required: true, max: 100 },
    { key: "address", kind: "text", required: true, max: 300 },
    { key: "interests", kind: "enumList", options: INTERESTS },
    { key: "message", kind: "longtext", max: 1000 },
  ],
  help: [
    { key: "help_type", kind: "enum", required: true, options: HELP_TYPES },
    { key: "full_name", kind: "text", required: true, max: 100 },
    { key: "father_name", kind: "text", required: true, max: 100 },
    { key: "cnic", kind: "cnic", required: true },
    { key: "phone", kind: "phone", required: true },
    { key: "area", kind: "text", required: true, max: 100 },
    { key: "address", kind: "text", required: true, max: 300 },
    { key: "family_members", kind: "number", required: true, max: 50 },
    { key: "monthly_income", kind: "number", max: 10_000_000 },
    { key: "amount_needed", kind: "number", max: 100_000_000 },
    { key: "description", kind: "longtext", required: true, max: 1000 },
    { key: "declare", kind: "bool", required: true },
  ],
  donation: [
    { key: "donor_name", kind: "text", required: true, max: 100 },
    { key: "phone", kind: "phone", required: true },
    { key: "email", kind: "email" },
    { key: "amount", kind: "number", required: true, max: 1_000_000_000 },
    { key: "donation_type", kind: "enum", required: true, options: DONATION_TYPES },
    { key: "method", kind: "enum", required: true, options: METHODS },
    { key: "transaction_id", kind: "text", max: 100 },
    { key: "message", kind: "longtext", max: 1000 },
  ],
};

export type Values = Record<string, string | string[] | number | boolean | null>;

const digits = (s: string) => s.replace(/\D/g, "");

export function normalizePhone(v: string): string | null {
  let d = digits(v);
  if (d.startsWith("0092")) d = d.slice(4);
  else if (d.startsWith("92")) d = d.slice(2);
  else if (d.startsWith("0")) d = d.slice(1);
  return /^3\d{9}$/.test(d) ? `0${d.slice(0, 3)}-${d.slice(3)}` : null;
}

export function normalizeCnic(v: string): string | null {
  const d = digits(v);
  return d.length === 13 ? `${d.slice(0, 5)}-${d.slice(5, 12)}-${d.slice(12)}` : null;
}

/** Validates raw input. `get` returns all values submitted for a key. */
export function validate(form: FormId, get: (key: string) => string[]) {
  const values: Values = {};
  const errors: Record<string, ErrorCode> = {};

  for (const r of formRules[form]) {
    const all = get(r.key).map((s) => s.trim()).filter(Boolean);
    const raw = all[0] ?? "";

    if (r.kind === "bool") {
      const on = raw === "on" || raw === "true";
      if (r.required && !on) errors[r.key] = r.key === "declare" ? "declare" : "required";
      values[r.key] = on;
      continue;
    }
    if (r.kind === "enumList") {
      values[r.key] = all.filter((v) => r.options!.includes(v));
      continue;
    }
    if (!raw) {
      if (r.required) errors[r.key] = "required";
      values[r.key] = null;
      continue;
    }

    switch (r.kind) {
      case "cnic": {
        const n = normalizeCnic(raw);
        if (!n) errors[r.key] = "cnic";
        values[r.key] = n ?? raw;
        break;
      }
      case "phone": {
        const n = normalizePhone(raw);
        if (!n) errors[r.key] = "phone";
        values[r.key] = n ?? raw;
        break;
      }
      case "email":
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw) || raw.length > 200) errors[r.key] = "email";
        values[r.key] = raw.toLowerCase();
        break;
      case "number": {
        const n = Number(digits(raw));
        if (!/^[\d,\s]+$/.test(raw) || !Number.isFinite(n) || (r.max !== undefined && n > r.max)) errors[r.key] = "number";
        values[r.key] = n;
        break;
      }
      case "date":
        if (!/^\d{4}-\d{2}-\d{2}$/.test(raw)) errors[r.key] = "required";
        values[r.key] = raw;
        break;
      case "enum":
        if (!r.options!.includes(raw)) errors[r.key] = "required";
        values[r.key] = raw;
        break;
      default:
        values[r.key] = raw.slice(0, r.max ?? 500);
    }
  }
  return { values, errors };
}

export function makeRef(form: FormId) {
  const prefix = { member: "M", help: "H", donation: "D" }[form];
  const d = new Date();
  const ymd = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `LWF-${prefix}-${ymd}-${rand}`;
}
