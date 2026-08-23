import { useState, useEffect, useRef } from "react";
import { CgMenuLeftAlt, CgClose } from "react-icons/cg";
import { IoCallOutline, IoLogoWhatsapp } from "react-icons/io5";
import logo_cropped from "@assets/logo_nt.png";
import { Link, NavLink } from "react-router";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Buy", to: "/properties/sale" },
  { label: "Rent", to: "/properties/rent" },
  { label: "Concierge", to: "/concierge" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const HIDE_THRESHOLD = 80; // px scrolled before hide/show kicks in

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      setIsScrolled(currentScrollY > 10);

      if (currentScrollY < HIDE_THRESHOLD) {
        setIsHidden(false);
      } else if (currentScrollY > lastScrollY.current) {
        setIsHidden(true); // scrolling down
      } else {
        setIsHidden(false); // scrolling up
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll while the mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md transition-all duration-300 ease-in-out ${
          isHidden ? "-translate-y-full" : "translate-y-0"
        } ${isScrolled ? "shadow-sm" : ""}`}
      >
        <div className="wrapper w-full flex items-center justify-between md:grid md:grid-cols-3 lg:flex lg:justify-between py-3 lg:py-4">
          {/* Mobile / tablet menu trigger — left on mobile, hidden on desktop */}
          <button
            type="button"
            onClick={() => setIsMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={isMenuOpen}
            className="justify-self-start lg:hidden text-[26px] text-accent-500"
          >
            <CgMenuLeftAlt />
          </button>

          {/* Logo — right on sm (only item next to hamburger), centered from md (CTA fills 3rd column), left on desktop */}
          <Link to="/" className="h-8 lg:h-9 shrink-0 justify-self-center">
            <img className="h-full w-auto" src={logo_cropped} alt="Logo" />
          </Link>

          {/* Desktop nav — hidden on mobile */}
          <nav className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `text-[14px] uppercase tracking-wide font-medium transition-colors ${
                    isActive
                      ? "text-accent-500"
                      : "text-neutral-800 hover:text-accent-500"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* CTA — hidden on sm, visible from md upward */}
          <Link
            to="/contact"
            className="hidden md:inline-flex justify-self-end items-center bg-accent-500 text-white text-[13px] font-semibold uppercase tracking-wide px-6 py-2.5 rounded-full hover:opacity-90 transition-opacity"
          >
            Get in Touch
          </Link>
        </div>
      </header>

      {/* Mobile / tablet drawer */}
      <div
        className={`fixed inset-0 z-[60] lg:hidden transition-opacity duration-300 ${
          isMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className="absolute inset-0 bg-black/50"
          onClick={() => setIsMenuOpen(false)}
        />

        <aside
          className={`absolute top-0 left-0 h-full w-[80%] max-w-[360px] bg-white flex flex-col transition-transform duration-300 ease-in-out ${
            isMenuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-100">
            <Link to="/" onClick={() => setIsMenuOpen(false)} className="h-8">
              <img className="h-full w-auto" src={logo_cropped} alt="Logo" />
            </Link>
            <button
              type="button"
              onClick={() => setIsMenuOpen(false)}
              aria-label="Close menu"
              className="text-[24px] text-neutral-500"
            >
              <CgClose />
            </button>
          </div>

          <nav className="flex flex-col px-6 py-8 gap-6">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  `text-[18px] font-medium uppercase tracking-wide ${
                    isActive ? "text-accent-500" : "text-neutral-800"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-auto px-6 py-6 border-t border-neutral-100 space-y-3">
            <Link
              to="/contact"
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center justify-center bg-accent-500 text-white text-[14px] font-semibold uppercase tracking-wide py-3 rounded-full"
            >
              Get in Touch
            </Link>
            <div className="flex items-center justify-center gap-4 pt-2">
              <a
                href="tel:+212645234175"
                className="flex items-center gap-2 text-neutral-600 text-[13px]"
              >
                <IoCallOutline className="text-[18px]" /> Call
              </a>
              <a
                href="https://wa.me/212645234175"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[#25D366] text-[13px]"
              >
                <IoLogoWhatsapp className="text-[18px]" /> WhatsApp
              </a>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}

export default Header;