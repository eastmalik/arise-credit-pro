/**
 * Pricing Page — Arise Credit Pro
 * Design: Bold Financial Authority — Montserrat headlines, Nunito Sans body
 * Blue (#1d4ed8) + White theme
 * Packages: the Starter flyer with no price (owner's choice, Dec 2026),
 * shared with the home page (components/PackageFlyers.tsx).
 */

import { useEffect } from "react";
import { Link } from "wouter";
import ClientPortalCTA from "@/components/ClientPortalCTA";
import PackageFlyers from "@/components/PackageFlyers";
import FamilyFooter, { FLOW_URL } from "@/components/FamilyFooter";

const VIDEO_ID = "7FGtyAsvLH0";

// Do-it-yourself book: The M.A.P. Game (replaced the $27 "Fix Your File" guide,
// Dec 2026), paperback and Kindle on Amazon. If this is emptied, the card goes
// back to "Coming soon" with a free-call button.
const BOOK_AMAZON_URL = "https://www.amazon.com/dp/B0HY1JKYTL";

const bookContents = [
  "Your rights under credit reporting and debt collection law, explained",
  "How to get all of your reports and go through them line by line",
  "How to find the errors worth disputing",
  "Ready-to-use dispute letter templates",
  "What to do when a bureau says an error is \"verified\"",
  "A 90-day checklist, dispute tracker and glossary",
];

