# Phase 6 Research: Enrollment Engine

## Objective
Implement a high-concurrency course registration system that ensures data integrity and prevents over-enrollment through atomic transactions.

## Requirements
- **ENR-01**: Course registration, seat management, atomic transactions.
- **Success Criteria**:
  - Students can register for courses during open windows.
  - System prevents overbooking (respects seat limits).
  - Students can view their finalized schedule.

## Technical Considerations

### 1. Database Schema (Prisma)
To support enrollment, we need to track:
- **`CourseOffering` (Optional but recommended)**: A course offered in a specific term/semester. For this phase, we can simplify and add capacity directly to `Course` or create a join table.
- **`Enrollment`**: Links a `Student` to a `Course`.
  - `studentId`: UUID
  - `courseId`: UUID
  - `status`: Enum (ENROLLED, DROPPED, COMPLETED)
  - `enrolledAt`: DateTime
- **Capacity Management**: 
  - `Course` needs a `capacity` field (Int).
  - We need to efficiently count current enrollments.

### 2. Concurrency & Atomicity
High concurrency means many students clicking "Register" at the exact same moment for a popular course with limited seats.
- **Problem**: Race condition where two requests check available seats, both see 1 seat left, and both proceed to enroll.
- **Solution**: Use PostgreSQL **Atomic Transactions** and **Row-Level Locking**.
  - In Prisma: `prisma.$transaction()` with an interactive transaction.
  - We can use a raw SQL query or a specific check-and-update pattern.
  - *Strategy*: Use `SELECT ... FOR UPDATE` on the course record to lock it during the enrollment process.

### 3. Workflow
1. **Student View**: Search catalog -> View available seats -> Click "Register".
2. **Backend**:
   - Start Transaction.
   - Lock Course record.
   - Count current `ENROLLED` students.
   - If `count < capacity`:
     - Create `Enrollment` record.
     - Commit Transaction.
   - Else:
     - Rollback / Return "Course Full" error.

## Proposed Changes

### Database Schema
- **`Course` Update**: Add `capacity` (Int, default 30).
- **`Enrollment` Model**: New model.
- **`EnrollmentStatus` Enum**: `ENROLLED`, `DROPPED`, `WAITLISTED`.

### Backend Implementation
- `EnrollmentModule`: New module.
- `EnrollmentService`: 
  - `enrollStudent(studentId, courseId)`: The core high-concurrency logic.
  - `getStudentSchedule(studentId)`: Fetch all enrolled courses for a student.
  - `getCourseRoster(courseId)`: Admin/Faculty view.
- `EnrollmentController`: Endpoints for students to register and view their schedule.

### Frontend Implementation
- `/portal/enrollment`: New page for students to browse and register.
- `/portal/schedule`: View for students' current course load.
- `/courses`: Update to show current enrollment/capacity.

## Challenges & Considerations
- **Waitlisting**: Should we implement a waitlist if a course is full? (Not strictly required for MVP but good to consider).
- **Prerequisites**: Checking if a student is eligible (Maybe in a future phase).
- **Performance**: High concurrency can lead to database contention. Locking the course row is the safest way to prevent overbooking.

## Next Steps
1. Finalize the schema changes.
2. Draft the implementation plan (06-01-PLAN.md).
