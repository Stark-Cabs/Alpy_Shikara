import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X, ArrowRight } from "lucide-react";
import { business, navLinks } from "../data/content";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled
          ? "glass shadow-soft backdrop-blur-xl"
          : "bg-gradient-to-b from-ink/60 via-ink/20 to-transparent"
          }`}
      >
        <div className="section-pad">
          <div className="max-w-7xl mx-auto h-20 flex items-center justify-between">

            {/* Logo */}

            <NavLink
              to="/"
              className="flex items-center gap-3 shrink-0"
            >
              <img
                src="/logo.png"
                alt={business.name}
                className="h-12 w-12 object-contain"
              />

              <div className="hidden sm:block leading-none">
                <h3
                  className={`font-display text-xl transition-colors duration-500 ${scrolled ? "text-ink" : "text-white"
                    }`}
                >
                  Alpy
                </h3>

                <p
                  className={`font-display italic -mt-1 transition-colors duration-500 ${scrolled ? "text-rosewood" : "text-rosewood-light"
                    }`}
                >
                  Shikara
                </p>
              </div>
            </NavLink>

            {/* Desktop Menu */}

            <nav className="hidden lg:flex items-center gap-10">

              {navLinks.map((item) => (

                <NavLink
                  key={item.label}
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    `relative text-[15px] font-medium transition-all duration-300
                    ${isActive
                      ? "text-teal-dark"
                      : scrolled
                        ? "text-ink/70 hover:text-ink"
                        : "text-white/85 hover:text-white"
                    }

                    after:absolute
                    after:left-0
                    after:-bottom-2
                    after:h-[2px]
                    after:bg-teal
                    after:rounded-full
                    after:transition-all
                    after:duration-300

                    ${isActive
                      ? "after:w-full"
                      : "after:w-0 hover:after:w-full"
                    }
                    `
                  }
                >
                  {item.label}
                </NavLink>

              ))}

            </nav>

            {/* Right */}

            <div className="flex items-center gap-3">

              <a
                href={`https://wa.me/${business.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex btn-primary-base px-5 py-2.5 text-sm"
              >
                Book Ride
                <ArrowRight size={16} />
              </a>

              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className={`lg:hidden w-10 h-10 rounded-full flex items-center justify-center transition-colors ${scrolled
                  ? "text-ink hover:bg-ink/8"
                  : "text-white hover:bg-white/10"
                  }`}
              >
                {menuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>

            </div>

          </div>
        </div>
      </header>

      {/* Mobile Menu */}

      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-500 ${menuOpen
          ? "translate-x-0 opacity-100"
          : "translate-x-full opacity-0 pointer-events-none"
          }`}
      >
        <div className="absolute inset-0 bg-ink/20 backdrop-blur-md" />

        <div className="absolute right-0 top-20 w-full h-[calc(100%-5rem)] glass overflow-y-auto">

          <nav className="flex flex-col px-6 py-8">

            {navLinks.map((item) => (

              <NavLink
                key={item.label}
                to={item.to}
                end={item.to === "/"}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `py-4 border-b border-ink/10 text-lg transition-colors ${isActive
                    ? "text-teal-dark"
                    : "text-ink/75 hover:text-ink"
                  }`
                }
              >
                {item.label}
              </NavLink>

            ))}

            <a
              href={`https://wa.me/${business.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="btn-primary-base w-full justify-center py-3 mt-8"
            >
              Book Your Ride
              <ArrowRight size={18} />
            </a>

          </nav>

        </div>

      </div>
    </>
  );
}