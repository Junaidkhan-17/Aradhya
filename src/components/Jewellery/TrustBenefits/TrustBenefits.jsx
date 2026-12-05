
import React from "react";
import { motion } from "motion/react";
import {
  Gem,
  ShieldCheck,
  Handshake,
  Headset,
} from "lucide-react";
import "./TrustBenefits.css";

const trustItems = [
  {
    id: 1,
    icon: Gem,
    text: "Trusted Jewellery Brand",
  },
  {
    id: 2,
    icon: ShieldCheck,
    text: "Secure & Transparent Process",
  },
  {
    id: 3,
    icon: Handshake,
    text: "Hassle-Free Application",
  },
  {
    id: 4,
    icon: Headset,
    text: "Dedicated Support",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.25,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 35,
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

const TrustBenefits = () => {
  return (
    <section className="aradhya-trust">
      <motion.div
        className="aradhya-trust__container"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{
          once: true,
          amount: 0.3,
        }}
      >
        {trustItems.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              className="aradhya-trust__item"
              key={item.id}
              variants={itemVariants}
            >
              <div className="aradhya-trust__content">
                <Icon
                  className="aradhya-trust__icon"
                  strokeWidth={1.7}
                />

                <p>{item.text}</p>
              </div>

              {index !== trustItems.length - 1 && (
                <span className="aradhya-trust__divider"></span>
              )}
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
};

export default TrustBenefits;
