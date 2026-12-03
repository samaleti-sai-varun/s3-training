import "../styles/Navbar.css";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const scrollToSection = (id) =>{
    navigate("/");
    setTimeout(()=>{
      const section=document.getElementById(id);
      if(section)
      {
        section.scrollIntoView({
          behavior: "smooth"
        });
      }
    },100);
  };
  return (
    <nav>
      <div className="left">
        <div className="logo">
          <img src="/s3-logo2.png" alt="logo" />
        </div>

        <div className="company">
          <h5>S3 DATACOM SOLUTIONS</h5>
          <p>CONNECT • INTEGRATE • TRANSFORM</p>
        </div>
      </div>

      <div className="menu">
        <ul>
          <li onClick={()=>scrollToSection("home")}>
            Home
          </li>

          <li onClick={()=>scrollToSection("what-we-build")}>
            What We Build
          </li>

          <li onClick={()=>scrollToSection("how-we-build")}>
            How We Build
          </li>

          <li>
            <Link to="/solutions">
              Solutions
            </Link>
          </li>

          <li>
            <Link to="/insights">
              Insights
            </Link>
          </li>

          <li>
            <Link to="/careers">
              Careers
            </Link>
          </li>
        </ul>
      </div>

      <div className="contact-button">
        <Link to="/contact">
          <button>
            Talk to us <span>↗</span>
          </button>
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;