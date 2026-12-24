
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

// HOME PAGE
function Home() {
  const courses = [
    {
      title: "Complete Web Development",
      instructor: "John Smith",
      price: "₹499",
      category: "Development"
    },
    {
      title: "Python Programming",
      instructor: "David Miller",
      price: "₹399",
      category: "Programming"
    },
    {
      title: "React JS Complete Course",
      instructor: "Sarah Wilson",
      price: "₹599",
      category: "Web Development"
    },
    {
      title: "Java Programming",
      instructor: "Robert",
      price: "₹499",
      category: "Programming"
    },
    {
      title: "UI UX Design",
      instructor: "Jessica",
      price: "₹699",
      category: "Design"
    },
    {
      title: "Data Science",
      instructor: "Michael",
      price: "₹799",
      category: "Technology"
    }
  ];

  return (
    <div className="home-page">

      <nav className="navbar">
        <h2>LearnHub</h2>

        <input
          type="text"
          placeholder="Search for courses..."
        />

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
          <Link to="/student">Dashboard</Link>
        </div>
      </nav>

      <section className="hero">
        <h1>Learn Without Limits</h1>

        <p>
          Build your skills with expert-led online courses.
        </p>

        <Link to="/login">
          <button>Explore Courses</button>
        </Link>
      </section>

      <section className="categories">
        <h2>Explore Categories</h2>

        <div className="category-list">
          <span>Web Development</span>
          <span>Programming</span>
          <span>Data Science</span>
          <span>Design</span>
          <span>Business</span>
        </div>
      </section>

      <section className="courses">
        <h2>Popular Courses</h2>

        <div className="course-list">
          {courses.map((course, index) => (
            <div className="course-card" key={index}>

              <div className="course-image">
                📚
              </div>

              <div className="course-info">
                <small>{course.category}</small>

                <h3>{course.title}</h3>

                <p>{course.instructor}</p>

                <h3>{course.price}</h3>

                <Link to="/login">
                  <button>View Course</button>
                </Link>
              </div>

            </div>
          ))}
        </div>
      </section>

      <footer>
        <h2>LearnHub</h2>
        <p>Learn today. Lead tomorrow.</p>
        <p>© 2026 LearnHub. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

// MAIN APP
function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/student"
          element={<StudentDashboard />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
