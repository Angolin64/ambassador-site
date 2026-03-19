// TODO: Replace placeholder case studies with real data in lib/data.ts
import Link from "next/link";
import { CASE_STUDIES } from "@/lib/data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Case Studies | Ambassador Digital Marketer",
  description:
    "Real results from real restaurants. See how Ambassador has helped restaurants grow their online presence and revenue.",
};

export default function CaseStudiesPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="relative pt-36 pb-20 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, #0e0e14 0%, #16101a 50%, #0e0e14 100%)",
          }}
        />
        <div className="grid-texture absolute inset-0 opacity-60" />
        <div
          className="absolute top-0 right-0 w-[400px] h-[400px] pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(184,58,46,0.1) 0%, transparent 65%)",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
          <div
            className="flex items-center gap-3 mb-5"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            <span className="block w-6 h-px bg-[#b83a2e]" />
            <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-[#b83a2e]">
              Proven Results
            </span>
          </div>
          <h1
            className="text-[clamp(40px,6vw,72px)] font-black uppercase leading-tight tracking-tight text-white"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Real Results.
          </h1>
          <p
            className="mt-4 text-[15px] text-white/45 max-w-lg leading-relaxed"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            See how we&apos;ve helped restaurants like yours attract more
            customers, build their reputation, and grow their revenue.
          </p>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20 bg-[#0e0e14]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col gap-px bg-white/7">
          {CASE_STUDIES.map((cs) => (
            <div key={cs.id} className="bg-[#0e0e14] p-10 md:p-14">
              {/* Header */}
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-10">
                <div>
                  <div
                    className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#b83a2e] mb-2"
                    style={{ fontFamily: "var(--font-montserrat)" }}
                  >
                    {cs.location} · {cs.timeframe}
                  </div>
                  <h2
                    className="text-[22px] font-black uppercase tracking-tight text-white"
                    style={{ fontFamily: "var(--font-montserrat)" }}
                  >
                    {cs.restaurant}
                  </h2>
                </div>
                {/* Results badge strip */}
                <div className="flex gap-4 flex-wrap">
                  {cs.results.map((r) => (
                    <div
                      key={r.label}
                      className="text-center px-5 py-3 border border-[#b83a2e]/25 bg-[#b83a2e]/5 rounded-sm"
                    >
                      <div
                        className="text-xl font-black text-[#b83a2e]"
                        style={{ fontFamily: "var(--font-montserrat)" }}
                      >
                        {r.metric}
                      </div>
                      <div
                        className="text-[9px] uppercase tracking-[0.15em] text-white/35 mt-0.5"
                        style={{ fontFamily: "var(--font-montserrat)" }}
                      >
                        {r.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div>
                  <h3
                    className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 mb-3"
                    style={{ fontFamily: "var(--font-montserrat)" }}
                  >
                    The Challenge
                  </h3>
                  <p
                    className="text-[14px] text-white/55 leading-relaxed"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    {cs.challenge}
                  </p>
                </div>
                <div>
                  <h3
                    className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 mb-3"
                    style={{ fontFamily: "var(--font-montserrat)" }}
                  >
                    Our Solution
                  </h3>
                  <p
                    className="text-[14px] text-white/55 leading-relaxed"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    {cs.solution}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#0a0a10] border-t border-white/5">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h2
            className="text-[clamp(24px,3.5vw,40px)] font-black uppercase tracking-tight text-white mb-4"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Ready to Be Our
            <br />
            <span className="text-[#b83a2e]">Next Success Story?</span>
          </h2>
          <p
            className="text-[13px] text-white/40 mb-8"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Book a free strategy call and let&apos;s talk about what results we
            can achieve together.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-[#b83a2e] hover:bg-[#962f25] text-white text-[10px] font-black uppercase tracking-[0.2em] px-8 py-4 rounded-sm transition-colors duration-200"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Book My Free Strategy Call
          </Link>
        </div>
      </section>
    </>
  );
}
