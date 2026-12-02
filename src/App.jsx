
import { useEffect, useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";

import Navbar from "./components/Navbar";
import FeatureCard from "./components/FeatureCard";
import MediaSlider from "./components/MediaSlider";
import Testimonials from "./components/Testimonials";
import ContactModal from "./components/ContactModal";
import Footer from "./components/Footer";

import { features, slides, testimonials } from "./data/content";
import "./App.css";

const sectionIds = ["home", "features", "showcase", "testimonials"];

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [contactOpen, setContactOpen] = useState(false);

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio
          );

        if (visibleSections.length > 0) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: [0, 0.2, 0.5, 1]
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navbar activeSection={activeSection} />

      <main>
        <section className="hero section" id="home">
          <div className="hero-content">
            <div className="hero-label">
              <Sparkles size={15} />
              YOUR DIGITAL JOURNEY STARTS HERE
            </div>

            <h1>
              Make your ideas
              <br />
              <span>move forward.</span>
            </h1>

            <p>
              Discover a smarter way to work, create, and grow.
              Everything you need to move your next big idea forward.
            </p>

            <div className="hero-actions">
              <a href="#features" className="primary-btn">
                Explore features <ArrowRight size={18} />
              </a>

              <button
                className="secondary-btn"
                onClick={() => setContactOpen(true)}
              >
                Contact us
              </button>
            </div>

            <div className="hero-stats">
              <div>
                <strong>4+</strong>
                <span>Core features</span>
              </div>
              <div>
                <strong>100%</strong>
                <span>Responsive design</span>
              </div>
              <div>
                <strong>24/7</strong>
                <span>Access anywhere</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-card visual-card-main">
              <div className="visual-top">
                <span className="status-dot"></span>
                LIVE WORKSPACE
              </div>
              <div className="visual-chart">
                <div style={{ height: "35%" }}></div>
                <div style={{ height: "55%" }}></div>
                <div style={{ height: "45%" }}></div>
                <div style={{ height: "78%" }}></div>
                <div style={{ height: "62%" }}></div>
                <div style={{ height: "92%" }}></div>
                <div style={{ height: "72%" }}></div>
              </div>
              <div className="visual-bottom">
                <span>Performance overview</span>
                <strong>+28.4%</strong>
              </div>
            </div>

            <div className="floating-card">
              <span>✦</span>
              <div>
                <strong>Great progress!</strong>
                <small>Your workflow is improving.</small>
              </div>
            </div>
          </div>
        </section>

        <section className="section features-section" id="features">
          <div className="section-heading">
            <span className="eyebrow">WHAT WE OFFER</span>
            <h2>Everything you need to <span>grow.</span></h2>
            <p>
              Simple tools and useful features designed to help you
              achieve more with less effort.
            </p>
          </div>

          <div className="features-grid">
            {features.map((feature) => (
              <FeatureCard
                key={feature.title}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            ))}
          </div>
        </section>

        <section className="section showcase-section" id="showcase">
          <div className="section-heading">
            <span className="eyebrow">EXPLORE OUR WORK</span>
            <h2>Ideas brought to <span>life.</span></h2>
            <p>Explore a few examples of what a modern digital experience can look like.</p>
          </div>

          <MediaSlider slides={slides} />
        </section>

        <section className="section testimonials-section" id="testimonials">
          <div className="section-heading">
            <span className="eyebrow">CUSTOMER STORIES</span>
            <h2>What people <span>say.</span></h2>
            <p>Feedback from people who value a better digital experience.</p>
          </div>

          <Testimonials testimonials={testimonials} />
        </section>

        <section className="contact-banner" id="contact">
          <div>
            <span className="eyebrow">HAVE A PROJECT IN MIND?</span>
            <h2>Let's build something great.</h2>
            <p>Have a question or an idea? We'd like to hear from you.</p>
          </div>

          <button
            className="primary-btn"
            onClick={() => setContactOpen(true)}
          >
            Contact us <ArrowRight size={18} />
          </button>
        </section>
      </main>

      <Footer />

      <ContactModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
      />
    </>
  );
}
