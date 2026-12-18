
import React from "react";

function Testimonials() {
  const reviews = [
    {
      message:
        "Excellent seafood quality and reliable service. Their commitment to freshness really stands out.",
      name: "David Martin",
      role: "Business Partner",
    },
    {
      message:
        "A professional team with great attention to quality and consistency. A trusted seafood partner.",
      name: "James Wilson",
      role: "International Buyer",
    },
    {
      message:
        "Great experience working with Jeelani Marine. Their service and product standards are impressive.",
      name: "Michael Thomas",
      role: "Customer",
    },
  ];

  return (
    <section className="testimonials-section" id="testimonial">
      <div className="section-heading">
        <p>WHAT PEOPLE SAY</p>
        <h2>Trusted By Our Partners</h2>
      </div>

      <div className="testimonials-grid">
        {reviews.map((review, index) => (
          <div className="testimonial-card" key={index}>
            <div className="stars">★★★★★</div>

            <p className="review-message">
              "{review.message}"
            </p>

            <h3>{review.name}</h3>
            <small>{review.role}</small>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
