
import React from "react";
import Navbar from "./components/Navbar";
import "./style.css";
import Hero from "./components/Hero";
import Product from "./components/Product";
import About from "./components/About";
import Articles from "./components/Articles";
import Testimonials from "./components/Testimonials";
import PartnerSection from "./components/PartnerSection";
import Purpose from "./components/Purpose";
import Footer from "./components/Footer";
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
