
import React, { useEffect, useRef, useState } from "react";
import {
  ChartNoAxesCombined,
  Wallet,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

import ApplyForServiceModal from "../ApplyForService/ApplyForServiceModal";

import "./BookingServices.css";

const servicesData = [
  {
    id: 1,
    title: "Savings Account",
    description:
      "Grow your savings with attractive interest rates and flexible options.",
    icon: ChartNoAxesCombined,
    delay: "0.15s",
  },
  {
    id: 2,
    title: "Current Account",
    description:
      "Manage your daily transactions with ease and convenience.",
    icon: Wallet,
    delay: "0.35s",
  },
  {
    id: 3,
    title: "Secure & Reliable Service",
    description:
      "Your trust is our priority with safe and reliable banking services.",
    icon: ShieldCheck,
    delay: "0.55s",
  },
];

const BookingServices = () => {
  const sectionRef = useRef(null);

  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("");

  // ==========================================
  // SCROLL REVEAL ANIMATION
  // ==========================================

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    if (!("IntersectionObserver" in window)) {
      section.classList.add("booking-services-visible");
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          section.classList.add("booking-services-visible");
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
        className="booking-services-section"
        id="services"
        ref={sectionRef}
      >
        <div className="booking-services-container">

          {/* SECTION HEADER */}

          <div className="booking-services-header">

            <div className="booking-services-label">
              <span className="booking-label-line"></span>
              <span>Our Services</span>
              <span className="booking-label-line"></span>
            </div>

            <h2 className="booking-services-title">
              Banking <span>Services</span>
            </h2>

            <p className="booking-services-description">
              We offer a wide range of banking services to meet
              your financial needs with security, transparency
              and trust.
            </p>

          </div>

          {/* SERVICE CARDS */}

          <div className="booking-services-grid">
            {servicesData.map((service, index) => {
              const Icon = service.icon;

              return (
                <article
                  className={`booking-service-card booking-card-${index + 1}`}
                  key={service.id}
                  style={{
                    "--booking-delay": service.delay,
                  }}
                >
                  {/* CARD ICON */}

                  <div className="booking-service-icon">
                    <Icon
                      size={43}
                      strokeWidth={2.5}
                    />
                  </div>

                  {/* CARD CONTENT */}

                  <div className="booking-service-content">
                    <h3>{service.title}</h3>

                    <p>{service.description}</p>
                  </div>

                  {/* APPLY BUTTON */}

                  <button
                    type="button"
                    className="booking-service-apply"
                    onClick={() =>
                      handleApplyService(service.title)
                    }
                    aria-label={`Apply for ${service.title}`}
                  >
                    <span>Apply Now</span>

                    <ArrowRight
                      size={21}
                      strokeWidth={2.5}
                    />
                  </button>

                  {/* HOVER DECORATION */}

                  <span className="booking-card-decoration"></span>
                </article>
              );
            })}
          </div>

        </div>
      </section>

      {/* ======================================
          APPLY FOR SERVICE MODAL
      ====================================== */}

      <ApplyForServiceModal
        isOpen={isApplyModalOpen}
        onClose={handleCloseApplyModal}
        selectedService={selectedService}
      />
    </>
  );
};

export default BookingServices;
