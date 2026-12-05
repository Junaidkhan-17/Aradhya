
import React, { useState } from "react";
import {
  ArrowRight,
  ShieldCheck,
  Handshake,
  Eye,
  Users,
} from "lucide-react";

import herobg from "../../../assets/herobg.png";
import "./Hero.css";

const heroSlides = [
  {
    eyebrow: "TOGETHER FOR A BRIGHTER TOMORROW",
    title: "Your Financial Growth,",
    highlight: "Our Commitment",
    description:
      "Empowering individuals and families with cooperative banking services, savings options and financial solutions to support a brighter future.",
    primaryButton: "About Us",
    primaryLink: "#about",
    secondaryButton: "Explore Services",
    secondaryLink: "#services",
  },
];

const featureItems = [
  {
    icon: ShieldCheck,
    title: "Safe & Secure",
    description: "Your Trust, Our Priority",
  },
  {
    icon: Handshake,
    title: "Member Focused",
    description: "Your Goals, Our Support",
  },
  {
    icon: Eye,
    title: "Transparent Services",
    description: "Clear & Reliable",
  },
  {
    icon: Users,
    title: "Community Growth",
    description: "Together We Grow",
  },
];

const Hero = () => {
  const [activeSlide] = useState(0);

  const currentSlide = heroSlides[activeSlide];

  const handleSectionNavigation = (event, href) => {
    event.preventDefault();

    const targetId = href.substring(1);
    const target = document.getElementById(targetId);

    target?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section className="aaradhya-hero" id="home">

      {/* DECORATIVE BACKGROUND */}
      <div className="aaradhya-hero-decoration hero-decoration-one"></div>
      <div className="aaradhya-hero-decoration hero-decoration-two"></div>

      {/* MAIN HERO CONTENT */}
      <div className="aaradhya-hero-main">

        {/* TEXT CONTENT */}
        <div className="aaradhya-hero-content" key={activeSlide}>

          <div className="aaradhya-hero-eyebrow hero-reveal">
            <span>{currentSlide.eyebrow}</span>
            <span className="hero-eyebrow-line"></span>
          </div>

          <h1 className="aaradhya-hero-title hero-reveal hero-delay-1">
            {currentSlide.title}
            <span>{currentSlide.highlight}</span>
          </h1>

          <p className="aaradhya-hero-description hero-reveal hero-delay-2">
            {currentSlide.description}
          </p>

          {/* CTA BUTTONS */}
          <div className="aaradhya-hero-actions hero-reveal hero-delay-3">

            <a
              href={currentSlide.primaryLink}
              className="aaradhya-hero-btn hero-btn-primary"
              onClick={(event) =>
                handleSectionNavigation(event, currentSlide.primaryLink)
              }
            >
              <span>{currentSlide.primaryButton}</span>
              <ArrowRight size={19} />
            </a>

            <a
              href={currentSlide.secondaryLink}
              className="aaradhya-hero-btn hero-btn-secondary"
              onClick={(event) =>
                handleSectionNavigation(event, currentSlide.secondaryLink)
              }
            >
              <span>{currentSlide.secondaryButton}</span>
              <ArrowRight size={19} />
            </a>

          </div>

        </div>

        {/* HERO IMAGE */}
        <div className="aaradhya-hero-visual">

          <div className="aaradhya-hero-image-wrapper">
            <img
              src={herobg}
              alt="Family outside a banking institution"
              className="aaradhya-hero-image"
              fetchPriority="high"
            />

            <div className="aaradhya-hero-image-overlay"></div>
          </div>

        </div>

      </div>

      {/* BOTTOM FEATURE BAR */}
      <div className="aaradhya-hero-features">

        {featureItems.map((item, index) => {
          const FeatureIcon = item.icon;

          return (
            <div
              className="aaradhya-feature-item"
              key={item.title}
              style={{ "--feature-index": index }}
            >

              <div className="aaradhya-feature-icon">
                <FeatureIcon size={43} strokeWidth={1.9} />
              </div>

              <div className="aaradhya-feature-content">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>

            </div>
          );
        })}

      </div>

    </section>
  );
};

export default Hero;
