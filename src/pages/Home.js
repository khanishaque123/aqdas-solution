import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "./Home.css";
import softwareImg from "../assets/images/software.jpg";

const Home = () => {
  return (
    <div className="home-container">
      {/* 🔹 Hero Slider */}
      <section className="hero-slider">
        <Swiper
          spaceBetween={0}
          slidesPerView={1}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          navigation={true}
          loop={true}
          modules={[Autoplay, Pagination, Navigation]}
          className="mySwiper"
        >
          <SwiperSlide>
            <div className="slide-content">
              <img
                src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80"
                alt="Business Growth"
              />
              <div className="slide-text">
                <h1>Empowering Digital Success</h1>
                <p>Innovative technology and strategy for modern businesses.</p>
                <button className="slide-btn">Explore More</button>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="slide-content">
              <img
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=80"
                alt="Innovation"
              />
              <div className="slide-text">
                <h1>Innovate. Transform. Lead.</h1>
                <p>Turning ideas into intelligent solutions.</p>
                <button className="slide-btn">Our Services</button>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="slide-content">
              <img
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1600&q=80"
                alt="Analytics"
              />
              <div className="slide-text">
                <h1>Smart Strategies, Real Results</h1>
                <p>We build the bridge between business and technology.</p>
                <button className="slide-btn">Get Started</button>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </section>

      {/* 🔹 About Section */}
      <section className="about">
        <div className="about-content">
          <div className="about-text">
            <h2>About Aqdas Solution</h2>
            <p>
              Aqdas Solution is a leading IT and business consulting agency that
              delivers innovation-driven results. We specialize in creating
              high-performing digital platforms, empowering startups and
              enterprises alike to grow with confidence and speed.
            </p>
            <p>
              With a passionate team of developers, marketers, and strategists,
              we help clients stay ahead of the curve.
            </p>
          </div>
          <div className="about-img">
            <img
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1000&q=80"
              alt="Team"
            />
          </div>
        </div>
      </section>

      {/* 🔹 Services Section */}
      <section className="services">
        <h2>Our Core Services</h2>
        <div className="service-cards">
          <div className="card">
            <img src={softwareImg} alt="Software Development" />
            <h3>Software Development</h3>
            <p>
              Build modern, scalable web and mobile apps designed for your
              success.
            </p>
          </div>
          <div className="card">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80"
              alt="Marketing"
            />
            <h3>Digital Marketing</h3>
            <p>
              Enhance your online presence and connect with the right audience
              effectively.
            </p>
          </div>
          <div className="card">
            <img
              src="https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=800&q=80"
              alt="Business Strategy"
            />
            <h3>Business Strategy</h3>
            <p>
              Data-driven planning that accelerates long-term growth and
              sustainability.
            </p>
          </div>
        </div>
      </section>

      {/* 🔹 Why Choose Us Section */}
      <section className="why-us">
        <h2>Why Choose Aqdas Solution?</h2>
        <div className="why-cards">
          <div className="why-card">
            <h3>🚀 Proven Expertise</h3>
            <p>
              Years of experience across software, marketing, and business
              strategy.
            </p>
          </div>
          <div className="why-card">
            <h3>💡 Innovative Thinking</h3>
            <p>
              Creative problem-solving that drives measurable and meaningful
              outcomes.
            </p>
          </div>
          <div className="why-card">
            <h3>🤝 Client-Centric</h3>
            <p>
              We collaborate closely to deliver personalized and impactful
              solutions.
            </p>
          </div>
          <div className="why-card">
            <h3>⚙️ Scalable Solutions</h3>
            <p>
              From startups to enterprises, our solutions grow with your
              business.
            </p>
          </div>
        </div>
      </section>

      {/* 🔹 Testimonials */}
      <section className="testimonials">
        <h2>What Our Clients Say</h2>
        <div className="testimonial-cards">
          <div className="testimonial-card">
            <p>
              "Aqdas Solution completely revamped our IT systems — truly
              exceptional!"
            </p>
            <h4>- mohammed nawaz</h4>
          </div>
          <div className="testimonial-card">
            <p>"Their digital marketing brought us 3x more leads within months!"</p>
            <h4>- Steve Smith</h4>
          </div>
          <div className="testimonial-card">
            <p>"Strategic planning that actually delivers — they’re professionals!"</p>
            <h4>-  Khabib Nurmagomedov</h4>
          </div>
        </div>
      </section>

      {/* 🔹 Partners */}
      <section className="clients">
        <h2>Our Trusted Partners</h2>
        <div className="client-logos">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg"
            alt="Microsoft"
          />
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg"
            alt="Amazon"
          />
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/5/51/Google.png"
            alt="Google"
          />
        </div>
      </section>

      {/* 🔹 Call to Action */}
      <section className="cta">
        <h2>Let’s Build Something Great Together</h2>
        <p>
          Partner with Aqdas Solution and take your business to the next level.
        </p>
        <button className="cta-btn">Contact Us</button>
      </section>
    </div>
  );
};

export default Home;
