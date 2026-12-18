
import React from "react";

function Navbar() {
  const menuItems = [
  { name: "Home", link: "#home" },
  { name: "About Us", link: "#about" },
  { name: "Products", link: "#products" },
  { name: "Purpose", link: "#purpose" },
  { name: "Blogs", link: "#articles" },
  { name: "Testimonials", link: "#testimonial" },
  { name: "Contact Us", link: "#contact" }
];

  return (
    <nav className="navbar navbar-expand-lg navbar-dark main-navbar">
      <div className="container-fluid px-lg-4">

        {/* Brand Name */}
        <a className="navbar-brand" href="#">
          <h2>Jeelani Marine</h2>
          <small>REAL FOOD FOR REAL PEOPLE</small>
        </a>

        {/* Mobile Menu Button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarMenu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navigation Links */}
        <div className="collapse navbar-collapse" id="navbarMenu">
          <ul className="navbar-nav mx-auto">

            {menuItems.map((item) => (
            <li className="nav-item" key={item.name}>
            <a className="nav-link" href={item.link}>
            {item.name}
            </a>
           </li>
            ))}

          </ul>

          {/* Social Icons */}
          <div className="social-links">
            <span>f</span>
            <span>in</span>
            <span>▶</span>
            <span>◎</span>
          </div>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;