export default function Store() {
  // Links like /store#guide land at the top because the page renders after
  // the browser looks for the anchor, so scroll to it once mounted.
  useEffect(() => {
    if (window.location.hash) {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
    }
  }, []);

  return (
    <div
      className="min-h-screen bg-white"
      style={{ fontFamily: "Nunito Sans, sans-serif" }}
    >
      {/* ── Sticky Nav ── */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 cursor-pointer">
            <div className="w-9 h-9 bg-[#111111] rounded-lg flex items-center justify-center">
              <span className="text-[#D4AF37] font-black text-sm" style={{ fontFamily: "Montserrat, sans-serif" }}>AC</span>
            </div>
            <div>
              <span className="font-black text-[#111111] text-base leading-none block" style={{ fontFamily: "Montserrat, sans-serif" }}>
                Arise Credit
              </span>
              <span className="text-[#8a6d12] text-xs font-bold tracking-widest uppercase">PRO</span>
            </div>
          </Link>
          <Link href="/" className="text-sm font-bold text-slate-600 hover:text-[#8a6d12] transition-colors" style={{ fontFamily: "Montserrat, sans-serif" }}>
            ← Back to Home
          </Link>
        </div>
      </header>

      {/* ── Hero Banner ── */}
      <section
        className="pt-32 pb-20 px-4 text-center"
        style={{
          background: "radial-gradient(ellipse at 80% 0%, #D4AF3733, transparent 60%), #111111",
        }}
      >
        <div className="max-w-4xl mx-auto">
          <div className="inline-block bg-[#D4AF37]/15 border border-[#D4AF37]/50 text-[#D4AF37] text-xs font-bold tracking-widest uppercase px-4 py-2 rounded-full mb-6">
            My Story — Why This Matters
          </div>
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-4"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            I Sat Down. I Got Real.
          </h1>
          <h2
            className="text-xl sm:text-2xl font-bold text-[#D4AF37] mb-4"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            This Is the Conversation That Changed Everything.
          </h2>
          <p
            className="text-lg text-white/80 font-bold"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            My Story. My Proof. My Why.
          </p>
        </div>
      </section>

      {/* ── Video Section ── */}
      <section className="py-16 px-4 bg-slate-50">
        <div className="max-w-2xl mx-auto">
          <p
            className="text-center text-slate-700 text-lg leading-relaxed mb-8 max-w-xl mx-auto"
          >
            I sat down with the credit service that helped me rebuild my life — and we put it all on camera. No script. No filters. Just the truth about where I was, what I did, and how I got out.{" "}
            <span className="font-black text-[#8a6d12]">Watch this before you scroll one inch further.</span>
          </p>
          <div
            className="relative mx-auto rounded-2xl overflow-hidden shadow-2xl bg-[#111111]"
            style={{ maxWidth: "360px", aspectRatio: "9/16" }}
          >
            <iframe
              src={`https://www.youtube.com/embed/${VIDEO_ID}?rel=0&modestbranding=1&playsinline=1`}
              title="Arise Credit Pro Story"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
              style={{ border: "none" }}
            />
          </div>
        </div>
      </section>

      {/* ── Pricing Section ── */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">

          {/* Section Header */}
          <div className="text-center mb-4">
            <div className="inline-block bg-[#D4AF37]/20 text-[#6b5410] text-xs font-black tracking-widest uppercase px-4 py-2 rounded-full mb-4">
              Level 1 — The Credit Shield
            </div>
            <h2
              className="text-3xl sm:text-4xl font-black text-[#111111] mb-3"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Your First Step: The Starter Package
            </h2>
            <p className="text-slate-500 text-lg max-w-xl mx-auto">
              Done-for-you credit restoration, one monthly round at a time. Book your free credit review to get started.
            </p>
          </div>

          <div className="mt-12">
            <PackageFlyers />
          </div>

          {/* Do-it-yourself book */}
          <div
            id="guide"
            className="mt-12 mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8 scroll-mt-24"
          >
            <div className="flex flex-col sm:flex-row sm:items-start gap-6">
              <div className="sm:w-1/3 text-center sm:text-left">
                <div className="inline-block bg-[#D4AF37]/20 text-[#6b5410] text-xs font-black tracking-widest uppercase px-3 py-1 rounded-full mb-3">
                  {BOOK_AMAZON_URL ? "Prefer to do it yourself?" : "Coming soon"}
                </div>
                <h3
                  className="text-2xl font-black text-[#111111] mb-1"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  The M.A.P. Game
                </h3>
                <p className="text-slate-500 text-sm mb-1">Mindset, Access &amp; Profile, by Malik East</p>
                <p className="text-slate-500 text-sm">Our do-it-yourself credit book, in paperback and Kindle on Amazon.</p>
              </div>
              <div className="sm:w-2/3">
                <ul className="space-y-2 mb-5">
                  {bookContents.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#D4AF37] flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                {BOOK_AMAZON_URL ? (
                  <a
                    href={BOOK_AMAZON_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full text-center font-black text-sm py-3.5 rounded-xl bg-[#D4AF37] text-[#111111] hover:opacity-90 transition-opacity shadow-md"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    Get the Book on Amazon
                  </a>
                ) : (
                  <>
                    <p className="text-sm text-slate-700 mb-3">
                      The book is on its way to Amazon. In the meantime, book a free call and we&rsquo;ll go over your reports with you.
                    </p>
                    <a
                      href="/#booking"
                      className="block w-full text-center font-black text-sm py-3.5 rounded-xl bg-[#D4AF37] text-[#111111] hover:opacity-90 transition-opacity shadow-md"
                      style={{ fontFamily: "Montserrat, sans-serif" }}
                    >
                      Book a Free Call
                    </a>
                  </>
                )}
                <p className="mt-3 text-xs text-slate-500">
                  An educational book, not legal advice. No score or result is promised. You can dispute errors on your credit reports yourself, for free; this book shows you how.
                </p>
              </div>
            </div>
          </div>

          <p className="mt-8 text-center text-slate-600">
            Credit already strong?{" "}
            <a href={FLOW_URL} target="_blank" rel="noopener noreferrer" className="font-bold text-[#8a6d12] hover:underline">
              Join THE FLOW
            </a>
            , our free weekly webinar.
          </p>

          {/* Bottom trust line */}
          <div className="mt-10 text-center">
            <p className="text-slate-400 text-sm">
              Questions?{" "}
              <a href="/#booking" className="text-[#8a6d12] font-bold hover:underline">Book a free call</a>
            </p>
          </div>
        </div>
      </section>

      <ClientPortalCTA />

      {/* ── Footer ── */}
      <footer className="py-10 px-4 bg-[#111111] text-center">
        <Link href="/" className="inline-flex items-center gap-2 mb-4">
          <div className="w-7 h-7 bg-[#D4AF37] rounded-md flex items-center justify-center">
            <span className="text-[#111111] font-black text-xs" style={{ fontFamily: "Montserrat, sans-serif" }}>AC</span>
          </div>
          <span className="text-[#D4AF37] font-black text-sm" style={{ fontFamily: "Montserrat, sans-serif" }}>Arise Credit Pro</span>
        </Link>
        <p className="text-white/50 text-xs">
          © {new Date().getFullYear()} Arise Credit Pro. All rights reserved.
        </p>
      </footer>
      <FamilyFooter />
    </div>
  );
}
