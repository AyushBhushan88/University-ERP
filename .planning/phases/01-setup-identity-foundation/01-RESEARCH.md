# Phase 1: Setup & Identity Foundation - Research

**Researched:** 2025-04-06
**Domain:** Identity Access Management (IAM), Organizational Structure, Enterprise Foundation
**Confidence:** HIGH

## Summary

This phase establishes the bedrock for the University ERP by implementing a secure, scalable identity provider (Keycloak) and a core organizational registry (Faculties, Departments, Programs). The architecture follows a **Backend-for-Frontend (BFF)** pattern using **Auth.js (v5)** in the Next.js frontend to securely handle OIDC flows, while the NestJS backend acts as a **Resource Server** validating JWTs via public keys (RS256).

**Primary recommendation:** Use the official Keycloak Docker image (Quarkus-based) for IAM and implement a custom NestJS OIDC strategy with `passport-jwt` + `jwks-rsa` to avoid heavy vendor-specific library lock-in while maintaining high security.

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions
- **D-01:** Sidebar-heavy enterprise layout (Standard for ERP systems) to handle high navigation density.
- **D-02:** Keycloak OIDC integration (Standard for institutional security and SSO readiness).
- **D-03:** Standard 3-level hierarchy: Faculty -> Department -> Program.
- **D-04:** Core roles: Admin, Faculty, Student, Registrar, Finance.

### the agent's Discretion
- Modular Monolith structure (recommended in research).
- Keycloak integration library choices (Custom OIDC vs. `nest-keycloak-connect`).
- UI component library choice (Tailwind CSS confirmed).

### Deferred Ideas (OUT OF SCOPE)
- AI Success Analytics (Phase 6+)
- Blockchain Credentials (Phase 6+)
</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| REQ-SETUP-01 | Secure Login (OIDC/Keycloak) | Keycloak 24+ Docker setup and NextAuth v5 configuration patterns. |
| REQ-SETUP-02 | Organizational Registry | Standard 3-level relational schema for higher-ed (Faculty/Dept/Prog). |
| REQ-RBAC-01 | Role-Based Access Control | Mapping Keycloak realm/client roles to NestJS Guards and Next.js Middleware. |
</phase_requirements>

## Standard Stack

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| **Keycloak** | 24.0+ | Identity Provider (IdP) | Institutional standard, OpenID Connect (OIDC) compliant, supports RBAC/ABAC. |
| **Auth.js (NextAuth)** | 5.0 (Beta) | Frontend Auth (BFF) | Seamless Next.js 15 integration, supports secure server-side session management. |
| **passport-jwt** | 4.0 | Backend JWT Validation | Industry standard for validating OIDC tokens in NestJS. |
| **jwks-rsa** | 3.1 | Public Key Retrieval | Automatically fetches Keycloak signing keys from `.well-known/jwks.json`. |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| **Prisma** | 5.x | ORM | Type-safe database access for the Org Registry. |
| **shadcn/ui** | - | UI Components | Accessible, high-density components for the Sidebar-heavy layout. |
| **lucide-react** | - | Icons | Standard iconography for enterprise dashboards. |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| `passport-jwt` | `nest-keycloak-connect` | `nest-keycloak-connect` offers deep UMA 2.0 integration but adds significant vendor lock-in and boilerplate for simple RBAC. |
| Custom Auth | Auth0 | Keycloak is open-source and self-hosted, fitting the "institutional security" and sovereignty requirement. |

**Installation:**
```bash
# Backend
npm install @nestjs/passport passport passport-jwt jwks-rsa
npm install -D @types/passport-jwt

# Frontend
npm install next-auth@beta
```

## Architecture Patterns

### Recommended Project Structure
```
/
├── apps/
│   ├── backend/             # NestJS 10
│   │   ├── src/
│   │   │   ├── identity/    # Auth guards, JWT strategies
│   │   │   ├── registry/    # Org hierarchy (Faculty, Dept, Program)
│   │   │   └── common/      # Shared decorators/interceptors
│   ├── frontend/            # Next.js 15
│   │   ├── src/
│   │   │   ├── app/         # App Router (dashboard, auth)
│   │   │   ├── components/  # Sidebar, Layouts
│   │   │   └── lib/         # Auth.js config
├── docker/
│   └── keycloak/            # Keycloak themes/config
└── docker-compose.yml       # Keycloak + Postgres + Redis
```

### Pattern 1: Backend-for-Frontend (BFF)
**What:** The Next.js server handles the OIDC exchange and stores tokens in a secure cookie. It passes the Bearer token to the NestJS API.
**When to use:** All web interactions.
**Why:** Mitigates XSS/Token theft risks by never exposing tokens to browser JS.

