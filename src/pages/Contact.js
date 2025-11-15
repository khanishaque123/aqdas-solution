import React from "react";
import "./Contact.css";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaClock } from "react-icons/fa";

const Contact = () => {
  return (
    <div className="contact-page">
      {/* 🔹 Hero Section */}
      <section className="contact-hero">
        <div className="overlay">
          <h1>Let's Connect with Aqdas Solution</h1>
          <p>
            Whether you’re looking to build, grow, or innovate — we’re just a message away.
          </p>
        </div>
      </section>

      {/* 🔹 Contact Info Section */}
      <section className="contact-info">
        <div className="info-card">
          <FaEnvelope className="icon" />
          <h3>Email</h3>
          <p>ishaquekhan2004@gmail.com</p>
        </div>

        <div className="info-card">
          <FaPhoneAlt className="icon" />
          <h3>Phone</h3>
          <p>+91 93247 45058</p>
        </div>

        <div className="info-card">
          <FaMapMarkerAlt className="icon" />
          <h3>Address</h3>
          <p>
            Plot No. 13, Sector 2, Kharghar, Navi Mumbai, Maharashtra, India
          </p>
        </div>

        <div className="info-card">
          <FaClock className="icon" />
          <h3>Working Hours</h3>
          <p>Mon - Sat: 9:00 AM - 7:00 PM</p>
        </div>
      </section>

      {/* 🔹 Contact Form Section (NEW FORM) */}
      <section className="contact-form-section">
        <div className="form-container">
          <h2>Send Us a Message</h2>
          <p>
            Have any questions, feedback, or business inquiries? Fill out the form below, and our team will get back to you shortly.
          </p>

          <form className="contact-form">
            <div className="form-row">
              <input type="text" placeholder="Full Name" required />
              <input type="email" placeholder="Email Address" required />
            </div>

            <div className="form-row">
              <input type="text" placeholder="Phone Number" />
              <input type="text" placeholder="Subject" required />
            </div>

            <textarea rows="6" placeholder="Write your message..." required></textarea>

            <button type="submit" className="submit-btn">
              Send Message →
            </button>
          </form>
        </div>
      </section>

      {/* 🔹 Map Section */}
      <section className="contact-map">
        <iframe
          title="Aqdas Solution Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.576174203588!2d73.0488730751278!3d19.034214152036683!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c1d1b9ac7c1d%3A0x34a1e7afacb9f63b!2sPlot%20No.%2013%2C%20Sector%202%2C%20Kharghar%2C%20Navi%20Mumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1707134573456!5m2!1sen!2sin"
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </section>
    </div>
  );
};

export default Contact;
