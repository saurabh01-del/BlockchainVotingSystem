import {
  FaShieldAlt,
  FaLock,
  FaCube,
  FaVoteYea
} from "react-icons/fa";

import "../styles/About.css";

function About() {

  return (

    <div className="about-page">

      <div className="about-container">

        <h1>About Blockchain Voting</h1>

        <p className="subtitle">

          Secure • Transparent • Tamper-Proof Digital Elections

        </p>

        <div className="about-grid">

          <div className="about-card">

            <FaShieldAlt className="about-icon"/>

            <h2>Secure Voting</h2>

            <p>

              Every vote is protected using blockchain technology,
              ensuring complete integrity and security.

            </p>

          </div>

          <div className="about-card">

            <FaCube className="about-icon"/>

            <h2>Blockchain Powered</h2>

            <p>

              Votes are stored as immutable blockchain transactions
              that cannot be modified or deleted.

            </p>

          </div>

          <div className="about-card">

            <FaLock className="about-icon"/>

            <h2>Transparent</h2>

            <p>

              Every transaction is verifiable while maintaining voter
              privacy and election fairness.

            </p>

          </div>

          <div className="about-card">

            <FaVoteYea className="about-icon"/>

            <h2>Digital Elections</h2>

            <p>

              Fast, paperless and secure online elections for
              universities and organizations.

            </p>

          </div>

        </div>

      </div>

    </div>

  );

}

export default About;