import React from "react";

function Footer() {
  return (
    <footer className="footer-section">
      <div className="footer-container">

        <div className="footer-about">
          <h2>Jeelani Marine</h2>
          <p className="footer-tagline">
            REAL FOOD FOR REAL PEOPLE
          </p>

          <p>
            Delivering quality seafood through responsible
            sourcing, careful processing and reliable service.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="#">Home</a>
          <a href="#about">About Us</a>
          <a href="#products">Our Products</a>
          <a href="#articles">Latest Articles</a>
          <a href="#contact">Contact Us</a>
        </div>

        <div className="footer-contact">
          <h3>Get In Touch</h3>
          <p>Have a question or business enquiry?</p>
          <a href="#contact">Connect With Our Team →</a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 Jeelani Marine. All Rights Reserved.</p>
        <p>Quality • Trust • Excellence</p>
      </div>
    </footer>
  );
}

export default Footer;