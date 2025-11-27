import React from "react";
import "./ServicePage.css";

const PlasticWasteManagement = ({ onEPRClick }) => {
  return (
    <div className="service-page">
      <div className="service-hero">
        <div className="service-hero-content">
          <h1>Plastic Waste Management</h1>
          <p>
            E-Coli Waste Management provides comprehensive plastic waste
            management solutions with state-of-the-art recycling technology.
          </p>
        </div>
      </div>

      <div className="container">
        <section className="service-section">
          <h2>Why E-Coli for Plastic Waste?</h2>
          <p>
            E-Coli Waste Management is a leading plastic waste recycler with
            advanced technology and comprehensive solutions. We have been
            authorized by the Gujarat Pollution Control Board for plastic waste
            recycling and are committed to environmental sustainability.
          </p>
          <p>
            Our plastic waste management services help businesses and
            individuals comply with EPR (Extended Producer Responsibility)
            regulations while contributing to a cleaner environment.
          </p>
        </section>

        <section className="service-section">
          <h2>Our Plastic Waste Management Process</h2>
          <div className="process-grid">
            <div className="process-item">
              <h3>Collection</h3>
              <p>
                We collect plastic waste from various sources including
                industries, households, and commercial establishments through
                our extensive network.
              </p>
            </div>
            <div className="process-item">
              <h3>Sorting</h3>
              <p>
                Plastic waste is sorted based on type, color, and quality to
                ensure efficient recycling and maximum resource recovery.
              </p>
            </div>
            <div className="process-item">
              <h3>Processing</h3>
              <p>
                Advanced processing techniques are used to clean, shred, and
                prepare plastic waste for recycling into new products.
              </p>
            </div>
            <div className="process-item">
              <h3>Recycling</h3>
              <p>
                Processed plastic is converted into high-quality granules and
                other recycled products for various industrial applications.
              </p>
            </div>
          </div>
        </section>

        <section className="service-section">
          <h2>Our Capabilities</h2>
          <div className="capabilities-grid">
            <div className="capability-item">
              <h3>LD Glucose Bottle Granules</h3>
              <p>Our core product with high demand in the market</p>
            </div>
            <div className="capability-item">
              <h3>LDPE Granules</h3>
              <p>High-quality low-density polyethylene granules</p>
            </div>
            <div className="capability-item">
              <h3>LLDPE Granules</h3>
              <p>Linear low-density polyethylene for various applications</p>
            </div>
            <div className="capability-item">
              <h3>PP Granules</h3>
              <p>Polypropylene granules for industrial use</p>
            </div>
            <div className="capability-item">
              <h3>HD Granules</h3>
              <p>High-density polyethylene granules</p>
            </div>
          </div>
        </section>

        <section className="service-section">
          <h2>Environmental Impact</h2>
          <div className="impact-grid">
            <div className="impact-item">
              <h3>5,774 kWh</h3>
              <p>Tons of plastic waste saves</p>
            </div>
            <div className="impact-item">
              <h3>2600L+</h3>
              <p>Oil saves</p>
            </div>
            <div className="impact-item">
              <h3>23m³</h3>
              <p>Land space reduction</p>
            </div>
            <div className="impact-item">
              <h3>103 kJ</h3>
              <p>Energy saves</p>
            </div>
          </div>
        </section>

        <section className="service-section">
          <h2>EPR Registration Services</h2>
          <p>
            We provide comprehensive EPR (Extended Producer Responsibility)
            registration services for plastic waste management. Our team ensures
            compliance with all regulatory requirements and helps businesses
            meet their environmental obligations.
          </p>
          <div className="epr-buttons">
            <button
              className="btn btn-primary"
              onClick={() => onEPRClick("plastic")}
            >
              EPR Registration for Plastic Waste
            </button>
          </div>
        </section>

        <section className="service-section">
          <h2>Contact Us</h2>
          <p>For plastic waste management services, contact us:</p>
          <div className="contact-info">
            <p>
              <strong>Phone:</strong> +91 079 27500465
            </p>
            <p>
              <strong>Email:</strong> office@ecoliwaste.com
            </p>
            <p>
              <strong>Address:</strong> 203, Trade Square, Opp. Torrent Power
              House, Sabarmati, Ahmedabad 380005, India
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default PlasticWasteManagement;
