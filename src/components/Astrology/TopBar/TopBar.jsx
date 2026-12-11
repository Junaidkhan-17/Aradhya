
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import "./TopBar.css";

const topBarItems = [
  {
    id: "phone",
    icon: Phone,
    content: "+91 7123 456789",
    href: "tel:+917123456789",
  },
  {
    id: "email",
    icon: Mail,
    content: "info@aaradhyaastrology.in",
    href: "mailto:info@aaradhyaastrology.in",
  },
  {
    id: "location",
    icon: MapPin,
    content: "Nagpur, Maharashtra",
  },
  {
    id: "hours",
    icon: Clock,
    content: "Mon – Sat : 9:30 AM – 5:30 PM",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 12,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const TopBarItem = ({ item }) => {
  const Icon = item.icon;

  const content = (
    <>
      <Icon className="astrology-topbar-icon" />
      <span>{item.content}</span>
    </>
  );

  return (
    <motion.div
      className={`astrology-topbar-item astrology-topbar-${item.id}`}
      variants={itemVariants}
    >
      {item.href ? (
        <a href={item.href} aria-label={`${item.id}: ${item.content}`}>
          {content}
        </a>
      ) : (
        <div className="astrology-topbar-info">
          {content}
        </div>
      )}
    </motion.div>
  );
};

const TopBar = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className="astrology-topbar"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      transition={shouldReduceMotion ? { duration: 0 } : undefined}
    >
      <div className="astrology-topbar-inner">

        {/* Desktop Layout */}
        <div className="astrology-topbar-desktop">

          <div className="astrology-topbar-left">
            {topBarItems.slice(0, 2).map((item) => (
              <TopBarItem key={item.id} item={item} />
            ))}
          </div>

          <div className="astrology-topbar-right">
            {topBarItems.slice(2).map((item) => (
              <TopBarItem key={item.id} item={item} />
            ))}
          </div>

        </div>

        {/* Mobile Marquee Layout */}
        <div className="astrology-topbar-mobile">

          <div
            className={`astrology-topbar-marquee ${
              shouldReduceMotion ? "astrology-marquee-static" : ""
            }`}
          >
            {[0, 1].map((copy) => (
              <div
                className="astrology-topbar-marquee-group"
                key={copy}
                aria-hidden={copy === 1}
              >
                {topBarItems.map((item) => (
                  <TopBarItem key={item.id} item={item} />
                ))}
              </div>
            ))}
          </div>

        </div>

      </div>
    </motion.div>
  );
};

export default TopBar;
