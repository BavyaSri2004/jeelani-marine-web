
import React from "react";

function About() {
  return (
    <section className="about-section" id="about">

      <div className="about-image">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="https://images.takeshape.io/7465c8e0-a04f-4f71-94aa-32fa025950f5/dev/b1a22454-61ad-4871-b46f-52a8271c3655/Vessel%20at%20Sea%20-%20Copyright%20Free%20Image.jpg?utm_source=chatgpt.com"
        >
          <source
            src="https://res.cloudinary.com/xkwckien/video/upload/v1797609112/Fresh_seafood_on_crushed_ice_bb83bce7.mp4"
            type="video/mp4"
          />
        </video>
      </div>

      <div className="about-content">
        <p className="about-label">ABOUT JEELANI MARINE</p>

        <h2>
          Excellence From
          <br />
          Ocean To Table
        </h2>

        <p>
          At Jeelani Marine, we are committed to delivering
          quality seafood through responsible sourcing,
          careful processing and reliable distribution.
        </p>

        <p>
          Our focus on quality and customer satisfaction
          drives everything we do.
        </p>

        <a href="#contact">DISCOVER OUR STORY</a>
      </div>

    </section>
  );
}

export default About;
