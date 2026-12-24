
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../index.css";

function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const token = localStorage.getItem("learnhub_token");

  useEffect(() => {
    const fetchProfile = async () => {
      if (!token) {
        navigate("/login");
        return;
      }

      try {
        const response = await fetch(
          "http://localhost:5000/api/auth/me",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const data = await response.json();

        if (!response.ok) {
          localStorage.removeItem("learnhub_token");
          localStorage.removeItem("learnhub_current_user");
          navigate("/login");
          return;
        }

        setUser(data);
        setName(data.name);
        setEmail(data.email);

      } catch (err) {
        setError("Unable to load profile.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate, token]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/profile",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ name, email })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Profile update failed.");
        return;
      }

      setUser(data.user);
      setName(data.user.name);
      setEmail(data.user.email);

      localStorage.setItem(
        "learnhub_current_user",
        JSON.stringify({
          name: data.user.name,
          email: data.user.email,
          role: "student"
        })
      );

      setEditing(false);
      setMessage("Profile updated successfully!");

    } catch (err) {
      setError("Unable to connect to server.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("learnhub_token");
    localStorage.removeItem("learnhub_current_user");
    navigate("/login");
  };

  if (loading) {
    return <h2 style={{ textAlign: "center" }}>Loading Profile...</h2>;
  }

  if (error && !user) {
    return <p style={{ textAlign: "center", color: "red" }}>{error}</p>;
  }

  if (!user) return null;

  return (
    <div className="auth-container">
      <div className="auth-box">

        <h1>My Profile</h1>
        <p>Welcome to your LearnHub profile!</p>

        {message && (
          <p style={{ color: "green" }}>{message}</p>
        )}

        {error && (
          <p style={{ color: "red" }}>{error}</p>
        )}

        {editing ? (
          <form onSubmit={handleUpdate}>

            <h3>Edit Student Details</h3>

            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <button type="submit">
              Save Changes
            </button>

            <button
              type="button"
              onClick={() => {
                setName(user.name);
                setEmail(user.email);
                setEditing(false);
                setError("");
              }}
              style={{ marginTop: "12px" }}
            >
              Cancel
            </button>

          </form>
        ) : (
          <div style={{ textAlign: "left", margin: "25px 0" }}>

            <h3>Student Details</h3>

            <p><strong>Name:</strong> {user.name}</p>

            <p><strong>Email:</strong> {user.email}</p>

            <p><strong>Role:</strong> Student</p>

            <button onClick={() => {
              setMessage("");
              setEditing(true);
            }}>
              Edit Profile
            </button>

          </div>
        )}

        <button onClick={() => navigate("/student")}>
          Back to Dashboard
        </button>

        <button
          onClick={handleLogout}
          style={{ marginTop: "12px" }}
        >
          Logout
        </button>

      </div>
    </div>
  );
}

export default Profile;
