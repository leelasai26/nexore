
const express = require("express");
const Course = require("../models/Course");

const router = express.Router();

// GET ALL COURSES
router.get("/", async (req, res) => {
  try {
    const courses = await Course.find();
    res.status(200).json(courses);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

// GET SINGLE COURSE
router.get("/:id", async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({
        message: "Course not found"
      });
    }

    res.status(200).json(course);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

// ADD NEW COURSE
router.post("/", async (req, res) => {
  try {
    const newCourse = new Course(req.body);

    const savedCourse = await newCourse.save();

    res.status(201).json({
      message: "Course added successfully",
      course: savedCourse
    });

  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});

module.exports = router;
