// TODO: Replace placeholder team data (photos, bios) in lib/data.ts
import Link from "next/link";
import { TEAM, VALUES } from "@/lib/data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Ambassador Digital Marketer",
  description:
    "Meet the team behind Ambassador Digital Marketer — dedicated to helping restaurants grow their online presence.",
};

export default function AboutPage() {
  return (
    <>
      {/* Page Hero / Mission */}
      <section className="relative pt-36 pb-24 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, #0e0e14 0%, #16101a 50%, #0e0e14 100%)",
          }}
        />
        <div className="grid-texture absolute inset-0 opacity-60" />
        <div
          className="absolute top-0 right-0 w-[500px] h-[500px] pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(184,58,46,0.09) 0%, transparent 65%)",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
          <div
            className="flex items-center gap-3 mb-5"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            <span className="block w-6 h-px bg-[#b83a2e]" />
            <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-[#b83a2e]">
              Our Story
            </span>
          </div>
          <h1
            className="text-[clamp(40px,6vw,72px)] font-black uppercase leading-tight tracking-tight text-white mb-8 max-w-2xl"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            We Started Because
            <br />
            <span className="text-[#b83a2e]">Restaurants Deserve</span>
            <br />
            <span className="text-white/25">Better Marketing.</span>
          </h1>

          <div className="max-w-2xl">
            <p
              className="text-[15px] text-white/50 leading-relaxed mb-5"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              We&apos;ve seen too many great restaurants fail — not because the
              food was bad, but because nobody could find them. The restaurant
              industry deserves a marketing partner that actually understands the
              business: the margins, the hustle, the seasonality, the local
              community.
            </p>
            <p
              className="text-[15px] text-white/50 leading-relaxed"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Ambassador was built to be that partner. We combine deep digital
              marketing expertise with real restaurant industry knowledge to
              deliver strategies that actually work — measured in reservations
              and revenue, not likes and impressions.
            </p>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-[#0e0e14]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div
            className="flex items-center gap-3 mb-5"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            <span className="block w-6 h-px bg-[#b83a2e]" />
            <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-[#b83a2e]">
              The Team
            </span>
          </div>
          <h2
            className="text-[clamp(28px,4vw,48px)] font-black uppercase leading-tight tracking-tight text-white mb-14"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            The People Behind
            <br />
            <span className="text-white/25">Your Results</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/7 max-w-3xl">
            {TEAM.map((member) => (
              <div key={member.id} className="bg-[#0e0e14] p-10">
                {/* Avatar */}
                <div className="w-16 h-16 rounded-sm bg-[#b83a2e]/15 border border-[#b83a2e]/25 flex items-center justify-center mb-6">
                  <span
                    className="text-2xl font-black text-[#b83a2e]"
                    style={{ fontFamily: "var(--font-montserrat)" }}
                  >
                    {member.name.charAt(0)}
                  </span>
                </div>
                <h3
                  className="text-[16px] font-black uppercase tracking-tight text-white"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  {member.name}
                </h3>
                <div
                  className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#b83a2e] mt-1 mb-4"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  {member.title}
                </div>
                <p
                  className="text-[13px] text-white/45 leading-relaxed"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section
        className="py-20 border-t border-white/5"
        style={{ background: "linear-gradient(to bottom, #16101a, #0e0e14)" }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div
            className="flex items-center gap-3 mb-5"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            <span className="block w-6 h-px bg-[#b83a2e]" />
            <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-[#b83a2e]">
              What We Stand For
            </span>
          </div>
          <h2
            className="text-[clamp(28px,4vw,48px)] font-black uppercase leading-tight tracking-tight text-white mb-14"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Our Values
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/7">
            {VALUES.map((v) => (
              <div key={v.title} className="bg-[#0e0e14] p-8 hover:bg-white/2 transition-colors">
                <div className="w-8 h-px bg-[#b83a2e] mb-5" />
                <h3
                  className="text-[13px] font-black uppercase tracking-[0.08em] text-white mb-3"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  {v.title}
                </h3>
                <p
                  className="text-[13px] text-white/40 leading-relaxed"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  {v.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link
              href="/contact"
              className="inline-block bg-[#b83a2e] hover:bg-[#962f25] text-white text-[10px] font-black uppercase tracking-[0.2em] px-8 py-4 rounded-sm transition-colors duration-200"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              Work With Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
