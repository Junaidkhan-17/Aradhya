
import React from "react";
import "./Banking.css";

// Banking Components
import TopBar from "../components/Banking/TopBar/TopBar";
import Navbar from "../components/Banking/Navbar/Navbar";
import Hero from "../components/Banking/Hero/Hero";
import About from "../components/Banking/About/About";
import BankingServices from "../components/Banking/BankingServices/BankingServices";
import GoldSavingsScheme from "../components/Banking/GoldSavingsScheme/GoldSavingsScheme";
import DepositSchemes from "../components/Banking/DepositSchemes/DepositSchemes";
import LoanServices from "../components/Banking/LoanServices/LoanServices";
import GoldLoanScheme from "../components/Banking/GoldLoanScheme/GoldLoanScheme";
import Testimonials from "../components/Banking/Testimonials/Testimonials";
import ContactUs from "../components/Banking/ContactUs/ContactUs";
import Footer from "../components/Banking/Footer/Footer";

const Banking = () => {
  return (
    <div className="banking-page">
      <TopBar />

      <Navbar />

      <main className="banking-main-content">
        <Hero />
        <About />
        <BankingServices />
        <GoldSavingsScheme />
        <DepositSchemes />
        <LoanServices />
        <GoldLoanScheme />
        <Testimonials />
        <ContactUs />
      </main>

      <Footer />
    </div>
  );
};

export default Banking;
