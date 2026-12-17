
import { Link } from "react-router-dom";

export default function About() {
  return (
    <div className="about-page">

      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <span className="about-tag">ABOUT SHIV AURA INFINITY</span>
          <h1>
            More Than Products.
            <br />
            <span>A Lifestyle. A Vision. A Future.</span>
          </h1>
          <p>
            Bringing premium lifestyle products and meaningful earning
            opportunities together.
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="about-intro section-padding">
        <div className="container about-grid">
          <div>
            <span className="section-label">WHO WE ARE</span>
            <h2>Redefining the Way You Experience Lifestyle</h2>
          </div>

          <div className="about-description">
            <p>
              SHIV AURA INFINITY is more than just an e-commerce platform.
              We are a modern lifestyle brand specializing in Fashion,
              Beauty, Cosmetics, Wellness, and Lifestyle Products.
            </p>
            <p>
              Our mission is to bring premium-quality products directly
              to conscious consumers while creating meaningful earning
              opportunities for individuals who want to build their own
              success story.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="about-story section-padding">
        <div className="container story-grid">
          <div className="story-image">
            <img
              src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85"
              alt="Modern business workspace"
            />
            <div className="story-image-caption">
              <span>OUR ROOTS</span>
              <strong>Born in Dehradun</strong>
            </div>
          </div>

          <div className="story-content">
            <span className="section-label">OUR STORY</span>
            <h2>Rooted in Values. Driven by Vision.</h2>
            <p>
              Born in the beautiful city of Dehradun, SHIV AURA INFINITY
              was founded with a clear vision — to blend traditional
              Indian values of trust and quality with modern digital
              commerce.
            </p>
            <p>
              We believe everyone deserves access to products that
              enhance their lifestyle while having the opportunity
              to grow financially.
            </p>
          </div>
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="about-different section-padding">
        <div className="container">
          <div className="about-heading-center">
            <span className="section-label">OUR DIFFERENCE</span>
            <h2>What Makes Us Different?</h2>
            <p>
              Our approach is built around quality, opportunity,
              customer satisfaction and trust.
            </p>
          </div>

          <div className="difference-grid">
            <article className="difference-card">
              <span className="difference-number">01</span>
              <h3>Curated Premium Selection</h3>
              <p>
                We carefully select fashion, beauty, and lifestyle
                products that combine quality, style, and value.
              </p>
            </article>

            <article className="difference-card">
              <span className="difference-number">02</span>
              <h3>Empowering Community</h3>
              <p>
                We strongly believe in network entrepreneurship.
                We provide a transparent and rewarding platform
                for individuals to become sellers, brand partners,
                digital content creators, and entrepreneurs.
              </p>
            </article>

            <article className="difference-card">
              <span className="difference-number">03</span>
              <h3>Customer First Approach</h3>
              <p>
                From secure payments and quick delivery to genuine
                products and dedicated support — your satisfaction
                is our priority.
              </p>
            </article>

            <article className="difference-card">
              <span className="difference-number">04</span>
              <h3>Ethical & Transparent Business</h3>
              <p>
                We operate with complete honesty, clear policies,
                and a strong focus on building long-term relationships.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="about-vision section-padding">
        <div className="container vision-layout">
          <div className="vision-heading">
            <span className="section-label">OUR VISION</span>
            <h2>Building a Better Lifestyle Ecosystem</h2>
            <p>
              To create India's most loved and trusted lifestyle
              ecosystem where everyone has the opportunity to grow.
            </p>
          </div>

          <div className="vision-points">
            <div>
              <span>01</span>
              <p>Customers get exceptional products and experiences.</p>
            </div>
            <div>
              <span>02</span>
              <p>Entrepreneurs get fair opportunities to earn and grow.</p>
            </div>
            <div>
              <span>03</span>
              <p>Brands get genuine reach and loyal customers.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="about-closing section-padding">
        <div className="container">
          <span className="section-label">OUR PROMISE</span>
          <h2>
            We Don't Just Sell Products.
            <br />
            We Help Build Futures.
          </h2>
          <p>
            We help people upgrade their lifestyle and build their
            future simultaneously.
          </p>
          <Link to="/contact" className="about-contact-btn">
            Connect With Us <span>↗</span>
          </Link>
        </div>
      </section>

    </div>
  );
}
