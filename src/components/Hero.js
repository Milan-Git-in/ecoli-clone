import React, { useState, useEffect } from "react";
import "./Hero.css";

const Hero = ({ onPickupClick }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "Mine E-Waste, Not Earth",
      description:
        "E-Coli always invest in betterment of Mother Earth, that's why able to provide technically smarter solutions for E-Waste.",
      image:
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "Don't Laminate Earth",
      description:
        "E-Coli don't need a handful of people doing zero waste perfectly but we need millions of people doing it imperfectly.",
      image:
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "Caution No Epidemic Ahead!",
      description:
        'E-Coli\'s vision is visible in title itself, as a leader in the bio medical treatment field we think that "Let the waste of sick not contaminate the lives of healthy".',
      image:
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section className="hero">
      <div className="hero-slider">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`hero-slide ${index === currentSlide ? "active" : ""}`}
            style={{
              backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url(${slide.image})`,
            }}
          >
            <div className="hero-content">
              <div className="hero-text">
                <h1 className="hero-title">{slide.title}</h1>
                <p className="hero-description">{slide.description}</p>
                <div className="hero-buttons">
                  <button className="btn btn-primary">Learn More</button>
                  <button className="btn btn-secondary" onClick={onPickupClick}>
                    Schedule a Free E-Waste Pick Up
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="hero-dots">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`dot ${index === currentSlide ? "active" : ""}`}
            onClick={() => setCurrentSlide(index)}
          />
        ))}
      </div>

      <div className="waste-types">
        <div className="waste-type">
          <div className="waste-icon">🔌</div>
          <span>Electronic Waste</span>
        </div>
        <div className="waste-type">
          <div className="waste-icon">🥤</div>
          <span>Plastic Waste</span>
        </div>
        <div className="waste-type">
          <div className="waste-icon">🏥</div>
          <span>Bio-Medical Waste</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;

