
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ShieldCheck,
  Gem,
  Handshake,
  Flower2,
} from "lucide-react";
import diamondimage from "../../../assets/diamondimage.png";

import "./SatisfactionGuarantee.css";

const trustFeatures = [
  {
    id: 1,
    icon: ShieldCheck,
    title: "100% Genuine",
    description: "Gemstones",
  },
  {
    id: 2,
    icon: Gem,
    title: "Trusted by",
    description: "Thousands",
  },
  {
    id: 3,
    icon: Handshake,
    title: "Astrology Experts",
    description: "Guidance",
  },
  {
    id: 4,
    icon: Flower2,
    title: "Your Belief",
    description: "Our Support",
  },
];

const rightContentVariants = {
  hidden: {
    opacity: 0,
    x: 65,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const leftContentVariants = {
  hidden: {
    opacity: 0,
    x: 90,
    scale: 0.96,
  },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      duration: 1.1,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const rightStaggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.22,
      delayChildren: 0.2,
    },
  },
};

const featureContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.25,
    },
  },
};

const featureVariants = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

const SatisfactionGuarantee = ({
  backgroundImage = "",
  visualImage = "/images/gemstone-guarantee.png",
}) => {
  const shouldReduceMotion = useReducedMotion();

  const animationProps = shouldReduceMotion
    ? {
        initial: false,
        whileInView: undefined,
        viewport: undefined,
      }
    : {
        initial: "hidden",
        whileInView: "visible",
        viewport: {
          once: true,
          amount: 0.2,
        },
      };

  const revealProps = shouldReduceMotion
    ? {}
    : {
        variants: rightContentVariants,
      };

  return (
    <section
      className="satisfaction-section"
      style={
        backgroundImage
          ? { "--satisfaction-bg-image": `url("${backgroundImage}")` }
          : {}
      }
    >
      <div className="satisfaction-overlay"></div>

      <div className="satisfaction-container">

        {/* MAIN CONTENT */}
        <div className="satisfaction-main">

          {/* LEFT VISUAL */}
          <motion.div
            className="satisfaction-visual"
            {...animationProps}
            variants={shouldReduceMotion ? undefined : leftContentVariants}
          >
            <div className="satisfaction-visual-inner">
              <img
                src={diamondimage}
                alt="21 Days Result Guarantee with genuine gemstones"
                className="satisfaction-visual-image"
                loading="lazy"
              />
            </div>
          </motion.div>

          {/* RIGHT CONTENT */}
          <motion.div
            className="satisfaction-content"
            {...animationProps}
            variants={
              shouldReduceMotion ? undefined : rightStaggerContainer
            }
          >
            {/* Decorative top ornament */}
            <motion.div
              className="satisfaction-heading-ornament"
              {...revealProps}
            >
              <span className="ornament-line"></span>

              <Flower2 className="ornament-icon" />

              <span className="ornament-line"></span>
            </motion.div>

            {/* Main heading */}
            <motion.h2
              className="satisfaction-heading"
              {...revealProps}
            >
              Your Satisfaction
              <span>Our Priority</span>
            </motion.h2>

            {/* Divider */}
            <motion.div
              className="satisfaction-divider"
              {...revealProps}
            >
              <span></span>
              <i></i>
              <span></span>
            </motion.div>

            {/* Supporting content */}
            <motion.p
              className="satisfaction-description"
              {...revealProps}
            >
              If You Don't Get Any Benefit
              <br className="desktop-break" />
              from Our Gemstones in
            </motion.p>

            {/* 21 Days Highlight */}
            <motion.div
              className="satisfaction-days"
              {...revealProps}
            >
              <span>21 Days</span>
            </motion.div>

            {/* Promise */}
            <motion.h3
              className="satisfaction-promise"
              {...revealProps}
            >
              We Promise to Return
            </motion.h3>

            {/* Refund Highlight */}
            <motion.div
              className="satisfaction-refund"
              {...revealProps}
            >
              <div className="refund-percentage">
                90%
              </div>

              <div className="refund-description">
                <span>of Your</span>
                <span>Amount</span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* BOTTOM TRUST FEATURES */}
        <motion.div
          className="satisfaction-features"
          {...animationProps}
          variants={
            shouldReduceMotion
              ? undefined
              : featureContainerVariants
          }
        >
          {trustFeatures.map((feature) => {
            const Icon = feature.icon;

            return (
              <motion.div
                className="satisfaction-feature"
                key={feature.id}
                variants={
                  shouldReduceMotion ? undefined : featureVariants
                }
              >
                <div className="satisfaction-feature-icon">
                  <Icon strokeWidth={1.8} />
                </div>

                <div className="satisfaction-feature-text">
                  <h4>{feature.title}</h4>
                  <p>{feature.description}</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
};

export default SatisfactionGuarantee;
