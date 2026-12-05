
import React, { useEffect, useRef, useState } from "react";
import {
  Coins,
  ShieldCheck,
  Zap,
  LockKeyhole,
  Handshake,
  Crown,
  ArrowRight,
} from "lucide-react";

import logo33 from "../../../assets/logo33.png";
import "./GoldLoanScheme.css";

const goldLoanBenefits = [
  { id: "approval", title: "Instant Approval", icon: Zap },
  { id: "security", title: "Safe & Secure", icon: LockKeyhole },
  { id: "tenure", title: "Flexible Tenure", icon: Handshake },
  { id: "trust", title: "Trusted by Generations", icon: Crown },
];

const goldLoanHighlights = [
  {
    id: "interest",
    label: "Interest Rate",
    value: "1.5",
    suffix: "%",
    subtitle: "Per Annum",
    description:
      "Keep your gold with us and get attractive interest on its value.",
    icon: Coins,
  },
  {
    id: "loan-value",
    label: "Loan Value",
    value: "85",
    suffix: "%",
    subtitle: "of Gold Value",
    description:
      "Get up to 85% of your gold's value as a loan amount.",
    icon: ShieldCheck,
  },
];

const GoldLoanScheme = () => {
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
      className={`gold-loan-section ${
        isVisible ? "gold-loan-visible" : ""
      }`}
      id="gold-loan"
      ref={sectionRef}
    >
      <div className="gold-loan-container">

        {/* LEFT CONTENT */}

        <div className="gold-loan-main-content">

          {/* ARADHYA JEWELLERS BRAND LOCKUP */}

          <div
            className="logo-brand-lockup"
            style={{ "--reveal-delay": "0.1s" }}
          >
            <div className="logo-brand">
              <img
                src={logo33}
                alt="Aradhya Jewellers"
                loading="lazy"
              />
            </div>

            <span
              className="brand-gold-divider"
              aria-hidden="true"
            />

            <div className="brand-gold-tagline">
              <span>Save Today,</span>
              <span>Shine Tomorrow</span>
            </div>
          </div>

          {/* MAIN HEADING */}

          <div
            className="gold-loan-heading gold-reveal"
            style={{ "--reveal-delay": "0.25s" }}
          >
            <h2>
              <span>Gold Loan &</span>
              <span className="gold-heading-accent">
                Pledge Scheme
              </span>
            </h2>

            <p>
              Get Instant Funds with the Value of Your Gold
            </p>

            <div className="gold-heading-decoration">
              <span />
              <Coins size={19} />
              <span />
            </div>
          </div>

          {/* HIGHLIGHT CARDS */}

          <div className="gold-loan-highlights">
            {goldLoanHighlights.map((item, index) => {
              const HighlightIcon = item.icon;

              return (
                <article
                  className="gold-highlight-card gold-reveal"
                  key={item.id}
                  style={{
                    "--reveal-delay": `${0.4 + index * 0.2}s`,
                  }}
                >
                  <div className="gold-highlight-label">
                    {item.label}
                  </div>

                  <div className="gold-highlight-inner">
                    <div className="gold-highlight-icon">
                      <HighlightIcon
                        size={42}
                        strokeWidth={1.8}
                      />
                    </div>

                    <div className="gold-highlight-details">
                      <div className="gold-highlight-value">
                        {item.value}
                        <span>{item.suffix}</span>
                      </div>

                      <h3>{item.subtitle}</h3>
                    </div>
                  </div>

                  <p className="gold-highlight-description">
                    {item.description}
                  </p>

                  <span className="gold-highlight-bottom-line" />
                </article>
              );
            })}
          </div>

          {/* BOTTOM SLOGAN */}

          <div
            className="gold-loan-slogan gold-reveal"
            style={{ "--reveal-delay": "0.9s" }}
          >
            <p>Your Gold is Valuable...</p>
            <span>We Make it Work for You!</span>
          </div>
        </div>

        {/* RIGHT CONTENT */}

        <aside className="gold-loan-sidebar">

          {/* BENEFITS */}

          <div className="gold-benefits-list">
            {goldLoanBenefits.map((benefit, index) => {
              const BenefitIcon = benefit.icon;

              return (
                <div
                  className="gold-benefit-item gold-reveal"
                  key={benefit.id}
                  style={{
                    "--reveal-delay": `${0.65 + index * 0.15}s`,
                  }}
                >
                  <div className="gold-benefit-icon">
                    <BenefitIcon
                      size={22}
                      strokeWidth={2.1}
                    />
                  </div>

                  <span>{benefit.title}</span>
                </div>
              );
            })}
          </div>

          {/* CTA */}

          <a
            href="#contact"
            className="gold-loan-cta gold-reveal"
            style={{ "--reveal-delay": "1.35s" }}
          >
            <span>Visit Aaradhya Bank Today</span>

            <span className="gold-cta-arrow">
              <ArrowRight size={23} />
            </span>
          </a>

        </aside>
      </div>
    </section>
  );
};

export default GoldLoanScheme;
