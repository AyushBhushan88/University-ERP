<!-- GSD:project-start source:PROJECT.md -->
## Project

**University Management System (ERP)**

A comprehensive Enterprise Resource Planning (ERP) system designed to manage and automate the administrative and academic operations of a university. It provides a centralized platform for students, faculty, and administrators to interact and manage data efficiently.

**Core Value:** Streamlining university operations through a unified digital platform that ensures data integrity, accessibility, and efficient resource management.

### Constraints

- **Tech Stack**: To be determined during research phase.
- **Timeline**: To be determined during roadmap creation.
<!-- GSD:project-end -->

<!-- GSD:stack-start source:research/STACK.md -->
## Technology Stack

## Recommended Stack
### Core Framework
| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| **Next.js** | 15+ | Frontend / Web Portal | React-based, SSR/ISR for performance, strong SEO for public pages (Admissions). |
| **NestJS** | 10+ | Backend API | Node.js framework with built-in support for modular architecture, microservices, and TypeScript. |
| **TypeScript** | 5+ | Language | Essential for large-scale enterprise data structures and maintainability. |
### Database
| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| **PostgreSQL** | 16+ | Primary Data Store | Robust ACID compliance for grades and financial transactions; excellent JSONB support for flexible student profiles. |
| **Redis** | 7+ | Caching & Sessions | High-performance caching for session management and course availability during registration peaks. |
### Infrastructure
| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| **AWS (EKS)** | - | Orchestration | Kubernetes for scaling independent modules (Enrollment, Finance) based on load. |
| **AWS S3** | - | Document Storage | Scalable storage for student records, transcripts, and faculty documents. |
| **Kafka / RabbitMQ** | - | Message Broker | Handles asynchronous communication between modules (e.g., Enrollment $\rightarrow$ Billing). |
### Supporting Libraries
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| **Prisma / TypeORM** | - | ORM | Type-safe database interactions. |
| **Auth0 / Keycloak** | - | IAM | Industry-standard OIDC/SAML providers for university-wide SSO. |
| **Tailwind CSS** | 3.4+ | Styling | Rapid UI development with consistent design patterns. |
## Alternatives Considered
| Category | Recommended | Alternative | Why Not |
|----------|-------------|-------------|---------|
| Backend | NestJS | Spring Boot | NestJS allows sharing types with the Next.js frontend and has a faster dev cycle for initial MVP. |
| Database | PostgreSQL | MongoDB | Higher-ed data (grades, fees) is inherently relational; Postgres offers better consistency. |
## Installation
# Core Backend (NestJS)
# Core Frontend (Next.js)
# Database (Prisma)
## Sources
- [Modern Tech Stack for ERP 2024](https://devpulse.com)
- [Node.js vs Java for Enterprise ERP](https://griddynamics.com)
- [Official NestJS Documentation](https://docs.nestjs.com)
<!-- GSD:stack-end -->

<!-- GSD:conventions-start source:CONVENTIONS.md -->
## Conventions

Conventions not yet established. Will populate as patterns emerge during development.
<!-- GSD:conventions-end -->

<!-- GSD:architecture-start source:ARCHITECTURE.md -->
## Architecture

Architecture not yet mapped. Follow existing patterns found in the codebase.
<!-- GSD:architecture-end -->

<!-- GSD:workflow-start source:GSD defaults -->
## GSD Workflow Enforcement

Before using Edit, Write, or other file-changing tools, start work through a GSD command so planning artifacts and execution context stay in sync.

Use these entry points:
- `/gsd:quick` for small fixes, doc updates, and ad-hoc tasks
- `/gsd:debug` for investigation and bug fixing
- `/gsd:execute-phase` for planned phase work

Do not make direct repo edits outside a GSD workflow unless the user explicitly asks to bypass it.
<!-- GSD:workflow-end -->



<!-- GSD:profile-start -->
## Developer Profile

> Profile not yet configured. Run `/gsd:profile-user` to generate your developer profile.
> This section is managed by `generate-claude-profile` -- do not edit manually.
<!-- GSD:profile-end -->
