const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const Course = require("../models/Course");
const Enrollment = require("../models/Enrollment");
const dotenv = require("dotenv");

dotenv.config();

const seedData = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB");

    // Clear existing data
    await User.deleteMany({});
    await Course.deleteMany({});
    await Enrollment.deleteMany({});
    console.log("Cleared existing data");

    // Create Users
    const users = [
      {
        name: "Admin User",
        email: "admin@lms.com",
        password: "admin123",
        role: "admin",
        bio: "System Administrator",
      },
      {
        name: "Dr. Sarah Johnson",
        email: "sarah.instructor@lms.com",
        password: "instructor123",
        role: "instructor",
        bio: "Senior Software Engineer with 10+ years experience in full-stack development. Passionate about teaching modern web technologies.",
      },
      {
        name: "Prof. Michael Chen",
        email: "michael.instructor@lms.com",
        password: "instructor123",
        role: "instructor",
        bio: "Data Science expert and Machine Learning researcher. Love sharing knowledge about AI and analytics.",
      },
      {
        name: "John Smith",
        email: "john.student@lms.com",
        password: "student123",
        role: "student",
        bio: "Aspiring full-stack developer, currently learning MERN stack.",
      },
      {
        name: "Emily Davis",
        email: "emily.student@lms.com",
        password: "student123",
        role: "student",
        bio: "Computer Science student interested in web development and UI/UX design.",
      },
      {
        name: "Alex Rodriguez",
        email: "alex.student@lms.com",
        password: "student123",
        role: "student",
        bio: "Career changer from marketing to software development.",
      },
    ];

    const createdUsers = await User.insertMany(users);
    console.log("Created users");

    // Get instructors and students
    const instructors = createdUsers.filter(
      (user) => user.role === "instructor"
    );
    const students = createdUsers.filter((user) => user.role === "student");

    // Create Courses
    const courses = [
      {
        title: "Complete React.js Bootcamp",
        description:
          "Master React.js from basics to advanced concepts. Learn hooks, context, routing, and state management. Build real-world projects and deploy to production.",
        instructor: instructors[0]._id,
        category: "Programming",
        level: "intermediate",
        price: 99,
        thumbnail:
          "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=500",
        lessons: [
          {
            title: "Introduction to React",
            content:
              "Learn what React is and why it's popular. Understand the virtual DOM and component-based architecture.",
            videoUrl: "https://www.youtube.com/watch?v=dGcsHMXbSOA",
            duration: 45,
            order: 1,
          },
          {
            title: "JSX and Components",
            content:
              "Deep dive into JSX syntax and creating your first React components. Learn about props and component composition.",
            videoUrl: "https://www.youtube.com/watch?v=DLX62G4lc44",
            duration: 60,
            order: 2,
          },
          {
            title: "State and Event Handling",
            content:
              "Understand React state management and how to handle user interactions. Learn about controlled components.",
            videoUrl: "https://www.youtube.com/watch?v=IYvD9oBCuJI",
            duration: 55,
            order: 3,
          },
          {
            title: "React Hooks",
            content:
              "Master useState, useEffect, and other built-in hooks. Learn to create custom hooks for reusable logic.",
            videoUrl: "https://www.youtube.com/watch?v=O6P86uwfdR0",
            duration: 70,
            order: 4,
          },
        ],
        isPublished: true,
        rating: 4.8,
      },
      {
        title: "Node.js Backend Development",
        description:
          "Build scalable backend applications with Node.js and Express. Learn about APIs, databases, authentication, and deployment.",
        instructor: instructors[0]._id,
        category: "Programming",
        level: "intermediate",
        price: 89,
        thumbnail:
          "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=500",
        lessons: [
          {
            title: "Node.js Fundamentals",
            content:
              "Introduction to Node.js runtime, modules, and npm. Understanding asynchronous programming.",
            videoUrl: "https://www.youtube.com/watch?v=TlB_eWDSMt4",
            duration: 50,
            order: 1,
          },
          {
            title: "Express.js Framework",
            content:
              "Building web servers with Express.js. Routing, middleware, and request handling.",
            videoUrl: "https://www.youtube.com/watch?v=L72fhGm1tfE",
            duration: 65,
            order: 2,
          },
          {
            title: "Database Integration",
            content:
              "Connecting to MongoDB with Mongoose. CRUD operations and data modeling.",
            videoUrl: "https://www.youtube.com/watch?v=DZBGEVgL2eE",
            duration: 75,
            order: 3,
          },
        ],
        isPublished: true,
        rating: 4.6,
      },
      {
        title: "Data Science with Python",
        description:
          "Complete data science course covering Python, pandas, numpy, matplotlib, and machine learning basics.",
        instructor: instructors[1]._id,
        category: "Data Science",
        level: "beginner",
        price: 79,
        thumbnail:
          "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500",
        lessons: [
          {
            title: "Python for Data Science",
            content:
              "Python basics for data science. Variables, data types, and control structures.",
            videoUrl: "https://www.youtube.com/watch?v=LHBE6Q9XlzI",
            duration: 40,
            order: 1,
          },
          {
            title: "Pandas and Data Manipulation",
            content:
              "Working with DataFrames, data cleaning, and transformation using pandas.",
            videoUrl: "https://www.youtube.com/watch?v=vmEHCJofslg",
            duration: 80,
            order: 2,
          },
          {
            title: "Data Visualization",
            content: "Creating charts and graphs with matplotlib and seaborn.",
            videoUrl: "https://www.youtube.com/watch?v=UO98lJQ3QGI",
            duration: 60,
            order: 3,
          },
        ],
        isPublished: true,
        rating: 4.7,
      },
      {
        title: "UI/UX Design Fundamentals",
        description:
          "Learn the principles of user interface and user experience design. Create beautiful and functional designs.",
        instructor: instructors[1]._id,
        category: "Design",
        level: "beginner",
        price: 69,
        thumbnail:
          "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500",
        lessons: [
          {
            title: "Design Principles",
            content:
              "Fundamental design principles: contrast, repetition, alignment, and proximity.",
            videoUrl: "https://www.youtube.com/watch?v=a5KYlHNKQB8",
            duration: 35,
            order: 1,
          },
          {
            title: "User Research",
            content:
              "Understanding your users through research methods and persona creation.",
            videoUrl: "https://www.youtube.com/watch?v=Ovj4hFxko7c",
            duration: 45,
            order: 2,
          },
        ],
        isPublished: true,
        rating: 4.5,
      },
      {
        title: "Digital Marketing Mastery",
        description:
          "Complete digital marketing course covering SEO, social media, content marketing, and analytics.",
        instructor: instructors[0]._id,
        category: "Marketing",
        level: "beginner",
        price: 59,
        thumbnail:
          "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500",
        lessons: [
          {
            title: "Digital Marketing Overview",
            content:
              "Introduction to digital marketing channels and strategies.",
            videoUrl: "https://www.youtube.com/watch?v=nU-IIXBWlS4",
            duration: 30,
            order: 1,
          },
        ],
        isPublished: true,
        rating: 4.3,
      },
    ];

    const createdCourses = await Course.insertMany(courses);
    console.log("Created courses");

    // Add reviews to courses
    const reviewsData = [
      {
        courseIndex: 0,
        reviews: [
          {
            user: students[0]._id,
            rating: 5,
            comment:
              "Excellent course! The instructor explains concepts very clearly and the projects are practical.",
          },
          {
            user: students[1]._id,
            rating: 5,
            comment:
              "Best React course I've taken. Great balance of theory and hands-on practice.",
          },
          {
            user: students[2]._id,
            rating: 4,
            comment:
              "Very comprehensive course. Would recommend to anyone learning React.",
          },
        ],
      },
      {
        courseIndex: 1,
        reviews: [
          {
            user: students[0]._id,
            rating: 5,
            comment:
              "Great backend course! Learned so much about Node.js and Express.",
          },
          {
            user: students[1]._id,
            rating: 4,
            comment:
              "Solid course with good examples. The database section was particularly helpful.",
          },
        ],
      },
      {
        courseIndex: 2,
        reviews: [
          {
            user: students[2]._id,
            rating: 5,
            comment:
              "Perfect introduction to data science. The Python examples were very clear.",
          },
        ],
      },
    ];

    // Add reviews to courses
    for (const reviewData of reviewsData) {
      const course = createdCourses[reviewData.courseIndex];
      course.reviews = reviewData.reviews;

      // Calculate average rating
      const totalRating = course.reviews.reduce(
        (sum, review) => sum + review.rating,
        0
      );
      course.rating = totalRating / course.reviews.length;

      await course.save();
    }

    // Create Enrollments
    const enrollments = [
      {
        student: students[0]._id,
        course: createdCourses[0]._id,
        progress: 75,
        completedLessons: [
          { lessonId: createdCourses[0].lessons[0]._id },
          { lessonId: createdCourses[0].lessons[1]._id },
          { lessonId: createdCourses[0].lessons[2]._id },
        ],
        status: "active",
      },
      {
        student: students[0]._id,
        course: createdCourses[1]._id,
        progress: 33,
        completedLessons: [{ lessonId: createdCourses[1].lessons[0]._id }],
        status: "active",
      },
      {
        student: students[1]._id,
        course: createdCourses[0]._id,
        progress: 100,
        completedLessons: [
          { lessonId: createdCourses[0].lessons[0]._id },
          { lessonId: createdCourses[0].lessons[1]._id },
          { lessonId: createdCourses[0].lessons[2]._id },
          { lessonId: createdCourses[0].lessons[3]._id },
        ],
        status: "completed",
      },
      {
        student: students[1]._id,
        course: createdCourses[2]._id,
        progress: 50,
        completedLessons: [{ lessonId: createdCourses[2].lessons[0]._id }],
        status: "active",
      },
      {
        student: students[2]._id,
        course: createdCourses[2]._id,
        progress: 100,
        completedLessons: [
          { lessonId: createdCourses[2].lessons[0]._id },
          { lessonId: createdCourses[2].lessons[1]._id },
          { lessonId: createdCourses[2].lessons[2]._id },
        ],
        status: "completed",
      },
    ];

    await Enrollment.insertMany(enrollments);
    console.log("Created enrollments");

    console.log("\n🎉 Seed data created successfully!");
    console.log("\n📚 Demo Accounts:");
    console.log("Admin: admin@lms.com / admin123");
    console.log("Instructor: sarah.instructor@lms.com / instructor123");
    console.log("Instructor: michael.instructor@lms.com / instructor123");
    console.log("Student: john.student@lms.com / student123");
    console.log("Student: emily.student@lms.com / student123");
    console.log("Student: alex.student@lms.com / student123");

    process.exit(0);
  } catch (error) {
    console.error("Error seeding data:", error);
    process.exit(1);
  }
};

seedData();
