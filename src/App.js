import React, { useState, useEffect } from "react";
import "./App.css";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Impact from "./components/Impact";
import Events from "./components/Events";
import Clients from "./components/Clients";
import Footer from "./components/Footer";
import ContactForm from "./components/ContactForm";
import PickupForm from "./components/PickupForm";
import EPRForm from "./components/EPRForm";

// Service Pages
import EWasteManagement from "./components/EWasteManagement";
import PlasticWasteManagement from "./components/PlasticWasteManagement";
import PollutionControlDevices from "./components/PollutionControlDevices";
import BioMedicalWasteManagement from "./components/BioMedicalWasteManagement";
import ExtendedProducerResponsibility from "./components/ExtendedProducerResponsibility";
import AMCAuthorisedEWasteRecycler from "./components/AMCAuthorisedEWasteRecycler";
import SolidWasteManagement from "./components/SolidWasteManagement";

// New Pages
import Careers from "./components/Careers";
import Blog from "./components/Blog";

function App() {
  const [showContactForm, setShowContactForm] = useState(false);
  const [showPickupForm, setShowPickupForm] = useState(false);
  const [showEPRForm, setShowEPRForm] = useState(false);
  const [eprFormType, setEprFormType] = useState("ewaste");
  const [currentPage, setCurrentPage] = useState("home");

  useEffect(() => {
    const path = window.location.pathname;
    setCurrentPage(path);
  }, []);

  const handleNavigate = (path) => {
    setCurrentPage(path);
    window.history.pushState({}, "", path);
  };

  const handleEPRForm = (type) => {
    setEprFormType(type);
    setShowEPRForm(true);
  };

  const renderPage = () => {
    switch (currentPage) {
      case "/e-waste-management":
        return <EWasteManagement onEPRClick={() => handleEPRForm("ewaste")} />;
      case "/plastic-waste-management":
        return (
          <PlasticWasteManagement onEPRClick={() => handleEPRForm("plastic")} />
        );
      case "/pollution-control-devices":
        return <PollutionControlDevices />;
      case "/bio-medical-waste-management":
        return <BioMedicalWasteManagement />;
      case "/extended-producer-responsibility":
        return (
          <ExtendedProducerResponsibility
            onEPRClick={() => handleEPRForm("ewaste")}
          />
        );
      case "/amc-authorised-e-waste-recycler":
        return <AMCAuthorisedEWasteRecycler />;
      case "/solid-waste-management":
        return <SolidWasteManagement />;
      case "/careers":
        return <Careers />;
      case "/blog":
        return <Blog />;
      default:
        return (
          <>
            <Hero onPickupClick={() => setShowPickupForm(true)} />
            <Services />
            <Impact />
            <Events />
            <Clients />
          </>
        );
    }
  };

  return (
    <div className="App">
      <Header
        onContactClick={() => setShowContactForm(true)}
        onPickupClick={() => setShowPickupForm(true)}
        onNavigate={handleNavigate}
      />

      {renderPage()}

      <Footer
        onContactClick={() => setShowContactForm(true)}
        onPickupClick={() => setShowPickupForm(true)}
      />

      {showContactForm && (
        <ContactForm onClose={() => setShowContactForm(false)} />
      )}

      {showPickupForm && (
        <PickupForm onClose={() => setShowPickupForm(false)} />
      )}

      {showEPRForm && (
        <EPRForm type={eprFormType} onClose={() => setShowEPRForm(false)} />
      )}
    </div>
  );
}

export default App;
