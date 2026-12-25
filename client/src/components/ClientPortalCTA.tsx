/**
 * Current Client Portal CTA — Arise Credit Pro
 * Design: dark slate #111111 with metallic gold #D4AF37, Montserrat headings
 * Secure ScoreXer portal destination for existing clients.
 */

import { CLIENT_PORTAL_URL } from "@/lib/arise";

export default function ClientPortalCTA() {
  return (
    <section
      id="client-portal"
      className="border-y border-white/10 bg-[#111111] px-4 py-16 sm:py-20"
      aria-labelledby="client-portal-heading"
    >
      <div className="mx-auto max-w-2xl text-center">
        <p
          className="mb-3 text-xs font-black uppercase tracking-[0.2em] text-[#D4AF37]"
          style={{ fontFamily: "Montserrat, sans-serif" }}
        >
          Arise Credit Pro Clients
        </p>
        <h2
          id="client-portal-heading"
          className="mb-4 text-3xl font-black text-white sm:text-4xl"
          style={{ fontFamily: "Montserrat, sans-serif" }}
        >
          Current Client?
        </h2>
        <p className="mx-auto mb-8 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
          Access your account and track your credit restoration progress in real time.
        </p>
        <a
          href={CLIENT_PORTAL_URL}
          target="_blank"
          rel="noopener noreferrer"
          title="Open Client Login Portal"
          className="inline-flex items-center justify-center min-h-[48px] rounded-xl bg-[#D4AF37] px-8 py-3.5 text-sm font-black text-[#111111] shadow-lg transition-opacity hover:opacity-90 focus:outline-none focus:ring-4 focus:ring-[#D4AF37]/40"
          style={{ fontFamily: "Montserrat, sans-serif" }}
        >
          Client Login Portal
        </a>
      </div>
    </section>
  );
}
