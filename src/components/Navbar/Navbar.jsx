
import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";

import {
  IconButton,
  Drawer,
  List,
  ListItemButton,
} from "@mui/material";

import {
  Menu,
  X,
  ArrowUpRight,
  ChevronDown,
  Phone,
} from "lucide-react";

import "./Navbar.css";

import {
  getNavbarConfig,
  navbarConfig,
  navigationItems,
} from "./navbarConfig";

const CONTACT_NUMBER = "+919372221118";
const CONTACT_DISPLAY = "+91 93722 21118";

// All business logos in rotation order
const businessLogos = [
  navbarConfig.home,
  navbarConfig.jewellery,
  navbarConfig.bank,
  navbarConfig.restaurant,
  navbarConfig.astrology,
];

const LOGO_ROTATION_INTERVAL = 3000;

const mobileLinkVariants = {
  hidden: {
    opacity: 0,
    x: 25,
    filter: "blur(4px)",
  },
  visible: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// ========================================
// LOGO ROTATOR
// ========================================

const LogoRotator = ({ logo, label, mobile = false }) => {
  return (
    <div
      className={`navbar-logo-rotator ${
        mobile ? "mobile-logo-rotator" : ""
      }`}
      aria-label={`${label} logo`}
    >
      <AnimatePresence mode="wait">
        <motion.img
          key={logo}
          src={logo}
          alt={`${label} logo`}
          className="rotating-navbar-logo"
          initial={{
            opacity: 0,
            y: 18,
            scale: 0.94,
            filter: "blur(3px)",
          }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
            filter: "blur(0px)",
          }}
          exit={{
            opacity: 0,
            y: -12,
            scale: 0.96,
            filter: "blur(2px)",
          }}
          transition={{
            duration: 0.65,
            ease: [0.22, 1, 0.36, 1],
          }}
        />
      </AnimatePresence>
    </div>
  );
};

