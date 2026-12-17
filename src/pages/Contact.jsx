
import { useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, Mail, Phone, ArrowUpRight, Send } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "General Enquiry",
    message: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const recipient = "chamolik417@gmail.com";
    const subject = encodeURIComponent(form.subject);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\n\nMessage:\n${form.message}`
    );

    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="contact-page">

      {/* Hero */}
      <section className="contact-hero">
        <div className="container">
          <span className="contact-label">CONTACT US</span>
          <h1>
            Let's Start a
            <br />
            <span>Conversation.</span>
          </h1>
          <p>
            Have a question, business enquiry or partnership idea?
            We would love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-main section-padding">
        <div className="container contact-layout">

          <div className="contact-info">
            <span className="section-label">GET IN TOUCH</span>
            <h2>We Are Here to Connect With You.</h2>
            <p>
              Whether you are a customer, aspiring entrepreneur,
              business partner or brand representative, reach out
              to us and start a conversation.
            </p>

            <div className="contact-info-card">
              <div className="contact-icon"><MapPin /></div>
              <div>
                <h3>Our Roots</h3>
                <p>Dehradun, Uttarakhand, India</p>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-icon"><Mail /></div>
              <div>
                <h3>Email Enquiries</h3>
                <p>Connect with us through the enquiry form.</p>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-icon"><Phone /></div>
              <div>
                <h3>Business Enquiries</h3>
                <p>Send us your details and our team can connect with you.</p>
              </div>
            </div>

            <div className="contact-company">
              SHIV AURA INFINITY
              <small>Building Ideas. Creating Opportunities.</small>
            </div>
          </div>

          {/* Form */}
          <div className="contact-form-wrapper">
            <div className="contact-form-heading">
              <span className="section-label">SEND AN ENQUIRY</span>
              <h2>Write to Our Team</h2>
              <p>Fill in the details below to get started.</p>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-field">
                <label htmlFor="name">Full Name *</label>
                <input
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="email">Email Address *</label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="phone">Phone Number</label>
                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                />
              </div>

              <div className="contact-field">
                <label htmlFor="subject">Enquiry Type *</label>
                <select
                  id="subject"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  required
                >
                  <option>General Enquiry</option>
                  <option>Product Enquiry</option>
                  <option>Business Partnership</option>
                  <option>Career Opportunity</option>
                  <option>Seller Registration</option>
                  <option>Brand Collaboration</option>
                </select>
              </div>

              <div className="contact-field">
                <label htmlFor="message">Your Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us how we can help..."
                  rows="5"
                  required
                />
              </div>

              <button type="submit" className="contact-submit">
                Send Enquiry <Send size={17} />
              </button>

              <p className="contact-form-note">
                Your email application will open with your enquiry
                details ready to send.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="contact-bottom">
        <div className="container">
          <span className="contact-label">SHIV AURA INFINITY</span>
          <h2>Every Great Connection Starts With a Conversation.</h2>
          <Link to="/about">
            Discover Our Company <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>

    </div>
  );
}
