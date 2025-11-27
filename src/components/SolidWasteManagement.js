import React from "react";
import "./ServicePage.css";

const SolidWasteManagement = () => {
  return (
    <div className="service-page">
      <div className="service-hero">
        <div className="service-hero-content">
          <h1>Solid Waste Management</h1>
          <p>
            Comprehensive solid waste management solutions for municipalities,
            industries, and commercial establishments.
          </p>
        </div>
      </div>

      <div className="container">
        <section className="service-section">
          <h2>About Solid Waste Management</h2>
          <p>
            E-Coli provides comprehensive solid waste management services
            including collection, transportation, treatment, and disposal of
            various types of solid waste. Our services are designed to ensure
            environmental compliance and sustainable waste management practices.
          </p>
          <p>
            We work with municipalities, industries, and commercial
            establishments to develop efficient waste management systems that
            reduce environmental impact and promote resource recovery.
          </p>
        </section>

        <section className="service-section">
          <h2>Our Solid Waste Management Services</h2>
          <div className="services-grid">
            <div className="service-item">
              <div className="service-icon">🗑️</div>
              <h3>Waste Collection</h3>
              <p>
                Systematic collection of solid waste from various sources using
                modern equipment and vehicles
              </p>
            </div>
            <div className="service-item">
              <div className="service-icon">🚛</div>
              <h3>Transportation</h3>
              <p>
                Efficient transportation of waste to treatment facilities using
                specialized vehicles
              </p>
            </div>
            <div className="service-item">
              <div className="service-icon">🔍</div>
              <h3>Segregation</h3>
              <p>
                Proper segregation of waste into different categories for
                effective processing
              </p>
            </div>
            <div className="service-item">
              <div className="service-icon">♻️</div>
              <h3>Recycling</h3>
              <p>
                Recovery and recycling of valuable materials from waste streams
              </p>
            </div>
          </div>
        </section>

        <section className="service-section">
          <h2>Types of Solid Waste We Handle</h2>
          <div className="waste-types-grid">
            <div className="waste-type-item">
              <h3>Municipal Solid Waste</h3>
              <p>Household waste, commercial waste, street sweepings</p>
            </div>
            <div className="waste-type-item">
              <h3>Industrial Waste</h3>
              <p>
                Manufacturing waste, construction debris, industrial by-products
              </p>
            </div>
            <div className="waste-type-item">
              <h3>Biodegradable Waste</h3>
              <p>Food waste, garden waste, organic materials</p>
            </div>
            <div className="waste-type-item">
              <h3>Non-Biodegradable Waste</h3>
              <p>Plastics, metals, glass, ceramics</p>
            </div>
          </div>
        </section>

        <section className="service-section">
          <h2>Waste Treatment Methods</h2>
          <div className="treatment-methods-grid">
            <div className="method-item">
              <h3>Composting</h3>
              <p>
                Organic waste conversion into nutrient-rich compost for
                agricultural use
              </p>
            </div>
            <div className="method-item">
              <h3>Incineration</h3>
              <p>
                Thermal treatment of waste with energy recovery and emission
                control
              </p>
            </div>
            <div className="method-item">
              <h3>Landfill Management</h3>
              <p>
                Scientific landfill design and operation with environmental
                protection
              </p>
            </div>
            <div className="method-item">
              <h3>Material Recovery</h3>
              <p>
                Extraction and processing of recyclable materials from waste
              </p>
            </div>
          </div>
        </section>

        <section className="service-section">
          <h2>Our Approach</h2>
          <div className="approach-grid">
            <div className="approach-item">
              <h3>Reduce</h3>
              <p>
                Minimize waste generation through source reduction strategies
              </p>
            </div>
            <div className="approach-item">
              <h3>Reuse</h3>
              <p>Maximize reuse of materials and products</p>
            </div>
            <div className="approach-item">
              <h3>Recycle</h3>
              <p>Recover and process materials for new product manufacturing</p>
            </div>
            <div className="approach-item">
              <h3>Recover</h3>
              <p>Extract energy and other valuable resources from waste</p>
            </div>
          </div>
        </section>

        <section className="service-section">
          <h2>Technology & Infrastructure</h2>
          <ul className="infrastructure-list">
            <li>Modern waste collection vehicles and equipment</li>
            <li>Automated sorting and segregation systems</li>
            <li>Advanced composting facilities</li>
            <li>Emission-controlled incineration units</li>
            <li>Scientific landfill sites</li>
            <li>Material recovery facilities</li>
          </ul>
        </section>

        <section className="service-section">
          <h2>Environmental Benefits</h2>
          <div className="benefits-grid">
            <div className="benefit-item">
              <h3>Pollution Reduction</h3>
              <p>Minimize air, water, and soil pollution</p>
            </div>
            <div className="benefit-item">
              <h3>Resource Conservation</h3>
              <p>Preserve natural resources through recycling</p>
            </div>
            <div className="benefit-item">
              <h3>Energy Recovery</h3>
              <p>Generate energy from waste processing</p>
            </div>
            <div className="benefit-item">
              <h3>Climate Protection</h3>
              <p>Reduce greenhouse gas emissions</p>
            </div>
          </div>
        </section>

        <section className="service-section">
          <h2>Compliance & Certifications</h2>
          <ul className="compliance-list">
            <li>SWM Rules 2016 compliance</li>
            <li>GPCB authorization</li>
            <li>ISO 14001 certification</li>
            <li>Municipal corporation approvals</li>
            <li>Regular environmental audits</li>
          </ul>
        </section>

        <section className="service-section">
          <h2>Contact Us</h2>
          <p>For solid waste management services, contact us:</p>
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

export default SolidWasteManagement;

