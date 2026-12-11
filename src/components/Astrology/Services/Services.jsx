
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ScrollText,
  Orbit,
  Gem,
  House,
  ArrowRight,
} from "lucide-react";
import astroservice from "../../../assets/astroservice.png";
import "./Services.css";

const services = [
  {
    id: 1,
    title: "Kundali Analysis",
    description:
      "Get detailed insights into your birth chart, planetary positions, and life predictions.",
    icon: ScrollText,
    link: "/contact",
  },
  {
    id: 2,
    title: "Horoscope Guidance",
    description:
      "Discover your daily, weekly, and monthly horoscope for better life decisions.",
    icon: Orbit,
    link: "/contact",
  },
  {
    id: 3,
    title: "Gemstone Consultation",
    description:
      "Find the right gemstones based on your birth chart and astrological needs.",
    icon: Gem,
    link: "/contact",
  },
  {
    id: 4,
    title: "Vastu Guidance",
    description:
      "Create a positive and harmonious environment with expert Vastu recommendations.",
    icon: House,
    link: "/contact",
  },
];

const Services = () => {
  const shouldReduceMotion = useReducedMotion();

  const headingVariants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 30,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.8,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const leftImageVariants = {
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

  const cardsContainerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 1,
      },
    },
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      x: shouldReduceMotion ? 0 : 65,
      y: shouldReduceMotion ? 0 : 12,
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.8,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section id="services" className="astrology-services-section">

      {/* Background Overlay */}
      <div className="astrology-services-overlay" />

      <div className="astrology-services-container">

        {/* SECTION HEADER */}
        <motion.div
          className="astrology-services-header"
          variants={headingVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <h2>Our Services</h2>

          <div className="astrology-services-divider">
            <span className="services-divider-line" />
            <span className="services-divider-om">ॐ</span>
            <span className="services-divider-line" />
          </div>

          <p>
            Explore our range of astrological services designed to guide
            you towards a better, happier, and more balanced life. Get
            expert guidance from Falguni Jaiswal.
          </p>
        </motion.div>

        {/* SERVICES MAIN CONTENT */}
        <div className="astrology-services-content">

          {/* LEFT IMAGE */}
          <motion.div
            className="astrology-services-image-column"
            variants={leftImageVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="astrology-services-image-wrapper">

              <img
                src={astroservice}
                alt="Astrologer Falguni Jaiswal providing astrology guidance"
                className="astrology-services-image"
                loading="lazy"
              />

              <div className="astrology-services-image-shine" />

              <div className="astrology-services-image-decoration">
                <span>Guidance • Wisdom • Harmony</span>
              </div>

            </div>
          </motion.div>

          {/* RIGHT SERVICE CARDS */}
          <motion.div
            className="astrology-services-grid"
            variants={cardsContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <motion.article
                  className="astrology-service-card"
                  key={service.id}
                  variants={cardVariants}
                  whileHover={
                    shouldReduceMotion
                      ? {}
                      : {
                          y: -8,
                          transition: { duration: 0.3 },
                        }
                  }
                >
                  {/* ICON */}
                  <div className="astrology-service-icon">
                    <Icon
                      size={43}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </div>

                  {/* CONTENT */}
                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                  {/* BOOK SERVICE */}
                  <a
                    href={service.link}
                    className="astrology-service-button"
                    aria-label={`Book ${service.title}`}
                  >
                    <span>Book Service</span>

                    <ArrowRight
                      size={18}
                      className="astrology-service-arrow"
                    />
                  </a>

                  <span className="astrology-service-card-corner" />
                </motion.article>
              );
            })}
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Services;
