# Testing Projects

Monorepo containing test framework examples: E2E (Cypress), Integration (Prisma), Jest, and Vitest.

## Quick Setup

**Prerequisites:** Node.js 18+, npm, Docker (for integration tests)

**Install all dependencies:**
```bash
for dir in e2e integration jesttest vitest; do (cd $dir && npm install); done
```

**Environment setup:**
- Copy `.env.example` to `.env` in projects that need it
- Configure database connection strings as needed

**Run tests:**
```bash
cd <project-name>
npm test
```

See individual project folders for specific documentation.
