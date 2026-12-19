
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Activity,
  BellRing,
  CloudFog,
  Eye,
  MapPin,
  ShieldCheck,
  ShieldAlert,
  Wind,
  Gauge,
  CheckCircle2,
  Menu,
} from "lucide-react";
import "../styles/LandingPage.css";

const features = [
  {
    icon: Eye,
    title: "Visibility intelligence",
    description:
      "Monitor atmospheric visibility conditions and identify when reduced visibility may become a concern.",
  },
  {
    icon: Activity,
    title: "Fog risk analysis",
    description:
      "Understand potential fog risk through weather indicators, humidity, temperature and dew point.",
  },
  {
    icon: MapPin,
    title: "Live location monitoring",
    description:
      "Explore weather conditions across monitored cities through an interactive map.",
  },
  {
    icon: BellRing,
    title: "Risk alerts",
    description:
      "See locations currently classified as high or moderate risk and review recommended precautions.",
  },
];

const steps = [
  {
    number: "01",
    title: "Select a location",
    description:
      "Choose a city to retrieve its latest available weather conditions.",
  },
  {
    number: "02",
    title: "Analyze conditions",
    description:
      "FogShield evaluates visibility, humidity, dew point and weather codes.",
  },
  {
    number: "03",
    title: "Understand the risk",
    description:
      "Review the risk classification, contributing factors and safety recommendations.",
  },
];

