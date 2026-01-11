# JobFabric Backend (Spring Boot)

## What you get
- Email/password authentication
- JWT access token stored in an **HttpOnly cookie**
- Middleware validation via Spring Security `OncePerRequestFilter`
- Role-based access (`USER`, `ADMIN`)
- PostgreSQL (works with Supabase Postgres)

## Prereqs
- Java 17+
- Maven (`mvn`)

## Configure environment
Create `Backend/.env` (or export env vars in your shell). This project will auto-load `.env` on startup.

```bash
export DB_URL='jdbc:postgresql://<supabase-host>:5432/postgres'
export DB_USERNAME='postgres'
export DB_PASSWORD='<your-password>'

# MUST be long/random (>= 32 chars recommended)
export JWT_SECRET='<a-very-long-random-secret>'

# Vite dev server
export CORS_ALLOWED_ORIGINS='http://localhost:5173'

# For local http dev, keep false
export COOKIE_SECURE='false'
export COOKIE_SAMESITE='Lax'
```

Never commit secrets to git. Use `.env` (see `.env.example`) or real environment variables.

Supabase provides connection info in the dashboard (Database settings). Use the **Direct connection** host/port.

## Run
From repo root:

```bash
cd Backend
mvn spring-boot:run
```

Backend runs on `http://localhost:8080`.

## Auth flow
- `POST /api/auth/register`
- `POST /api/auth/login` sets an HttpOnly cookie named `access_token`
- Send requests with cookies enabled (`credentials: 'include'` in fetch)
- `POST /api/auth/logout` clears the cookie

## CORS + cookies note
If your frontend is on a different origin (different port), browsers may require `SameSite=None; Secure` for cookies.
- `SameSite=None` requires `Secure=true` (HTTPS)
- For local dev over HTTP, prefer using a proxy (Vite proxy) or run frontend and backend on same origin.
