
import React, { useCallback, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  Star,
} from "lucide-react";

import "./ClientTestimonials.css";

const testimonials = [
  {
    id: 1,
    name: "Priya Sharma",
    location: "Nagpur",
    image: "/assets/clients/priya.jpg",
    review:
      "Falguni Ji’s guidance has brought positive changes in my life. Her astrology insights are truly accurate and inspiring.",
    rating: 5,
  },
  {
    id: 2,
    name: "Rohit Verma",
    location: "Mumbai",
    image: "/assets/clients/rohit.jpg",
    review:
      "I highly recommend Aaradhya Astrology. Falguni Ji’s predictions are spot on, and her remedies really work!",
    rating: 5,
  },
  {
    id: 3,
    name: "Neha Gupta",
    location: "Pune",
    image: "/assets/clients/neha.jpg",
    review:
      "Thanks to Falguni Ji, I found clarity in my career and personal life. Her advice is simple, positive and life-changing.",
    rating: 5,
  },
];

const repeatedTestimonials = [
  ...testimonials,
  ...testimonials,
];

const ClientTestimonials = () => {
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [offset, setOffset] = useState(0);

  const shouldReduceMotion = useReducedMotion();

  const moveToSlide = useCallback(
    (direction) => {
      const track = trackRef.current;

      if (!track) return;

      const card = track.children[0];

      if (!card) return;

      const styles = window.getComputedStyle(track);
      const gap = parseFloat(styles.columnGap) || 0;
      const step = card.getBoundingClientRect().width + gap;

      const nextIndex =
        (activeIndex + direction + testimonials.length) %
        testimonials.length;

      setActiveIndex(nextIndex);
      setOffset(nextIndex * step);
    },
    [activeIndex]
  );

  const goToSlide = useCallback((index) => {
    const track = trackRef.current;

    if (!track) return;

    const card = track.children[0];

    if (!card) return;

    const styles = window.getComputedStyle(track);
    const gap = parseFloat(styles.columnGap) || 0;
    const step = card.getBoundingClientRect().width + gap;

    setActiveIndex(index);
    setOffset(index * step);
  }, []);

  const revealTransition = {
    duration: shouldReduceMotion ? 0 : 0.8,
    ease: [0.22, 1, 0.36, 1],
  };

  return (
    <section className="client-testimonials-section">

      {/* BACKGROUND OVERLAY */}
      <div className="client-testimonials-overlay" />

      <div className="client-testimonials-container">

        {/* SECTION HEADING */}
        <motion.div
          className="client-testimonials-heading"
          initial={{
            opacity: 0,
            y: shouldReduceMotion ? 0 : -30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.3,
          }}
          transition={revealTransition}
        >
          <h2>What My Client Say</h2>

          {/* OM DIVIDER */}
          <div className="client-testimonials-divider">
            <span className="client-divider-line" />

            <span className="client-divider-om">
              ॐ
            </span>

            <span className="client-divider-line" />
          </div>

          <p>
            Real stories. Real experiences. See what our clients
            have to say about their astrological journey with
            Falguni Jaiswal.
          </p>
        </motion.div>

        {/* TESTIMONIAL CAROUSEL */}
        <div className="client-testimonials-carousel">

          {/* PREVIOUS BUTTON */}
          <button
            type="button"
            className="client-carousel-arrow client-carousel-prev"
            onClick={() => moveToSlide(-1)}
            aria-label="Previous testimonials"
          >
            <ChevronLeft size={30} strokeWidth={2.5} />
          </button>

          {/* CAROUSEL VIEWPORT */}
          <div className="client-testimonials-viewport">

            <div
              className="client-testimonials-track"
              ref={trackRef}
              style={{
                transform: `translate3d(-${offset}px, 0, 0)`,
                transition: shouldReduceMotion
                  ? "none"
                  : "transform 750ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              {repeatedTestimonials.map((client, index) => (
                <motion.article
                  className="client-testimonial-card"
                  key={`${client.id}-${index}`}
                  initial={{
                    opacity: 0,
                    y: shouldReduceMotion ? 0 : 45,
                    scale: shouldReduceMotion ? 1 : 0.96,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                  }}
                  viewport={{
                    once: true,
                    amount: 0.15,
                  }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.8,
                    delay: shouldReduceMotion
                      ? 0
                      : (index % 3) * 0.16,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >

                  {/* CLIENT IMAGE */}
                  <div className="client-testimonial-avatar">
                    <img
                      src={client.image}
                      alt={client.name}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  {/* QUOTE ICON */}
                  <div
                    className="client-testimonial-quote"
                    aria-hidden="true"
                  >
                    “
                  </div>

                  {/* REVIEW */}
                  <p className="client-testimonial-review">
                    {client.review}
                  </p>

                  {/* STAR RATING */}
                  <div
                    className="client-testimonial-stars"
                    aria-label={`${client.rating} out of 5 stars`}
                  >
                    {Array.from(
                      { length: client.rating },
                      (_, starIndex) => (
                        <Star
                          key={starIndex}
                          size={23}
                          fill="currentColor"
                          strokeWidth={1.2}
                          aria-hidden="true"
                        />
                      )
                    )}
                  </div>

                  {/* CLIENT DETAILS */}
                  <div className="client-testimonial-details">
                    <h3>{client.name}</h3>
                    <span>{client.location}</span>
                  </div>

                  <span
                    className="client-card-bottom-line"
                    aria-hidden="true"
                  />
                </motion.article>
              ))}
            </div>

          </div>

          {/* NEXT BUTTON */}
          <button
            type="button"
            className="client-carousel-arrow client-carousel-next"
            onClick={() => moveToSlide(1)}
            aria-label="Next testimonials"
          >
            <ChevronRight size={30} strokeWidth={2.5} />
          </button>

        </div>

        {/* PAGINATION DOTS */}
        <div
          className="client-testimonials-pagination"
          aria-label="Choose testimonial slide"
        >
          {testimonials.map((_, index) => (
            <button
              type="button"
              key={index}
              className={`client-pagination-dot ${
                activeIndex === index ? "active" : ""
              }`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to testimonial ${index + 1}`}
              aria-current={
                activeIndex === index ? "true" : undefined
              }
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default ClientTestimonials;