export default function LandingPage() {
  return (
    <div className="landing-page">
      <header className="landing-navbar">
        <Link to="/" className="landing-brand">
          <div className="landing-brand-icon">
            <ShieldCheck size={23} />
          </div>
          <span>
            FogShield<span className="landing-brand-accent">AI</span>
          </span>
        </Link>

        <nav className="landing-nav-links">
          <a href="#features">Features</a>
          <a href="#how-it-works">How it works</a>
          <a href="#about">About</a>
        </nav>

        <div className="landing-nav-actions">
          <Link to="/dashboard" className="landing-login-link">
            Dashboard
          </Link>
          <Link to="/dashboard" className="landing-nav-cta">
            Get started <ArrowUpRight size={16} />
          </Link>
        </div>

        <Link to="/dashboard" className="landing-mobile-menu">
          <Menu size={22} />
        </Link>
      </header>

      <main>
        <section className="landing-hero">
          <div className="landing-hero-content">
            <div className="landing-pill">
              <span className="landing-status-dot" />
              WEATHER INTELLIGENCE FOR COMMUTERS
            </div>

            <h1>
              See the risk.
              <br />
              <span>Before you hit the road.</span>
            </h1>

            <p className="landing-hero-description">
              FogShield AI turns weather conditions into understandable fog-risk
              insights, helping commuters make more informed travel decisions.
            </p>

            <div className="landing-hero-actions">
              <Link to="/dashboard" className="landing-primary-button">
                Explore dashboard <ArrowRight size={18} />
              </Link>
              <a href="#how-it-works" className="landing-secondary-button">
                Discover how it works
              </a>
            </div>

            <div className="landing-trust-line">
              <ShieldCheck size={16} />
              <span>Weather-based insights. Clear risk explanations.</span>
            </div>
          </div>

          <div className="landing-hero-visual">
            <div className="landing-orbit landing-orbit-one" />
            <div className="landing-orbit landing-orbit-two" />

            <div className="landing-weather-card">
              <div className="landing-weather-top">
                <div>
                  <span className="landing-card-label">CURRENT CONDITIONS</span>
                  <h3>Visibility overview</h3>
                </div>
                <div className="landing-weather-icon">
                  <CloudFog size={25} />
                </div>
              </div>

              <div className="landing-visibility">
                <div>
                  <span className="landing-card-label">ILLUSTRATIVE READING</span>
                  <strong>1.2 km</strong>
                  <span className="landing-visibility-caption">
                    Reduced visibility
                  </span>
                </div>
                <div className="landing-visibility-gauge">
                  <Gauge size={40} />
                </div>
              </div>

              <div className="landing-risk-box">
                <div>
                  <span>Example risk classification</span>
                  <strong>MODERATE</strong>
                </div>
                <span className="landing-risk-indicator" />
              </div>

              <div className="landing-weather-metrics">
                <div>
                  <Wind size={17} />
                  <span>Wind</span>
                  <strong>8 km/h</strong>
                </div>
                <div>
                  <Activity size={17} />
                  <span>Humidity</span>
                  <strong>92%</strong>
                </div>
              </div>

              <div className="landing-card-disclaimer">
                Illustrative interface preview, not live weather data.
              </div>
            </div>

            <div className="landing-floating-badge landing-badge-top">
              <ShieldCheck size={17} />
              <span>Risk intelligence</span>
            </div>

            <div className="landing-floating-badge landing-badge-bottom">
              <MapPin size={17} />
              <span>Location aware</span>
            </div>
          </div>
        </section>

        <section className="landing-metrics-strip">
          <div>
            <strong>Weather</strong>
            <span>Data-driven insights</span>
          </div>
          <div>
            <strong>Explainable</strong>
            <span>Understand risk factors</span>
          </div>
          <div>
            <strong>Location-based</strong>
            <span>Monitor multiple cities</span>
          </div>
          <div>
            <strong>Safety-focused</strong>
            <span>Practical recommendations</span>
          </div>
        </section>

        <section className="landing-section" id="features">
          <div className="landing-section-heading">
            <span className="landing-section-eyebrow">WHAT FOGSHIELD DOES</span>
            <h2>
              Weather data into
              <br />
              <span>meaningful decisions.</span>
            </h2>
            <p>
              Get a clearer picture of environmental conditions that may
              contribute to fog and reduced visibility.
            </p>
          </div>

          <div className="landing-feature-grid">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <article className="landing-feature-card" key={feature.title}>
                  <div className="landing-feature-icon">
                    <Icon size={22} />
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                  <ArrowUpRight
                    size={19}
                    className="landing-feature-arrow"
                  />
                </article>
              );
            })}
          </div>
        </section>

        <section className="landing-process-section" id="how-it-works">
          <div className="landing-process-heading">
            <span className="landing-section-eyebrow">HOW IT WORKS</span>
            <h2>Three steps to better awareness.</h2>
            <p>
              A simple process that makes weather conditions easier to
              understand.
            </p>
          </div>

          <div className="landing-steps">
            {steps.map((step) => (
              <article className="landing-step" key={step.number}>
                <span className="landing-step-number">{step.number}</span>
                <div className="landing-step-line" />
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="landing-about-section" id="about">
          <div className="landing-about-icon">
            <ShieldAlert size={30} />
          </div>
          <div>
            <span className="landing-section-eyebrow">BUILT AROUND A REAL PROBLEM</span>
            <h2>Make uncertainty easier to understand.</h2>
            <p>
              FogShield AI is an environmental monitoring concept focused on
              making fog-related weather indicators accessible to everyday
              commuters. It provides a heuristic risk assessment, not a
              road-level visibility guarantee or a substitute for official
              weather and traffic advisories.
            </p>
          </div>
        </section>

        <section className="landing-cta-section">
          <div>
            <span className="landing-section-eyebrow">START EXPLORING</span>
            <h2>Stay aware of changing conditions.</h2>
            <p>
              Explore weather indicators and fog-risk assessments from one
              dashboard.
            </p>
          </div>
          <Link to="/dashboard" className="landing-primary-button">
            Open FogShield <ArrowRight size={18} />
          </Link>
        </section>
      </main>

      <footer className="landing-footer">
        <Link to="/" className="landing-brand">
          <div className="landing-brand-icon">
            <ShieldCheck size={20} />
          </div>
          <span>
            FogShield<span className="landing-brand-accent">AI</span>
          </span>
        </Link>
        <span>Environmental intelligence for safer journeys.</span>
        <span>© 2026 FogShield AI</span>
      </footer>
    </div>
  );
}
