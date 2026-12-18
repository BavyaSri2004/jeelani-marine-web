
import React from "react";

function Articles() {
  return (
    <section className="articles-section" id="articles">
      <div className="section-heading">
        <p>FROM OUR JOURNAL</p>
        <h2>Latest Articles</h2>
      </div>

      <div className="articles-grid">

        <div className="article-card">
          <img
            src="https://images.unsplash.com/photo-1510130387422-82bed34b37e9?q=80&w=800"
            alt="Fresh seafood"
          />
          <div className="article-content">
            <p>SEAFOOD & QUALITY</p>
            <h3>The Importance of Fresh Seafood</h3>
            <a href="#contact">READ MORE →</a>
          </div>
        </div>

        <div className="article-card">
          <img
            src="https://images.unsplash.com/photo-1535399831218-d5bd36d1a6b3?q=80&w=800"
            alt="Seafood preparation"
          />
          <div className="article-content">
            <p>OUR INDUSTRY</p>
            <h3>Behind the Seafood Processing Journey</h3>
            <a href="#contact">READ MORE →</a>
          </div>
        </div>

        <div className="article-card">
          <img
            src="https://images.unsplash.com/photo-1498654896293-37aacf113fd9?q=80&w=800"
            alt="Seafood products"
          />
          <div className="article-content">
            <p>GLOBAL MARKETS</p>
            <h3>Connecting Seafood With The World</h3>
            <a href="#contact">READ MORE →</a>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Articles;
