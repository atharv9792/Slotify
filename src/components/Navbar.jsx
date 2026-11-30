import "./Navbar.css";
import { Link } from "react-router-dom";
function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        Slotify
      </div>

      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/locations">Locations</Link>
        <Link to="/bookings">My Bookings</Link>
      </div>

      <div className="navbar-actions">
        <button className="login-btn">Login</button>
        <button className="signup-btn">Sign Up</button>
      </div>
    </nav>
  );
}

export default Navbar;
