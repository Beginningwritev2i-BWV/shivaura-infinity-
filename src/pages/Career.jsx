
import { Link } from "react-router-dom";

const opportunities = [
  {
    number: "01",
    title: "Sales & Business Partners",
    description:
      "Become a part of our business ecosystem and explore opportunities to connect customers with lifestyle products."
  },
  {
    number: "02",
    title: "Digital Content Creators",
    description:
      "Bring your creativity to life by creating engaging digital content around fashion, beauty and lifestyle."
  },
  {
    number: "03",
    title: "Independent Sellers",
    description:
      "Explore opportunities to introduce our product categories to customers and build your own business journey."
  },
  {
    number: "04",
    title: "Entrepreneurial Partnerships",
    description:
      "Connect with us to explore potential collaborations and opportunities for growing together."
  }
];

export default function Career() {
  return (
    <div className="career-page">

      {/* Hero */}
      <section className="career-hero">
        <div className="container">
          <span className="career-label">CAREERS & OPPORTUNITIES</span>
          <h1>
            Build Your Future.
            <br />
            <span>Grow With Us.</span>
          </h1>
          <p>
            Discover opportunities to learn, contribute and grow
            with the SHIV AURA INFINITY ecosystem.
          </p>
          <Link to="/contact" className="career-hero-btn">
            Connect With Us <span>↗</span>
          </Link>
        </div>
      </section>

      {/* Introduction */}
      <section className="career-intro section-padding">
        <div className="container career-intro-grid">
          <div>
            <span className="section-label">YOUR JOURNEY STARTS HERE</span>
            <h2>Be Part of Something That Moves Forward.</h2>
          </div>

          <div>
            <p>
              At SHIV AURA INFINITY, we believe growth begins with
              people, ideas and opportunities. Our vision is to build
              a lifestyle ecosystem where individuals can explore
              their potential and create meaningful professional
              journeys.
            </p>
            <p>
              Whether you are interested in business partnerships,
              digital creativity or independent selling, we welcome
              conversations with people who share our vision.
            </p>
          </div>
        </div>
      </section>

      {/* Opportunities */}
      <section className="career-opportunities section-padding">
        <div className="container">
          <div className="career-section-heading">
            <span className="section-label">EXPLORE OPPORTUNITIES</span>
            <h2>Find Your Way to Grow</h2>
            <p>
              Explore the different ways you may connect and
              collaborate with our ecosystem.
            </p>
          </div>

          <div className="career-opportunity-grid">
            {opportunities.map((item) => (
              <article className="career-card" key={item.number}>
                <span className="career-card-number">{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <Link to="/contact">
                  Enquire Now <span>↗</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Work Culture */}
      <section className="career-culture section-padding">
        <div className="container career-culture-grid">
          <div className="career-culture-image">
            <img
              src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1100&q=85"
              alt="People collaborating in a professional workspace"
            />
          </div>

          <div className="career-culture-content">
            <span className="section-label">OUR APPROACH</span>
            <h2>Growth Through Ideas, Trust and Collaboration.</h2>
            <p>
              We believe meaningful progress comes from a culture
              of transparency, responsibility and continuous learning.
            </p>

            <ul>
              <li>Respect for ideas and individual contributions</li>
              <li>Focus on quality and customer satisfaction</li>
              <li>Transparent and responsible business practices</li>
              <li>Opportunities to explore new possibilities</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Why Join */}
      <section className="career-why section-padding">
        <div className="container">
          <span className="section-label">WHY CONNECT WITH US</span>
          <h2>Let's Create Possibilities Together.</h2>

          <div className="career-why-grid">
            <div>
              <span>01</span>
              <h3>Explore Potential</h3>
              <p>Discover opportunities that match your interests and goals.</p>
            </div>
            <div>
              <span>02</span>
              <h3>Build Connections</h3>
              <p>Connect with people who believe in collaboration and growth.</p>
            </div>
            <div>
              <span>03</span>
              <h3>Think Ahead</h3>
              <p>Bring fresh ideas and a forward-looking approach to business.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="career-cta section-padding">
        <div className="container">
          <span className="career-label">TAKE THE NEXT STEP</span>
          <h2>Your Next Opportunity Could Start Here.</h2>
          <p>
            Interested in working with us or exploring a partnership?
            Reach out to our team.
          </p>
          <Link to="/contact" className="career-hero-btn">
            Contact Our Team <span>↗</span>
          </Link>
        </div>
      </section>

    </div>
  );
}
