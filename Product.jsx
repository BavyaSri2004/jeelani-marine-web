
import React from "react";

function Products() {
  return (
    <section className="products-section" id="products">
      <div className="section-heading">
        <p>WHAT WE OFFER</p>
        <h2>Explore Our Products</h2>
      </div>

      <div className="product-grid">

        <div className="product-card product-one">
          <div className="product-overlay">
            <p>PREMIUM QUALITY</p>
            <h3>Fresh Seafood</h3>
            <a href="#contact">DISCOVER MORE</a>
          </div>
        </div>

        <div className="product-card product-two">
          <div className="product-overlay">
            <p>OUR EXPERTISE</p>
            <h3>Seafood Processing</h3>
            <a href="#contact">DISCOVER MORE</a>
          </div>
        </div>

        <div className="product-card product-three">
          <div className="product-overlay">
            <p>GLOBAL REACH</p>
            <h3>Seafood Exports</h3>
            <a href="#contact">DISCOVER MORE</a>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Products;
