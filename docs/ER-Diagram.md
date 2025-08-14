# Entity Relationship Diagram - LMS System

## Visual ER Diagram

```
                                    LMS DATABASE SCHEMA

┌─────────────────────────────────────────────────────────────────────────────────────────┐
│                                                                                         │
│    ┌─────────────────────┐                    ┌─────────────────────┐                  │
│    │        USER         │                    │       COURSE        │                  │
│    ├─────────────────────┤                    ├─────────────────────┤                  │
│    │ _id (ObjectId) PK   │◄──────────────────┤ instructor (FK)     │                  │
│    │ name (String) *     │                    │ _id (ObjectId) PK   │                  │
│    │ email (String) * U  │                    │ title (String) *    │                  │
│    │ password (String) * │                    │ description (Text) *│                  │
│    │ role (Enum) *       │                    │ category (String) * │                  │
│    │   - student         │                    │ level (Enum) *      │                  │
│    │   - instructor      │                    │   - beginner        │                  │
│    │   - admin           │                    │   - intermediate    │                  │
│    │ avatar (String)     │                    │   - advanced        │                  │
│    │ bio (Text)          │                    │ price (Number)      │                  │
│    │ enrolledCourses[]   │                    │ thumbnail (String)  │                  │
│    │ createdCourses[]    │                    │ lessons[] (Embedded)│                  │
│    │ createdAt (Date)    │                    │ enrolledStudents[]  │                  │
│    │ updatedAt (Date)    │                    │ rating (Number)     │                  │
│    └─────────────────────┘                    │ reviews[] (Embedded)│                  │
│              │                                │ isPublished (Bool)  │                  │
│              │                                │ createdAt (Date)    │                  │
│              │                                │ updatedAt (Date)    │                  │
│              │                                └─────────────────────┘                  │
│              │                                          │                              │
│              │                                          │                              │
│              │                ┌─────────────────────────┴─────────────────────────┐    │
│              │                │                                                   │    │
│              │                ▼                                                   ▼    │
│              │    ┌─────────────────────┐                    ┌─────────────────────┐    │
│              │    │      LESSON         │                    │       REVIEW        │    │
│              │    │    (Embedded)       │                    │    (Embedded)       │    │
│              │    ├─────────────────────┤                    ├─────────────────────┤    │
│              │    │ _id (ObjectId)      │                    │ _id (ObjectId)      │    │
│              │    │ title (String) *    │                    │ user (FK) *         │────┐
│              │    │ content (Text) *    │                    │ rating (Number) *   │    │
│              │    │ videoUrl (String)   │                    │   - min: 1, max: 5 │    │
│              │    │ duration (Number)   │                    │ comment (Text) *    │    │
│              │    │ order (Number) *    │                    │ createdAt (Date)    │    │
│              │    └─────────────────────┘                    └─────────────────────┘    │
│              │                                                         │               │
│              │                                                         │               │
│              │                                                         │               │
│              │                                                         │               │
│              │                                                         │               │
│              │                ┌─────────────────────┐                  │               │
│              │                │     ENROLLMENT      │                  │               │
│              │                ├─────────────────────┤                  │               │
│              │                │ _id (ObjectId) PK   │                  │               │
│              └───────────────►│ student (FK) *      │                  │               │
│                               │ course (FK) *       │◄─────────────────┘               │
│                               │ enrolledAt (Date)   │                                  │
│                               │ progress (Number)   │                                  │
│                               │   - min: 0, max: 100│                                 │
│                               │ completedLessons[]  │                                  │
│                               │   - lessonId (FK)   │                                  │
│                               │   - completedAt     │                                  │
│                               │ status (Enum) *     │                                  │
│                               │   - active          │                                  │
│                               │   - completed       │                                  │
│                               │   - dropped         │                                  │
│                               │ createdAt (Date)    │                                  │
│                               │ updatedAt (Date)    │                                  │
│                               └─────────────────────┘                                  │
│                                                                                         │
└─────────────────────────────────────────────────────────────────────────────────────────┘

LEGEND:
* = Required field
PK = Primary Key
FK = Foreign Key
U = Unique constraint
[] = Array field
```

## Database Schema Overview

### Main Collections

## Relationships

### 1. User - Course (One-to-Many)

- **Relationship**: One instructor can create many courses
- **Foreign Key**: `instructor` in Course collection references `_id` in User collection
- **Type**: One-to-Many

### 2. User - Enrollment (One-to-Many)

- **Relationship**: One student can have many enrollments
- **Foreign Key**: `student` in Enrollment collection references `_id` in User collection
- **Type**: One-to-Many

### 3. Course - Enrollment (One-to-Many)

- **Relationship**: One course can have many enrollments
- **Foreign Key**: `course` in Enrollment collection references `_id` in Course collection
- **Type**: One-to-Many

### 4. User - Review (One-to-Many)

