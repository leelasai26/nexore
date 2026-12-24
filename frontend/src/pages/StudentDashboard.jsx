
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./StudentDashboard.css";

function StudentDashboard() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [studentName, setStudentName] = useState("Student");
  const [loading, setLoading] = useState(true);

  const courses = [
    {
      id: 1,
      title: "Web Development",
      instructor: "John Smith",
      progress: 40,
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500"
    },
    {
      id: 2,
      title: "Python Programming",
      instructor: "David Miller",
      progress: 60,
      image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=500"
    },
    {
      id: 3,
      title: "Java Programming",
      instructor: "Robert Brown",
      progress: 25,
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500"
    },
    {
      id: 4,
      title: "Data Science",
      instructor: "Sarah Wilson",
      progress: 70,
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500"
    },
    {
      id: 5,
      title: "React JS",
      instructor: "Michael Lee",
      progress: 35,
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=500"
    },
    {
      id: 6,
      title: "Cyber Security",
      instructor: "James Anderson",
      progress: 50,
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=500"
    }
  ];

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem("learnhub_token");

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

        setStudentName(data.name);

        localStorage.setItem(
          "learnhub_current_user",
          JSON.stringify({
            name: data.name,
            email: data.email,
            role: "student"
          })
        );

      } catch (error) {
        console.log("Profile loading error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("learnhub_token");
    localStorage.removeItem("learnhub_current_user");
    navigate("/login");
  };

  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return <h2 style={{ textAlign: "center" }}>Loading Dashboard...</h2>;
  }

  return (
    <div className="dashboard-container">

      <div className="dashboard-header">
        <div>
          <h1>Welcome back, {studentName}!</h1>
          <p>Continue your learning journey with LearnHub.</p>
        </div>

        <button onClick={handleLogout}>
          Logout
        </button>
      </div>

      <h2>My Learning Dashboard</h2>

      <input
        type="text"
        placeholder="Search courses..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "100%",
          maxWidth: "400px",
          padding: "12px",
          marginBottom: "25px",
          border: "1px solid #ccc",
          borderRadius: "8px",
          fontSize: "16px"
        }}
      />

      <div className="course-grid">

        {filteredCourses.length > 0 ? (
          filteredCourses.map((course) => (
            <div className="course-card" key={course.id}>

              <img src={course.image} alt={course.title} />

              <div className="course-info">

                <h3>{course.title}</h3>

                <p>Instructor: {course.instructor}</p>

                <p>Progress: {course.progress}%</p>

                <progress
                  value={course.progress}
                  max="100"
                />

                <button
                  onClick={() => navigate(`/course/${course.id}`)}
                >
                  View Course
                </button>

              </div>
            </div>
          ))
        ) : (
          <p>No courses found. Try another course name.</p>
        )}

      </div>

    </div>
  );
}

export default StudentDashboard;
