import FadeIn from "../components/FadeIn";
import "../styles/SolutionsPage.css";
import { Link } from "react-router-dom";

function SolutionsPage() {
  return (
    <section id="solutions-page">

      {/* Hero */}

      <div className="solutions-hero">

        <p className="section-label">
          SOLUTIONS · POWERED BY AI
        </p>

        <h1>
          We don't add AI to industries<span>.</span>
          <br />
          We rebuild them around it<span>.</span>
        </h1>

        <p className="solution-description">
          From the farm to the front door,
          from a family's savings to a city's services,
          intelligence is built directly into the systems
          people depend on every day.
        </p>

        <Link to="/contact">
          <button className="solution-btn">
            Talk To Us <span>↗</span>
          </button>
        </Link>

      </div>

      {/* AI Capabilities */}
      <FadeIn />
      <div className="capabilities-section">

        <p className="section-label">
          INTELLIGENCE INSIDE EVERY SOLUTION
        </p>

        <h2>
          Five things our AI does in every
          industry we touch<span>.</span>
        </h2>

        <div className="capabilities-grid">

          <div className="capability-card">
            <span>01</span>
            <h3>Predict</h3>
            <p>
              Reads patterns in demand and
              behavior before they happen.
            </p>
          </div>

          <div className="capability-card">
            <span>02</span>
            <h3>Personalise</h3>
            <p>
              Learns user preferences and
              adapts every experience.
            </p>
          </div>

          <div className="capability-card">
            <span>03</span>
            <h3>Automate</h3>
            <p>
              Handles routine tasks and
              workflows automatically.
            </p>
          </div>

          <div className="capability-card">
            <span>04</span>
            <h3>Optimise</h3>
            <p>
              Improves efficiency, speed
              and resource allocation.
            </p>
          </div>

          <div className="capability-card">
            <span>05</span>
            <h3>Protect</h3>
            <p>
              Detects fraud, anomalies
              and operational risks.
            </p>
          </div>

        </div>

      </div>
      <FadeIn />
      {/* Industries */}
      <FadeIn>
      <div className="industry-section">

        <p className="section-label">
          INDUSTRIES
        </p>

        <h2>
          Industries We Transform<span>.</span>
        </h2>

        <div className="industry-grid">

          <div className="industry-card">
            <h3>Community Services</h3>
            <p>
              Smarter services connecting
              people with trusted providers.
            </p>
          </div>

          <div className="industry-card">
            <h3>Food & Retail</h3>
            <p>
              Better forecasting,
              customer experiences
              and operational efficiency.
            </p>
          </div>

          <div className="industry-card">
            <h3>Agriculture</h3>
            <p>
              Data-driven farming and
              intelligent decision making.
            </p>
          </div>

          <div className="industry-card">
            <h3>Logistics</h3>
            <p>
              Route optimisation and
              real-time delivery intelligence.
            </p>
          </div>

          <div className="industry-card">
            <h3>Fintech</h3>
            <p>
              Secure, intelligent
              financial experiences.
            </p>
          </div>

          <div className="industry-card">
            <h3>Hospitality</h3>
            <p>
              Personalized guest
              experiences powered by AI.
            </p>
          </div>

        </div>

      </div>

      {/* CTA */}

      <div className="solutions-cta">

        <h2>
          Ready to build something smarter?
        </h2>

        <Link to="/contact">
          <button className="solution-btn">
            Talk To Us <span>↗</span>
          </button>
        </Link>

      </div>
      </FadeIn>
    </section>
  );
}

export default SolutionsPage;