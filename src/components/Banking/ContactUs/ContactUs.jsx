
import React, { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

import { createWhatsAppEnquiryUrl } from "../../../services/contactService";

import "./ContactUs.css";

const contactDetails = [
  {
    id: 1,
    icon: MapPin,
    title: "Branch Address",
    content: (
      <>
        Sahyog Apartment, Plot no. 355/8, near Sangam
        Talkies Road, Juni Shukrawari, Ganesh Nagar,
        Sharda Chowk, Nagpur, Maharashtra 440024.
      </>
    ),
    href: "https://www.google.com/maps/search/?api=1&query=Sahyog+Apartment+Juni+Shukrawari+Nagpur+Maharashtra+440024",
  },
  {
    id: 2,
    icon: Phone,
    title: "Phone Number",
    content: (
      <>
        0712 270 1118
        <br />
        +91 93722 21118
      </>
    ),
    href: "tel:+919372221118",
  },
  {
    id: 3,
    icon: Mail,
    title: "Email Address",
    content: "info@aaradhyabank.com",
    href: "mailto:info@aaradhyabank.com",
  },
  {
    id: 4,
    icon: Clock,
    title: "Branch Timings",
    content: (
      <>
        Monday - Saturday: 10:00 AM - 05:00 PM
        <br />
        (Sunday Closed)
      </>
    ),
    href: null,
  },
];

const serviceOptions = [
  "Savings Account",
  "Current Account",
  "Fixed Deposit (FD)",
  "Recurring Deposit (RD)",
  "Personal Loan",
  "Business & MSME Loan",
  "Mahila Udyog Loan",
  "Gold Loan",
  "Home Loan",
  "Vehicle Loan",
  "Other Enquiry",
];

const ContactUs = () => {
  const sectionRef = useRef(null);

  const [submissionStatus, setSubmissionStatus] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    mode: "onBlur",
    defaultValues: {
      fullName: "",
      mobile: "",
      email: "",
      service: "",
      message: "",
    },
  });

  // =========================================
  // SCROLL REVEAL ANIMATION
  // =========================================

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    if (!("IntersectionObserver" in window)) {
      section.classList.add("contact-visible");
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          section.classList.add("contact-visible");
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

  // =========================================
  // WHATSAPP FORM SUBMISSION
  // =========================================

  const onSubmit = (data) => {
    setSubmissionStatus("");

    const whatsappUrl = createWhatsAppEnquiryUrl(data);

    // Open WhatsApp with the enquiry pre-filled.
    // The customer must press Send inside WhatsApp.
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    setSubmissionStatus(
      "Your enquiry is ready! Complete sending it through WhatsApp."
    );

    reset();
  };

  return (
    <section
      className="contact-section"
      id="contact"
      ref={sectionRef}
      aria-labelledby="contact-heading"
    >
      <div className="contact-container">

        {/* =================================
            SECTION HEADER
        ================================= */}

        <div className="contact-section-heading contact-reveal">
          <div className="contact-section-label">
            <span className="contact-label-line"></span>

            <span>Contact Us</span>

            <span className="contact-label-line"></span>
          </div>

          <h2 id="contact-heading">
            Get In Touch With Us
          </h2>

          <p>
            Have questions about our schemes or need help opening
            an account? Visit our branch or send us a message.
          </p>
        </div>

        {/* =================================
            CONTACT CONTENT
        ================================= */}

        <div className="contact-content-grid">

          {/* =================================
              LEFT CONTACT INFORMATION
          ================================= */}

          <div className="contact-info-panel">

            <div className="contact-info-heading">
              <h3>Contact Information</h3>

              <p>
                We are here to help you with all your banking needs.
              </p>
            </div>

            <div className="contact-details-list">

              {contactDetails.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    className="contact-detail-item"
                    key={item.id}
                    style={{
                      "--detail-delay": `${0.15 + index * 0.15}s`,
                    }}
                  >
                    <div className="contact-detail-icon">
                      <Icon size={19} strokeWidth={2.5} />
                    </div>

                    <div className="contact-detail-content">
                      <h4>{item.title}</h4>

                      {item.href ? (
                        <a
                          href={item.href}
                          target={
                            item.id === 1 ? "_blank" : undefined
                          }
                          rel={
                            item.id === 1
                              ? "noopener noreferrer"
                              : undefined
                          }
                        >
                          {item.content}
                          {item.id === 1 && (
                            <ArrowUpRight
                              size={13}
                              className="contact-address-arrow"
                            />
                          )}
                        </a>
                      ) : (
                        <p>{item.content}</p>
                      )}
                    </div>
                  </div>
                );
              })}

            </div>

            <div className="contact-info-decoration"></div>

          </div>

          {/* =================================
              RIGHT ENQUIRY FORM
          ================================= */}

          <div className="contact-form-panel">

            <div className="contact-form-heading">
              <h3>Send an Enquiry</h3>
              <p>
                Fill in your details and our team can assist you.
              </p>
            </div>

            <form
              className="contact-form"
              onSubmit={handleSubmit(onSubmit)}
              noValidate
            >

              {/* NAME + MOBILE */}

              <div className="contact-form-row">

                <div
                  className="contact-field"
                  style={{ "--field-delay": "0.2s" }}
                >
                  <label htmlFor="contact-name">
                    Full Name <span>*</span>
                  </label>

                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Enter your name"
                    autoComplete="name"
                    aria-invalid={!!errors.fullName}
                    {...register("fullName", {
                      required: "Please enter your full name.",
                      minLength: {
                        value: 2,
                        message: "Name must contain at least 2 characters.",
                      },
                      maxLength: {
                        value: 80,
                        message: "Name cannot exceed 80 characters.",
                      },
                    })}
                  />

                  {errors.fullName && (
                    <span className="contact-error" role="alert">
                      {errors.fullName.message}
                    </span>
                  )}
                </div>

                <div
                  className="contact-field"
                  style={{ "--field-delay": "0.3s" }}
                >
                  <label htmlFor="contact-mobile">
                    Mobile Number <span>*</span>
                  </label>

                  <input
                    id="contact-mobile"
                    type="tel"
                    placeholder="Enter 10-digit number"
                    autoComplete="tel-national"
                    maxLength={10}
                    aria-invalid={!!errors.mobile}
                    {...register("mobile", {
                      required: "Please enter your mobile number.",
                      pattern: {
                        value: /^[6-9]\d{9}$/,
                        message: "Enter a valid 10-digit Indian mobile number.",
                      },
                    })}
                  />

                  {errors.mobile && (
                    <span className="contact-error" role="alert">
                      {errors.mobile.message}
                    </span>
                  )}
                </div>

              </div>

              {/* EMAIL + SERVICE */}

              <div className="contact-form-row">

                <div
                  className="contact-field"
                  style={{ "--field-delay": "0.4s" }}
                >
                  <label htmlFor="contact-email">
                    Email Address
                  </label>

                  <input
                    id="contact-email"
                    type="email"
                    placeholder="Enter your email"
                    autoComplete="email"
                    aria-invalid={!!errors.email}
                    {...register("email", {
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Please enter a valid email address.",
                      },
                    })}
                  />

                  {errors.email && (
                    <span className="contact-error" role="alert">
                      {errors.email.message}
                    </span>
                  )}
                </div>

                <div
                  className="contact-field"
                  style={{ "--field-delay": "0.5s" }}
                >
                  <label htmlFor="contact-service">
                    Interested Service
                  </label>

                  <select
                    id="contact-service"
                    aria-invalid={!!errors.service}
                    {...register("service", {
                      required: "Please select a service.",
                    })}
                  >
                    <option value="">Select a service</option>

                    {serviceOptions.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>

                  {errors.service && (
                    <span className="contact-error" role="alert">
                      {errors.service.message}
                    </span>
                  )}
                </div>

              </div>

              {/* MESSAGE */}

              <div
                className="contact-field contact-message-field"
                style={{ "--field-delay": "0.6s" }}
              >
                <label htmlFor="contact-message">
                  Your Message <span>*</span>
                </label>

                <textarea
                  id="contact-message"
                  placeholder="How can we help you?"
                  rows={5}
                  maxLength={1000}
                  aria-invalid={!!errors.message}
                  {...register("message", {
                    required: "Please enter your message.",
                    minLength: {
                      value: 10,
                      message: "Message must contain at least 10 characters.",
                    },
                    maxLength: {
                      value: 1000,
                      message: "Message cannot exceed 1000 characters.",
                    },
                  })}
                ></textarea>

                {errors.message && (
                  <span className="contact-error" role="alert">
                    {errors.message.message}
                  </span>
                )}
              </div>

              {/* STATUS */}

              {submissionStatus && (
                <div
                  className="contact-success-message"
                  role="status"
                  aria-live="polite"
                >
                  <CheckCircle2 size={18} />
                  <span>{submissionStatus}</span>
                </div>
              )}

              {/* SUBMIT */}

              <div
                className="contact-submit-wrapper"
                style={{ "--field-delay": "0.75s" }}
              >
                <button
                  type="submit"
                  className="contact-submit-button"
                >
                  <span>Submit Enquiry</span>

                  <Send size={18} strokeWidth={2.5} />
                </button>
              </div>

              <p className="contact-whatsapp-note">
                <span className="contact-whatsapp-dot"></span>
                Your enquiry will open in WhatsApp.
              </p>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactUs;
