
import React, { useEffect, useRef } from "react";
import { Quote, Star } from "lucide-react";
import "./Testimonials.css";

const testimonialsData = [
  {
    id: 1,
    name: "Sunita Deshmukh",
    role: "Business Owner",
    initials: "SD",
    review:
      "Aaradhya Bank made my daughter's wedding special. The Gold Loan process was super fast and the staff helped me understand all the paperwork easily. Truly trustworthy!",
    rating: 5,
  },
  {
    id: 2,
    name: "Rajesh Verma",
    role: "Local Shopkeeper",
    initials: "RV",
    review:
      "I have been banking with Aaradhya for years. Their banking services are convenient and the staff is always helpful. The mobile banking experience is also very easy to use.",
    rating: 5,
  },
  {
    id: 3,
    name: "Meena Patel",
    role: "Homemaker",
    initials: "MP",
    review:
      "The Mahila Udyog Loan helped me take a step towards my own business. The team guided me throughout the process. Highly recommended for women!",
    rating: 5,
  },
];

const Testimonials = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const cards = section.querySelectorAll(".testimonial-card");

    if (!("IntersectionObserver" in window)) {
      cards.forEach((card) => card.classList.add("testimonial-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("testimonial-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="testimonials-section"
      id="testimonials"
      ref={sectionRef}
      aria-labelledby="testimonials-heading"
    >
      <div className="testimonials-container">

        {/* Section Heading */}
        <div className="testimonials-heading">
          <div className="testimonials-label">
            <span className="label-line"></span>
            <span className="label-text">Testimonials</span>
            <span className="label-line"></span>
          </div>

          <h2 id="testimonials-heading">
            What People Say About Us
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="testimonials-grid">
          {testimonialsData.map((testimonial, index) => (
            <article
              className="testimonial-card"
              key={testimonial.id}
              style={{
                "--card-delay": `${index * 0.3}s`,
              }}
            >
              {/* Card Top */}
              <div className="testimonial-card-header">
                <div className="testimonial-profile">
                  <div
                    className={`testimonial-avatar avatar-${index + 1}`}
                    aria-label={`${testimonial.name} initials`}
                  >
                    {testimonial.initials}
                  </div>

                  <div className="testimonial-user-info">
                    <h3>{testimonial.name}</h3>
                    <span>{testimonial.role}</span>
                  </div>
                </div>

                <div className="testimonial-quote-icon">
                  <Quote size={43} strokeWidth={3.5} />
                </div>
              </div>

              {/* Review */}
              <div className="testimonial-review">
                <p>"{testimonial.review}"</p>
              </div>

              {/* Star Rating */}
              <div
                className="testimonial-rating"
                aria-label={`${testimonial.rating} out of 5 stars`}
              >
                {Array.from({ length: testimonial.rating }).map(
                  (_, starIndex) => (
                    <Star
                      key={starIndex}
                      size={20}
                      fill="currentColor"
                      strokeWidth={1.5}
                    />
                  )
                )}
              </div>

              {/* Decorative Bottom Border */}
              <div className="testimonial-bottom-border"></div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
