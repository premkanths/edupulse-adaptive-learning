# EduPulse — Complete End-to-End Project Workflow (Start to Finish)

This guide explains **every single part of EduPulse from start to finish** — how the servers boot, how a user click travels from the browser through security filters to Spring Boot, MySQL, Python ML/OCR/FAISS, and external LLMs, and how every feature works internally.

---

## Table of Contents
1. [System Startup & Boot Sequence](#1-system-startup--boot-sequence)
2. [Request Lifecycle, Security, Caching & Guardrails](#2-request-lifecycle-security-caching--guardrails)
3. [Role 1: Faculty / Teacher Complete Workflow](#3-role-1-faculty--teacher-complete-workflow)
4. [Role 2: Student Complete Workflow](#4-role-2-student-complete-workflow)
5. [Role 3: Admin & Institutional Governance Workflow](#5-role-3-admin--institutional-governance-workflow)
6. [Internal AI, ML, RAG & OCR Pipelines](#6-internal-ai-ml-rag--ocr-pipelines)
7. [Automated Notifications, Emails & WebSockets](#7-automated-notifications-emails--websockets)
8. [Complete Frontend Route Map](#8-complete-frontend-route-map)
9. [Complete Backend & ML API Map](#9-complete-backend--ml-api-map)
10. [Database Entities (28 Relational Tables)](#10-database-entities-28-relational-tables)
11. [Local vs. Cloud Production Workflow](#11-local-vs-cloud-production-workflow)

---

## 1. System Startup & Boot Sequence

When you run EduPulse (`run_edupulse.bat`, `run_edupulse.sh`, `docker compose up`, or manually), 4 processes boot in a coordinated sequence:

### Step 1 — MySQL 8.0 Database (`Port 3306`)
* Hosts the `edupulse` schema (all 28 relational tables).
* Spring Boot connects via HikariCP (`minimum-idle: 3`, `maximum-pool-size: 10`, `connection-timeout: 20000ms`).
* Hibernate runs with `spring.jpa.hibernate.ddl-auto: update` so missing columns/tables are created automatically.

### Step 2 — Python FastAPI ML Service (`Port 8001`, `ml-service/main.py`)
On `@app.on_event("startup")`:
1. **`load_or_train_model()`**: Loads `ml-service/risk_model.joblib` (calibrated `RandomForestClassifier`). If missing, invokes `train_model.train_and_export()` automatically.
2. **`init_faiss()`**: Loads persistent FAISS inner-product index (`ml-service/data/faiss_index.bin`, `dim=384`) and chunk metadata (`faiss_metadata.json`). Creates an empty index if none exists.
3. **`akt_engine.load()`**: Loads PyTorch Attentive Knowledge Tracing weights (`ml-service/akt/akt_weights.pt`), vocabulary mappings (`akt_vocab.json`), and evaluation metrics (`akt_metrics.json`). If PyTorch is unavailable, runs in safe baseline fallback mode.
4. Exposes `GET /health` reporting `risk_model_loaded`, `akt_model_loaded`, and `faiss_vectors_indexed`.

### Step 3 — Spring Boot 3.3.4 Backend (`Port 8080`, `backend/`)
1. Loads configuration from `application.yml` (plus optional `application-local.yml` and environment variables).
2. **`CacheConfig`**: Attempts Redis connection; if Redis is absent, automatically falls back to an in-memory `ConcurrentMapCacheManager` (with `management.health.redis.enabled: false` so `/actuator/health` stays `UP`).
3. **`MlServiceHealthIndicator`**: Registers custom `/actuator/health` check pinging `${ML_SERVICE_URL}/health`.
4. **`WebSocketConfig`**: Enables STOMP message broker on `/ws` (with SockJS fallback) using `/topic` and `/queue` prefixes.
5. **`DatabaseSeeder` (`CommandLineRunner`)**: Checks whether 60+ students, 100+ questions, course materials, 50+ exam paper analyses, and Section D demo accounts already exist. If not, idempotently seeds:
   * **1 Admin:** `admin@edupulse.local`
   * **4 Teachers:** Prof. Sarah Connor (`Section A`), Prof. Alan Turing (`Section B`), Prof. Ada Lovelace (`Section C`), Prof. Maya Lin (`Section D Live Demo`)
   * **60 Students:** `student1@edupulse.local` – `student60@edupulse.local` across `HIGH`, `MODERATE`, `AT_RISK`, and `DEMO` cohorts (all password `Password@123`, BCrypt-hashed)
   * **5 Core CS Subjects** (DSA, DBMS, OS, CN, Software Engineering), Topics with prerequisites (`Topic.prerequisiteTopic`), Questions, Quizzes, Academic/Attendance records, and Evaluated Exam Papers.

### Step 4 — React 18 + Vite Frontend (`Port 5173`, `frontend/`)
1. `index.html` immediately reads `localStorage` (`edupulse-theme` + `edupulse-theme-explicit`) **before React mounts** to prevent theme flash (`premium` default, `dark`, or `light`).
2. `vite.config.js` proxies `/api/*` requests during local dev to `http://localhost:8080`.
3. `App.jsx` wraps the app in `ThemeProvider` &rarr; `AuthProvider` &rarr; `BrowserRouter` and lazy-loads all portal pages via `React.lazy` + `Suspense`.

---

## 2. Request Lifecycle, Security, Caching & Guardrails

Every single API call from the browser passes through this exact chain:

```text
Browser UI Component
  │
  ▼ (1) frontend/src/api/client.js
  │   - Resolves API_BASE (VITE_API_URL in prod, '/api' in local dev)
  │   - For GET calls (unless noCache: true): checks 60-second in-memory Map cache (SWR)
  │   - For POST/PUT/DELETE: clears in-memory API cache automatically
  │   - Injects `Authorization: Bearer <edupulse_token>` header
  │   - Strips manual `Content-Type` if body is `FormData` (lets browser set multipart boundary)
  │
  ▼ (2) RateLimitingFilter (Spring Boot OncePerRequestFilter)
  │   - Sliding-window Token Bucket per client key + endpoint tier (60,000ms window):
  │     * AI endpoints: 30 req/min
  │     * Auth endpoints: 20 req/min
  │     * Default endpoints: 180 req/min
  │   - Skips `/actuator`, `/swagger`, `/v3/api-docs`, `/ws`
  │   - Returns HTTP 429 if exhausted
  │
  ▼ (3) JwtAuthenticationFilter + SecurityConfig
  │   - Validates HS256 JWT token via JwtTokenProvider (24h expiration)
  │   - Loads UserPrincipal via CustomUserDetailsService
  │   - Enforces Role-Based Access Control (STUDENT / TEACHER / ADMIN)
  │   - Invalid/missing JWT returns JSON 401 via JwtAuthEntryPoint
  │
  ▼ (4) Controller -> Service -> Repository / ML / LLM
  │   - Before calling external LLMs, `PiiAnonymizerService.maskPii()` strips
  │     emails, phone numbers, USN/student IDs, and explicit `Name:` declarations
  │   - `AiTelemetryMetrics` records latency histograms + success/fail counts per AI tier
  │
  ▼ (5) Unified Response & Error Handling
      - Controllers return `ApiResponse<T>` (`success`, `message`, `data`, `timestamp`)
      - Unhandled errors are caught cleanly by `GlobalExceptionHandler`
```

### Authentication Flow (`/login` & `/register`)
1. User opens `/login` &rarr; sees role badge (`Learner Portal`, `Faculty Portal`, `Administration`), email/password form, **1-click Student/Teacher/Admin Quick Login buttons**, and the **60-student & 4-teacher Demo Persona Selector modal** (with search, Section A–D filter, and risk category filter).
2. `POST /api/auth/login` normalizes email &rarr; verifies BCrypt password &rarr; returns `{ token, id, name, email, role }`.
3. `AuthContext` stores `edupulse_token` and user metadata in `localStorage` and routes:
   * `STUDENT` &rarr; `/student/dashboard`
   * `TEACHER` &rarr; `/teacher/dashboard`
   * `ADMIN` &rarr; `/admin/dashboard`

---

## 3. Role 1: Faculty / Teacher Complete Workflow

### 3.1 Faculty Hub (`/teacher/dashboard`)
* Loads `GET /api/teacher/dashboard` and `GET /api/notifications/faculty`.
* Displays class cohorts, active remedial intervention queue (students `<60%` mastery or flagged by ML), recent quiz completions, and quick-action navigation.

### 3.2 Exam Evaluation Demo, Camera Capture & Master Rubric (`/teacher/presentation`)
Designed for live classroom evaluation & faculty review:
1. **Paper Selector:** Switch between demo evaluated papers (e.g., *Rohan Gupta — OS 31/50*, *Ananya Patel — DBMS 38/50*, *Aakash Varma — DSA 34/50*) or newly captured/imported sheets.
2. **Collapsed-by-Default Questions:** All questions start collapsed (`expandedQuestions = {}`) so faculty aren't overwhelmed; clicking any question expands:
   * Original exam question
   * Student's written answer
   * Official model answer
   * Exact marks deducted & rubric violation reason
   * Tagged misconception & 1-click **"Send Alert / Practice to Student"**
3. **Master Answer Key & Rubric Viewer/Upload:** Faculty can view the official correct questions & answers key and upload a reference key file to compare grading transparently.
4. **Live Camera Capture & Marked Paper Import:**
   * **Capture via Camera:** Opens device webcam/camera stream (`navigator.mediaDevices.getUserMedia`), captures snapshot to canvas/image, and submits for OCR + AI evaluation.
   * **Import Marked Paper:** Upload PDF/image directly; triggers OpenCV OCR + question deduction parsing and renders mistake cards immediately.

### 3.3 Streamlined Exam Papers & Gradebook (`/teacher/exam-papers`)
1. Lists students and evaluated exam records (`GET /api/teacher/students`, `GET /api/teacher/exam-papers`, `GET /api/teacher/class-marks`).
2. **2-Step Upload Modal** (portaled into `document.body` via `ReactDOM.createPortal` so it always centers cleanly in the viewport regardless of page scroll):
   * Select Student & Subject &rarr; drop PDF/image &rarr; `POST /api/teacher/exam-papers/upload`.
   * `ExamPaperAnalysisService` extracts text (Apache PDFBox + Python `/ocr/analyze-script`), identifies question mistakes, persists `ExamPaperAnalysis`, and pushes a live notification to the student (`NotificationService`).
3. **View Diagnostic Modal** (also portaled to `document.body`): Shows total marks, percentage, academic grade (`Remedial Alert`), deduction breakdown, and 1-click PDF download (`/api/teacher/exam-papers/{id}/download`).

### 3.4 Course Materials & RAG Vector Indexing (`/teacher/materials`)
1. Teacher selects a subject (never forced into an "All Subjects" clutter view) and uploads PDF slides or raw text (`POST /api/teacher/materials/upload` or `/upload-text`).
2. `CourseMaterialService` extracts text via **Apache PDFBox** (or Apache POI for Office files), splits into ~500-token `MaterialChunk` rows in MySQL, and sends vector embeddings to Python `POST /rag/index` to store persistently in `ml-service/data/faiss_index.bin`.

### 3.5 Question Bank, Quizzes & AI Quiz Generator (`/teacher/questions`, `/teacher/quizzes`, `/teacher/quizzes/ai-generate`)
1. **Manual Question Bank:** Create topic-tagged MCQs (`POST /api/teacher/questions`).
2. **AI Quiz Generator:** Pick a subject/topic &rarr; `POST /api/teacher/quizzes/ai-generate` (`AiQuizGeneratorService`) calls the 4-tier LLM chain to synthesize syllabus-aligned MCQs with explanations.
3. **Publish & Assign:** `POST /api/teacher/quizzes/{quizId}/publish` and `/assign` pushes assignments (`QuizAssignment`) to students.

### 3.6 Classroom Monitor, At-Risk Radar & Analytics (`/teacher/at-risk`, `/teacher/analytics`)
* View ML risk predictions (`GET /api/teacher/at-risk-students`), manually recalculate a student (`POST /api/teacher/at-risk-students/{id}/recalculate`), or dispatch 1-click/batch **Quiz Reminder**, **Risk Alert**, or **Weekly Summary** emails.

---

## 4. Role 2: Student Complete Workflow

### 4.1 Student Dashboard (`/student/dashboard`)
* Loads `GET /api/student/dashboard` + `GET /api/student/external-profiles`.
* Immediately answers the **6 Core Learning Questions**:
  1. *How am I performing overall?* (Mastery gauge + standing badge)
  2. *Which topics am I weak in?* (Topics below 60% mastery with subject badges & 1-click **Practice Topic** button via `launchDirectQuiz`)
  3. *What should I study next?* (*Your Next Learning Goal* card)
  4. *Why am I struggling?* (Prerequisite bottleneck trace, e.g. missing `PrerequisiteTopic`)
  5. *What should I do today?* (Daily 3-step action plan)
  6. *Am I improving?* (Score trajectory vs historical quiz/exam average)

### 4.2 Your Learning Summary & Action Plan (`/student/ai-summary` & `StudentAiSummaryDrawer`)
* Fetches `GET /api/student/ai-summary` (or refreshes via `POST /api/student/ai-summary/generate`).
* Built in **simple, student-friendly words** (zero heavy academic jargon):
  * **Where You Stand & What to Do Next:** Clear summary of exam average, attendance, strong topics, and plain-English explanation of the #1 gap (e.g., how Arrays store items side-by-side vs Linked Lists connecting nodes with links).
  * **3 Key Subject Pillars:** *Arrays & Computer Memory*, *Operating Systems & CPU*, and *Databases & Tables* with plain descriptions and status tags (`Needs Review` vs `Good Understanding`).
  * **Side-by-Side Breakdown:** *Topics You Understand Well* vs *Topics to Practice*.
  * **1-Click Action Triggers:** **Take 5-Min Quiz**, **Read Lecture Notes** (deep-links directly to `/student/materials?topic=...&autoOpen=true`), and **Ask Jarvis to Explain in Simple Words**.

### 4.3 Today's Plan & Career Guidance (`/student/today-plan`, `/student/career-guidance`, `/student/external-profiles`)
* **7-Situation Recommendation Engine (`RecommendationService`)** dynamically classifies every topic into:
  1. `LEARN_BASICS` (never attempted &rarr; read lecture notes)
  2. `REVIEW_MISCONCEPTION` (lost marks on an exam paper &rarr; review worked solution)
  3. `REVIEW_PREREQUISITE` (prerequisite topic mastery `< 60%`)
  4. `PRACTICE_WORKED_EXAMPLE` (basics known but still making slips)
  5. `SPACED_REVISION` (mastered earlier, decaying over time per Ebbinghaus curve)
  6. `CHALLENGE_TOPIC` (high mastery &rarr; stretch problems)
* **Career Guidance & 6-Month Semester Plan:** Month-by-month syllabus milestones dropdown and daily 30-min checklist.
* **Non-Academic Coding Portfolios:** Link and live-sync GitHub, LeetCode, HackerRank, Codeforces, or LinkedIn handles (`POST /api/student/external-profiles/link` & `/sync/{platform}`), or save manual stats (`/manual`).

### 4.4 Adaptive Quiz Taking & AKT Knowledge Update (`/student/quizzes` &rarr; `/student/quizzes/:quizId` &rarr; `/student/attempts/:attemptId`)
1. Student clicks a quiz &rarr; `POST /api/student/quizzes/{quizId}/start` creates an `Attempt`.
2. Student answers MCQs and submits &rarr; `POST /api/student/attempts/{attemptId}/submit`:
   * Grades answers and stores `AttemptAnswer` rows with timestamps.
   * Calls `AktService` &rarr; `POST http://localhost:8001/akt/predict` & `/akt/batch-predict` with chronological interaction history `(question_id, topic_id, is_correct, timestamp)`.
   * **Resilience:** If Python ML is offline, `BktService` computes updated $P(L_t)$ mathematically in Java.
   * Updates `TopicMastery.pKnown`, recalculates `RecommendationService` and `RiskPredictionService`.
3. Student reviews detailed explanations in `/student/attempts/:attemptId` and checks score history in `/student/performance`.

### 4.5 Course Materials & Exam Results (`/student/materials`, `/student/results`)
* **Course Materials:** Subject-tabbed lecture notes and slides with inline PDF/study viewer (`GET /api/student/materials/{id}/file`).
* **Exam Results (`/student/results`):**
  * View institutional marks & attendance (`GET /api/student/academic-records`).
  * Inspect evaluated exam papers (`GET /api/student/exam-papers`), download marked PDF (`/download`), generate instant targeted practice MCQs from paper mistakes (`/practice-mcqs`), or upload a paper directly for AI diagnosis (`POST /api/student/exam-papers/analyze`).

### 4.6 Jarvis AI Study Assistant (`/student/assistant` & `FloatingChatWidget`)
1. Student opens Jarvis from the sidebar, floating bubble, or any **"Ask Jarvis"** deep link (which pre-fills `topic` / `prompt` query params).
2. Creates or selects a `ChatSession` (`GET/POST /api/student/chat/sessions`).
3. Toggles **Direct Step-by-Step (Explanatory)** mode vs **Practice Hints (Socratic)** mode.
4. **Voice Interaction:**
   * Click **Mic** icon &rarr; browser Web Speech API (`SpeechRecognition`) transcribes speech to text.
   * Click **Speaker** icon on any AI reply &rarr; browser `speechSynthesis` reads the explanation aloud.
5. **Real-Time SSE Streaming (`POST /api/student/chat/sessions/{id}/messages/stream`):**
   * Retrieves top relevant teacher lecture note chunks (`POST /rag/search`).
   * Builds a **Compact Student Learning Profile** (strengths, `<60%` weak topics, recent exam deductions — never dumping raw DB tables).
   * Masks PII via `PiiAnonymizerService`.
   * Streams response tokens back to the UI over `text/event-stream` (`MarkdownRenderer` with KaTeX/GFM formatting) without UI jitter.

### 4.7 Privacy, Consent & GDPR/FERPA Controls (`/student/privacy`)
* Manage research consent (`GET/POST /api/student/consent`), submit 5-point Likert research feedback survey (`POST /api/student/survey`), download complete JSON data archive (`GET /api/student/export-my-data`), or trigger Right-to-be-Forgotten anonymization (`POST /api/student/delete-my-data`).

---

## 5. Role 3: Admin & Institutional Governance Workflow

1. **System Overview (`/admin/dashboard`):** Institution-wide student/teacher/quiz counts, AI 4-tier telemetry metrics (`AiTelemetryMetrics`), and one-click email controls (**Send Test Email**, **Force-Dispatch Weekly Summaries**, **Inactivity Alerts**).
2. **User & Class Management (`/admin/users`, `/admin/classes`):** Create/activate/deactivate users, update roles, create class sections, enroll/remove students.
3. **Bulk CSV/Excel Import (`/admin/import`, `/teacher/import`):**
   * Download CSV templates (`GET /api/admin/import/templates/{type}`).
   * Upload & preview rows (`POST /api/admin/import/preview` or `/upload`).
   * Commit `ImportBatch` (`POST /api/admin/import/commit`) &rarr; saves `AcademicRecord` & `AttendanceRecord` and refreshes student risk statuses.
4. **Institutional Reports (`/admin/reports`):** Streaming CSV downloads (`export/students`, `export/at-risk`, `export/topic-mastery`).
5. **Platform Settings & Audit Logs (`/admin/settings`, `/admin/audit-logs`):** Runtime key-value `Setting` overrides and immutable security `AuditEvent` history.
6. **Research Benchmark Lab (`/api/research/*`):** Runs programmatic AKT vs. BKT & Risk evaluation experiments (`EvaluationRun`) and exports benchmark CSVs.

---

## 6. Internal AI, ML, RAG & OCR Pipelines

### 6.1 Attentive Knowledge Tracing (AKT) vs. BKT Fallback
* **Model (`ml-service/akt/akt_model.py`):** Multi-head self-attention (`n_heads=4`, `d_model=64`, `max_seq_len=80`) with monotonic exponential temporal decay ($\exp(-\gamma \cdot |t_{\text{now}} - t_\tau|)$, `decay_param=0.5`).
* **Measured Test Metrics (`ml-service/akt/akt_metrics.json`, 7,553 interactions):**
  * **AKT:** ROC-AUC `0.7625`, Accuracy `75.89%`, RMSE `0.4101`, LogLoss `0.5135`
  * **BKT Baseline:** ROC-AUC `0.5880`, Accuracy `54.39%`, RMSE `0.4890`, LogLoss `0.6718`
  * **Gain:** **+29.68% ROC-AUC improvement**, **16.13% RMSE reduction**
* **Fail-Safe:** When Python `/akt/predict` is unavailable, `BktService.java` computes posterior mastery updates using $P(L_0), P(T), P(G), P(S)$.

### 6.2 Early-Warning Risk Prediction (`POST /predict`)
* **Inputs:** `quiz_average`, `attendance_pct`, `akt_avg_mastery` (or `bkt_avg_mastery`), `days_inactive`, `assignments_missed`.
* **Benchmark Comparison (`ml-service/benchmark.json`, 1,500 samples / 300 test):**
  * Gradient Boosting: `96.00%` Accuracy (`0.9951` ROC-AUC)
  * Random Forest (Active Model): `94.33%` Accuracy (`0.9878` ROC-AUC)
  * Decision Tree: `89.67%` Accuracy (`0.9627` ROC-AUC)
  * Logistic Regression: `80.67%` Accuracy
* **Outputs:** `risk_score` (0–100), `risk_level` (`LOW` / `MODERATE` / `HIGH`), human-readable `reasons[]`, and per-feature contribution weights.

### 6.3 4-Tier LLM Orchestration (`AiClientService.java`)
1. **Tier 1:** Google Gemini (`GEMINI_API_KEY`, default model `gemini-3.8-flash`)
2. **Tier 2:** Groq Cloud (`GROQ_API_KEY`, default model `openai/gpt-oss-120b`)
3. **Tier 3:** Local Ollama (`OLLAMA_URL=http://localhost:11434`, `llama3`)
4. **Tier 4:** Deterministic Offline Educational Tutor (guarantees zero crashes even without internet or API keys)

### 6.4 Handwritten Exam Script OCR (`POST /ocr/analyze-script`)
1. Decodes Base64 image &rarr; OpenCV `cv2.imdecode`.
2. **Stage 1:** CLAHE Contrast Limited Adaptive Histogram Equalization (`clipLimit=2.0, tileGridSize=(8,8)`).
3. **Stage 2:** Bilateral paper grain denoising (`d=9, sigmaColor=75, sigmaSpace=75`).
4. **Stage 3:** Adaptive Otsu thresholding + ink stroke density calculation (`ink_density`).
5. **Stage 4:** Tesseract OCR (`pytesseract.image_to_string(..., config="--psm 6")`) with syllabus-hint & contour fallback.
6. **Stage 5:** Regex segmentation into `Q1`, `Q2`, `Q3` blocks with confidence & legibility scores.

---

## 7. Automated Notifications, Emails & WebSockets

* **Live In-App Notifications (`NotificationController` & `NotificationService`):**
  * Student alerts: `GET /api/notifications/student` (exam evaluations, quiz assignments, reminders).
  * Faculty alerts: `GET /api/notifications/faculty` (newly flagged at-risk students, submissions).
  * WebSocket STOMP channel (`/ws`) supports real-time push messages.
* **Email Delivery (`EmailService` + `WeeklySummaryService`):**
  * Weekly cron job (`@Scheduled(cron = "${SUMMARY_CRON:0 0 6 * * MON}")`) computes weekly progress and dispatches Gmail SMTP digests (`smtp.gmail.com:587`), logged in `EmailLog`.
  * Supports `MAIL_DRY_RUN=true/false` and `MAIL_ALLOW_DEMO=true/false` so demo `@edupulse.local` accounts never bounce real emails unless explicitly enabled.

---

## 8. Complete Frontend Route Map

| Access | Path | Component | Purpose |
| :--- | :--- | :--- | :--- |
| Public | `/`, `/home` | `LandingPage` | Platform overview & portal entry |
| Public | `/architecture` | `ArchitecturePage` | Interactive SVG blueprint, flows, DB schema & viva guide |
| Public | `/login`, `/register` | `Login`, `Register` | Auth + 1-click Demo Persona Selector (60 students, 4 teachers) |
| Shared | `/profile` | `UserProfile` | Profile editing, password change & theme preferences |
| Student | `/student/dashboard` | `StudentDashboard` | 6-question learning hub & weak-topic quiz launcher |
| Student | `/student/ai-summary` | `StudentAiSummary` | Plain-English learning overview, pillars & action triggers |
| Student | `/student/today-plan` *(or `/recommendations`, `/plan`)* | `Recommendations` | 7-situation adaptive study roadmap |
| Student | `/student/career-guidance` | `CareerGuidance` | 6-month semester plan & career roadmap |
| Student | `/student/subjects` | `StudentSubjects` | Collapsible subject & topic mastery tree |
| Student | `/student/materials` | `StudentMaterials` | Lecture PDFs/notes viewer |
| Student | `/student/quizzes` | `StudentQuizzes` | Assigned & practice quizzes |
| Student | `/student/quizzes/:quizId` | `QuizTaking` | Timed quiz execution |
| Student | `/student/attempts/:attemptId` | `QuizResult` | Question review & score breakdown |
| Student | `/student/results` | `StudentResultMarks` | Exam marks, attendance & AI mistake inspector |
| Student | `/student/performance` | `PerformanceHistory` | Mastery & accuracy trend charts |
| Student | `/student/assistant` *(or `/chat`)* | `AiStudyAssistant` | Jarvis SSE + Voice STT/TTS RAG Tutor |
| Student | `/student/external-profiles` | `ConnectedAccounts` | GitHub/LeetCode/HackerRank/Codeforces/LinkedIn sync |
| Student | `/student/privacy` | `StudentProfilePrivacy` | Consent, survey, JSON export & account anonymization |
| Teacher/Admin | `/teacher/dashboard` | `TeacherDashboard` | Faculty hub & remedial queue |
| Teacher/Admin | `/teacher/presentation` | `TeacherPresentationSimulator` | Exam evaluation demo, camera capture & master rubric |
| Teacher/Admin | `/teacher/exam-papers` | `TeacherExamPapers` | Gradebook & 2-step paper upload |
| Teacher/Admin | `/teacher/at-risk` | `AtRiskStudents` | Cohort monitor, ML risk flags & email alerts |
| Teacher/Admin | `/teacher/materials` | `CourseMaterials` | PDF/text upload & FAISS RAG indexing |
| Teacher/Admin | `/teacher/questions` | `QuestionBank` | Topic-tagged question repository |
| Teacher/Admin | `/teacher/quizzes` | `TeacherQuizzes` | Quiz management, publish & assign |
| Teacher/Admin | `/teacher/quizzes/ai-generate` | `AiQuizGenerator` | AI-generated quiz builder |
| Teacher/Admin | `/teacher/analytics` | `ClassAnalytics` | Cohort score distributions & reteaching priorities |
| Teacher/Admin | `/teacher/import` | `AcademicImport` | Bulk CSV/Excel marks & attendance import |
| Admin | `/admin/dashboard` | `AdminDashboard` | System overview, AI telemetry & email triggers |
| Admin | `/admin/users`, `/admin/classes` | `ClassManagement` | User provisioning & class cohorts |
| Admin | `/admin/reports` | `AdminReports` | Institutional CSV streaming reports |
| Admin | `/admin/settings` | `PlatformSettings` | Runtime platform configuration |
| Admin | `/admin/audit-logs` | `AuditLogViewer` | Security & compliance event trail |

---

## 9. Complete Backend & ML API Map

### Spring Boot Backend (`http://localhost:8080/api`)
* **Auth (`/api/auth`):** `POST /register`, `POST /login`, `GET /me`, `POST /logout`, `GET /demo-users`
* **User (`/api/user`):** `GET /profile`, `PUT /profile`, `PUT /change-password`
* **Student (`/api/student`):**
  * Dashboard & Mastery: `GET /dashboard`, `GET /profile`, `GET /subjects`, `GET /performance`, `GET /akt-insights`, `GET /my-risk-status`
  * AI Summary: `GET /ai-summary`, `POST /ai-summary/generate`
  * Quizzes: `GET /quizzes`, `POST /quizzes/{quizId}/start`, `POST /attempts/{attemptId}/submit`, `GET /attempts/{attemptId}/review`
  * Recommendations: `GET /recommendations`, `POST /recommendations/refresh`
  * Jarvis Chat: `GET /chat/sessions`, `POST /chat/sessions`, `DELETE /chat/sessions/{id}`, `GET/POST /chat/sessions/{id}/messages`, `POST /chat/sessions/{id}/messages/stream` (SSE)
  * Exam Papers & Academics: `GET /academic-records`, `GET /exam-papers`, `POST /exam-papers/analyze`, `GET /exam-papers/{id}/download`, `GET /exam-papers/{id}/practice-mcqs`, `GET /weekly-summaries`
  * External Profiles: `GET /external-profiles`, `POST /external-profiles/link`, `POST /external-profiles/sync/{platform}`, `POST /external-profiles/manual`, `DELETE /external-profiles/{platform}`
  * Privacy & Survey: `GET/POST /consent`, `GET /export-my-data`, `POST /delete-my-data`, `GET/POST /survey`
* **Teacher (`/api/teacher`):**
  * `GET /dashboard`, `GET /profile`, `GET /students`, `GET /classes`, `GET /analytics`
  * `GET/POST /subjects`, `GET/POST /topics`, `GET/POST /questions`
  * `GET/POST /quizzes`, `POST /quizzes/{id}/publish`, `POST /quizzes/{id}/assign`, `POST /quizzes/ai-generate`
  * `GET /at-risk-students`, `POST /at-risk-students/{id}/recalculate`
  * `POST /notifications/send-quiz-reminder`, `send-risk-alert`, `send-test-email`, `send-weekly-summary`, `send-weekly-summaries-all`, `send-batch-risk-alerts`
  * `GET /exam-papers`, `POST /exam-papers/upload`, `GET /exam-papers/{id}/download`, `DELETE /exam-papers/{id}`
  * `GET /class-marks`, `POST /class-marks/record`
* **Course Materials (`/api`):** `POST /teacher/materials/upload`, `POST /teacher/materials/upload-text`, `GET /teacher/materials`, `DELETE /teacher/materials/{id}`, `GET /student/materials`, `POST /student/materials/retrieve`, `GET /materials/{id}/file`
* **Academic Import (`/api/admin/import`):** `GET /templates/{type}`, `POST /preview`, `POST /upload`, `POST /commit`, `GET /batches`
* **Admin (`/api/admin`):** `GET /dashboard`, `GET/POST /users`, `PUT /users/{id}`, `PUT /users/{id}/toggle-active`, `PUT /users/{id}/role`, `GET/POST/DELETE /classes`, `POST/DELETE /classes/{id}/students/{studentId}`, `GET/PUT /settings`, `POST /settings/batch`, `GET /reports/overview`, `GET /reports/export/{students|at-risk|topic-mastery}`, `GET /audit-logs`, `POST /summaries/generate-all`, `POST /summaries/inactivity-alerts`, `POST /notifications/send-test-email`, `POST /notifications/send-weekly-summaries`
* **Notifications (`/api/notifications`):** `GET /faculty`, `GET /student`
* **Research (`/api/research`):** `GET /evaluation-metrics`, `POST /run-evaluation`, `GET /evaluation-history`, `GET /survey-results`, `GET /export/benchmark-csv`
* **Observability (`/actuator`):** `GET /actuator/health`, `GET /actuator/metrics`, `GET /actuator/prometheus`

### Python ML Service (`http://localhost:8001`)
* `GET /health`, `GET /metrics`, `GET /benchmark`, `GET /feature-importance`
* `POST /predict` (Random Forest academic risk scoring)
* `GET /akt/health`, `GET /akt/metrics`, `POST /akt/predict`, `POST /akt/batch-predict`
* `POST /rag/index`, `POST /rag/search`
* `POST /ocr/analyze-script`

---

## 10. Database Entities (28 Relational Tables)

Located in `backend/src/main/java/com/edupulse/entity/`:
* **Identity & Cohorts:** `User`, `Role` (enum), `ClassEntity`, `UserConsent`, `ExternalProfile`
* **Curriculum & RAG:** `Subject`, `Topic`, `CourseMaterial`, `MaterialChunk`
* **Quizzes & Knowledge Tracing:** `Question`, `Quiz`, `QuizQuestion`, `QuizAssignment`, `Attempt`, `AttemptAnswer`, `TopicMastery`
* **Exams, Marks & Analytics:** `AcademicRecord`, `AttendanceRecord`, `ImportBatch`, `ExamPaperAnalysis`, `RiskPrediction`, `RecommendationRecord`
* **AI Chat & Summaries:** `ChatSession`, `ChatMessage`, `WeeklySummary`, `EmailLog`
* **Governance & Research:** `Setting`, `AuditEvent`, `EvaluationRun`, `FeedbackSurvey`

---

## 11. Local vs. Cloud Production Workflow

```text
Local Development (Fastest for Live College Demos)
  Browser (localhost:5173) ──► Vite Proxy ──► Spring Boot (localhost:8080)
                                                 ├──► MySQL (localhost:3306)
                                                 └──► FastAPI ML (localhost:8001)

Cloud Production
  Browser ──► Vercel (edupulse-adaptive-learning.vercel.app)
                │  uses VITE_API_URL
                ▼
             Render Docker (edupulse-backend :8080, JAVA_OPTS=-Xms128m -Xmx384m)
                ├──► Cloud MySQL 8.0 (Aiven / TiDB / Railway)
                ├──► Render Python (edupulse-ml :8001 via ML_SERVICE_URL)
                └──► Gemini / Groq / Gmail SMTP
```

* Pushing commits to `main` automatically triggers **Vercel** (`frontend/`) and **Render** (`edupulse-ml` + `edupulse-backend`) rebuilds.
* Keep `CLIENT_URL` on the backend set to `https://edupulse-adaptive-learning.vercel.app` so browser CORS requests succeed.
