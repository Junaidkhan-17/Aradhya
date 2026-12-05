
import React from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowUpRight,
} from "lucide-react";

import "./TopBar.css";

const TopBar = () => {
  return (
    <div className="topbar">

      {/* Main Contact Bar */}
      <div className="topbar-main">
        <div className="topbar-container">

          {/* Left Contact Information */}
          <div className="topbar-left">

            <a
              href="tel:+917123456789"
              className="topbar-info"
              aria-label="Call Aaradhya Banking"
            >
              <Phone size={16} strokeWidth={2.5} />
              <span>+91 7123 456789</span>
            </a>

            <span className="topbar-separator"></span>

            <a
              href="mailto:info@aaradhyabank.in"
              className="topbar-info"
            >
              <Mail size={17} strokeWidth={2.2} />
              <span>info@aaradhyabank.in</span>
            </a>

          </div>

          {/* Right Contact Information */}
          <div className="topbar-right">

            <div className="topbar-info topbar-location">
              <MapPin size={17} fill="currentColor" />
              <span>Nagpur, Maharashtra</span>
            </div>

            <span className="topbar-separator"></span>

            <div className="topbar-info topbar-hours">
              <Clock size={17} strokeWidth={2.2} />
              <span>Mon – Sat : 9:30 AM – 5:30 PM</span>
            </div>

          </div>

        </div>
      </div>
      

    </div>
  );
};

export default TopBar;
