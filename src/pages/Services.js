import React from "react";
import "./Services.css";

const servicesData = [
  {
    title: "Software Development",
    description:
      "We build secure, scalable, and custom software solutions tailored to your business goals — from web apps to enterprise systems.",
    image:
      "https://img.freepik.com/free-vector/software-development-abstract-concept-illustration_335657-4302.jpg?w=740&t=st=1699741552~exp=1699742152~hmac=7c432e36c7f0c1a6a45084a6f80e82d9e329a3c5c36b8f5eabc25f1c0c080d59",
  },
  {
    title: "Digital Marketing",
    description:
      "Boost your online presence through data-driven SEO, social media marketing, and performance advertising campaigns.",
    image:
      "https://img.freepik.com/free-vector/digital-marketing-illustration-concept_114360-5307.jpg?w=740&t=st=1699741621~exp=1699742221~hmac=41b0fae915ab6dff9b68d0cd1fa6f63b9c5fbb9c39d28fcdaae85b9782b8f9e3",
  },
  {
    title: "Business Strategy",
    description:
      "Our expert consultants help you identify opportunities, optimize performance, and scale sustainably in a competitive market.",
    image:
      "https://img.freepik.com/free-vector/business-strategy-concept-illustration_114360-7870.jpg?w=740&t=st=1699741675~exp=1699742275~hmac=05889d84f92fbd6d383f160edbb6119889b9ff27bdbeb142ce03050d8ab9c347",
  },
  {
    title: "Branding & Design",
    description:
      "We craft creative brand identities and stunning visuals that make your business stand out and connect emotionally with audiences.",
    image:
      "https://img.freepik.com/free-vector/branding-abstract-concept-illustration_335657-3221.jpg?w=740&t=st=1699741725~exp=1699742325~hmac=c4f2f68c6d5fa4e1a7d6f5f1ed7b7d5b5f0f2d3c2b9b4c5b1c6b7a9a2f5d7e8f",
  },
  {
    title: "Cloud Solutions",
    description:
      "Migrate, manage, and scale your business securely with our modern cloud architecture and DevOps support.",
    image:
      "https://img.freepik.com/free-vector/cloud-computing-concept-illustration_114360-3400.jpg?w=740&t=st=1699741780~exp=1699742380~hmac=9e1df3f0c0ff2e8d4b6d4f7f6d3e6b8c1a9f7e3b1c2a3d4e5f6b7a8c9d0e1f2a",
  },
  {
    title: "IT Consulting",
    description:
      "From infrastructure setup to technology audits, we provide end-to-end consulting for digital transformation.",
    image:
      "https://img.freepik.com/free-vector/it-consulting-concept-illustration_114360-4700.jpg?w=740&t=st=1699741834~exp=1699742434~hmac=3b8e2c4f7b6d9f2b0a3e1d7c5f4b2a8e7f6d3b1c2e5f7d9a8b0c1d2e3f4a5b6c",
  },
];

const Services = () => {
  return (
    <div className="services-container">
      {/* 🔹 Hero Section */}
      <section className="services-hero">
        <div className="overlay">
          <h1>Our Services</h1>
          <p>
            Transforming your ideas into impactful digital solutions with innovation,
            strategy, and technology.
          </p>
        </div>
      </section>

      {/* 🔹 Services Grid */}
      <section className="services-grid">
        {servicesData.map((service, index) => (
          <div key={index} className="service-card">
            <img src={service.image} alt={service.title} className="service-image" />
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </section>

      {/* 🔹 CTA Section */}
      <section className="services-cta">
        <h2>Ready to Grow Your Business?</h2>
        <p>
          Let Aqdas Solution Pvt. Ltd. help you unlock your potential with technology-driven
          innovation and proven business strategies.
        </p>
        <button className="cta-btn">Get a Free Consultation</button>
      </section>
    </div>
  );
};

export default Services;
