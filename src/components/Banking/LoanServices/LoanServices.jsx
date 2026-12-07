
import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import "./LoanServices.css";
import service1 from "../../../assets/service1.png";
import service2 from "../../../assets/service2.png";
import service3 from "../../../assets/service3.png";
import service4 from "../../../assets/service4.png";
import service5 from "../../../assets/service5.png";
import service6 from "../../../assets/service6.png";

const loanServices = [
  {
    id: "personal-loan",
    title: "Personal Loan",
    description:
      "Hassle-free funds for medical emergencies, weddings or personal needs with minimal documentation.",
    image: service1,
    alt: "Family planning their personal savings",
  },
  {
    id: "business-msme",
    title: "Business & MSME",
    description:
      "Working capital and expansion support designed to help small businesses and shopkeepers grow.",
    image: service2,
    alt: "Business professionals discussing financial growth",
  },
  {
    id: "mahila-udyog",
    title: "Mahila Udyog",
    description:
      "Special credit facility empowering women entrepreneurs to start or scale their enterprises.",
    image: service3,
    alt: "Women participating in a community enterprise",
  },
  {
    id: "gold-loan",
    title: "Gold Loan",
    description:
      "Instant liquidity against your gold ornaments with applicable safety and repayment options.",
    image: service4,
    alt: "Gold ornaments being evaluated",
  },
  {
    id: "home-loan",
    title: "Home Loan",
    description:
      "Fulfill your dream of owning a home with affordable housing finance options.",
    image: service5,
    alt: "Model home and house keys",
  },
  {
    id: "vehicle-loan",
    title: "Vehicle Loan",
    description:
      "Drive your dream car or bike with vehicle financing options.",
    image: service6,
    alt: "Vehicle and financial documents",
  },
];

const LoanServices = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(section);
        }
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className={`loan-services-section ${
        isVisible ? "loan-services-visible" : ""
      }`}
      id="loan-services"
      ref={sectionRef}
    >
      <div className="loan-services-container">

        {/* Section Heading */}
        <div className="loan-services-header">

          <div className="loan-services-eyebrow">
            <span className="loan-eyebrow-line" />
            <span>Loan Schemes</span>
            <span className="loan-eyebrow-line" />
          </div>

          <h2 className="loan-services-title">
            Loan Services Available
          </h2>

          <p className="loan-services-description">
            Explore financing options designed to support
            your personal, professional and financial goals.
          </p>

        </div>

        {/* Loan Cards */}
        <div className="loan-services-grid">

          {loanServices.map((loan, index) => (
            <article
              className="loan-service-card"
              key={loan.id}
              style={{ "--card-index": index }}
            >
              <div className="loan-service-image">

                <img
                  src={loan.image}
                  alt={loan.alt}
                  loading="lazy"
                  draggable="false"
                />

                <div className="loan-service-overlay" />

                <a
                  href="#contact"
                  className="loan-service-arrow"
                  aria-label={`Enquire about ${loan.title}`}
                >
                  <ArrowUpRight size={21} strokeWidth={2.2} />
                </a>

                <div className="loan-service-content">

                  <span className="loan-service-number">
                    0{index + 1}
                  </span>

                  <h3>{loan.title}</h3>

                  <p>{loan.description}</p>

                  <a
                    href="#contact"
                    className="loan-service-link"
                  >
                    Explore Loan
                    <ArrowUpRight size={16} />
                  </a>

                </div>

              </div>
            </article>
          ))}

        </div>

      </div>
    </section>
  );
};

export default LoanServices;
