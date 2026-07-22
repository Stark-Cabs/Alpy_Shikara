import { useState } from "react";
import {
  Anchor,
  Compass,
  Waves,
  Sunrise,
  Tag,
  ShieldCheck,
  Clock,
  Users,
  Check,
  Star,
  ChevronDown,
  Play,
  ArrowRight,
} from "lucide-react";

import SEO from "../components/SEO";
import Reveal from "../components/Reveal";
import { useCountUp } from "../lib/useCountUp";
import {
  business,
  stats,
  packages,
  journey,
  whyChoose,
  boatFeatures,
  testimonials,
  faqs,
  galleryImages,
  media,
} from "../data/content";

const WHY_ICONS = [Anchor, Compass, Waves, Sunrise, Tag, ShieldCheck];

const waLink = (message) =>
  `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`;

/* Signature motif: a faint repeating ripple, used sparingly between a
   couple of section transitions instead of a hard edge. `colorClass`
   sets `currentColor` via a text-* utility, so it tints to match
   whichever section it sits between. */
function RippleDivider({ colorClass = "text-teal-dark", flip = false }) {
  return (
    <div
      aria-hidden="true"
      className={`ripple-divider ${colorClass} ${flip ? "-scale-y-100" : ""}`}
    />
  );
}

function StatCard({ stat, delay }) {
  const [value, ref] = useCountUp(stat.value, { decimals: stat.decimals ?? 0 });
  return (
    <Reveal delay={delay} className="text-center">
      <div ref={ref} className="font-display text-3xl sm:text-4xl text-ink">
        {value}
        <span className="text-teal-dark">{stat.suffix}</span>
      </div>
      <p className="mt-1.5 text-[13px] text-ink/55 tracking-wide">{stat.label}</p>
    </Reveal>
  );
}

