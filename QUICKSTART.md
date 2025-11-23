# Quick Start Guide

## Prerequisites
- Java 17 or higher
- Node.js 16 or higher
- Docker and Docker Compose
- Maven

## Step-by-Step Setup

### 1. Start the Database
```bash
# From the project root directory
docker-compose up -d

# Verify PostgreSQL is running
docker ps
```

### 2. Start the Backend
```bash
# Navigate to backend directory
cd backend

# Run the Spring Boot application
mvn spring-boot:run

# Backend will start on http://localhost:8080
```

### 3. Start the Frontend
```bash
# Open a new terminal
# Navigate to frontend directory
cd frontend

# Install dependencies (first time only)
npm install

# Start the development server
npm run dev

# Frontend will start on http://localhost:5173
```

### 4. Access the Application
Open your browser and navigate to: `http://localhost:5173`

## Testing the Application

### Create Test Accounts

#### 1. Register a Student
1. Click "Register"
2. Fill in the form:
   - Name: `Alice Student`
   - Email: `alice@student.com`
   - Password: `password123`
   - Role: `Student`
   - Class: `10`
   - Section: `A`
   - Class Roll Number: `1`
   - Unique Roll Number: `2024-STU-001`
3. Click "Register"

#### 2. Register a Teacher
1. Click "Register"
2. Fill in the form:
   - Name: `Bob Teacher`
   - Email: `bob@teacher.com`
   - Password: `password123`
   - Role: `Teacher`
   - Subject: `Mathematics`
   - Sections: `10-A,10-B`
3. Click "Register"

#### 3. Register a Parent
1. Click "Register"
2. Fill in the form:
   - Name: `Charlie Parent`
   - Email: `charlie@parent.com`
   - Password: `password123`
   - Role: `Parent`
   - Student's Unique Roll Number: `2024-STU-001`
3. Click "Register"

### Test Workflows

#### As a Student
1. Login with `alice@student.com`
2. **Add Exam Marks**:
   - Go to "Exams & Progress" tab
   - Fill in exam details
   - Submit
3. **Create To-Do Tasks**:
   - Go to "To-Do List" tab
   - Add a new task
   - Mark as complete when done
4. **View Notices**:
   - Go to "Notice Board" tab
   - View announcements from teachers
5. **View Profile**:
   - Click on your name in navbar
   - View your unique roll number
   - Share it with parents

#### As a Teacher
1. Login with `bob@teacher.com`
2. **View Students**:
   - Go to "My Students" tab
   - See all students in sections 10-A and 10-B
3. **Verify Exams**:
   - Go to "Exam Submissions" tab
   - Verify student submissions
   - Add feedback
4. **Post Notices**:
   - Go to "Notice Board" tab
   - Create a new notice
   - Target specific sections or ALL
5. **Update Profile**:
   - Click on your name in navbar
   - Edit your sections if needed

#### As a Parent
1. Login with `charlie@parent.com`
2. **View Child's Progress**:
   - See performance trends
   - View exam history
   - Check percentages
3. **Read Notices**:
   - Go to "Notice Board" tab
   - Stay updated with school announcements

## Troubleshooting

### Backend Issues
- **Port 8080 already in use**: Stop other applications using port 8080
- **Database connection error**: Ensure Docker is running and PostgreSQL container is up
- **Compilation errors**: Run `mvn clean install` to rebuild

### Frontend Issues
- **Port 5173 already in use**: Stop other Vite dev servers or change port in `vite.config.js`
- **API connection errors**: Ensure backend is running on port 8080
- **Module not found**: Run `npm install` again

### Database Issues
- **Connection refused**: Check if Docker is running with `docker ps`
- **Reset database**: 
  ```bash
  docker-compose down -v
  docker-compose up -d
  ```

## Default Configuration

### Backend (application.properties)
- Server Port: `8080`
- Database: `tracker_db`
- Database Port: `5433` (mapped to container's 5432)
- Database User: `postgres`
- Database Password: `postgres`

### Frontend
- Dev Server Port: `5173`
- API Base URL: `http://localhost:8080`

## Next Steps

1. Explore all features mentioned in `FEATURES.md`
2. Create multiple students in different sections
3. Test section-based filtering for teachers
4. Try the notice board communication
5. Use the to-do scheduler for task management

## Support

For issues or questions:
1. Check the `FEATURES.md` for detailed documentation
2. Review the API endpoints in the backend controllers
3. Check browser console for frontend errors
4. Check backend logs for API errors

Happy tracking! 🎓
