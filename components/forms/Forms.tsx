"use client";

import { FileText } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { formsContent } from "@/lib/formsContent";
import { HELP_TYPES, INTERESTS, DONATION_TYPES, METHODS, type Values } from "@/lib/forms";
import WhatsAppForm, { type Labeler } from "./WhatsAppForm";
import { Field, TextInput, TextArea, Select, ChoiceCards, CheckboxGroup } from "./Fields";

function useForms() {
  const { t, lang } = useLang();
  return { t, lang, fc: formsContent[lang] };
}

const Section = ({ children }: { children: React.ReactNode }) => (
  <div className="grid gap-5 sm:grid-cols-2">{children}</div>
);

function Hint({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex gap-3 rounded-lg bg-gold-light p-4 text-sm text-gray-700 ring-1 ring-gold/30">
      <FileText className="h-5 w-5 shrink-0 text-gold" aria-hidden />
      <p>{children}</p>
    </div>
  );
}

/* ---------------- Membership ---------------- */

export function MembershipForm() {
  const { fc, lang } = useForms();
  const c = fc.common;
  const m = fc.membership;
  const F = c.fields;

  const labels: Record<string, string> = {
    join_as: m.typeLabel,
    full_name: F.fullName,
    father_name: F.fatherName,
    cnic: F.cnic,
    phone: F.phone,
    whatsapp: F.whatsapp,
    email: F.email,
    gender: F.gender,
    dob: F.dob,
    occupation: F.occupation,
    area: F.area,
    address: F.address,
    interests: m.interestsLabel,
    message: m.messageLabel,
  };
  const labeler: Labeler = {
    title: `Lasi Welfare — ${m.title}`,
    label: (k) => labels[k] ?? k,
    display: (k, v: Values[string]) => {
      if (k === "join_as" && typeof v === "string") return m.types[v as "member"].title;
      if (k === "gender" && typeof v === "string") return F[v as "male"];
      if (k === "interests" && Array.isArray(v)) return v.map((x) => m.interests[x as "ration"]).join(lang === "ur" ? "، " : ", ");
      return null;
    },
  };

  return (
    <WhatsAppForm form="member" labeler={labeler}>
      {(e) => (
        <>
          <Field label={m.typeLabel} name="join_as" required error={e.join_as}>
            <ChoiceCards
              name="join_as"
              invalid={!!e.join_as}
              options={(["member", "volunteer"] as const).map((v) => ({ value: v, label: m.types[v].title, body: m.types[v].body }))}
            />
          </Field>
          <Section>
            <Field label={F.fullName} name="full_name" required error={e.full_name}>
              <TextInput name="full_name" autoComplete="name" maxLength={100} invalid={!!e.full_name} />
            </Field>
            <Field label={F.fatherName} name="father_name" required error={e.father_name}>
              <TextInput name="father_name" maxLength={100} invalid={!!e.father_name} />
            </Field>
            <Field label={F.cnic} name="cnic" required error={e.cnic}>
              <TextInput name="cnic" inputMode="numeric" placeholder={c.placeholders.cnic} maxLength={15} dir="ltr" invalid={!!e.cnic} />
            </Field>
            <Field label={F.phone} name="phone" required error={e.phone}>
              <TextInput name="phone" type="tel" autoComplete="tel" placeholder={c.placeholders.phone} dir="ltr" invalid={!!e.phone} />
            </Field>
            <Field label={F.whatsapp} name="whatsapp" optionalLabel={c.optional} error={e.whatsapp}>
              <TextInput name="whatsapp" type="tel" placeholder={c.placeholders.phone} dir="ltr" invalid={!!e.whatsapp} />
            </Field>
            <Field label={F.email} name="email" optionalLabel={c.optional} error={e.email}>
              <TextInput name="email" type="email" autoComplete="email" dir="ltr" invalid={!!e.email} />
            </Field>
            <Field label={F.gender} name="gender" required error={e.gender}>
              <Select
                name="gender"
                placeholder={F.select}
                invalid={!!e.gender}
                options={[
                  { value: "male", label: F.male },
                  { value: "female", label: F.female },
                ]}
              />
            </Field>
            <Field label={F.dob} name="dob" optionalLabel={c.optional} error={e.dob}>
              <TextInput name="dob" type="date" invalid={!!e.dob} />
            </Field>
            <Field label={F.occupation} name="occupation" optionalLabel={c.optional}>
              <TextInput name="occupation" maxLength={100} />
            </Field>
            <Field label={F.area} name="area" required error={e.area}>
              <TextInput name="area" maxLength={100} invalid={!!e.area} />
            </Field>
          </Section>
          <Field label={F.address} name="address" required error={e.address}>
            <TextInput name="address" autoComplete="street-address" maxLength={300} invalid={!!e.address} />
          </Field>
          <Field label={m.interestsLabel} name="interests" optionalLabel={c.optional}>
            <CheckboxGroup name="interests" options={INTERESTS.map((v) => ({ value: v, label: m.interests[v] }))} />
          </Field>
          <Field label={m.messageLabel} name="message" optionalLabel={c.optional}>
            <TextArea name="message" maxLength={1000} />
          </Field>
        </>
      )}
    </WhatsAppForm>
  );
}

