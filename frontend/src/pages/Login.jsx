
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../index.css";

function Login() {
  const [role, setRole] = useState("student");

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h1>Welcome Back!</h1>
        <p>Login to continue learning.</p>

        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="student">Student Login</option>
          <option value="admin">Admin Login</option>
        </select>

        <input type="email" placeholder="Enter Email" />
        <input type="password" placeholder="Enter Password" />

        <button onClick={() => alert(role + " login selected")}>
          Login
        </button>

        <p>Don't have an account? <Link to="/register">Register</Link></p>
        <Link to="/">Back to Home</Link>
      </div>
    </div>
  );
}

export default Login;
