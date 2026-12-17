
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <Link to="/" className="brand footer-logo">
            <img
              src="/images/logo.png"
              alt="Shivaura Infinity Logo"
              className="brand-logo"
            />
            <span className="brand-text">
              SHIVAURA <strong>INFINITY</strong>
              <small>E-COMMERCE PVT LTD</small>
            </span>
          </Link>

          <p>
            Building a forward-looking company through meaningful ideas,
            professional excellence and a commitment to growth.
          </p>
        </div>

        <div className="footer-column">
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/career">Career</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-column">
          <h4>Get In Touch</h4>
          <Link to="/contact">
            Contact Our Team <ArrowUpRight size={15} />
          </Link>
          <p>
            For business enquiries and career opportunities, connect with us.
          </p>
        </div>

        <div className="footer-column">
          <h4>Our Company</h4>
          <p>SHIVAURA INFINITY E-COMMERCE PVT LTD</p>
          <Link to="/about">
            Discover Our Company <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} SHIVAURA INFINITY E-COMMERCE PVT LTD.
        </span>
        <span>All Rights Reserved.</span>
      </div>
    </footer>
  );
}
