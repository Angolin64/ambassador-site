import Link from "next/link";

export default function FinalCTA() {
  return (
    <section className="relative py-28 overflow-hidden bg-[#0a0a10]">
      {/* Red glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, rgba(184,58,46,0.1) 0%, transparent 70%)",
        }}
      />
      <div className="grid-texture absolute inset-0 opacity-50" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-10 text-center">
        <div
          className="flex items-center justify-center gap-3 mb-6"
          style={{ fontFamily: "var(--font-montserrat)" }}
        >
          <span className="block w-6 h-px bg-[#b83a2e]" />
          <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-[#b83a2e]">
            Get Started
          </span>
          <span className="block w-6 h-px bg-[#b83a2e]" />
        </div>

        <h2
          className="text-[clamp(36px,6vw,72px)] font-black uppercase leading-tight tracking-tight text-white mb-6"
          style={{ fontFamily: "var(--font-montserrat)" }}
        >
          Ready to Fill Your
          <br />
          <span className="text-[#b83a2e]">Restaurant?</span>
        </h2>

        <p
          className="text-[14px] text-white/45 leading-relaxed max-w-lg mx-auto mb-10"
          style={{ fontFamily: "var(--font-inter)" }}
        >
          Book a free 30-minute strategy call. No pressure, no commitment. Just
          an honest look at your online presence and a clear plan to improve it.
        </p>

        <Link
          href="/contact"
          className="inline-block bg-[#b83a2e] hover:bg-[#962f25] text-white text-[11px] font-black uppercase tracking-[0.2em] px-10 py-5 rounded-sm transition-colors duration-200 shadow-xl shadow-[#b83a2e]/25"
          style={{ fontFamily: "var(--font-montserrat)" }}
        >
          Book My Free Strategy Call
        </Link>

        <p
          className="mt-5 text-[11px] text-white/25"
          style={{ fontFamily: "var(--font-inter)" }}
        >
          No credit card required · 30-minute call · Real strategy, not a sales
          pitch
        </p>
      </div>
    </section>
  );
}
