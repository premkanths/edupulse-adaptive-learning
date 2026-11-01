// EduPulse V2 — Complete Architecture & Component Specifications Data
// Exact mapping to implemented source files, microservices, and database tables.

export const FLOWCHART_NODES = {
  students_faculty: {
    name: 'Students & Faculty (End Users)',
    group: 'User experience',
    type: 'Actor Node',
    fileRef: 'N/A (Browser Clients: Desktop, Tablet, Mobile)',
    summary: 'Primary actors interacting with personalized dashboards, assessments, camera scanning, and AI tutoring.',
    incoming: ['AI Socratic responses, weekly email digests, risk interventions'],
    outgoing: ['Quiz submissions, paper scans, chat prompts, authentication credentials'],
    flowTags: ['QUIZ', 'EXAM', 'RAG', 'RISK', 'AUTH'],
    color: '#D97706'
  },
  react_application: {
    name: 'React Application (Single Page App)',
    group: 'User experience',
    type: 'Vite React 18 Frontend · Port 5173',
    fileRef: 'frontend/src/App.jsx & frontend/src/pages/*',
    summary: 'Modern client application rendering responsive dashboards, interactive timers, Recharts graphs, and PDF readers.',
    incoming: ['User clicks, camera scans, quiz answers'],
    outgoing: ['Dispatches actions to AuthContext, sends API requests via client.js'],
    flowTags: ['QUIZ', 'EXAM', 'RAG', 'RISK', 'AUTH'],
    color: '#818CF8'
  },
  auth_state: {
    name: 'Authentication State (AuthContext)',
    group: 'User experience',
    type: 'React Context API',
    fileRef: 'frontend/src/context/AuthContext.jsx',
    summary: 'Maintains in-memory user identity, JWT token, user roles (STUDENT, TEACHER, ADMIN), and session validity.',
    incoming: ['Login tokens from API client'],
    outgoing: ['Provides authenticated user session & role-based route access guards'],
    flowTags: ['AUTH'],
    color: '#F59E0B'
  },
  api_client: {
    name: 'API Client (HTTP Client)',
    group: 'User experience',
    type: 'Axios / Fetch REST Wrapper',
    fileRef: 'frontend/src/api/client.js & frontend/src/services/api.js',
    summary: 'Centralizes HTTP network requests, attaches Bearer token headers, and intercepts responses.',
    incoming: ['Request payloads from React components'],
    outgoing: ['Calls REST endpoints on Spring Boot backend port 8080'],
    flowTags: ['QUIZ', 'EXAM', 'RAG', 'RISK', 'AUTH'],
    color: '#38BDF8'
  },
  rest_controllers: {
    name: 'REST API Controllers',
    group: 'Platform services',
    type: 'Spring Web MVC Controllers · Port 8080',
    fileRef: 'backend/src/main/java/com/edupulse/controller/*',
    summary: 'Exposes secure RESTful endpoints for Student, Teacher, and Admin operations, handling validation and mapping.',
    incoming: ['HTTP requests from client.js'],
    outgoing: ['Invokes business service beans; triggers authentication checks'],
    flowTags: ['QUIZ', 'EXAM', 'RAG', 'RISK', 'AUTH'],
    color: '#F43F5E'
  },
  auth_service: {
    name: 'Login & Registration (AuthService)',
    group: 'Platform services',
    type: 'Spring Security Service Bean',
    fileRef: 'backend/src/main/java/com/edupulse/service/AuthService.java',
    summary: 'Validates credentials against BCrypt password hashes, issues signed JWT tokens with claims, and records audit trails.',
    incoming: ['Authentication requests from REST controllers'],
    outgoing: ['Verifies user entity in Academic data store; returns signed JWT tokens'],
    flowTags: ['AUTH'],
    color: '#F59E0B'
  },
  exam_paper_diagnosis: {
    name: 'Exam Paper Diagnosis & OCR',
    group: 'Academic workflows',
    type: 'Vision & Rubrics Evaluator',
    fileRef: 'backend/src/main/java/com/edupulse/service/ExamPaperService.java',
    summary: 'Processes scanned exam answer sheets (camera or PDF), matches answers against teacher rubrics, and detects mistakes.',
    incoming: ['Uploaded image/PDF files from TeacherExamPapers.jsx'],
    outgoing: ['Updates weak topics in Topic Mastery; persists evaluation records to Academic data store'],
    flowTags: ['EXAM'],
    color: '#14B8A6'
  },
  course_materials_rag: {
    name: 'Course Materials RAG Pipeline',
    group: 'Academic workflows',
    type: 'Document Chunker & Vector Search',
    fileRef: 'backend/src/main/java/com/edupulse/service/RagService.java',
    summary: 'Ingests lecture slides, segments text into semantic 500-token chunks, and performs cosine similarity search.',
    incoming: ['PDF syllabus uploads from TeacherMaterials.jsx'],
    outgoing: ['Stores materials in Academic data store; grounds responses in AI Tutor Orchestration'],
    flowTags: ['RAG'],
    color: '#10B981'
  },
  quiz_attempts: {
    name: 'Quiz Attempts Engine',
    group: 'Academic workflows',
    type: 'Formative Assessment Controller',
    fileRef: 'backend/src/main/java/com/edupulse/service/QuizAttemptService.java',
    summary: 'Tracks individual question choices, timestamps, and correctness during student quiz taking.',
    incoming: ['Submitted question responses from StudentQuizzes.jsx'],
    outgoing: ['Provides sequential attempt history to AKT & BKT tracing; saves records to Academic data store'],
    flowTags: ['QUIZ'],
    color: '#A855F7'
  },
  academic_data_import: {
    name: 'Academic Data Import Service',
    group: 'Academic workflows',
    type: 'Batch CSV/Excel Ingestion',
    fileRef: 'backend/src/main/java/com/edupulse/service/AcademicImportService.java',
    summary: 'Parses institutional registries, student roster spreadsheets, and marks records with transactional safety.',
    incoming: ['CSV/Excel files from AcademicImport.jsx'],
    outgoing: ['Bulk imports user and cohort records directly into Academic data store'],
    flowTags: ['AUTH'],
    color: '#F59E0B'
  },
  adaptive_quizzes: {
    name: 'Adaptive Quizzes (QuizService)',
    group: 'Academic workflows',
    type: 'Formative Test Orchestrator',
    fileRef: 'backend/src/main/java/com/edupulse/service/QuizService.java',
    summary: 'Generates and serves balanced quizzes with dynamic difficulty adjustment based on current mastery.',
    incoming: ['Quiz configuration and teacher question authoring'],
    outgoing: ['Persists curriculum quiz blueprints into Academic data store'],
    flowTags: ['QUIZ'],
    color: '#A855F7'
  },
  topics_subjects: {
    name: 'Topics & Subjects Taxonomy',
    group: 'Academic workflows',
    type: 'Curriculum Knowledge Graph',
    fileRef: 'backend/src/main/java/com/edupulse/entity/Topic.java',
    summary: 'Defines hierarchical syllabus topics, prerequisite dependencies, and course subject groupings.',
    incoming: ['Curriculum definitions from Admin and Faculty'],
    outgoing: ['Persists prerequisite trees and curriculum metadata to Academic data store'],
    flowTags: ['QUIZ', 'EXAM'],
    color: '#F59E0B'
  },
  learning_dashboards: {
    name: 'Learning Dashboards Generator',
    group: 'Learning Intelligence',
    type: 'Executive Diagnostic Synthesizer',
    fileRef: 'backend/src/main/java/com/edupulse/service/StudentDashboardService.java',
    summary: 'Synthesizes cognitive state to answer the 6 fundamental student questions and compute trajectory scores.',
    incoming: ['Reads mastery from Topic Mastery; reads recommendations from Study Recommendations'],
    outgoing: ['Delivers consolidated dashboard JSON payload to React application'],
    flowTags: ['QUIZ', 'EXAM', 'RISK'],
    color: '#10B981'
  },
  ai_tutor_orchestration: {
    name: 'AI Tutor Orchestration (Jarvis)',
    group: 'Learning Intelligence',
    type: 'Socratic Prompt & Grounding Engine',
    fileRef: 'backend/src/main/java/com/edupulse/service/AiStudyAssistantService.java',
    summary: 'Coordinates multi-turn conversational tutoring using Gemini LLM strictly conditioned on course slides.',
    incoming: ['Chat prompts from students; grounded slide passages from Course Materials RAG'],
    outgoing: ['Requests predictions from AKT Tracing; delivers cited Socratic coaching to student'],
    flowTags: ['RAG', 'EXAM'],
    color: '#6366F1'
  },
  topic_mastery: {
    name: 'Topic Mastery State Engine',
    group: 'Learning Intelligence',
    type: 'Cognitive Calibration Entity',
    fileRef: 'backend/src/main/java/com/edupulse/entity/TopicMastery.java',
    summary: 'Represents the student’s current probability of mastering a concept (0.0 to 1.0) with confidence bounds.',
    incoming: ['Updated by Exam Paper Diagnosis and AKT Tracing predictions'],
    outgoing: ['Feeds Learning Dashboards and Study Recommendations generator'],
    flowTags: ['QUIZ', 'EXAM'],
    color: '#10B981'
  },
  study_recommendations: {
    name: 'Study Recommendations & Daily Planner',
    group: 'Learning Intelligence',
    type: 'Remediation Routing Engine',
    fileRef: 'backend/src/main/java/com/edupulse/service/RecommendationService.java',
    summary: 'Synthesizes weak topics, exam mistakes, and LeetCode/GitHub activity into a daily 3-step prioritized study plan.',
    incoming: ['Topic mastery gaps and diagnosed exam misconceptions'],
    outgoing: ['Feeds Learning Dashboards and Recommendations page with concrete study tasks'],
    flowTags: ['QUIZ', 'EXAM'],
    color: '#F59E0B'
  },
  akt_bkt_tracing: {
    name: 'AKT & BKT Tracing (AktService)',
    group: 'Learning Intelligence',
    type: 'Dual-Engine Model Orchestrator',
    fileRef: 'backend/src/main/java/com/edupulse/service/AktService.java',
    summary: 'Java orchestrator that manages sequential attempt history, queries the PyTorch microservice, and handles BKT fallback.',
    incoming: ['Provides attempt history from Quiz Attempts; requests from AI Tutor'],
    outgoing: ['Requests predictions from AKT Inference Service; writes to Mastery Records'],
    flowTags: ['QUIZ'],
    color: '#C084FC'
  },
  at_risk_predictions: {
    name: 'At-Risk Predictions Engine',
    group: 'Learning Intelligence',
    type: 'Early Warning Predictive ML',
    fileRef: 'backend/src/main/java/com/edupulse/service/AtRiskService.java',
    summary: 'Evaluates quiz failure frequency, mastery decay, and dipping attendance to flag students before midterm exams.',
    incoming: ['Uses academic signals from Academic data store'],
    outgoing: ['Feeds Faculty At-Risk Monitor and triggers Weekly Learning Digests'],
    flowTags: ['RISK'],
    color: '#F43F5E'
  },
  mastery_records: {
    name: 'Mastery Records (TopicMastery Table)',
    group: 'Learning Intelligence',
    type: 'Historical Knowledge Records',
    fileRef: 'backend/src/main/java/com/edupulse/repository/TopicMasteryRepository.java',
    summary: 'Database entity storing sequential mastery updates, timestamps, and fallback confidence intervals.',
    incoming: ['Receives predictions from AKT & BKT Tracing'],
    outgoing: ['Persists state into MySQL Academic data store'],
    flowTags: ['QUIZ'],
    color: '#10B981'
  },
  akt_inference_service: {
    name: 'AKT Inference Service (PyTorch ML)',
    group: 'Learning Intelligence',
    type: 'FastAPI Python Microservice · Port 8001',
    fileRef: 'ml-service/main.py & ml-service/akt_model.py',
    summary: 'PyTorch deep neural network applying context-aware multi-head self-attention with monotonic forgetting decay.',
    incoming: ['POST /predict/akt from Spring Boot with student question sequence'],
    outgoing: ['Returns calibrated mastery score [0.0 - 1.0] to AktService.java'],
    flowTags: ['QUIZ'],
    color: '#C084FC'
  },
  weekly_digests: {
    name: 'Weekly Learning Digests Job',
    group: 'Platform services',
    type: 'Scheduled Async Email Worker',
    fileRef: 'backend/src/main/java/com/edupulse/service/WeeklyDigestService.java',
    summary: 'Cron job that summarizes student weekly progress, highlights upcoming exam targets, and alerts inactive students.',
    incoming: ['Summarizes learning data from Academic data store; triggered by At-Risk events'],
    outgoing: ['Dispatches HTML email digests to student and faculty inboxes'],
    flowTags: ['RISK'],
    color: '#F43F5E'
  },
  academic_data_store: {
    name: 'Academic Data Store (MySQL 8.0 · Port 3306)',
    group: 'Persistent Storage',
    type: 'ACID Relational Database Engine',
    fileRef: 'backend/src/main/resources/schema.sql & local-db/*',
    summary: 'ACID storage containing tables for users, classes, quizzes, attempts, topic_mastery, exam_papers, and audit_logs.',
    incoming: ['Writes from Exam Diagnosis, Materials RAG, Quiz Attempts, Imports, Auth, and Mastery Records'],
    outgoing: ['Provides records for Dashboard queries, At-Risk evaluations, and Weekly Digests'],
    flowTags: ['QUIZ', 'EXAM', 'RAG', 'RISK', 'AUTH'],
    color: '#14B8A6'
  }
};