- **Relationship**: One user can write many reviews
- **Foreign Key**: `user` in Review subdocument references `_id` in User collection
- **Type**: One-to-Many (Embedded)

### 5. Course - Lesson (One-to-Many)

- **Relationship**: One course contains many lessons
- **Implementation**: Embedded documents in Course collection
- **Type**: One-to-Many (Embedded)

## Field Descriptions

### User Collection

- `_id`: Primary key (ObjectId)
- `name`: User's full name
- `email`: Unique email address
- `password`: Hashed password
- `role`: User role (student, instructor, admin)
- `avatar`: Profile picture URL
- `bio`: User biography
- `enrolledCourses`: Array of course IDs user is enrolled in
- `createdCourses`: Array of course IDs user has created

### Course Collection

- `_id`: Primary key (ObjectId)
- `title`: Course title
- `description`: Course description
- `instructor`: Reference to User who created the course
- `category`: Course category
- `level`: Difficulty level (beginner, intermediate, advanced)
- `price`: Course price (0 for free)
- `thumbnail`: Course image URL
- `lessons`: Array of embedded lesson documents
- `enrolledStudents`: Array of student IDs enrolled in course
- `rating`: Average rating (calculated)
- `reviews`: Array of embedded review documents
- `isPublished`: Publication status

### Enrollment Collection

- `_id`: Primary key (ObjectId)
- `student`: Reference to enrolled User
- `course`: Reference to enrolled Course
- `enrolledAt`: Enrollment timestamp
- `progress`: Completion percentage (0-100)
- `completedLessons`: Array of completed lesson IDs with timestamps
- `status`: Enrollment status (active, completed, dropped)

## Indexes

### User Collection

```javascript
{
  email: 1;
} // Unique index for login
```

### Course Collection

```javascript
{
  instructor: 1;
} // Find courses by instructor
{
  category: 1;
} // Filter by category
{
  level: 1;
} // Filter by level
{
  isPublished: 1;
} // Find published courses
```

### Enrollment Collection

```javascript
{ student: 1, course: 1 } // Unique compound index
{ student: 1 }            // Find user's enrollments
{ course: 1 }             // Find course enrollments
```

## Social Media & Company Links

### Professional Links

- **LinkedIn**: [Your LinkedIn Profile URL]
- **GitHub**: [Your GitHub Repository URL]
- **Portfolio**: [Your Portfolio Website URL]

### Company Information

- **Ecera System**: [Company Website URL]
- **Project Repository**: [GitHub Repository for this LMS]
- **Demo URL**: [Live Demo URL if deployed]

### Social Media Presence

- **Twitter**: [Your Twitter Handle]
- **Facebook**: [Your Facebook Profile]
- **Instagram**: [Your Instagram Handle]

## Detailed Entity Descriptions

### 1. USER Entity

```sql
Collection: users
Primary Key: _id (ObjectId)
Unique Constraints: email

Fields:
├── _id: ObjectId (Primary Key)
├── name: String (Required, Trimmed)
├── email: String (Required, Unique, Lowercase)
├── password: String (Required, Min: 6 chars, Hashed)
├── role: Enum (Required, Default: 'student')
│   ├── student
│   ├── instructor
│   └── admin
├── avatar: String (Optional, Default: '')
├── bio: String (Optional, Default: '')
├── enrolledCourses: Array[ObjectId] (References Course._id)
├── createdCourses: Array[ObjectId] (References Course._id)
├── createdAt: Date (Auto-generated)
└── updatedAt: Date (Auto-generated)
```

### 2. COURSE Entity

```sql
Collection: courses
Primary Key: _id (ObjectId)
Foreign Keys: instructor → users._id

Fields:
├── _id: ObjectId (Primary Key)
├── title: String (Required, Trimmed)
├── description: String (Required)
├── instructor: ObjectId (Required, References User._id)
├── category: String (Required)
├── level: Enum (Required, Default: 'beginner')
│   ├── beginner
│   ├── intermediate
│   └── advanced
├── price: Number (Default: 0)
├── thumbnail: String (Optional, Default: '')
├── lessons: Array[LessonSchema] (Embedded Documents)
├── enrolledStudents: Array[ObjectId] (References User._id)
├── rating: Number (Default: 0, Calculated)
├── reviews: Array[ReviewSchema] (Embedded Documents)
├── isPublished: Boolean (Default: false)
├── createdAt: Date (Auto-generated)
└── updatedAt: Date (Auto-generated)
```

### 3. ENROLLMENT Entity

```sql
Collection: enrollments
Primary Key: _id (ObjectId)
Foreign Keys: student → users._id, course → courses._id
Unique Constraint: (student, course) - Composite unique index

Fields:
├── _id: ObjectId (Primary Key)
├── student: ObjectId (Required, References User._id)
├── course: ObjectId (Required, References Course._id)
├── enrolledAt: Date (Default: Date.now)
├── progress: Number (Default: 0, Min: 0, Max: 100)
├── completedLessons: Array[CompletedLessonSchema]
│   ├── lessonId: ObjectId (Required)
│   └── completedAt: Date (Default: Date.now)
├── status: Enum (Default: 'active')
│   ├── active
│   ├── completed
│   └── dropped
├── createdAt: Date (Auto-generated)
└── updatedAt: Date (Auto-generated)
```

