"use client";

import { useState, type FormEvent } from "react";
import { MapPin, Phone, Mail, MessageCircle, Clock, Send } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { contact } from "@/lib/content";
import PageHero from "@/components/PageHero";

export default function ContactView() {
  const { t } = useLang();
  const c = t.contact;
  const [form, setForm] = useState({ name: "", phone: "", message: "" });

  // Phase 1: no backend — open WhatsApp with the message pre-filled.
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const text = `${c.name}: ${form.name}\n${c.phone}: ${form.phone}\n\n${form.message}`;
    window.open(`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  };

  const info = [
    { Icon: MapPin, label: c.addressLabel, value: c.address },
    { Icon: Phone, label: c.phoneLabel, value: contact.phone, href: contact.phoneHref, ltr: true },
    { Icon: MessageCircle, label: c.whatsappLabel, value: contact.phone, href: `https://wa.me/${contact.whatsapp}`, ltr: true },
    { Icon: Mail, label: c.emailLabel, value: contact.email, href: `mailto:${contact.email}`, ltr: true },
    { Icon: Clock, label: c.hoursLabel, value: c.hours },
  ];

  const input =
    "w-full rounded-md border border-gray-200 px-4 py-3 outline-none focus:border-brand focus:ring-2 focus:ring-brand/20";

  return (
    <>
      <PageHero title={c.title} subtitle={c.subtitle} />

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:py-16 lg:grid-cols-2">
        <div className="space-y-4">
          {info.map(({ Icon, label, value, href, ltr }) => (
            <div key={label} className="flex items-start gap-4 rounded-xl border border-gray-100 p-5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-brand-light text-brand">
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <div>
                <div className="text-sm text-gray-500">{label}</div>
                {href ? (
                  <a href={href} className={`font-semibold text-gray-800 hover:text-brand ${ltr ? "ltr" : ""}`}>
                    {value}
                  </a>
                ) : (
                  <div className="font-semibold text-gray-800">{value}</div>
                )}
              </div>
            </div>
          ))}
          <div className="grid h-48 place-items-center rounded-xl bg-gray-100 p-6 text-center text-gray-500">
            <div>
              <MapPin className="mx-auto h-8 w-8" aria-hidden />
              <p className="mt-2 font-medium">{c.mapTitle}</p>
              <p className="text-sm">{c.mapPlaceholder}</p>
            </div>
          </div>
        </div>

        <form onSubmit={submit} className="h-fit space-y-4 rounded-2xl bg-white p-5 shadow-lg sm:p-8 ring-1 ring-gray-100">
          <h2 className="text-2xl font-bold text-brand-dark">{c.formTitle}</h2>
          <p className="text-sm text-gray-500">{c.formNote}</p>
          <input
            required
            placeholder={c.name}
            className={input}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            required
            type="tel"
            placeholder={c.phone}
            className={input}
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
          <textarea
            required
            rows={5}
            placeholder={c.message}
            className={input}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
          />
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-md bg-brand px-6 py-3 font-semibold text-white hover:bg-brand-dark"
          >
            <Send className="h-4 w-4 rtl:-scale-x-100" aria-hidden />
            {c.send}
          </button>
        </form>
      </section>
    </>
  );
}
