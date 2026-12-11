
import React from "react";
import "./Astrology.css";

// Banking Components
import TopBar from "../components/Astrology/TopBar/TopBar";
import Navbar from "../components/Astrology/Navbar/Navbar";
import Hero from "../components/Astrology/Hero/Hero";
import AboutAstrologer from "../components/Astrology/AboutAstrologer/AboutAstrologer";
import HoroscopeForecasts from "../components/Astrology/HoroscopeForecasts/HoroscopeForecasts";
import Services from "../components/Astrology/Services/Services";
import WhyChooseUs from "../components/Astrology/WhyChooseUs/WhyChooseUs";
import SatisfactionGuarantee from "../components/Astrology/SatisfactionGuarantee/SatisfactionGuarantee";
import PopularProducts from "../components/Astrology/PopularProducts/PopularProducts";
import ClientTestimonials from "../components/Astrology/ClientTestimonials/ClientTestimonials";
import ContactUs from "../components/Astrology/ContactUs/ContactUs";
import Footer from "../components/Astrology/Footer/Footer";

const Astrology = () => {
  return (
    <div className="astrology-page">
      <TopBar />
      <Navbar />
      <main className="astrology-main-content">
        <Hero />
        <AboutAstrologer />
        <HoroscopeForecasts />
        <Services />
        <WhyChooseUs />
        <SatisfactionGuarantee />
        <PopularProducts />
        <ClientTestimonials />
        <ContactUs />
      </main>
      <Footer />
    </div>
  );
};

export default Astrology;
