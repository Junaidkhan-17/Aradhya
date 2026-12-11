import React, { useEffect, useState, useCallback } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import { Phone, Menu, X, ChevronRight } from "lucide-react";

import astrologylogo from "../../../assets/astrologylogo.png";
import "./Navbar.css";

/* ==========================================
   NAVIGATION LINKS
========================================== */

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", id: "about" },
  { name: "Services", id: "services" },
  { name: "Our Product", id: "products" },
  { name: "Contact Us", id: "contact" },
];

/* ==========================================
   MOBILE MENU ANIMATIONS
========================================== */

const menuVariants = {
  hidden: {
    opacity: 0,
    y: -12,
    transition: { duration: 0.2 },
  },

  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.3,
      staggerChildren: 0.09,
      delayChildren: 0.08,
    },
  },

  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.2 },
  },
};

const linkVariants = {
  hidden: {
    opacity: 0,
    x: -15,
  },

  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.4,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

/* ==========================================
   NAVBAR COMPONENT
========================================== */

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const shouldReduceMotion = useReducedMotion();

  const navigate = useNavigate();
  const location = useLocation();

  const closeMenu = () => setMenuOpen(false);

  /* ==========================================
     SMOOTH SECTION SCROLL
  ========================================== */

  const scrollToSection = useCallback(
    (sectionId) => {
      const section = document.getElementById(sectionId);

      if (!section) return;

      section.scrollIntoView({
        behavior: shouldReduceMotion ? "auto" : "smooth",
        block: "start",
      });

      setActiveSection(sectionId);
    },
    [shouldReduceMotion],
  );

  /* ==========================================
     HANDLE NAVIGATION CLICK
  ========================================== */

  const handleSectionNavigation = (event, sectionId) => {
    event.preventDefault();
    closeMenu();

    const targetHash = `#${sectionId}`;

    if (location.hash !== targetHash) {
      navigate(
        {
          pathname: location.pathname,
          hash: targetHash,
        },
        { preventScrollReset: true },
      );
    } else {
      scrollToSection(sectionId);
    }
  };

  /* ==========================================
     SCROLL AFTER ROUTE NAVIGATION
  ========================================== */

  useEffect(() => {
    if (location.pathname !== "/") return;

    const sectionId = location.hash.replace("#", "") || "home";

    const frameId = requestAnimationFrame(() => {
      scrollToSection(sectionId);
    });

    return () => cancelAnimationFrame(frameId);
  }, [location.pathname, location.hash, scrollToSection]);

  /* ==========================================
     ACTIVE SECTION DETECTION
  ========================================== */

  useEffect(() => {
    if (location.pathname !== "/") return;

    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visibleSections.length > 0) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: 0,
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [location.pathname]);

  /* ==========================================
     ESCAPE KEY
  ========================================== */

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  /* ==========================================
     BODY SCROLL LOCK
  ========================================== */

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const revealVariants = shouldReduceMotion
    ? {
        hidden: { opacity: 1, x: 0, y: 0 },
        visible: { opacity: 1, x: 0, y: 0 },
      }
    : menuVariants;

  return (
    <motion.header
      className="astrology-navbar"
      initial={shouldReduceMotion ? false : { opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <div className="astrology-navbar-container">
        {/* LOGO */}

        <a
          href="/#home"
          className="astrology-navbar-logo"
          aria-label="Aaradhya Astrology Home"
          onClick={(event) => handleSectionNavigation(event, "home")}
        >
          <img src={astrologylogo} alt="Aaradhya Astrology" />
        </a>

        {/* DESKTOP NAVIGATION */}

        <nav className="astrology-desktop-nav" aria-label="Main navigation">
          {navLinks.map((link, index) => (
            <motion.div
              key={link.name}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: shouldReduceMotion ? 0 : 0.2 + index * 0.12,
                duration: 0.5,
                ease: "easeOut",
              }}
            >
              {link.path ? (
                <NavLink to={link.path} end className="astrology-nav-link">
                  {link.name}
                  <span className="astrology-nav-underline" />
                </NavLink>
              ) : (
                <a
                  href={`#${link.id}`}
                  onClick={(event) => handleSectionNavigation(event, link.id)}
                  className={`astrology-nav-link ${
                    activeSection === link.id ? "active" : ""
                  }`}
                >
                  {link.name}
                  <span className="astrology-nav-underline" />
                </a>
              )}
            </motion.div>
          ))}
        </nav>

        {/* DESKTOP CONTACT BUTTON */}

        <motion.a
          href="tel:+919372221118"
          className="astrology-navbar-call"
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.65, duration: 0.5 }}
          whileHover={shouldReduceMotion ? {} : { scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.97 }}
        >
          <Phone size={19} fill="currentColor" />
          <span>+91 93722 21118</span>
        </motion.a>

        {/* MOBILE MENU BUTTON */}

        <button
          type="button"
          className={`astrology-mobile-toggle ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          aria-controls="astrology-mobile-menu"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={menuOpen ? "close" : "menu"}
              initial={shouldReduceMotion ? false : { opacity: 0, rotate: -45 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 45 }}
              transition={{ duration: 0.18 }}
            >
              {menuOpen ? <X size={25} /> : <Menu size={26} />}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>

      {/* MOBILE DROPDOWN */}

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="astrology-mobile-menu"
            className="astrology-mobile-menu"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={revealVariants}
          >
            <div className="astrology-mobile-menu-inner">
              <div className="astrology-mobile-menu-heading">
                <span>EXPLORE ASTROLOGY</span>
                <span className="astrology-menu-heading-line" />
              </div>

              <motion.nav
                className="astrology-mobile-nav"
                aria-label="Mobile navigation"
                variants={shouldReduceMotion ? {} : menuVariants}
              >
                {navLinks.map((link) => (
                  <motion.div
                    key={link.name}
                    className="astrology-mobile-nav-item"
                    variants={shouldReduceMotion ? {} : linkVariants}
                  >
                    {link.path ? (
                      <NavLink
                        to={link.path}
                        end
                        onClick={closeMenu}
                        className="astrology-mobile-nav-link"
                      >
                        <span>{link.name}</span>
                        <ChevronRight size={19} />
                      </NavLink>
                    ) : (
                      <a
                        href={`#${link.id}`}
                        onClick={(event) =>
                          handleSectionNavigation(event, link.id)
                        }
                        className={`astrology-mobile-nav-link ${
                          activeSection === link.id ? "active" : ""
                        }`}
                      >
                        <span>{link.name}</span>
                        <ChevronRight size={19} />
                      </a>
                    )}
                  </motion.div>
                ))}
              </motion.nav>

              {/* MOBILE CALL BUTTON */}

              <motion.a
                href="tel:+919372221118"
                className="astrology-mobile-call"
                variants={shouldReduceMotion ? {} : linkVariants}
                onClick={closeMenu}
                whileTap={{ scale: 0.97 }}
              >
                <Phone size={18} fill="currentColor" />
                <span>Call Us: +91 7620953188</span>
              </motion.a>

              <div className="astrology-mobile-menu-footer">
                <span>Guiding You Towards A Better Tomorrow</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
