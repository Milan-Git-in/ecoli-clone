import React, { useState } from "react";
import "./Header.css";

const Header = ({ onContactClick, onPickupClick, onNavigate }) => {
  const [showServicesDropdown, setShowServicesDropdown] = useState(false);

  const services = [
    {
      name: "E-Waste Management",
      path: "/e-waste-management",
    },
    {
      name: "Plastic Waste Management",
      path: "/plastic-waste-management",
    },
    {
      name: "Pollution Control Devices",
      path: "/pollution-control-devices",
    },
    {
      name: "Bio Medical Waste Management",
      path: "/bio-medical-waste-management",
    },
    {
      name: "Extended Producer Responsibility",
      path: "/extended-producer-responsibility",
    },
    {
      name: "AMC Authorised E-Waste Recycler",
      path: "/amc-authorised-e-waste-recycler",
    },
    {
      name: "Solid Waste Management",
      path: "/solid-waste-management",
    },
    {
      name: "Others",
      path: "/others",
    },
  ];

  const handleServiceClick = (path) => {
    if (onNavigate) {
      onNavigate(path);
    } else {
      // Fallback to window.location
      window.location.href = path;
    }
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <div className="logo-icon">
            <span className="globe">🌍</span>
          </div>
          <span className="logo-text">e coli waste management pvt.ltd.</span>
        </div>

        <nav className="nav">
          <ul className="nav-list">
            <li>
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  handleServiceClick("/");
                }}
              >
                Home
              </a>
            </li>
            <li>
              <a href="#about">About Us</a>
            </li>
            <li
              className="services-dropdown"
              onMouseEnter={() => setShowServicesDropdown(true)}
              onMouseLeave={() => setShowServicesDropdown(false)}
            >
              <a href="#services">Services</a>
              {showServicesDropdown && (
                <div className="dropdown-menu">
                  {services.map((service, index) => (
                    <a
                      key={index}
                      href={service.path}
                      onClick={(e) => {
                        e.preventDefault();
                        handleServiceClick(service.path);
                      }}
                    >
                      {service.name}
                    </a>
                  ))}
                </div>
              )}
            </li>
            <li>
              <a href="#events">Events</a>
            </li>
            <li>
              <a href="#gallery">Gallery</a>
            </li>
            <li>
              <a
                href="/blog"
                onClick={(e) => {
                  e.preventDefault();
                  handleServiceClick("/blog");
                }}
              >
                Blogs
              </a>
            </li>
            <li>
              <a
                href="/careers"
                onClick={(e) => {
                  e.preventDefault();
                  handleServiceClick("/careers");
                }}
              >
                Careers
              </a>
            </li>
          </ul>
        </nav>

        <div className="header-actions">
          <button className="btn btn-outline" onClick={onContactClick}>
            Contact Us
          </button>
          <button className="btn btn-outline" onClick={onPickupClick}>
            E-Waste Pick Up
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
