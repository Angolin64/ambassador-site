import { PAIN_POINTS } from "@/lib/data";

export default function PainPoints() {
  return (
    <section className="py-24 bg-[#0e0e14]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section label */}
        <div
          className="flex items-center gap-3 mb-5"
          style={{ fontFamily: "var(--font-montserrat)" }}
        >
          <span className="block w-6 h-px bg-[#b83a2e]" />
          <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-[#b83a2e]">
            The Problem
          </span>
        </div>

        <h2
          className="text-[clamp(32px,5vw,56px)] font-black uppercase leading-tight tracking-tight text-white mb-12"
          style={{ fontFamily: "var(--font-montserrat)" }}
        >
          Do Any of These
          <br />
          <span className="text-white/20">Sound Familiar?</span>
        </h2>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border border-white/7 divide-y divide-white/7 sm:divide-x-0 lg:divide-x lg:divide-y-0">
          {PAIN_POINTS.map((point, idx) => (
            <div
              key={point.id}
              className={`p-8 group hover:bg-[#b83a2e]/5 transition-colors duration-300 ${
                idx < 3 && idx >= 0
                  ? "sm:border-b sm:border-white/7 lg:border-b-0"
                  : ""
              } ${idx % 2 === 0 ? "sm:border-r sm:border-white/7 lg:border-r-0" : ""}`}
            >
              <div
                className="text-[11px] font-bold tracking-[0.2em] text-[#b83a2e]/50 mb-4 group-hover:text-[#b83a2e]/80 transition-colors"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                {point.id}
              </div>
              <h3
                className="text-[13px] font-black uppercase tracking-[0.08em] text-white mb-3"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                {point.title}
              </h3>
              <p
                className="text-[13px] text-white/40 leading-relaxed"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                {point.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