### Pattern 2: Multi-level Org Hierarchy
**What:** Relational structure with strict foreign keys.
**When to use:** Faculty -> Department -> Program.
**Example (Prisma):**
```prisma
model Faculty {
  id          String       @id @default(uuid())
  code        String       @unique // e.g., "SCI"
  name        String
  departments Department[]
}

model Department {
  id        String    @id @default(uuid())
  facultyId String
  code      String    @unique // e.g., "CS"
  name      String
  faculty   Faculty   @relation(fields: [facultyId], references: [id])
  programs  Program[]
}
```

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| OIDC Flow | Custom login forms | Keycloak / Auth.js | OIDC involves complex handshakes, PKCE, and token rotation that are hard to secure. |
| Session Management | Custom cookies | Auth.js | Handles encryption, CSRF, and rotation automatically. |
| JWT Verification | Manual decoding | `passport-jwt` | Validates signatures, expiration, audience, and issuer correctly. |

## Common Pitfalls

### Pitfall 1: Token Audience Mismatch
**What goes wrong:** NestJS rejects valid Keycloak tokens.
**Why it happens:** Keycloak tokens often have `aud` set to `account` or the client ID.
**How to avoid:** Explicitly check the `aud` claim in the JWT and configure the NestJS strategy to accept it.

### Pitfall 2: Keycloak `start-dev` in Production
**What goes wrong:** Insecure cookies and HTTP-only access.
**Why it happens:** Using the dev command for convenience.
**How to avoid:** Always use `start` with SSL/TLS certificates and `KC_PROXY=edge` for any non-local environment.

## Code Examples

### 1. Keycloak 24 Docker Compose (Standard Setup)
```yaml
# Source: Official Keycloak Guides 2024
services:
  keycloak:
    image: quay.io/keycloak/keycloak:24.0
    command: start-dev
    environment:
      KC_DB: postgres
      KC_DB_URL: jdbc:postgresql://db:5432/keycloak
      KC_DB_USERNAME: keycloak
      KC_DB_PASSWORD: password
      KEYCLOAK_ADMIN: admin
      KEYCLOAK_ADMIN_PASSWORD: admin
      KC_HTTP_ENABLED: "true"
    ports:
      - "8080:8080"
```

### 2. NestJS 10 JWT Strategy (RS256)
```typescript
// Source: @nestjs/passport + jwks-rsa docs
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      secretOrKeyProvider: passportJwtSecret({
        cache: true,
        jwksUri: `${process.env.KEYCLOAK_ISSUER}/protocol/openid-connect/certs`,
      }),
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      issuer: process.env.KEYCLOAK_ISSUER,
      algorithms: ['RS256'],
    });
  }

  validate(payload: any) {
    return { 
      id: payload.sub, 
      roles: payload.realm_access?.roles 
    };
  }
}
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| Store JWT in LocalStorage | BFF / Encrypted Cookies | 2022+ | Significant security boost against token theft. |
| Hardcoded Public Keys | JWKS Endpoint | 2021+ | Support for automated key rotation without redeploy. |
| Mono-Repo (Lerna) | Turborepo / NPM Workspaces | 2023+ | Faster builds and clearer dependency graphs for Nest/Next projects. |

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Node.js | All | ✓ | 22.22.0 | — |
| NPM | All | ✓ | 10.9.4 | — |
| Docker | Keycloak/DB | ✓ | 29.1.3 | — |
| Docker Compose | Keycloak/DB | ✓ | v5.0.0 | — |
| PostgreSQL | DB | ✗ (local) | — | Use Docker container |

**Missing dependencies with no fallback:**
- None.

**Missing dependencies with fallback:**
- **PostgreSQL:** Local `psql` missing, but Docker is available for containerized DB.

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | Jest (Backend) / Vitest (Frontend) |
| Config file | `jest.config.ts` / `vitest.config.ts` |
| Quick run command | `npm test` |
| Full suite command | `npm run test:e2e` |

### Phase Requirements → Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| REQ-SETUP-01 | Login redirects to Keycloak | E2E (Playwright) | `npx playwright test auth.spec.ts` | ❌ Wave 0 |
| REQ-SETUP-02 | Can create Faculty/Dept | Integration | `npm run test:registry` | ❌ Wave 0 |
| REQ-RBAC-01 | Forbidden if role missing | Unit (Guards) | `jest src/identity/guards` | ❌ Wave 0 |

### Wave 0 Gaps
- [ ] `apps/backend/test/auth.e2e-spec.ts` — OIDC flow validation.
- [ ] `apps/backend/src/registry/registry.service.spec.ts` — Hierarchy logic.
- [ ] `apps/frontend/e2e/auth.setup.ts` — Keycloak test container setup.

## Sources

### Primary (HIGH confidence)
- **Official NestJS Docs** - Passport integration.
- **Official Keycloak 24 Docs** - Quarkus configuration.
- **Auth.js (NextAuth) v5 Docs** - App Router integration.

### Secondary (MEDIUM confidence)
- **Cloud Native Patterns (O'Reilly)** - BFF pattern details.

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH - NestJS/Keycloak are mature.
- Architecture: HIGH - BFF is the current industry standard for OIDC.
- Pitfalls: MEDIUM - Keycloak configuration can be finicky.

**Research date:** 2025-04-06
**Valid until:** 2025-07-06
