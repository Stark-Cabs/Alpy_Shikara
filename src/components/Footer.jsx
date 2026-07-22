import { Facebook, Instagram, Youtube, MapPin, Phone, Mail, Globe } from "lucide-react";
import { business, navLinks, packages } from "../data/content";

const SOCIALS = [
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Youtube, href: "#", label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="bg-sand text-ink/70 relative">
      {/* CTA strip */}
      <div className="border-b border-ink/10">
        <div className="max-w-7xl mx-auto section-pad py-10 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <p className="eyebrow mb-2">Come see it for yourself</p>
            <h3 className="text-ink font-display text-2xl sm:text-3xl">
              Ready for a magical backwater evening?
            </h3>
          </div>
          <div className="flex gap-3 shrink-0">
            <a
              href={`https://wa.me/${business.whatsapp}`}
              className="btn-primary-base px-5 py-3 text-sm"
            >
              Book on WhatsApp
            </a>
            <a
              href={`tel:${business.phoneRaw}`}
              className="btn-outline-dark-base px-5 py-3 text-sm"
            >
              <Phone size={15} />
              Call Us
            </a>
          </div>
        </div>
      </div>

      {/* Main grid */}
      <div className="max-w-7xl mx-auto section-pad py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
        {/* Brand */}
        <div className="lg:col-span-1 sm:col-span-2">
          <div className="flex items-center gap-3 mb-4">
            <img
              src="/logo.png"
              alt={business.name}
              className="h-12 w-12 object-contain rounded-full bg-ivory-soft p-1 shadow-soft"
            />
            <div className="flex flex-col leading-none">
              <span className="text-ink font-display text-lg">Alpy</span>
              <span className="text-rosewood font-display italic text-base -mt-0.5">
                Shikara
              </span>
            </div>
          </div>
          <p className="text-sm leading-relaxed max-w-xs text-ink/65">
            Private shikara rides on the Alappuzha backwaters — quiet water,
            local captains, no crowds.
          </p>
          <div className="flex gap-3 mt-5">
            {SOCIALS.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="w-9 h-9 flex items-center justify-center rounded-full bg-ink/6 text-ink/70 hover:bg-teal hover:text-ivory-soft transition-colors"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="text-ink font-semibold mb-4 text-sm tracking-wide uppercase">
            Quick Links
          </h4>
          <ul className="space-y-2.5 text-sm">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a href={link.to} className="hover:text-teal-dark transition-colors">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Packages */}
        <div>
          <h4 className="text-ink font-semibold mb-4 text-sm tracking-wide uppercase">
            Our Packages
          </h4>
          <ul className="space-y-2.5 text-sm">
            {packages.slice(0, 6).map((pkg) => (
              <li key={pkg.id}>
                <a href="/rides-and-packages" className="hover:text-teal-dark transition-colors">
                  {pkg.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-ink font-semibold mb-4 text-sm tracking-wide uppercase">
            Contact Info
          </h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin size={16} className="mt-0.5 shrink-0 text-teal-dark" />
              <span>{business.address}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone size={16} className="shrink-0 text-teal-dark" />
              <a href={`tel:${business.phoneRaw}`} className="hover:text-teal-dark transition-colors">
                {business.phone}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone size={16} className="shrink-0 text-teal-dark" />
              <a href={`tel:${business.altPhone.replace(/\s/g, "")}`} className="hover:text-teal-dark transition-colors">
                {business.altPhone}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail size={16} className="shrink-0 text-teal-dark" />
              <a href={`mailto:${business.email}`} className="hover:text-teal-dark transition-colors">
                {business.email}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Globe size={16} className="shrink-0 text-teal-dark" />
              <span>{business.hours}</span>
            </li>
          </ul>
        </div>

        {/* Map */}
        <div className="sm:col-span-2 lg:col-span-1">
          <h4 className="text-ink font-semibold mb-4 text-sm tracking-wide uppercase">
            Our Location
          </h4>
          <div className="rounded-xl2 overflow-hidden border border-ink/12 h-40 w-full shadow-soft">
            <iframe
              title={`${business.name} location`}
              src={business.mapEmbed}
              className="w-full h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-ink/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ink/50">
          <p>© {new Date().getFullYear()} Alpy Shikara. All Rights Reserved.</p>
          <div className="flex gap-5">
            <p className="footer-bottom-links">
              Crafted with <span className="footer-heart"> ♥ </span> by Adithyan
            </p>
          </div>
        </div>
      </div>
      <style>
        {`
.footer-heart {
  display: inline-block;
  color: #ff4d6d;
  margin: 0 2px;
  animation: heartbeat 2s ease-in-out infinite;
}

@keyframes heartbeat {

  0%,
  100% {
    transform: scale(1);
  }

  25% {
    transform: scale(1.15);
  }

  50% {
    transform: scale(1);
  }

  75% {
    transform: scale(1.15);
  }
}`}
      </style>
    </footer>
  );
}