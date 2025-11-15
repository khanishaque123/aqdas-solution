import React from "react";
import "./Services.css";

const servicesData = [
  {
    title: "Software Development",
    description:
      "Secure and scalable software solutions built with modern technologies.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475",
  },
  {
    title: "Digital Marketing",
    description:
      "Grow your brand with high-performance SEO, SMM & advertisement strategies.",
    image:
      "https://images.unsplash.com/photo-1551817958-20204d6ab1e0",
  },
  {
    title: "Business Strategy",
    description:
      "We help brands scale using smart strategies and expert guidance.",
    image:
      "https://images.unsplash.com/photo-1556761175-4b46a572b786",
  },
  {
    title: "Branding & Design",
    description:
      "Creative branding solutions that make your business unforgettable.",
    image:
      "https://images.unsplash.com/photo-1503602642458-232111445657",
  },
  {
    title: "Cloud Solutions",
    description:
      "Cloud migration, DevOps, and scalable cloud infrastructure.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
  },
  {
    title: "IT Consulting",
    description:
      "Professional IT consulting for businesses and enterprises.",
    image:
      "https://images.unsplash.com/photo-1551434678-e076c223a692",
  },
];

const Services = () => {
  return (
    <div className="services-container">

      {/* HERO */}
      <header className="services-hero">
        <div className="overlay">
          <h1 className="fade-in">Our Premium Services</h1>
          <p className="fade-in-2">
            Transforming businesses with technology, creativity & strategy.
          </p>
        </div>
      </header>

      {/* GRID */}
      <section className="services-grid">
        {servicesData.map((service, index) => (
          <div key={index} className="service-card fade-up">
            <div className="glow-border"></div>
            <div className="img-wrapper">
              <img src={service.image} alt={service.title} />
            </div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </section>

      {/* CTA */}
      <section className="services-cta">
        <h2>Let’s Build the Future Together</h2>
        <p>Grow faster with India’s most reliable tech partner.</p>
        <button className="cta-btn">Start Now</button>
      </section>
    </div>
  );
};

export default Services;