function PackageCard({ pkg, index }) {
  return (
    <Reveal delay={index * 90} className="group h-full">
      <article className="h-full flex flex-col bg-white rounded-xl2 overflow-hidden border border-ink/8 shadow-soft hover:shadow-soft-lg hover:-translate-y-1 transition-all duration-500">
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={pkg.image}
            alt={pkg.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <span className="absolute top-4 left-4 bg-ivory-soft/90 backdrop-blur-sm text-ink-soft text-[11px] font-mono uppercase tracking-widest2 px-3 py-1.5 rounded-full border border-ink/8">
            {pkg.tag}
          </span>
        </div>

        <div className="flex flex-col flex-1 p-6">
          <h3 className="font-display text-xl text-ink">{pkg.name}</h3>

          <div className="flex items-center gap-4 mt-2 text-[13px] text-ink/55">
            <span className="flex items-center gap-1.5">
              <Clock size={14} /> {pkg.duration}
            </span>
            <span className="flex items-center gap-1.5">
              <Users size={14} /> {pkg.guests}
            </span>
          </div>

          <p className="mt-3 text-[14px] leading-relaxed text-ink/65 flex-1">
            {pkg.description}
          </p>

          <ul className="mt-4 space-y-1.5">
            {pkg.includes.map((item) => (
              <li key={item} className="flex items-start gap-2 text-[13px] text-ink/60">
                <Check size={14} className="mt-0.5 shrink-0 text-moss" />
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-6 pt-5 border-t border-ink/10 flex items-center justify-between">
            <div>
              <span className="text-2xl font-display text-ink">₹{pkg.price.toLocaleString("en-IN")}</span>
              <span className="text-[12px] text-ink/45"> / boat</span>
            </div>
            <a
              href={waLink(`Hi! I'd like to book the ${pkg.name} (₹${pkg.price}).`)}
              className="btn-primary-base px-4 py-2.5 text-sm"
            >
              Book Now
              <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function FaqItem({ item, open, onClick }) {
  return (
    <div className="border-b border-ink/10">
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between gap-4 py-5 text-left"
        aria-expanded={open}
      >
        <span className="font-display text-[17px] text-ink">{item.q}</span>
        <ChevronDown
          size={20}
          className={`shrink-0 text-teal-dark transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>
      <div
        className="grid transition-[grid-template-rows] duration-400 ease-out"
        style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <p className="pb-5 text-[15px] leading-relaxed text-ink/65 pr-8">{item.a}</p>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="bg-ivory-soft">
      <SEO
        title="Alpy Shikara | Private Shikara Rides in Alappuzha Backwaters, Kerala"
        description="Experience the beauty of Kerala's backwaters with Alpy Shikara. Book private shikara rides in Alappuzha including sunrise cruises, sunset cruises, village tours, canal rides, and customized backwater experiences from Punnamada Lake."
        keywords="Alpy Shikara, Alappuzha Shikara Ride, Alleppey Shikara Booking, Kerala Backwater Tour, Private Shikara Ride, Punnamada Lake, Sunrise Shikara Cruise, Sunset Cruise Alappuzha, Village Tour Alleppey, Canal Cruise Kerala, Shikara Boat Booking, Alappuzha Tourism"
        path="/"
      />
      {/* ---------------------------------------------------------------- HERO */}
      <section className="relative min-h-[92vh] flex items-end overflow-hidden">
        <img
          src={media.hero}
          alt="Traditional shikara boat gliding through the Alappuzha backwaters at golden hour"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/50 via-transparent to-transparent" />

        <div className="relative z-10 w-full max-w-7xl mx-auto section-pad pb-28 pt-40">
          <Reveal>
            <p className="eyebrow mb-5 text-teal-light">Alappuzha · God's Own Country</p>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl text-ivory-soft leading-[1.02] max-w-3xl">
              The backwaters,<br />
              <span className="italic text-rosewood-light">the way they used to be.</span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 max-w-lg text-[16px] sm:text-lg text-ivory-soft/85 leading-relaxed">
              A private shikara, a local captain, and nothing between you and
              Kerala's quietest canals. No crowds, no fixed timetable — just
              your ride, your pace.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={waLink("Hi! I'd like to book a shikara ride.")}
                className="btn-primary-base px-7 py-3.5"
              >
                Book Your Ride
              </a>
              <a
                href="/rides-and-packages"
                className="btn-outline-light-base px-7 py-3.5"
              >
                Explore Packages
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------------------------------------------------- STATS BAR */}
      <section className="relative z-20 -mt-14">
        <div className="max-w-6xl mx-auto section-pad">
          <div className="glass rounded-xl2 shadow-soft-lg grid grid-cols-2 md:grid-cols-4 gap-8 px-8 py-10">
            {stats.map((stat, i) => (
              <StatCard key={stat.label} stat={stat} delay={i * 90} />
            ))}
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------- ABOUT */}
      <section id="about" className="section-pad py-28">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <Reveal className="relative">
            <div className="relative rounded-xl2 overflow-hidden shadow-soft-lg aspect-[4/5] sm:aspect-[16/11]">
              <img
                src={media.about}
                alt="Traditional houseboat cruising the Alappuzha backwaters"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-ink/5" />
              <button
                aria-label="Play video"
                className="absolute inset-0 flex items-center justify-center group"
              >
                <span className="w-16 h-16 rounded-full glass flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Play size={22} className="text-ink ml-1" fill="currentColor" />
                </span>
              </button>
              <div className="absolute bottom-5 left-5 glass-light rounded-xl px-4 py-2.5 text-ink">
                <p className="text-[13px] font-semibold">Alappuzha, Kerala</p>
                <p className="text-[11px] italic text-moss-deep">God's Own Country</p>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="eyebrow mb-4">Welcome to Alpy Shikara</p>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="font-display text-4xl sm:text-5xl text-ink leading-tight">
                Discover Alappuzha,<br />slowly.
              </h2>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 text-[16px] leading-relaxed text-ink/65">
                Escape the noise of the main lake and step into a quieter
                backwater — coconut groves, working canals, and village life
                that hasn't changed its rhythm for a captain in generations.
              </p>
            </Reveal>
            <Reveal delay={220}>
              <p className="mt-4 text-[16px] leading-relaxed text-ink/65">
                Every Alpy Shikara ride is private, timed to the light, and led
                by a captain who grew up on this water — whether you're
                travelling as a couple, a family, or old friends.
              </p>
            </Reveal>
            <Reveal delay={280}>
              <a
                href="/about"
                className="mt-8 inline-flex items-center gap-2 text-ink font-semibold border-b-2 border-teal pb-1 hover:gap-3 transition-all"
              >
                About Us <ArrowRight size={16} />
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------- WHY CHOOSE */}
      <section className="relative bg-lagoon">
        <RippleDivider colorClass="text-ivory-soft" />
        <div className="section-pad pb-24 pt-4">
          <div className="max-w-7xl mx-auto">
            <Reveal className="text-center max-w-2xl mx-auto mb-16">
              <p className="eyebrow mb-4">Why choose Alpy Shikara</p>
              <h2 className="font-display text-4xl sm:text-5xl text-ink">
                A journey crafted with care
              </h2>
            </Reveal>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {whyChoose.map((item, i) => {
                const Icon = WHY_ICONS[i % WHY_ICONS.length];
                return (
                  <Reveal key={item.title} delay={i * 80}>
                    <div className="h-full bg-ivory-soft rounded-xl2 p-7 border border-ink/8 hover:border-teal/40 hover:shadow-soft transition-all duration-300">
                      <div className="w-11 h-11 rounded-full bg-teal/12 flex items-center justify-center mb-5">
                        <Icon size={20} className="text-teal-dark" />
                      </div>
                      <h3 className="font-display text-lg mb-2 text-ink">{item.title}</h3>
                      <p className="text-[14px] leading-relaxed text-ink/60">
                        {item.body}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------- PACKAGES */}
      <section id="packages" className="section-pad py-28">
        <div className="max-w-7xl mx-auto">
          <Reveal className="text-center max-w-2xl mx-auto mb-16">
            <p className="eyebrow mb-4">Popular rides & packages</p>
            <h2 className="font-display text-4xl sm:text-5xl text-ink">
              Choose your perfect backwater journey
            </h2>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {packages.map((pkg, i) => (
              <PackageCard key={pkg.id} pkg={pkg} index={i} />
            ))}
          </div>

          <Reveal delay={200} className="text-center mt-14">
            <a
              href="/rides-and-packages"
              className="btn-outline-dark-base px-7 py-3.5"
            >
              View All Packages <ArrowRight size={16} />
            </a>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------------ JOURNEY */}
      <section className="relative bg-sand">
        <RippleDivider colorClass="text-ivory-soft" />
        <div className="section-pad pb-28 pt-4">
          <div className="max-w-5xl mx-auto">
            <Reveal className="text-center mb-16">
              <p className="eyebrow mb-4">Your journey, step by step</p>
              <h2 className="font-display text-4xl sm:text-5xl text-ink">
                A morning on the water
              </h2>
            </Reveal>

            <div className="relative pl-8 sm:pl-10">
              <div className="absolute left-[7px] sm:left-[9px] top-2 bottom-2 w-px bg-ink/15" />
              <ol className="space-y-10">
                {journey.map((step, i) => (
                  <Reveal key={step.title} as="li" delay={i * 90} className="relative">
                    <span className="absolute -left-8 sm:-left-10 top-1 w-4 h-4 rounded-full bg-teal ring-4 ring-sand" />
                    <div className="flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-4">
                      <span className="font-mono text-teal-dark text-sm shrink-0">{step.time}</span>
                      <div>
                        <h3 className="font-display text-xl text-ink">{step.title}</h3>
                        <p className="text-[13px] uppercase tracking-wide text-ink/45 mt-0.5">
                          {step.place}
                        </p>
                        <p className="mt-1.5 text-[15px] text-ink/65 leading-relaxed max-w-lg">
                          {step.note}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------- THE SHIKARA */}
      <section className="section-pad py-28">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <Reveal>
              <p className="eyebrow mb-4">Our shikara boat</p>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="font-display text-4xl sm:text-5xl text-ink leading-tight">
                Traditional. Comfortable. Safe.
              </h2>
            </Reveal>
            <Reveal delay={160}>
              <ul className="mt-8 grid sm:grid-cols-2 gap-x-6 gap-y-3">
                {boatFeatures.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-[15px] text-ink/70">
                    <Check size={16} className="mt-0.5 shrink-0 text-teal" />
                    {feature}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={220}>
              <a
                href={waLink("Hi! I'd like to book a shikara ride.")}
                className="btn-primary-base px-7 py-3.5 mt-9"
              >
                Book Your Ride
              </a>
            </Reveal>
          </div>

          <Reveal className="grid grid-cols-2 gap-4">
            <img
              src={media.boatGallery[0]}
              alt="Inside a traditional shikara boat with cushioned seating"
              loading="lazy"
              className="col-span-2 w-full aspect-[16/10] object-cover rounded-xl2 shadow-soft"
            />
            <img
              src={media.boatGallery[1]}
              alt="Shikara boat on the backwaters"
              loading="lazy"
              className="w-full aspect-square object-cover rounded-xl2 shadow-soft"
            />
            <img
              src={media.boatGallery[2]}
              alt="Life jackets and safety equipment aboard the shikara"
              loading="lazy"
              className="w-full aspect-square object-cover rounded-xl2 shadow-soft"
            />
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------------- GALLERY */}
      <section className="section-pad pb-28">
        <div className="max-w-7xl mx-auto">
          <Reveal className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <p className="eyebrow mb-4">A few favourite moments</p>
              <h2 className="font-display text-4xl sm:text-5xl text-ink">Memories from the water</h2>
            </div>
            <a href="/gallery" className="inline-flex items-center gap-2 text-ink font-semibold border-b-2 border-teal pb-1 hover:gap-3 transition-all">
              View Gallery <ArrowRight size={16} />
            </a>
          </Reveal>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {galleryImages.map((img, i) => (
              <Reveal key={img.id} delay={i * 70} className={i === 0 ? "sm:col-span-2 sm:row-span-2" : ""}>
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full h-full object-cover rounded-xl2 shadow-soft aspect-square sm:aspect-auto hover:opacity-90 transition-opacity duration-300"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------- TESTIMONIALS */}
      <section className="relative bg-lagoon">
        <RippleDivider colorClass="text-ivory-soft" />
        <div className="section-pad pb-28 pt-4">
          <div className="max-w-7xl mx-auto">
            <Reveal className="text-center max-w-2xl mx-auto mb-16">
              <p className="eyebrow mb-4">What our guests say</p>
              <h2 className="font-display text-4xl sm:text-5xl text-ink">Memories they cherish</h2>
            </Reveal>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {testimonials.map((t, i) => (
                <Reveal key={t.name} delay={i * 90}>
                  <div className="h-full bg-ivory-soft rounded-xl2 p-7 border border-ink/8 shadow-soft">
                    <div className="flex gap-0.5 mb-4">
                      {Array.from({ length: t.rating }).map((_, idx) => (
                        <Star key={idx} size={15} className="text-teal-dark" fill="currentColor" />
                      ))}
                    </div>
                    <p className="text-[14.5px] leading-relaxed text-ink/70">
                      "{t.quote}"
                    </p>
                    <div className="flex items-center gap-3 mt-6">
                      <span className="w-9 h-9 rounded-full bg-teal/12 text-teal-dark font-semibold text-sm flex items-center justify-center shrink-0">
                        {t.name.charAt(0)}
                      </span>
                      <div className="leading-tight">
                        <p className="text-sm font-semibold text-ink">{t.name}</p>
                        <p className="text-[12px] text-ink/45">{t.from}</p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------- FAQ */}
      <section className="section-pad py-28">
        <div className="max-w-3xl mx-auto">
          <Reveal className="text-center mb-14">
            <p className="eyebrow mb-4">Good to know</p>
            <h2 className="font-display text-4xl sm:text-5xl text-ink">Frequently asked questions</h2>
          </Reveal>

          <Reveal delay={80}>
            <div>
              {faqs.map((item, i) => (
                <FaqItem
                  key={item.q}
                  item={item}
                  open={openFaq === i}
                  onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                />
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}