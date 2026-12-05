
import React from "react";
import { motion } from "motion/react";
import {
  RefreshCcw,
  Wallet,
  Award,
  Handshake,
} from "lucide-react";
import "./Services.css";

const servicesData = [
  {
    id: 1,
    icon: RefreshCcw,
    title: "Gold Exchange",
    description: "Get better value for your gold",
  },
  {
    id: 2,
    icon: Wallet,
    title: "Easy EMI",
    description: "Flexible payment plans",
  },
  {
    id: 3,
    icon: Award,
    title: "Hallmarked Jewellery",
    description: "100% Purity Assured",
  },
  {
    id: 4,
    icon: Handshake,
    title: "Pawn Shop",
    description: "Secure & Trusted Services",
  },
];

/* ================================
   CONTAINER ANIMATION
================================ */

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.35,
      delayChildren: 0.15,
    },
  },
};

/* ================================
   CARD ANIMATION
================================ */

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 70,
    scale: 0.96,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 1.1,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

/* ================================
   CARD CONTENT ANIMATION
================================ */

const innerVariants = {
  hidden: {
    opacity: 0,
    y: 18,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

/* ================================
   SERVICES COMPONENT
================================ */

const Services = () => {
  return (
    <section className="aradhya-services" id="services">
      <div className="aradhya-services__container">

        {/* SECTION HEADING */}

        <motion.div
          className="aradhya-services__heading"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 1,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <span className="aradhya-services__line"></span>

          <h2>Our Services</h2>

          <span className="aradhya-services__line"></span>
        </motion.div>

        {/* SERVICE CARDS */}

        <motion.div
          className="aradhya-services__grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.2,
          }}
        >
          {servicesData.map((service) => {
            const Icon = service.icon;

            return (
              <motion.div
                className="aradhya-services__card"
                key={service.id}
                variants={cardVariants}
              >
                {/* ICON */}

                <motion.div
                  className="aradhya-services__icon-wrapper"
                  variants={innerVariants}
                >
                  <Icon
                    className="aradhya-services__icon"
                    strokeWidth={1.8}
                  />
                </motion.div>

                {/* TITLE */}

                <motion.h3 variants={innerVariants}>
                  {service.title}
                </motion.h3>

                {/* DESCRIPTION */}

                <motion.p variants={innerVariants}>
                  {service.description}
                </motion.p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
