
import React, { useEffect, useRef } from "react";

import {
  MapPin,
  Phone,
  Mail,
  Clock,
} from "lucide-react";

import UseAnimations from "react-useanimations";

import facebook from "react-useanimations/lib/facebook";
import instagram from "react-useanimations/lib/instagram";
import messageCircle from "react-useanimations/lib/messageCircle";

import "./Footer.css";

/* ==========================================
   QUICK LINKS
========================================== */

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Our Services", href: "#services" },
  { label: "Deposit Schemes", href: "#deposit-schemes" },
  { label: "Loan Schemes", href: "#loan-schemes" },
  { label: "Contact Us", href: "#contact" },
];

/* ==========================================
   SERVICES
========================================== */

const services = [
  { label: "Savings Account", href: "#services" },
  { label: "Fixed Deposit (FD)", href: "#deposit-schemes" },
  { label: "Recurring Deposit (RD)", href: "#deposit-schemes" },
  { label: "Gold Loan", href: "#gold-loan" },
  { label: "Personal Loan", href: "#loan-schemes" },
  { label: "Business Loan", href: "#loan-schemes" },
];

/* ==========================================
   CONTACT DETAILS
========================================== */

const contactDetails = [
  {
    icon: MapPin,
    content: (
      <>
        Sahyog Apartment, Plot no. 855/8,
        <br />
        near Sangam Talkies Road, Juni
        <br />
        Shukrawari, Ganesh Nagar, Sharda
        <br />
        Chowk, Nagpur, 440024.
      </>
    ),
    href: "https://www.google.com/maps/search/?api=1&query=Sahyog+Apartment+Juni+Shukrawari+Nagpur+Maharashtra+440024",
    external: true,
  },
  {
    icon: Phone,
    content: (
      <>
        0712 270 1118
        <br />
        +91 93722 21118
      </>
    ),
    href: "tel:+919372221118",
  },
  {
    icon: Mail,
    content: "info@aaradhyabank.com",
    href: "mailto:info@aaradhyabank.com",
  },
  {
    icon: Clock,
    content: "Mon - Sat: 10:00 AM - 05:00 PM",
    href: null,
  },
];

/* ==========================================
   SOCIAL MEDIA LINKS
========================================== */

const socialLinks = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/share/1Bhkif1FVf/?mibextid=wwXIfr",
    icon: facebook,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/aradhya_jewellers?dmpr=MXR4M2U5bHN4cHQ4OQ%3D%3D&utm_source=qr",
    icon: instagram,
  },
  {
    name: "Whatsapp",
    href: "https://wa.me/919372221118?text=Hello%2C%20I%20would%20like%20to%20know%20more.",
    icon: messageCircle,
  },
];

/* ==========================================
   FOOTER COMPONENT
========================================== */

const Footer = () => {
  const footerRef = useRef(null);

  /* ==========================================
     FOOTER SCROLL REVEAL
  ========================================== */

  useEffect(() => {
    const footer = footerRef.current;

    if (!footer) return;

    if (!("IntersectionObserver" in window)) {
      footer.classList.add("footer-visible");
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          footer.classList.add("footer-visible");
          observer.unobserve(footer);
        }
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -35px 0px",
      }
    );

    observer.observe(footer);

    return () => observer.disconnect();
  }, []);

  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-section" ref={footerRef}>
      <div className="footer-container">

        {/* ==================================
            FOOTER MAIN CONTENT
        ================================== */}

        <div className="footer-main-grid">

          {/* ==================================
              BRAND COLUMN
          ================================== */}

          <div
            className="footer-brand-column footer-reveal"
            style={{ "--footer-delay": "0.1s" }}
          >
            <a
              href="#home"
              className="footer-brand"
              aria-label="Aaradhya Banking home"
            >
              <span className="footer-brand-symbol">
                <span className="footer-symbol-top"></span>
                <span className="footer-symbol-bottom"></span>
              </span>

              <span className="footer-brand-text">
                <span className="footer-brand-name">
                  aradhya
                </span>

                <span className="footer-brand-tagline">
                  Mahila Urban Credit
                  <br />
                  Co-op Society Ltd.
                </span>
              </span>
            </a>

            <p className="footer-description">
              Aaradhya Mahila Urban Credit Co-op Society Ltd.
              Dedicated to the financial empowerment of women
              and community growth in Nagpur.
            </p>

            {/* SOCIAL MEDIA */}

            <div className="footer-social-links">
              {socialLinks.map((social, index) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-link"
                  aria-label={social.name}
                  style={{
                    "--social-delay": `${0.55 + index * 0.12}s`,
                  }}
                >
                  <UseAnimations
                    animation={social.icon}
                    size={20}
                    className="footer-social-animation"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* ==================================
              QUICK LINKS
          ================================== */}

          <div
            className="footer-links-column footer-reveal"
            style={{ "--footer-delay": "0.25s" }}
          >
            <h3 className="footer-column-heading">
              Quick Links
            </h3>

            <span className="footer-heading-underline"></span>

            <ul className="footer-link-list">
              {quickLinks.map((link, index) => (
                <li
                  key={link.label}
                  style={{
                    "--item-delay": `${0.35 + index * 0.09}s`,
                  }}
                >
                  <a href={link.href}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* ==================================
              SERVICES
          ================================== */}

          <div
            className="footer-services-column footer-reveal"
            style={{ "--footer-delay": "0.4s" }}
          >
            <h3 className="footer-column-heading">
              Our Services
            </h3>

            <span className="footer-heading-underline"></span>

            <ul className="footer-link-list">
              {services.map((service, index) => (
                <li
                  key={service.label}
                  style={{
                    "--item-delay": `${0.5 + index * 0.09}s`,
                  }}
                >
                  <a href={service.href}>
                    {service.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* ==================================
              CONTACT INFORMATION
          ================================== */}

          <div
            className="footer-contact-column footer-reveal"
            style={{ "--footer-delay": "0.55s" }}
          >
            <h3 className="footer-column-heading">
              Contact Us
            </h3>

            <span className="footer-heading-underline"></span>

            <div className="footer-contact-list">
              {contactDetails.map((detail, index) => {
                const Icon = detail.icon;

                return (
                  <div
                    className="footer-contact-item"
                    key={index}
                    style={{
                      "--item-delay": `${0.65 + index * 0.12}s`,
                    }}
                  >
                    <span className="footer-contact-icon">
                      <Icon size={17} strokeWidth={2.6} />
                    </span>

                    <div className="footer-contact-text">
                      {detail.href ? (
                        <a
                          href={detail.href}
                          target={
                            detail.external ? "_blank" : undefined
                          }
                          rel={
                            detail.external
                              ? "noopener noreferrer"
                              : undefined
                          }
                        >
                          {detail.content}
                        </a>
                      ) : (
                        <p>{detail.content}</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* ==================================
            FOOTER BOTTOM
        ================================== */}

        <div className="footer-bottom footer-reveal">
          <p>
            ©
            <strong>
              Aaradhya Mahila Urban Credit Co-op Society Ltd.
            </strong>{" "}
            All Rights Reserved.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
