import UseAnimations from "react-useanimations";
import facebook from "react-useanimations/lib/facebook";
import instagram from "react-useanimations/lib/instagram";
import messageCircle from "react-useanimations/lib/messageCircle";

import "./TopBar.css";

const announcementItems = [
  "100% Hallmarked Jewellery",
  "BIS Certified",
  "Trusted Since 1995",
];

const socialLinks = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/share/1Bhkif1FVf/?mibextid=wwXIfr",
    icon: facebook,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/aradhya_jewellers?dmpr=MXR4M2U5bHN4cHQ4OQ%3D%3D&utm_source=qr",
    icon: instagram,
  },
  {
    name: "Whatsapp",
    href: "https://wa.me/917972326562?text=Hello%2C%20I%20would%20like%20to%20know%20more.",
    icon: messageCircle,
  },
];

function AnnouncementContent({ duplicate = false }) {
  return (
    <div
      className="topbar__announcement-group"
      aria-hidden={duplicate ? "true" : undefined}
    >
      {announcementItems.map((item, index) => (
        <div className="topbar__announcement-item" key={item}>
          <span>{item}</span>

          {index !== announcementItems.length - 1 && (
            <span className="topbar__separator">|</span>
          )}
        </div>
      ))}
    </div>
  );
}

function TopBar() {
  return (
    <div className="topbar">
      <div className="topbar__container">

        {/* Scrolling Announcement */}
        <div
          className="topbar__ticker"
          aria-label="100% Hallmarked Jewellery, BIS Certified, Trusted Since 1995"
        >
          <div className="topbar__ticker-track">
            <AnnouncementContent />
            <AnnouncementContent duplicate />
          </div>
        </div>

        {/* Social Media */}
        <div className="topbar__social">
          <span className="topbar__social-label">Follow Us:</span>

          <div className="topbar__social-links">
            {socialLinks.map(({ name, href, icon }) => (
              <a
                key={name}
                href={href}
                className="topbar__social-link"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit Aradhya Jewellers on ${name}`}
              >
                <UseAnimations
                  animation={icon}
                  size={22}
                  className="topbar__social-animation"
                />
              </a>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

export default TopBar;