export const DATA_JOURNEYS = [
  {
    id: 'QUIZ',
    title: 'Flow 1: Formative Assessment → PyTorch Neural AKT Tracing',
    category: 'Assessment & Cognitive Modeling',
    badgeColor: 'border-amber-500/40 bg-amber-500/10 text-amber-300',
    description: 'How individual student quiz question clicks transform into deep neural mastery weights and update learner progress.',
    steps: [
      {
        step: '01',
        actor: 'Student UI (Browser)',
        file: 'frontend/src/pages/QuizTaking.jsx',
        action: 'Student answers question on Binary Search Trees and submits response (Option B).',
        payload: '{ quizId: 4, questionId: 102, selectedOption: "B", durationSeconds: 42 }'
      },
      {
        step: '02',
        actor: 'API Client & REST Gateway',
        file: 'frontend/src/api/client.js → backend/src/main/java/com/edupulse/controller/QuizController.java',
        action: 'Dispatches authenticated POST request to Spring Boot port 8080 with JWT token claims.',
        payload: 'POST /api/quizzes/4/submit [Bearer Token attached]'
      },
      {
        step: '03',
        actor: 'Assessment Engine & History Aggregator',
        file: 'backend/src/main/java/com/edupulse/service/QuizAttemptService.java',
        action: 'Grades answer against question key. If correct, awards points and compiles student sequential interaction history.',
        payload: 'Sequential Tuple: [(q1, 1), (q2, 0), (q3, 1), (q102, 1)]'
      },
      {
        step: '04',
        actor: 'AKT Service Orchestrator',
        file: 'backend/src/main/java/com/edupulse/service/AktService.java',
        action: 'Constructs JSON request payload and calls PyTorch FastAPI inference microservice on port 8001 via RestTemplate with 2.5s timeout.',
        payload: 'POST http://127.0.0.1:8001/predict/akt'
      },
      {
        step: '05',
        actor: 'PyTorch Deep Learning Microservice',
        file: 'ml-service/main.py & ml-service/akt_model.py',
        action: 'Applies Multi-Head Attention over question-response embeddings with exponential monotonic decay parameter theta.',
        payload: '{ topic_id: 12, predicted_mastery: 0.884, confidence: 0.92, algorithm: "AKT-Transformer" }'
      },
      {
        step: '06',
        actor: 'State Persistence & Dashboard Update',
        file: 'backend/src/main/java/com/edupulse/entity/TopicMastery.java',
        action: 'Upserts student TopicMastery record into MySQL 8.0, recalculates overall student trajectory (+5%), and updates UI gauge.',
        payload: 'UPDATE topic_mastery SET mastery_level = 0.884, updated_at = NOW()'
      }
    ]
  },
  {
    id: 'EXAM',
    title: 'Flow 2: Paper Exam Scan → OCR & Rubric Misconception Diagnosis',
    category: 'Computer Vision & Evaluative Grading',
    badgeColor: 'border-teal-500/40 bg-teal-500/10 text-teal-300',
    description: 'How handwritten or printed exam answer sheets are uploaded, parsed, matched against teacher answer keys, and flagged for review.',
    steps: [
      {
        step: '01',
        actor: 'Faculty Portal (Mobile / Camera / Desktop)',
        file: 'frontend/src/pages/TeacherExamPapers.jsx',
        action: 'Teacher searches for student name (e.g., "Aarav Sharma"), selects Midterm Exam, and uploads camera photo or PDF.',
        payload: 'FormData: { studentId: 1, examTitle: "Midterm Algorithms", file: scan_p1.jpg }'
      },
      {
        step: '02',
        actor: 'Exam Paper Diagnostic Service',
        file: 'backend/src/main/java/com/edupulse/service/ExamPaperService.java',
        action: 'Stores raw scan in uploads directory, invokes OCR vision engine to segment answer blocks per question.',
        payload: 'Extracted text array: ["Q1: Recursion base case omitted", "Q2: O(N log N) correct"]'
      },
      {
        step: '03',
        actor: 'Rubric Comparison & Mistake Classifier',
        file: 'backend/src/main/java/com/edupulse/service/ExamPaperService.java',
        action: 'Compares extracted answers against faculty rubric keys. Detects root misconception: "Missing Base Case in Divide & Conquer".',
        payload: '{ questionNumber: 1, marksAwarded: 2, maxMarks: 5, misconception: "Recursion Stack Overflow" }'
      },
      {
        step: '04',
        actor: 'Faculty Review & Approval (Human-in-the-Loop)',
        file: 'frontend/src/pages/TeacherExamPapers.jsx',
        action: 'Faculty reviews AI-suggested marks, corrects deductions if necessary, and clicks "Approve & Publish to Student".',
        payload: 'PUT /api/exam-papers/15/approve { approved: true, finalMarks: 42 }'
      },
      {
        step: '05',
        actor: 'Remediation Synthesis',
        file: 'backend/src/main/java/com/edupulse/service/RecommendationService.java',
        action: 'Lowers mastery on topic "Recursion" and schedules priority practice question in student’s Daily Study Planner.',
        payload: 'Creates daily reading item: "15m Review Recursion Base Cases before Finals"'
      }
    ]
  },
  {
    id: 'RAG',
    title: 'Flow 3: Course Lecture Notes (PDF) → Semantic RAG Grounding for Jarvis AI',
    category: 'Retrieval-Augmented Generation & Tutoring',
    badgeColor: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300',
    description: 'How university faculty lecture slides are segmented into semantic chunks to eliminate hallucinations in the Jarvis AI tutor.',
    steps: [
      {
        step: '01',
        actor: 'Faculty Materials Ingestion',
        file: 'frontend/src/pages/CourseMaterials.jsx',
        action: 'Teacher uploads official syllabus slide deck "CS201_Week4_Graph_Algorithms.pdf" (34 pages).',
        payload: 'POST /api/materials/upload [MultipartFile]'
      },
      {
        step: '02',
        actor: 'PDF Text Extraction & Semantic Chunking',
        file: 'backend/src/main/java/com/edupulse/service/RagService.java',
        action: 'Parses PDF text with page numbers, filters noise, and divides into overlapping 500-token semantic chunks.',
        payload: 'Generates 48 chunks with metadata: { page: 12, topic: "Dijkstra Algorithm" }'
      },
      {
        step: '03',
        actor: 'Student Socratic Query',
        file: 'frontend/src/pages/AiStudyAssistant.jsx',
        action: 'Student asks: "How does Dijkstra determine the next vertex to visit?"',
        payload: 'POST /api/assistant/chat { prompt: "How does Dijkstra choose next vertex?" }'
      },
      {
        step: '04',
        actor: 'Cosine Similarity Retrieval',
        file: 'backend/src/main/java/com/edupulse/service/RagService.java',
        action: 'Vector search retrieves Top-3 matching slide chunks from the course repository.',
        payload: 'Retrieved Slide 14: "Uses a min-priority queue keyed by current shortest distance..."'
      },
      {
        step: '05',
        actor: 'Grounded LLM Prompting & Citation',
        file: 'backend/src/main/java/com/edupulse/service/AiStudyAssistantService.java',
        action: 'Injects retrieved lecture chunks into Gemini 2.5 Flash prompt with strict constraint to cite slide page numbers.',
        payload: 'Jarvis returns step-by-step Socratic answer with footnote citation: [Source: Week 4 Slides, Page 14]'
      }
    ]
  },
  {
    id: 'RISK',
    title: 'Flow 4: Academic Behavioral Signals → Early At-Risk Classification & Alerts',
    category: 'Predictive ML & Automated Early Warning',
    badgeColor: 'border-rose-500/40 bg-rose-500/10 text-rose-300',
    description: 'How attendance dips, quiz fail rates, and mastery decay trigger early intervention tags for faculty mentors.',
    steps: [
      {
        step: '01',
        actor: 'Signal Aggregator (Batch / Real-time)',
        file: 'backend/src/main/java/com/edupulse/service/AtRiskService.java',
        action: 'Queries student interactions across 4 dimensions: attendance (54%), quiz pass rate (42%), mastery slope (-0.12), days inactive (9).',
        payload: 'Feature vector: [0.54, 0.42, -0.12, 9, 3]'
      },
      {
        step: '02',
        actor: 'Ensemble ML Prediction Engine',
        file: 'ml-service/main.py (Random Forest + Gradient Boosting)',
        action: 'Microservice runs feature vector through trained Random Forest and Gradient Boosting classifier.',
        payload: '{ risk_probability: 0.84, classification: "AT_RISK", confidence: 0.91 }'
      },
      {
        step: '03',
        actor: 'Faculty Early Warning Queue',
        file: 'frontend/src/pages/AtRiskStudents.jsx',
        action: 'Student is highlighted in Faculty Monitor with predictive badge and root cause: "Severe Concept Decay in Trees & Low Attendance".',
        payload: 'Displays 1-Click Remedial Actions: "Assign Focused Quiz", "Send Email Nudge"'
      },
      {
        step: '04',
        actor: 'Weekly Automated Learning Digest',
        file: 'backend/src/main/java/com/edupulse/service/WeeklyDigestService.java',
        action: 'Scheduled Sunday night cron job compiles personalized summary email with recommended remedial steps.',
        payload: 'Dispatches HTML email to student & CCs mentor Prof. Sarah Connor'
      }
    ]
  }
];

