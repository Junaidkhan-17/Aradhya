
import React from "react";
import { motion, useReducedMotion } from "motion/react";

import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ChevronRight,
  Flower2,
} from "lucide-react";
import astrologylogo from "../../../assets/astrologylogo.png";
import UseAnimations from "react-useanimations";
import facebook from "react-useanimations/lib/facebook";
import instagram from "react-useanimations/lib/instagram";
import messageCircle from "react-useanimations/lib/messageCircle";

import "./Footer.css";

/* ==========================================
   FOOTER CONFIGURATION
========================================== */

const FOOTER_DATA = {
  email: "Aradhyaastro55@gmail.com",
  phone: "7620953188",
  whatsapp: "917620953188",

  address: [
    "10 Oasis 34, Parsodi Mihan",
    "Nagpur, Maharashtra – 441108",
  ],

  workingHours: "Mon - Sat : 9:00 AM - 8:00 PM",

  facebook:
    "https://www.facebook.com/share/1Bhkif1FVf/?mibextid=wwXIfr",

  instagram:
    "https://www.instagram.com/aradhya_jewellers?dmpr=MXR4M2U5bHN4cHQ4OQ%3D%3D&utm_source=qr",
};

/* ==========================================
   FOOTER NAVIGATION
========================================== */

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Products", href: "#products" },
  { label: "Contact Us", href: "#contact" },
];

const services = [
  "Astrology Consultation",
  "Kundali Analysis",
  "Horoscope Guidance",
  "Gemstone Consultation",
  "Vastu Guidance",
  "Numerology Consultation",
];

/* ==========================================
   WAVE ANIMATION
========================================== */

const footerContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.15,
    },
  },
};

