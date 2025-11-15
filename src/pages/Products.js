import React from "react";
import "./Products.css";
import {
  FaMobileAlt,
  FaLaptopCode,
  FaCloud,
  FaShoppingCart,
  FaLock,
  FaRobot,
} from "react-icons/fa";

import softwareImg from "../assets/images/software.jpg";

const Products = () => {
  const products = [
    {
      icon: <FaLaptopCode />,
      title: "Aqdas ERP System",
      desc: "A complete business suite managing HR, finance, and inventory seamlessly.",
      img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1600&q=80",
    },
    {
      icon: <FaMobileAlt />,
      title: "Mobile CRM App",
      desc: "Track leads, automate communication, and analyze customer data on the go.",
      img: "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?auto=format&fit=crop&w=1600&q=80",
    },
    {
      icon: <FaCloud />,
      title: "Cloud Storage Platform",
      desc: "Secure, scalable cloud platform to manage and access your data anywhere.",
      img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=80",
    },
    {
      icon: <FaShoppingCart />,
      title: "E-Commerce Solution",
      desc: "Launch your online store with payments, tracking, and sales analytics.",
      img: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1600&q=80",
    },
    {
      icon: <FaLock />,
      title: "Cyber Security Suite",
      desc: "Real-time protection with AI-driven threat detection and encryption.",
      img: "https://images.unsplash.com/photo-1581091870622-81ebf6f9e7d2?auto=format&fit=crop&w=1600&q=80",
    },
    {
      icon: <FaRobot />,
      title: "AI Automation Tool",
      desc: "Automate workflows using AI to save time, reduce costs, and boost results.",
      img: softwareImg,
    },
  ];

  return (
    <div className="products-container">
      {/* Hero Section */}
      <section className="products-hero">
        <div className="overlay">
          <h1>Our Innovative Products</h1>
          <p>
            Experience the next generation of digital innovation — powerful
            software and cloud solutions designed to elevate, automate, and
            accelerate your business.
          </p>
        </div>
      </section>

      {/* Product Grid */}
      <section className="products-grid">
        {products.map((p, i) => (
          <div
            key={i}
            className="product-card"
            style={{ backgroundImage: `url(${p.img})` }}
          >
            <div className="product-overlay">
              <div className="icon-wrapper">{p.icon}</div>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
            </div>
          </div>
        ))}
      </section>

      {/* CTA Section */}
      <section className="products-cta">
        <h2>Want Something Custom?</h2>
        <p>
          Our expert team builds digital products tailored to your goals —
          from ERP systems to AI-powered platforms. Let’s bring your vision to
          life!
        </p>
        <button className="cta-btn">Request a Demo</button>
      </section>
    </div>
  );
};

export default Products;
