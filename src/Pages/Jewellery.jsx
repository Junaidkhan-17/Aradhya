
import React from "react";
import { Helmet } from "react-helmet-async";

import "./Jewellery.css";

// Jewellery Components
import TopBar from "../components/Jewellery/TopBar/TopBar";
import Navbar from "../components/Jewellery/Navbar/Navbar";
import Hero from "../components/Jewellery/Hero/Hero";
import Category from "../components/Jewellery/Category/Category";
import Discover from "../components/Jewellery/Discover/Discover";
import EMIBanner from "../components/Jewellery/EMIBanner/EMIBanner";
import Trending from "../components/Jewellery/Trending/Trending";
import EMI from "../components/Jewellery/EMI/EMI";
import TrustBenefits from "../components/Jewellery/TrustBenefits/TrustBenefits";
import Services from "../components/Jewellery/Services/Services";
import Legacy from "../components/Jewellery/Legacy/Legacy";
import Testimonials from "../components/Jewellery/Testimonials/Testimonials";
import ContactInfo from "../components/Jewellery/ContactInfo/ContactInfo";
import Footer from "../components/Jewellery/Footer/Footer";
import Copyright from "../components/Jewellery/Copyright/Copyright";

const Jewellery = () => {
  return (
    <div className="jewellery-page">

      <Helmet>
        <title>Aradhya Jewellers | Timeless Elegance</title>

        <meta
          name="description"
          content="Discover exquisite jewellery and timeless craftsmanship at Aradhya Jewellers."
        />

        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0"
        />
      </Helmet>

      <main className="home-page">

        {/* JEWELLERY NAVIGATION */}
        <TopBar />
        <Navbar />

        {/* HERO SECTION */}
        <Hero />

        {/* JEWELLERY SECTIONS */}
        <Category />

        <Discover />

        <EMIBanner />

        <Trending />

        <EMI />

        <TrustBenefits />

        <Services />

        <Legacy />

        <Testimonials />

        <ContactInfo />

        {/* JEWELLERY FOOTER */}
        <Footer />

        <Copyright />

      </main>
    </div>
  );
};

export default Jewellery;
