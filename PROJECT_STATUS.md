# Corruption Data Aggregator - Project Status & Launch Roadmap

## 1. Executive Summary
We have successfully built the **MVP (Minimum Viable Product)** foundation for the Corruption Data Aggregator platform. The application is a modern Next.js web app capable of displaying corruption cases, person profiles, and interactive relationship networks. The database schema is fully defined, and the AI/Scraper logic is scaffolded.

**Current State**: The application runs locally (`npm run dev`) with mock data for the UI. The backend logic (database, AI) is ready to be connected to real services once API keys are available.

---

## 2. Current Architecture

### Frontend (User Interface)
- **Framework**: [Next.js 14 (App Router)](https://nextjs.org/) for server-side rendering and routing.
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) + [shadcn/ui](https://ui.shadcn.com/) for a premium, responsive design.
- **Visualization**: `vis-network` for the interactive node-link graph on the Relationship page.
- **Key Pages**:
  - `src/app/page.tsx`: Homepage with stats and featured content.
  - `src/app/graph/page.tsx`: Interaactive corruption network graph.
  - `src/app/persons/[id]/page.tsx`: dynamic profiles with timelines.

### Backend & Data
- **Database ORM**: [Drizzle ORM](https://orm.drizzle.team/) for type-safe database interactions.
- **Database Schema**: Defined in `src/lib/db/schema.ts`. tailored for PostgreSQL.
  - Tables: `sources`, `articles`, `persons`, `cases`, `organizations`, `evidence`.
  - Relations are fully mapped (e.g., Cases have many Persons).
- **API Routes**:
  - `/api/scrape`: Configured to trigger the Python scraper.
  - `/api/process`: Configured to process articles using Generative AI.

### Intelligence Layer
- **AI Processing**: Google Gemini API (`src/lib/gemini.ts`) is set up to analyze news text and extract structured entities (Person Names, Amounts, Crime Types).
- **Scraper**: Python-based scraper (`scraper/`) designed to run independently, creating a separation of concerns between data gathering and the web UI.

---

## 3. Implementation Status

| Component | Status | Description |
|-----------|--------|-------------|
| **Project Setup** | ✅ Complete | Next.js, TypeScript, Tailwind, Dependencies installed. |
| **Database Schema** | ✅ Complete | all tables defined, migrations generated. |
| **Database Connection** | ⏳ Pending Keys | Connection logic written, awaiting `POSTGRES_URL`. |
| **UI Design** | ✅ Complete | All core pages and components implemented. |
| **AI Integration** | ⏳ Pending Keys | Client written, awaiting `GEMINI_API_KEY`. |
| **Scraper** | 🚧 Skeleton | Base structure ready, needs specific site rules. |

---

## 4. Roadmap to Launch

Since you currently do not have API keys, follow these steps when you are ready to go live.

### Step 1: Obtain Infrastructure Keys
1.  **Database (PostgreSQL)**:
    -   Go to [Vercel Storage](https://vercel.com/dashboard/storage) (or Neon.tech / Supabase).
    -   Create a new Postgres database.
    -   Copy the connection string (usually starts with `postgres://...`).
2.  **AI (Google Gemini)**:
    -   Go to [Google AI Studio](https://aistudio.google.com/).
    -   Create a free API Key.

### Step 2: Configure Environment
Create/Edit the `.env.local` file in the root directory:

```bash
# Database Connection
POSTGRES_URL="your_postgres_connection_string_here"

# AI Service
GEMINI_API_KEY="your_google_gemini_key_here"

# App URL (use localhost for local dev, your domain for prod)
NEXT_PUBLIC_APP_URL="http://localhost:3000"

# Security (for protecting API routes)
CRON_SECRET="create_a_random_password_here"
```

### Step 3: Initialize Database
Once `.env.local` has the correct `POSTGRES_URL`, run this command to create the tables in your actual database:

```bash
npx drizzle-kit push
```
*This will read your schema file and apply it to the live database.*

### Step 4: Verify & Run
1.  Restart the dev server: `npm run dev`.
2.  Visit the app. It will now be able to fetch real data (once you populate it).
3.  To populate data manually or test the scraper connection, you can use the `/api/process` endpoint or run the python script.

### Step 5: Deployment
-   **Web App**: Connect your GitHub repo to [Vercel](https://vercel.com). It will auto-detect the Next.js app. Add the Environment Variables in the Vercel Project Settings.
-   **Scraper**: Deploy the `scraper/` folder to a service like [Railway](https://railway.app) or [Render](https://render.com) that supports Python workers. Set it to run `main.py`.

---

## 5. Next Immediate Action
For now, you can continue to demo and refine the **UI** using the mock data currently hardcoded in the components. You do not need API keys to work on the frontend design (`page.tsx`, `components/`, etc.).

---

## 6. Development Setup Guide (For Collaborators)

If you are downloading this code from GitHub to work on it, follow these steps:

### 1. Requirements
- Node.js 18+ installed.
- Python 3.9+ (if working on the scraper).

### 2. Setup
Clone the repository and install dependencies:

```bash
git clone https://github.com/YourUsername/corruption-scraper.git
cd corruption-scraper
npm install
```

### 3. Running Locally
Start the development server:

```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to see the app.

### 4. Environment Variables
The project uses `.env.local` for secret keys. Ask the project owner for the keys, or create your own file based on `Step 2` in the "Roadmap to Launch" section above.
