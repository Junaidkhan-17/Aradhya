
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import "./Hero.css";

const contentVariants = {
  hidden: {
    opacity: 0,
    y: 35,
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

function Hero() {
  const handleExplore = () => {
    const section = document.getElementById("collections");

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <section className="aradhya-hero" id="home">
      {/* BACKGROUND IMAGE */}
      <motion.div
        className="aradhya-hero__image"
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{
          duration: 2,
          ease: "easeOut",
        }}
      />

      {/* IMAGE OVERLAY */}
      <div className="aradhya-hero__image-overlay" />

      {/* PURPLE PANEL 
      <div className="aradhya-hero__purple-panel">
        {/* CONTENT */}
        <div className="aradhya-hero__content">
          <motion.div
            className="aradhya-hero__content-inner"
            initial="hidden"
            animate="visible"
            variants={{
              visible: {
                transition: {
                  staggerChildren: 0.25,
                  delayChildren: 0.4,
                },
              },
            }}
          >
            {/* EYEBROW */}
            <motion.span
              className="aradhya-hero__eyebrow"
              variants={contentVariants}
            >
              The Art of Timeless Jewellery
            </motion.span>

            {/* HEADING */}
            <motion.h1
              className="aradhya-hero__heading"
              variants={contentVariants}
            >
              Celebrate Every
              <span>Precious Moment</span>
            </motion.h1>

            {/* DESCRIPTION */}
            <motion.p
              className="aradhya-hero__description"
              variants={contentVariants}
            >
              Discover timeless elegance with Aradhya Jewellers.
            </motion.p>

            {/* CTA */}
            <motion.button
              className="aradhya-hero__button"
              onClick={handleExplore}
              variants={contentVariants}
              whileHover={{
                scale: 1.04,
                boxShadow: "0 10px 30px rgba(255, 173, 0, 0.25)",
              }}
              whileTap={{ scale: 0.96 }}
            >
              Explore Collection
              <ArrowRight size={19} />
            </motion.button>
          </motion.div>
        </div>
     {/* </div> */}
    </section>
  );
}

export default Hero;
