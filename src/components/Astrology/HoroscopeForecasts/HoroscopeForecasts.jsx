
import React, { useEffect, useRef } from "react";

import {
  IconZodiacAries,
  IconZodiacTaurus,
  IconZodiacGemini,
  IconZodiacCancer,
  IconZodiacLeo,
  IconZodiacVirgo,
  IconZodiacLibra,
  IconZodiacScorpio,
  IconZodiacSagittarius,
  IconZodiacCapricorn,
  IconZodiacAquarius,
  IconZodiacPisces,
  IconFlower,
  IconSparkles,
} from "@tabler/icons-react";

import "./HoroscopeForecasts.css";

/* ==========================================
   ZODIAC DATA
========================================== */

const zodiacSigns = [
  {
    id: "aries",
    name: "Aries",
    dates: "Mar 21 – Apr 19",
    Icon: IconZodiacAries,
  },
  {
    id: "taurus",
    name: "Taurus",
    dates: "Apr 20 – May 20",
    Icon: IconZodiacTaurus,
  },
  {
    id: "gemini",
    name: "Gemini",
    dates: "May 21 – Jun 20",
    Icon: IconZodiacGemini,
  },
  {
    id: "cancer",
    name: "Cancer",
    dates: "Jun 21 – Jul 22",
    Icon: IconZodiacCancer,
  },
  {
    id: "leo",
    name: "Leo",
    dates: "Jul 23 – Aug 22",
    Icon: IconZodiacLeo,
  },
  {
    id: "virgo",
    name: "Virgo",
    dates: "Aug 23 – Sep 22",
    Icon: IconZodiacVirgo,
  },
  {
    id: "libra",
    name: "Libra",
    dates: "Sep 23 – Oct 22",
    Icon: IconZodiacLibra,
  },
  {
    id: "scorpio",
    name: "Scorpio",
    dates: "Oct 23 – Nov 21",
    Icon: IconZodiacScorpio,
  },
  {
    id: "sagittarius",
    name: "Sagittarius",
    dates: "Nov 22 – Dec 21",
    Icon: IconZodiacSagittarius,
  },
  {
    id: "capricorn",
    name: "Capricorn",
    dates: "Dec 22 – Jan 19",
    Icon: IconZodiacCapricorn,
  },
  {
    id: "aquarius",
    name: "Aquarius",
    dates: "Jan 20 – Feb 18",
    Icon: IconZodiacAquarius,
  },
  {
    id: "pisces",
    name: "Pisces",
    dates: "Feb 19 – Mar 20",
    Icon: IconZodiacPisces,
  },
];

/* ==========================================
   HOROSCOPE FORECASTS COMPONENT
========================================== */

const HoroscopeForecasts = () => {
  const sectionRef = useRef(null);

  /* ==========================================
     SCROLL REVEAL ANIMATION
  ========================================== */

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      section.classList.add("horoscope-visible");
      return;
    }

    if (!("IntersectionObserver" in window)) {
      section.classList.add("horoscope-visible");
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          section.classList.add("horoscope-visible");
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
      className="horoscope-section"
      id="horoscope-forecasts"
      ref={sectionRef}
    >
      <div className="horoscope-container">

        {/* ==================================
            SECTION HEADING
        ================================== */}

        <div className="horoscope-heading horoscope-reveal">

          <div className="horoscope-top-ornament">
            <span className="horoscope-ornament-line"></span>

            <span className="horoscope-lotus">
              <IconFlower size={48} stroke={1.5} />
            </span>

            <span className="horoscope-ornament-line"></span>
          </div>

          <div className="horoscope-eyebrow">
            <IconSparkles size={16} stroke={1.7} />
            <span>Celestial Guidance</span>
            <IconSparkles size={16} stroke={1.7} />
          </div>

          <h2>Horoscope Forecasts</h2>

          <p>
            Get to know what the stars have in store for you.
            Explore our detailed horoscope forecasts and plan
            your future with confidence.
          </p>

          <div className="horoscope-heading-divider">
            <span className="horoscope-divider-line"></span>

            <span className="horoscope-om">
              ॐ
            </span>

            <span className="horoscope-divider-line"></span>
          </div>

        </div>

        {/* ==================================
            ZODIAC CARDS
        ================================== */}

        <div className="horoscope-grid">

          {zodiacSigns.map((sign, index) => {
            const ZodiacIcon = sign.Icon;

            return (
              <article
                className="horoscope-card"
                key={sign.id}
                style={{
                  "--card-reveal-delay": `${index * 0.16}s`,
                }}
              >
                <div className="horoscope-card-inner">

                  <div className="horoscope-icon-circle">
                    <ZodiacIcon
                      className="horoscope-zodiac-icon"
                      size={46}
                      stroke={1.7}
                      aria-hidden="true"
                    />
                  </div>

                  <h3>{sign.name}</h3>

                  <p>{sign.dates}</p>

                  <span className="horoscope-card-bottom-line"></span>

                </div>

                <span className="horoscope-card-corner horoscope-card-corner-left"></span>
                <span className="horoscope-card-corner horoscope-card-corner-right"></span>
              </article>
            );
          })}

        </div>

        {/* ==================================
            BOTTOM DECORATION
        ================================== */}

        <div className="horoscope-bottom-decoration">
          <span></span>
          <IconSparkles size={17} stroke={1.5} />
          <span></span>
        </div>

      </div>
    </section>
  );
};

export default HoroscopeForecasts;
