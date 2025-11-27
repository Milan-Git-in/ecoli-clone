import React from "react";
import "./Impact.css";

const Impact = () => {
  const impactStats = [
    {
      amount: "6500 kg",
      description:
        "Bio-medical waste treatment every day for betterment of human life.",
      company: "E-Coli-Waste-Management-Pvt.-Ltd",
    },
    {
      amount: "2500 kg",
      description:
        "Metal recovery every day from E-Waste to reduce burden over metal mining.",
      company: "E-Coli-Waste-Management-Pvt.-Ltd",
    },
    {
      amount: "5000 kg",
      description:
        "Plastic waste recycle every day to prevent earth crust lamination.",
      company: "E-Coli-Waste-Management-Pvt.-Ltd",
    },
  ];

  return (
    <section className="impact" id="impact">
      <div className="container">
        <h2>Our Impact</h2>
        <div className="impact-grid">
          {impactStats.map((stat, index) => (
            <div key={index} className="impact-card">
              <div className="impact-amount">{stat.amount}</div>
              <p className="impact-description">{stat.description}</p>
              <div className="impact-company">{stat.company}</div>
            </div>
          ))}
        </div>

        <div className="impact-report">
          <h3>Circular Impact Report 2021</h3>
        </div>
      </div>
    </section>
  );
};

export default Impact;

