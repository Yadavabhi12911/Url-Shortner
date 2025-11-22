# Url Shortner

Simple URL shortener project with separate `client` and `server` folders.

**Stack**: Node.js, Express, React (Vite), Prisma (Postgres)

**Repo structure**
- `client/` — React frontend (Vite)
- `server/` — Express backend, Prisma schema in `server/prisma`
- `server/prisma/` — Prisma schema and migrations

**Prerequisites**
- Node.js (v16+ recommended)
- A PostgreSQL database and its connection URL

**Environment**
Create a `.env` file inside the `server/` folder with at least:

```
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE"
PORT=4000
```

**Install**
Install dependencies separately for client and server.

```
cd server
npm install

cd ../client
npm install
```

**Database (Prisma)**
- Prisma schema: `server/prisma/schema.prisma`
- Generate Prisma client:

```
cd server
npm run prisma:generate
```

- Run migrations (development):

```
npm run prisma:migrate
```

**Run (development)**
- Start server (with autoreload):

```
cd server
npm run dev
```

- Start client dev server:

```
cd client
npm run dev
```

Open the client in the browser (Vite will show the URL, typically `http://localhost:5173`). The server listens on the `PORT` set in `server/.env` (default `4000`).

**Build / Production**
- Build client:

```
cd client
npm run build
```

- Start server:

```
cd server
npm start
```

**Notes**
- Keep `server/prisma/migrations` committed; they represent schema history.
- Don't commit any `.env` files — they are included in `.gitignore`.

If you'd like, I can add a root-level `package.json` and a single `npm` script to run both client and server concurrently, or add a development `Makefile` / `scripts` to streamline running both services.
