# Virtual-Assistant-AI

## Local configuration

Copy each application's `.env.example` to `.env` in the same directory. Keep real values out of Git.

- Server — set the PostgreSQL variables and matching Prisma `DATABASE_URL`. Use host `db` inside Compose or `localhost` for a locally running server. Set `SECRET_KEY` to a fresh random signing key (for example, generate one with `openssl rand -hex 32`). The server requires this value. Set `LLM_API` to the trusted endpoint that receives chat messages.
- Client — set `NEXT_PUBLIC_API_URI` to the public API base URL. Use HTTPS in production. For Docker builds, pass `--build-arg NEXT_PUBLIC_API_URI=https://api.example.com`. Anyone can read this URL in the browser. Keep credentials out of it.
- Socket.IO clients pass the login token in `auth.token`. HTTP and socket chat operations use the signed-in account and only access its own sessions.

**Database warning** — The existing server Dockerfile runs `prisma migrate reset --force` at startup. Only use that command with a disposable database.
