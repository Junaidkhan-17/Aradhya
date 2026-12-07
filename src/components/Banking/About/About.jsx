
import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Landmark,
  Handshake,
  Users,
  MoveUpRight,
  ThumbsUp,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import openingimage from "../../../assets/openingimage.png";

import "./About.css";

const aboutHighlights = [
  {
    icon: ThumbsUp,
    title: "Member Focused",
    description: "Your Goals, Our Support",
  },
  {
    icon: ShieldCheck,
    title: "Trusted & Transparent",
    description: "Banking with Integrity",
  },
  {
    icon: TrendingUp,
    title: "Financial Inclusion",
    description: "Growth for All",
  },
  {
    icon: Users,
    title: "Community Development",
    description: "Building a Stronger Society",
  },
];

const About = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    // Respect the user's motion preferences.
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

          // Animate only once.
          observer.unobserve(section);
        }
      },
      {
        threshold: 0.2,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section
      className={`aaradhya-about ${
        isVisible ? "about-is-visible" : ""
      }`}
      id="about"
      ref={sectionRef}
    >

      <div className="aaradhya-about-container">

        {/* ==================================
            LEFT IMAGE SECTION
        ================================== */}

        <div className="aaradhya-about-visual">

          <div className="aaradhya-about-outline"></div>

          <div className="aaradhya-about-image-frame">
            <img
              src={openingimage}
              alt="Aaradhya Mahila Urban Credit Co-operative Society branch"
              className="aaradhya-about-image"
              loading="lazy"
            />

            <div className="aaradhya-about-image-shade"></div>
          </div>

          {/* Image Label */}

          <div className="aaradhya-about-image-label">

            <span className="about-label-icon">
              <Users size={23} />
            </span>

            <div>
              <span className="about-label-small">
                TOGETHER TOWARDS
              </span>

              <h3>
                Financial Prosperity
              </h3>
            </div>

          </div>

          {/* Decorative Dots */}

          <div className="aaradhya-about-decoration">
            <span></span>
            <span></span>
            <span></span>
            <span></span>
          </div>

        </div>

        {/* ==================================
            RIGHT CONTENT SECTION
        ================================== */}

        <div className="aaradhya-about-content">

          {/* Eyebrow */}

          <div className="aaradhya-about-eyebrow about-reveal about-reveal-1">
            <span>About Us</span>
            <span className="about-eyebrow-line"></span>
          </div>

          {/* Heading */}

          <h2 className="aaradhya-about-title about-reveal about-reveal-2">
            Aaradhya Mahila Urban
            <span>
              Credit Cooperative Society Limited
            </span>
          </h2>

          {/* Main Description */}

          <p className="aaradhya-about-description about-reveal about-reveal-3">
            We are committed to empowering our members and community
            through trustworthy, transparent and member-centric
            banking services. Since our inception, we have been
            working towards financial inclusion, mutual growth
            and social development.
          </p>

          {/* HIGHLIGHTS */}

          <div className="aaradhya-about-highlights">

            {aboutHighlights.map((item, index) => {
              const HighlightIcon = item.icon;

              return (
                <div
                  className="aaradhya-about-highlight"
                  key={item.title}
                  style={{
                    "--about-index": index,
                  }}
                >

                  <div className="about-highlight-icon">
                    <HighlightIcon
                      size={29}
                      strokeWidth={2}
                    />
                  </div>

                  <div className="about-highlight-content">

                    <h3>{item.title}</h3>

                    <p>{item.description}</p>

                  </div>

                  <MoveUpRight
                    className="about-highlight-arrow"
                    size={17}
                  />

                </div>
              );
            })}

          </div>

          {/* CTA */}

          <a
            href="#services"
            className="aaradhya-about-button about-reveal about-reveal-button"
          >
            <span>Know More</span>
            <ArrowRight size={19} />
          </a>

        </div>

      </div>

      {/* Bottom Decorative Element */}

      <div className="aaradhya-about-bottom-decoration"></div>

    </section>
  );
};

export default About;
