/*
  ARISE CREDIT PRO — Home Page
  Copy: owner's "Complete Website Copy & Strategic Funnel Blueprint" (Dec 2026),
  with lines that read as guarantees reworded (Credit Repair Organizations Act).
  Colors: dark slate #111111, metallic gold #D4AF37, white.
  Sections: Announcement bar, Nav, Hero, Pain points, Roadmap, Packages (Starter
  and Bronze flyers, no prices), FAQ, Booking CTA, Client portal, Footer.
  No testimonials section: the blueprint's sample testimonials are not real
  clients. Add one only with real reviews the owner has written permission for.
*/

import { useState, useEffect } from "react";
import { ChevronDown, ArrowRight, Menu, X, ShieldCheck, Layers, MonitorSmartphone } from "lucide-react";
import ClientPortalCTA from "@/components/ClientPortalCTA";
import FamilyFooter, { EAST_CONSULTING_URL, FLOW_URL } from "@/components/FamilyFooter";
import { CONSULTATION_URL, CLIENT_PORTAL_URL, DARK, GOLD } from "@/lib/arise";

const HEADING = { fontFamily: "Montserrat, sans-serif" } as const;
// Darker gold for text on white (plain #D4AF37 is too faint to read there).
const GOLD_TEXT = "#8a6d12";

// ─── Announcement bar ────────────────────────────────────────────────────────
function AnnouncementBar() {
  return (
    <div
      className="w-full px-4 py-2 text-center text-xs sm:text-sm font-bold"
      style={{ background: GOLD, color: DARK, ...HEADING }}
    >
      Level 1 of the 7Band Financial Roadmap | Done-For-You 3-Bureau Credit Restoration
    </div>
  );
}

