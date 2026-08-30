import "../styles/Home.css";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import {
  FaLock,
  FaVoteYea,
  FaShieldAlt,
  FaChartBar
} from "react-icons/fa";

function Home() {
  return (
    <div className="home">

    
      {/* Hero Section */}

      <motion.div

        className="hero"

        initial={{ opacity: 0, y: 60 }}

        animate={{ opacity: 1, y: 0 }}

        transition={{ duration: 1 }}

      >

        <h1>

          Blockchain Online

          <span> Voting System</span>

        </h1>

        <p>

          Secure • Transparent • Immutable

        </p>

        <div className="button-group">

          <Link to="/student">

            <button className="student">

              Student Login

            </button>

          </Link>

          <Link to="/admin">

            <button className="admin">

              Admin Login

            </button>

          </Link>

          <Link to="/results">

            <button className="result">

              View Results

            </button>

          </Link>

        </div>

      </motion.div>

      {/* Feature Cards */}

      <div className="features">

        <motion.div

          className="card"

          whileHover={{ scale: 1.08 }}

        >

          <FaLock />

          <h3>OTP Authentication</h3>

          <p>

            Secure login through email verification.

          </p>

        </motion.div>

        <motion.div

          className="card"

          whileHover={{ scale: 1.08 }}

        >

          <FaShieldAlt />

          <h3>Blockchain Security</h3>

          <p>

            Votes stored securely on blockchain.

          </p>

        </motion.div>

        <motion.div

          className="card"

          whileHover={{ scale: 1.08 }}

        >

          <FaVoteYea />

          <h3>Digital Voting</h3>

          <p>

            Fast and transparent online elections.

          </p>

        </motion.div>

        <motion.div

          className="card"

          whileHover={{ scale: 1.08 }}

        >

          <FaChartBar />

          <h3>Live Results</h3>

          <p>

            Blockchain verified election results.

          </p>

        </motion.div>

      </div>

    </div>
  );
}

export default Home;