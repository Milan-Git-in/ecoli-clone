import React from "react";
import "./ServicePage.css";

const EWasteManagement = ({ onEPRClick }) => {
  return (
    <div className="service-page">
      <div className="service-hero">
        <div className="service-hero-content">
          <h1>E-Waste Management</h1>
          <p>
            E-Coli Waste Management is a first company of Gujarat who had
            obtained E-Waste recycling licence and signed MOU with Gujarat
            government in Vibrant Gujarat.
          </p>
        </div>
      </div>

      <div className="container">
        <section className="service-section">
          <h2>E-Waste Recycler and PRO</h2>
          <p>
            E-Coli Waste Management is a first company of Gujarat who had
            obtained E-Waste recycling licence and signed MOU with Gujarat
            government in Vibrant Gujarat. E-Coli Waste Management had obtained
            all legal licences from Gujarat Pollution Control board and also
            from other statutory body. Also, E-Coli Waste Management has
            permission of 602.25 Mt/Month of E-Waste recycling and metal and
            precious metal recovery from E-Waste.
          </p>
          <p>
            As a PRO (Producer Responsible Organization) we E-Coli Waste
            Management taking responsibility of your E-Waste and help you to
            achieve EPR (Extended Producer Responsibility) goals.
          </p>
          <p>
            We E-Coli always believes that "Don't Mine Land for Metals, Do
            E-Waste mining".
          </p>
        </section>

        <section className="service-section">
          <h2>E-Know</h2>
          <div className="knowledge-grid">
            <div className="knowledge-item">
              <h3>E-Waste contains toxic substances</h3>
              <p>Lead, mercury, cadmium, and other hazardous materials</p>
            </div>
            <div className="knowledge-item">
              <h3>Improper disposal harms environment</h3>
              <p>Contaminates soil, water, and air</p>
            </div>
            <div className="knowledge-item">
              <h3>Recycling conserves resources</h3>
              <p>Recovers valuable metals and materials</p>
            </div>
            <div className="knowledge-item">
              <h3>Data security is crucial</h3>
              <p>Proper data destruction prevents breaches</p>
            </div>
            <div className="knowledge-item">
              <h3>Legal compliance required</h3>
              <p>EPR regulations mandate proper disposal</p>
            </div>
            <div className="knowledge-item">
              <h3>Economic benefits</h3>
              <p>Creates jobs and reduces costs</p>
            </div>
            <div className="knowledge-item">
              <h3>Health protection</h3>
              <p>Prevents exposure to toxic substances</p>
            </div>
            <div className="knowledge-item">
              <h3>Sustainable future</h3>
              <p>Reduces environmental impact</p>
            </div>
          </div>
        </section>

        <section className="service-section">
          <h2>E-Waste Recycling Process</h2>
          <p>
            At E-Coli Waste Management Pvt. Ltd. we follow absolutely the norms
            laid by Central Pollution Control Board Of India [CPCB] and Ministry
            of Environment and Forest [MoEF].
          </p>
          <p>
            E-Waste is collected from door to door in closed vans. The collected
            E-Waste is then sorted into functional and non-functional
            categories. Functional E-equipments are renovated and sold. If not
            functional they are dismantled and shredded into small sizes. The
            shredded portion is then differentiated on account of recyclable and
            reusable components like glass, ferrous elements, plastic etc. and
            hazardous components. Hazardous constituents are then extracted and
            are taken for systematic disposal.
          </p>
        </section>

        <section className="service-section">
          <h2>E-Waste Collection & Logistics</h2>
          <p>
            We have developed E-Waste Collection App for local Citizens as well
            as for industries for E-Waste related services.
          </p>
          <p>
            E-Waste is accumulated in specifically deployed closed vans which
            collect WEEE from door to door. Logistics are provided for easy
            collection of E-Waste from even far off places. This avoids
            accumulation of E-Waste in offices and homes which ultimately leads
            to the unauthorized dumping into the landfills. Our services are
            available 24×7 and we are just a phone call away from recycling your
            E-Waste.
          </p>
          <div className="contact-info">
            <p>
              <strong>Contact on:</strong> 18008331090
            </p>
          </div>
        </section>

        <section className="service-section">
          <h2>Our Eligibility for E-Waste Treatment</h2>
          <p>
            E-Coli Signed MOU with Government of Gujarat in Vibrant Summit for
            establishment of first ever E-Waste recycling plant of Gujarat
            region.
          </p>
          <p>
            E-Coli is complying all applicable rules for E-Waste recycling and
            obtained all legal licences from statutory body, as a pro E-Coli
            stands in front raw to take responsibility of your E-Waste and keen
            to serve you. Currently providing services to corporate¸ small
            entities and individuals which reduces the chance of E-Waste
            dumping.
          </p>
          <ul className="eligibility-list">
            <li>E-Waste Legal Licence</li>
            <li>E-Waste Vibrant MOU</li>
            <li>E-Waste Rules</li>
          </ul>
        </section>

        <section className="service-section">
          <h2>Data Security</h2>
          <p>
            When defunct electronic equipments are discarded, the security of
            the data embedded inside remains of paramount importance. With the
            rising cases of data infringement at high rates, the protection of
            the confidential files inside the equipment becomes more sensitive.
          </p>
          <p>
            At E-Coli Waste Management Pvt. Ltd. we take complete responsibility
            of disposing the entire encrusted data without any violation. We
            understand our accountability towards our clients and pledge to
            abide by the same.
          </p>
        </section>

        <section className="service-section">
          <h2>Data Destruction</h2>
          <p>
            E-Coli data destruction services helps clients get rid of this fear
            factor by availing E-Coli World Class Services of data deletion /
            degaussing / destruction, as per clients' needs and data security
            policies.
          </p>
          <p>
            Handing over of Data Devices like HDDs, Media tapes, Flash drives
            etc. is a major challenge for any organisation while going for
            disposal of IT equipment. These Data Devices are loaded with lots of
            confidential information of the company & its clients and personal /
            secret information of the staff etc. and hence it becomes very
            important that before handing over such devices, all the data are
            completely sanitized / destroyed.
          </p>
        </section>

        <section className="service-section">
          <h2>EPR Registration Services</h2>
          <p>
            We provide comprehensive EPR (Extended Producer Responsibility)
            registration services for E-Waste management. Our team ensures
            compliance with all regulatory requirements and helps businesses
            meet their environmental obligations.
          </p>
          <div className="epr-buttons">
            <button
              className="btn btn-primary"
              onClick={() => onEPRClick("ewaste")}
            >
              EPR Registration for E-Waste
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default EWasteManagement;
