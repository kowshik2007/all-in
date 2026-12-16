# ALL IN

**Everything. Everywhere. All in One.** A modular workspace bringing AI, productivity, security, community, learning, and business tools together.

## What’s included

- **AI:** local assistant, content prompts, code review checklist, SVG visual studio, and study helper.
- **Smart:** safe calculator, unit converter, notes, tasks, focus timer, and file-vault API foundation.
- **Security:** in-browser password strength and generator, URL awareness checks, and privacy checklist.
- **Connect:** community workspace and messaging API foundation with Socket.io transport.
- **Learn:** course catalog, lesson progress API, and quiz-ready course structure.
- **Business:** project planning, startup canvas, and MRR/ARR/runway calculators.

The client uses local browser state for its interactive tools and communicates with an Express API for account, task, note, and workspace data. MongoDB is optional for local exploration; set `USE_IN_MEMORY_DB=true` to launch a temporary database.

## Requirements

- Node.js 20.19+
- npm 10+
- MongoDB, MongoDB Atlas, or the optional in-memory MongoDB server

## Setup

```bash
npm install
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
npm run dev
```

The frontend is served at `http://localhost:5173`; the API health check is at `http://localhost:5001/api/health`.

Configure `MONGODB_URI` and a long random `JWT_SECRET` in `backend/.env`. For a disposable database without installing MongoDB, set `USE_IN_MEMORY_DB=true`; the `mongodb-memory-server` package downloads a MongoDB binary on first start. The built-in AI runs offline and does not send prompts to a third party. An Ollama endpoint can be configured with `AI_PROVIDER=ollama` and `OLLAMA_BASE_URL`.

## Commands

```bash
npm run dev
npm test
npm run build
```

## Production notes

Deploy the frontend and backend separately, set `VITE_API_URL` and `VITE_SOCKET_URL` for the frontend, and configure `MONGODB_URI`, `JWT_SECRET`, `CLIENT_URL`, and `AI_PROVIDER` on the backend. Use HTTPS, a managed MongoDB deployment, private file storage, and a production-grade secret manager. The included file-vault route foundation intentionally requires an authenticated user and enforces upload size limits; production deployments should add malware scanning and object storage.
