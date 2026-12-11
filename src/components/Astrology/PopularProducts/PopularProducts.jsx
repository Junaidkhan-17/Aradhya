
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Flower2 } from "lucide-react";
import "./PopularProducts.css";
import diamondring from "../../../assets/diamondring.png";
import rudrashak from "../../../assets/rudrashak.png";
import gemcircle from "../../../assets/gemcircle.png";
import medal from "../../../assets/medal.png";
import bracelet from "../../../assets/bracelet.png";
import green from "../../../assets/green.png";
import red from "../../../assets/red.png";
import blue from "../../../assets/blue.png";

const popularProducts = [
  {
    id: 1,
    name: "Amethyst Gemstone Ring",
    image: diamondring,
    alt: "Purple amethyst gemstone ring",
  },
  {
    id: 2,
    name: "5 Mukhi Rudraksha Mala",
    image: rudrashak,
    alt: "Traditional five mukhi rudraksha mala",
  },
  {
    id: 3,
    name: "Navratna Gemstones",
    image: gemcircle,
    alt: "Collection of nine colorful navratna gemstones",
  },
  {
    id: 4,
    name: "Vastu Yantra Pendant",
    image: medal,
    alt: "Golden vastu yantra pendant",
  },
  {
    id: 5,
    name: "Tiger Eye Bracelet",
    image: bracelet,
    alt: "Tiger eye gemstone bracelet",
  },
  {
    id: 6,
    name: "Emerald Gemstone",
    image: green,
    alt: "Green emerald gemstone",
  },
  {
    id: 7,
    name: "Red Coral Gemstone",
    image: red,
    alt: "Red coral gemstone",
  },
  {
    id: 8,
    name: "Blue Sapphire Gemstone",
    image: blue,
    alt: "Blue sapphire gemstone",
  },
];

const headerVariants = {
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

const subtitleVariants = {
  hidden: {
    opacity: 0,
    y: 20,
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

const cardVariants = {
  hidden: (index) => ({
    opacity: 0,
    y: index % 4 === 1 || index % 4 === 2 ? 55 : 40,
    rotate: index % 2 === 0 ? -3 : 3,
    scale: 0.94,
  }),

  visible: (index) => ({
    opacity: 1,
    y: 0,
    rotate: 0,
    scale: 1,
    transition: {
      duration: 0.85,
      delay: (index % 4) * 0.18 + Math.floor(index / 4) * 0.12,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const PopularProducts = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="products" className="popular-products-section">

      {/* BACKGROUND OVERLAY */}
      <div className="popular-products-overlay" />

      <div className="popular-products-container">

        {/* SECTION HEADER */}
        <motion.div
          className="popular-products-header"
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.3,
          }}
        >
          {/* LOTUS DECORATION */}
          <div className="popular-products-lotus">
            <span className="popular-products-top-line" />

            <Flower2
              size={57}
              strokeWidth={1.5}
              aria-hidden="true"
            />

            <span className="popular-products-top-line" />
          </div>

          <h2>
            Popular <span>Products</span>
          </h2>
        </motion.div>

        {/* SUBTITLE */}
        <motion.p
          className="popular-products-subtitle"
          variants={subtitleVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.3,
          }}
        >
          Discover our premium collection of gemstones and
          astrology products for a better and brighter life.
        </motion.p>

        {/* OM DECORATIVE DIVIDER */}
        <motion.div
          className="popular-products-divider"
          variants={subtitleVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.3,
          }}
        >
          <span className="popular-divider-line" />

          <span className="popular-divider-om">
            ॐ
          </span>

          <span className="popular-divider-line" />
        </motion.div>

        {/* PRODUCTS GRID */}
        <div className="popular-products-grid">

          {popularProducts.map((product, index) => (
            <motion.article
              className="popular-product-card"
              key={product.id}
              custom={index}
              variants={
                shouldReduceMotion
                  ? {
                      hidden: { opacity: 1, y: 0, rotate: 0, scale: 1 },
                      visible: { opacity: 1, y: 0, rotate: 0, scale: 1 },
                    }
                  : cardVariants
              }
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
                amount: 0.2,
              }}
              whileHover={
                shouldReduceMotion
                  ? undefined
                  : {
                      y: -9,
                      transition: {
                        duration: 0.35,
                        ease: "easeOut",
                      },
                    }
              }
            >

              {/* PRODUCT IMAGE */}
              <div className="popular-product-image">
                <img
                  src={product.image}
                  alt={product.alt}
                  loading="lazy"
                  decoding="async"
                />
              </div>

              {/* PRODUCT NAME */}
              <div className="popular-product-content">
                <h3>{product.name}</h3>
              </div>

              {/* CARD DECORATION */}
              <span
                className="popular-product-corner"
                aria-hidden="true"
              />
            </motion.article>
          ))}

        </div>

      </div>
    </section>
  );
};

export default PopularProducts;
