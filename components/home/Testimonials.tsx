// TODO: Replace placeholder testimonials with real ones in lib/data.ts
import { TESTIMONIALS } from "@/lib/data";

export default function Testimonials() {
  return (
    <section className="py-24 bg-[#0e0e14]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div
          className="flex items-center gap-3 mb-5"
          style={{ fontFamily: "var(--font-montserrat)" }}
        >
          <span className="block w-6 h-px bg-[#b83a2e]" />
          <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-[#b83a2e]">
            Client Stories
          </span>
        </div>
        <h2
          className="text-[clamp(32px,5vw,56px)] font-black uppercase leading-tight tracking-tight text-white mb-14"
          style={{ fontFamily: "var(--font-montserrat)" }}
        >
          What Restaurant
          <br />
          <span className="text-white/20">Owners Are Saying</span>
        </h2>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/7">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="bg-[#0e0e14] p-8 flex flex-col gap-6 hover:bg-white/2 transition-colors duration-300"
            >
              {/* Quote mark */}
              <span
                className="text-5xl font-black text-[#b83a2e]/30 leading-none select-none"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                "
              </span>
              <p
                className="text-[14px] text-white/60 leading-relaxed flex-1 -mt-4"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                {t.quote}
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-white/7">
                {/* Avatar placeholder */}
                <div className="w-9 h-9 rounded-full bg-[#b83a2e]/20 border border-[#b83a2e]/30 flex items-center justify-center flex-shrink-0">
                  <span
                    className="text-[11px] font-black text-[#b83a2e]"
                    style={{ fontFamily: "var(--font-montserrat)" }}
                  >
                    {t.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <div
                    className="text-[11px] font-bold text-white"
                    style={{ fontFamily: "var(--font-montserrat)" }}
                  >
                    {t.name}
                  </div>
                  <div
                    className="text-[10px] text-white/30"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    {t.title} · {t.restaurant}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
