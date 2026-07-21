import {
  Ship,
  UserCheck,
  ShieldCheck,
  IndianRupee,
  Sun,
  Sunset,
  Palmtree,
  Waves,
  Umbrella,
  Anchor,
  Clock,
  Users,
  Check,
  ArrowRight,
  MessageCircle,
  Camera,
  Droplet,
  Coffee,
  Sparkles,
} from "lucide-react";

import SEO from "../components/SEO";
import Reveal from "../components/Reveal";
import {
  business,
  packages,
  addOns,
  ridesHeroBadges,
  packageIncludes,
  importantNotes,
  media,
} from "../data/content";

const HERO_BADGE_ICONS = [Ship, UserCheck, ShieldCheck, IndianRupee];
const PACKAGE_ICONS = { sunrise: Sun, sunset: Sunset, village: Palmtree, canal: Waves, "half-day": Umbrella, "full-day": Anchor };
const INCLUDE_ICONS = [Ship, ShieldCheck, UserCheck, Droplet, Coffee, Sparkles, Camera];

const waLink = (message) =>
  `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`;

function RideCard({ pkg, index }) {
  const Icon = PACKAGE_ICONS[pkg.id] ?? Ship;
  return (
    <Reveal delay={index * 80} className="h-full">
      <article className="h-full flex flex-col bg-white rounded-xl2 border border-ink/5 shadow-soft hover:shadow-soft-lg transition-shadow duration-500 pb-6">
        <div className="relative">
          <div className="aspect-[4/3] rounded-xl2 overflow-hidden">
            <img
              src={pkg.image}
              alt={pkg.name}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
          <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-brass border-4 border-white shadow-soft flex items-center justify-center">
            <Icon size={19} className="text-ink" />
          </span>
        </div>

        <div className="flex flex-col flex-1 px-6 pt-9 text-center">
          <h3 className="font-display text-lg text-ink">{pkg.name}</h3>

          <ul className="mt-3 space-y-1.5 text-left mx-auto">
            <li className="flex items-center gap-2 text-[13px] text-ink/55">
              <Clock size={13} className="text-brass shrink-0" /> {pkg.duration}
            </li>
            <li className="flex items-center gap-2 text-[13px] text-ink/55">
              <Users size={13} className="text-brass shrink-0" /> {pkg.guests}
            </li>
            <li className="flex items-center gap-2 text-[13px] text-ink/55">
              <Sparkles size={13} className="text-brass shrink-0" /> {pkg.tag}
            </li>
          </ul>

          <p className="mt-3 text-[13.5px] leading-relaxed text-ink/60 flex-1">
            {pkg.description}
          </p>

          <div className="mt-5 pt-4 border-t border-ink/10 flex items-center justify-between">
            <div>
              <span className="text-xl font-display text-ink">₹{pkg.price.toLocaleString("en-IN")}</span>
              <span className="text-[11px] text-ink/45"> /Boat</span>
            </div>
            <a
              href={waLink(`Hi! I'd like to book the ${pkg.name} (₹${pkg.price}).`)}
              className="inline-flex items-center gap-1.5 bg-moss-deep hover:bg-ink text-ivory-soft text-[13px] font-semibold px-4 py-2 rounded-full transition-colors"
            >
              Book Now <MessageCircle size={13} />
            </a>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export default function Rides() {
  return (
    <div className="bg-ivory-soft">
      <SEO
        title="Rides & Packages"
        description="Sunrise, sunset, village, canal, half-day and full-day private shikara cruises on the Alappuzha backwaters — pricing, duration and what's included."
        path="/rides-and-packages"
      />


      {/* ---------------------------------------------------------------- HERO */}
      <section className="relative overflow-hidden pb-24">
        <img
          src={media.hero}
          alt="Shikara boat on the Alappuzha backwaters at sunset"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/75 via-ink/15 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto section-pad pt-40">
          <div className="max-w-2xl">
            <Reveal>
              <p className="eyebrow mb-4">Our Rides &amp; Packages</p>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-ivory-soft leading-[1.05]">
                Choose your perfect backwater experience
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 text-[16px] text-ivory-soft/75 leading-relaxed">
                From peaceful sunrise cruises to full day explorations, we have
                the perfect ride for every traveler.
              </p>
            </Reveal>

            <Reveal delay={220}>
              <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-6">
                {ridesHeroBadges.map((badge, i) => {
                  const Icon = HERO_BADGE_ICONS[i];
                  return (
                    <div key={badge.title} className="flex flex-col gap-2">
                      <span className="w-10 h-10 rounded-full bg-ivory-soft/10 flex items-center justify-center">
                        <Icon size={17} className="text-brass" />
                      </span>
                      <p className="text-[14px] font-semibold text-ivory-soft leading-tight">
                        {badge.title}
                      </p>
                      <p className="text-[12px] text-ivory-soft/50 -mt-1">{badge.note}</p>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </div>

        {/* Custom ride card */}
        <Reveal delay={280} className="relative z-10 max-w-7xl mx-auto section-pad mt-16 lg:mt-0 lg:absolute lg:right-20 lg:bottom-10">
          <div className="glass-light rounded-xl2 p-6 max-w-xs shadow-soft-lg">
            <p className="font-display italic text-brass-dark text-lg">Custom Ride?</p>
            <p className="mt-2 text-[13.5px] text-ink/65 leading-relaxed">
              Have a special request or celebration? We'll create a custom
              experience just for you.
            </p>
            <a
              href={waLink("Hi! I'd like to ask about a custom ride.")}
              className="mt-4 inline-flex items-center gap-2 bg-moss-deep hover:bg-ink text-ivory-soft text-sm font-semibold px-5 py-2.5 rounded-full transition-colors"
            >
              Contact Us <MessageCircle size={14} />
            </a>
          </div>
        </Reveal>
      </section>

      {/* -------------------------------------------------------------- PACKAGES */}
      <section className="section-pad pt-28 pb-10">
        <div className="max-w-7xl mx-auto">
          <Reveal className="text-center max-w-xl mx-auto mb-16">
            <p className="eyebrow mb-4 text-moss-deep">Our Packages</p>
            <h2 className="font-display text-4xl sm:text-5xl text-ink">
              Rides for every moment
            </h2>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
            {packages.map((pkg, i) => (
              <RideCard key={pkg.id} pkg={pkg} index={i} />
            ))}
          </div>

          <Reveal delay={160} className="flex justify-center mt-14">
            <p className="inline-flex items-center gap-2 text-[13.5px] text-moss-deep bg-brass/10 border border-brass/30 rounded-full px-5 py-2.5">
              <ShieldCheck size={15} /> All rides are private. No sharing with other groups.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------ INCLUDES + NOTES */}
      <section className="section-pad py-24">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-[1.4fr_1fr] gap-12">
          <Reveal>
            <h3 className="font-display text-2xl sm:text-3xl text-ink text-center lg:text-left mb-10">
              All packages include
            </h3>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-x-4 gap-y-8 text-center">
              {packageIncludes.map((item, i) => {
                const Icon = INCLUDE_ICONS[i % INCLUDE_ICONS.length];
                return (
                  <div key={item} className="flex flex-col items-center gap-2.5">
                    <span className="w-14 h-14 rounded-full bg-ivory-deep flex items-center justify-center">
                      <Icon size={20} className="text-moss-deep" />
                    </span>
                    <p className="text-[12.5px] font-medium text-ink/70 leading-tight max-w-[7rem]">
                      {item}
                    </p>
                  </div>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="relative bg-ivory-deep rounded-xl2 p-8 h-full overflow-hidden">
              <h3 className="font-display text-xl text-ink mb-5">Important Notes</h3>
              <ul className="space-y-4">
                {importantNotes.map((note) => (
                  <li key={note} className="flex items-start gap-2.5 text-[14px] text-ink/65 leading-relaxed">
                    <Check size={16} className="mt-0.5 shrink-0 text-brass" />
                    {note}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* -------------------------------------------------------------- ADD-ONS */}
      <section className="section-pad pb-28">
        <div className="max-w-7xl mx-auto">
          <Reveal className="text-center mb-12">
            <h3 className="font-display text-2xl sm:text-3xl text-ink">Popular Add-Ons</h3>
          </Reveal>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
            {addOns.map((addon, i) => (
              <Reveal key={addon.name} delay={i * 70}>
                <div className="flex items-center gap-3.5 bg-white rounded-xl2 border border-ink/5 shadow-soft p-3">
                  <img
                    src={addon.image}
                    alt={addon.name}
                    loading="lazy"
                    className="w-14 h-14 rounded-lg object-cover shrink-0"
                  />
                  <div>
                    <p className="text-[13px] font-semibold text-ink leading-tight">{addon.name}</p>
                    <p className="text-[13px] text-brass-dark font-semibold mt-0.5">
                      {addon.price ? `₹${addon.price}` : addon.note}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}