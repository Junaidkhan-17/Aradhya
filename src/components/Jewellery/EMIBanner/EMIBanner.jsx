
import React from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import "./EMIBanner.css";

const leftVariants = {
  hidden: {
    opacity: 0,
    x: -100,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 1,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const circleVariants = {
  hidden: {
    opacity: 0,
    y: 100,
    scale: 0.8,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.9,
      delay: 0.3,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const EMIBanner = () => {
  return (
    <section className="aradhya-emi-banner">
      <div className="aradhya-emi-banner__container">

        {/* LEFT CONTENT */}
        <motion.div
          className="aradhya-emi-banner__content"
          variants={leftVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <h2>
            Buy Gold Jewellery
            <br />
            on Easy EMIs
          </h2>

          <p>
            Make your dream sparkle, with flexible payment
            options.
          </p>

          <a
            href="#emi-offers"
            className="aradhya-emi-banner__button"
          >
            <span>Know More</span>
            <ArrowRight size={18} />
          </a>
        </motion.div>

        {/* RIGHT CIRCLE */}
        <motion.div
          className="aradhya-emi-banner__circle-wrapper"
          variants={circleVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className="aradhya-emi-banner__circle">
            <span className="aradhya-emi-banner__circle-top">
              Easy
            </span>

            <h3>EMI</h3>

            <span className="aradhya-emi-banner__circle-bottom">
              Options
            </span>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default EMIBanner;
