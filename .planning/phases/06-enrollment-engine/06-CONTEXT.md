# Phase 6 Context: Enrollment Engine

## Status
- **Phase**: 6
- **Current Goal**: Build high-concurrency course registration system.
- **Progress**: Research complete. Ready for planning.

## Key Information
- **Requirement**: ENR-01
- **Objective**: Prevent overbooking via atomic transactions.
- **Success Criteria**:
  1. Students can register for courses.
  2. System respects seat limits.
  3. Students can view schedules.

## Technical Context
- **Models to Add**: `Enrollment`.
- **Fields to Add**: `Course.capacity` (Int).
- **Concurrency Control**: PostgreSQL Row-Level Locking via Prisma interactive transactions.

## Decisions
- [x] Use `Enrollment` model to link `Student` and `Course`.
- [x] Add `capacity` field to `Course` model.
- [ ] Decide on whether to implement a separate `CourseOffering` or keep it simple for now.

## Links
- [RESEARCH.md](./06-RESEARCH.md)
