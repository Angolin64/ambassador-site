// TODO: Replace placeholder names with real restaurant logos in /public/logos/
// Add <Image> tags with actual logo files once provided

const PLACEHOLDER_RESTAURANTS = [
  "La Mesa Restaurant",
  "Golden Garden Kitchen",
  "Sofía's Bistro",
  "El Fogón Grill",
  "Casa Blanca",
  "The Urban Kitchen",
  "Sabor Latino",
  "The Spice Route",
];

export default function ClientLogos() {
  // Duplicate for seamless marquee loop
  const items = [...PLACEHOLDER_RESTAURANTS, ...PLACEHOLDER_RESTAURANTS];

  return (
    <section className="py-12 border-y border-white/5 bg-[#0c0c12] overflow-hidden">
      <p
        className="text-center text-[9px] font-semibold uppercase tracking-[0.3em] text-white/25 mb-8"
        style={{ fontFamily: "var(--font-montserrat)" }}
      >
        Trusted by restaurants across the region
      </p>

      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-r from-[#0c0c12] to-transparent pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-l from-[#0c0c12] to-transparent pointer-events-none" />

        <div className="flex animate-marquee whitespace-nowrap">
          {items.map((name, i) => (
            <div
              key={i}
              className="inline-flex items-center mx-10 px-6 py-3 border border-white/8 rounded-sm bg-white/2 hover:border-white/20 hover:bg-white/5 transition-all duration-300 cursor-default"
            >
              <span
                className="text-[11px] font-bold uppercase tracking-[0.15em] text-white/30 hover:text-white/60 transition-colors duration-300"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                {name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
