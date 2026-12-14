import Link from "next/link";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";

const shopLinks = [
  { name: "Shop all", href: "/shop" },
  { name: "New arrivals", href: "/new-arrivals" },
  { name: "Best sellers", href: "/collections/best-sellers" },
  { name: "Senator wears", href: "/collections/senator-wears" },
  { name: "Native wears", href: "/collections/native-wears" },
];

const informationLinks = [
  { name: "Our story", href: "/about" },
  { name: "Custom tailoring", href: "/custom" },
  { name: "Contact", href: "/contact" },
  { name: "Privacy", href: "/privacy" },
  { name: "Returns", href: "/returns" },
];

export default function Footer() {
  return (
    <footer className="bg-brand-charcoal text-brand-ivory">
      <div className="h-px bg-brand-champagne" />
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.9fr_1.1fr] lg:gap-12">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link
              href="/"
              className="inline-block text-2xl font-semibold tracking-[0.2em] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-champagne"
            >
              EMIFEX
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-6 text-brand-ivory/65">
              Considered fashion, crafted with care. Made for the moments that
              make you feel most like yourself.
            </p>
            <Link
              href="/collections"
              className="mt-6 inline-flex min-h-10 items-center gap-2 text-sm font-medium text-brand-champagne transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-champagne"
            >
              Explore the collection
              <ArrowUpRight aria-hidden="true" size={16} />
            </Link>
          </div>

          <nav aria-label="Shop">
            <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-brand-champagne">
              Shop
            </h2>
            <ul className="mt-5 space-y-3">
              {shopLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-brand-ivory/70 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-champagne"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Information">
            <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-brand-champagne">
              Information
            </h2>
            <ul className="mt-5 space-y-3">
              {informationLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-brand-ivory/70 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-champagne"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/terms"
                  className="text-sm text-brand-ivory/70 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-champagne"
                >
                  Terms of service
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-brand-champagne">
              Visit or get in touch
            </h2>
            <p className="mt-5 flex items-center gap-3 text-sm text-brand-ivory/70">
              <MapPin aria-hidden="true" className="h-4 w-4 shrink-0 text-brand-champagne" />
              Lagos, Nigeria
            </p>
            <a
              href="mailto:hello@emifex.com"
              className="mt-4 inline-flex min-h-10 items-center gap-3 text-sm text-brand-ivory/70 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-champagne"
            >
              <Mail aria-hidden="true" className="h-4 w-4 shrink-0 text-brand-champagne" />
              hello@emifex.com
            </a>
            <p className="mt-4 text-xs leading-5 text-brand-ivory/45">
              For appointments and custom enquiries, our team is happy to help.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-5 text-xs text-brand-ivory/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} EMIFEX Creations. All rights reserved.</p>
          <p>Designed with intention in Lagos.</p>
        </div>
      </div>
    </footer>
  );
}
