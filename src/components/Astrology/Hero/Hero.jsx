
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import astroherobg from "../../../assets/astroherobg.png";
import "./Hero.css";

const Hero = () => {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.2,
        delayChildren: shouldReduceMotion ? 0 : 0.2,
      },
    },
  };

  const textVariants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 30,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.9,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section className="astrology-hero">

      {/* Background Overlay */}
      <div className="astrology-hero-overlay" />

      {/* Decorative Elements */}
      <div className="astrology-hero-glow astrology-glow-one" />
      <div className="astrology-hero-glow astrology-glow-two" />

      {/* Hero Content */}
      <div className="astrology-hero-container">

        <motion.div
          className="astrology-hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >

          {/* Eyebrow */}
          <motion.div
            className="astrology-hero-eyebrow"
            variants={textVariants}
          >
            <span className="astrology-eyebrow-line" />
            <span>Astrology Guidance</span>
            <span className="astrology-eyebrow-line" />
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            className="astrology-hero-title"
            variants={textVariants}
          >
            Discover Your Destiny
            <span>with Astrology</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            className="astrology-hero-description"
            variants={textVariants}
          >
            Discover the power of astrology and gain a deeper
            understanding of your life's journey. Get personalized
            astrological guidance to overcome challenges, make better
            decisions, and move towards a happier, peaceful, and
            successful future.
          </motion.p>

          {/* CTA Button */}
          <motion.div variants={textVariants}>
            <motion.a
              href="/services"
              className="astrology-hero-button"
              whileHover={
                shouldReduceMotion
                  ? {}
                  : {
                      scale: 1.045,
                      y: -5,
                    }
              }
              whileTap={{ scale: 0.97 }}
              transition={{
                duration: 0.3,
                ease: "easeOut",
              }}
            >
              <span>Explore Services</span>

              <span className="astrology-button-arrow">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M5 12H19M19 12L12 5M19 12L12 19"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </motion.a>
          </motion.div>

        </motion.div>

      </div>

      {/* Bottom Decorative Line */}
      <div className="astrology-hero-bottom-line" />

    </section>
  );
};

export default Hero;
