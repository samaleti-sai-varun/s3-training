import FadeIn from "../components/FadeIn";
import "../styles/CareersPage.css";
import { Link } from "react-router-dom";

const CareersPage = () => {

  const scrollToPositions = () => {
    document
      .getElementById("positions")
      ?.scrollIntoView({
        behavior: "smooth",
      });
  };

  return (
    <section id="careers-page">

      {/* Hero */}

      <div className="careers-hero">

        <p className="section-label">
          CAREERS AT S3 DATACOM
        </p>

        <h1>
          Don't just start a career.
          <br />
          Build what's next.
          <br />
          With <span>Us</span>.
        </h1>

        <p className="hero-description">
          Build AI-native platforms,
          learn by creating real products,
          and grow with a team invested
          in your future.
        </p>

        <div className="hero-buttons">

          <button
            id="position-btn"
            onClick={scrollToPositions}
          >
            View Open Positions
            <span> ↓ </span>
          </button>

          {/* Route to your Training Program page */}

          <Link to="/training-program">
            <button id="trainee-btn">
              Training Programme
              <span> → </span>
            </button>
          </Link>

        </div>

      </div>

      {/* Open Positions */}
    <FadeIn>
      <div id="positions">

        <p className="section-label">
          OPEN POSITIONS
        </p>

        <div className="job-card">

          <p className="job-status">
            1 OPEN ROLE
          </p>

          <h2>
            Trainee Software Engineer
          </h2>

          <p className="job-description">
            Start your engineering career with a
            six-month programme involving training
            and project-based internship experience.
          </p>

          <div className="job-meta">

            <div>
              <span>📍</span>
              Hyderabad
            </div>

            <div>
              <span>💼</span>
              Internship
            </div>

            <div>
              <span>🧑</span>
              Freshers
            </div>

          </div>

        </div>

      </div>
    </FadeIn>
      {/* Culture */}
    <FadeIn>
      <div className="culture-section">

        <p className="section-label">
          WORKPLACE CULTURE
        </p>

        <h2>
          How we work together.
        </h2>

        <div className="culture-grid">

          <div className="culture-card">

            <span>01</span>

            <h3>
              Learning by Building
            </h3>

            <p>
              Engineers learn by shipping
              real features with guidance,
              review and support.
            </p>

          </div>

          <div className="culture-card">

            <span>02</span>

            <h3>
              Clear Feedback
            </h3>

            <p>
              Code reviews, honest conversations
              and continuous growth.
            </p>

          </div>

          <div className="culture-card">

            <span>03</span>

            <h3>
              Ownership
            </h3>

            <p>
              Every engineer owns their work
              from requirement to release.
            </p>

          </div>

        </div>

      </div>
    </FadeIn>
      {/* Training CTA */}

      <div className="training-cta">

        <h2>
          Starting out? Train with us.
        </h2>

        <p>
          Join a six-month programme that takes
          you from free training to a paid internship.
        </p>

        <Link to="/training-program">
          <button className="career-btn">
            Explore Programme →
          </button>
        </Link>

      </div>

      {/* Contact CTA */}

      <div className="career-contact">

        <h2>
          Ready to build what's next?
        </h2>

        <Link to="/contact">
          <button className="career-btn">
            Talk To Us ↗
          </button>
        </Link>

      </div>

    </section>
  );
};

export default CareersPage;