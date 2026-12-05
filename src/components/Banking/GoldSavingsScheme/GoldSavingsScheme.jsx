
import React, { useEffect, useRef, useState } from "react";
import {
  Coins,
  CalendarDays,
  Gift,
  Gem,
  AlertCircle,
  ArrowRight,
  Sparkles,
} from "lucide-react";

import demoLogo from "../../../assets/demologo1.png";

import "./GoldSavingsScheme.css";

const goldSchemeFeatures = [
  {
    id: 1,
    title: "Monthly Deposit",
    value: "₹1,000–₹20,000",
    icon: Coins,
  },
  {
    id: 2,
    title: "Your Payment",
    value: "10 Months",
    icon: CalendarDays,
  },
  {
    id: 3,
    title: "Aradhya Adds",
    value: "2 Months",
    icon: Gift,
  },
  {
    id: 4,
    title: "Gold Redemption",
    value: "12 Months",
    icon: Gem,
  },
];

const GoldSavingsScheme = () => {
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
        threshold: 0.15,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className={`gold-savings-section ${
        isVisible ? "gold-savings-visible" : ""
      }`}
      id="gold-savings"
      ref={sectionRef}
    >
      {/* Background Overlay */}

      <div
        className="gold-savings-overlay"
        aria-hidden="true"
      />

      <div className="gold-savings-container">

        {/* LEFT CONTENT */}

        <div className="gold-savings-content">

          {/* BRAND LOGO AND TAGLINE */}

          <div className="gold-brand-lockup">

            <div className="gold-brand-logo">
              <img
                src={demoLogo}
                alt="Aradhya Jewellers"
                loading="lazy"
              />
            </div>

            <span
              className="gold-brand-divider"
              aria-hidden="true"
            />

            <div className="gold-brand-tagline">
              <span>Save Today,</span>
              <span>Shine Tomorrow</span>
            </div>

          </div>

          {/* Heading */}

          <h2 className="gold-savings-title">
            Aradhya Bank

            <span>Gold Savings Scheme</span>
          </h2>

          {/* Decorative Divider */}

          <div className="gold-savings-divider">
            <span />
            <Gem size={22} />
            <span />
          </div>

          {/* Highlight */}

          <h3 className="gold-savings-highlight">
            Pay for 10 Months. Enjoy 12 Months of Savings!
          </h3>

          {/* Description */}

          <p className="gold-savings-description">
            Our unique Gold Savings Scheme helps you build a
            beautiful gold collection effortlessly. Pay just
            <strong> 10 installments</strong>, and we will add
            <strong> 2 extra installments</strong> as a bonus
            from the bank.
          </p>

          {/* FEATURE CARDS */}

          <div className="gold-savings-features">

            {goldSchemeFeatures.map((feature, index) => {
              const FeatureIcon = feature.icon;

              return (
                <article
                  className="gold-feature-card"
                  key={feature.id}
                  style={{
                    "--feature-index": index,
                  }}
                >

                  <span className="gold-feature-border-left" />
                  <span className="gold-feature-border-bottom" />

                  <div className="gold-feature-icon">
                    <FeatureIcon
                      size={39}
                      strokeWidth={2.2}
                    />
                  </div>

                  <h4>{feature.title}</h4>

                  <p>{feature.value}</p>

                </article>
              );
            })}

          </div>

          {/* IMPORTANT NOTICE */}

          <div className="gold-savings-notice">

            <div className="gold-notice-icon">
              <AlertCircle size={23} />
            </div>

            <div className="gold-notice-content">

              <p>
                <strong>Important Notice:</strong> The total
                accumulated amount cannot be withdrawn in cash.
                The entire savings must be redeemed in the form
                of <strong>Gold exclusively at Aradhya Jewellers.</strong>
              </p>

            </div>

          </div>

        </div>

        {/* RIGHT CTA CARD */}

        <div className="gold-savings-side">

          <div className="gold-savings-cta-card">
            <h3>
              Your Savings,
              <span>Your Gold</span>
            </h3>

            <div className="gold-savings-divider gold-cta-divider">
              <span />
              <Gem size={19} />
              <span />
            </div>

            <p>
              Redeem the eligible accumulated amount
              exclusively at Aradhya Jewellers.
            </p>

            <a
              href="#contact"
              className="gold-savings-cta-button"
            >
              <span>Join the Gold Scheme</span>

              <ArrowRight size={19} />
            </a>
          </div>

        </div>

      </div>

      {/* Decorative Gold Elements */}

      <div
        className="gold-background-decoration gold-decoration-one"
        aria-hidden="true"
      />

      <div
        className="gold-background-decoration gold-decoration-two"
        aria-hidden="true"
      />

    </section>
  );
};

export default GoldSavingsScheme;
