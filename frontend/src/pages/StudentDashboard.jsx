
import React, { useState } from "react";
import "./StudentDashboard.css";

function StudentDashboard() {
  const [search, setSearch] = useState("");

  const courses = [
    {
      id: 1,
      title: "Complete React Development Bootcamp",
      instructor: "John Smith",
      category: "Web Development",
      progress: 70,
      duration: "12 hours",
      lessons: 45,
      level: "Beginner",
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600"
    },
    {
      id: 2,
      title: "Python Programming Masterclass",
      instructor: "David Wilson",
      category: "Programming",
      progress: 30,
      duration: "15 hours",
      lessons: 52,
      level: "Beginner",
      image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=600"
    },
    {
      id: 3,
      title: "Node.js Backend Development",
      instructor: "Alex Johnson",
      category: "Backend Development",
      progress: 0,
      duration: "10 hours",
      lessons: 38,
      level: "Intermediate",
      image: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=600"
    },
    {
      id: 4,
      title: "Modern JavaScript Complete Guide",
      instructor: "Sarah Williams",
      category: "Web Development",
      progress: 45,
      duration: "9 hours",
      lessons: 32,
      level: "Beginner",
      image: "https://images.unsplash.com/photo-1579567761406-4684ee0c75b6?w=600"
    },
    {
      id: 5,
      title: "UI UX Design Fundamentals",
      instructor: "Michael Brown",
      category: "Design",
      progress: 20,
      duration: "8 hours",
      lessons: 28,
      level: "Beginner",
      image: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=600"
    },
    {
      id: 6,
      title: "Full Stack Web Development",
      instructor: "Emily Davis",
      category: "Web Development",
      progress: 0,
      duration: "20 hours",
      lessons: 60,
      level: "Intermediate",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600"
    }
  ];

  const [selectedCourse, setSelectedCourse] = useState(null);

  const filteredCourses = courses.filter(course =>
    course.title.toLowerCase().includes(search.toLowerCase()) ||
    course.category.toLowerCase().includes(search.toLowerCase())
  );

  const completedCount = courses.filter(
    course => course.progress === 100
  ).length;

  const averageProgress = Math.round(
    courses.reduce((total, course) => total + course.progress, 0) /
    courses.length
  );

  return (
    <div className="dashboard">

      {/* SIDEBAR */}
      <aside className="sidebar">
        <h2 className="logo">✦ udemy</h2>

        <nav>
          <a className="active" href="#dashboard">⌂ Dashboard</a>
          <a href="#courses">▷ My Courses</a>
          <a href="#courses">♡ Wishlist</a>
          <a href="#profile">♧ Certificates</a>
          <a href="#profile">⚙ Settings</a>
          <a href="/login">⇥ Logout</a>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-emoji">🎓</div>
          <h3>Keep Learning!</h3>
          <p>Improve your skills every day.</p>
          <a href="#courses" className="explore-btn">
            Explore Courses →
          </a>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content" id="dashboard">

        {/* NAVBAR */}
        <header className="navbar">
          <input
            type="search"
            placeholder="🔍 Search courses..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />

          <div className="profile-small">
            <span className="notification">🔔</span>
            <span className="avatar">S</span>
            <strong>Student</strong>
          </div>
        </header>

        {/* WELCOME BANNER */}
        <section className="welcome-banner">
          <div>
            <span className="welcome-label">YOUR LEARNING SPACE</span>
            <h1>Welcome back, Student! 👋</h1>
            <p>
              Continue your learning journey and achieve your goals.
            </p>
            <a href="#courses" className="primary-btn">
              Explore My Courses →
            </a>
          </div>
          <div className="banner-icon">🎓</div>
        </section>

        {/* STATISTICS */}
        <section className="stats-grid">
          <div className="stat-card">
            <span>📚</span>
            <div>
              <h2>{courses.length}</h2>
              <p>Enrolled Courses</p>
            </div>
          </div>

          <div className="stat-card">
            <span>🏆</span>
            <div>
              <h2>{completedCount}</h2>
              <p>Completed Courses</p>
            </div>
          </div>

          <div className="stat-card">
            <span>📈</span>
            <div>
              <h2>{averageProgress}%</h2>
              <p>Average Progress</p>
            </div>
          </div>
        </section>

        {/* OVERALL PROGRESS */}
        <section className="learning-section">
          <h2>My Learning Progress</h2>

          <div className="progress-card">
            <div className="progress-circle">
              {averageProgress}%
            </div>

            <div className="progress-description">
              <h3>Keep up the good work!</h3>
              <p>You are making progress in your learning journey.</p>
            </div>

            <div className="overall-track">
              <div
                className="progress-fill"
                style={{ width: `${averageProgress}%` }}
              />
            </div>
          </div>
        </section>

        {/* COURSE DETAILS */}
        <section className="courses-section" id="courses">
          <div className="section-heading">
            <div>
              <h2>My Enrolled Courses</h2>
              <p>Continue learning from where you stopped.</p>
            </div>
            <span className="course-count">
              {filteredCourses.length} Courses
            </span>
          </div>

          <div className="course-grid">
            {filteredCourses.map(course => (
              <div className="course-card" key={course.id}>

                <div className="course-image">
                  <img
                    src={course.image}
                    alt={course.title}
                  />
                  <span className="level-tag">{course.level}</span>
                </div>

                <div className="course-info">
                  <span className="category">
                    {course.category}
                  </span>

                  <h3>{course.title}</h3>

                  <p className="instructor">
                    👤 {course.instructor}
                  </p>

                  <div className="course-meta">
                    <span>⏱ {course.duration}</span>
                    <span>📖 {course.lessons} Lessons</span>
                  </div>

                  <div className="course-progress">
                    <div className="progress-track">
                      <div
                        className="progress-fill"
                        style={{ width: `${course.progress}%` }}
                      />
                    </div>
                    <strong>{course.progress}%</strong>
                  </div>

                  <button
                    className="continue-btn"
                    onClick={() => setSelectedCourse(course)}
                  >
                    {course.progress === 0
                      ? "Start Learning →"
                      : course.progress === 100
                      ? "Review Course →"
                      : "Continue Learning →"}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filteredCourses.length === 0 && (
            <div className="no-results">
              No courses found. Try another search.
            </div>
          )}
        </section>

        {/* COURSE DETAILS POPUP */}
        {selectedCourse && (
          <div
            className="modal-overlay"
            onClick={() => setSelectedCourse(null)}
          >
            <div
              className="course-modal"
              onClick={e => e.stopPropagation()}
            >
              <button
                className="close-btn"
                onClick={() => setSelectedCourse(null)}
              >
                ✕
              </button>

              <img
                src={selectedCourse.image}
                alt={selectedCourse.title}
              />

              <span className="category">
                {selectedCourse.category}
              </span>

              <h2>{selectedCourse.title}</h2>
              <p>Instructor: {selectedCourse.instructor}</p>
              <p>Level: {selectedCourse.level}</p>
              <p>Duration: {selectedCourse.duration}</p>
              <p>Lessons: {selectedCourse.lessons}</p>
              <p>Course Progress: {selectedCourse.progress}%</p>

              <button
                className="continue-btn"
                onClick={() => alert("Learning page will be connected next!")}
              >
                Start Learning →
              </button>
            </div>
          </div>
        )}

      </main>

      {/* RIGHT PANEL */}
      <aside className="right-panel" id="profile">

        <div className="profile-card">
          <div className="large-avatar">S</div>
          <h2>Student</h2>
          <span className="student-badge">Student Account</span>

          <div className="profile-stats">
            <div>
              <strong>{courses.length}</strong>
              <span>Courses</span>
            </div>
            <div>
              <strong>{completedCount}</strong>
              <span>Completed</span>
            </div>
          </div>
        </div>

        <div className="quick-links">
          <h2>⚡ Quick Links</h2>
          <a href="#courses">▣ Browse Courses →</a>
          <a href="#courses">♡ My Wishlist →</a>
          <a href="#profile">♧ My Certificates →</a>
          <a href="#profile">⚙ Account Settings →</a>
          <a href="#profile">? Help & Support →</a>
        </div>

        <div className="achievement-card">
          <span>🏆</span>
          <div>
            <h3>You're on track!</h3>
            <p>Complete more courses and earn certificates.</p>
          </div>
        </div>

      </aside>

    </div>
  );
}

export default StudentDashboard;