const footerColumnVariants = {
  hidden: {
    opacity: 0,
    x: -35,
    y: 24,
  },

  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: {
      duration: 1.1,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const footerItemVariants = {
  hidden: {
    opacity: 0,
    x: -22,
    y: 12,
  },

  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const Footer = () => {
  const shouldReduceMotion = useReducedMotion();

  const animationProps = shouldReduceMotion
    ? {
        initial: false,
        whileInView: { opacity: 1, x: 0, y: 0 },
        viewport: { once: true },
      }
    : {
        initial: "hidden",
        whileInView: "visible",
        viewport: {
          once: true,
          amount: 0.12,
        },
      };

  const currentYear = new Date().getFullYear();

  const createServiceWhatsAppLink = (service) => {
    const message = `Hello Aradhya Astrology, I would like to know more about ${service}.`;

    return `https://wa.me/${FOOTER_DATA.whatsapp}?text=${encodeURIComponent(message)}`;
  };

  return (
    <footer className="aradhya-footer" id="footer">

      {/* BACKGROUND OVERLAY */}
      <div className="aradhya-footer-overlay" />

      <div className="aradhya-footer-container">

        {/* =================================
            MAIN FOOTER COLUMNS
        ================================== */}

        <motion.div
          className="aradhya-footer-grid"
          variants={footerContainerVariants}
          {...animationProps}
        >

          {/* =================================
              COLUMN 1 - BRAND
          ================================== */}

          <motion.div
            className="footer-brand-column"
            variants={footerColumnVariants}
          >

            {/* BRAND LOGO */}
        <motion.div className="astro-footer__brand">
          <a href="#home" className="astro-footer__logo">
            <img src={astrologylogo} alt="Aradhya Jewellers" />
          </a>
        </motion.div>

            {/* DESCRIPTION */}
            <motion.p
              className="footer-brand-description"
              variants={footerItemVariants}
            >
              Discover the wisdom of Vedic Astrology
              and find guidance for a happier,
              more prosperous life.
            </motion.p>

            {/* SOCIAL LINKS */}
            <motion.div
              className="footer-social-links"
              variants={footerItemVariants}
            >

              <a
                href={FOOTER_DATA.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="footer-social-icon"
              >
                <UseAnimations animation={facebook} size={22} />
              </a>

              <a
                href={FOOTER_DATA.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="footer-social-icon"
              >
                <UseAnimations animation={instagram} size={22} />
              </a>

              <a
                href={`https://wa.me/${FOOTER_DATA.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="footer-social-icon"
              >
                <UseAnimations animation={messageCircle} size={22} />
              </a>

            </motion.div>

          </motion.div>

          {/* =================================
              COLUMN 2 - QUICK LINKS
          ================================== */}

          <motion.div
            className="footer-links-column"
            variants={footerColumnVariants}
          >

            <motion.h3 variants={footerItemVariants}>
              Quick Links
            </motion.h3>

            <div className="footer-heading-divider">
              <span />
              <i />
              <span />
            </div>

            <motion.ul
              className="footer-navigation-list"
              variants={footerContainerVariants}
            >

              {quickLinks.map((link) => (
                <motion.li
                  key={link.label}
                  variants={footerItemVariants}
                >
                  <a href={link.href}>
                    <ChevronRight />
                    <span>{link.label}</span>
                  </a>
                </motion.li>
              ))}

            </motion.ul>

          </motion.div>

          {/* =================================
              COLUMN 3 - SERVICES
          ================================== */}

          <motion.div
            className="footer-services-column"
            variants={footerColumnVariants}
          >

            <motion.h3 variants={footerItemVariants}>
              Our Services
            </motion.h3>

            <div className="footer-heading-divider">
              <span />
              <i />
              <span />
            </div>

            <motion.ul
              className="footer-navigation-list"
              variants={footerContainerVariants}
            >

              {services.map((service) => (
                <motion.li
                  key={service}
                  variants={footerItemVariants}
                >
                  <a
                    href={createServiceWhatsAppLink(service)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ChevronRight />
                    <span>{service}</span>
                  </a>
                </motion.li>
              ))}

            </motion.ul>

          </motion.div>

          {/* =================================
              COLUMN 4 - CONTACT INFO
          ================================== */}

          <motion.div
            className="footer-contact-column"
            variants={footerColumnVariants}
          >

            <motion.h3 variants={footerItemVariants}>
              Contact Info
            </motion.h3>

            <div className="footer-heading-divider">
              <span />
              <i />
              <span />
            </div>

            <motion.div
              className="footer-contact-list"
              variants={footerContainerVariants}
            >

              {/* PHONE */}
              <motion.a
                href={`tel:+91${FOOTER_DATA.phone}`}
                className="footer-contact-item"
                variants={footerItemVariants}
              >
                <Phone />

                <span>+91 {FOOTER_DATA.phone}</span>
              </motion.a>

              {/* EMAIL */}
              <motion.a
                href={`mailto:${FOOTER_DATA.email}`}
                className="footer-contact-item"
                variants={footerItemVariants}
              >
                <Mail />

                <span>{FOOTER_DATA.email}</span>
              </motion.a>

              {/* ADDRESS */}
              <motion.a
                href="https://www.google.com/maps/search/?api=1&query=10%20Oasis%2034%2C%20Parsodi%20Mihan%2C%20Nagpur%2C%20Maharashtra%20441108"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-contact-item footer-address-item"
                variants={footerItemVariants}
              >
                <MapPin />

                <span>
                  {FOOTER_DATA.address[0]}
                  <br />
                  {FOOTER_DATA.address[1]}
                </span>
              </motion.a>

              {/* WORKING HOURS */}
              <motion.div
                className="footer-contact-item"
                variants={footerItemVariants}
              >
                <Clock />

                <span>{FOOTER_DATA.workingHours}</span>
              </motion.div>

            </motion.div>

          </motion.div>

        </motion.div>

        {/* =================================
            FOOTER BOTTOM DECORATION
        ================================== */}

        <motion.div
          className="footer-bottom-decoration"
          initial={{
            opacity: 0,
            scaleX: shouldReduceMotion ? 1 : 0.75,
          }}
          whileInView={{
            opacity: 1,
            scaleX: 1,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 1.2,
            ease: "easeOut",
          }}
        >

          <span />
          <Flower2 />
          <span />

        </motion.div>

        {/* =================================
            COPYRIGHT
        ================================== */}

        <motion.div
          className="aradhya-footer-bottom"
          initial={{
            opacity: 0,
            y: shouldReduceMotion ? 0 : 15,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 0.9,
            delay: 0.2,
          }}
        >

          <div className="footer-copyright">
            © {currentYear} Aaradhya Astrology.
            All Rights Reserved.
          </div>

          <span className="footer-bottom-separator" />

          <div className="footer-credit">
            Designed with
            <span className="footer-heart">♥</span>
            for a Better Tomorrow
          </div>

        </motion.div>

      </div>

    </footer>
  );
};

export default Footer;
