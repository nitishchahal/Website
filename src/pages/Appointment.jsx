import React, { useState } from "react";
import PageHero from "../components/PageHero";
import ContactSection from "../components/ContactSection";

const Appointment = () => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    // Fake API delay
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 2000);
  };

  return (
    <>
    <PageHero 
      bgImage="/images/hero1.png"
      breadcrumb="Home / Appointment"
      title="Book an Appointment"
    />
    <ContactSection />
    </>
  );
};

export default Appointment;