### 4. LESSON Schema (Embedded in Course)

```sql
Embedded in: courses.lessons
Type: Subdocument Array

Fields:
├── _id: ObjectId (Auto-generated)
├── title: String (Required)
├── content: String (Required)
├── videoUrl: String (Optional, Default: '')
├── duration: Number (Default: 0, in minutes)
└── order: Number (Required, for sequencing)
```

### 5. REVIEW Schema (Embedded in Course)

```sql
Embedded in: courses.reviews
Type: Subdocument Array

Fields:
├── _id: ObjectId (Auto-generated)
├── user: ObjectId (Required, References User._id)
├── rating: Number (Required, Min: 1, Max: 5)
├── comment: String (Required)
└── createdAt: Date (Default: Date.now)
```

## Relationship Matrix

| Entity 1   | Relationship | Entity 2   | Type         | Description                                      |
| ---------- | ------------ | ---------- | ------------ | ------------------------------------------------ |
| User       | creates      | Course     | One-to-Many  | One instructor can create multiple courses       |
| User       | enrolls_in   | Course     | Many-to-Many | Students can enroll in multiple courses          |
| User       | has          | Enrollment | One-to-Many  | One student can have multiple enrollments        |
| Course     | has          | Enrollment | One-to-Many  | One course can have multiple enrollments         |
| Course     | contains     | Lesson     | One-to-Many  | One course contains multiple lessons (embedded)  |
| Course     | has          | Review     | One-to-Many  | One course can have multiple reviews (embedded)  |
| User       | writes       | Review     | One-to-Many  | One user can write multiple reviews              |
| Enrollment | tracks       | Lesson     | Many-to-Many | Enrollment tracks completion of multiple lessons |

## Database Indexes

### Recommended Indexes for Performance

```javascript
// User Collection
db.users.createIndex({ email: 1 }, { unique: true });

// Course Collection
db.courses.createIndex({ instructor: 1 });
db.courses.createIndex({ category: 1 });
db.courses.createIndex({ level: 1 });
db.courses.createIndex({ isPublished: 1 });
db.courses.createIndex({ rating: -1 });
db.courses.createIndex({ createdAt: -1 });

// Enrollment Collection
db.enrollments.createIndex({ student: 1, course: 1 }, { unique: true });
db.enrollments.createIndex({ student: 1 });
db.enrollments.createIndex({ course: 1 });
db.enrollments.createIndex({ status: 1 });
db.enrollments.createIndex({ enrolledAt: -1 });
```

## Business Rules & Constraints

### Data Integrity Rules

1. **User Email Uniqueness**: Each user must have a unique email address
2. **Enrollment Uniqueness**: A student can only enroll once per course
3. **Instructor Authorization**: Only users with 'instructor' or 'admin' role can create courses
4. **Review Authorization**: Only enrolled students can review courses
5. **Rating Range**: Course ratings must be between 1-5
6. **Progress Range**: Enrollment progress must be between 0-100%

### Cascade Operations

1. **User Deletion**: When a user is deleted, their enrollments should be handled
2. **Course Deletion**: When a course is deleted, related enrollments should be updated
3. **Lesson Completion**: When lessons are completed, enrollment progress should update

## Sample Data Relationships

```javascript
// Example User (Instructor)
{
  _id: ObjectId("64a1b2c3d4e5f6789012345a"),
  name: "John Doe",
  email: "john.instructor@example.com",
  role: "instructor",
  createdCourses: [
    ObjectId("64a1b2c3d4e5f6789012345b"),
    ObjectId("64a1b2c3d4e5f6789012345c")
  ]
}

// Example Course
{
  _id: ObjectId("64a1b2c3d4e5f6789012345b"),
  title: "React.js Fundamentals",
  instructor: ObjectId("64a1b2c3d4e5f6789012345a"),
  enrolledStudents: [
    ObjectId("64a1b2c3d4e5f6789012345d"),
    ObjectId("64a1b2c3d4e5f6789012345e")
  ],
  lessons: [
    {
      _id: ObjectId("64a1b2c3d4e5f6789012345f"),
      title: "Introduction to React",
      order: 1
    }
  ]
}

// Example Enrollment
{
  _id: ObjectId("64a1b2c3d4e5f6789012345g"),
  student: ObjectId("64a1b2c3d4e5f6789012345d"),
  course: ObjectId("64a1b2c3d4e5f6789012345b"),
  progress: 75,
  completedLessons: [
    {
      lessonId: ObjectId("64a1b2c3d4e5f6789012345f"),
      completedAt: ISODate("2024-01-15T10:30:00Z")
    }
  ]
}
```
