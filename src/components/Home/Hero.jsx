
import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";
import { Button } from "@mui/material";
import { ArrowRight } from "lucide-react";

import "./Hero.css";

import bankbg1 from "../../assets/bankbg1.png";
import jewellerynew from "../../assets/jewellerynew.png";
import barbg from "../../assets/barbg.png";
import astronew from "../../assets/astronew.png";

const heroSlides = [
  {
    id: "jewellery",
    title: "Jewellery",
    eyebrow: "Aradhya Jewellers.",
    heading: "Timeless Elegance.",
    highlight: "Crafted to Perfection.",
    description:"Timeless elegance and equisite craftsmanship. Discover our premium collection of BIS Hallmarked Gold, Silver and Diomand with easy EMI options.",
    image: jewellerynew,
    cta: "Explore Collection",
    path: "/jewellery",
    imagePosition: "center center",
  },
  {
    id: "banking",
    title: "Bank",
    eyebrow: "Aradhya Banking.",
    heading: "Your Trusted Partner in  ",
    highlight: "Banking & Financial Growth.",
    description:
      "Grow your savings with Aaradhya Gold Urban Credit Cooperative Society Ltd. Explore attractive fix deposit opportunites design to support you financial growth and future growth",
    image: bankbg1,
    cta: "Get Started",
    path: "/bank",
    imagePosition: "center center",
  },
  {
    id: "astrology",
    title: "Astrology",
    eyebrow: "Aaradhya Astrology",
    heading: "Discover your Destiny ",
    highlight: "Through Astrology",
    subtitle: "Traditional Knowledge. Thoughtful Guidance.",
    description:
      "Explore traditional astrological guidance, gemstone consultation and Vastu insights with Falguni Jaiswal at Aradhya.",
    highlights: [
      "Kundli & Horoscope",
      "Vastu Consultation",
      "Gemstone Guidance",
      "Graha, Rashi & Nakshatra",
    ],
    image: astronew,
    cta: "Explore Astrology",
    path: "/astrology",
    imagePosition: "center center",
  },
  {
    id: "restaurant",
    title: "Bar & Restaurant",
    eyebrow:
      "Aaradhya Bar & Restaurent.",
    heading: "Great Food. Great Moments.",
    highlight: "Great Experiences.",
    description:
      "Experience delightful dining, Warm hospitality and memorable moments with Aaradhya Bar & Restaurant.",
    image: barbg,
    cta: "Explore More",
    path: "/bar-restaurant",
    imagePosition: "center center",
  },

  {
    id: "beer shop",
    title: "Beer Shop",
    eyebrow: "Aaradhya Beer Shop",
    heading: "Your Destination for ",
    highlight: "Quality Beverages",
    description:
      "Enjoy a convenient shopping experience with a wide range of quality beverage choices, friendly service, and a variety of options to make every visit comfortable.",
    image: astronew,
    cta: "Explore Collection",
    path: "/beershop",
    imagePosition: "center center",
  },
];

const contentVariants = {
  initial: {
    opacity: 0,
    y: 24,
    filter: "blur(7px)",
  },
  animate: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.1,
    },
  },
  exit: {
    opacity: 0,
    y: -14,
    filter: "blur(4px)",
    transition: {
      duration: 0.3,
      ease: "easeInOut",
    },
  },
};

const itemVariants = {
  initial: {
    opacity: 0,
    y: 20,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const currentSlide = heroSlides[activeSlide];

  const handleSlideChange = (index) => {
    if (
      index === activeSlide ||
      index < 0 ||
      index >= heroSlides.length
    ) {
      return;
    }

    setActiveSlide(index);
  };

  const handleExplore = () => {
    window.location.href = currentSlide.path;
  };

  const duration = shouldReduceMotion ? 0.01 : 1.1;

  return (
    <section
      className={`hero-section ${
        currentSlide.id === "astrology"
          ? "hero-section-astrology"
          : ""
      }`}
      id="home"
    >
      {/* Full-section background image */}
      <div className="hero-background" aria-hidden="true">
        <AnimatePresence initial={false}>
          <motion.div
            key={currentSlide.id}
            className="hero-background-image"
            style={{
              backgroundImage: `url(${currentSlide.image})`,
              backgroundPosition: currentSlide.imagePosition,
            }}
            initial={{
              opacity: 0,
              scale: shouldReduceMotion ? 1 : 1.06,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              scale: shouldReduceMotion ? 1 : 1.025,
            }}
            transition={{
              duration,
              ease: [0.22, 1, 0.36, 1],
            }}
          />
        </AnimatePresence>

        <div className="hero-gradient-overlay" />
      </div>

      {/* Hero content */}
      <div className="hero-content-wrapper">
        <div className="hero-content">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={currentSlide.id}
              className={`hero-text-content ${
                currentSlide.id === "astrology"
                  ? "hero-astrology-content"
                  : ""
              }`}
              variants={contentVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              <motion.div
                className="hero-eyebrow"
                variants={itemVariants}
              >
                <span className="hero-eyebrow-line" />
                <span>{currentSlide.eyebrow}</span>
              </motion.div>

              <motion.h1
                className="hero-heading"
                variants={itemVariants}
              >
                {currentSlide.heading}
                <br />
                <span>{currentSlide.highlight}</span>
              </motion.h1>

              {currentSlide.subtitle && (
                <motion.p
                  className="hero-subtitle"
                  variants={itemVariants}
                >
                  {currentSlide.subtitle}
                </motion.p>
              )}

              <motion.p
                className="hero-description"
                variants={itemVariants}
              >
                {currentSlide.description}
              </motion.p>

              {currentSlide.highlights && (
                <motion.div
                  className="hero-highlights"
                  variants={itemVariants}
                >
                  {currentSlide.highlights.map((item) => (
                    <span
                      className="hero-highlight-item"
                      key={item}
                    >
                      {item}
                    </span>
                  ))}
                </motion.div>
              )}

              <motion.div variants={itemVariants}>
                <Button
                  className="hero-cta-button"
                  variant="contained"
                  onClick={handleExplore}
                  endIcon={
                    <ArrowRight
                      className="hero-cta-icon"
                      size={18}
                    />
                  }
                  aria-label={`${currentSlide.cta} - ${currentSlide.title}`}
                >
                  {currentSlide.cta}
                </Button>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Business thumbnail navigation */}
      <div className="hero-bottom">
        <div
          className="hero-thumbnails"
          role="group"
          aria-label="Choose a business"
        >
          {heroSlides.map((slide, index) => (
            <motion.button
              key={slide.id}
              type="button"
              className={`hero-thumbnail ${
                activeSlide === index ? "active" : ""
              }`}
              onClick={() => handleSlideChange(index)}
              aria-label={`Show ${slide.title} hero`}
              aria-pressed={activeSlide === index}
              whileHover={
                shouldReduceMotion
                  ? undefined
                  : { y: -5, scale: 1.035 }
              }
              whileTap={
                shouldReduceMotion
                  ? undefined
                  : { scale: 0.96 }
              }
              transition={{
                duration: 0.25,
                ease: "easeOut",
              }}
            >
              <img
                src={slide.image}
                alt={`${slide.title} business`}
                loading="lazy"
              />

              <span className="hero-thumbnail-label">
                {slide.title}
              </span>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;
