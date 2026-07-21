import { Facebook, Instagram, Youtube, MapPin, Phone, Mail, Globe } from "lucide-react";
import { business, navLinks, packages } from "../data/content";

const SOCIALS = [
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Youtube, href: "#", label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-ivory-soft/80 relative">
      {/* CTA strip */}
      <div className="border-b border-ivory-soft/10">
        <div className="max-w-7xl mx-auto section-pad py-10 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <p className="eyebrow mb-2">Come see it for yourself</p>
            <h3 className="text-ivory-soft font-display text-2xl sm:text-3xl">
              Ready for a magical backwater evening?
            </h3>
          </div>
          <div className="flex gap-3 shrink-0">
            <a
              href={`https://wa.me/${business.whatsapp}`}
              className="inline-flex items-center gap-2 bg-brass hover:bg-brass-light text-ink font-semibold text-sm px-5 py-3 rounded-full transition-colors"
            >
              Book on WhatsApp
            </a>
            <a
              href={`tel:${business.phoneRaw}`}
              className="inline-flex items-center gap-2 border border-ivory-soft/25 hover:bg-ivory-soft/10 text-ivory-soft font-semibold text-sm px-5 py-3 rounded-full transition-colors"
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
              className="h-12 w-12 object-contain rounded-full bg-ivory-soft p-1"
            />
            <div className="flex flex-col leading-none">
              <span className="text-ivory-soft font-display text-lg">Alpy</span>
              <span className="text-brass font-display italic text-base -mt-0.5">
                Shikara
              </span>
            </div>
          </div>
          <p className="text-sm leading-relaxed max-w-xs">
            Private shikara rides on the Alappuzha backwaters — quiet water,
            local captains, no crowds.
          </p>
          <div className="flex gap-3 mt-5">
            {SOCIALS.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="w-9 h-9 flex items-center justify-center rounded-full bg-ivory-soft/10 hover:bg-brass hover:text-ink transition-colors"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="text-ivory-soft font-semibold mb-4 text-sm tracking-wide uppercase">
            Quick Links
          </h4>
          <ul className="space-y-2.5 text-sm">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a href={link.to} className="hover:text-brass transition-colors">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Packages */}
        <div>
          <h4 className="text-ivory-soft font-semibold mb-4 text-sm tracking-wide uppercase">
            Our Packages
          </h4>
          <ul className="space-y-2.5 text-sm">
            {packages.slice(0, 6).map((pkg) => (
              <li key={pkg.id}>
                <a href="/rides-and-packages" className="hover:text-brass transition-colors">
                  {pkg.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-ivory-soft font-semibold mb-4 text-sm tracking-wide uppercase">
            Contact Info
          </h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin size={16} className="mt-0.5 shrink-0 text-brass" />
              <span>{business.address}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone size={16} className="shrink-0 text-brass" />
              <a href={`tel:${business.phoneRaw}`} className="hover:text-brass transition-colors">
                {business.phone}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone size={16} className="shrink-0 text-brass" />
              <a href={`tel:${business.altPhone.replace(/\s/g, "")}`} className="hover:text-brass transition-colors">
                {business.altPhone}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail size={16} className="shrink-0 text-brass" />
              <a href={`mailto:${business.email}`} className="hover:text-brass transition-colors">
                {business.email}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Globe size={16} className="shrink-0 text-brass" />
              <span>{business.hours}</span>
            </li>
          </ul>
        </div>

        {/* Map */}
        <div className="sm:col-span-2 lg:col-span-1">
          <h4 className="text-ivory-soft font-semibold mb-4 text-sm tracking-wide uppercase">
            Our Location
          </h4>
          <div className="rounded-xl2 overflow-hidden border border-ivory-soft/15 h-40 w-full">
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
      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/55">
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