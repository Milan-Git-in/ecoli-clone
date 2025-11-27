import React from "react";
import "./ServicePage.css";

const BioMedicalWasteManagement = () => {
  return (
    <div className="service-page">
      <div className="service-hero">
        <div className="service-hero-content">
          <h1>Bio Medical Waste Management</h1>
          <p>
            E-Coli Waste Management is the market leader to provide services
            related to Biomedical Waste collection transportation & final
            disposal.
          </p>
        </div>
      </div>

      <div className="container">
        <section className="service-section">
          <h2>About Our BMW Services</h2>
          <p>
            E-Coli Waste Management is the market leader to provide services
            related to Biomedical Waste collection transportation & final
            disposal with latest systems such as rotary incineration system and
            biggest dry scrubbing system of Gujarat.
          </p>
          <p>
            We specialize in safe and compliant handling of biomedical waste
            from healthcare facilities, ensuring protection of public health and
            environment.
          </p>
        </section>

        <section className="service-section">
          <h2>Our BMW Process</h2>
          <div className="process-grid">
            <div className="process-item">
              <div className="process-icon">🏥</div>
              <h3>Collection</h3>
              <p>
                Safe collection of biomedical waste from healthcare facilities
                using specialized containers and vehicles. We ensure proper
                segregation at source.
              </p>
            </div>
            <div className="process-item">
              <div className="process-icon">🚛</div>
              <h3>Transportation</h3>
              <p>
                Secure transportation using dedicated vehicles with proper
                labeling and tracking systems. All vehicles comply with BMW
                rules.
              </p>
            </div>
            <div className="process-item">
              <div className="process-icon">🔥</div>
              <h3>Treatment</h3>
              <p>
                Advanced treatment using rotary incineration system and dry
                scrubbing technology. We ensure complete destruction of
                pathogens.
              </p>
            </div>
            <div className="process-item">
              <div className="process-icon">📋</div>
              <h3>Documentation</h3>
              <p>
                Complete documentation and reporting as per BMW rules. We
                provide detailed waste manifests and compliance reports.
              </p>
            </div>
          </div>
        </section>

        <section className="service-section">
          <h2>Types of BMW We Handle</h2>
          <div className="waste-types-grid">
            <div className="waste-type-item">
              <h3>Infectious Waste</h3>
              <p>Blood, body fluids, cultures, pathological waste</p>
            </div>
            <div className="waste-type-item">
              <h3>Sharps</h3>
              <p>Needles, syringes, scalpels, broken glass</p>
            </div>
            <div className="waste-type-item">
              <h3>Chemical Waste</h3>
              <p>Laboratory chemicals, expired medicines</p>
            </div>
            <div className="waste-type-item">
              <h3>Radioactive Waste</h3>
              <p>Radioactive materials from medical procedures</p>
            </div>
          </div>
        </section>

        <section className="service-section">
          <h2>Our Technology</h2>
          <div className="technology-grid">
            <div className="tech-item">
              <h3>Rotary Incineration</h3>
              <p>
                Latest rotary incineration system for complete waste destruction
              </p>
            </div>
            <div className="tech-item">
              <h3>Dry Scrubbing</h3>
              <p>
                Biggest dry scrubbing system in Gujarat for emission control
              </p>
            </div>
            <div className="tech-item">
              <h3>Monitoring</h3>
              <p>Continuous emission monitoring and control systems</p>
            </div>
            <div className="tech-item">
              <h3>Automation</h3>
              <p>Automated systems for safe and efficient operations</p>
            </div>
          </div>
        </section>

        <section className="service-section">
          <h2>Compliance & Certifications</h2>
          <ul className="compliance-list">
            <li>BMW Rules 2016 compliance</li>
            <li>GPCB authorization</li>
            <li>ISO 14001 certification</li>
            <li>OHSAS 18001 certification</li>
            <li>Regular audits and inspections</li>
          </ul>
        </section>

        <section className="service-section">
          <h2>Healthcare Facilities We Serve</h2>
          <div className="facilities-grid">
            <div className="facility-item">
              <h3>Hospitals</h3>
              <p>Multi-specialty, General, Private hospitals</p>
            </div>
            <div className="facility-item">
              <h3>Clinics</h3>
              <p>Medical, Dental, Diagnostic clinics</p>
            </div>
            <div className="facility-item">
              <h3>Laboratories</h3>
              <p>Pathology, Research, Testing labs</p>
            </div>
            <div className="facility-item">
              <h3>Nursing Homes</h3>
              <p>Private nursing homes and care facilities</p>
            </div>
          </div>
        </section>

        <section className="service-section">
          <h2>Contact Us</h2>
          <p>For biomedical waste management services, contact us:</p>
          <div className="contact-info">
            <p>
              <strong>BMW Helpline:</strong> +91 9825494049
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

export default BioMedicalWasteManagement;

