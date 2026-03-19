import Link from "next/link";
import Image from "next/image";

const NAV_LINKS = [
  { href: "/services", label: "Services" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#0a0a10]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          {/* Logo */}
          <div>
            <Link href="/" className="flex items-center">
              <Image
                src="/logo.png"
                alt="Ambassador"
                width={140}
                height={36}
                className="h-8 w-auto object-contain"
              />
            </Link>
            <p
              className="mt-3 text-[11px] text-white/30 max-w-xs leading-relaxed"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Digital marketing for restaurants that want real results — not
              just likes.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[11px] font-semibold uppercase tracking-[0.15em] text-white/30 hover:text-white transition-colors"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p
            className="text-[11px] text-white/20"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            © {new Date().getFullYear()} Ambassador Digital Marketer. All rights
            reserved.
          </p>
          <Link
            href="/contact"
            className="text-[10px] font-black uppercase tracking-[0.2em] text-[#b83a2e] hover:text-[#d44438] transition-colors"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Book a Free Strategy Call →
          </Link>
        </div>
      </div>
    </footer>
  );
}
