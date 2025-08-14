# 🎓 Learning Management System (LMS) - MERN Stack

[![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Express.js](https://img.shields.io/badge/Express.js-404D59?style=for-the-badge)](https://expressjs.com/)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)

> A comprehensive Learning Management System built with the MERN stack for the Ecera System assignment. This platform enables seamless online learning with role-based access, progress tracking, and interactive features.

## 🚀 Live Demo

- **Frontend**: [Live Application](https://your-lms-app.netlify.app) _(Deploy and update link)_
- **API Documentation**: [Backend API](https://your-lms-api.herokuapp.com) _(Deploy and update link)_

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Quick Start](#-quick-start)
- [Project Structure](#-project-structure)
- [API Documentation](#-api-documentation)
- [Database Schema](#-database-schema)
- [Screenshots](#-screenshots)
- [Assignment Components](#-assignment-components)
- [Contributing](#-contributing)
- [License](#-license)

## ✨ Features

### 🔐 Authentication & Authorization

- JWT-based secure authentication
- Role-based access control (Student, Instructor, Admin)
- Password hashing with bcrypt
- Protected routes and middleware

### 📚 Course Management

- Create and manage courses (Instructors)
- Rich course content with lessons
- Video integration support
- Course categories and difficulty levels
- Course publishing workflow

### 👨‍🎓 Student Features

- Browse and search courses
- Enroll in courses
- Track learning progress
- Complete lessons and mark progress
- Review and rate courses

### 👨‍🏫 Instructor Features

- Create and manage courses
- Add lessons with content and videos
- Monitor student enrollments
- View course analytics

### 🎯 Advanced Features

- Real-time progress tracking
- Course review and rating system
- Responsive design for all devices
- Search and filter functionality
- User profile management

## 🛠 Tech Stack

### Frontend

- **React.js 18** - Modern UI library
- **Material-UI (MUI)** - Component library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **React Query** - Data fetching and caching

### Backend

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing

### Development Tools

- **Nodemon** - Development server
- **Concurrently** - Run multiple scripts
- **ESLint** - Code linting

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- Git

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/yourusername/lms-mern-app.git
   cd lms-mern-app
   ```

2. **Install dependencies**

   ```bash
   # Install root dependencies
   npm install

   # Install backend dependencies
   cd backend && npm install

   # Install frontend dependencies
   cd ../frontend && npm install
   ```

3. **Environment Setup**

   ```bash
   # Create .env file in backend directory
   cd backend
   cp .env.example .env
   ```

   Update `.env` with your configuration:

   ```env
   PORT=5001
   MONGODB_URI=mongodb://localhost:27017/lms_db
   JWT_SECRET=your_super_secret_jwt_key
   NODE_ENV=development
   ```

4. **Start the application**

   ```bash
   # From root directory - starts both frontend and backend
   npm run dev

   # Or start separately:
   npm run server  # Backend only
   npm run client  # Frontend only
   ```

5. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5001

## 📁 Project Structure

```
lms-mern-app/
├── 📂 backend/                 # Node.js + Express.js API
│   ├── 📂 models/             # MongoDB models
│   ├── 📂 routes/             # API routes
│   ├── 📂 middleware/         # Custom middleware
│   ├── 📄 server.js           # Main server file
│   └── 📄 .env               # Environment variables
├── 📂 frontend/               # React.js application
│   ├── 📂 src/
│   │   ├── 📂 components/     # Reusable components
│   │   ├── 📂 pages/          # Page components
│   │   ├── 📂 contexts/       # React contexts
│   │   └── 📄 App.js          # Main App component
│   └── 📂 public/             # Static files
├── 📂 docs/                   # Documentation
│   ├── 📄 ER-Diagram.md       # Database design
│   ├── 📄 Design-Document.md  # System architecture
│   └── 📄 Installation-Guide.md
├── 📂 presentation/           # PowerPoint materials
└── 📄 README.md              # This file
```

## 🔌 API Documentation

### Authentication Endpoints

```
POST /api/auth/register    - User registration
POST /api/auth/login       - User login
GET  /api/auth/me          - Get current user
```

### Course Endpoints

```
GET    /api/courses        - Get all courses
GET    /api/courses/:id    - Get course by ID
POST   /api/courses        - Create course (instructor only)
PUT    /api/courses/:id    - Update course
DELETE /api/courses/:id    - Delete course
POST   /api/courses/:id/reviews - Add course review
```

### Enrollment Endpoints

```
POST /api/enrollments/:courseId     - Enroll in course
GET  /api/enrollments/my-courses    - Get user enrollments
PUT  /api/enrollments/:courseId/progress - Update progress
```

## 🗄 Database Schema

### Main Collections

- **Users** - Student, instructor, and admin accounts
- **Courses** - Course information with embedded lessons
- **Enrollments** - Student-course relationships with progress tracking

For detailed ER diagram, see [docs/ER-Diagram.md](docs/ER-Diagram.md)

## 📱 Screenshots

### Home Page

![Home Page](screenshots/home.png)

### Course Catalog

![Course Catalog](screenshots/courses.png)

### Student Dashboard

![Dashboard](screenshots/dashboard.png)

### Course Creation

![Course Creation](screenshots/create-course.png)

_Note: Add actual screenshots after deployment_

## 📋 Assignment Components

This project was created for the Ecera System selection process and includes:

- ✅ **Source Code (40 marks)** - Complete MERN application
- ✅ **ER Diagram & Social Links (15 marks)** - Database design and professional links
- ✅ **Design Document (10 marks)** - System architecture documentation
- ✅ **PPT Summary (5 marks)** - Project presentation
- ✅ **Demo Video (10 marks)** - Application walkthrough
- ✅ **Social Media Reviews (20 marks)** - Platform reviews and engagement

**Total Score Target: 80%+ for paid internship qualification**

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**[Your Name]**

- LinkedIn: [Your LinkedIn Profile](https://linkedin.com/in/yourprofile)
- GitHub: [Your GitHub](https://github.com/yourusername)
- Portfolio: [Your Portfolio](https://yourportfolio.com)
- Email: your.email@example.com

## 🙏 Acknowledgments

- [Ecera System](https://ecerasystem.com) for the assignment opportunity
- MongoDB, Express.js, React.js, and Node.js communities
- Material-UI for the component library
- All open-source contributors

---

⭐ **Star this repository if you found it helpful!**

**Built with ❤️ for the Ecera System Assignment**
