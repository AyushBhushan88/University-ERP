# Architecture Patterns

**Domain:** University Management System (ERP)
**Researched:** 2025-04-06
**Overall confidence:** HIGH

## Recommended Architecture

A **Modular Monolith** transitioning to **Microservices** is recommended. Given the complexity of university operations, a modular monolith ensures consistency and easier transactions in the early phases, while strict module boundaries allow for future decoupling into independent services (e.g., separating the high-traffic Enrollment engine from the Finance module).

### Component Boundaries

| Component | Responsibility | Communicates With |
|-----------|---------------|-------------------|
| **Identity (IAM)** | Auth, RBAC, Single Sign-On (SSO) | All components (Auth middleware) |
| **Org Registry** | University hierarchy (Faculties, Depts, Programs) | SIS, Academic Catalog, HR |
| **SIS Core** | Student profiles, lifecycle status, documents | Admissions, Enrollment, Finance |
| **Academic Catalog**| Course definitions, credits, prerequisites | Enrollment, Grading, Scheduling |
| **Admissions** | Application funnel, document verification, intake | SIS Core, Finance (Application fees) |
| **Enrollment** | Course registration, capacity management | SIS Core, Catalog, Finance, Scheduling |
| **Grading** | Assessment entries, GPA calculation, transcripts | SIS Core, Catalog |
| **Finance** | Fee structures, billing, payments, payroll | SIS Core, Enrollment, Admissions, HR |
| **Faculty (HR)** | Faculty profiles, workload, department assignment | Scheduling, Org Registry |

### Data Flow

1.  **Student Onboarding:** `Admissions` collects data $\rightarrow$ Approval triggers `SIS Core` to create a permanent record $\rightarrow$ `IAM` generates student credentials.
2.  **Academic Cycle:** `Academic Catalog` defines courses $\rightarrow$ `Faculty (HR)` assigns teachers $\rightarrow$ `Enrollment` links students to courses based on `Catalog` rules.
3.  **Financial Trigger:** `Enrollment` success event $\rightarrow$ `Finance` calculates tuition based on course load $\rightarrow$ Student notified via `SIS/Mobile Dashboard`.
4.  **Completion:** `Grading` receives marks $\rightarrow$ `SIS Core` updates cumulative GPA $\rightarrow$ Graduation criteria check.

## Patterns to Follow

### Pattern 1: Event-Driven State Changes
**What:** Use an Event Bus (e.g., Redis Pub/Sub or Kafka) for cross-module updates.
**When:** When a student registers for a course, the Finance module needs to know to update the bill, and the LMS needs to know to grant access.
**Example:**
```typescript
// Enrollment Service
async function enrollStudent(studentId, courseId) {
  const enrollment = await db.enrollments.create({ studentId, courseId });
  eventBus.publish('STUDENT_ENROLLED', { studentId, courseId, credits: enrollment.credits });
}

// Finance Service (Subscriber)
eventBus.subscribe('STUDENT_ENROLLED', (data) => {
  billingService.calculateFees(data.studentId, data.credits);
});
```

### Pattern 2: Single Source of Truth (SSOT) for Profiles
**What:** Ensure student/faculty PII (Personally Identifiable Information) lives in exactly one module (`SIS Core` or `HR`).
**Why:** Prevents "drift" where a student's address is updated in Finance but not in the Registrar's records.

## Anti-Patterns to Avoid

### Anti-Pattern 1: The "Everything-Link" Table
**What:** A single massive table connecting Students, Courses, Grades, Fees, and Attendance.
**Why bad:** Causes massive lock contention during peak registration/grading periods.
**Instead:** Use specific relationship tables (e.g., `CourseEnrollments`, `StudentFinanceLedger`) owned by their respective modules.

### Anti-Pattern 2: Point-to-Point Integrations
**What:** Every module calling every other module's database or internal functions directly.
**Why bad:** Creates a "spaghetti" architecture where changing the Finance schema breaks the Admissions module.
**Instead:** Use an API Gateway or Internal Service Layer.

## Scalability Considerations

| Concern | At 100 users | At 10K users | At 1M users |
|---------|--------------|--------------|-------------|
| **Registration Peak**| Single DB instance | Read replicas for course info | Dedicated Enrollment Microservice with Queueing |
| **Reporting** | Direct SQL queries | Dedicated Reporting Replica | Data Lakehouse (Snowflake/BigQuery) |
| **File Storage** | Local filesystem | S3-compatible storage | CDN-backed distributed storage |

## Suggested Build Order (Dependencies)

1.  **Phase 1: Identity & Org Registry** (Foundation - cannot have students without an organization or login).
2.  **Phase 2: SIS Core & Academic Catalog** (Entities - need students and courses defined).
3.  **Phase 3: Admissions & Enrollment** (Workflow - the primary interaction of students with the system).
4.  **Phase 4: Faculty & Scheduling** (Resources - assigning staff to the created classes).
5.  **Phase 5: Finance & Grading** (Evaluation & Billing - the "output" of the academic cycle).

## Sources

- [Modern University ERP Architecture Trends (2024)](https://ijaidsml.org)
- [Enterprise Patterns for Higher Ed (Oracle/Workday Whitepapers)](https://oracle.com/industries/higher-education)
- [Composable ERP Strategies (Gartner)](https://gartner.com/en/information-technology/glossary/composable-erp)
