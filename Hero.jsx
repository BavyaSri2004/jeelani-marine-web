
import React from "react";

function Hero() {
  return (
    <section className="hero-section" id="home">

      <video
        className="hero-video"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="https://images.unsplash.com/photo-1530053969600-caed2596d242?q=80&w=2000&utm_source=chatgpt.com"
      >
      
        <source
          src="https://res.cloudinary.com/xkwckien/video/upload/v1797610800/Fish_swimming_in_ocean_water_896a7dd8-ezremove.mp4"
          type="video/mp4"
        />
      </video>

      <div className="hero-overlay"></div>

      <div className="hero-content">
        <p className="hero-subtitle">
          WELCOME TO JEELANI MARINE
        </p>

        <h1>
         From Ocean
          <br />
         to Destination.
        </h1>

        <p className="hero-description">
          Delivering quality seafood with passion, care
          and commitment to excellence.
        </p>

        <a href="#products" className="hero-button">
          EXPLORE OUR PRODUCTS
        </a>
      </div>

      <div className="hero-scroll">
        SCROLL TO EXPLORE
      </div>

    </section>
  );
}

export default Hero;
