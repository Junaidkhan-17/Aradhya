import React from "react";
import { motion } from "motion/react";
import { MapPin, Phone, Clock, Navigation } from "lucide-react";

import "./ContactInfo.css";

const contactItems = [
  {
    id: 1,
    icon: MapPin,
    title: "Visit Our Store",
    content: (
      <>
        Shradha Chowk, Ganesh Nagar,
        <br />
        Nandanvan, Nagpur - 440024
      </>
    ),
  },
  {
    id: 2,
    icon: Phone,
    title: "Call Us",
    content: (
      <>
        +91 93722 21118
        <br />
        +91 7972326562
      </>
    ),
  },
  {
    id: 3,
    icon: Clock,
    title: "Store Timings",
    content: <>Mon - Sat: 10:00 AM - 9:00 PM</>,
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.22,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 70,
    scale: 0.85,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 120,
      damping: 12,
      mass: 0.8,
    },
  },
};

const ContactInfo = () => {
  return (
    <section className="aradhya-contact-info">
      <motion.div
        className="aradhya-contact-info__container"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{
          once: true,
          amount: 0.25,
        }}
      >
        {/* STORE INFORMATION */}

        {contactItems.map((item) => {
          const Icon = item.icon;

          return (
            <motion.div
              className="aradhya-contact-info__item"
              key={item.id}
              variants={itemVariants}
            >
              <div className="aradhya-contact-info__icon">
                <Icon />
              </div>

              <div className="aradhya-contact-info__content">
                <h3>{item.title}</h3>
                <p>{item.content}</p>
              </div>
            </motion.div>
          );
        })}

        {/* DIRECTIONS BUTTON */}

        <motion.div
          className="aradhya-contact-info__button-wrapper"
          variants={itemVariants}
        >
          <a
  href="https://www.google.com/maps/place/Aradhya+Jewellers+%26+Pawn+Shop/@21.1388979,79.0914326,3249m/data=!3m2!1e3!5s0x3bd4c751f72dae47:0x6f573b5433d7638d!4m22!1m15!4m14!1m6!1m2!1s0x3bd4c0a5a31faf13:0x19b37d06d0bb3e2b!2sNagpur,+Maharashtra+440001,+India!2m2!1d79.0881546!2d21.1458004!1m6!1m2!1s0x3bd4c775dde01017:0x912b48233bcf4a2b!2sAradhya+Jewellers+%26+Pawn+Shop,+Plot+No.+318,+Sahyog+Appt.+Ganesh+Nagar,,+Sharada+Square,+Nandanvan,+Nagpur,+Maharashtra+440024!2m2!1d79.1156812!2d21.1341738!3m5!1s0x3bd4c775dde01017:0x912b48233bcf4a2b!8m2!3d21.1341738!4d79.1156812!16s%2Fg%2F11h5w79yw3?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D"
  target="_blank"
  rel="noopener noreferrer"
  className="aradhya-contact-info__button"
>
            <span>Get Directions</span>
            <Navigation className="aradhya-contact-info__button-icon" />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default ContactInfo;