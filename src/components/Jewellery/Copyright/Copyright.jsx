
import React from "react";
import { motion } from "motion/react";
import "./Copyright.css";

import jewellerlogo from "../../../assets/jewellerlogo.png";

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

const Copyright = () => {
  return (
    <footer className="aradhya-copyright">
      <motion.div
        className="aradhya-copyright__container"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        {/* LEFT COPYRIGHT */}
        <motion.div
          className="aradhya-copyright__text"
          variants={itemVariants}
        >
          <p>© 2026 Aradhya Jewellers. All Rights Reserved.</p>
        </motion.div>

        {/* LEFT DECORATIVE LINE */}
        <motion.div
          className="aradhya-copyright__line aradhya-copyright__line--left"
          variants={itemVariants}
        />

        {/* CENTER LOGO */}
        <motion.div
          className="aradhya-copyright__center"
          variants={itemVariants}
        >
          <img
            src={jewellerlogo}
            alt="Aradhya decorative lotus"
          />
        </motion.div>

        {/* RIGHT DECORATIVE LINE */}
        <motion.div
          className="aradhya-copyright__line aradhya-copyright__line--right"
          variants={itemVariants}
        />

        {/* RIGHT EMAIL */}
        <motion.div
          className="aradhya-copyright__email"
          variants={itemVariants}
        >
          <a href="mailto:Ashishmanpiya.am@gmail.com">
            Ashishmanpiya.am@gmail.com
          </a>
        </motion.div>
      </motion.div>
    </footer>
  );
};

export default Copyright;
