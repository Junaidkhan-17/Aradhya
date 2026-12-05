
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Gem, ShieldCheck, Users, ArrowRight } from "lucide-react";
import "./Legacy.css";

import j1 from "../../../assets/j1.jpeg";
import j11 from "../../../assets/j11.jpeg";
import j2 from "../../../assets/j2.jpeg";
import j3 from "../../../assets/j3.jpeg";

const legacyImages = [j1, j11, j2, j3];

const contentVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const contentItemVariants = {
  hidden: {
    opacity: 0,
    x: 45,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const Legacy = () => {
  const [currentImage, setCurrentImage] = useState(0);

  /* ================================
     IMAGE SLIDER
  ================================ */

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prevIndex) =>
        (prevIndex + 1) % legacyImages.length
      );
    },5000 );

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="aradhya-legacy" id="about">
      <div className="aradhya-legacy__container">

        {/* ================================
            SINGLE IMAGE SLIDER
        ================================ */}

        <motion.div
          className="aradhya-legacy__gallery"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              className="aradhya-legacy__image"
              key={currentImage}
              initial={{
                opacity: 0,
                scale: 1.03,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                scale: 0.98,
              }}
              transition={{
                opacity: {
                  duration: 0.8,
                  ease: "easeInOut",
                },
                scale: {
                  duration: 0.8,
                  ease: [0.22, 1, 0.36, 1],
                },
              }}
            >
              <img
                src={legacyImages[currentImage]}
                alt={`Aradhya Jewellers legacy ${currentImage + 1}`}
              />
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* ================================
            CONTENT
        ================================ */}

        <motion.div
          className="aradhya-legacy__content"
          variants={contentVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.3,
          }}
        >
          {/* HEADING */}

          <motion.div
            className="aradhya-legacy__heading"
            variants={contentItemVariants}
          >
            <h2>Our Legacy of Trust</h2>
          </motion.div>

          {/* DESCRIPTION */}

          <motion.div
            className="aradhya-legacy__description"
            variants={contentItemVariants}
          >
            <p>
              Aaradhya Jewellers stands for trust, quality,
              and tradition, offering beautifully crafted
              jewellery with timeless elegance and lasting
              beauty.
            </p>
          </motion.div>

          {/* TRUST FEATURES */}

          <motion.div
            className="aradhya-legacy__features"
            variants={contentItemVariants}
          >
            <div className="aradhya-legacy__feature">
              <div className="aradhya-legacy__feature-icon">
                <Gem />
              </div>

              <h3>
                Premium
                <br />
                Quality
              </h3>
            </div>

            <div className="aradhya-legacy__feature">
              <div className="aradhya-legacy__feature-icon">
                <ShieldCheck />
              </div>

              <h3>
                Trusted
                <br />
                Since 1995
              </h3>
            </div>

            <div className="aradhya-legacy__feature">
              <div className="aradhya-legacy__feature-icon">
                <Users />
              </div>

              <h3>
                Customer
                <br />
                Satisfaction
              </h3>
            </div>
          </motion.div>

          {/* BUTTON */}

          <motion.div
            className="aradhya-legacy__button-wrapper"
            variants={contentItemVariants}
          >
            <a href="#collections" className="aradhya-legacy__button">
              <span>View Jewellery</span>
              <ArrowRight size={18} />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Legacy;
