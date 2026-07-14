import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";

import "../styles/login.css";

function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
 const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await API.post("/auth/login", {
      email,
      password,
    });

   localStorage.setItem("token", response.data.token);

localStorage.setItem(
  "user",
  JSON.stringify(response.data.user)
);

console.log("Login Successful");

navigate("/dashboard");

  } catch (error) {
    console.log(error.response.data);
  }
};
return (
    <div className="login-container">
      <div className="login-card">

        <h1>💰 Expense Tracker</h1>

        <p className="welcome-text">
          Welcome Back
        </p>

        <form onSubmit={handleSubmit}>

          <div className="input-group">
            <label>Email</label>

            <input
  type="email"
  placeholder="Enter your email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>
          </div>

          <div className="input-group">
            <label>Password</label>

            <input
  type="password"
  placeholder="Enter your password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
/>
          </div>

          <button type="submit">
            Login
          </button>

        </form>

        <p className="register-text">
          Don't have an account?

          <Link to="/register">
            Register
          </Link>

        </p>

      </div>
      
    </div>

    
  );
}

export default Login;