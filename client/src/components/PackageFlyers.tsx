/**
 * Starter package flyer (owner's Canva design DAHe33Of1G8, page 1), shown
 * without a price and with the flyer's own "Book your free credit review" box
 * cut out of the website copy (owner's choice, Dec 2026); the button below it
 * does that job. Used on Home and /store. The flyer and button go to the
 * GoHighLevel consultation form. Bronze isn't shown (owner's choice).
 */
import { CONSULTATION_URL, DARK, GOLD } from "@/lib/arise";

const packageFlyers = [
  {
    name: "Starter",
    src: "/manus-storage/arise-starter-flyer.png",
    alt: "Starter package: disputes to all 3 bureaus done for you, a full 3-bureau report review, a custom reason for every item, up to 10 dispute items per round, a new round every 30 days, a progress report after every round, and First Class mail. You pay only after each round's work is done. Cancel anytime.",
  },
];

export default function PackageFlyers() {
  return (
    <div className="grid gap-10 max-w-md mx-auto">
      {packageFlyers.map((f) => (
        <div key={f.name} className="flex flex-col">
          <a
            href={CONSULTATION_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-2xl overflow-hidden shadow-2xl border-2 transition-transform hover:-translate-y-1"
            style={{ borderColor: GOLD }}
          >
            <img src={f.src} alt={f.alt} loading="lazy" className="block w-full h-auto" />
          </a>
          <a
            href={CONSULTATION_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 flex items-center justify-center w-full min-h-[52px] text-center font-black text-base px-4 py-3 rounded-xl transition-opacity hover:opacity-90"
            style={{ background: GOLD, color: DARK, fontFamily: "Montserrat, sans-serif" }}
          >
            Book Your Free Credit Review
          </a>
        </div>
      ))}
    </div>
  );
}