/* ---------------- Apply for help ---------------- */

export function HelpForm() {
  const { fc } = useForms();
  const c = fc.common;
  const a = fc.apply;
  const F = c.fields;

  const labels: Record<string, string> = {
    help_type: a.helpTypeLabel,
    full_name: F.fullName,
    father_name: F.fatherName,
    cnic: F.cnic,
    phone: F.phone,
    area: F.area,
    address: F.address,
    family_members: a.familyMembers,
    monthly_income: a.monthlyIncome,
    amount_needed: a.amountNeeded,
    description: a.description,
  };
  const labeler: Labeler = {
    title: `Lasi Welfare — ${a.title}`,
    label: (k) => labels[k] ?? k,
    display: (k, v) => {
      if (k === "help_type" && typeof v === "string") return a.helpTypes[v as "ration"];
      if (typeof v === "number" && k !== "family_members") return v.toLocaleString("en-PK");
      return null;
    },
  };

  return (
    <WhatsAppForm form="help" labeler={labeler}>
      {(e) => (
        <>
          <Field label={a.helpTypeLabel} name="help_type" required error={e.help_type}>
            <ChoiceCards
              name="help_type"
              columns={3}
              invalid={!!e.help_type}
              options={HELP_TYPES.map((v) => ({ value: v, label: a.helpTypes[v] }))}
            />
          </Field>
          <Section>
            <Field label={F.fullName} name="full_name" required error={e.full_name}>
              <TextInput name="full_name" autoComplete="name" maxLength={100} invalid={!!e.full_name} />
            </Field>
            <Field label={F.fatherName} name="father_name" required error={e.father_name}>
              <TextInput name="father_name" maxLength={100} invalid={!!e.father_name} />
            </Field>
            <Field label={F.cnic} name="cnic" required error={e.cnic}>
              <TextInput name="cnic" inputMode="numeric" placeholder={c.placeholders.cnic} maxLength={15} dir="ltr" invalid={!!e.cnic} />
            </Field>
            <Field label={F.phone} name="phone" required error={e.phone}>
              <TextInput name="phone" type="tel" autoComplete="tel" placeholder={c.placeholders.phone} dir="ltr" invalid={!!e.phone} />
            </Field>
            <Field label={F.area} name="area" required error={e.area}>
              <TextInput name="area" maxLength={100} invalid={!!e.area} />
            </Field>
            <Field label={a.familyMembers} name="family_members" required error={e.family_members}>
              <TextInput name="family_members" inputMode="numeric" maxLength={2} dir="ltr" invalid={!!e.family_members} />
            </Field>
            <Field label={a.monthlyIncome} name="monthly_income" optionalLabel={c.optional} error={e.monthly_income}>
              <TextInput name="monthly_income" inputMode="numeric" maxLength={10} dir="ltr" invalid={!!e.monthly_income} />
            </Field>
            <Field label={a.amountNeeded} name="amount_needed" optionalLabel={c.optional} error={e.amount_needed}>
              <TextInput name="amount_needed" inputMode="numeric" maxLength={12} dir="ltr" invalid={!!e.amount_needed} />
            </Field>
          </Section>
          <Field label={F.address} name="address" required error={e.address}>
            <TextInput name="address" autoComplete="street-address" maxLength={300} invalid={!!e.address} />
          </Field>
          <Field label={a.description} name="description" required error={e.description}>
            <TextArea name="description" maxLength={1000} rows={5} invalid={!!e.description} />
          </Field>
          <Hint>
            <strong>{a.documentsTitle}:</strong> {a.documentsHint}
          </Hint>
          <div>
            <label className="flex cursor-pointer items-start gap-3 text-sm text-gray-700">
              <input
                id="declare"
                type="checkbox"
                name="declare"
                aria-invalid={!!e.declare || undefined}
                className="mt-1 h-4 w-4 shrink-0 accent-[var(--color-brand)]"
              />
              <span>
                {a.declare} <span className="text-red-600">*</span>
              </span>
            </label>
            {e.declare && <p className="mt-1 text-sm text-red-600">{e.declare}</p>}
          </div>
        </>
      )}
    </WhatsAppForm>
  );
}

