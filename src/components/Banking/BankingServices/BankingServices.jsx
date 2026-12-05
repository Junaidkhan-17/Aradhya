
import React, { useEffect, useRef, useState } from "react";
import {
  TrendingUp,
  Wallet,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

import ApplyForServiceModal from "../ApplyForService/ApplyForServiceModal";

import "./BankingServices.css";

const servicesData = [
  {
    id: 1,
    title: "Savings Account",
    description:
      "Grow your savings with attractive interest rates and flexible options.",
    icon: TrendingUp,
    animation: "service-card-left",
  },
  {
    id: 2,
    title: "Current Account",
    description:
      "Manage your daily transactions with ease and convenience.",
    icon: Wallet,
    animation: "service-card-bottom",
  },
  {
    id: 3,
    title: "Secure & Reliable Service",
    description:
      "Your trust is our priority with safe and reliable banking services.",
    icon: ShieldCheck,
    animation: "service-card-right",
  },
];

const BankingServices = () => {
  const sectionRef = useRef(null);

  const [isVisible, setIsVisible] = useState(false);
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("");

  // ==========================================
  // SCROLL REVEAL ANIMATION
  // ==========================================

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

  // ==========================================
  // OPEN APPLICATION MODAL
  // ==========================================

  const handleApplyService = (serviceName) => {
    setSelectedService(serviceName);
    setIsApplyModalOpen(true);
  };

  // ==========================================
  // CLOSE APPLICATION MODAL
  // ==========================================

  const handleCloseApplyModal = () => {
    setIsApplyModalOpen(false);
  };

  return (
    <>
      <section
        className={`banking-services ${
          isVisible ? "services-visible" : ""
        }`}
        id="services"
        ref={sectionRef}
      >
        <div className="banking-services-container">

          {/* SECTION HEADING */}

          <div className="services-header">

            <div className="services-eyebrow">
              <span className="services-eyebrow-line"></span>

              <span className="services-eyebrow-text">
                Our Services
              </span>

              <span className="services-eyebrow-line"></span>
            </div>

            <h2 className="services-main-title">
              Banking Services
            </h2>

            <p className="services-main-description">
              We offer a wide range of banking services to meet your
              financial needs with security, transparency and trust.
            </p>

          </div>

          {/* SERVICE CARDS */}

          <div className="services-grid">

            {servicesData.map((service, index) => {
              const ServiceIcon = service.icon;

              return (
                <article
                  className={`service-card ${service.animation}`}
                  key={service.id}
                  style={{
                    "--card-index": index,
                  }}
                >

                  {/* ANIMATED BORDER ELEMENTS */}

                  <span
                    className="service-card-border-left"
                    aria-hidden="true"
                  />

                  <span
                    className="service-card-border-bottom"
                    aria-hidden="true"
                  />

                  {/* ICON */}

                  <div className="service-icon-wrapper">
                    <ServiceIcon
                      className="service-icon"
                      size={43}
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                  </div>

                  {/* CONTENT */}

                  <div className="service-card-content">

                    <h3 className="service-card-title">
                      {service.title}
                    </h3>

                    <p className="service-card-description">
                      {service.description}
                    </p>

                  </div>

                  {/* APPLY NOW BUTTON */}

                  <button
                    type="button"
                    className="service-card-button"
                    onClick={() =>
                      handleApplyService(service.title)
                    }
                    aria-label={`Apply for ${service.title}`}
                    aria-haspopup="dialog"
                  >
                    <span>Apply Now</span>

                    <ArrowRight
                      size={21}
                      strokeWidth={2.5}
                      className="service-button-arrow"
                      aria-hidden="true"
                    />
                  </button>

                </article>
              );
            })}

          </div>

        </div>

        {/* DECORATIVE BACKGROUND ELEMENTS */}

        <div
          className="services-decoration services-decoration-one"
          aria-hidden="true"
        />

        <div
          className="services-decoration services-decoration-two"
          aria-hidden="true"
        />

      </section>

      {/* ==========================================
          APPLY FOR SERVICE MODAL
      ========================================== */}

      <ApplyForServiceModal
        isOpen={isApplyModalOpen}
        onClose={handleCloseApplyModal}
        selectedService={selectedService}
      />
    </>
  );
};

export default BankingServices;
