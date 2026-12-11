
import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { useForm } from "react-hook-form";

import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  ChevronRight,
  Flower2,
} from "lucide-react";
import UseAnimations from "react-useanimations";
import jewellerlogo1 from "../../../assets/jewellerlogo1.png";
import facebook from "react-useanimations/lib/facebook";
import instagram from "react-useanimations/lib/instagram";
import messageCircle from "react-useanimations/lib/messageCircle";
import contactright from "../../../assets/contactright.png";

import "./ContactUs.css";

const CONTACT_EMAIL = "Aradhyaastro55@gmail.com";
const CONTACT_PHONE = "7620953188";
const WHATSAPP_NUMBER = "917620953188";

const FACEBOOK_URL =
  "https://www.facebook.com/share/1Bhkif1FVf/?mibextid=wwXIfr";

const INSTAGRAM_URL =
  "https://www.instagram.com/aradhya_jewellers?dmpr=MXR4M2U5bHN4cHQ4OQ%3D%3D&utm_source=qr";

const CONTACT_ADDRESS =
  "10 oasis 34,Parsodi mihan, Nagpur, Maharashtra – 441108";

const services = [
  "Astrology Consultation",
  "Kundli Analysis",
  "Gemstone Guidance",
  "Marriage Consultation",
  "Career Guidance",
  "Vastu Consultation",
  "Other Enquiries",
];

const leftContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.17,
    },
  },
};

const leftItemVariants = {
  hidden: {
    opacity: 0,
    x: -65,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const rightContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
    },
  },
};

