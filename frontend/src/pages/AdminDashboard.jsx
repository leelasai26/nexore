
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();

  const [courses, setCourses] = useState([
    { id: 1, title: "Web Development", instructor: "John Smith", price: 999 },
    { id: 2, title: "Python Programming", instructor: "David Miller", price: 799 },
    { id: 3, title: "Java Programming", instructor: "Robert Brown", price: 899 }
  ]);

  const [title, setTitle] = useState("");
  const [instructor, setInstructor] = useState("");
  const [price, setPrice] = useState("");
  const [editId, setEditId] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !instructor.trim() || price === "") {
      alert("Please fill all fields");
      return;
    }

    if (editId !== null) {
      setCourses(courses.map((course) =>
        course.id === editId
          ? { ...course, title, instructor, price: Number(price) }
          : course
      ));
      alert("Course updated successfully!");
      setEditId(null);
    } else {
      const newCourse = {
        id: Date.now(),
        title,
        instructor,
        price: Number(price)
      };

      setCourses([...courses, newCourse]);
      alert("Course added successfully!");
    }

    setTitle("");
    setInstructor("");
    setPrice("");
  };

  const handleEdit = (course) => {
    setTitle(course.title);
    setInstructor(course.instructor);
    setPrice(course.price);
    setEditId(course.id);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this course?")) {
      setCourses(courses.filter((course) => course.id !== id));
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f1f5f9",
      padding: "30px 5%",
      fontFamily: "Arial"
    }}>

      <header style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "15px",
        background: "#1e40af",
        color: "white",
        padding: "20px",
        borderRadius: "10px"
      }}>
        <h1>LearnHub Admin Dashboard</h1>
        <button
          onClick={() => navigate("/")}
          style={buttonStyle}
        >
          Back to Home
        </button>
      </header>

      <h2 style={{ marginTop: "30px" }}>Manage Courses</h2>

      <div style={{
        background: "white",
        padding: "25px",
        borderRadius: "12px",
        marginTop: "20px"
      }}>
        <h3>{editId !== null ? "Edit Course" : "Add New Course"}</h3>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Course Name"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={inputStyle}
            required
          />

          <input
            type="text"
            placeholder="Instructor Name"
            value={instructor}
            onChange={(e) => setInstructor(e.target.value)}
            style={inputStyle}
            required
          />

          <input
            type="number"
            placeholder="Course Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            style={inputStyle}
            min="0"
            required
          />

          <button type="submit" style={buttonStyle}>
            {editId !== null ? "Update Course" : "Add Course"}
          </button>

          {editId !== null && (
            <button
              type="button"
              onClick={() => {
                setEditId(null);
                setTitle("");
                setInstructor("");
                setPrice("");
              }}
              style={{ ...buttonStyle, background: "#64748b", marginLeft: "10px" }}
            >
              Cancel
            </button>
          )}
        </form>
      </div>

      <h2 style={{ marginTop: "35px" }}>All Courses ({courses.length})</h2>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "20px",
        marginTop: "20px"
      }}>
        {courses.map((course) => (
          <div key={course.id} style={{
            background: "white",
            padding: "22px",
            borderRadius: "12px",
            boxShadow: "0 3px 10px rgba(0,0,0,0.08)"
          }}>
            <h3>{course.title}</h3>
            <p>Instructor: {course.instructor}</p>
            <p>Price: ₹{course.price}</p>

            <button
              onClick={() => handleEdit(course)}
              style={buttonStyle}
            >
              Edit
            </button>

            <button
              onClick={() => handleDelete(course.id)}
              style={{ ...buttonStyle, background: "#dc2626", marginLeft: "10px" }}
            >
              Delete
            </button>
          </div>
        ))}
      </div>

    </div>
  );
}

const buttonStyle = {
  padding: "11px 18px",
  background: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "7px",
  cursor: "pointer"
};

const inputStyle = {
  display: "block",
  width: "100%",
  maxWidth: "450px",
  padding: "12px",
  margin: "12px 0",
  border: "1px solid #cbd5e1",
  borderRadius: "7px",
  boxSizing: "border-box"
};

export default AdminDashboard;
