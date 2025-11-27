import React from "react";
import "./Services.css";

const Services = () => {
  const facts = [
    {
      icon: "♻️",
      title: "What is Waste Management?",
      description:
        "Human activity which generates unwanted or unusable items are called waste, managing such substance with smarter approach is called waste management.",
    },
    {
      icon: "🌱",
      title: "Why We Recycle?",
      description:
        "E-Coli not only think out of box but it also thinks out of trash box, that is the reason we recycle, it reduces amount of waste sent to landfill as well as conserve natural resources & reduces mining need.",
    },
    {
      icon: "🌍",
      title: "Benefits of Recycling.",
      description:
        "Recycling not only reduces burden over land fills but it also reduces exploitation of Earth for human need by providing same valuables through recycling.",
    },
  ];

  const services = [
    {
      title: "E-Waste Management",
      description:
        "E-Coli is the first company of E-Waste recycling in Gujarat who signed MOU in vibrant Gujarat in 2009, before E-Waste rules introduced by government for E-Waste recycling plant & latter signed MOU in vibrant Gujarat in 2015,2017 for plant expansion.",
      image:
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    },
    {
      title: "Plastic Waste Management",
      description:
        "E-Coli has GPCB License and PWM License to recycle the plastic scrap since 2018. E-Coli is legally and technically able to recycle 500 Mt/Month of plastic scrap.",
      image:
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    },
    {
      title: "Bio Medical Waste Management",
      description:
        "E-Coli Waste Management is the market leader to provide services related to Biomedical Waste collection transportation & final disposal with latest systems such as rotary incineration system and biggest dry scrubbing system of Gujarat.",
      image:
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    },
    {
      title: "Pollution Control Devices",
      description:
        "Engimech is a sister firm of E-Coli who is one of the most prominent manufacturing of air & water pollution control devices. We also provide modified equipment based on requirement with economical solutions for pollution control.",
      image:
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    },
  ];

  return (
    <section className="services" id="services">
      <div className="container">
        <div className="facts-section">
          <h2>Our Facts</h2>
          <div className="facts-grid">
            {facts.map((fact, index) => (
              <div key={index} className="fact-card">
                <div className="fact-icon">{fact.icon}</div>
                <h3>{fact.title}</h3>
                <p>{fact.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="services-section">
          <h2>Our Services</h2>
          <div className="services-grid">
            {services.map((service, index) => (
              <div key={index} className="service-card">
                <div className="service-image">
                  <img src={service.image} alt={service.title} />
                </div>
                <div className="service-content">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <button className="read-more-btn">Read More</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;

