import ContactForm from "@/components/contact/ContactForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book a Free Strategy Call | Ambassador Digital Marketer",
  description:
    "Book your free 30-minute strategy call with Ambassador Digital Marketer. No pressure, no commitment — just a real plan for your restaurant.",
};

export default function ContactPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="relative pt-36 pb-8 overflow-hidden">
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
              Get Started
            </span>
          </div>
          <h1
            className="text-[clamp(36px,5.5vw,64px)] font-black uppercase leading-tight tracking-tight text-white"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Book Your Free
            <br />
            <span className="text-[#b83a2e]">Strategy Call.</span>
          </h1>
        </div>
      </section>

      {/* Form + Info */}
      <section className="py-16 bg-[#0e0e14]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

            {/* Left — What to expect */}
            <div className="lg:sticky lg:top-24">
              <h2
                className="text-[18px] font-black uppercase tracking-tight text-white mb-6"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                What to Expect
              </h2>

              <ul className="space-y-5 mb-10">
                {[
                  {
                    num: "01",
                    title: "A full audit of your online presence",
                    desc: "We review your Google profile, social media, website, and reputation before the call.",
                  },
                  {
                    num: "02",
                    title: "An honest assessment",
                    desc: "We tell you exactly where you're losing customers and why — no sugarcoating.",
                  },
                  {
                    num: "03",
                    title: "A clear plan of action",
                    desc: "You'll leave with specific, actionable steps — whether you work with us or not.",
                  },
                  {
                    num: "04",
                    title: "Zero pressure",
                    desc: "This is a conversation, not a sales pitch. If we're not a fit, we'll tell you.",
                  },
                ].map((item) => (
                  <li key={item.num} className="flex gap-5">
                    <div
                      className="text-[11px] font-bold tracking-[0.2em] text-[#b83a2e]/50 pt-0.5 flex-shrink-0"
                      style={{ fontFamily: "var(--font-montserrat)" }}
                    >
                      {item.num}
                    </div>
                    <div>
                      <div
                        className="text-[13px] font-bold text-white mb-1"
                        style={{ fontFamily: "var(--font-montserrat)" }}
                      >
                        {item.title}
                      </div>
                      <div
                        className="text-[12px] text-white/40 leading-relaxed"
                        style={{ fontFamily: "var(--font-inter)" }}
                      >
                        {item.desc}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Social / contact info */}
              <div className="pt-8 border-t border-white/7">
                <p
                  className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 mb-4"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  Or reach us directly
                </p>
                <div className="flex flex-col gap-2">
                  <a
                    href="mailto:hello@ambassadordigitalmarketer.com"
                    className="text-[13px] text-white/40 hover:text-white transition-colors"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    hello@ambassadordigitalmarketer.com
                  </a>
                </div>
              </div>
            </div>

            {/* Right — Form */}
            <div className="bg-white/2 border border-white/7 rounded-sm p-8 md:p-10">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
