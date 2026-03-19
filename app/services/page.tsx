import Link from "next/link";
import { SERVICES, PROCESS_STEPS } from "@/lib/data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services | Ambassador Digital Marketer",
  description:
    "Explore our restaurant marketing services — Local SEO, Social Media, Paid Ads, Reputation Management, and more.",
};

export default function ServicesPage() {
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
              What We Offer
            </span>
          </div>
          <h1
            className="text-[clamp(40px,6vw,72px)] font-black uppercase leading-tight tracking-tight text-white"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Our Services
          </h1>
          <p
            className="mt-4 text-[15px] text-white/45 max-w-lg leading-relaxed"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Every service we offer is designed with one goal: bringing more
            paying customers through your door.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-[#0e0e14]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/7">
            {SERVICES.map((service) => (
              <div
                key={service.id}
                className="bg-[#0e0e14] p-10 hover:bg-[#b83a2e]/5 transition-colors duration-300 group"
              >
                <span className="text-3xl block mb-6">{service.icon}</span>
                <h2
                  className="text-[14px] font-black uppercase tracking-[0.1em] text-white mb-3 group-hover:text-[#b83a2e] transition-colors"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  {service.title}
                </h2>
                <p
                  className="text-[13px] text-white/50 leading-relaxed mb-6"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  {service.fullDesc}
                </p>
                <ul className="space-y-2">
                  {service.benefits.map((b) => (
                    <li
                      key={b}
                      className="flex items-center gap-2 text-[12px] text-white/35"
                      style={{ fontFamily: "var(--font-inter)" }}
                    >
                      <span className="w-1 h-1 bg-[#b83a2e] rounded-full flex-shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section
        className="py-24"
        style={{ background: "linear-gradient(to bottom, #16101a, #0e0e14)" }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div
            className="flex items-center gap-3 mb-5"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            <span className="block w-6 h-px bg-[#b83a2e]" />
            <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-[#b83a2e]">
              How We Work
            </span>
          </div>
          <h2
            className="text-[clamp(28px,4vw,48px)] font-black uppercase leading-tight tracking-tight text-white mb-16"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Our Process
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/7">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.step}
                className="bg-[#0e0e14] p-8 hover:bg-white/2 transition-colors"
              >
                <div
                  className="text-[11px] font-bold tracking-[0.2em] text-[#b83a2e]/50 mb-4"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  {step.step}
                </div>
                <h3
                  className="text-[13px] font-black uppercase tracking-[0.08em] text-white mb-3"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  {step.title}
                </h3>
                <p
                  className="text-[13px] text-white/40 leading-relaxed"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#0e0e14] border-t border-white/5">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h2
            className="text-[clamp(24px,3.5vw,40px)] font-black uppercase tracking-tight text-white mb-4"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Not Sure Which Service
            <br />
            <span className="text-white/25">Is Right for You?</span>
          </h2>
          <p
            className="text-[13px] text-white/40 mb-8"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Book a free strategy call and we&apos;ll tell you exactly what your
            restaurant needs — no fluff, no pressure.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-[#b83a2e] hover:bg-[#962f25] text-white text-[10px] font-black uppercase tracking-[0.2em] px-8 py-4 rounded-sm transition-colors duration-200"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Let&apos;s Talk
          </Link>
        </div>
      </section>
    </>
  );
}
