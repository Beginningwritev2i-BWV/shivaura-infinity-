
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";

const links = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Career", path: "/career" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="topbar">
        <div className="container topbar-inner">
          <span>SHIVAURA INFINITY E-COMMERCE PVT LTD</span>
          <span>Building Ideas. Creating Opportunities.</span>
        </div>
      </div>

      <nav className="navbar container">
        <NavLink to="/" className="brand" onClick={() => setOpen(false)}>
          <img
            src="/images/logo.png"
            alt="Shivaura Infinity Logo"
            className="brand-logo"
          />
          <span className="brand-text">
            SHIVAURA <strong>INFINITY</strong>
            <small>E-COMMERCE PVT LTD</small>
          </span>
        </NavLink>

        <button
          className="mobile-menu"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          {open ? <X /> : <Menu />}
        </button>

        <div className={`nav-links ${open ? "active" : ""}`}>
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              onClick={() => setOpen(false)}
            >
              {link.name}
            </NavLink>
          ))}

          <NavLink
            to="/contact"
            className="nav-cta"
            onClick={() => setOpen(false)}
          >
            Get In Touch <ArrowUpRight size={17} />
          </NavLink>
        </div>
      </nav>
    </header>
  );
}
