import { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Send,
  User,
  Users,
  CalendarDays,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import SEO from "../components/SEO";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Reveal from "../components/Reveal";
import { business, packages } from "../data/content";

const INFO_CARDS = [
  { icon: Phone, label: "Call Us", value: business.phone, href: `tel:${business.phoneRaw}` },
  { icon: MessageCircle, label: "WhatsApp", value: business.phone, href: `https://wa.me/${business.whatsapp}` },
  { icon: Mail, label: "Email Us", value: business.email, href: `mailto:${business.email}` },
  { icon: MapPin, label: "Visit Us", value: business.address, href: null },
  { icon: Clock, label: "Working Hours", value: business.hours, href: null },
];

const initialForm = {
  name: "",
  phone: "",
  guests: "",
  date: "",
  package: "",
  message: "",
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.message.trim()) {
      setError("Please fill in your name, phone number, and message.");
      return;
    }
    setError("");

    const lines = [
      `Hi! I'd like to enquire about a shikara ride.`,
      ``,
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      form.package ? `Preferred ride: ${form.package}` : null,
      form.date ? `Preferred date: ${form.date}` : null,
      form.guests ? `Guests: ${form.guests}` : null,
      ``,
      `Message: ${form.message}`,
    ].filter(Boolean);

    window.open(
      `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`,
      "_blank"
    );

    setSent(true);
    setForm(initialForm);
  };

  return (
    <div className="bg-ivory-soft">
      <SEO
        title="Contact Alpy Shikara | Book Your Private Shikara Ride in Alappuzha"
        description="Contact Alpy Shikara to book your private shikara ride in Alappuzha, Kerala. Reach us by phone, WhatsApp, email, or our online contact form to reserve sunrise cruises, sunset cruises, village tours, canal rides, and customized backwater experiences."
        keywords="Contact Alpy Shikara, Shikara Booking Alappuzha, Private Shikara Ride Kerala, Alleppey Boat Booking, WhatsApp Shikara Booking, Alappuzha Backwater Tour, Kerala Tourism, Sunrise Cruise, Sunset Cruise, Village Tour, Punnamada Lake"
        path="/contact"
      />

      {/* ---------------------------------------------------------------- HERO */}
      <section className="relative min-h-[50vh] flex items-end overflow-hidden">
        <img
          src={packages[1]?.image}
          alt="Sunset over the Alappuzha backwaters"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/88 via-ink/40 to-ink/10" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/60 via-ink/10 to-transparent" />

        <div className="relative z-10 w-full max-w-7xl mx-auto section-pad pb-20 pt-36">
          <Reveal>
            <p className="eyebrow mb-4 text-teal-light">Contact</p>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="font-display text-5xl sm:text-6xl text-ivory-soft leading-[1.05] max-w-2xl">
              Let's plan your perfect backwater day
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-5 max-w-lg text-[16px] text-ivory-soft/80 leading-relaxed">
              Questions, custom rides, or ready to book — reach us however
              suits you best. We usually reply within the hour.
            </p>
          </Reveal>
        </div>
      </section>

      {/* --------------------------------------------------------- FORM + INFO */}
      <section className="section-pad py-24">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-[1.3fr_1fr] gap-12">
          {/* Form */}
          <Reveal>
            <div className="bg-white rounded-xl2 shadow-soft p-7 sm:p-10">
              <p className="eyebrow mb-3">Send an enquiry</p>
              <h2 className="font-display text-3xl text-ink mb-2">Tell us about your trip</h2>
              <p className="text-[14.5px] text-ink/55 mb-8">
                Fill this in and it'll open as a ready-to-send WhatsApp message
                — nothing gets lost in a form we don't check.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-[13px] font-medium text-ink/70 mb-1.5">
                      Full Name *
                    </label>
                    <div className="relative">
                      <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink/30" />
                      <input
                        id="name"
                        type="text"
                        value={form.name}
                        onChange={update("name")}
                        placeholder="Your name"
                        className="w-full pl-10 pr-4 py-3 rounded-lg border border-ink/15 bg-ivory-soft text-[14.5px] text-ink placeholder:text-ink/35 focus:outline-none focus:border-teal focus:ring-1 focus:ring-teal transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-[13px] font-medium text-ink/70 mb-1.5">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <Phone size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink/30" />
                      <input
                        id="phone"
                        type="tel"
                        value={form.phone}
                        onChange={update("phone")}
                        placeholder="+91 00000 00000"
                        className="w-full pl-10 pr-4 py-3 rounded-lg border border-ink/15 bg-ivory-soft text-[14.5px] text-ink placeholder:text-ink/35 focus:outline-none focus:border-teal focus:ring-1 focus:ring-teal transition-colors"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid sm:grid-cols-3 gap-5">
                  <div>
                    <label htmlFor="package" className="block text-[13px] font-medium text-ink/70 mb-1.5">
                      Preferred Ride
                    </label>
                    <select
                      id="package"
                      value={form.package}
                      onChange={update("package")}
                      className="w-full px-3.5 py-3 rounded-lg border border-ink/15 bg-ivory-soft text-[14.5px] text-ink focus:outline-none focus:border-teal focus:ring-1 focus:ring-teal transition-colors"
                    >
                      <option value="">Not sure yet</option>
                      {packages.map((pkg) => (
                        <option key={pkg.id} value={pkg.name}>
                          {pkg.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="date" className="block text-[13px] font-medium text-ink/70 mb-1.5">
                      Preferred Date
                    </label>
                    <div className="relative">
                      <CalendarDays size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink/30 pointer-events-none" />
                      <input
                        id="date"
                        type="date"
                        value={form.date}
                        onChange={update("date")}
                        className="w-full pl-10 pr-3 py-3 rounded-lg border border-ink/15 bg-ivory-soft text-[14.5px] text-ink focus:outline-none focus:border-teal focus:ring-1 focus:ring-teal transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="guests" className="block text-[13px] font-medium text-ink/70 mb-1.5">
                      Guests
                    </label>
                    <div className="relative">
                      <Users size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink/30" />
                      <input
                        id="guests"
                        type="number"
                        min="1"
                        value={form.guests}
                        onChange={update("guests")}
                        placeholder="2"
                        className="w-full pl-10 pr-3 py-3 rounded-lg border border-ink/15 bg-ivory-soft text-[14.5px] text-ink placeholder:text-ink/35 focus:outline-none focus:border-teal focus:ring-1 focus:ring-teal transition-colors"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-[13px] font-medium text-ink/70 mb-1.5">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={form.message}
                    onChange={update("message")}
                    placeholder="Tell us a little about what you're after — sunrise, sunset, a celebration..."
                    className="w-full px-4 py-3 rounded-lg border border-ink/15 bg-ivory-soft text-[14.5px] text-ink placeholder:text-ink/35 focus:outline-none focus:border-teal focus:ring-1 focus:ring-teal transition-colors resize-none"
                  />
                </div>

                {error && (
                  <p className="flex items-center gap-2 text-[13.5px] text-rosewood-dark bg-rosewood/8 border border-rosewood/25 rounded-lg px-4 py-3 -mt-1">
                    <AlertCircle size={16} className="shrink-0" />
                    {error}
                  </p>
                )}

                {sent && (
                  <p className="flex items-center gap-2 text-[13.5px] text-moss-deep bg-moss-deep/10 border border-moss-deep/25 rounded-lg px-4 py-3">
                    <CheckCircle2 size={16} className="shrink-0" />
                    WhatsApp opened in a new tab with your message — just hit send there.
                  </p>
                )}

                <button
                  type="submit"
                  className="btn-primary-base px-7 py-3.5"
                >
                  Send via WhatsApp <Send size={16} />
                </button>
              </form>
            </div>
          </Reveal>

          {/* Info column */}
          <div className="flex flex-col gap-4">
            {INFO_CARDS.map((card, i) => {
              const Icon = card.icon;
              const Wrapper = card.href ? "a" : "div";
              return (
                <Reveal key={card.label} delay={i * 80}>
                  <Wrapper
                    {...(card.href ? { href: card.href } : {})}
                    className={[
                      "flex items-start gap-4 bg-white rounded-xl2 border border-ink/5 shadow-soft p-5",
                      card.href ? "hover:border-teal/40 hover:shadow-soft-lg transition-all duration-300" : "",
                    ].join(" ")}
                  >
                    <span className="w-11 h-11 rounded-full bg-teal/12 flex items-center justify-center shrink-0">
                      <Icon size={18} className="text-teal-dark" />
                    </span>
                    <div>
                      <p className="text-[12px] uppercase tracking-wide text-ink/45 font-medium">
                        {card.label}
                      </p>
                      <p className="text-[15px] text-ink font-medium mt-0.5">{card.value}</p>
                    </div>
                  </Wrapper>
                </Reveal>
              );
            })}

            <Reveal delay={INFO_CARDS.length * 80} className="flex-1">
              <div className="rounded-xl2 overflow-hidden border border-ink/5 shadow-soft h-full min-h-[220px]">
                <iframe
                  title={`${business.name} location`}
                  src={business.mapEmbed}
                  className="w-full h-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}