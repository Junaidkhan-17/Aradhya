import React from "react";
import { motion } from "motion/react";
import { Heart } from "lucide-react";
import { Tilt } from "@gfazioli/react-tilt";
import "@gfazioli/react-tilt/styles.css";
import "./Discover.css";
import newring from "../../../assets/newring.png";
import neckbg from "../../../assets/neckbg.png";
import earbg from "../../../assets/earbg.png";
import banglesbg from "../../../assets/banglesbg.png";
import ringbg from "../../../assets/ringbg.png";

const discoverItems = [
  {
    id: 1,
    name: "Necklaces",
    description: "Traditional Gold Necklace",
    image: newring,
  },
  {
    id: 2,
    name: "Necklaces",
    description: "Traditional Gold Necklace",
    image: neckbg,
  },
  {
    id: 3,
    name: "Earrings",
    description: "Temple Earrings",
    image: earbg,
  },
  {
    id: 4,
    name: "Bangles",
    description: "Designer Bangles",
    image: banglesbg,
  },
  {
    id: 5,
    name: "Rings",
    description: "Elegant Ring",
    image: ringbg,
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
    y: 60,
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

const Discover = () => {
  return (
    <section className="aradhya-discover" id="services">
      <div className="aradhya-discover__container">
        {/* Heading */}
        <motion.div
          className="aradhya-discover__heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.9,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <h2>Discover the Aaradhya Collection</h2>

          <p>
            Exquisite designs. Unmatched quality.
            <br />A legacy of trust.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          className="aradhya-discover__grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.15,
          }}
        >
          {discoverItems.map((item) => (
            <motion.article
              className="aradhya-discover__card"
              key={item.id}
              variants={cardVariants}
            >
              <Tilt
                className="aradhya-discover__tilt"
                threshold={12}
                perspective={1000}
                hoverScale={1}
                transitionDuration={400}
                transitionEasing="cubic-bezier(0.22, 1, 0.36, 1)"
                glareEffect={false}
                lightEffect={false}
                shadowEffect={false}
                resetOnLeave
                touchEnabled
              >
                <div className="aradhya-discover__card-inner">
                  {/* Image */}
                  <div className="aradhya-discover__image-wrapper">
                    <Tilt.Layer depth={2}>
                      <div className="aradhya-discover__image-layer">
                        <img
                          src={item.image}
                          alt={item.description}
                          loading="lazy"
                        />
                      </div>
                    </Tilt.Layer>
                  </div>

                  {/* Content */}
                  <div className="aradhya-discover__content">
                    <Tilt.Layer depth={2}>
                      <p className="aradhya-discover__description">
                        {item.description}
                      </p>
                    </Tilt.Layer>

                    <Tilt.Layer depth={2}>
                      <h3>{item.name}</h3>
                    </Tilt.Layer>
                  </div>
                </div>
              </Tilt>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Discover;
