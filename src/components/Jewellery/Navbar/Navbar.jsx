
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Phone, Menu, X } from "lucide-react";
import jewellerlogo1 from "../../../assets/jewellerlogo1.png";
import "./Navbar.css";

const navLinks = [
  { name: "Home", id: "home"},
  { name: "Collection", id: "collections" },
  { name: "Services", id: "discover" },
  { name: "EMI Offers", id: "emi-offers" },
  { name: "Our Story", id: "about" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavigation = (id) => {
    setMenuOpen(false);

    const section = document.getElementById(id);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <nav className="aradhya-navbar">
      <div className="aradhya-navbar__container">

        {/* LOGO */}
        <motion.div
          className="aradhya-navbar__logo"
          initial={{ opacity: 0, x: -35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          onClick={() => handleNavigation("home")}
        >
          <img
            src={jewellerlogo1}
            alt="Aradhya Jewellers"
          />
        </motion.div>

        {/* DESKTOP NAVIGATION */}
        <div className="aradhya-navbar__links">
          {navLinks.map((link, index) => (
            <motion.button
              key={link.id}
              className="aradhya-navbar__link"
              onClick={() => handleNavigation(link.id)}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: 0.15 + index * 0.1,
                ease: "easeOut",
              }}
            >
              {link.name}
            </motion.button>
          ))}
        </div>

        {/* PHONE CTA */}
        <motion.a
          href="tel:+917972326562"
          className="aradhya-navbar__contact"
          initial={{ opacity: 0, x: 35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <span className="aradhya-navbar__phone-number">
            +91 79723 26562
          </span>

          <span className="aradhya-navbar__phone-icon">
            <Phone size={19} fill="white" strokeWidth={1.8} />
          </span>
        </motion.a>

        {/* MOBILE MENU BUTTON */}
        <button
          className="aradhya-navbar__menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="aradhya-navbar__mobile-menu"
            initial={{ opacity: 0, height: 0, y: -10 }}
            animate={{ opacity: 1, height: "auto", y: 0 }}
            exit={{ opacity: 0, height: 0, y: -10 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            {navLinks.map((link, index) => (
              <motion.button
                key={link.id}
                className="aradhya-navbar__mobile-link"
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  delay: index * 0.05,
                  duration: 0.25,
                }}
                onClick={() => handleNavigation(link.id)}
              >
                {link.name}
              </motion.button>
            ))}

            <a
              href="tel:+917972326562"
              className="aradhya-navbar__mobile-contact"
            >
              <Phone size={18} />
              <span>+91 79723 26562</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export default Navbar;
