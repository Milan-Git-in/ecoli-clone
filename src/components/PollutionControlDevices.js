import React from "react";
import "./ServicePage.css";

const PollutionControlDevices = () => {
  return (
    <div className="service-page">
      <div className="service-hero">
        <div className="service-hero-content">
          <h1>Pollution Control Devices</h1>
          <p>
            Engimech is a sister firm of E-Coli who is one of the most prominent
            manufacturing of air & water pollution control devices.
          </p>
        </div>
      </div>

      <div className="container">
        <section className="service-section">
          <h2>About Engimech</h2>
          <p>
            Engimech is a sister firm of E-Coli who is one of the most prominent
            manufacturing of air & water pollution control devices. We also
            provide modified equipment based on requirement with economical
            solutions for pollution control.
          </p>
          <p>
            With years of experience in environmental engineering, we specialize
            in designing and manufacturing advanced pollution control systems
            that meet international standards and regulatory requirements.
          </p>
        </section>

        <section className="service-section">
          <h2>Our Product Range</h2>
          <div className="product-grid">
            <div className="product-item">
              <div className="product-icon">🌬️</div>
              <h3>Air Pollution Control</h3>
              <ul>
                <li>Dust Collectors</li>
                <li>Scrubbers</li>
                <li>Electrostatic Precipitators</li>
                <li>Bag Filters</li>
                <li>Cyclone Separators</li>
              </ul>
            </div>
            <div className="product-item">
              <div className="product-icon">💧</div>
              <h3>Water Pollution Control</h3>
              <ul>
                <li>Water Treatment Systems</li>
                <li>Effluent Treatment Plants</li>
                <li>Reverse Osmosis Systems</li>
                <li>Activated Carbon Filters</li>
                <li>Chemical Dosing Systems</li>
              </ul>
            </div>
            <div className="product-item">
              <div className="product-icon">🌡️</div>
              <h3>Monitoring Systems</h3>
              <ul>
                <li>Air Quality Monitors</li>
                <li>Water Quality Analyzers</li>
                <li>Emission Monitoring</li>
                <li>Data Logging Systems</li>
                <li>Real-time Monitoring</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="service-section">
          <h2>Custom Solutions</h2>
          <p>
            We provide modified equipment based on requirement with economical
            solutions for pollution control. Our engineering team works closely
            with clients to:
          </p>
          <ul className="solution-list">
            <li>Analyze specific pollution control needs</li>
            <li>Design customized solutions</li>
            <li>Optimize system performance</li>
            <li>Ensure cost-effectiveness</li>
            <li>Provide ongoing support and maintenance</li>
          </ul>
        </section>

        <section className="service-section">
          <h2>Industries We Serve</h2>
          <div className="industries-grid">
            <div className="industry-item">
              <h3>Manufacturing</h3>
              <p>Textile, Chemical, Pharmaceutical, Food Processing</p>
            </div>
            <div className="industry-item">
              <h3>Power Generation</h3>
              <p>Thermal Power Plants, Renewable Energy</p>
            </div>
            <div className="industry-item">
              <h3>Mining & Metals</h3>
              <p>Steel Plants, Mining Operations</p>
            </div>
            <div className="industry-item">
              <h3>Automotive</h3>
              <p>Paint Shops, Manufacturing Units</p>
            </div>
          </div>
        </section>

        <section className="service-section">
          <h2>Why Choose Engimech?</h2>
          <div className="features-grid">
            <div className="feature-item">
              <h3>Experience</h3>
              <p>Decades of experience in pollution control</p>
            </div>
            <div className="feature-item">
              <h3>Technology</h3>
              <p>Latest technology and innovation</p>
            </div>
            <div className="feature-item">
              <h3>Customization</h3>
              <p>Tailored solutions for specific needs</p>
            </div>
            <div className="feature-item">
              <h3>Support</h3>
              <p>24/7 technical support and maintenance</p>
            </div>
          </div>
        </section>

        <section className="service-section">
          <h2>Contact Us</h2>
          <p>For pollution control device solutions, contact us:</p>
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

export default PollutionControlDevices;

