
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import StudentDashboard from "./pages/StudentDashboard";
import CourseDetails from "./pages/CourseDetails";
import Profile from "./pages/Profile";
import AdminDashboard from "./pages/AdminDashboard";

import "./App.css";

function Home() {
  const courses = [
    {
      id: 1,
      title: "Complete Web Development",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600"
    },
    {
      id: 2,
      title: "Python Programming",
      image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=600"
    },
    {
      id: 3,
      title: "React JS Complete Course",
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600"
    },
    {
      id: 4,
      title: "Java Programming",
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600"
    },
    {
      id: 5,
      title: "UI UX Design",
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600"
    },
    {
      id: 6,
      title: "Data Science",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600"
    }
  ];

  return (
    <div className="home-page">

      <nav className="navbar">
        <h2>LearnHub</h2>

        <div>
          <Link to="/">Home</Link>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
          <Link to="/student">Dashboard</Link>
          <Link to="/profile">Profile</Link>
          <Link to="/admin">Admin</Link>
        </div>
      </nav>

      <section className="hero-section">
        <h1>Learn Without Limits</h1>

        <p>
          Build your skills and achieve your goals with LearnHub.
        </p>

        <Link to="/student">
          <button>Explore Courses</button>
        </Link>
      </section>

      <section className="courses-section">

        <h2>Popular Courses</h2>

        <div className="course-grid">

          {courses.map((course) => (
            <div className="course-card" key={course.id}>

              <img
                src={course.image}
                alt={course.title}
              />

              <div className="course-info">

                <h3>{course.title}</h3>

                <Link to={`/course/${course.id}`}>
                  <button>View Course</button>
                </Link>

              </div>
            </div>
          ))}

        </div>
      </section>

      <footer>
        <p>© 2026 LearnHub. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/student" element={<StudentDashboard />} />

        <Route
          path="/student-dashboard"
          element={<StudentDashboard />}
        />

        <Route
          path="/course/:id"
          element={<CourseDetails />}
        />

        <Route path="/profile" element={<Profile />} />

        <Route path="/admin" element={<AdminDashboard />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;
