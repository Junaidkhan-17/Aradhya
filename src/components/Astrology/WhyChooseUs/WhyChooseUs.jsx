
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Flower2,
  Award,
  ShieldCheck,
  Handshake,
  Sparkles,
} from "lucide-react";
import "./WhyChooseUs.css";

const features = [
  {
    id: 1,
    title: "Trusted by Millions",
    description:
      "Thousands of clients trust our guidance for clarity, confidence, and a better future.",
    icon: Sparkles,
  },
  {
    id: 2,
    title: "Expert Guidance",
    description:
      "Get personalized advice from experienced astrologer Falguni Jaiswal.",
    icon: Award,
  },
  {
    id: 3,
    title: "Positive Life",
    description:
      "Discover positivity, peace, and balance through personalized astrological guidance.",
    icon: Flower2,
  },
  {
    id: 4,
    title: "100% Confidential",
    description:
      "Your privacy and personal information are treated with care and confidentiality.",
    icon: ShieldCheck,
  },
  {
    id: 5,
    title: "Personalized Solutions",
    description:
      "Receive personalized recommendations according to your unique needs.",
    icon: Handshake,
  },
];

const headingVariants = {
  hidden: {
    opacity: 0,
    y: -35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const introVariants = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const featuresContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.5,
      delayChildren: 0.15,
    },
  },
};

const featureVariants = {
  hidden: {
    opacity: 0,
    y: 45,
    scale: 0.94,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const WhyChooseUs = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="astrology-why-section">

      {/* BACKGROUND OVERLAY */}
      <div className="astrology-why-overlay" />

      <div className="astrology-why-container">

        {/* SECTION HEADING */}
        <motion.div
          className="astrology-why-header"
          variants={headingVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.3,
          }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : undefined
          }
        >
          <h2>
            Why Choose <span>Us</span>
          </h2>

          {/* OM DIVIDER */}
          <div className="astrology-why-divider">
            <span className="astrology-why-line" />

            <span className="astrology-why-om">
              ॐ
            </span>

            <span className="astrology-why-line" />
          </div>
        </motion.div>

        {/* INTRODUCTION */}
        <motion.p
          className="astrology-why-description"
          variants={introVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.3,
          }}
        >
          At Aaradhya Astrology, we are committed to providing you
          with accurate guidance, positive energy, and trusted
          astrological solutions for a better tomorrow.
        </motion.p>

        {/* FEATURES */}
        <motion.div
          className="astrology-why-features"
          variants={featuresContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={
            shouldReduceMotion
              ? {
                  staggerChildren: 0,
                  delayChildren: 0,
                }
              : undefined
          }
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <React.Fragment key={feature.id}>
                <motion.article
                  className="astrology-why-card"
                  variants={
                    shouldReduceMotion
                      ? {
                          hidden: { opacity: 1, y: 0, scale: 1 },
                          visible: { opacity: 1, y: 0, scale: 1 },
                        }
                      : featureVariants
                  }
                  whileHover={
                    shouldReduceMotion
                      ? undefined
                      : {
                          y: -8,
                          transition: {
                            duration: 0.3,
                          },
                        }
                  }
                >
                  {/* ICON */}
                  <div className="astrology-why-icon">
                    <Icon
                      size={55}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </div>

                  {/* TITLE */}
                  <h3>{feature.title}</h3>

                  {/* DESCRIPTION */}
                  <p>{feature.description}</p>

                </motion.article>

                {/* VERTICAL SEPARATOR */}
                {index !== features.length - 1 && (
                  <div
                    className="astrology-why-separator"
                    aria-hidden="true"
                  >
                    <span />
                    <i>✦</i>
                    <span />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
};

export default WhyChooseUs;
