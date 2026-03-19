import { OTHER_CLIENTS } from "@/lib/data";

export default function OtherClients() {
  return (
    <section
      className="py-16 border-t border-white/5"
      style={{ background: "linear-gradient(to bottom, #16101a, #0e0e14)" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 text-center">
        <p
          className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/30 mb-8"
          style={{ fontFamily: "var(--font-montserrat)" }}
        >
          We also work with
        </p>
        <div className="flex flex-wrap items-center justify-center gap-6">
          {OTHER_CLIENTS.map((client) => (
            <div
              key={client.label}
              className="flex items-center gap-2 px-5 py-2.5 border border-white/8 rounded-sm hover:border-white/20 transition-colors duration-200 bg-white/2"
            >
              <span className="text-base">{client.icon}</span>
              <span
                className="text-[11px] font-semibold uppercase tracking-[0.1em] text-white/30"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                {client.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