// ========================================
// MAIN NAVBAR
// ========================================

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [businessMenuOpen, setBusinessMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [logoIndex, setLogoIndex] = useState(0);

  const location = useLocation();

  const currentConfig = getNavbarConfig(location.pathname);

  // Rotate logos only on the parent homepage.
  // Individual business pages retain their own logo.
  const isParentHome = location.pathname === "/";

  const displayedConfig = isParentHome
    ? businessLogos[logoIndex]
    : currentConfig;

  const currentTheme = currentConfig.theme;

  const navbarStyle = {
    "--navbar-accent": currentTheme.accent,
  };

  // ========================================
  // AUTOMATIC LOGO ROTATION
  // ========================================

  useEffect(() => {
    if (!isParentHome) {
      setLogoIndex(0);
      return;
    }

    const logoInterval = setInterval(() => {
      setLogoIndex((prevIndex) => {
        return (prevIndex + 1) % businessLogos.length;
      });
    }, LOGO_ROTATION_INTERVAL);

    return () => clearInterval(logoInterval);
  }, [isParentHome]);

  // ========================================
  // SCROLL DETECTION
  // ========================================

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // ========================================
  // CLOSE MENUS ON ROUTE CHANGE
  // ========================================

  useEffect(() => {
    setMenuOpen(false);
    setBusinessMenuOpen(false);
  }, [location.pathname]);

  const closeMenu = () => {
    setMenuOpen(false);
    setBusinessMenuOpen(false);
  };

  const toggleBusinessMenu = () => {
    setBusinessMenuOpen((prev) => !prev);
  };

  return (
    <>
      {/* MAIN NAVBAR */}

      <motion.header
        className={`floating-navbar ${
          isScrolled ? "navbar-scrolled" : ""
        }`}
        style={navbarStyle}
        initial={{ opacity: 0, y: -25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.8,
          delay: 0.15,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <div className="navbar-inner">

          {/* BRAND LOGO */}

          <NavLink
            to="/"
            className="navbar-brand"
            aria-label="Aradhya Group Home"
            onClick={closeMenu}
          >
            <LogoRotator
              logo={displayedConfig.logo}
              label={displayedConfig.label}
            />
          </NavLink>

          {/* DESKTOP NAVIGATION */}

          <nav
            className="navbar-navigation"
            aria-label="Main navigation"
          >
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `navbar-link ${isActive ? "active" : ""}`
              }
            >
              Home
            </NavLink>

            {/* BUSINESSES DROPDOWN */}

            <div className="navbar-dropdown">
              <button
                type="button"
                className={`navbar-link navbar-dropdown-trigger ${
                  navigationItems.some(
                    (item) =>
                      location.pathname === item.path ||
                      location.pathname.startsWith(`${item.path}/`)
                  )
                    ? "active"
                    : ""
                }`}
                aria-expanded={businessMenuOpen}
                aria-haspopup="true"
                onClick={toggleBusinessMenu}
              >
                Our Businesses

                <ChevronDown
                  size={15}
                  className={`dropdown-chevron ${
                    businessMenuOpen ? "dropdown-chevron-open" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {businessMenuOpen && (
                  <motion.div
                    className="navbar-dropdown-menu"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.22 }}
                  >
                    {navigationItems.map((item) => (
                      <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                          `navbar-dropdown-link ${
                            isActive ? "active" : ""
                          }`
                        }
                        onClick={closeMenu}
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight size={16} />
                      </NavLink>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <NavLink
              to="/about"
              className={({ isActive }) =>
                `navbar-link ${isActive ? "active" : ""}`
              }
            >
              About Us
            </NavLink>
          </nav>

          {/* CONTACT BUTTON */}

          <a
            href={`tel:${CONTACT_NUMBER}`}
            className="navbar-contact-button"
            aria-label={`Call ${CONTACT_DISPLAY}`}
          >
            <span>{CONTACT_DISPLAY}</span>

            <span className="navbar-contact-icon">
              <Phone size={17} fill="currentColor" />
            </span>
          </a>

          {/* MOBILE MENU BUTTON */}

          <IconButton
            className="mobile-menu-button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="navbar-mobile-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </IconButton>

        </div>
      </motion.header>

      {/* MOBILE NAVIGATION DRAWER */}

      <Drawer
        anchor="right"
        open={menuOpen}
        onClose={closeMenu}
        transitionDuration={{
          enter: 420,
          exit: 320,
        }}
        sx={{
          zIndex: 1500,
        }}
        ModalProps={{
          keepMounted: true,
        }}
        PaperProps={{
          id: "navbar-mobile-drawer",
          className: "navbar-mobile-drawer",
          sx: {
            backgroundColor: "#122a25",
            color: "#ffffff",
            width: "min(88vw, 380px)",
            maxWidth: "100%",
          },
        }}
      >
        <div className="mobile-drawer-header">

          <NavLink
            to="/"
            aria-label="Aradhya Group Home"
            onClick={closeMenu}
          >
            <LogoRotator
              logo={displayedConfig.logo}
              label={displayedConfig.label}
              mobile
            />
          </NavLink>

          <IconButton
            onClick={closeMenu}
            aria-label="Close navigation"
          >
            <X size={24} />
          </IconButton>

        </div>

        {/* MOBILE NAVIGATION LINKS */}

        <nav aria-label="Mobile navigation">
          <List className="mobile-navigation-list">

            {/* HOME */}

            <motion.div
              variants={mobileLinkVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.08 }}
            >
              <ListItemButton
                component={NavLink}
                to="/"
                end
                onClick={closeMenu}
                className="mobile-navigation-link"
              >
                <span>Home</span>
                <ArrowUpRight size={19} />
              </ListItemButton>
            </motion.div>

            {/* BUSINESS HEADING */}

            <motion.div
              className="mobile-business-heading"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.16, duration: 0.35 }}
            >
              Our Businesses
            </motion.div>

            {/* BUSINESS LINKS */}

            {navigationItems.map((item, index) => (
              <motion.div
                key={item.path}
                variants={mobileLinkVariants}
                initial="hidden"
                animate="visible"
                transition={{
                  delay: 0.22 + index * 0.11,
                }}
              >
                <ListItemButton
                  component={NavLink}
                  to={item.path}
                  onClick={closeMenu}
                  className="mobile-navigation-link mobile-business-link"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight size={19} />
                </ListItemButton>
              </motion.div>
            ))}

            {/* ABOUT US */}

            <motion.div
              variants={mobileLinkVariants}
              initial="hidden"
              animate="visible"
              transition={{
                delay: 0.22 + navigationItems.length * 0.11,
              }}
            >
              <ListItemButton
                component={NavLink}
                to="/about"
                onClick={closeMenu}
                className="mobile-navigation-link"
              >
                <span>About Us</span>
                <ArrowUpRight size={19} />
              </ListItemButton>
            </motion.div>

          </List>
        </nav>

        {/* MOBILE DRAWER FOOTER */}

        <div className="mobile-drawer-footer">

          <a
            href={`tel:${CONTACT_NUMBER}`}
            className="mobile-contact-button"
          >
            <Phone size={17} />
            <span>{CONTACT_DISPLAY}</span>
          </a>

          <p>ARADHYA GROUP OF BUSINESS</p>

        </div>

      </Drawer>
    </>
  );
};

export default Navbar;
