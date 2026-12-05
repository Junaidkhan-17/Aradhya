import React, { useState } from "react";
import { motion } from "motion/react";
import { MessageCircle, ArrowRight } from "lucide-react";
import UseAnimations from "react-useanimations";
import jewellerlogo1 from "../../../assets/jewellerlogo1.png";
import facebook from "react-useanimations/lib/facebook";
import instagram from "react-useanimations/lib/instagram";
import messageCircle from "react-useanimations/lib/messageCircle";

import "./Footer.css";

const footerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 45,
    scale: 0.96,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const Footer = () => {
  const [email, setEmail] = useState("");

  const handleNewsletterSubmit = (event) => {
    event.preventDefault();

    if (!email.trim()) return;

    alert("Thank you for subscribing!");
    setEmail("");
  };

  return (
    <footer className="aradhya-footer">
      <motion.div
        className="aradhya-footer__container"
        variants={footerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{
          once: true,
          amount: 0.15,
        }}
      >
        {/* BRAND */}

        <motion.div className="aradhya-footer__brand" variants={itemVariants}>
          <a href="#home" className="aradhya-footer__logo">
            <img src={jewellerlogo1} alt="Aradhya Jewellers" />
          </a>

          <p className="aradhya-footer__tagline">
            Timeless Beauty. Forever Yours.
          </p>
        </motion.div>

        {/* QUICK LINKS */}

        <motion.div
          className="aradhya-footer__column aradhya-footer__quick-links"
          variants={itemVariants}
        >
          <h3>Quick Links</h3>

          <ul>
            <li>
              <a href="#home">Home</a>
            </li>

            <li>
              <a href="#about">About Us</a>
            </li>

            <li>
              <a href="#collections">Collections</a>
            </li>

            <li>
              <a href="#offers">Offers</a>
            </li>

            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </motion.div>

        {/* SERVICES */}

        <motion.div
          className="aradhya-footer__column aradhya-footer__services"
          variants={itemVariants}
        >
          <h3>Our Services</h3>

          <ul>
            <li>
              <a href="#services">Gold Exchange</a>
            </li>

            <li>
              <a href="#services">Easy EMI</a>
            </li>

            <li>
              <a href="#services">Pawn Shop</a>
            </li>
          </ul>
        </motion.div>

        {/* SOCIAL MEDIA */}

        <motion.div
          className="aradhya-footer__column aradhya-footer__social"
          variants={itemVariants}
        >
          <h3>Follow Us</h3>

          <div className="aradhya-footer__social-links">
            <a
              href="https://wa.me/917972326562?text=Hello%2C%20I%20would%20like%20to%20know%20more."
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
            >
              <UseAnimations animation={messageCircle} size={32} />
            </a>

            <a
              href="https://www.facebook.com/share/1Bhkif1FVf/?mibextid=wwXIfr"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <UseAnimations animation={facebook} size={32} />
            </a>

            <a
              href="https://www.instagram.com/aradhya_jewellers?dmpr=MXR4M2U5bHN4cHQ4OQ%3D%3D&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <UseAnimations animation={instagram} size={32} />
            </a>
          </div>
        </motion.div>

        {/* NEWSLETTER */}

        <motion.div
          className="aradhya-footer__newsletter"
          variants={itemVariants}
        >
          <h3>Subscribe to our Newsletter</h3>

          <p>Get the latest offers &amp; updates.</p>

          <form
            className="aradhya-footer__newsletter-form"
            onSubmit={handleNewsletterSubmit}
          >
            <input
              type="email"
              placeholder="Enter your email address"
              aria-label="Email address"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />

            <button type="submit" aria-label="Subscribe">
              <ArrowRight size={20} />
            </button>
          </form>
        </motion.div>
      </motion.div>
    </footer>
  );
};

export default Footer;
