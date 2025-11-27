import React from "react";
import "./ServicePage.css";

const AMCAuthorisedEWasteRecycler = () => {
  return (
    <div className="service-page">
      <div className="service-hero">
        <div className="service-hero-content">
          <h1>AMC Authorised E-Waste Recycler</h1>
          <p>
            E-Coli is an authorized E-Waste recycler with AMC (Annual
            Maintenance Contract) capabilities for comprehensive electronic
            waste management.
          </p>
        </div>
      </div>

      <div className="container">
        <section className="service-section">
          <h2>About AMC E-Waste Recycling</h2>
          <p>
            As an AMC (Annual Maintenance Contract) authorized E-Waste recycler,
            E-Coli provides comprehensive electronic waste management services
            to organizations on a contractual basis. This ensures regular,
            systematic, and compliant disposal of electronic waste throughout
            the year.
          </p>
          <p>
            Our AMC services are designed to provide hassle-free,
            cost-effective, and environmentally responsible E-Waste management
            solutions.
          </p>
        </section>

        <section className="service-section">
          <h2>AMC Services Offered</h2>
          <div className="amc-services-grid">
            <div className="amc-service-item">
              <div className="service-icon">📅</div>
              <h3>Regular Collection</h3>
              <p>
                Scheduled collection of E-Waste from your premises at regular
                intervals
              </p>
            </div>
            <div className="amc-service-item">
              <div className="service-icon">📋</div>
              <h3>Documentation</h3>
              <p>
                Complete documentation and compliance reporting for all
                collections
              </p>
            </div>
            <div className="amc-service-item">
              <div className="service-icon">♻️</div>
              <h3>Recycling</h3>
              <p>Environmentally sound recycling of all collected E-Waste</p>
            </div>
            <div className="amc-service-item">
              <div className="service-icon">📊</div>
              <h3>Reporting</h3>
              <p>
                Detailed reports on waste quantities and environmental impact
              </p>
            </div>
          </div>
        </section>

        <section className="service-section">
          <h2>AMC Contract Benefits</h2>
          <div className="benefits-grid">
            <div className="benefit-item">
              <h3>Cost Effective</h3>
              <p>Predictable costs with no hidden charges</p>
            </div>
            <div className="benefit-item">
              <h3>Compliance</h3>
              <p>Ensures regulatory compliance throughout the year</p>
            </div>
            <div className="benefit-item">
              <h3>Convenience</h3>
              <p>Hassle-free service with scheduled pickups</p>
            </div>
            <div className="benefit-item">
              <h3>Transparency</h3>
              <p>Complete transparency in waste handling and disposal</p>
            </div>
          </div>
        </section>

        <section className="service-section">
          <h2>AMC Contract Types</h2>
          <div className="contract-types-grid">
            <div className="contract-type-item">
              <h3>Basic AMC</h3>
              <ul>
                <li>Quarterly E-Waste collection</li>
                <li>Basic documentation</li>
                <li>Standard recycling</li>
                <li>Email reporting</li>
              </ul>
            </div>
            <div className="contract-type-item">
              <h3>Standard AMC</h3>
              <ul>
                <li>Monthly E-Waste collection</li>
                <li>Complete documentation</li>
                <li>Advanced recycling</li>
                <li>Detailed reporting</li>
              </ul>
            </div>
            <div className="contract-type-item">
              <h3>Premium AMC</h3>
              <ul>
                <li>On-demand collection</li>
                <li>Priority service</li>
                <li>Data destruction</li>
                <li>Comprehensive reporting</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="service-section">
          <h2>E-Waste Categories Covered</h2>
          <div className="categories-grid">
            <div className="category-item">
              <h3>IT Equipment</h3>
              <p>Computers, laptops, servers, networking equipment</p>
            </div>
            <div className="category-item">
              <h3>Office Equipment</h3>
              <p>Printers, scanners, copiers, fax machines</p>
            </div>
            <div className="category-item">
              <h3>Consumer Electronics</h3>
              <p>Mobile phones, tablets, TVs, audio equipment</p>
            </div>
            <div className="category-item">
              <h3>Industrial Equipment</h3>
              <p>Control systems, automation equipment</p>
            </div>
          </div>
        </section>

        <section className="service-section">
          <h2>AMC Process</h2>
          <div className="amc-process">
            <div className="process-step">
              <h3>Assessment</h3>
              <p>Evaluate your E-Waste generation and requirements</p>
            </div>
            <div className="process-step">
              <h3>Contract</h3>
              <p>Sign AMC agreement with defined terms and conditions</p>
            </div>
            <div className="process-step">
              <h3>Implementation</h3>
              <p>Start regular collection and recycling services</p>
            </div>
            <div className="process-step">
              <h3>Monitoring</h3>
              <p>Continuous monitoring and reporting</p>
            </div>
          </div>
        </section>

        <section className="service-section">
          <h2>Why Choose E-Coli AMC?</h2>
          <ul className="advantages-list">
            <li>Authorized recycler with proper licenses</li>
            <li>20+ years of experience in E-Waste management</li>
            <li>State-of-the-art recycling facility</li>
            <li>Compliance with all environmental regulations</li>
            <li>Transparent and accountable service</li>
            <li>Competitive pricing and flexible contracts</li>
          </ul>
        </section>

        <section className="service-section">
          <h2>Contact Us</h2>
          <p>For AMC E-Waste recycling services, contact us:</p>
          <div className="contact-info">
            <p>
              <strong>Phone:</strong> +91 7046469000
            </p>
            <p>
              <strong>Email:</strong> info@ecoliwaste.com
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

export default AMCAuthorisedEWasteRecycler;

