import { Link } from "react-router-dom";
import { FaUniversity } from "react-icons/fa";

import "../styles/Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="navbar-logo">

        <FaUniversity className="logo-icon" />

        <h2>Blockchain Voting</h2>

      </div>

      <div className="navbar-links">

        <Link to="/">Home</Link>

        <Link to="/about">About</Link>

        <Link to="/results">Results</Link>

      </div>

    </nav>
  );
}

export default Navbar;