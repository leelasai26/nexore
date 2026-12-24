
import React from "react";
import { Link } from "react-router-dom";
import "../index.css";

function Register() {
  return (
    <div className="auth-container">
      <div className="auth-box">
        <h1>Create Account</h1>
        <p>Join LearnHub today!</p>

        <input type="text" placeholder="Full Name" />
        <input type="email" placeholder="Email Address" />
        <input type="password" placeholder="Create Password" />

        <select>
          <option value="student">Student</option>
        </select>

        <button onClick={() => alert("Registration UI ready!")}>
          Register
        </button>

        <p>Already have an account? <Link to="/login">Login</Link></p>
        <Link to="/">Back to Home</Link>
      </div>
    </div>
  );
}

export default Register;
