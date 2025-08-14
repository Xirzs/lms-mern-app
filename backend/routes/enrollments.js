const express = require("express");
const Enrollment = require("../models/Enrollment");
const Course = require("../models/Course");
const User = require("../models/User");
const { auth } = require("../middleware/auth");

const router = express.Router();

// @route   POST /api/enrollments/:courseId
// @desc    Enroll in a course
// @access  Private
router.post("/:courseId", auth, async (req, res) => {
  try {
    const courseId = req.params.courseId;
    const studentId = req.user._id;

    // Check if course exists
    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    // Check if already enrolled
    const existingEnrollment = await Enrollment.findOne({
      student: studentId,
      course: courseId,
    });

    if (existingEnrollment) {
      return res
        .status(400)
        .json({ message: "Already enrolled in this course" });
    }

    // Create enrollment
    const enrollment = new Enrollment({
      student: studentId,
      course: courseId,
    });

    await enrollment.save();

    // Update course and user
    await Course.findByIdAndUpdate(courseId, {
      $push: { enrolledStudents: studentId },
    });

    await User.findByIdAndUpdate(studentId, {
      $push: { enrolledCourses: courseId },
    });

    res.status(201).json({ message: "Successfully enrolled in course" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// @route   GET /api/enrollments/my-courses
// @desc    Get user's enrolled courses
// @access  Private
router.get("/my-courses", auth, async (req, res) => {
  try {
    const enrollments = await Enrollment.find({ student: req.user._id })
      .populate("course", "title description thumbnail instructor")
      .populate("course.instructor", "name")
      .sort({ enrolledAt: -1 });

    res.json(enrollments);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// @route   PUT /api/enrollments/:courseId/progress
// @desc    Update course progress
// @access  Private
router.put("/:courseId/progress", auth, async (req, res) => {
  try {
    const { lessonId, completed } = req.body;

    const enrollment = await Enrollment.findOne({
      student: req.user._id,
      course: req.params.courseId,
    });

    if (!enrollment) {
      return res.status(404).json({ message: "Enrollment not found" });
    }

    if (completed) {
      // Add to completed lessons if not already there
      const alreadyCompleted = enrollment.completedLessons.some(
        (lesson) => lesson.lessonId.toString() === lessonId
      );

      if (!alreadyCompleted) {
        enrollment.completedLessons.push({ lessonId });
      }
    } else {
      // Remove from completed lessons
      enrollment.completedLessons = enrollment.completedLessons.filter(
        (lesson) => lesson.lessonId.toString() !== lessonId
      );
    }

    // Calculate progress percentage
    const course = await Course.findById(req.params.courseId);
    const totalLessons = course.lessons.length;
    const completedCount = enrollment.completedLessons.length;
    enrollment.progress =
      totalLessons > 0 ? (completedCount / totalLessons) * 100 : 0;

    // Update status if completed
    if (enrollment.progress === 100) {
      enrollment.status = "completed";
    }

    await enrollment.save();
    res.json(enrollment);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
