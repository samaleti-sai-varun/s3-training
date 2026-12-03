import "../styles/Home.css";
import { Link } from "react-router-dom";

function Home() {
  return (
    <section id="home">
      <div id="home-content">

        <h1>S3 DATACOM SOLUTIONS</h1>

        <h3>
          CONNECT • INTEGRATE • TRANSFORM
        </h3>

        <p id="content">
          AI-driven applications that simplify everyday life for citizens and give local businesses the tools to thrive.
          Built in Hyderabad, India.
        </p>

        
          <Link to="/contact" id="contact-link">
          <button id="hero-btn">Talk to us <span>↗</span></button>
          </Link>
        

      </div>
    </section>
  );
}

export default Home;