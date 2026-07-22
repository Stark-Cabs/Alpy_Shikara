import {
  Check,
  X,
  LifeBuoy,
  Sparkles,
  HeartPulse,
  Award,
  Navigation,
  ShieldCheck,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

import SEO from "../components/SEO";
import Reveal from "../components/Reveal";
import {
  business,
  stats,
  captain,
  safetyFeatures,
  comparison,
  media,
} from "../data/content";
import { useCountUp } from "../lib/useCountUp";

const SAFETY_ICONS = [LifeBuoy, ShieldCheck, Sparkles, HeartPulse, Award, Navigation];

/* Faint repeating ripple — same signature motif used on the home page,
   marking the transition into a light alternate-background section. */
function RippleDivider({ colorClass = "text-teal-dark", flip = false }) {
  return (
    <div
      aria-hidden="true"
      className={`ripple-divider ${colorClass} ${flip ? "-scale-y-100" : ""}`}
    />
  );
}

function StatCard({ stat, delay = 0 }) {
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

const waLink = (message) =>
  `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`;

export default function About() {
  return (
    <div className="bg-ivory-soft">
      <SEO
        title="About Alpy Shikara | Private Shikara Rides in Alappuzha, Kerala"
        description="Learn about Alpy Shikara, your trusted partner for private shikara rides in Alappuzha. Discover our passion for Kerala's backwaters, experienced boat operators, safe and comfortable cruises, and unforgettable experiences across Punnamada Lake, scenic canals, and village waterways."
        keywords="About Alpy Shikara, Alappuzha Shikara, Alleppey Boat Tours, Kerala Backwaters, Private Shikara Ride, Punnamada Lake, Village Cruise, Sunset Cruise, Sunrise Cruise, Kerala Tourism, Shikara Boat Service"
        path="/about"
      />
      {/* ---------------------------------------------------------------- HERO */}
      <section className="relative min-h-[60vh] flex items-end overflow-hidden">
        <img
          src={media.aboutHero}
          alt="Traditional shikara boat on the Alappuzha backwaters"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/50 via-transparent to-transparent" />

        <div className="relative z-10 w-full max-w-7xl mx-auto section-pad pb-20 pt-40">
          <Reveal>
            <a
              href="/"
              className="inline-flex items-center gap-2 text-ivory-soft/70 hover:text-ivory-soft text-sm mb-5 transition-colors"
            >
              <ArrowLeft size={15} /> Back home
            </a>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="font-display text-5xl sm:text-6xl text-ivory-soft leading-[1.05]">
              About <span className="italic text-rosewood-light">Alpy Shikara</span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-5 max-w-lg text-[16px] sm:text-lg text-ivory-soft/80 leading-relaxed">
              Sharing the magic of the Alappuzha backwaters, one ride at a time.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------------ OUR STORY */}
      <section className="section-pad py-28">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <Reveal>
              <p className="eyebrow mb-4">Our Story</p>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="font-display text-4xl sm:text-5xl text-ink leading-tight">
                Born from love for<br />Alappuzha backwaters.
              </h2>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 text-[16px] leading-relaxed text-ink/65">
                Alpy Shikara began with a simple passion — to offer travellers
                an authentic and personal backwater experience in the most
                beautiful place on earth, Alappuzha.
              </p>
            </Reveal>
            <Reveal delay={220}>
              <p className="mt-4 text-[16px] leading-relaxed text-ink/65">
                Unlike crowded boats, our private shikara rides are designed to
                let you connect with nature, local life, and the peaceful
                rhythm of the backwaters. We believe a journey is not just
                about the destination, but the stories, the people, and the
                memories created along the way.
              </p>
            </Reveal>
            <Reveal delay={280}>
              <p className="mt-7 pl-5 border-l-2 border-rosewood/40 font-display italic text-lg text-rosewood leading-snug">
                "We don't just offer rides, we create memories that stay with
                you forever."
              </p>
            </Reveal>
          </div>

          <Reveal className="grid grid-cols-2 gap-4">
            <img
              src={media.ourStory[0]}
              alt="Sunset over the Alappuzha backwaters"
              loading="lazy"
              className="col-span-2 w-full aspect-[16/11] object-cover rounded-xl2 shadow-soft"
            />
            <img
              src={media.ourStory[1]}
              alt="Boat gliding through a backwater canal"
              loading="lazy"
              className="w-full aspect-square object-cover rounded-xl2 shadow-soft"
            />
            <img
              src={media.ourStory[2]}
              alt="Golden hour reflections on the water"
              loading="lazy"
              className="w-full aspect-square object-cover rounded-xl2 shadow-soft"
            />
          </Reveal>
        </div>
      </section>

      {/* ----------------------------------------------------------- STATS BAR */}
      <section className="relative bg-lagoon">
        <RippleDivider colorClass="text-ivory-soft" />
        <div className="section-pad pb-20 pt-4">
          <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <StatCard key={stat.label} stat={stat} delay={i * 90} />
            ))}
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------- CAPTAIN */}
      <section className="section-pad py-28">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <Reveal>
              <p className="eyebrow mb-4">Meet Your Captain</p>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="font-display text-4xl sm:text-5xl text-ink leading-tight">
                Your journey in<br />safe hands.
              </h2>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 text-[16px] leading-relaxed text-ink/65 max-w-md">
                Our captain is a local expert with years of experience
                navigating the backwaters. He knows every canal, every story,
                and every hidden beauty.
              </p>
            </Reveal>
            <Reveal delay={220}>
              <ul className="mt-7 space-y-3">
                {captain.points.map((point) => (
                  <li key={point} className="flex items-center gap-2.5 text-[15px] text-ink/70">
                    <span className="w-5 h-5 rounded-full bg-teal/15 flex items-center justify-center shrink-0">
                      <Check size={12} className="text-teal-dark" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal className="grid grid-cols-5 gap-4 items-stretch">
            <img
              src={media.captainPhoto}
              alt="Alpy Shikara captain on the backwaters"
              loading="lazy"
              className="col-span-3 w-full h-full object-cover rounded-xl2 shadow-soft aspect-[4/5] sm:aspect-auto"
            />
            <div className="col-span-2 bg-ivory-deep rounded-xl2 p-6 flex flex-col justify-center border border-ink/6">
              <span className="font-display text-4xl text-teal/25 leading-none">"</span>
              <p className="text-[15px] leading-relaxed text-ink/70 -mt-2">
                {captain.quote}
              </p>
              <p className="mt-4 font-display italic text-moss-deep">— {captain.name}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------------------------------------------------- SAFETY */}
      <section className="section-pad pb-28">
        <div className="max-w-7xl mx-auto bg-ivory-deep rounded-xl2 p-8 sm:p-12 grid lg:grid-cols-2 gap-12 items-center border border-ink/6 shadow-soft">
          <div>
            <Reveal>
              <p className="eyebrow mb-4">Safety & Comfort First</p>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="font-display text-3xl sm:text-4xl text-ink leading-tight">
                Relax, you are in<br />good hands.
              </h2>
            </Reveal>
            <Reveal delay={140}>
              <p className="mt-5 text-[15px] leading-relaxed text-ink/65 max-w-md">
                Your safety and comfort are our top priorities. We maintain
                our boat and equipment to the highest standards.
              </p>
            </Reveal>

            <div className="mt-8 grid grid-cols-3 gap-5">
              {safetyFeatures.map((feature, i) => {
                const Icon = SAFETY_ICONS[i % SAFETY_ICONS.length];
                return (
                  <Reveal key={feature.title} delay={180 + i * 60}>
                    <div className="w-11 h-11 rounded-full bg-teal/12 flex items-center justify-center mb-3">
                      <Icon size={18} className="text-teal-dark" />
                    </div>
                    <p className="text-[13.5px] font-semibold text-ink leading-tight">
                      {feature.title}
                    </p>
                    <p className="text-[12px] text-ink/50">{feature.note}</p>
                  </Reveal>
                );
              })}
            </div>
          </div>

          <Reveal>
            <img
              src={media.boatInterior}
              alt="Cushioned interior seating of a traditional shikara boat"
              loading="lazy"
              className="w-full aspect-[4/3] object-cover rounded-xl2 shadow-soft"
            />
          </Reveal>
        </div>
      </section>

      {/* ---------------------------------------------------- SHIKARA VS HOUSEBOAT */}
      <section className="section-pad pb-28">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-[1fr_auto_1fr_1fr] gap-8 items-center">
          <Reveal className="lg:col-span-4 mb-2">
            <p className="eyebrow mb-4">Why Choose Shikara Over Houseboat?</p>
            <h2 className="font-display text-3xl sm:text-4xl text-ink leading-tight max-w-lg">
              A more personal backwater experience.
            </h2>
          </Reveal>

          <Reveal className="rounded-xl2 border border-moss-deep/20 bg-ivory-deep p-7">
            <h3 className="font-display text-xl text-moss-deep mb-4">Shikara</h3>
            <ul className="space-y-3">
              {comparison.shikara.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[14px] text-ink/70">
                  <Check size={16} className="mt-0.5 shrink-0 text-moss-deep" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={80} className="hidden lg:flex justify-center">
            <span className="w-12 h-12 rounded-full bg-ink text-rosewood-light font-display text-sm flex items-center justify-center shrink-0 shadow-soft">
              VS
            </span>
          </Reveal>

          <Reveal delay={140} className="rounded-xl2 border border-ink/10 bg-white p-7">
            <h3 className="font-display text-xl text-ink/60 mb-4">Houseboat</h3>
            <ul className="space-y-3">
              {comparison.houseboat.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[14px] text-ink/50">
                  <X size={16} className="mt-0.5 shrink-0 text-ink/30" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* -------------------------------------------------------------- CLOSING CTA */}
      <section className="relative bg-sand">
        <RippleDivider colorClass="text-ivory-soft" />
        <div className="section-pad py-24 pt-8">
          <Reveal className="max-w-3xl mx-auto text-center">
            <p className="eyebrow mb-4">Come see it for yourself</p>
            <h2 className="font-display text-3xl sm:text-4xl text-ink leading-tight">
              Ready to meet your captain?
            </h2>
            <p className="mt-4 text-[15px] text-ink/65 max-w-md mx-auto leading-relaxed">
              A private shikara, your own pace, and a captain who knows every
              canal by heart — book your ride and see Alappuzha the way it
              was meant to be seen.
            </p>
            <a
              href={waLink("Hi! I'd like to book a shikara ride.")}
              className="btn-primary-base px-7 py-3.5 mt-8"
            >
              Book Your Ride
              <ArrowRight size={16} />
            </a>
          </Reveal>
        </div>
      </section>

    </div>
  );
}