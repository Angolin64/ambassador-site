import Link from "next/link";
import { SERVICES } from "@/lib/data";

export default function ServicesOverview() {
  return (
    <section
      className="py-24"
      style={{
        background: "linear-gradient(to bottom, #16101a, #0e0e14)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div
              className="flex items-center gap-3 mb-5"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              <span className="block w-6 h-px bg-[#b83a2e]" />
              <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-[#b83a2e]">
                What We Do
              </span>
            </div>
            <h2
              className="text-[clamp(32px,5vw,56px)] font-black uppercase leading-tight tracking-tight text-white"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              Services Built for
              <br />
              <span className="text-white/20">Restaurant Growth</span>
            </h2>
          </div>
          <Link
            href="/services"
            className="hidden md:inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 hover:text-white transition-colors border-b border-white/15 pb-0.5 self-end mb-1"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            See All Services →
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/7">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="bg-[#0e0e14] p-8 group hover:bg-[#b83a2e]/5 transition-colors duration-300"
            >
              <span className="text-2xl mb-5 block">{service.icon}</span>
              <h3
                className="text-[12px] font-black uppercase tracking-[0.1em] text-white mb-3 group-hover:text-[#b83a2e] transition-colors"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                {service.title}
              </h3>
              <p
                className="text-[13px] text-white/40 leading-relaxed"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                {service.shortDesc}
              </p>
            </div>
          ))}
        </div>

        {/* Mobile CTA */}
        <div className="mt-8 text-center md:hidden">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-white/40 hover:text-white transition-colors border-b border-white/15 pb-0.5"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            See All Services →
          </Link>
        </div>
      </div>
    </section>
  );
}
