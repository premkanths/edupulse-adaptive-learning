# -*- coding: utf-8 -*-
import docx
from docx.shared import Inches, Pt, RGBColor
from report_generator.common import (
    add_heading_1, add_heading_2, add_heading_3, 
    add_p, add_bullet, add_styled_table, 
    add_equation_box, add_screenshot_placeholder
)

def build_chapters_6_to_7(doc):
    # =========================================================================
    # CHAPTER 6: SYSTEM DESIGN AND IMPLEMENTATION
    # =========================================================================
    add_heading_1(doc, "SYSTEM DESIGN AND IMPLEMENTATION", chapter_num=6)
    
    add_heading_2(doc, "6.1 Module-wise Implementation")
    
    add_heading_3(doc, "6.1.1 User Authentication and Role-Based Access Control (RBAC)")
    add_p(doc, "The security foundation of EduPulse is implemented using Spring Security 6.3.0 and stateless JSON Web Tokens (JWT). All system users are categorized into two primary security roles: ROLE_STUDENT and ROLE_TEACHER. Upon successful credential verification, the authentication service signs an HMAC-SHA256 JWT token containing the user's institutional email, USN, and granted authorities. Subsequent client requests deliver this token within the HTTP Authorization header. A custom JwtAuthenticationFilter intercepts incoming traffic, validates cryptographic token integrity, and populates the SecurityContextHolder. Sensitive endpoints—such as exam mark injection or cohort-wide analytics—are restricted to ROLE_TEACHER via method-level @PreAuthorize annotations, while students are strictly isolated to their own historical telemetry via row-level security predicates.")

    add_heading_3(doc, "6.1.2 Attentive Knowledge Tracing (AKT) Engine")
    add_p(doc, "The deep Attentive Knowledge Tracing (AKT) engine is implemented within the Python FastAPI microservice using PyTorch. Unlike standard self-attention mechanisms that treat all sequence positions equally, the EduPulse AKT architecture incorporates an explicit monotonic temporal decay kernel. This design reflects cognitive forgetting: as the elapsed time delta_t between exercise attempts on a concept increases, the attention weight assigned to historical interactions decays exponentially unless reinforced by recent successful practice. Table 6.1 summarizes the architectural hyperparameters of the AKT network.")

    t61_headers = ["HYPERPARAMETER", "CONFIGURED VALUE", "ARCHITECTURAL ROLE"]
    t61_data = [
        ["Embedding Dimension (d)", "128", "Dense representation vector for question and concept embeddings"],
        ["Attention Heads (h)", "4", "Multi-head attention mechanism capturing diverse cognitive interaction patterns"],
        ["Hidden Layer Size", "256", "Feed-forward neural network intermediate layer dimension"],
        ["Max Sequence Length (T)", "100", "Maximum sequence interaction history retained per student context"],
        ["Dropout Rate", "0.20", "Regularization factor applied to prevent sequence co-adaptation"],
        ["Learning Rate", "0.001", "Adam optimizer initial learning rate with cosine decay schedule"],
        ["Batch Size", "64", "Mini-batch size utilized during PyTorch model training"],
        ["Loss Function", "Binary Cross-Entropy", "Measures prediction discrepancy against ground-truth response correctness"]
    ]
    add_styled_table(doc, t61_headers, t61_data, col_widths=[1.8, 1.4, 3.3])

    add_heading_3(doc, "6.1.3 Bayesian Knowledge Tracing (BKT) Engine")
    add_p(doc, "To provide an interpretable, mathematically transparent baseline against deep AKT, EduPulse implements classic Bayesian Knowledge Tracing (BKT). BKT models a student's cognitive state as a two-state Hidden Markov Model: Unlearned (State 0) or Learned (State 1). For each distinct knowledge component, the engine maintains four calibrated parameters, summarized in Table 6.2.")

    t62_headers = ["BKT PARAMETER", "NOTATION", "TYPICAL PRIOR VALUE", "PEDAGOGICAL INTERPRETATION"]
    t62_data = [
        ["Prior Knowledge", "P(L0)", "0.35", "Initial probability that a student already knows the concept before formal instruction"],
        ["Transition Probability", "P(T)", "0.15", "Probability of transitioning from unlearned to learned state after an exercise attempt"],
        ["Guess Probability", "P(G)", "0.20", "Probability that an unlearned student guesses the correct answer"],
        ["Slip Probability", "P(S)", "0.10", "Probability that a learned student makes an accidental error and submits an incorrect answer"]
    ]
    add_styled_table(doc, t62_headers, t62_data, col_widths=[1.5, 1.0, 1.3, 2.7])

    add_heading_3(doc, "6.1.4 Early Student Academic Risk Stratification Classifier")
    add_p(doc, "The academic risk stratification engine predicts whether a student is on trajectory for academic probation or course failure weeks before summative examinations occur. The engine evaluates the 10-dimensional tabular feature vector described in Section 4.4.2 using two ensemble architectures: a 200-estimator Random Forest classifier and an optimized Gradient Boosting classifier. Table 6.3 delineates the primary features and their normalized feature importance weights determined by permutation importance analysis.")

    t63_headers = ["FEATURE IDENTIFIER", "FEATURE NAME", "WEIGHT / IMPORTANCE", "RISK CORRELATION DIRECTION"]
    t63_data = [
        ["f1", "Lecture & Lab Attendance Ratio", "0.22", "Inverse: Attendance < 75% dramatically elevates risk"],
        ["f2", "Midterm Internal Assessment 1 (IA1)", "0.18", "Inverse: Scores < 50% strongly correlate with course failure"],
        ["f3", "Midterm Internal Assessment 2 (IA2)", "0.16", "Inverse: Downward trend between IA1 and IA2 triggers critical alert"],
        ["f6", "Latent Concept Mastery Index (AKT)", "0.14", "Inverse: Mastery < 0.45 indicates unmastered core prerequisites"],
        ["f7", "Exam Question Deduction Severity", "0.11", "Direct: Severe conceptual deductions indicate systemic misconceptions"],
        ["f4", "Lab Practical Assignment Completion", "0.08", "Inverse: Missed lab submissions signal disengagement"],
        ["f8", "Daily Academic Routine Adherence", "0.06", "Inverse: Inconsistent daily practice precedes performance drops"],
        ["f10", "Historical Academic Backlog Count", "0.05", "Direct: Existing backlogs amplify cognitive overload"]
    ]
    add_styled_table(doc, t63_headers, t63_data, col_widths=[1.1, 2.3, 1.4, 1.7])

    add_heading_3(doc, "6.1.5 Exam Evaluation Paper Deduction Engine")
    add_p(doc, "The Exam Evaluation Deduction Engine represents one of EduPulse's most impactful innovations. Designed specifically for faculty presentation and student transparency, the engine parses evaluated student examination booklets to perform an item-by-item autopsy. For every question, the engine isolates: (1) Total marks allotted; (2) Student's submitted answer text; (3) Evaluator's awarded marks; (4) Exact marks deducted; (5) Evaluator's written deduction rationale; (6) Authoritative model answer rubric; and (7) Diagnosed cognitive misconception label. Table 6.4 presents representative rubric autopsy data from an Operating Systems midterm examination.")

    t64_headers = ["Q. NO.", "CONCEPT TOPIC", "MAX / AWARDED", "DEDUCTION RATIONALE", "DIAGNOSED COGNITIVE MISCONCEPTION"]
    t64_data = [
        ["Q1", "Virtual Memory: Page Fault Handling", "10 / 6 (-4)", "Explained TLB miss and cache lookup instead of page fault interrupt handler & disk swap", "Confusing Hardware TLB Cache Miss with Operating System Page Fault Interrupts"],
        ["Q2", "Process Synchronization: Dining Philosophers", "10 / 5 (-5)", "Used basic binary semaphore without asymmetry or state array, causing circular wait deadlock", "Failure to Guarantee Deadlock Avoidance in Symmetric Dining Philosophers Implementation"],
        ["Q3", "CPU Scheduling: Round Robin Overhead", "10 / 7 (-3)", "Failed to calculate context switch time overhead when time quantum approaches zero", "Neglecting System Context Switch Latency Overhead in Extreme Round Robin Slicing"],
        ["Q4", "File Systems: Inode Architecture", "10 / 8 (-2)", "Omitted double-indirect pointer block calculation in maximum file size formulation", "Incomplete Inode Multi-Level Index Address Space Calculation"],
        ["Q5", "Deadlock Avoidance: Banker's Algorithm", "10 / 5 (-5)", "Failed to verify Safety State vector before granting request; allocated without Need check", "Confusing Safe State Verification with Immediate Resource Allocation"]
    ]
    add_styled_table(doc, t64_headers, t64_data, col_widths=[0.7, 1.8, 1.1, 1.7, 1.2])

    add_heading_3(doc, "6.1.6 Multi-Subject Syllabus Roadmap and Daily Routine Engine")
    add_p(doc, "To prevent student cognitive fragmentation across concurrent engineering courses, the Multi-Subject Syllabus Roadmap engine models the entire 24-week semester curriculum across five core subjects: Operating Systems, Database Management Systems, Data Structures & Algorithms, Computer Networks, and Artificial Intelligence. Each subject is structured into six chronological monthly phases (e.g., Month 1: Fundamentals, Month 2: Core Data Models, Month 3: Algorithms & Systems, Month 4: Advanced Optimizations, Month 5: Placement Mocks, Month 6: University Final Examinations). The engine translates active milestones into a daily 'Today's Plan'—recommending exactly 30 minutes of high-priority practice tasks with real-time completion tracking.")

    add_heading_3(doc, "6.1.7 Jarvis AI Contextual Tutor and WhatsApp/Email Dispatcher")
    add_p(doc, "The Jarvis AI tutor provides 1-click conversational remediation. Embedded directly adjacent to each exam question deduction, the interface features an 'Ask Jarvis AI' trigger. Clicking this button opens a context-aware remediation drawer that automatically injects the student's submitted answer, the marks deducted, the evaluator's explanation, and the diagnosed misconception directly into the prompt context. Grounded on course textbook embeddings, Jarvis AI initiates a Socratic dialogue, asking targeted questions to guide the student to correct their own misconception without giving away answers passively.")
    add_p(doc, "The Alert Dispatcher monitors cohort risk classifications. When a student transitions into the High Academic Risk tier, the system automatically composes a formatted academic alert. The alert summarizes the student's current risk index, identifies the top three lagging concepts, and provides direct links to the recommended remediation routines. Alerts are dispatched via JavaMail for institutional records and formatted for WhatsApp delivery to students and academic mentors.")

    add_heading_2(doc, "6.2 Algorithms and Mathematical Formulations")
    
    add_heading_3(doc, "6.2.1 Attentive Knowledge Tracing Attention and Decay Formulations")
    add_p(doc, "In the EduPulse Attentive Knowledge Tracing model, the attention weight alpha_{t, tau} between the current exercise interaction at time step t and a preceding interaction at time step tau (tau < t) is computed using scaled dot-product attention modified by an exponential temporal decay kernel:")

    add_equation_box(
        doc, 
        "Scaled Attention Logit", 
        "e_{t, tau} = (q_t * k_tau^T) / sqrt(d_k) - lambda * ln(1 + delta_{t, tau})", 
        "6.1"
    )
    add_p(doc, "Where q_t represents the query embedding vector of the current concept at step t, k_tau denotes the key embedding vector of the past concept at step tau, d_k is the key projection dimension, lambda >= 0 is a learnable decay parameter, and delta_{t, tau} represents the elapsed time interval (in hours) between interaction tau and step t. The normalized attention weight alpha_{t, tau} is obtained via the softmax operator:")

    add_equation_box(
        doc, 
        "Normalized Attention Weight", 
        "alpha_{t, tau} = exp(e_{t, tau}) / sum_{j=1}^{t-1} exp(e_{t, j})", 
        "6.2"
    )
    add_p(doc, "The aggregated context vector h_t summarizes the student's historical mastery relevant to the current concept by computing the weighted linear combination of value embeddings v_tau:")

    add_equation_box(
        doc, 
        "Mastery Context Vector", 
        "h_t = sum_{tau=1}^{t-1} alpha_{t, tau} * v_tau", 
        "6.3"
    )

    add_heading_3(doc, "6.2.2 Bayesian Knowledge Tracing Probability Update Equations")
    add_p(doc, "In Bayesian Knowledge Tracing, let P(L_t) denote the probability that a student has mastered the knowledge component at step t. Upon observing the student's actual response correctness r_t in {0, 1}, the posterior mastery probability is updated via Bayes' rule:")

    add_equation_box(
        doc, 
        "BKT Posterior (Correct Attempt, r_t = 1)", 
        "P(L_t | r_t=1) = [ P(L_t) * (1 - P(S)) ] / [ P(L_t) * (1 - P(S)) + (1 - P(L_t)) * P(G) ]", 
        "6.4"
    )
    add_equation_box(
        doc, 
        "BKT Posterior (Incorrect Attempt, r_t = 0)", 
        "P(L_t | r_t=0) = [ P(L_t) * P(S) ] / [ P(L_t) * P(S) + (1 - P(L_t)) * (1 - P(G)) ]", 
        "6.5"
    )
    add_p(doc, "Prior to the subsequent exercise attempt at step t+1, the prior knowledge probability incorporates the skill transition rate P(T):")

    add_equation_box(
        doc, 
        "BKT State Transition Update", 
        "P(L_{t+1}) = P(L_t | r_t) + (1 - P(L_t | r_t)) * P(T)", 
        "6.6"
    )

    add_heading_3(doc, "6.2.3 Multi-Factor Student Risk Stratification Index (SRI)")
    add_p(doc, "To compute a normalized, interpretable continuous metric reflecting student academic vulnerability, the system evaluates the Student Risk Index (SRI in [0.0, 1.0]):")

    add_equation_box(
        doc, 
        "Student Risk Index (SRI)", 
        "SRI = w_1 * (1 - Att/100) + w_2 * (1 - IA1/100) + w_3 * (1 - IA2/100) + w_4 * (1 - M_AKT) + w_5 * (D_sev)", 
        "6.7"
    )
    add_p(doc, "Where Att is attendance percentage, IA1 and IA2 are normalized midterm scores, M_AKT is the average concept mastery predicted by AKT, D_sev is deduction severity ratio, and weights satisfy sum(w_i) = 1.0 (configured as w_1=0.25, w_2=0.20, w_3=0.20, w_4=0.20, w_5=0.15). Risk tiers are stratified as: Low Risk (SRI < 0.35), Moderate Risk (0.35 <= SRI < 0.60), and High Risk (SRI >= 0.60).")

    add_heading_3(doc, "6.2.4 Worked Numerical Example: Complete Step-by-Step Calculation")
    add_p(doc, "To demonstrate the mathematical determinism and computational precision of the EduPulse formulation, consider a concrete student case study from the active validation cohort:")
    add_bullet(doc, "Student Profile", "Rohan Gupta (USN: 20231CSE0102), 5th Semester B.Tech CSE.")
    add_bullet(doc, "Target Concept", "Operating Systems - Paging Address Translation (Concept ID: 14).")
    add_bullet(doc, "Exam Telemetry", "Midterm Score: 31/50. Attended 68% of lectures. Elapsed interval delta_t = 48.0 hours since last review.")
    
    add_p(doc, "Step 1: AKT Scaled Attention and Temporal Decay Calculation")
    add_p(doc, "Let the dot-product similarity between query q_t and past key k_tau be (q_t * k_tau^T) / sqrt(d_k) = 1.842. Configured decay parameter lambda = 0.25. Elapsed time delta_{t, tau} = 48 hours.")
    add_p(doc, "ln(1 + delta_{t, tau}) = ln(1 + 48) = ln(49) = 3.8918.")
    add_p(doc, "Decay penalty = lambda * ln(1 + delta) = 0.25 * 3.8918 = 0.9730.")
    add_p(doc, "Modified attention logit e_{t, tau} = 1.842 - 0.9730 = 0.8690.")
    add_p(doc, "Across a 3-step historical sequence with competing logits [0.8690, 0.4120, -0.1500], the normalized attention weight is:")
    add_p(doc, "exp(0.8690) = 2.3845; exp(0.4120) = 1.5098; exp(-0.1500) = 0.8607. Sum = 4.7550.")
    add_p(doc, "alpha_{t, tau} = 2.3845 / 4.7550 = 0.5015 (50.15% attention allocated to this concept).")

    add_p(doc, "Step 2: Bayesian Knowledge Tracing Probability Update")
    add_p(doc, "Prior probability P(L_t) = 0.35. Parameters: P(S) = 0.10, P(G) = 0.20, P(T) = 0.15.")
    add_p(doc, "In Exam Question 1, Rohan submitted an incorrect explanation (r_t = 0), confusing TLB miss with page fault handling.")
    add_p(doc, "Applying Equation 6.5 for incorrect response:")
    add_p(doc, "Numerator = P(L_t) * P(S) = 0.35 * 0.10 = 0.0350.")
    add_p(doc, "Denominator = P(L_t) * P(S) + (1 - P(L_t)) * (1 - P(G)) = (0.35 * 0.10) + ((1 - 0.35) * (1 - 0.20)) = 0.0350 + (0.65 * 0.80) = 0.0350 + 0.5200 = 0.5550.")
    add_p(doc, "P(L_t | r_t=0) = 0.0350 / 0.5550 = 0.06306 (Post-exam mastery collapsed from 35.0% to 6.31%).")
    add_p(doc, "Applying State Transition Equation 6.6 for subsequent practice:")
    add_p(doc, "P(L_{t+1}) = 0.06306 + (1 - 0.06306) * 0.15 = 0.06306 + (0.93694 * 0.15) = 0.06306 + 0.14054 = 0.2036 (20.36%).")

    add_p(doc, "Step 3: Multi-Factor Student Risk Index (SRI) Calculation")
    add_p(doc, "Telemetry values for Rohan Gupta: Attendance Att = 68.0%; IA1 = 62.0%; IA2 = 58.0%; AKT Mastery M_AKT = 0.42; Deduction Severity D_sev = 0.40 (lost 19 out of 50 marks, severity = 19/50 = 0.38).")
    add_p(doc, "Term 1 (Attendance deficit): 0.25 * (1 - 0.68) = 0.25 * 0.32 = 0.0800.")
    add_p(doc, "Term 2 (IA1 deficit): 0.20 * (1 - 0.62) = 0.20 * 0.38 = 0.0760.")
    add_p(doc, "Term 3 (IA2 deficit): 0.20 * (1 - 0.58) = 0.20 * 0.42 = 0.0840.")
    add_p(doc, "Term 4 (Mastery deficit): 0.20 * (1 - 0.42) = 0.20 * 0.58 = 0.1160.")
    add_p(doc, "Term 5 (Deduction severity): 0.15 * 0.38 = 0.0570.")
    add_p(doc, "Composite SRI = 0.0800 + 0.0760 + 0.0840 + 0.1160 + 0.0570 = 0.4130.")
    add_p(doc, "When combined with his declining trend between IA1 and IA2 and low lab submission rate, the Gradient Boosting ensemble classifies Rohan Gupta into the High Academic Risk Tier with 88.4% model confidence, automatically queuing an institutional WhatsApp alert and populating the 'Ask Jarvis AI' remediation drawer.")

    add_heading_2(doc, "6.3 Database Architecture and Schema Design")
    add_p(doc, "The persistence layer is modeled using MySQL 8.0 with InnoDB engine constraints, ensuring referential integrity and transaction isolation. Table 6.5 details the core relational schema entities.")

    t65_headers = ["ENTITY TABLE", "PRIMARY KEY", "FOREIGN KEYS & CONSTRAINTS", "CORE ATTRIBUTES & BUSINESS PURPOSE"]
    t65_data = [
        ["users / students", "id (BIGINT PK)", "UNIQUE(usn), UNIQUE(email)", "Stores student identity, USN, encrypted password, role, semester, and cohort"],
        ["courses", "id (BIGINT PK)", "UNIQUE(course_code)", "Academic subjects (OS, DBMS, DSA, CN, AI), credits, syllabus metadata"],
        ["subject_roadmaps", "id (BIGINT PK)", "FK(course_id -> courses.id)", "Semester syllabus progression nodes (month, week, topic title, status)"],
        ["exam_papers", "id (BIGINT PK)", "FK(student_id), FK(course_id)", "Evaluated student exam booklets, total marks, evaluated date, evaluator ID"],
        ["exam_questions", "id (BIGINT PK)", "FK(exam_paper_id -> exam_papers.id)", "Question text, student answer, model answer, marks allotted, marks deducted"],
        ["question_deductions", "id (BIGINT PK)", "FK(exam_question_id)", "Deduction explanation, criteria violated, diagnosed cognitive misconception"],
        ["knowledge_states", "id (BIGINT PK)", "FK(student_id), FK(course_id)", "Granular concept mastery probabilities (AKT mastery, BKT probability, last practiced)"],
        ["risk_predictions", "id (BIGINT PK)", "FK(student_id -> students.id)", "Computed SRI score, risk tier (LOW/MODERATE/HIGH), model confidence, alert status"],
        ["study_plans", "id (BIGINT PK)", "FK(student_id -> students.id)", "Daily academic routines, 30-minute target tasks, completion timestamps"]
    ]
    add_styled_table(doc, t65_headers, t65_data, col_widths=[1.5, 1.2, 1.6, 2.2])

    add_screenshot_placeholder(
        doc,
        "Figure 6.6",
        "Entity-Relationship (ER) Schema Diagram of MySQL 8 Storage",
        [
            "Primary Entities: Students, Courses, SubjectRoadmaps, ExamPapers, ExamQuestions",
            "Diagnostic Entities: QuestionDeductions, CognitiveMisconceptions, RemediationSessions",
            "Analytics Entities: KnowledgeStates, RiskPredictions, DailyStudyPlans, NotificationLogs",
            "Referential Integrity: Enforced ON DELETE CASCADE across exam booklets and questions"
        ]
    )

    add_heading_2(doc, "6.4 Component Integration and Inter-Service Communication")
    add_p(doc, "Inter-service communication between the Spring Boot backend and the FastAPI ML microservice is conducted over internal REST/JSON interfaces. When an evaluated exam paper is committed by faculty, the backend executes an HTTP POST to `/api/v1/ml/evaluate-deductions` with payload containing question texts and student responses. The microservice executes the deduction classifier and returns diagnosed misconceptions. Concurrently, the `/api/v1/ml/update-akt` endpoint ingests response correctness tuples and returns updated concept mastery vectors, which Spring Boot persists to `knowledge_states`.")

    add_heading_2(doc, "6.5 Summary")
    add_p(doc, "The system design demonstrates a tightly integrated, mathematically rigorous, and highly scalable architecture. By coupling formal probability formulations (AKT, BKT) with practical exam autopsy workflows and microservices resilience, EduPulse successfully bridges theoretical educational research and practical classroom execution.")

    # =========================================================================
    # CHAPTER 7: TIMELINE FOR EXECUTION
    # =========================================================================
    add_heading_1(doc, "TIMELINE FOR EXECUTION", chapter_num=7)
    
    add_heading_2(doc, "7.1 Development Phases and Milestones")
    add_p(doc, "The EduPulse project was executed across a 24-week engineering lifecycle, partitioned into six disciplined, sequential phases. Table 7.1 delineates each phase, its calendar schedule, key engineering deliverables, and responsible team members.")

    t71_headers = ["PHASE", "CALENDAR SCHEDULE", "KEY ENGINEERING DELIVERABLES", "TEAM LEAD / OWNERSHIP"]
    t71_data = [
        ["Phase 1: Requirements & Curriculum Modeling", "Weeks 1 – 4 (June 2026)", "Curriculum syllabus ingestion, concept dependency graph authoring, rubric schema design", "Premkanth K.S. & Ruthik P.H."],
        ["Phase 2: Microservices Backend & Persistence", "Weeks 5 – 8 (July 2026)", "Spring Boot 3.3.4 REST APIs, MySQL 8 schema design, JWT authentication, RBAC filters", "Rajath S.K."],
        ["Phase 3: Machine Learning & KT Engines", "Weeks 9 – 13 (August 2026)", "PyTorch AKT attention model, BKT Bayesian baseline, Random Forest risk classifiers", "Premkanth K.S."],
        ["Phase 4: Exam Diagnostics & AI Remediation", "Weeks 14 – 17 (September 2026)", "Exam Evaluation Deduction Engine, misconception extraction, Jarvis AI contextual tutor", "Ruthik P.H. & Rajath S.K."],
        ["Phase 5: Frontend UI & Accessible Theming", "Weeks 18 – 21 (October 2026)", "React 18 SPA, responsive dashboards, high-contrast dark/light mode, Roadmap visualizer", "Premkanth K.S. & Rajath S.K."],
        ["Phase 6: Integration, Testing & Validation", "Weeks 22 – 24 (November 2026)", "End-to-end integration tests, cohort benchmark validation, WCAG audit, final report writing", "All Team Members"]
    ]
    add_styled_table(doc, t71_headers, t71_data, col_widths=[1.5, 1.4, 2.3, 1.3])

    add_heading_2(doc, "7.2 Gantt Chart Representation")
    add_p(doc, "Figure 7.1 illustrates the chronological Gantt chart tracking milestone progress across the six project execution phases.")

    add_screenshot_placeholder(
        doc,
        "Figure 7.1",
        "Gantt Chart Illustrating the Six Project Execution Phases",
        [
            "Phase 1 (Weeks 1-4): Requirements Elicitation, Literature Survey, Curricular Taxonomy Modeling",
            "Phase 2 (Weeks 5-8): Core Spring Boot Microservice, JPA Entities, MySQL 8 Schema Deployment",
            "Phase 3 (Weeks 9-13): PyTorch AKT Engine, BKT Baseline Implementation, Risk Classifier Training",
            "Phase 4 (Weeks 14-17): Exam Paper Deduction Engine, Misconception Diagnosis, Jarvis AI Grounding",
            "Phase 5 (Weeks 18-21): React 18 UI Development, Subject Roadmaps, Dark/Light High-Contrast Theming",
            "Phase 6 (Weeks 22-24): Cohort Benchmark Verification, End-to-End Testing, Report Compilation"
        ]
    )

    add_heading_2(doc, "7.3 Project Risk Register and Mitigation Strategies")
    add_p(doc, "Proactive risk management was maintained throughout project execution. Table 7.2 presents the project risk register, outlining critical technical and operational risks along with enacted mitigation protocols.")

    t72_headers = ["RISK ID", "RISK DESCRIPTION", "SEVERITY", "PROBABILITY", "ENACTED MITIGATION STRATEGY"]
    t72_data = [
        ["R1", "Cold-Start Data Sparsity in Knowledge Tracing", "High", "Medium", "Initialized concept masteries using Bayesian BKT priors P(L0) before sequence history accumulates"],
        ["R2", "LLM Hallucination in Educational Remediation", "High", "Medium", "Implemented strict RAG syllabus grounding, constraining Jarvis AI prompts to verified course notes"],
        ["R3", "Microservice Latency Spikes during Mass Access", "Medium", "Low", "Implemented in-memory model weight caching in FastAPI and connection pooling in Spring Boot"],
        ["R4", "UI Contrast Failures in Themed Components", "Medium", "Medium", "Audited all Tailwind CSS classes; replaced non-standard utility classes with explicit CSS tokens"],
        ["R5", "Database Referential Inconsistency on Cascade", "High", "Low", "Enforced strict foreign key constraints and transactional boundaries using Spring @Transactional"]
    ]
    add_styled_table(doc, t72_headers, t72_data, col_widths=[0.8, 1.8, 0.9, 0.9, 2.1])

    add_heading_2(doc, "7.4 Summary")
    add_p(doc, "The structured execution timeline and proactive risk mitigation protocols ensured that all engineering deliverables were completed on schedule, establishing a solid foundation for the outcomes and experimental results documented in subsequent chapters.")
