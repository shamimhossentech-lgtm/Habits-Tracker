# AI Daily Planner & Routine Manager

A visually stunning, full-stack, mobile-friendly productivity platform that leverages Google Gemini AI. It enables users to automatically plan routines, build study revision structures, measure hydration consistency, and converse with an AI performance coach.

---

## 🚀 Key Modules & Architecture

The application adopts a **Full-Stack Client-Server architecture** utilizing **React (Vite) + Tailwind CSS** for the front-end and **Node.js (Express)** for the backend. Calls to the **Google Gemini API** are kept strictly on the server side to guard sensitive API keys securely.

### Core Architecture Components

1. **AI Daily Routine Generator (`/api/generate-routine`)**
   - Directs `gemini-3.5-flash` to construct a balanced hourly day based on user wakeup/sleep cycles, gym times, prayer guidelines, and priority goals.
   - Leverages a defined `responseSchema` from the `@google/genai` SDK to fetch structured JSON data.

2. **Smart Study & Revision Planner (`/api/generate-study-plan`)**
   - Synthesizes spaced-repetition revision schedules based on final exam targets, countdown scopes, priority parameters, and topic details.

3. **Atlas AI Productivity Coach (`/api/chat`)**
   - Context-preserving chat co-pilot designed around Notion + Todoist UI/UX aesthetics.

4. **Deep Focus Clock & synthesized chime**
   - Features customizable Pomodoro focus modes (25, 45, 50, mins) with full screen Zen views and browser oscillator sound synths.

5. **Local Persistent Storage Engine**
   - Syncs all task toggles, water logs, custom prayer marks, accomplishments, and visual dark themes into browser `localStorage`, supporting offline-first access.

---

## 🛠️ Local Development & Setup

Follow these simple steps to spin up the full-stack system:

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy the `.env.example` file and create a `.env` in the root:
```bash
cp .env.example .env
```
Inside `.env`, populate your Gemini Credentials:
```env
GEMINI_API_KEY="YOUR_ACTUAL_API_KEY_HERE"
```

### 3. Spin Up Dev Server
Launch the Express server with Vite middleware bindings on port 3000:
```bash
npm run dev
```

---

## 📦 Production Builds & Deployment

The application is bundled using an optimized build pipeline:

1. **Client-Side SPA assets** are built by Vite to static targets inside the `dist/` directory.
2. **Server-Side API routes** inside `/server.ts` are bundled by `esbuild` into a single, self-contained CommonJS target (`dist/server.cjs`), eliminating ES module import resolution problems in server-less or container runtimes:

```bash
npm run build
```

This compiles your full-stack application and runs it STANDALONE:
```bash
npm run start
```

---

## 🛡️ License

Portions of this codebase are licensed under the Apache License 2.0. Clean, scalable, modular, and developer-friendly. Developed for Google AI Studio Build.
