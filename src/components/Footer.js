import React from "react";
import "./Footer.css";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaWhatsapp,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaClock,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top-glow"></div>

      <div className="footer-container">
        {/* --- Company Info --- */}
        <div className="footer-section footer-logo">
          <h2>
            Aqdas <span>Solution Pvt. Ltd.</span>
          </h2>
          <p>
            Empowering businesses with cutting-edge IT, digital marketing, and automation
            solutions for the modern world.
          </p>

          <div className="footer-contact">
            <p>
              <span className="contact-icon"><FaEnvelope /></span>
              ishaquekhan2004@gmail.com
            </p>
            <p>
              <span className="contact-icon"><FaPhoneAlt /></span>
              +91 93247 45058
            </p>
            <p>
              <span className="contact-icon"><FaMapMarkerAlt /></span>
              Plot No. 13, Sector 2, Kharghar, Navi Mumbai, Maharashtra, India
            </p>
            <p>
              <span className="contact-icon"><FaClock /></span>
              Mon - Sat: 9:00 AM - 7:00 PM
            </p>
          </div>
        </div>

        {/* --- Quick Links --- */}
        <div className="footer-section footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/services">Services</a></li>
            <li><a href="/products">Products</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        {/* --- About / Info --- */}
        <div className="footer-section footer-info">
          <h3>About Us</h3>
          <p>
            At Aqdas Solution, we blend innovation with strategy to craft scalable and
            result-driven digital experiences.
          </p>
          <p>
            Our mission is to drive your business growth through technology, creativity,
            and dedication.
          </p>
        </div>

        {/* --- Socials --- */}
        <div className="footer-section footer-socials">
          <h3>Connect With Us</h3>
          <div className="social-icons">
            <a href="https://facebook.com" target="_blank" rel="noreferrer">
              <FaFacebookF />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer">
              <FaTwitter />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              <FaInstagram />
            </a>
            <a href="https://wa.me/9324745058" target="_blank" rel="noreferrer">
              <FaWhatsapp />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © 2025 Aqdas Solution Pvt. Ltd. | Designed by <strong>ishaque khan </strong>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
