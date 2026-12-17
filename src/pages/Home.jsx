
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Users,
  Target,
  Lightbulb,
  CheckCircle2,
  MoveUpRight
} from "lucide-react";

const highlights = [
  {
    icon: <Building2 />,
    number: "01",
    title: "Corporate Approach",
    text: "A professional approach focused on building meaningful business relationships."
  },
  {
    icon: <Target />,
    number: "02",
    title: "Growth Mindset",
    text: "Moving forward with clear goals, thoughtful planning and continuous improvement."
  },
  {
    icon: <Users />,
    number: "03",
    title: "People First",
    text: "Believing in collaboration, shared ideas and the value of people."
  },
  {
    icon: <Lightbulb />,
    number: "04",
    title: "Future Focused",
    text: "Exploring opportunities and adapting to an evolving business environment."
  }
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="container hero-content">
          <span className="eyebrow light">WELCOME TO SHIVAURA INFINITY</span>

          <h1>
            Building Ideas.
            <br />
            <span>Creating Possibilities.</span>
          </h1>

          <p>
            A forward-looking company driven by professional values,
            meaningful relationships and a vision for sustainable growth.
          </p>

          <div className="hero-buttons">
            <Link to="/about" className="btn btn-gold">
              Discover Our Company <ArrowUpRight size={18} />
            </Link>
            <Link to="/contact" className="btn btn-outline">
              Connect With Us <ArrowRight size={18} />
            </Link>
          </div>

          <div className="hero-caption">
            <span>01 — CORPORATE EXCELLENCE</span>
            <span>SHIVAURA INFINITY E-COMMERCE PVT LTD</span>
          </div>
        </div>
      </section>

      <section className="intro-section section-padding">
        <div className="container intro-grid">
          <div className="intro-image">
            <img
              src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1100&q=85"
              alt="Modern professional office interior"
            />
            <div className="image-label">
              <span>OUR VISION</span>
              <strong>Moving Forward Together</strong>
            </div>
          </div>

          <div className="intro-content">
            <span className="eyebrow">WHO WE ARE</span>
            <h2>
              A Vision Built Around
              <span> Progress & Possibility.</span>
            </h2>
            <p>
              SHIVAURA INFINITY E-COMMERCE PVT LTD is focused on building
              a professional and forward-looking corporate presence.
              We believe that strong values, thoughtful decisions and
              meaningful collaboration create the foundation for progress.
            </p>
            <p>
              Our approach is rooted in learning, adaptability and a
              commitment to creating opportunities for the future.
            </p>
            <Link to="/about" className="text-link">
              Explore About Us <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className="highlights-section section-padding">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">WHAT DEFINES US</span>
              <h2>Our Approach to <span>Business.</span></h2>
            </div>
            <p>
              The values and principles that shape our professional
              outlook and guide our journey ahead.
            </p>
          </div>

          <div className="highlight-grid">
            {highlights.map((item) => (
              <article className="highlight-card" key={item.number}>
                <div className="highlight-top">
                  <span className="highlight-icon">{item.icon}</span>
                  <span className="highlight-number">{item.number}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <span className="card-line"></span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="vision-section">
        <div className="vision-image">
          <img
            src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1400&q=85"
            alt="Collaborative modern workspace"
          />
        </div>
        <div className="vision-content">
          <span className="eyebrow light">OUR PHILOSOPHY</span>
          <h2>Progress Begins With A Clear Vision.</h2>
          <p>
            We believe every meaningful journey starts with an idea.
            Through a thoughtful approach and a focus on long-term
            possibilities, we aim to move forward with purpose.
          </p>
          <Link to="/about" className="btn btn-gold">
            Know More About Us <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>

      <section className="why-section section-padding">
        <div className="container why-grid">
          <div>
            <span className="eyebrow">OUR COMMITMENT</span>
            <h2>Focused on Building <span>What Comes Next.</span></h2>
            <p>
              We value professional integrity, continuous learning and
              an environment where new ideas can grow.
            </p>
            <Link to="/about" className="text-link">
              Learn About Our Values <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="commitment-list">
            {[
              "Professional and responsible approach",
              "Commitment to continuous improvement",
              "Respect for people and collaboration",
              "A forward-looking business mindset"
            ].map((item) => (
              <div className="commitment-item" key={item}>
                <CheckCircle2 />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-banner">
        <div className="container contact-banner-inner">
          <div>
            <span className="eyebrow light">LET'S CONNECT</span>
            <h2>Have an Idea or Opportunity?</h2>
            <p>We would be glad to hear from you.</p>
          </div>
          <Link to="/contact" className="btn btn-gold">
            Get In Touch <MoveUpRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
