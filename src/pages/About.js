import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "./About.css";

import ishaqueImg from "../images/ishaque.jpg";
import babarImg from "../images/babar.jpg";
import khabibImg from "../images/khabib.jpg";
import islamImg from "../images/islam.jpg";

const About = () => {
  const [currentBg, setCurrentBg] = useState(0);

  const heroImages = [
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
    "https://images.unsplash.com/photo-1487014679447-9f8336841d58",
  ];

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });

    const interval = setInterval(() => {
      setCurrentBg((prev) => (prev + 1) % heroImages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const teamMembers = [
    { name: "Ishaque Khan", role: "Web developer ", img: ishaqueImg },
    { name: "Babar Azam ", role: "Project Manager", img: babarImg },
    { name: "Khabib Nurmagomedov", role: "Marketing Head", img: khabibImg },
    { name: "Islam Makhachev", role: "Lead Developer", img: islamImg },
  ];

  const values = [
    {
      title: "Innovation",
      desc: "We push creative boundaries and bring fresh ideas to life.",
      color: "#00d084",
    },
    {
      title: "Integrity",
      desc: "We act with honesty, transparency, and accountability.",
      color: "#0072ff",
    },
    {
      title: "Teamwork",
      desc: "We grow together, combining our strengths for success.",
      color: "#ff6f61",
    },
    {
      title: "Customer Focus",
      desc: "Your satisfaction is our top priority.",
      color: "#f9a826",
    },
  ];

  return (
    <div className="about-container">
      {/* 🌠 Hero Section */}
      <section
        className="about-hero"
        style={{ backgroundImage: `url(${heroImages[currentBg]})` }}
      >
        <div className="overlay" data-aos="zoom-in">
          <h1>
            About <span>Aqdas Solutions</span>
          </h1>
          <p>
            Empowering businesses through technology, innovation, and creativity.
          </p>
        </div>
      </section>

      {/* 🏢 Overview */}
      <section className="about-overview" data-aos="fade-up">
        <h2>Who We Are</h2>
        <p>
          At Aqdas Solutions, we are dedicated to transforming ideas into powerful
          digital experiences. Our team is driven by creativity, collaboration, and
          cutting-edge technology to deliver exceptional results.
        </p>
      </section>

      {/* 📊 Stats */}
      <section className="about-stats">
        <div className="stat" data-aos="fade-up" data-aos-delay="100">
          <h3>5+</h3>
          <p>Years of Experience</p>
        </div>
        <div className="stat" data-aos="fade-up" data-aos-delay="200">
          <h3>100+</h3>
          <p>Projects Completed</p>
        </div>
        <div className="stat" data-aos="fade-up" data-aos-delay="300">
          <h3>50+</h3>
          <p>Satisfied Clients</p>
        </div>
      </section>

      {/* 🚀 Mission & Vision */}
      <section className="mission-vision">
        <div
          className="vision-card"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1521737604893-d14cc237f11d')",
          }}
          data-aos="fade-right"
        >
          <div className="vision-overlay">
            <h3>Our Mission</h3>
            <p>
              To empower businesses with digital solutions that inspire growth,
              creativity, and long-term success.
            </p>
          </div>
        </div>

        <div
          className="vision-card"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f')",
          }}
          data-aos="fade-left"
        >
          <div className="vision-overlay">
            <h3>Our Vision</h3>
            <p>
              To be a global leader in technology innovation, creating solutions that
              shape the future of digital transformation.
            </p>
          </div>
        </div>
      </section>

      {/* 💎 Core Values */}
      <section className="core-values" data-aos="fade-up">
        <h2>Our Core Values</h2>
        <div className="values-grid">
          {values.map((val, index) => (
            <div
              className="value-card"
              key={index}
              style={{ background: val.color }}
              data-aos="zoom-in"
              data-aos-delay={index * 150}
            >
              <div className="value-overlay">
                <h3>{val.title}</h3>
                <p>{val.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 👨‍💼 Team */}
      <section className="team-section" data-aos="fade-up">
        <h2>Meet Our Team</h2>
        <div className="team-grid">
          {teamMembers.map((member, index) => (
            <div
              className="team-card"
              key={index}
              data-aos="zoom-in"
              data-aos-delay={index * 150}
            >
              <img src={member.img} alt={member.name} />
              <h4>{member.name}</h4>
              <p>{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 🌈 CTA */}
      <section className="about-cta" data-aos="fade-up">
        <h2>Let’s Build Something Great Together!</h2>
        <p>
          Partner with Aqdas Solutions to create impactful digital products that
          elevate your brand and business.
        </p>
      </section>
    </div>
  );
};

export default About;
