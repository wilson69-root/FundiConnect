Plan: Local Docker Database Setup for FundiConnect

TL;DR: Run PostgreSQL in a Docker container, apply your migration to set up the schema, configure environment variables to point to localhost, and create a local Supabase client mock that works with the local database. The main site connects via standard Postgres connection credentials instead of cloud Supabase. You'll be able to run the full app locally without any cloud dependencies.

Steps

1. **Set up PostgreSQL Docker container** with Docker Compose
   - Create docker-compose.yml at project root with PostgreSQL 15 image
   - Configure credentials, port (5432), and volume for data persistence
   - Command: `docker-compose up -d` to start

2. **Apply database migration** to local PostgreSQL
   - Use `psql` or a migration tool to run supabase/migrations/20250705115029_soft_cloud.sql
   - Creates all tables, indexes, triggers, and seed data (7 service categories)

3. **Create local development environment file**
   - Create .env.local with localhost PostgreSQL connection details
   - Instead of VITE_SUPABASE_URL/ANON_KEY, use raw Postgres credentials for local dev
   - Update .env.example to document the local setup

4. **Create a local Supabase client mock** (wrapper file)
   - Create src/lib/supabase-local.ts that:
     - Connects to local PostgreSQL directly using `@supabase/supabase-js` or pg library
     - Mocks the `auth` object with hardcoded test users
     - Intercepts RLS (Row Level Security) policies locally
   - Conditionally import local vs cloud client based on environment

5. **Update Vite config** to support local dev environment
   - Modify vite.config.ts to handle `.env.local` loading
   - Ensure environment conditional imports work correctly

6. **Start dev server and test connection**
   - Verify PostgreSQL container is running: `docker ps`
   - Run `npm run dev` with `.env.local` active
   - Test database queries in browser console (via `databaseService.ts`)

Verification

- Database running: `docker ps` shows postgres container
- Schema applied: Connect to container with `psql` and verify tables exist
- App connects: No "Supabase configuration missing" warnings (or warnings are expected/ignored for local mode)
- Data loads: Service categories appear on frontend, no database errors in console

Decisions

- Chose PostgreSQL plain Docker over Supabase emulation (simpler, no extra tooling)
- Mocking auth with hardcoded test users for development (sufficient for testing data layer)
- Environment variable isolation (`.env.local`) keeps cloud and local configs separate