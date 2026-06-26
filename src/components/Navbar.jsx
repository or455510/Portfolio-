import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useLayoutEffect, useState } from "react";
import { FaArrowRight } from "react-icons/fa6";
import { HiBars3, HiXMark } from "react-icons/hi2";
import { ScrollTrigger } from "../lib/gsap";

const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.1, 0.3] }
    );

    document.querySelectorAll("section[id]").forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
    };
  }, []);

  useLayoutEffect(() => {
    const trigger = ScrollTrigger.create({
      start: 20,
      end: "max",
      onUpdate: (self) => setScrolled(self.scroll() > 20),
      onRefresh: (self) => setScrolled(self.scroll() > 20),
    });

    return () => trigger.kill();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
      <div className="site-container flex h-[72px] items-center justify-between">
        <a href="#home" onClick={closeMenu} className="brand" aria-label="Omar Ramadan home">
          <span>OR</span>
          <strong>Omar Ramadan</strong>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`nav-link ${activeSection === link.href.slice(1) ? "nav-link-active" : ""}`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="button button-nav hidden md:inline-flex">
          Let’s talk <FaArrowRight />
        </a>

        <button
          type="button"
          className="mobile-menu-button md:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        >
          {menuOpen ? <HiXMark /> : <HiBars3 />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mobile-nav md:hidden"
            aria-label="Mobile navigation"
          >
            <div className="site-container flex flex-col py-4">
              {links.map((link) => (
                <a key={link.href} href={link.href} onClick={closeMenu}>
                  {link.label} <FaArrowRight />
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
