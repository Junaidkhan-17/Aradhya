
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check, Phone, Star } from "lucide-react";
import astrologerimage from "../../../assets/astrologerimage.png";
import "./AboutAstrologer.css";

const expertiseList = [
  "Astrology Consultation",
  "Horoscope Guidance",
  "Gemstone Consultation",
  "Kundali Analysis",
  "Career & Business Guidance",
  "Vastu Consultation",
  "Marriage Compatibility Guidance",
];

const AboutAstrologer = () => {
  const shouldReduceMotion = useReducedMotion();

  const revealFromRight = {
    hidden: {
      opacity: 0,
      x: shouldReduceMotion ? 0 : 55,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.8,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const revealFromLeft = {
    hidden: {
      opacity: 0,
      x: shouldReduceMotion ? 0 : -80,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 1.1,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const rightContentVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.5,
      },
    },
  };

  const expertiseVariants = {
    hidden: {
      opacity: 0,
      x: shouldReduceMotion ? 0 : 25,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.55,
        ease: "easeOut",
      },
    },
  };

  return (
    <section id="about" className="astrology-about-section">

      {/* Background Overlay */}
      <div className="astrology-about-overlay" />

      <div className="astrology-about-container">

        {/* SECTION HEADING */}
        <motion.div
          className="astrology-about-header"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          <h2>About Our Astrologer</h2>

          <p>
            Get expert astrology, Kundali, gemstone, and Vastu guidance
            with Falguni Jaiswal for a positive and balanced life.
          </p>

          <div className="astrology-about-divider">
            <span />
            <div className="astrology-om-symbol">ॐ</div>
            <span />
          </div>
        </motion.div>

        {/* MAIN TWO COLUMN CONTENT */}
        <div className="astrology-about-content">

          {/* LEFT IMAGE */}
          <motion.div
            className="astrology-about-image-column"
            variants={revealFromLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="astrology-about-image-wrapper">

              <img
                src={astrologerimage}
                alt="Astrologer Falguni Jaiswal"
                className="astrology-about-image"
                loading="lazy"
              />

              <div className="astrology-about-image-shine" />

              {/* IMAGE CONTACT CARD */}
              <div className="astrology-about-contact-card">
                <div className="astrology-contact-card-label">
                  Astrologer:
                </div>

                <h3>Falguni Jaiswal</h3>

                <span className="astrology-contact-card-divider" />

                <a href="tel:+917947290705">
                  <Phone size={17} fill="currentColor" />
                  <span>+91 7947290705</span>
                </a>
              </div>

            </div>
          </motion.div>

          {/* RIGHT CONTENT */}
          <motion.div
            className="astrology-about-details"
            variants={rightContentVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >

            {/* ASTROLOGER INTRODUCTION */}
            <motion.div
              className="astrology-about-intro"
              variants={revealFromRight}
            >
              <h3>Meet Our Astrologer – Falguni Jaiswal</h3>
              <span className="astrology-details-heading-line" />
            </motion.div>

            {/* FIRST PARAGRAPH */}
            <motion.p
              className="astrology-about-paragraph"
              variants={revealFromRight}
            >
              Falguni Jaiswal is an astrologer and director at Aaradhya
              Astrology, dedicated to helping people find clarity and
              direction in their lives through astrology. She provides
              personalized astrological consultations and guidance to
              help individuals understand life’s challenges and make
              better decisions.
            </motion.p>

            {/* SECOND PARAGRAPH */}
            <motion.p
              className="astrology-about-paragraph"
              variants={revealFromRight}
            >
              With guidance in Kundali analysis, horoscope consultation,
              gemstone selection, and Vastu-related matters, she aims to
              help people move towards a more positive, balanced, and
              successful life.
            </motion.p>

            {/* EXPERTISE HEADING */}
            <motion.div
              className="astrology-expertise-heading"
              variants={revealFromRight}
            >
              <h3>Our Expertise:</h3>
              <span />
            </motion.div>

            {/* EXPERTISE LIST */}
            <motion.div
              className="astrology-expertise-grid"
              variants={revealFromRight}
            >
              {expertiseList.map((item, index) => (
                <motion.div
                  className="astrology-expertise-item"
                  key={item}
                  variants={expertiseVariants}
                >
                  <span className="astrology-expertise-check">
                    <Check size={13} strokeWidth={3} />
                  </span>
                  <span>{item}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* EXPERIENCE BADGE */}
            <motion.div
              className="astrology-experience-wrapper"
              variants={revealFromRight}
            >
              <div className="astrology-experience-badge">
                <Star
                  className="astrology-experience-star"
                  fill="currentColor"
                />

                <strong>10+</strong>

                <span>
                  years of
                  <br />
                  Experience
                </span>
              </div>
            </motion.div>

          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default AboutAstrologer;
