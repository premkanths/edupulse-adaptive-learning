# EduPulse — Project Summary in Simple Words

## What is EduPulse?
Traditional college portals (like Moodle or Google Classroom) are just **digital filing cabinets**—teachers upload PDFs and students download them.

**EduPulse is an AI-powered academic doctor and personal tutor.**  
Instead of just showing a mark like *"65/100"*, it figures out *exactly which concepts you don't understand, why you got questions wrong on your exams, and guides you step-by-step on what to study today to improve.*

---

## The 5 Core Superpowers of EduPulse

### 1. 📝 Exam Paper Mistake Detective
* Faculty uploads evaluated student exam papers (PDFs).
* The AI reads the sheet, points out exactly which questions lost marks, and explains the underlying conceptual mistake (e.g., *"Lost 4 marks on Question 3: misunderstood base cases in recursion"*).

### 2. 🧠 Brain Mastery Tracker (PyTorch Deep Learning)
* Uses **Attentive Knowledge Tracing (AKT)** and **Bayesian Knowledge Tracing (BKT)**.
* Instead of a plain average percentage, it calculates a 0%–100% mastery score for each topic, factoring in how recently you practiced (memory decay over time).

### 3. 🎯 Personalized Daily 3-Step Study Plan
* Answers the question: *"What should I study today?"*
* Every morning, gives students a prioritized 3-step checklist (e.g., *15m concept review ➔ 10m exam mistake practice ➔ 5m quiz check*).
* Warns about prerequisites (e.g., *"You must fix Recursion before trying Tree Traversals"*).

### 4. 🤖 J.A.R.V.I.S. AI Teaching Assistant (with Voice)
* A 24/7 private tutor with speech-to-text and voice narration.
* **Grounded in course notes (RAG):** It answers directly from the slides and lecture notes uploaded by your college professors—no made-up internet answers.

### 5. 🚨 Faculty Early Warning & Remedial Queue
* Machine learning models (**Random Forest & Gradient Boosting**) detect at-risk students weeks before final exams based on marks, attendance, and activity.
* Faculty gets a one-click button to dispatch remedial review quizzes to struggling students.
* Automatically emails weekly performance progress digests every Monday morning.

---

## How It Works (The 4 Building Blocks)

1. **Frontend (Vite + React 18):** Fast, modern student, teacher, and admin web portals with 3 themes (Light, Dark, and Premium Gold).
2. **Backend Server (Spring Boot 3 / Java 21):** Handles security, business logic, quizzes, exam papers, and email notifications.
3. **ML Microservice (Python FastAPI + PyTorch):** Computes deep learning knowledge tracing and at-risk predictions.
4. **Database (MySQL 8.0):** Stores 28 relational tables of students, topics, quizzes, exam scripts, and mastery trajectories.

---

## 3 Portals & Demo Accounts (Password: `Password@123`)
* **Student:** `student1@edupulse.local` — View mastery, daily plan, Jarvis tutor, exam paper reviews.
* **Faculty:** `teacher.sarah@edupulse.local` — Upload exam scripts, track class bottlenecks, send remedial quizzes.
* **Admin:** `admin@edupulse.local` — College-wide metrics, system telemetry, cohort management.
