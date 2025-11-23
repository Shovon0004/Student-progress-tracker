# Student Progress Tracker - Enhanced Features

## Overview
This is a comprehensive Student Academic Progress Tracker application with role-based access for Students, Teachers, and Parents.

## New Features Implemented

### 1. **Student Unique Roll Number System**
- Each student now has a **unique roll number** (e.g., `2024-STU-001`) in addition to their class roll number
- This unique ID is used for parent registration and login
- Teachers can now see student roll numbers in their dashboard
- Students can view their unique roll number in their profile

### 2. **Parent Login with Student Roll Number**
- Parents can now register using their child's **unique roll number** instead of student ID
- Simplified registration process for parents
- Secure linking between parent and student accounts

### 3. **Profile Section for All Users**
- **Student Profile**: View and manage class, section, roll numbers, and unique ID
- **Teacher Profile**: Edit subject and assigned sections
- **Parent Profile**: View linked child's information
- All users can update their name and email
- Accessible via navbar by clicking on username

### 4. **Section-Based Student Management**
- Teachers can now be assigned to **multiple sections** (e.g., `10-A,10-B,11-A`)
- Students are organized by **class and section** (e.g., Class 10, Section A)
- Teachers can only see students from their assigned sections
- Exam submissions are filtered by teacher's sections

### 5. **Notice Board System**
- **Teachers** can:
  - Post notices to specific sections or all students
  - Edit and delete their notices
  - Target specific sections with announcements
- **Students and Parents** can:
  - View notices relevant to their section
  - See all notices marked as "ALL"
  - View notice details including posting date and teacher name

### 6. **To-Do Scheduler for Students**
- Students can create and manage tasks
- Features:
  - Task title and description
  - Due date tracking
  - Priority levels (HIGH, MEDIUM, LOW)
  - Mark tasks as complete/incomplete
  - Delete completed tasks
- Visual priority indicators with color coding
- Organized by due date

## Database Schema Updates

### StudentProfile
```java
- className: String
- section: String (NEW)
- rollNumber: String (class roll number)
- uniqueRollNumber: String (NEW - unique identifier)
```

### TeacherProfile
```java
- subject: String
- sections: String (NEW - comma-separated list)
```

### Notice (NEW Entity)
```java
- id: Long
- teacher: User
- title: String
- content: Text
- targetSections: String (e.g., "10-A,10-B" or "ALL")
- createdAt: LocalDateTime
- updatedAt: LocalDateTime
```

### ToDo (NEW Entity)
```java
- id: Long
- student: User
- title: String
- description: Text
- dueDate: LocalDate
- priority: String (HIGH, MEDIUM, LOW)
- completed: Boolean
- createdAt: LocalDateTime
```

## API Endpoints

### User Management
- `GET /api/users/{userId}/student-profile` - Get student profile
- `GET /api/users/{userId}/teacher-profile` - Get teacher profile
- `GET /api/users/{userId}/parent-profile` - Get parent profile
- `PUT /api/users/{userId}/student-profile` - Update student profile
- `PUT /api/users/{userId}/teacher-profile` - Update teacher profile
- `PUT /api/users/{userId}` - Update user basic info
- `GET /api/users/teacher/{teacherId}/students` - Get students by teacher's sections
- `GET /api/users/student/roll/{uniqueRollNumber}` - Get student by unique roll number
- `GET /api/users/students` - Get all students

### Exam Management
- `GET /api/exams/teacher/{teacherId}` - Get exams filtered by teacher's sections (NEW)
- All existing exam endpoints remain unchanged

### Notice Management (NEW)
- `POST /api/notices/teacher/{teacherId}` - Create notice
- `PUT /api/notices/{noticeId}` - Update notice
- `DELETE /api/notices/{noticeId}` - Delete notice
- `GET /api/notices/teacher/{teacherId}` - Get teacher's notices
- `GET /api/notices/section/{section}` - Get notices for a section
- `GET /api/notices` - Get all notices

### To-Do Management (NEW)
- `POST /api/todos/student/{studentId}` - Create todo
- `PUT /api/todos/{todoId}` - Update todo
- `DELETE /api/todos/{todoId}` - Delete todo
- `GET /api/todos/student/{studentId}` - Get student's todos
- `GET /api/todos/student/{studentId}/status/{completed}` - Get todos by status
- `PUT /api/todos/{todoId}/toggle` - Toggle todo completion

## Frontend Updates

### Registration Flow
1. **Student Registration**:
   - Enter class, section, class roll number, and unique roll number
   - Unique roll number is required for parent linking

2. **Teacher Registration**:
   - Enter subject and assigned sections (comma-separated)

3. **Parent Registration**:
   - Enter child's unique roll number
   - System automatically links parent to student

### Dashboard Features

#### Student Dashboard
- **Exams Tab**: Add and view exam marks with progress charts
- **To-Do Tab**: Manage tasks and assignments
- **Notices Tab**: View announcements from teachers

#### Teacher Dashboard
- **My Students Tab**: View all students in assigned sections with roll numbers
- **Exam Submissions Tab**: Review and verify student exam submissions (filtered by sections)
- **Notice Board Tab**: Post and manage notices

#### Parent Dashboard
- **Academic Progress Tab**: View child's exam history and performance charts
- **Notices Tab**: View school announcements relevant to child's section

## Setup Instructions

### Backend
1. Start PostgreSQL using Docker:
   ```bash
   docker-compose up -d
   ```

2. Run the Spring Boot application:
   ```bash
   cd backend
   mvn spring-boot:run
   ```

### Frontend
1. Install dependencies:
   ```bash
   cd frontend
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Access the application at `http://localhost:5173`

## Usage Examples

### Example Student Registration
- Name: John Doe
- Email: john@example.com
- Class: 10
- Section: A
- Roll Number: 15
- Unique Roll Number: 2024-STU-001

### Example Teacher Registration
- Name: Jane Smith
- Email: jane@example.com
- Subject: Mathematics
- Sections: 10-A,10-B,11-A

### Example Parent Registration
- Name: Robert Doe
- Email: robert@example.com
- Student's Unique Roll Number: 2024-STU-001

## Key Benefits

1. **Better Organization**: Section-based filtering ensures teachers only see relevant students
2. **Easy Parent Access**: Parents can register using a simple unique roll number
3. **Improved Communication**: Notice board keeps everyone informed
4. **Student Productivity**: To-do scheduler helps students manage their workload
5. **Complete Profiles**: All users have dedicated profile pages for managing their information

## Technology Stack

- **Backend**: Spring Boot, Spring Security, JWT, PostgreSQL
- **Frontend**: React, React Router, Axios, Recharts, Tailwind CSS
- **Database**: PostgreSQL (Docker)
- **Authentication**: JWT-based authentication with role-based access control

## Security Features

- JWT token-based authentication
- Role-based access control (STUDENT, TEACHER, PARENT)
- Protected API endpoints
- Secure password encoding
- CORS configuration for frontend-backend communication
