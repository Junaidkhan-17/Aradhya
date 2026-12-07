
import React from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
} from "lucide-react";

import "./TopBar.css";

const TopBar = () => {
  const email = "aradhyagoldcrcobank@gmail.com";
  const location = "Nagpur, Maharashtra, India";

  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    location
  )}`;

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    email
  )}`;

  const ContactItems = ({ duplicate = false }) => (
    <div
      className="topbar-marquee-group"
      aria-hidden={duplicate ? "true" : undefined}
    >
      <a
        href="tel:+918806281118"
        className="topbar-info"
        aria-label="Call Aaradhya Banking"
        tabIndex={duplicate ? -1 : undefined}
      >
        <Phone size={16} strokeWidth={2.5} />
        <span>+91 8806281118</span>
      </a>

      <span className="topbar-separator" aria-hidden="true" />

      <a
        href={gmailUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="topbar-info"
        aria-label={`Send email to ${email} using Gmail`}
        tabIndex={duplicate ? -1 : undefined}
      >
        <Mail size={17} strokeWidth={2.2} />
        <span>{email}</span>
      </a>

      <span className="topbar-separator" aria-hidden="true" />

      <a
        href={googleMapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="topbar-info topbar-location"
        aria-label="View Nagpur Maharashtra on Google Maps"
        tabIndex={duplicate ? -1 : undefined}
      >
        <MapPin size={17} fill="currentColor" />
        <span>Nagpur, Maharashtra</span>
      </a>

      <span className="topbar-separator" aria-hidden="true" />

      <div className="topbar-info topbar-hours">
        <Clock size={17} strokeWidth={2.2} />
        <span>Mon – Sat : 9:30 AM – 5:30 PM</span>
      </div>
    </div>
  );

  return (
    <div className="topbar">
      <div className="topbar-main">
        <div className="topbar-marquee">
          <div className="topbar-marquee-track">
            <ContactItems />
            <ContactItems duplicate />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
