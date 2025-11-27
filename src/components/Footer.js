import React from "react";
import "./Footer.css";

const Footer = ({ onContactClick, onPickupClick }) => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <div className="logo-icon">
                <span className="globe">🌍</span>
              </div>
              <span className="logo-text">E-Coli-Logo-footer</span>
            </div>
            <p>
              Company instigated in the year 2002 with a novel idea of
              environment conservation through recycling.
            </p>
          </div>

          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul>
              <li>
                <a href="#about">About Us</a>
              </li>
              <li>
                <a href="#aecp">AECP</a>
              </li>
              <li>
                <a href="#solid-waste">Solid Waste Management</a>
              </li>
              <li>
                <a href="#gallery">Gallery</a>
              </li>
              <li>
                <a href="#blogs">Blogs</a>
              </li>
              <li>
                <a href="#contact" onClick={onContactClick}>
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Help Line Numbers</h3>
            <ul>
              <li>Toll Free No.: 18008331090</li>
              <li>BMW : +91 9825494049</li>
              <li>E-Waste : +91 7046469000</li>
              <li>Plastic Waste : +91 7046464000</li>
              <li>Landline : +91 079 27500465</li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>E-Coli Waste Management</h3>
            <div className="contact-info">
              <div className="contact-item">
                <span className="icon">📍</span>
                <p>
                  203, Trade Square, Opp. Torrent Power House, Sabarmati,
                  Ahmedabad 380005, India.
                </p>
              </div>
              <div className="contact-item">
                <span className="icon">📞</span>
                <p>office@ecoliwaste.com</p>
              </div>
              <div className="contact-item">
                <span className="icon">✉️</span>
                <p>info@ecoliwaste.com</p>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© Copyright , All rights reserved E-COLI WASTE</p>
          <p>Made With ❤️ By Pixielit Studios</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

