import { Link } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <h2>BlogSphere</h2>
      </div>

      <div className="navbar-links">
        <Link to="/">HOME</Link>
        <Link to="/create">POST</Link>
        <Link to="/login">LOGIN</Link>
        <Link to="/register">REGISTER</Link>
      </div>
    </nav>
  );
}

export default Navbar;
