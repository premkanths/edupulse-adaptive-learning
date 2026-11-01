# EduPulse Live Faculty Presentation Demo Guide

All demo files are stored locally in:
`C:\Users\pream\.gemini\antigravity\scratch\edupulse\demo_presentation_files`

---

## 📂 Demo Files Summary

| File Name | Purpose | Target Portal & Feature |
| :--- | :--- | :--- |
| **`DSA_Module2_Binary_Search_Trees.pdf`** | Course Material 1 | Teacher Portal -> Course Materials -> Upload for *Data Structures & Algorithms* |
| **`DBMS_Module3_Indexing_and_B_Trees.pdf`** | Course Material 2 | Teacher Portal -> Course Materials -> Upload for *Database Management Systems* |
| **`Evaluated_Answer_Paper_AakashVarma_DSA.pdf`** | Evaluated Exam Answer Sheet | Teacher Portal -> Exam Papers -> Upload & Evaluate for *Aakash Varma (student51)* |
| **`Section_D_Marks_Import.csv`** | Marks Sheet Import | Teacher Portal / Admin -> Academic Records Import (CSV) |
| **`Section_D_Attendance_Import.csv`** | Attendance Sheet Import | Teacher Portal / Admin -> Attendance Import (CSV) |

*(Plain text versions `.txt` are also provided in the same folder if preferred).*

---

## 🎬 Step-by-Step Presentation Flow (5 to 7 Minutes)

### Step 1: Login as Teacher (Section D Clean Slate)
1. Open [http://localhost:5173](http://localhost:5173).
2. Login with:
   - **Email:** `teacher.maya@edupulse.local`
   - **Password:** `Password@123`
3. Point out that **Prof. Maya Lin** leads **CS Year 4 - Section D**, which is a fresh class section with 10 students (`student51` to `student60`).

---

### Step 2: Upload Subject Course Materials (Semantic RAG Ingestion)
1. In the sidebar, click **Course Materials** (or Study Notes).
2. Click **Upload Material**:
   - **Subject:** Select `Data Structures & Algorithms` (ID: 1)
   - **Title:** `Module 2: Binary Search Trees & Recursion Mechanics`
   - **File:** Choose `DSA_Module2_Binary_Search_Trees.pdf`
   - Click **Upload & Ingest**
3. **What to say to faculty:**
   > *"EduPulse automatically extracts the document text, splits it into 500-token semantic chunks, and builds a FAISS vector index. The student's conversational Jarvis AI tutor is now strictly grounded on this faculty notes document, preventing AI hallucinations and syllabus drift."*

---

### Step 3: Upload & Evaluate Student Exam Answer Paper
1. In the sidebar, click **Exam Papers** (or Evaluated Scripts).
2. Click **Upload Student Exam Paper**:
   - **Student:** Select `Aakash Varma` (`student51@edupulse.local`)
   - **Subject:** `Data Structures & Algorithms`
   - **Exam Title:** `CIA-1 Midterm Examination`
   - **File:** Choose `Evaluated_Answer_Paper_AakashVarma_DSA.pdf`
   - Click **Upload & Run AI Diagnosis**
3. **What to show faculty on screen:**
   - Total Score diagnosed: **34.0 / 50.0 (68%)**
   - Question-by-question misconception attribution:
     - **Q2 (BST Deletion):** Tagged as *Procedural / In-Order Successor omission* (-6.0 marks).
     - **Q3 (AVL Rotation):** Tagged as *Conceptual / Balance Factor resolution* (-5.0 marks).
   - Show that EduPulse automatically penalized the student's latent mastery in topic *Binary Search Trees* (-0.30 penalty) and generated targeted remedial practice questions.

---

### Step 4: Import Academic Records & Attendance (Batch CSV)
1. In the sidebar, navigate to **Import Records** (or Bulk Upload).
2. **Marks Sheet Import:**
   - Choose `Section_D_Marks_Import.csv`
   - Click **Preview** -> Point out the green validation checks for all 10 students.
   - Click **Commit Import** -> Marks are logged to the 28-table MySQL database.
3. **Attendance Import:**
   - Choose `Section_D_Attendance_Import.csv`
   - Click **Preview** -> Point out that 8 students are `PRESENT` and 2 students (`student53`, `student58`) are `ABSENT`.
   - Click **Commit Import**.
4. **What to say to faculty:**
   > *"The platform ingests marks and attendance via validated CSV batches. The Scikit-Learn Gradient Boosting risk model immediately correlates low attendance and missed assessments with academic failure risk."*

---

### Step 5: Switch to Student Portal (Aakash Varma's View)
1. Logout from Teacher, and login as student:
   - **Email:** `student51@edupulse.local`
   - **Password:** `Password@123`
2. **Show the Student Dashboard:**
   - **Course Materials:** Show that `DSA_Module2_Binary_Search_Trees.pdf` uploaded by Prof. Maya is visible with 1-click download/read.
   - **Exam Mistake Viewer:** Show the diagnosed mistakes on Q2 and Q3 with the recommended study actions.
   - **7-Situation Actionable Plan:** Show the personalized prompt: *"Review BST Node Deletion & attempt 3 targeted MCQs"*.
   - **Jarvis AI Tutor:** Ask Jarvis: *"How do I delete a node with two children in a BST?"* -> Jarvis cites Module 2 slides with step-by-step code!
