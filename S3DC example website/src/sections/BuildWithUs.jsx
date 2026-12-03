import "../styles/BuildWithUs.css";
import { Link } from "react-router-dom";

const BuildWithUs = () => {
  return (
    <section id="build-with-us">

      <p className="section-label">
        BUILD WITH US
      </p>

      <div className="build-content">

        <h2>
          Great products are built
          by curious people<span>.</span>
        </h2>

        <p>
          We are building AI-native products that solve
          real problems for citizens, communities and
          businesses. If you're excited about technology,
          learning and creating impactful solutions,
          we'd love to hear from you.
        </p>

        <div className="build-buttons">

          <Link to="/careers">
            <button className="join-btn">
              Join The Team <span>↗</span>
            </button>
          </Link>

          <Link to="/contact">
            <button className="talk-btn">
              Talk To Us <span>↗</span>
            </button>
          </Link>

        </div>

      </div>

    </section>
  );
};

export default BuildWithUs;