
import React from "react";
import Navbar from './Navbar.jsx';
import './style.css';
import Hero from './Hero.jsx';
import Product from './Product.jsx';
import About from './About.jsx';
import Articles from './Articles.jsx';
import Testimonials from './Testimonials.jsx';
import PartnerSection from './PartnerSection.jsx';
import Purpose from './Purpose.jsx';
import Footer from './Footer.jsx';
function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Product />
      <About />
      <Purpose/>
      <Articles/>
      <Testimonials/>
      <PartnerSection/>
      <Footer/>
    </>
  );
}

export default App;
