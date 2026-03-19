import Link from "next/link";
import { STATS } from "@/lib/data";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Background layers */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, #0e0e14 0%, #16101a 45%, #12101a 70%, #0e0e14 100%)",
        }}
      />
      {/* Grid texture */}
      <div className="absolute inset-0 grid-texture" />
      {/* Red glow top-right */}
      <div
        className="absolute top-[-100px] right-[-80px] w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(184,58,46,0.13) 0%, transparent 65%)",
        }}
      />
      {/* Purple glow bottom-left */}
      <div
        className="absolute bottom-[-60px] left-[100px] w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(100,50,160,0.07) 0%, transparent 70%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pt-28 pb-40">
        {/* Eyebrow */}
        <div
          className="flex items-center gap-3 mb-8"
          style={{ fontFamily: "var(--font-montserrat)" }}
        >
          <span className="block w-8 h-px bg-[#b83a2e]" />
          <span className="text-[10px] font-bold tracking-[0.35em] uppercase text-[#b83a2e]">
            Digital Marketing for Restaurants
          </span>
        </div>

        {/* Headline */}
        <h1
          className="text-[clamp(52px,8.5vw,96px)] font-black uppercase leading-[0.95] tracking-tight text-white mb-8 max-w-3xl"
          style={{ fontFamily: "var(--font-montserrat)" }}
        >
          More
          <br />
          <span className="text-[#b83a2e]">Customers.</span>
          <br />
          <span className="text-white/20">No Excuses.</span>
        </h1>

        {/* Subheadline */}
        <p
          className="text-[15px] text-white/50 leading-relaxed max-w-md mb-10"
          style={{ fontFamily: "var(--font-inter)" }}
        >
          We take restaurants from invisible to fully booked — with proven
          digital strategies that deliver measurable results in 90 days or we
          work for free.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 items-start">
          <Link
            href="/contact"
            className="inline-block bg-[#b83a2e] hover:bg-[#962f25] text-white text-[10px] font-black uppercase tracking-[0.2em] px-8 py-4 rounded-sm transition-colors duration-200 shadow-lg shadow-[#b83a2e]/25"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Book Your Free Strategy Call
          </Link>
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.15em] text-white/40 hover:text-white transition-colors duration-200 border-b border-white/15 pb-0.5"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            See Case Studies →
          </Link>
        </div>
      </div>

      {/* Stats bar */}
      <div className="absolute bottom-0 left-0 right-0 z-10 border-t border-white/7">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATS.map((stat) => (
            <div key={stat.label}>
              <div
                className="text-3xl font-black text-white tracking-tight leading-none"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                {stat.value.replace(/(\+|x|d|%)/, "")}
                <span className="text-[#b83a2e]">
                  {stat.value.match(/(\+|x|d|%)/)?.[0] ?? ""}
                </span>
              </div>
              <div
                className="text-[9px] font-semibold uppercase tracking-[0.15em] text-white/30 mt-1"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Vertical decorative line */}
      <div className="absolute right-10 top-28 bottom-28 hidden lg:flex flex-col items-center gap-2 z-10">
        <span className="w-px h-full bg-gradient-to-b from-transparent via-[#b83a2e]/30 to-transparent" />
      </div>
    </section>
  );
}
