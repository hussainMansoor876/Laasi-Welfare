"use client";

import { MessageCircle } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { contact } from "@/lib/content";

export default function WhatsAppButton() {
  const { t } = useLang();
  return (
    <a
      href={`https://wa.me/${contact.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.whatsappLabel}
      title={t.whatsappLabel}
      className="fixed bottom-4 end-4 z-50 grid h-12 w-12 sm:bottom-5 sm:end-5 sm:h-14 sm:w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-110"
    >
      <MessageCircle className="h-6 w-6 sm:h-7 sm:w-7" />
    </a>
  );
}
