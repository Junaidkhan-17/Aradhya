
import React, { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  PiggyBank,
  Coins,
  CalendarCheck,
  Pause,
  Play,
} from "lucide-react";

import depo1 from "../../../assets/depo1.png";
import depo2 from "../../../assets/depo2.png";
import depo3 from "../../../assets/depo3.png";

import DepositCalculator from "../DepositCalculator/DepositCalculator";

import "./DepositSchemes.css";

const depositSchemes = [
  {
    id: "savings",
    title: "Savings Deposit",
    description:
      "Start small and watch your everyday savings grow securely.",
    image: depo1,
    imageAlt: "Piggy bank with coins and growing savings",
    icon: PiggyBank,
    category: "Everyday Savings",
  },
  {
    id: "fixed",
    title: "Fixed Deposit (FD)",
    description:
      "Lock in your lump sum for a fixed period with applicable returns.",
    image: depo2,
    imageAlt: "Fixed deposit savings",
    icon: Coins,
    category: "Fixed Term Savings",
  },
  {
    id: "recurring",
    title: "Recurring Deposit (RD)",
    description:
      "Save a fixed amount regularly and plan ahead with confidence.",
    image: depo3,
    imageAlt: "Recurring deposit and growing savings",
    icon: CalendarCheck,
    category: "Regular Savings",
  },
];

