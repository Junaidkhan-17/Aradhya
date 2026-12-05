
import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "./Testimonials.css";

import shivankar from "../../../assets/shivankar.png";
import kushbu from "../../../assets/kushbu.png";
import trisha from "../../../assets/trisha.png";
import profile from "../../../assets/profile.jpg";

const testimonials = [
  {
    id: 1,
    name: "shivanshkumar Gravkar",
    location: "Nagpur",
    review:
      "Very Nice Staff And Selling very Good Quality Of Gold. Correct Accuracy Thank you Aradhya Jewellers for giving me one of the Best Design",
    rating: 5,
    image: shivankar,
  },
  {
    id: 2,
    name: "Khusshbu Bhojwani",
    location: "Nagpur",
    review:
      "Amazing collection of gold Jewelry ❤️, loved it, staff was very cooperative and many new schemes too, I just luv it.💕",
    rating: 5,
    image: kushbu,
  },
  {
    id: 3,
    name: "Trisha Khot",
    location: "Nagpur",
    review:
      "Service was so much amazing I love the gold designs and shop staff is accilent ❤️I love the service so much",
    rating: 5,
    image: trisha,
  },
  {
    id: 4,
    name: "Usha Amesar",
    location: "Nagpur",
    review:
      "Amazing and beautiful design available at Aradhya Jwellers, best experience,best quality and best staff at there shop.",
    rating: 5,
    image: profile,
  },
  {
    id: 5,
    name: "swati kamble",
    location: "Nagpur",
    review:
      "Service are too good less document s required staff is very cooperative",
    rating: 5,
    image: profile,
  },
  {
    id: 6,
    name: "Om Raut",
    location: "Nagpur",
    review:
      "Good place for purchasing gold jewelry and vary careful staff",
    rating: 5,
    image: profile,
  },
];

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 50,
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

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);

  useEffect(() => {
    const updateCardsPerView = () => {
      if (window.innerWidth <= 576) {
        setCardsPerView(1);
      } else if (window.innerWidth <= 768) {
        setCardsPerView(2);
      } else {
        setCardsPerView(3);
      }
    };

    updateCardsPerView();

    window.addEventListener("resize", updateCardsPerView);

    return () => {
      window.removeEventListener("resize", updateCardsPerView);
    };
  }, []);

  const maxIndex = testimonials.length - cardsPerView;

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev >= maxIndex ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev <= 0 ? maxIndex : prev - 1
    );
  };

  /* AUTO SLIDER */

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) =>
        prev >= maxIndex ? 0 : prev + 1
      );
    }, 3500);

    return () => clearInterval(interval);
  }, [maxIndex]);

  return (
    <section className="aradhya-testimonials" id="testimonials">
      <div className="aradhya-testimonials__container">

        {/* HEADING */}

        <motion.div
          className="aradhya-testimonials__heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <span className="aradhya-testimonials__line"></span>

          <h2>What Our Customers Say</h2>

          <span className="aradhya-testimonials__line"></span>
        </motion.div>

        {/* SLIDER */}

        <div className="aradhya-testimonials__slider-wrapper">

          {/* PREVIOUS BUTTON */}

          <button
            className="aradhya-testimonials__arrow aradhya-testimonials__arrow--prev"
            onClick={prevSlide}
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={24} />
          </button>

          {/* SLIDER VIEW */}

          <div className="aradhya-testimonials__slider">
            <motion.div
              className="aradhya-testimonials__track"
              animate={{
                x: `-${currentIndex * (100 / cardsPerView)}%`,
              }}
              transition={{
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {testimonials.map((testimonial) => (
                <motion.div
                  className="aradhya-testimonials__slide"
                  key={testimonial.id}
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                >
                  <div className="aradhya-testimonials__card">

                    {/* REVIEW */}

                    <p className="aradhya-testimonials__review">
                      “{testimonial.review}”
                    </p>

                    {/* CUSTOMER */}

                    <div className="aradhya-testimonials__footer">
                      <div className="aradhya-testimonials__customer">

                        <img
                          src={testimonial.image}
                          alt={testimonial.name}
                          className="aradhya-testimonials__avatar"
                          loading="lazy"
                        />

                        <div className="aradhya-testimonials__customer-info">
                          <h3>{testimonial.name}</h3>
                          <span>{testimonial.location}</span>
                        </div>

                      </div>

                      {/* STARS */}

                      <div className="aradhya-testimonials__stars">
                        {"★".repeat(testimonial.rating)}
                      </div>
                    </div>

                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* NEXT BUTTON */}

          <button
            className="aradhya-testimonials__arrow aradhya-testimonials__arrow--next"
            onClick={nextSlide}
            aria-label="Next testimonial"
          >
            <ChevronRight size={24} />
          </button>

        </div>
      </div>
    </section>
  );
};

export default Testimonials;
