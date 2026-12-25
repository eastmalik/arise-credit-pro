/**
 * Starter Package pricing card (dark slate + gold). Used on Home and Pricing.
 */
import { CheckCircle2 } from "lucide-react";
import { CONSULTATION_URL, DARK, GOLD, starter } from "@/lib/arise";

export default function StarterCard() {
  return (
    <div
      className="mx-auto w-full max-w-lg rounded-2xl border-2 overflow-hidden shadow-2xl text-white"
      style={{ background: DARK, borderColor: GOLD }}
    >
      <div className="px-6 sm:px-8 pt-8 pb-6 text-center border-b border-white/10">
        <span
          className="inline-block text-xs font-black tracking-widest uppercase px-4 py-1.5 rounded-full mb-4"
          style={{ background: GOLD, color: DARK, fontFamily: "Montserrat, sans-serif" }}
        >
          {starter.badge}
        </span>
        <h3 className="text-2xl font-black mb-3" style={{ fontFamily: "Montserrat, sans-serif" }}>
          {starter.title}
        </h3>
        <div className="flex items-end justify-center gap-1.5">
          <span className="text-6xl font-black leading-none" style={{ color: GOLD, fontFamily: "Montserrat, sans-serif" }}>
            {starter.price}
          </span>
          <span className="text-base font-bold mb-1 text-white/60">{starter.period}</span>
        </div>
        <p className="text-sm mt-4 text-white/70">{starter.terms}</p>
      </div>

      <ul className="px-6 sm:px-8 py-6 space-y-3">
        {starter.features.map((feat) => (
          <li key={feat} className="flex items-start gap-3">
            <CheckCircle2 size={20} className="flex-shrink-0 mt-0.5" style={{ color: GOLD }} />
            <span className="text-sm text-white/90 leading-relaxed">{feat}</span>
          </li>
        ))}
      </ul>

      <div className="px-6 sm:px-8 pb-8">
        <a
          href={CONSULTATION_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center w-full min-h-[52px] text-center font-black text-base px-4 py-3 rounded-xl transition-opacity hover:opacity-90"
          style={{ background: GOLD, color: DARK, fontFamily: "Montserrat, sans-serif" }}
        >
          {starter.cta}
        </a>
        <p className="mt-5 text-xs leading-relaxed text-white/60">{starter.disclaimer}</p>
      </div>
    </div>
  );
}