// ─── Navbar ──────────────────────────────────────────────────────────────────
const navLinks = [
  { label: "Services", href: "#painpoints" },
  { label: "How It Works", href: "#journey" },
  { label: "Packages", href: "#pricing" },
  { label: "Resources", href: "/resources" },
  { label: "Book a Call", href: "#booking" },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-shadow duration-300 ${scrolled ? "shadow-lg shadow-black/40" : ""}`}
      style={{ background: DARK }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20 border-b border-white/10">
          <a href="#" className="flex items-center gap-3">
            <img
              src="/manus-storage/logo_icon_6cc3acb5.png"
              alt="Arise Credit Pro Logo"
              className="w-10 h-10 rounded-full object-cover"
            />
            <div className="flex flex-col leading-tight">
              <span className="font-black text-lg tracking-tight text-white" style={HEADING}>
                Arise Credit
              </span>
              <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: GOLD, ...HEADING }}>
                Pro
              </span>
            </div>
          </a>

          <div className="hidden lg:flex items-center gap-6">
            <nav className="flex items-center gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm font-semibold tracking-wide text-white/85 hover:text-[#D4AF37] transition-colors"
                  style={HEADING}
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <a
              href={CLIENT_PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center min-h-[48px] px-6 rounded-xl text-sm font-black transition-opacity hover:opacity-90"
              style={{ background: GOLD, color: DARK, ...HEADING }}
            >
              Client Login Portal
            </a>
          </div>

          <button
            className="lg:hidden p-2 rounded-md text-white"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-b border-white/10" style={{ background: DARK }}>
          <div className="px-4 py-5 flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-white font-semibold text-base py-3 border-b border-white/10"
                style={HEADING}
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href={CLIENT_PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center min-h-[48px] mt-3 rounded-xl font-black"
              style={{ background: GOLD, color: DARK, ...HEADING }}
              onClick={() => setMobileOpen(false)}
            >
              Client Login Portal
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
const trustBadges = [
  { icon: ShieldCheck, label: "Done-For-You Dispute Management" },
  { icon: Layers, label: "All 3 Major Credit Bureaus" },
  { icon: MonitorSmartphone, label: "Real-Time Client Portal Tracking" },
];

function Hero() {
  return (
    <section className="relative overflow-hidden" style={{ background: DARK }}>
      <div
        className="absolute inset-0 opacity-40"
        style={{ background: `radial-gradient(ellipse at 80% 0%, ${GOLD}33, transparent 60%)` }}
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="max-w-3xl">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.08] mb-6" style={HEADING}>
            Arise Above Your Credit Score.{" "}
            <span style={{ color: GOLD }}>Challenge Credit Report Errors. Build Toward Financial Freedom.</span>
          </h1>
          <p className="text-white/80 text-lg sm:text-xl leading-relaxed mb-8 max-w-2xl">
            You work hard, and you deserve the home, the vehicle, and the business funding you have earned. Arise
            Credit Pro is your trusted, done-for-you partner that transforms your credit report from a barrier into a
            bridge.
          </p>

          <a
            href={CONSULTATION_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[56px] px-8 rounded-xl text-base font-black transition-opacity hover:opacity-90 shadow-lg"
            style={{ background: GOLD, color: DARK, ...HEADING }}
          >
            Schedule Your Free Strategy Session <ArrowRight size={18} />
          </a>
          <p className="mt-3 text-sm text-white/60">30-Minute Credit Review · 100% No Cost &amp; No Obligation</p>

          <a
            href={CLIENT_PORTAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-6 text-sm font-bold underline underline-offset-4 hover:opacity-80"
            style={{ color: GOLD }}
          >
            Current Client? Access Client Portal
          </a>
        </div>

        <ul className="mt-14 grid gap-4 md:grid-cols-3">
          {trustBadges.map(({ icon: Icon, label }) => (
            <li
              key={label}
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-5 py-4 text-white font-bold text-sm"
              style={HEADING}
            >
              <Icon size={22} style={{ color: GOLD }} className="flex-shrink-0" />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// ─── Does This Sound Like You ────────────────────────────────────────────────
const painPoints = [
  {
    emoji: "🏠",
    title: "Denied for the Home Your Family Deserves",
    desc: "You toured the ideal house, pictured your kids in the backyard, and imagined making memories. Then the lender said no—leaving you to explain the rejection on the drive home.",
  },
  {
    emoji: "🚗",
    title: "Rejected at the Dealership",
    desc: "You work hard and make decent money, but the moment the salesperson pulled your 3-bureau report, everything changed. An inaccurate mark keeps slamming doors in your face.",
  },
  {
    emoji: "💼",
    title: "Business Dreams Held Hostage",
    desc: "You possess the plan, the drive, and the market opportunity. However, traditional lenders judge your commercial potential solely by personal credit marks, freezing your growth.",
  },
  {
    emoji: "😰",
    title: "Terrified of Getting Scammed Again",
    desc: "You have seen advertisements promising overnight score miracles. After being burned by generic templates, you do not know who to trust, and every month you wait costs you more in interest.",
  },
];

function PainPoints() {
  return (
    <section id="painpoints" className="py-20 sm:py-24 bg-white scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-5xl font-black mb-6 leading-tight" style={{ color: DARK, ...HEADING }}>
            Does This Sound Like You?
            <span className="block mt-2 text-2xl sm:text-3xl" style={{ color: GOLD_TEXT }}>
              Life Happened—And the System Punished You For It.
            </span>
          </h2>
          <p className="text-slate-600 text-lg max-w-3xl mx-auto leading-relaxed">
            Financial setbacks rarely happen because someone is irresponsible. Unexpected medical bills, sudden job
            losses, or personal transitions can instantly impact a credit score. You are not a failure, and you are
            certainly not branded for life. You simply need a clear path forward and a trusted partner who knows how to
            navigate the system.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-14">
          {painPoints.map(({ emoji, title, desc }) => (
            <div key={title} className="flex gap-5 p-6 sm:p-7 rounded-2xl border border-slate-200 bg-slate-50">
              <div
                className="w-14 h-14 flex-shrink-0 rounded-xl flex items-center justify-center text-3xl"
                style={{ background: `${GOLD}26` }}
              >
                {emoji}
              </div>
              <div>
                <h3 className="font-black text-lg mb-2 leading-snug" style={{ color: DARK, ...HEADING }}>
                  {title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>

        <blockquote className="rounded-2xl p-8 sm:p-10 text-center border-l-4" style={{ background: DARK, borderColor: GOLD }}>
          <p className="text-white text-xl sm:text-2xl font-semibold leading-relaxed mb-6 max-w-3xl mx-auto" style={HEADING}>
            &ldquo;You are not alone, and you are certainly not branded for life. You just need a clear path—and a
            partner who actually knows the way.&rdquo;
          </p>
          <cite className="text-sm font-bold not-italic tracking-widest uppercase" style={{ color: GOLD }}>
            — Arise Credit Pro Team
          </cite>
        </blockquote>
      </div>
    </section>
  );
}

// ─── Level 1 Roadmap ─────────────────────────────────────────────────────────
// Arise Credit Pro is Level 1 (The Credit Shield) of the 7Band map. Levels 2–3
// belong to East Consulting LLC; Arise hands off rather than bundling them.
const journeySteps = [
  {
    title: "Free Strategy Consultation",
    desc: "We begin with a no-cost strategy session to audit your credit reports, identify inaccurate or outdated items, and confirm whether our Restoration Program fits your goals.",
  },
  {
    title: "Simple Enrollment & Account Setup",
    desc: "Sign your digital service agreement and activate your IdentityIQ credit monitoring account ($1 for a 7-day trial) so our team can securely access your 3-bureau report history.",
  },
  {
    title: "Done-For-You Dispute Execution",
    desc: "Month by month, our team audits your credit files, drafts custom dispute reasons for inaccurate items, and mails First Class letters directly to Equifax, Experian, and TransUnion.",
  },
  {
    title: "Real-Time Portal Tracking & Progression",
    desc: "Review dispute responses directly inside your client portal after every 30-day round. Once your rounds are complete, you can move on to Level 2 with East Consulting LLC for business structuring and capital readiness.",
  },
];

function Roadmap() {
  return (
    <section id="journey" className="py-20 sm:py-24 scroll-mt-20" style={{ background: DARK }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-xs font-black tracking-[0.2em] uppercase mb-3" style={{ color: GOLD, ...HEADING }}>
            Level 1: The Credit Shield Roadmap
          </p>
          <h2 className="text-3xl sm:text-5xl font-black text-white leading-tight max-w-4xl mx-auto" style={HEADING}>
            How We Challenge Bureau Errors and Build Your Financial Foundation
          </h2>
        </div>

        <ol className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {journeySteps.map((step, i) => (
            <li key={step.title} className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <span
                className="inline-flex w-12 h-12 rounded-full items-center justify-center text-lg font-black mb-5"
                style={{ background: GOLD, color: DARK, ...HEADING }}
              >
                {i + 1}
              </span>
              <h3 className="font-black text-white text-lg mb-2" style={HEADING}>
                {step.title}
              </h3>
              <p className="text-white/70 text-sm leading-relaxed">{step.desc}</p>
            </li>
          ))}
        </ol>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
          <a
            href={EAST_CONSULTING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 rounded-xl text-sm font-black transition-opacity hover:opacity-90"
            style={{ background: GOLD, color: DARK, ...HEADING }}
          >
            Next step: East Consulting LLC <ArrowRight size={16} />
          </a>
          <a
            href={FLOW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center min-h-[48px] px-7 rounded-xl text-sm font-black border-2 text-white hover:bg-white/5"
            style={{ borderColor: GOLD, ...HEADING }}
          >
            Credit already strong? Join THE FLOW
          </a>
        </div>
      </div>
    </section>
  );
}

// ─── Packages (Starter and Bronze flyers, no prices: owner's choice) ─────────
const packageFlyers = [
  {
    name: "Starter",
    src: "/manus-storage/arise-starter-flyer.png",
    alt: "Starter package: disputes to all 3 bureaus done for you, a full 3-bureau report review, a custom reason for every item, up to 10 dispute items per round, a new round every 30 days, a progress report after every round, and First Class mail. You pay only after each round's work is done. Cancel anytime.",
  },
  {
    name: "Bronze",
    src: "/manus-storage/arise-bronze-flyer.png",
    alt: "Bronze package: everything in Starter with up to 30 dispute items per round, Certified mail included for collector letters, debt validation letters to collectors, and the credit restoration ebook. 3 rounds. You pay only after each round's work is done. No auto-renewal.",
  },
];

function Pricing() {
  return (
    <section id="pricing" className="py-20 sm:py-24 bg-white scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-5xl font-black mb-4" style={{ color: DARK, ...HEADING }}>
            Choose Your Package
          </h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            Done-for-you credit restoration, one round at a time. Pick the level of help you need, then book your free credit review.
          </p>
        </div>
        <div className="grid gap-10 md:grid-cols-2 md:gap-8 max-w-5xl mx-auto">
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
                Book Your Free Credit Review: {f.name}
              </a>
            </div>
          ))}
        </div>
        <p className="mt-10 text-center text-slate-600">
          Prefer to fix your credit yourself?{" "}
          <a href="/store#guide" className="font-bold underline underline-offset-4" style={{ color: GOLD_TEXT }}>
            Our do-it-yourself book, The M.A.P. Game, is coming soon.
          </a>
        </p>
      </div>
    </section>
  );
}

// ─── FAQ ─────────────────────────────────────────────────────────────────────
const faqs = [
  {
    q: "Why should I use a done-for-you service instead of writing dispute letters myself?",
    a: "While individuals have the legal right to challenge credit items themselves, customizing dispute reasons across all three bureaus requires ongoing research, proper formatting, and monthly First Class mailings. Arise Credit Pro manages up to 10 items per round on a done-for-you basis, saving you hours of research and mailing.",
  },
  {
    q: "How does billing work?",
    a: "We operate with complete transparency. You are billed only after each monthly dispute round has been completed and verified by our team. Starter can be canceled at any time, and Bronze covers 3 rounds with no auto-renewal.",
  },
  {
    q: "Why is IdentityIQ credit monitoring required?",
    a: "IdentityIQ provides the secure 3-bureau data feed our audit team uses to review your credit files and track monthly progress without triggering a hard inquiry on your score. IdentityIQ offers a 7-day trial for $1, followed by $32.86/month billed directly by IdentityIQ.",
  },
  {
    q: "How many dispute items are challenged in each round?",
    a: "Under the Starter Package, our team audits your 3-bureau files and challenges up to 10 inaccurate, outdated, or unverifiable items across Equifax, Experian, and TransUnion per 30-day cycle.",
  },
  {
    q: "What happens after my dispute rounds are complete?",
    a: "Arise Credit Pro represents Level 1 of the 7Band financial roadmap. Once your rounds are complete, you can progress to Level 2 with East Consulting LLC to structure your business properly and work toward capital readiness.",
  },
];

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="py-20 sm:py-24 bg-slate-50 scroll-mt-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-5xl font-black text-center mb-12" style={{ color: DARK, ...HEADING }}>
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q} className="rounded-xl border border-slate-200 bg-white overflow-hidden">
                <button
                  className="w-full flex items-center justify-between gap-4 text-left px-5 sm:px-6 py-4 min-h-[56px]"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                >
                  <span className="font-black text-base" style={{ color: DARK, ...HEADING }}>
                    {item.q}
                  </span>
                  <ChevronDown
                    size={20}
                    className={`flex-shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`}
                    style={{ color: GOLD_TEXT }}
                  />
                </button>
                {isOpen && <p className="px-5 sm:px-6 pb-5 text-slate-600 leading-relaxed">{item.a}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── Booking CTA ──────────────────────────────────────────────────────────────
function BookingCTA() {
  return (
    <section id="booking" className="py-20 px-4 scroll-mt-20" style={{ background: DARK }}>
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl sm:text-5xl font-black text-white mb-5 leading-tight" style={HEADING}>
          Ready to Take the First Step?
        </h2>
        <p className="text-white/75 text-lg mb-10 leading-relaxed">
          Book your free 30-minute strategy session. We&rsquo;ll review your 3-bureau reports with you, point out
          inaccurate or outdated items, and map out a clear plan, at no cost and no obligation.
        </p>
        <a
          href={CONSULTATION_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 min-h-[56px] px-8 rounded-xl text-base font-black transition-opacity hover:opacity-90"
          style={{ background: GOLD, color: DARK, ...HEADING }}
        >
          Schedule Your Free Strategy Session <ArrowRight size={18} />
        </a>
        <p className="mt-3 text-sm text-white/60">30-Minute Credit Review · 100% No Cost &amp; No Obligation</p>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  const cols = [
    { heading: "Services", links: navLinks },
    {
      heading: "Clients",
      links: [
        { label: "Client Login Portal", href: CLIENT_PORTAL_URL },
        { label: "FAQ", href: "#faq" },
      ],
    },
    { heading: "Legal", links: [{ label: "Privacy Policy", href: "/privacy-policy" }] },
  ];
  return (
    <footer className="py-14 border-t border-white/10" style={{ background: DARK }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-5 mb-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img src="/manus-storage/logo_icon_6cc3acb5.png" alt="Arise Credit Pro" className="w-10 h-10 rounded-full" />
              <div>
                <div className="text-white font-black text-lg" style={HEADING}>
                  Arise Credit
                </div>
                <div className="text-xs font-bold tracking-widest uppercase" style={{ color: GOLD, ...HEADING }}>
                  Pro
                </div>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
              Done-for-you credit restoration. Level 1 of the 7Band Financial Roadmap.
            </p>
          </div>
          {cols.map((col) => (
            <div key={col.heading}>
              <h4 className="text-white font-black text-sm uppercase tracking-wider mb-4" style={HEADING}>
                {col.heading}
              </h4>
              <ul className="space-y-2">
                {col.links.map(({ label, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="text-white/60 hover:text-[#D4AF37] text-sm transition-colors"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="border-t border-white/10 pt-8 text-center text-sm text-white/50">
          © {new Date().getFullYear()} Arise Credit Pro. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function Home() {
  return (
    <div className="min-h-screen" style={{ background: DARK }}>
      <AnnouncementBar />
      <Navbar />
      <Hero />
      <PainPoints />
      <Roadmap />
      <Pricing />
      <FAQ />
      <BookingCTA />
      <ClientPortalCTA />
      <Footer />
      <FamilyFooter />
    </div>
  );
}
