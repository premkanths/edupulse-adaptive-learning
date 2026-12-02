# EduPulse — AI-Powered Adaptive Learning & Exam Intelligence Platform

[![Frontend](https://img.shields.io/badge/Frontend-React%2018%20%2B%20Vite-blue)](https://edupulse-adaptive-learning.vercel.app)
[![Backend](https://img.shields.io/badge/Backend-Spring%20Boot%203.3.4%20(Java%2021)-brightgreen)](backend/README.md)
[![ML Service](https://img.shields.io/badge/ML%20%26%20AKT-FastAPI%20%2B%20PyTorch-orange)](ml-service/README.md)
[![Database](https://img.shields.io/badge/Database-MySQL%208.0-4479A1)](database/schema.sql)

**EduPulse** is an end-to-end AI-powered adaptive learning, automated exam paper evaluation, and early-warning student analytics platform built for higher education institutions.

Unlike passive LMS portals that only store files and final marks, EduPulse scans or ingests marked exam answer scripts, diagnoses question-by-question mistakes against official rubrics, tracks concept mastery over time using **Attentive Knowledge Tracing (AKT)**, explains core theory in **simple, everyday language**, and powers a syllabus-grounded AI tutor (**Jarvis AI**) with voice input/output and real-time token streaming.

> 📖 **Looking for the full internal & user journey breakdown?** Read **[END_TO_END_WORKFLOW.md](END_TO_END_WORKFLOW.md)** for the complete start-to-finish workflow covering every screen, API call, ML/AI pipeline, database table, and edge case.

---

## 🌐 Live Deployment Architecture

* **Live Web App (Vercel):** [https://edupulse-adaptive-learning.vercel.app](https://edupulse-adaptive-learning.vercel.app)

| Layer | Technology | Hosting Platform | Port |
| :--- | :--- | :--- | :---: |
| **Frontend SPA** | React 18, Vite, Tailwind CSS, Recharts | **Vercel** (`frontend/`) | `5173` (dev) / `80` (Docker) |
| **Backend API** | Spring Boot 3.3.4, Java 21, Spring Security 6 (JWT), JPA | **Render / Railway** (`Dockerfile`) | `8080` |
| **ML & OCR Engine** | Python 3.11+, FastAPI, PyTorch, Scikit-Learn, FAISS, OpenCV | **Render / Railway** (`ml-service/`) | `8001` |
| **Database** | MySQL 8.0 (28 relational tables) | **Aiven / TiDB / Railway MySQL** | `3306` |

See **[DEPLOYMENT.md](DEPLOYMENT.md)** for full Docker Compose and Cloud deployment instructions.

---

## ✨ Key Features by Portal

### 👨‍🏫 Faculty / Teacher Portal (`/teacher/*`)
* **Exam Evaluation Demo & Mistake Inspector (`/teacher/presentation`):**
  * Clean, collapsed-by-default question breakdown with question-level mark deductions and misconception tagging.
  * **Master Answer Key & Rubric Viewer/Upload:** Upload or inspect the official reference answer key and grading rubric alongside student scripts.
  * **Live Camera Capture & Marked Paper Import:** Capture physical answer sheets using the webcam/device camera or upload scanned PDFs/images for OCR + AI evaluation.
* **Streamlined Exam Papers & Gradebook (`/teacher/exam-papers`):**
  * 2-step paper upload workflow, portal-rendered diagnostic modals, and instant student alerts.
* **Course Materials & Semantic RAG Ingestion (`/teacher/materials`):**
  * Upload lecture PDFs/slides; text is extracted via Apache PDFBox, chunked, and indexed into a persistent **FAISS** vector store for grounded tutoring.
* **Assessments, Question Bank & AI Quiz Generator (`/teacher/quizzes`, `/teacher/questions`, `/teacher/quizzes/ai-generate`):**
  * Create quizzes manually or auto-generate MCQs with AI, publish, and assign to cohorts.
* **At-Risk Early Warning Radar & Analytics (`/teacher/at-risk`, `/teacher/analytics`):**
  * ML risk classification (`LOW`, `MODERATE`, `HIGH`) using attendance, quiz average, AKT mastery, inactivity days, and missed assignments, plus 1-click email alerts.

### 🎓 Student Portal (`/student/*`)
* **Student Dashboard (`/student/dashboard`):**
  * Answers the 6 core learner questions: overall mastery, weak topics (`<60%`), next recommended goal, prerequisite bottlenecks, 3-step Today's Plan, and score trajectory.
* **Your Learning Summary & Action Plan (`/student/ai-summary` & Drawer):**
  * Explains academic standing, mastered concepts, priority practice topics, and core CS pillars (e.g., *Arrays & Computer Memory*, *Operating Systems & CPU*, *Databases & Tables*) in **clear, plain, student-friendly words** with 1-click **Take 5-Min Quiz**, **Read Lecture Notes**, and **Ask Jarvis**.
* **Jarvis AI Study Assistant (`/student/assistant` & Floating Widget):**
  * Real-time **Server-Sent Events (SSE)** token streaming, **Voice Input (Speech-to-Text)** and **Read Aloud (Text-to-Speech)**, Explanatory vs. Socratic mode toggle, and RAG grounding in teacher notes.
* **Career Guidance & 6-Month Semester Plan (`/student/career-guidance`, `/student/today-plan`):**
  * Structured semester milestones, daily study routine, and external coding portfolio tracking (`/student/external-profiles`: GitHub, LeetCode, HackerRank, Codeforces, LinkedIn).
* **Evaluated Exam Results & Instant Remedial Practice (`/student/results`):**
  * View graded exam papers, question-by-question feedback, PDF downloads, and instant targeted practice MCQs.
* **Privacy & Data Portability (`/student/privacy`):**
  * GDPR/FERPA consent management, full JSON data export, and account anonymization.

### 🏛️ Admin & Research Portal (`/admin/*`, `/architecture`)
* **System Overview & Institutional Reports (`/admin/dashboard`, `/admin/reports`):**
  * Cohort analytics, AI provider telemetry, and streaming CSV exports (students, at-risk roster, topic mastery).
* **Class Management & Bulk CSV/Excel Import (`/admin/users`, `/admin/import`):**
  * Preview, validate, and commit batch attendance and marks sheets (`ImportBatch`).
* **Platform Settings & Security Audit Logs (`/admin/settings`, `/admin/audit-logs`):**
  * Runtime configuration and immutable audit trails (`AuditEvent`), plus Actuator/Prometheus telemetry.
* **Interactive System Architecture Portal (`/architecture`):**
  * Zoomable SVG architecture map, sequential data journeys, MySQL schema explorer, and live service status indicators.

---

## 🧠 AI & Machine Learning Architecture

1. **Attentive Knowledge Tracing (AKT):**
   * Transformer self-attention with monotonic exponential temporal decay implemented in PyTorch (`ml-service/akt/`).
   * **Evaluated Metrics (`ml-service/akt/akt_metrics.json`):** `0.7625` ROC-AUC / `0.4101` RMSE vs. `0.5880` ROC-AUC / `0.4890` RMSE for standard BKT (**+29.68% AUC gain** on 7,553 test interactions).
   * Automatic closed-form **Bayesian Knowledge Tracing (BKT)** fallback inside Spring Boot (`BktService`) if the Python ML service is unreachable.
2. **At-Risk Early Warning Models (`ml-service/benchmark.json`):**
   * **Gradient Boosting:** `96.00%` Accuracy (`0.9951` ROC-AUC)
   * **Random Forest (Active Risk Predictor):** `94.33%` Accuracy (`0.9878` ROC-AUC)
3. **4-Tier Resilient LLM Cascade (`AiClientService`) with PII Masking (`PiiAnonymizerService`):**
   * **Tier 1:** Google Gemini &rarr; **Tier 2:** Groq Cloud &rarr; **Tier 3:** Local Ollama (`llama3`) &rarr; **Tier 4:** Deterministic Offline Educational Tutor.
4. **Handwritten Exam OCR Pipeline (`ml-service/main.py`):**
   * OpenCV CLAHE contrast equalization &rarr; Bilateral paper denoising &rarr; Adaptive Otsu binarization &rarr; Tesseract OCR / question block segmentation.

---

## 🚀 Running Locally

### Prerequisites
* **Java 21+** & **Apache Maven**
* **Node.js 18+** & **npm**
* **Python 3.10+**
* **MySQL 8.0** running on port `3306` (database `edupulse`)

### Option 1: One-Click Launcher Scripts
* **Windows:** Double-click or run `run_edupulse.bat`
* **Linux / macOS:** Run `./run_edupulse.sh`

### Option 2: Docker Compose (All 4 Services)
```bash
cp .env.example .env
docker compose up -d --build
```

### Option 3: Manual Startup
1. **ML Service (Port 8001):**
   ```bash
   cd ml-service
   pip install -r requirements.txt
   python -m uvicorn main:app --host 127.0.0.1 --port 8001
   ```
2. **Spring Boot Backend (Port 8080):**
   ```bash
   cd backend
   mvn spring-boot:run
   ```
3. **React Frontend (Port 5173):**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

* **App UI:** [http://localhost:5173](http://localhost:5173)
* **Swagger API Docs:** [http://localhost:8080/swagger-ui.html](http://localhost:8080/swagger-ui.html)
* **ML Health Check:** [http://localhost:8001/health](http://localhost:8001/health)

---

## 🔑 Pre-Seeded Demo Accounts

All seeded demo accounts use the password **`Password@123`** (also available via 1-click quick login on `/login`):

| Role | Name | Email | Section / Notes |
| :--- | :--- | :--- | :--- |
| **Admin** | Dr. Robert Vance | `admin@edupulse.local` | Institutional Oversight |
| **Teacher** | Prof. Sarah Connor | `teacher.sarah@edupulse.local` | Section A (17 students) |
| **Teacher** | Prof. Alan Turing | `teacher.alan@edupulse.local` | Section B (17 students) |
| **Teacher** | Prof. Ada Lovelace | `teacher.ada@edupulse.local` | Section C (16 students) |
| **Teacher** | Prof. Maya Lin | `teacher.maya@edupulse.local` | Section D Live Demo (10 students) |
| **Student** | Aarav Sharma | `student1@edupulse.local` | `student1` – `student60@edupulse.local` |

---

## 📁 Repository Structure

```text
edupulse/
├── frontend/                   # React 18 + Vite SPA (Light / Dark / Premium themes)
│   ├── public/demo_files/      # Sample evaluated PDFs, lecture notes, and CSV import sheets
│   ├── src/
│   │   ├── api/                # Centralized fetch client, JWT header, 60s SWR cache
│   │   ├── components/         # Navbar, Sidebar, Drawers, FloatingChatWidget, ErrorBoundary
│   │   ├── context/            # AuthContext, ThemeContext
│   │   └── pages/              # Student, Teacher, Admin portals + /architecture blueprint
│   └── vercel.json             # Vercel SPA routing rewrites
├── backend/                    # Spring Boot 3.3.4 REST API & Security (Java 21)
│   └── src/main/java/com/edupulse/
│       ├── config/             # Security, Cache, WebSocket STOMP, OpenAPI, Telemetry
│       ├── controller/         # Auth, Student, Teacher, Admin, Materials, Import, Research, User
│       ├── dto/                # Request/response DTOs & ApiResponse wrapper
│       ├── entity/             # 28 JPA entities + Role enum
│       ├── repository/         # 29 Spring Data JPA repositories
│       ├── security/           # JWT provider, filter, RateLimitingFilter, UserPrincipal
│       ├── seeder/             # Idempotent DatabaseSeeder (60 students, curriculum, exams)
│       └── service/            # AKT, BKT, Risk, Exam OCR/AI, RAG, Email, Weekly Cron, PII Masking
├── ml-service/                 # Python FastAPI ML, PyTorch AKT, FAISS RAG & OpenCV OCR
│   ├── akt/                    # PyTorch AKT model, weights, vocab, training & metrics
│   ├── data/                   # Persistent FAISS vector index & metadata
│   └── main.py                 # FastAPI endpoints (/predict, /akt/*, /rag/*, /ocr/*)
├── database/                   # schema.sql DDL reference
├── docs/                       # IEEE paper LaTeX sources, demo script, final project report
├── Dockerfile                  # Universal Spring Boot Docker build (Render / Railway)
├── docker-compose.yml          # Full 4-container orchestration (MySQL + ML + Backend + Frontend)
├── DEPLOYMENT.md               # Production deployment & Gmail SMTP setup guide
├── END_TO_END_WORKFLOW.md      # Complete start-to-finish system & user workflow manual
├── run_edupulse.bat            # Windows 1-click startup script
└── run_edupulse.sh             # Linux/macOS 1-click startup script
```