/* ---------------- Donation record ---------------- */

export function DonationForm() {
  const { t, fc } = useForms();
  const c = fc.common;
  const d = fc.donationForm;
  const F = c.fields;
  const typeLabel = (v: string) => t.donate.types[DONATION_TYPES.indexOf(v as "zakat")]?.title ?? v;

  const labels: Record<string, string> = {
    donor_name: F.fullName,
    phone: F.phone,
    email: F.email,
    amount: d.amount,
    donation_type: d.type,
    method: d.method,
    transaction_id: d.transactionId,
    message: d.message,
  };
  const labeler: Labeler = {
    title: `Lasi Welfare — ${d.messageTitle}`,
    label: (k) => labels[k] ?? k,
    display: (k, v) => {
      if (k === "donation_type" && typeof v === "string") return typeLabel(v);
      if (k === "method" && typeof v === "string") return d.methods[v as "bank"];
      if (k === "amount" && typeof v === "number") return v.toLocaleString("en-PK");
      return null;
    },
  };

  return (
    <WhatsAppForm form="donation" labeler={labeler}>
      {(e) => (
        <>
          <Field label={d.type} name="donation_type" required error={e.donation_type}>
            <ChoiceCards
              name="donation_type"
              columns={3}
              invalid={!!e.donation_type}
              options={DONATION_TYPES.map((v) => ({ value: v, label: typeLabel(v) }))}
            />
          </Field>
          <Section>
            <Field label={F.fullName} name="donor_name" required error={e.donor_name}>
              <TextInput name="donor_name" autoComplete="name" maxLength={100} invalid={!!e.donor_name} />
            </Field>
            <Field label={F.phone} name="phone" required error={e.phone}>
              <TextInput name="phone" type="tel" autoComplete="tel" placeholder={c.placeholders.phone} dir="ltr" invalid={!!e.phone} />
            </Field>
            <Field label={d.amount} name="amount" required error={e.amount}>
              <TextInput name="amount" inputMode="numeric" maxLength={12} dir="ltr" invalid={!!e.amount} />
            </Field>
            <Field label={d.method} name="method" required error={e.method}>
              <Select
                name="method"
                placeholder={F.select}
                invalid={!!e.method}
                options={METHODS.map((v) => ({ value: v, label: d.methods[v] }))}
              />
            </Field>
            <Field label={d.transactionId} name="transaction_id" optionalLabel={c.optional}>
              <TextInput name="transaction_id" maxLength={100} dir="ltr" />
            </Field>
            <Field label={F.email} name="email" optionalLabel={c.optional} error={e.email}>
              <TextInput name="email" type="email" autoComplete="email" dir="ltr" invalid={!!e.email} />
            </Field>
          </Section>
          <Field label={d.message} name="message" optionalLabel={c.optional}>
            <TextArea name="message" maxLength={1000} rows={3} />
          </Field>
          <Hint>{d.receiptHint}</Hint>
        </>
      )}
    </WhatsAppForm>
  );
}
