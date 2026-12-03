import FadeIn from "../components/FadeIn";
import "../styles/InsightsPage.css";
import { Link } from "react-router-dom";

const InsightsPage = () => {
  return (
    <>
      <section id="insights-page">

        <div className="insights-hero">

          <p className="section-label">
            INSIGHTS · SIGNALS AND THINKING
          </p>

          <h1>
            Ideas for a simpler,
            <br />
            smarter everyday<span>.</span>
          </h1>

          <p className="hero-description">
            Technology articles, company updates,
            hiring news and career guidance from
            the S3 Datacom Solutions team.
          </p>

        </div>

        {/* Featured Article */}
        <FadeIn>
        <div className="featured-article">

          <p className="article-type">
            FEATURED ARTICLE
          </p>

          <h2>
            Useful AI starts with
            strong foundations.
          </h2>

          <p>
            A practical framework for moving
            from an AI idea to an accountable
            production system.
          </p>

        </div>
        </FadeIn>
        {/* Articles Grid */}
        <FadeIn>
        <div className="articles-grid">

          <div className="article-card">

            <p className="category">
              Technology Insight
            </p>

            <h3>
              From automated tasks to
              connected operations
            </h3>

            <p>
              Why isolated scripts create limited
              value and what changes when workflows
              share context.
            </p>

          </div>

          <div className="article-card">

            <p className="category">
              Engineering
            </p>

            <h3>
              Building AI-first platforms
            </h3>

            <p>
              Creating intelligent systems
              that continuously improve over time.
            </p>

          </div>

          <div className="article-card">

            <p className="category">
              Career Guidance
            </p>

            <h3>
              Skills every modern
              developer needs
            </h3>

            <p>
              Problem solving, communication
              and architecture matter as much as code.
            </p>

          </div>

          <div className="article-card">

            <p className="category">
              Product Thinking
            </p>

            <h3>
              Solving real problems first
            </h3>

            <p>
              Why successful products begin
              with understanding people.
            </p>

          </div>

          <div className="article-card">

            <p className="category">
              Startup Growth
            </p>

            <h3>
              Building scalable systems
            </h3>

            <p>
              Designing products that
              grow without breaking.
            </p>

          </div>

          <div className="article-card">

            <p className="category">
              Company Update
            </p>

            <h3>
              What's next at S3 Datacom
            </h3>

            <p>
              Expanding intelligence across
              industries and communities.
            </p>

          </div>

        </div>
        </FadeIn>
        {/* CTA */}

        <div className="insights-cta">

          <h2>
            Want to build what's next?
          </h2>

          <Link to="/contact">
            <button className="cta-btn">
              Talk To Us ↗
            </button>
          </Link>

        </div>

      </section>
    </>
  );
};

export default InsightsPage;