
import React from "react";
import { motion } from "motion/react";
import "./Category.css";
import necklace from "../../../assets/necklace.png";
import earring from "../../../assets/earring.png";
import bangles from "../../../assets/bangles.png";
import rings from "../../../assets/rings.png";
import bridalset from "../../../assets/bridalset.png";

const categories = [
  {
    id: 1,
    name: "Necklaces",
    image: necklace,
  },
  {
    id: 2,
    name: "Earrings",
    image: earring,
  },
  {
    id: 3,
    name: "Bangles",
    image: bangles,
  },
  {
    id: 4,
    name: "Rings",
    image: rings,
  },
  {
    id: 5,
    name: "Bridal Sets",
    image: bridalset,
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

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 45,
    scale: 0.96,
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

const Category = () => {
  return (
    <section className="aradhya-category" id="collections">
      <div className="aradhya-category__container">

        {/* Section Heading */}
        <motion.div
          className="aradhya-category__heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="aradhya-category__line"></span>

          <h2>Our Category</h2>

          <span className="aradhya-category__line"></span>
        </motion.div>

        {/* Category Cards */}
        <motion.div
          className="aradhya-category__grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.2,
          }}
        >
          {categories.map((category) => (
            <motion.article
              className="aradhya-category__card"
              key={category.id}
              variants={cardVariants}
            >
              <div className="aradhya-category__image-wrapper">
                <img
                  src={category.image}
                  alt={`${category.name} jewellery`}
                  loading="lazy"
                />
              </div>

              <div className="aradhya-category__card-title">
                <h3>{category.name}</h3>
              </div>
            </motion.article>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Category;