const DepositSchemes = ({ onApply }) => {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const resumeTimerRef = useRef(null);

  const [isVisible, setIsVisible] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [direction, setDirection] = useState("right");

  // ==========================================
  // DEPOSIT CALCULATOR MODAL STATE
  // ==========================================

  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const [selectedScheme, setSelectedScheme] = useState("recurring");

  // ==========================================
  // SCROLL REVEAL
  // ==========================================

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      setIsVisible(true);
      setIsPaused(true);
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
        rootMargin: "0px 0px -35px 0px",
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  // ==========================================
  // CLEAR RESUME TIMER
  // ==========================================

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) {
        window.clearTimeout(resumeTimerRef.current);
      }
    };
  }, []);

  // ==========================================
  // OPEN DEPOSIT CALCULATOR
  // ==========================================

  const handleOpenCalculator = (schemeId) => {
    if (resumeTimerRef.current) {
      window.clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = null;
    }

    setIsPaused(true);
    setSelectedScheme(schemeId);
    setIsCalculatorOpen(true);
  };

  // ==========================================
  // CLOSE DEPOSIT CALCULATOR
  // ==========================================

  const handleCloseCalculator = () => {
    setIsCalculatorOpen(false);
  };

  // ==========================================
  // CHANGE CAROUSEL DIRECTION
  // ==========================================

  const changeDirection = (nextDirection) => {
    setDirection(nextDirection);
    setIsPaused(false);
  };

  // ==========================================
  // PAUSE ON CARD HOVER
  // ==========================================

  const handleCardEnter = () => {
    if (resumeTimerRef.current) {
      window.clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = null;
    }

    setIsPaused(true);
  };

  // ==========================================
  // RESUME ON CARD LEAVE
  // ==========================================

  const handleCardLeave = () => {
    if (resumeTimerRef.current) {
      window.clearTimeout(resumeTimerRef.current);
    }

    resumeTimerRef.current = window.setTimeout(() => {
      setIsPaused(false);
    }, 180);
  };

  // ==========================================
  // PLAY / PAUSE
  // ==========================================

  const togglePause = () => {
    setIsPaused((previous) => !previous);
  };

  // ==========================================
  // DUPLICATE CARDS FOR INFINITE LOOP
  // ==========================================

  const carouselItems = [
    ...depositSchemes,
    ...depositSchemes,
  ];

  // ==========================================
  // RENDER DEPOSIT CARD
  // ==========================================

  const renderCard = (scheme, index) => {
    const SchemeIcon = scheme.icon;

    const handleCardKeyDown = (event) => {
      if (
        event.target !== event.currentTarget ||
        (event.key !== "Enter" && event.key !== " ")
      ) {
        return;
      }

      event.preventDefault();
      handleOpenCalculator(scheme.id);
    };

    return (
      <article
        className="deposit-scheme-card"
        key={`${scheme.id}-${index}`}
        onMouseEnter={handleCardEnter}
        onMouseLeave={handleCardLeave}
        onClick={() => handleOpenCalculator(scheme.id)}
        onKeyDown={handleCardKeyDown}
        tabIndex={0}
        aria-label={`Open ${scheme.title} maturity calculator`}
      >

        {/* ANIMATED BORDERS */}

        <span
          className="deposit-card-left-border"
          aria-hidden="true"
        />

        <span
          className="deposit-card-bottom-border"
          aria-hidden="true"
        />

        {/* CARD CONTENT */}

        <div className="deposit-card-content">

          <h3>{scheme.title}</h3>

          <p>{scheme.description}</p>

        </div>

        {/* IMAGE */}

        <div className="deposit-card-image">

          <img
            src={scheme.image}
            alt={scheme.imageAlt}
            loading="lazy"
            draggable="false"
          />

          <div className="deposit-card-image-overlay" />

          <div className="deposit-card-icon">
            <SchemeIcon
              size={27}
              strokeWidth={2.2}
              aria-hidden="true"
            />
          </div>

        </div>

        {/* EXPLORE BUTTON */}

        <button
          type="button"
          className="deposit-card-link"
          aria-label={`Calculate returns for ${scheme.title}`}
          onClick={(event) => {
            event.stopPropagation();
            handleOpenCalculator(scheme.id);
          }}
        >

          <ArrowRight
            size={19}
            aria-hidden="true"
          />

          <span>Explore Schemes</span>

          <ArrowUpRight
            className="deposit-card-link-arrow"
            size={17}
            aria-hidden="true"
          />

        </button>

      </article>
    );
  };

  return (
    <>
      <section
        className={`deposit-schemes-section ${
          isVisible ? "deposit-schemes-visible" : ""
        }`}
        id="deposit-schemes"
        ref={sectionRef}
      >
        <div className="deposit-schemes-container">

          {/* ==================================
              SECTION HEADER
          ================================== */}

          <div className="deposit-schemes-header">

            <div className="deposit-header-content">

              <div className="deposit-section-eyebrow">

                <span className="deposit-eyebrow-line" />

                <span>Smart Savings</span>

              </div>

              <h2 className="deposit-section-title">
                Choose the Right
                <span>Deposit Scheme</span>
              </h2>

            </div>

            {/* ==================================
                CAROUSEL CONTROLS
            ================================== */}

            <div className="deposit-carousel-controls">

              <button
                type="button"
                className="deposit-carousel-button"
                onClick={() => changeDirection("left")}
                aria-label="Move deposit cards from right to left"
                title="Move left"
              >
                <ArrowLeft size={25} />
              </button>

              <button
                type="button"
                className="deposit-carousel-button"
                onClick={() => changeDirection("right")}
                aria-label="Move deposit cards from left to right"
                title="Move right"
              >
                <ArrowRight size={25} />
              </button>

              <button
                type="button"
                className="deposit-carousel-button deposit-play-button"
                onClick={togglePause}
                aria-label={
                  isPaused
                    ? "Resume automatic carousel"
                    : "Pause automatic carousel"
                }
                title={isPaused ? "Play" : "Pause"}
              >
                {isPaused ? (
                  <Play size={19} />
                ) : (
                  <Pause size={19} />
                )}
              </button>

            </div>

          </div>

          {/* ==================================
              INFINITE CAROUSEL
          ================================== */}

          <div className="deposit-carousel-viewport">

            <div
              className={`deposit-carousel-track ${
                isVisible ? "deposit-track-active" : ""
              } ${
                isPaused ? "deposit-track-paused" : ""
              }`}
              data-direction={direction}
              ref={trackRef}
            >

              {carouselItems.map((scheme, index) =>
                renderCard(scheme, index)
              )}

            </div>

          </div>

        </div>
      </section>

      {/* ==========================================
          DEPOSIT CALCULATOR MODAL
      ========================================== */}

      <DepositCalculator
        isOpen={isCalculatorOpen}
        onClose={handleCloseCalculator}
        initialScheme={selectedScheme}
        onApply={onApply}
      />

    </>
  );
};

export default DepositSchemes;
