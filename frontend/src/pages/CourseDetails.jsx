
import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./CourseDetails.css";

const courses = [
  {
    id: "1",
    title: "Complete Web Development Bootcamp",
    instructor: "Dr. Angela Yu",
    category: "Web Development",
    duration: "65 Hours",
    price: "₹499",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900",
    description: "Learn HTML, CSS, JavaScript and React from basics and build real-world websites.",
    modules: [
      { name: "Module 1: Introduction", lessons: ["Welcome to the Course", "How Websites Work", "Development Tools"] },
      { name: "Module 2: HTML Basics", lessons: ["HTML Introduction", "HTML Elements", "Forms and Tables"] },
      { name: "Module 3: CSS Basics", lessons: ["CSS Introduction", "Colors and Layouts", "Responsive Design"] },
      { name: "Module 4: JavaScript", lessons: ["JavaScript Basics", "Functions", "DOM Manipulation"] },
      { name: "Module 5: React", lessons: ["React Introduction", "Components", "React Hooks"] }
    ]
  },
  {
    id: "2",
    title: "Python Programming for Beginners",
    instructor: "Jose Portilla",
    category: "Programming",
    duration: "32 Hours",
    price: "₹399",
    image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=900",
    description: "Learn Python programming from scratch with simple examples and practical exercises.",
    modules: [
      { name: "Module 1: Python Introduction", lessons: ["Introduction to Python", "Installing Python", "First Python Program"] },
      { name: "Module 2: Python Basics", lessons: ["Variables", "Data Types", "Operators"] },
      { name: "Module 3: Control Statements", lessons: ["If Else", "For Loop", "While Loop"] },
      { name: "Module 4: Functions", lessons: ["Functions Introduction", "Parameters", "Return Values"] }
    ]
  },
  {
    id: "3",
    title: "Java Full Stack Development",
    instructor: "John Smith",
    category: "Programming",
    duration: "48 Hours",
    price: "₹599",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900",
    description: "Understand Java, backend development and frontend technologies through practical examples.",
    modules: [
      { name: "Module 1: Java Basics", lessons: ["Introduction to Java", "Variables", "Data Types"] },
      { name: "Module 2: OOP Concepts", lessons: ["Classes and Objects", "Inheritance", "Polymorphism"] },
      { name: "Module 3: Backend", lessons: ["Introduction to Backend", "Database Basics", "API Concepts"] }
    ]
  },
  {
    id: "4",
    title: "UI/UX Design Masterclass",
    instructor: "Sarah Wilson",
    category: "Design",
    duration: "28 Hours",
    price: "₹449",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=900",
    description: "Learn user interface and user experience design principles.",
    modules: [
      { name: "Module 1: Design Basics", lessons: ["Introduction to UI/UX", "Design Principles", "Color Theory"] },
      { name: "Module 2: Wireframes", lessons: ["Wireframe Basics", "User Flow", "Prototyping"] }
    ]
  },
  {
    id: "5",
    title: "React JS Complete Guide",
    instructor: "Maximilian",
    category: "Web Development",
    duration: "42 Hours",
    price: "₹499",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=900",
    description: "Learn React components, hooks, routing and build interactive applications.",
    modules: [
      { name: "Module 1: React Basics", lessons: ["What is React?", "Creating Components", "JSX"] },
      { name: "Module 2: React Hooks", lessons: ["useState", "useEffect", "Custom Hooks"] },
      { name: "Module 3: React Projects", lessons: ["Routing", "Working with APIs", "Final Project"] }
    ]
  },
  {
    id: "6",
    title: "Digital Marketing Course",
    instructor: "Alex Brown",
    category: "Marketing",
    duration: "20 Hours",
    price: "₹399",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900",
    description: "Understand digital marketing, social media and online promotion basics.",
    modules: [
      { name: "Module 1: Marketing Basics", lessons: ["Introduction", "Marketing Strategy", "Target Audience"] },
      { name: "Module 2: Online Marketing", lessons: ["SEO Basics", "Social Media", "Email Marketing"] }
    ]
  }
];

function CourseDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  const course = courses.find((item) => item.id === id) || courses[0];

  const [selectedLesson, setSelectedLesson] = useState(
    course.modules[0].lessons[0]
  );
  const [enrolled, setEnrolled] = useState(false);
  const [completedLessons, setCompletedLessons] = useState([]);

  const allLessons = course.modules.flatMap(
    (module) => module.lessons
  );

  const markCompleted = () => {
    if (!completedLessons.includes(selectedLesson)) {
      setCompletedLessons([...completedLessons, selectedLesson]);
    }
  };

  const progress = Math.round(
    (completedLessons.length / allLessons.length) * 100
  );

  return (
    <div className="course-details-page">

      <nav className="details-navbar">
        <h2 onClick={() => navigate("/student-dashboard")}>
          LearnHub
        </h2>

        <button onClick={() => navigate("/student-dashboard")}>
          ← Dashboard
        </button>
      </nav>

      <section className="details-hero">
        <div>
          <span className="course-category">{course.category}</span>

          <h1>{course.title}</h1>

          <p>{course.description}</p>

          <h4>Instructor: {course.instructor}</h4>

          <p>⏱ {course.duration}</p>

          <h2 className="course-price">{course.price}</h2>

          <button
            className="enroll-button"
            onClick={() => setEnrolled(true)}
            disabled={enrolled}
          >
            {enrolled ? "Enrolled Successfully ✓" : "Enroll Now"}
          </button>

          {enrolled && (
            <p className="success-message">
              You are enrolled in this demo course!
            </p>
          )}
        </div>

        <img
          className="details-hero-image"
          src={course.image}
          alt={course.title}
        />
      </section>

      <section className="learning-layout">

        <div className="video-section">
          <h2>Course Video Lessons</h2>

          <div className="video-player">
            <div className="play-symbol">▶</div>
            <h3>{selectedLesson}</h3>
            <p>Video lesson player</p>
            <small>Demo player – video content will be added later.</small>
          </div>

          <h3 className="current-lesson">
            Currently Selected: {selectedLesson}
          </h3>

          <button
            className="complete-button"
            onClick={markCompleted}
            disabled={completedLessons.includes(selectedLesson)}
          >
            {completedLessons.includes(selectedLesson)
              ? "Lesson Completed ✓"
              : "Mark Lesson as Completed"}
          </button>

          <div className="learning-progress">
            <div className="progress-heading">
              <strong>My Learning Progress</strong>
              <strong>{progress}%</strong>
            </div>

            <div className="progress-track">
              <div
                className="progress-value"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        <div className="syllabus-section">
          <h2>Course Syllabus</h2>

          <p>{allLessons.length} Lessons</p>

          {course.modules.map((module, index) => (
            <div className="module-card" key={index}>
              <h3>{module.name}</h3>

              {module.lessons.map((lesson, lessonIndex) => (
                <button
                  key={lessonIndex}
                  className={`lesson-button ${
                    selectedLesson === lesson ? "selected-lesson" : ""
                  }`}
                  onClick={() => setSelectedLesson(lesson)}
                >
                  <span>
                    {completedLessons.includes(lesson) ? "✓" : "▶"}
                  </span>
                  {lesson}
                </button>
              ))}
            </div>
          ))}
        </div>

      </section>

      <footer className="details-footer">
        © 2026 LearnHub. Keep Learning, Keep Growing!
      </footer>

    </div>
  );
}

export default CourseDetails;