const rightItemVariants = {
  hidden: {
    opacity: 0,
    x: 55,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const ContactUs = () => {
  const shouldReduceMotion = useReducedMotion();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    mode: "onBlur",
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      service: "",
      message: "",
    },
  });

  const onSubmit = (data) => {
    const subject = `Contact Enquiry - ${data.service || "General Enquiry"}`;

    const body = `
Hello Aradhya Astrology,

I would like to enquire about your services.

Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone}
Service: ${data.service || "Not specified"}

Message:
${data.message}

Regards,
${data.name}
    `.trim();

    const mailtoURL =
      `mailto:${CONTACT_EMAIL}` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoURL;

    reset();
  };

  const animationProps = shouldReduceMotion
    ? {
        initial: false,
        whileInView: { opacity: 1, x: 0, y: 0 },
        viewport: { once: true },
      }
    : {
        initial: "hidden",
        whileInView: "visible",
        viewport: {
          once: true,
          amount: 0.12,
        },
      };

  return (
    <section id="contact" className="aradhya-contact-section">

      {/* BACKGROUND OVERLAY */}
      <div className="aradhya-contact-overlay" />

      <div className="aradhya-contact-container">

        {/* =================================
            SECTION HEADER
        ================================== */}

        <motion.div
          className="aradhya-contact-heading"
          initial={{
            opacity: 0,
            y: shouldReduceMotion ? 0 : -35,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.3,
          }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.9,
            ease: [0.22, 1, 0.36, 1],
          }}
        >

          <div className="contact-heading-decoration">
            <span />
            <Flower2 />
            <span />
          </div>

          <h2>Contact Us</h2>

          <p>
            Get in touch with us for astrology consultation,
            gemstone guidance or any other queries.
          </p>

          <div className="contact-heading-om">
            <span />
            <div>ॐ</div>
            <span />
          </div>

        </motion.div>

        {/* =================================
            MAIN CONTACT CONTENT
        ================================== */}

        <div className="aradhya-contact-grid">

          {/* =================================
              LEFT SIDE
          ================================== */}

          <motion.div
            className="aradhya-contact-left"
            variants={leftContainerVariants}
            {...animationProps}
          >

            {/* IMAGE + CONTACT DETAILS */}
            <div className="contact-left-top">

              {/* ASTROLOGY IMAGE */}
              <motion.div
                className="contact-illustration"
                variants={leftItemVariants}
              >
                <img
                  src={contactright}
                  alt="Aradhya Astrology consultation illustration"
                  loading="lazy"
                />
              </motion.div>

              {/* CONTACT INFORMATION */}
              <div className="contact-information">

                {/* PHONE */}
                <motion.a
                  href={`tel:+91${CONTACT_PHONE}`}
                  className="contact-info-item"
                  variants={leftItemVariants}
                >
                  <div className="contact-info-icon">
                    <Phone />
                  </div>

                  <div className="contact-info-content">
                    <span>Phone Number</span>
                    <strong>+91 {CONTACT_PHONE}</strong>
                  </div>
                </motion.a>

                {/* EMAIL */}
                <motion.a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="contact-info-item"
                  variants={leftItemVariants}
                >
                  <div className="contact-info-icon">
                    <Mail />
                  </div>

                  <div className="contact-info-content">
                    <span>Email Address</span>
                    <strong>{CONTACT_EMAIL}</strong>
                  </div>
                </motion.a>

                {/* LOCATION */}
                <motion.a
                  href="https://www.google.com/maps/search/?api=1&query=123%20Sakkardara%20Road%2C%20Mahal%2C%20Nagpur%20440032"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-info-item"
                  variants={leftItemVariants}
                >
                  <div className="contact-info-icon">
                    <MapPin />
                  </div>

                  <div className="contact-info-content">
                    <span>Our Location</span>
                    <strong>
                      123, Sakkardara Rd,
                      <br />
                      Mahal, Nagpur - 440032
                    </strong>
                  </div>
                </motion.a>

                {/* WORKING HOURS */}
                <motion.div
                  className="contact-info-item"
                  variants={leftItemVariants}
                >
                  <div className="contact-info-icon">
                    <Clock />
                  </div>

                  <div className="contact-info-content">
                    <span>Working Hours</span>
                    <strong>Mon - Sat : 9:00 AM - 8:00 PM</strong>
                  </div>
                </motion.div>

              </div>

            </div>

            {/* MAP CARD */}
            <motion.a
              href="https://www.google.com/maps/search/?api=1&query=123%20Sakkardara%20Road%2C%20Mahal%2C%20Nagpur%20440032"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-map-card"
              variants={leftItemVariants}
              aria-label="Find Aradhya Astrology on Google Maps"
            >
              <div className="contact-map-content">
                <div className="contact-map-pin">
                  <MapPin fill="currentColor" />
                </div>

                <div>
                  <strong>Aradhya Astrology</strong>
                  <span>Nagpur</span>
                </div>
              </div>

              <span className="contact-map-action">
                Get Directions
                <ChevronRight size={17} />
              </span>
            </motion.a>

            {/* SOCIAL MEDIA */}
            <motion.div
              className="contact-social-section"
              variants={leftItemVariants}
            >
              <span>Connect With Us</span>

              <div className="contact-social-links">

                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit our Facebook page"
                  className="contact-social-icon facebook"
                >
                  <UseAnimations animation={facebook} size={22} />
                </a>

                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit our Instagram page"
                  className="contact-social-icon instagram"
                >
                  <UseAnimations animation={instagram} size={22} />
                </a>

                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat with us on WhatsApp"
                  className="contact-social-icon whatsapp"
                >
                  <UseAnimations animation={messageCircle} size={22} />
                </a>

              </div>
            </motion.div>

          </motion.div>

          {/* =================================
              RIGHT SIDE FORM
          ================================== */}

          <motion.div
            className="aradhya-contact-right"
            variants={rightContainerVariants}
            {...animationProps}
          >

            <motion.div
              className="contact-form-heading"
              variants={rightItemVariants}
            >
              <h3>Send Us a Message</h3>

              <div className="contact-form-divider">
                <span />
                <i />
                <span />
              </div>
            </motion.div>

            <form
              className="aradhya-contact-form"
              onSubmit={handleSubmit(onSubmit)}
              noValidate
            >

              {/* NAME + EMAIL */}
              <div className="contact-form-row">

                <motion.div
                  className="contact-form-group"
                  variants={rightItemVariants}
                >
                  <input
                    type="text"
                    placeholder="Your Name *"
                    autoComplete="name"
                    aria-label="Your name"
                    aria-invalid={!!errors.name}
                    {...register("name", {
                      required: "Please enter your name.",
                      minLength: {
                        value: 2,
                        message: "Name must contain at least 2 characters.",
                      },
                    })}
                  />

                  {errors.name && (
                    <span className="contact-field-error">
                      {errors.name.message}
                    </span>
                  )}
                </motion.div>

                <motion.div
                  className="contact-form-group"
                  variants={rightItemVariants}
                >
                  <input
                    type="email"
                    placeholder="Your Email *"
                    autoComplete="email"
                    aria-label="Your email"
                    aria-invalid={!!errors.email}
                    {...register("email", {
                      required: "Please enter your email.",
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Please enter a valid email address.",
                      },
                    })}
                  />

                  {errors.email && (
                    <span className="contact-field-error">
                      {errors.email.message}
                    </span>
                  )}
                </motion.div>

              </div>

              {/* PHONE */}
              <motion.div
                className="contact-form-group"
                variants={rightItemVariants}
              >
                <input
                  type="tel"
                  placeholder="Your Phone Number *"
                  autoComplete="tel"
                  aria-label="Your phone number"
                  aria-invalid={!!errors.phone}
                  {...register("phone", {
                    required: "Please enter your phone number.",
                    pattern: {
                      value: /^[6-9]\d{9}$/,
                      message: "Enter a valid 10-digit Indian mobile number.",
                    },
                  })}
                />

                {errors.phone && (
                  <span className="contact-field-error">
                    {errors.phone.message}
                  </span>
                )}
              </motion.div>

              {/* SERVICE */}
              <motion.div
                className="contact-form-group"
                variants={rightItemVariants}
              >
                <select
                  defaultValue=""
                  aria-label="Select a service"
                  {...register("service")}
                >
                  <option value="" disabled>
                    Select Service
                  </option>

                  {services.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </motion.div>

              {/* MESSAGE */}
              <motion.div
                className="contact-form-group"
                variants={rightItemVariants}
              >
                <textarea
                  placeholder="Your Message *"
                  rows="4"
                  aria-label="Your message"
                  aria-invalid={!!errors.message}
                  {...register("message", {
                    required: "Please enter your message.",
                    minLength: {
                      value: 10,
                      message: "Message must contain at least 10 characters.",
                    },
                  })}
                />

                {errors.message && (
                  <span className="contact-field-error">
                    {errors.message.message}
                  </span>
                )}
              </motion.div>

              {/* SUBMIT */}
              <motion.div
                className="contact-submit-wrapper"
                variants={rightItemVariants}
              >
                <button
                  type="submit"
                  className="contact-submit-btn"
                >
                  <span>Send Message</span>
                  <ChevronRight size={22} />
                </button>
              </motion.div>

              <motion.p
                className="contact-form-note"
                variants={rightItemVariants}
              >
                We would love to hear from you. Your enquiry
                is important to us.
              </motion.p>

            </form>

          </motion.div>

        </div>

      </div>

    </section>
  );
};

export default ContactUs;