export const VIVA_QUESTIONS = [
  {
    q: 'Why did you use Attentive Knowledge Tracing (AKT) instead of a simple test score average?',
    category: 'Machine Learning & Theory',
    badgeColor: 'text-amber-400 bg-amber-950/80 border-amber-500/40',
    answer: 'Traditional test score averages treat a mistake made on Day 1 identical to a mistake made today, ignoring human learning and forgetting curves. AKT uses a multi-head self-attention transformer network with an exponential monotonic time-decay parameter to model concept acquisition and memory retention dynamically. It calculates the exact probability that a student knows a concept right now.'
  },
  {
    q: 'Why maintain a BKT fallback if AKT is already implemented?',
    category: 'System Reliability & Fault-Tolerance',
    badgeColor: 'text-emerald-400 bg-emerald-950/80 border-emerald-500/40',
    answer: 'AKT requires an active PyTorch Python microservice and a minimal sequence of question interactions to establish context. If the ML microservice experiences network latency or cold-start timeouts, or if a student has answered fewer than 3 questions, the Java backend seamlessly falls back to deterministic Bayesian Knowledge Tracing (BKT) with calibrated slip and guess priors (P(G)=0.20, P(S)=0.10). The student experience never crashes or stalls.'
  },
  {
    q: 'How do you prevent the Jarvis AI tutor from hallucinating or drifting outside the syllabus?',
    category: 'AI Safety & RAG',
    badgeColor: 'text-purple-400 bg-purple-950/80 border-purple-500/40',
    answer: 'We implement Retrieval-Augmented Generation (RAG). University faculty upload their official syllabus slide decks and PDFs. These documents are parsed, stripped of noise, and indexed as 500-token semantic chunks. When a student asks a doubt, we perform cosine similarity retrieval and inject the exact textbook/slide passages into the LLM system prompt. The model is constrained to cite specific page numbers and refrain from inventing unverified facts.'
  },
  {
    q: 'How does the paper scanning integration work for physical exams?',
    category: 'Assessment & Vision',
    badgeColor: 'text-teal-400 bg-teal-950/80 border-teal-500/40',
    answer: 'Teachers can upload photos or PDFs of physical exam papers directly from a mobile camera or scanner. The teacher searches for a student by name in real-time. The vision engine extracts question-answer blocks and compares deductions against the faculty rubric key. To ensure academic integrity, we use Human-in-the-Loop verification: faculty review, correct, and approve the evaluation before it is ever published to the student.'
  },
  {
    q: 'How does the architecture scale horizontally for thousands of university students?',
    category: 'Distributed Systems & Scalability',
    badgeColor: 'text-blue-400 bg-blue-950/80 border-blue-500/40',
    answer: 'The system decouples the 4 layers: 1) Stateless Vite React frontend cached on CDN edges; 2) Spring Boot 3.4 REST API gateway handling validation and JWT session guards with HikariCP connection pooling; 3) FastAPI Python ML microservice running asynchronous PyTorch model inference; and 4) MySQL 8.0 relational database with optimized B-tree indexes on foreign keys. Async tasks like weekly digest emails run via scheduled background workers.'
  }
];

