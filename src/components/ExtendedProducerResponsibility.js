import React from "react";
import "./ServicePage.css";

const ExtendedProducerResponsibility = ({ onEPRClick }) => {
  return (
    <div className="service-page">
      <div className="service-hero">
        <div className="service-hero-content">
          <h1>Extended Producer Responsibility</h1>
          <p>
            E-Coli Waste Management provides comprehensive EPR services to help
            businesses comply with environmental regulations and meet their
            extended producer responsibility obligations.
          </p>
        </div>
      </div>

      <div className="container">
        <section className="service-section">
          <h2>What is EPR?</h2>
          <p>
            Extended Producer Responsibility (EPR) is a policy approach that
            makes producers responsible for the entire lifecycle of their
            products, including post-consumer waste management. This includes
            collection, recycling, and proper disposal of products at the end of
            their useful life.
          </p>
          <p>
            EPR regulations require producers, importers, and brand owners to
            take responsibility for the environmental impact of their products
            and ensure proper waste management through authorized recyclers.
          </p>
        </section>

        <section className="service-section">
          <h2>EPR Registration Services</h2>
          <div className="services-grid">
            <div className="service-item">
              <h3>E-Waste EPR</h3>
              <p>
                Comprehensive EPR registration services for electronic waste
                management, ensuring compliance with E-Waste Management Rules.
              </p>
            </div>
            <div className="service-item">
              <h3>Plastic Waste EPR</h3>
              <p>
                EPR registration for plastic waste management, helping
                businesses meet their plastic waste collection and recycling
                targets.
              </p>
            </div>
          </div>
        </section>

        <section className="service-section">
          <h2>Who Needs EPR Registration?</h2>
          <div className="requirements-grid">
            <div className="requirement-item">
              <h3>Producers</h3>
              <p>Manufacturers of electronic and plastic products</p>
            </div>
            <div className="requirement-item">
              <h3>Brand Owners</h3>
              <p>Companies that sell products under their brand name</p>
            </div>
            <div className="requirement-item">
              <h3>Importers</h3>
              <p>Companies importing electronic and plastic products</p>
            </div>
            <div className="requirement-item">
              <h3>Manufacturers</h3>
              <p>Entities involved in product manufacturing</p>
            </div>
          </div>
        </section>

        <section className="service-section">
          <h2>Our EPR Services</h2>
          <ul className="services-list">
            <li>EPR registration and compliance</li>
            <li>Waste collection and transportation</li>
            <li>Recycling and processing</li>
            <li>Documentation and reporting</li>
            <li>Audit support and guidance</li>
            <li>Regulatory compliance assistance</li>
          </ul>
        </section>

        <section className="service-section">
          <h2>EPR Compliance Process</h2>
          <div className="process-grid">
            <div className="process-item">
              <h3>Assessment</h3>
              <p>Evaluate your waste generation and compliance requirements</p>
            </div>
            <div className="process-item">
              <h3>Registration</h3>
              <p>Complete EPR registration with relevant authorities</p>
            </div>
            <div className="process-item">
              <h3>Implementation</h3>
              <p>Set up collection and recycling infrastructure</p>
            </div>
            <div className="process-item">
              <h3>Monitoring</h3>
              <p>Track progress and maintain compliance records</p>
            </div>
          </div>
        </section>

        <section className="service-section">
          <h2>Benefits of EPR Compliance</h2>
          <div className="benefits-grid">
            <div className="benefit-item">
              <h3>Legal Compliance</h3>
              <p>Avoid penalties and legal issues</p>
            </div>
            <div className="benefit-item">
              <h3>Environmental Impact</h3>
              <p>Reduce environmental footprint</p>
            </div>
            <div className="benefit-item">
              <h3>Brand Reputation</h3>
              <p>Enhance corporate social responsibility</p>
            </div>
            <div className="benefit-item">
              <h3>Cost Savings</h3>
              <p>Optimize waste management costs</p>
            </div>
          </div>
        </section>

        <section className="service-section">
          <h2>EPR Registration</h2>
          <p>
            Get started with EPR registration for your business. Our expert team
            will guide you through the entire process and ensure compliance with
            all regulatory requirements.
          </p>
          <div className="epr-buttons">
            <button
              className="btn btn-primary"
              onClick={() => onEPRClick("ewaste")}
            >
              EPR Registration for E-Waste
            </button>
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
          <p>For EPR registration and compliance services, contact us:</p>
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

export default ExtendedProducerResponsibility;
