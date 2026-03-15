import { Link } from "react-router-dom";
import "../styles/main.css";

function Landing() {
  return (
    <div className="container">

      <div className="card">

        <h1>Welcome to PopX</h1>

        <p>
          Lorem ipsum dolor sit amet,
          consectetur adipiscing elit.
        </p>

        <Link to="/signup">
          <button className="primary-btn">
            Create Account
          </button>
        </Link>

        <Link to="/login">
          <button className="secondary-btn">
            Already Registered? Login
          </button>
        </Link>

      </div>

    </div>
  );
}

export default Landing;