export const DATABASE_SCHEMA_TABLES = [
  {
    tableName: 'users',
    description: 'System user accounts with BCrypt-hashed passwords and role authorizations.',
    engine: 'InnoDB (MySQL 8.0)',
    primaryKey: 'id (BIGINT AUTO_INCREMENT)',
    columns: [
      { name: 'id', type: 'BIGINT', constraint: 'PK, NOT NULL' },
      { name: 'name', type: 'VARCHAR(255)', constraint: 'NOT NULL' },
      { name: 'email', type: 'VARCHAR(255)', constraint: 'UNIQUE, NOT NULL' },
      { name: 'password', type: 'VARCHAR(255)', constraint: 'NOT NULL (BCrypt)' },
      { name: 'role', type: 'ENUM', constraint: 'STUDENT, TEACHER, ADMIN' },
      { name: 'created_at', type: 'TIMESTAMP', constraint: 'DEFAULT CURRENT_TIMESTAMP' }
    ]
  },
  {
    tableName: 'topics',
    description: 'Curriculum knowledge graph units, prerequisites, and subject taxonomies.',
    engine: 'InnoDB (MySQL 8.0)',
    primaryKey: 'id (BIGINT AUTO_INCREMENT)',
    columns: [
      { name: 'id', type: 'BIGINT', constraint: 'PK, NOT NULL' },
      { name: 'name', type: 'VARCHAR(255)', constraint: 'NOT NULL' },
      { name: 'subject', type: 'VARCHAR(255)', constraint: 'NOT NULL' },
      { name: 'difficulty_level', type: 'VARCHAR(50)', constraint: 'BEGINNER, INTERMEDIATE, ADVANCED' },
      { name: 'prerequisite_topic_id', type: 'BIGINT', constraint: 'FK -> topics(id), NULLABLE' }
    ]
  },
  {
    tableName: 'topic_mastery',
    description: 'Cognitive state tracking calibrated probability of concept mastery.',
    engine: 'InnoDB (MySQL 8.0)',
    primaryKey: 'id (BIGINT AUTO_INCREMENT)',
    columns: [
      { name: 'id', type: 'BIGINT', constraint: 'PK, NOT NULL' },
      { name: 'user_id', type: 'BIGINT', constraint: 'FK -> users(id), NOT NULL' },
      { name: 'topic_id', type: 'BIGINT', constraint: 'FK -> topics(id), NOT NULL' },
      { name: 'mastery_level', type: 'DOUBLE', constraint: 'CHECK (0.0 TO 1.0)' },
      { name: 'confidence_score', type: 'DOUBLE', constraint: 'DEFAULT 0.85' },
      { name: 'model_type', type: 'VARCHAR(50)', constraint: 'AKT_NEURAL, BKT_BASELINE' },
      { name: 'last_assessed_at', type: 'TIMESTAMP', constraint: 'NOT NULL' }
    ]
  },
  {
    tableName: 'quizzes',
    description: 'Formative test blueprints with question counts, pass thresholds, and time limits.',
    engine: 'InnoDB (MySQL 8.0)',
    primaryKey: 'id (BIGINT AUTO_INCREMENT)',
    columns: [
      { name: 'id', type: 'BIGINT', constraint: 'PK, NOT NULL' },
      { name: 'title', type: 'VARCHAR(255)', constraint: 'NOT NULL' },
      { name: 'subject', type: 'VARCHAR(255)', constraint: 'NOT NULL' },
      { name: 'time_limit_minutes', type: 'INT', constraint: 'DEFAULT 20' },
      { name: 'passing_score', type: 'INT', constraint: 'DEFAULT 60' },
      { name: 'created_by', type: 'BIGINT', constraint: 'FK -> users(id)' }
    ]
  },
  {
    tableName: 'quiz_attempts',
    description: 'Sequential interaction log of student answers, response times, and scores.',
    engine: 'InnoDB (MySQL 8.0)',
    primaryKey: 'id (BIGINT AUTO_INCREMENT)',
    columns: [
      { name: 'id', type: 'BIGINT', constraint: 'PK, NOT NULL' },
      { name: 'quiz_id', type: 'BIGINT', constraint: 'FK -> quizzes(id), NOT NULL' },
      { name: 'student_id', type: 'BIGINT', constraint: 'FK -> users(id), NOT NULL' },
      { name: 'score', type: 'INT', constraint: 'NOT NULL' },
      { name: 'total_questions', type: 'INT', constraint: 'NOT NULL' },
      { name: 'duration_seconds', type: 'INT', constraint: 'NOT NULL' },
      { name: 'submitted_at', type: 'TIMESTAMP', constraint: 'DEFAULT CURRENT_TIMESTAMP' }
    ]
  },
  {
    tableName: 'exam_papers',
    description: 'Scanned paper answer sheets with rubric diagnoses and approval status.',
    engine: 'InnoDB (MySQL 8.0)',
    primaryKey: 'id (BIGINT AUTO_INCREMENT)',
    columns: [
      { name: 'id', type: 'BIGINT', constraint: 'PK, NOT NULL' },
      { name: 'student_id', type: 'BIGINT', constraint: 'FK -> users(id), NOT NULL' },
      { name: 'teacher_id', type: 'BIGINT', constraint: 'FK -> users(id), NOT NULL' },
      { name: 'exam_title', type: 'VARCHAR(255)', constraint: 'NOT NULL' },
      { name: 'file_url', type: 'VARCHAR(500)', constraint: 'NOT NULL' },
      { name: 'total_score', type: 'DOUBLE', constraint: 'NULLABLE' },
      { name: 'is_approved', type: 'BOOLEAN', constraint: 'DEFAULT FALSE' },
      { name: 'evaluated_at', type: 'TIMESTAMP', constraint: 'DEFAULT CURRENT_TIMESTAMP' }
    ]
  }
];
