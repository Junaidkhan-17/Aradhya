
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Phone,
  Menu,
  X,
  ChevronRight,
} from "lucide-react";

import logo33 from "../../../assets/logo33.png";
import "./Navbar.css";

const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Deposit Schemes", href: "#deposit-schemes" },
  { label: "Loan Schemes", href: "#loan-schemes" },
  { label: "Contact Us", href: "#contact" },
];

const Navbar = () => {
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("#home");

  const closeMenu = () => {
    setMenuOpen(false);
  };

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle(
      "bank-nav-menu-active",
      menuOpen
    );

    return () => {
      document.body.classList.remove("bank-nav-menu-active");
    };
  }, [menuOpen]);

  const handleNavigation = (href) => {
    closeMenu();

    if (href === "/") {
      navigate("/");
      return;
    }

    setActiveLink(href);

    const targetId = href.substring(1);

    if (targetId === "home") {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
      return;
    }

    document.getElementById(targetId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <header className="aaradhya-navbar-wrapper">
      <nav className="aaradhya-navbar">

        {/* LOGO */}
        <a
          href="/"
          className="aaradhya-navbar-logo"
          aria-label="Aaradhya Group Home"
          onClick={(event) => {
            event.preventDefault();
            handleNavigation("/");
          }}
        >
          <img
            src={logo33}
            alt="Aaradhya Mahila Urban Credit Co-op Society Ltd."
          />
        </a>

        {/* DESKTOP NAVIGATION */}
        <div className="aaradhya-navbar-links">
          {navigationLinks.map((link, index) => (
            <a
              key={link.label}
              href={link.href}
              className={`aaradhya-nav-link ${
                activeLink === link.href ? "active" : ""
              }`}
              style={{ "--nav-index": index }}
              onClick={(event) => {
                event.preventDefault();
                handleNavigation(link.href);
              }}
              aria-current={
                activeLink === link.href ? "location" : undefined
              }
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CONTACT BUTTON */}
        <a
          href="tel:+919372221118"
          className="aaradhya-navbar-contact"
        >
          <span className="aaradhya-contact-icon">
            <Phone size={19} fill="currentColor" />
          </span>

          <span>+91 93722 21118</span>
        </a>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          className="aaradhya-mobile-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="aaradhya-mobile-menu"
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

        {/* MOBILE MENU */}
        <div
          id="aaradhya-mobile-menu"
          className={`aaradhya-mobile-menu ${
            menuOpen ? "menu-open" : ""
          }`}
          aria-hidden={!menuOpen}
          inert={!menuOpen}
        >
          <div className="aaradhya-mobile-menu-inner">

            <div className="aaradhya-mobile-menu-header">
              <span>Explore Aaradhya</span>
              <span className="aaradhya-menu-line"></span>
            </div>

            <div className="aaradhya-mobile-links">
              {navigationLinks.map((link, index) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={`aaradhya-mobile-link ${
                    activeLink === link.href ? "active" : ""
                  }`}
                  style={{ "--menu-index": index }}
                  tabIndex={menuOpen ? 0 : -1}
                  onClick={(event) => {
                    event.preventDefault();
                    handleNavigation(link.href);
                  }}
                >
                  <span className="aaradhya-mobile-link-number">
                    0{index + 1}
                  </span>

                  <span className="aaradhya-mobile-link-text">
                    {link.label}
                  </span>

                  <ChevronRight size={18} />
                </a>
              ))}
            </div>

            {/* MOBILE CONTACT */}
            <a
              href="tel:+919372221118"
              className="aaradhya-mobile-contact"
              tabIndex={menuOpen ? 0 : -1}
              onClick={closeMenu}
            >
              <Phone size={18} fill="currentColor" />
              <span>+91 93722 21118</span>
            </a>

            <div className="aaradhya-mobile-footer">
              Banking with Trust, Growing Together.
            </div>

          </div>
        </div>

      </nav>
    </header>
  );
};

export default Navbar;
