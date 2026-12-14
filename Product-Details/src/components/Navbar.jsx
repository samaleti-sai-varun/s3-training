import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <Link className="logo" to="/products">
        ProductHub
      </Link>

      <div className="nav-links">
        <Link to="/products">Products</Link>
      </div>
    </nav>
  );
}

export default Navbar;