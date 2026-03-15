import { useNavigate } from "react-router-dom";
import "../styles/main.css";

function Login() {

  const navigate = useNavigate();

  const handleLogin = () => {
    navigate("/profile");
  };

  return (
    <div className="container">
      <div className="card">

        <h2>Signin to your PopX account</h2>

        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

        <input
          type="email"
          placeholder="Enter email address"
          className="input"
        />

        <input
          type="password"
          placeholder="Enter password"
          className="input"
        />

        <button className="login-btn" onClick={handleLogin}>
          Login
        </button>

      </div>
    </div>
  );
}

export default Login;