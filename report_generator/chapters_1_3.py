# -*- coding: utf-8 -*-
import docx
from docx.shared import Inches, Pt, RGBColor
from report_generator.common import (
    add_heading_1, add_heading_2, add_heading_3, 
    add_p, add_bullet, add_styled_table
)

def build_chapters_1_to_3(doc):
    # =========================================================================
    # CHAPTER 1: INTRODUCTION
    # =========================================================================
    add_heading_1(doc, "INTRODUCTION", chapter_num=1)
    
    add_heading_2(doc, "1.1 Background and Motivation")
    add_p(doc, "The rapid proliferation of digital learning management systems (LMS) in higher educational institutions has fundamentally transformed academic administration, coursework distribution, and assessment submission. Platforms such as Moodle, Canvas, and Blackboard store vast volumes of transactional academic telemetry—spanning submission timestamps, quiz grades, assignment scores, and portal access logs. Despite this wealth of data, traditional institutional workflows remain locked in a retrospective, post-mortem evaluation paradigm. Universities routinely evaluate student performance through sporadic, coarse-grained numerical aggregates: a single percentage mark or grade point average assigned weeks after semester examinations terminate.")
    add_p(doc, "This static evaluation regime creates an acute pedagogical failure. In contemporary undergraduate computer science curricula—encompassing rigorous, hierarchical subjects such as Operating Systems, Database Management Systems, Data Structures & Algorithms, Computer Networks, and Artificial Intelligence—student understanding is intrinsically incremental and concept-dependent. When a student earns a score of 31 out of 50 in an Operating Systems midterm examination, the numerical mark conveys zero diagnostic insight regarding which cognitive concepts collapsed. Did the student fail to master the mathematical paging address translation algorithm, or did they confuse concurrency synchronization primitives with deadlock avoidance Banker's algorithms? Under current institutional practices, faculty members lack the bandwidth to manually generate personalized error diagnostics for cohorts exceeding hundreds of students, while students receive their graded examination booklets without structured pathways for cognitive remediation.")
    add_p(doc, "Furthermore, conventional predictive models in Educational Data Mining (EDM) frequently rely on static tabular classifiers (such as linear regression or uncalibrated decision trees) that treat academic performance as a time-invariant snapshot. These models ignore the critical temporal dynamics of human memory—specifically the forgetting curve modeled by Ebbinghaus and the progressive mastery decay that occurs between successive review intervals. Without continuous, concept-level knowledge tracing, institutions remain blind to student learning regressions until mid-semester examination failures make academic recovery statistically improbable.")

    add_heading_2(doc, "1.2 Scope and Limitations")
    add_p(doc, "The scope of the EduPulse project encompasses the complete engineering, algorithmic formulation, and empirical validation of an end-to-end, privacy-conscious academic analytics and adaptive remediation platform tailored to university engineering curricula. Specifically, the system addresses:")
    add_bullet(doc, "Multi-Subject Knowledge Tracing", "Modeling individual student mastery probabilities across multiple concurrent academic subjects at the granular concept level using both Attentive Knowledge Tracing (AKT) and Bayesian Knowledge Tracing (BKT).")
    add_bullet(doc, "Exam Evaluation Autopsy & Diagnostics", "Deconstructing evaluated exam papers question by question to extract exact marks deducted, specific evaluator deduction explanations, and diagnosed cognitive misconceptions.")
    add_bullet(doc, "One-Click Contextual Remediation", "Integrating a syllabus-grounded conversational AI tutor (Jarvis AI) that consumes diagnosed misconceptions and guides students through immediate, step-by-step conceptual repairs.")
    add_bullet(doc, "Curricular Syllabus Roadmaps", "Synthesizing multi-subject semester syllabi into active, month-by-month and week-by-week visual milestones, paired with daily 30-minute academic practice routines.")
    add_bullet(doc, "Early Academic Risk Stratification", "Classifying student cohort performance into Low, Moderate, and High Academic Risk tiers using calibrated Gradient Boosting and Random Forest ensemble pipelines.")
    add_bullet(doc, "Institutional Notification Dispatcher", "Delivering automated, multi-channel academic alerts (Email and WhatsApp formatted alerts) to students and faculty mentors.")
    
    add_p(doc, "Limitations of the current study include:")
    add_bullet(doc, "Curricular Specialization", "The initial implementation focuses on five core computer science undergraduate subjects (OS, DBMS, DSA, CN, and AI). Adapting the system to humanities or creative arts requires redesigning concept dependency graphs.")
    add_bullet(doc, "Evaluator Rubric Dependency", "The exam paper deduction engine requires structured question rubrics and annotated model answers; completely unstructured or subjective essays necessitate human evaluator oversight.")
    add_bullet(doc, "Deployment Bounds", "While the platform supports institutional microservices scaling, present benchmarks reflect validated cohort pilot testing rather than multi-campus national rollouts.")

    add_heading_2(doc, "1.3 Problem Statement")
    add_p(doc, "Traditional university academic management systems fail to provide actionable, timely, and granular learning analytics to students and faculty. Specifically:")
    add_bullet(doc, "Granularity Gap", "Examinations and assignments are recorded as aggregate summative marks, concealing question-level errors and conceptual misunderstandings.")
    add_bullet(doc, "Temporal Blindness", "Static performance classifiers fail to capture sequential knowledge decay and time-dependent forgetting, delaying academic risk detection until after midterm failures.")
    add_bullet(doc, "Remediation Disconnect", "When students lose marks on complex technical questions, no automated mechanism links the deduction to specific syllabus modules or provides targeted conceptual remediation.")
    add_bullet(doc, "Roadmap Fragmentation", "Students lack a centralized, multi-subject syllabus progression roadmap that translates semester curriculum targets into manageable daily study goals.")

    add_heading_2(doc, "1.4 Motivation")
    add_p(doc, "The motivation behind EduPulse stems from the fundamental belief that every student deserves personalized academic mentorship and transparent diagnostic feedback. In massive undergraduate classrooms, faculty members cannot deliver 1-on-1 diagnostic sessions for every test. Concurrently, generic generative AI tools (such as public ChatGPT instances) suffer from hallucinations, lack alignment with university syllabi, and have no access to a student's actual exam answer paper or historical knowledge state. By engineering an integrated platform that fuses deep knowledge tracing with exam paper diagnostics and syllabus-bounded conversational remediation, EduPulse bridges the divide between institutional summative evaluation and personalized formative learning.")

    add_heading_2(doc, "1.5 Methodology Overview")
    add_p(doc, "The EduPulse engineering methodology follows a disciplined, multi-tier microservices approach. A reactive Java 17 / Spring Boot 3.3.4 enterprise backend serves as the core orchestration engine, managing student identity, course enrollments, exam records, roadmap milestones, and notification dispatchers. An asynchronous Python FastAPI microservice houses deep learning pipelines: PyTorch-based Attentive Knowledge Tracing (AKT) featuring monotonic attention decay, a calibrated Bayesian Knowledge Tracing (BKT) probabilistic baseline, and Scikit-Learn risk classification ensembles. A responsive React 18 / Tailwind CSS client provides rich, accessible portals for students and faculty, delivering real-time risk heatmaps, interactive practice quizzes, question deduction autopsies, and direct conversational remediation via Jarvis AI.")

    add_heading_2(doc, "1.6 Organization of the Report")
    add_heading_3(doc, "1.6.1 Logical Flow")
    add_p(doc, "The report is structured into ten comprehensive chapters designed to guide the reader from theoretical foundations to architectural implementation and rigorous empirical evaluation. Chapter 2 surveys relevant academic literature across knowledge tracing, learning analytics, and AI tutoring systems. Chapter 3 critically exposes the structural research gaps in current institutional systems. Chapter 4 details the proposed methodology, technology stack, and dataset feature engineering. Chapter 5 formalizes the quantitative engineering objectives. Chapter 6 provides an exhaustive system design, including complete mathematical formulations, a fully worked numerical example, and database schemas. Chapter 7 outlines the project execution timeline, Gantt chart, and risk register. Chapter 8 summarizes key outcomes and SDG alignments. Chapter 9 presents comparative experimental results, ML benchmarks, and exam deduction case studies. Chapter 10 concludes the study and outlines future research pathways.")

    add_heading_3(doc, "1.6.2 Contribution Mapping to Chapters")
    add_p(doc, "Table 1.1 delineates the primary engineering and research contributions delivered in this project, mapping each milestone to its corresponding report chapter.")
    
    t1_headers = ["CONTRIBUTION IDENTIFIER", "PRIMARY RESEARCH / ENGINEERING MILESTONE", "REPORT CHAPTER"]
    t1_data = [
        ["C1: Knowledge Tracing", "Deep Attentive Knowledge Tracing (AKT) with temporal decay and BKT baselines", "Chapter 4, 6, 9"],
        ["C2: Exam Diagnostics", "Question-level exam deduction autopsy engine with misconception labeling", "Chapter 4, 6, 9"],
        ["C3: Contextual AI Tutor", "Syllabus-grounded Jarvis AI conversational tutor with 1-click remediation", "Chapter 6, 9"],
        ["C4: Multi-Subject Roadmap", "Semester syllabus decomposition into subject roadmaps and daily routines", "Chapter 4, 6"],
        ["C5: Academic Risk Classifier", "Multi-factor Gradient Boosting & Random Forest student risk stratification", "Chapter 6, 9"],
        ["C6: Alert Dispatcher", "Automated multi-channel WhatsApp and Email academic alert notifications", "Chapter 6, 9"],
        ["C7: Enterprise Architecture", "Secure Spring Boot + FastAPI + React microservices system with MySQL 8", "Chapter 4, 6, 9"]
    ]
    add_styled_table(doc, t1_headers, t1_data, col_widths=[1.5, 4.0, 1.0])

    add_heading_3(doc, "1.6.3 Chapter Overview Summary")
    add_p(doc, "Each subsequent chapter builds directly upon these verified contributions, ensuring a coherent, academically rigorous documentation of the entire EduPulse platform lifecycle.")

    # =========================================================================
    # CHAPTER 2: LITERATURE REVIEW
    # =========================================================================
    add_heading_1(doc, "LITERATURE REVIEW", chapter_num=2)
    
    add_heading_2(doc, "2.1 Introduction")
    add_p(doc, "Personalized education and automated learning analytics have experienced rapid evolution over the past two decades. Early educational software relied on rigid, rule-based expert systems that lacked adaptivity to individual student response sequences. With the advent of Educational Data Mining (EDM) and machine learning, researchers began modeling the latent cognitive states of learners. This chapter provides a rigorous review of literature across six thematic pillars: traditional Learning Management Systems, educational data mining, knowledge tracing models (BKT, DKT, and AKT), conversational AI tutors with Retrieval-Augmented Generation, and automated examination diagnostics.")

    add_heading_2(doc, "2.2 Survey of Existing Systems")
    add_heading_3(doc, "2.2.1 Learning Management Systems (LMS) and Traditional Analytics")
    add_p(doc, "Commercial and open-source LMS platforms—including Moodle, Canvas, and Blackboard—form the computational backbone of modern university course delivery [7, 8]. While these platforms efficiently automate administrative tasks such as file distribution, discussion forums, and gradebook logging, their analytics dashboards are fundamentally superficial. Romero and Ventura [8] noted that LMS reporting remains predominantly descriptive rather than predictive or prescriptive: platforms display course completion rates, login frequency histograms, and raw assignment grade distributions without diagnosing concept-level mastery or forecasting student academic failure.")

    add_heading_3(doc, "2.2.2 Learning Analytics and Educational Data Mining (EDM)")
    add_p(doc, "Educational Data Mining leverages statistical and machine learning algorithms to uncover patterns in student interaction telemetry [8]. Early predictive modeling by Baker et al. utilized decision trees and logistic regression to predict course dropout. However, as Siemens and Baker demonstrated, these static tabular approaches treat student engagement as an invariant average, failing to model the fine-grained, temporal trajectories of concept mastery over weeks and months.")

    add_heading_3(doc, "2.2.3 Bayesian Knowledge Tracing (BKT) and Deep Knowledge Tracing (DKT)")
    add_p(doc, "Knowledge tracing represents the computational task of modeling a student's evolving mastery of specific concepts based on their past sequence of exercise attempts. The foundational paradigm, Bayesian Knowledge Tracing (BKT), introduced by Corbett and Anderson in 1994 [1], models student knowledge as a latent binary state within a Hidden Markov Model (HMM). BKT relies on four core parameters per skill: prior knowledge P(L0), transition probability P(T), guess probability P(G), and slip probability P(S). While BKT offers high interpretability, its primary limitation is its inability to capture complex inter-concept dependencies, student individual learning rates, or long-range temporal decay.")
    add_p(doc, "To overcome BKT's limitations, Piech et al. (2015) introduced Deep Knowledge Tracing (DKT) [2], applying Recurrent Neural Networks (RNNs) and Long Short-Term Memory (LSTM) networks to student interaction sequences. DKT demonstrated superior predictive accuracy over BKT across benchmark datasets (such as ASSISTments). However, DKT exhibits substantial limitations: RNN hidden states compress past interactions into a single vector, suffering from catastrophic forgetting across long sequences and lacking interpretability regarding which specific past exercise influenced a current prediction.")

    add_heading_3(doc, "2.2.4 Attentive Knowledge Tracing (AKT) Models")
    add_p(doc, "To resolve the interpretability and long-range dependency flaws of DKT, Ghosh et al. (2020) proposed Attentive Knowledge Tracing (AKT) [3]. AKT leverages self-attention mechanisms inspired by the Transformer architecture, introducing a novel monotonic temporal convolution and exponential distance decay. AKT explicitly computes attention weights between a current question and all past attempted questions, weighting recent interactions more heavily while preserving significant past conceptual milestones. Empirical benchmarks demonstrate that AKT consistently outperforms DKT, DKVMN, and BKT in both Area Under the ROC Curve (AUC) and Root Mean Squared Error (RMSE).")

    add_heading_3(doc, "2.2.5 Retrieval-Augmented Generation (RAG) and AI Tutors in Education")
    add_p(doc, "Recent breakthroughs in Large Language Models (LLMs) have spurred tremendous interest in conversational educational tutors [5]. However, generic foundation models deployed without curricular grounding frequently suffer from domain hallucinations, provide overly verbose or pedagogically inappropriate answers, and fail to align with specific university course syllabi. Lewis et al. (2020) demonstrated that Retrieval-Augmented Generation (RAG) effectively mitigates hallucinations by constraining LLM responses to retrieved, authoritative document embeddings [5]. In educational contexts, grounding conversational tutors on verified textbooks and lecture notes ensures syllabus alignment and factual reliability.")

    add_heading_3(doc, "2.2.6 Automated Assessment and Exam Paper Diagnostics")
    add_p(doc, "Automated assessment systems have historically focused on multiple-choice questions or automated programming code judges (such as LeetCode or HackerRank). For descriptive, written university examinations, existing computer-assisted grading tools primarily serve as document scanning repositories (e.g., Gradescope). While Gradescope streamlines rubric grading for professors, it outputs passive, static scorecards. No existing system automatically links an evaluator's question-level marks deduction to an active, interactive conversational AI tutor designed to remediate the diagnosed cognitive flaw.")

    add_heading_2(doc, "2.3 Research Gaps Identified from Literature")
    add_p(doc, "A critical analysis of the surveyed literature reveals four fundamental research gaps:")
    add_bullet(doc, "Lack of Post-Exam Cognitive Diagnostics", "Existing assessment tools record total marks without extracting question-level error rationales or diagnosing cognitive misconceptions.")
    add_bullet(doc, "Absence of Dynamic Remediation Coupling", "Examinations and intelligent tutoring systems operate in complete silos; test results do not trigger automatic, tailored remediation sessions.")
    add_bullet(doc, "Single-Subject Knowledge Tracing Isolation", "Academic literature overwhelmingly evaluates knowledge tracing algorithms on isolated single-skill benchmarks, neglecting concurrent multi-subject semester curricula.")
    add_bullet(doc, "Black-Box Predictive Analytics", "Early warning systems predict failure without explaining feature contributions, leaving faculty without actionable intervention points.")

    add_heading_2(doc, "2.4 Objectives Derived from Literature Review")
    add_p(doc, "In direct response to these identified gaps, this project formulates four overarching technical objectives: (1) Engineer an Attentive Knowledge Tracing microservice calibrated against a Bayesian baseline for continuous concept mastery tracking; (2) Develop an Exam Evaluation Deduction Engine that performs granular autopsy on student answer papers; (3) Build a syllabus-grounded Jarvis AI conversational tutor that executes 1-click conceptual remediation; and (4) Formulate a multi-subject semester roadmap engine that converts academic curricula into daily student practice routines.")

    add_heading_2(doc, "2.5 Summary and Comparative Analysis")
    add_p(doc, "Table 2.1 provides a structured comparative analysis contrasting EduPulse against leading existing educational platforms across eight foundational capabilities.")

    t2_headers = ["FEATURE / CAPABILITY", "TRADITIONAL LMS (MOODLE / CANVAS)", "GRADESCOPE", "COMMERCIAL EDTECH (BYJU'S / COURSERA)", "EDUPULSE (PROPOSED PLATFORM)"]
    t2_data = [
        ["Granular Knowledge Tracing", "None (Aggregate % only)", "None (Rubric totals)", "Basic heuristic mastery", "Deep AKT (AUC 0.7625) + BKT baselines"],
        ["Exam Paper Deduction Autopsy", "None", "Manual rubric notes", "None (MCQ only)", "Automated Question-Level Deductions & Misconceptions"],
        ["Contextual 1-Click AI Remediation", "None", "None", "Generic non-grounded chatbots", "Direct 1-Click Jarvis AI Tutor Bounded by Syllabus"],
        ["Multi-Subject Syllabus Roadmaps", "Static course syllabus PDFs", "None", "Single-course tracks", "Dedicated Month-by-Month Multi-Subject Roadmaps"],
        ["Early Academic Risk Warning", "Basic attendance flags", "None", "Activity drop counters", "Calibrated Ensemble (Gradient Boosting 96.0% Acc)"],
        ["Temporal Forgetting Modeling", "None", "None", "Fixed spaced repetition intervals", "Monotonic Attention Decay & BKT Slip/Guess Transitions"],
        ["Automated Multi-Channel Alerts", "System email notifications", "Email receipt on publish", "Push notifications", "Automated Formatted WhatsApp & Email Dispatcher"],
        ["Enterprise Architecture", "Monolithic PHP / Ruby", "Monolithic Cloud SaaS", "Proprietary SaaS", "Spring Boot 3.3.4 + FastAPI + React Microservices"]
    ]
    add_styled_table(doc, t2_headers, t2_data, col_widths=[1.5, 1.2, 1.2, 1.2, 1.4])

    # =========================================================================
    # CHAPTER 3: RESEARCH GAPS OF EXISTING METHODS
    # =========================================================================
    add_heading_1(doc, "RESEARCH GAPS OF EXISTING METHODS", chapter_num=3)
    
    add_heading_2(doc, "3.1 The Aggregate Score Fallacy in Academic Evaluation")
    add_p(doc, "The predominant paradigm in modern higher education reduces a student's multifaceted intellectual performance to a scalar aggregate mark—such as 68% or a B+ letter grade. This aggregate representation suffers from what educational researchers term the 'compensatory score fallacy': high performance in one topic artificially masks severe conceptual failure in another. For instance, a student scoring 70/100 in Database Management Systems may score full marks in basic SQL SELECT queries while completely failing transaction concurrency control and serializability theory. Because the transcript merely records a passing grade, the student proceeds to advanced systems coursework with critical cognitive voids that inevitably undermine their future technical competence. Existing systems provide no computational mechanism to expose these topic-level deficits beneath the aggregate score.")

    add_heading_2(doc, "3.2 Temporal Blindness of Static Performance Classifiers")
    add_p(doc, "Most commercial learning analytics platforms that claim to implement predictive early-warning systems utilize static tabular classifiers. These algorithms aggregate features such as cumulative grade point average, total login duration, and assignment submission counts into a single feature vector, completely discarding the chronological sequence of interactions. Human cognition, however, is deeply temporal. Ebbinghaus's classical forgetting curve proves that without reinforcement, newly acquired technical concepts decay exponentially over time. A student who solved a complex Dynamic Programming problem correctly two months ago cannot be assumed to possess identical mastery today without continuous modeling of review intervals and temporal decay. Existing university platforms remain blind to this temporal dimension, triggering academic warnings only after midterm examination failures occur.")

    add_heading_2(doc, "3.3 Disconnect Between Exam Grading and Student Remediation")
    add_p(doc, "In the current university operating model, examination grading is an uncoupled, terminal event. A professor grades an Operating Systems paper, marks deductions on specific questions (such as deducting 4 marks because a student explained Translation Lookaside Buffer [TLB] misses instead of page fault interrupt handling), and returns the evaluated paper to the student. At this junction, the pedagogical feedback loop abruptly halts. The student sees the marks lost but lacks the personalized guidance to repair the cognitive misconception. Faculty office hours are heavily constrained, leaving hundreds of students unable to receive individual explanations. There is a total absence of systems that ingest evaluated examination papers, extract question-level deduction rationales, and instantly generate interactive, conversational remediation sessions to bridge the identified flaw.")

    add_heading_2(doc, "3.4 Hallucination and Syllabus Mismatch in Generic LLM Tutors")
    add_p(doc, "While students increasingly turn to public generative AI tools (such as ChatGPT, Claude, or Gemini) for academic assistance, generic LLMs pose substantial hazards in structured university coursework. General-purpose models possess no awareness of an institution's specific course syllabus, textbook editions, or laboratory grading rubrics. When asked to explain advanced concepts, generic models frequently hallucinate non-standard terminology, introduce algorithms outside the course scope, or provide excessive mathematical proofs that confuse rather than clarify. Furthermore, public models operate without any memory of the student's actual exam performance or historical learning profile. Without rigorous retrieval-augmented grounding on verified course materials, conversational AI remains an uncalibrated and risky educational tool.")

    add_heading_2(doc, "3.5 Lack of Multi-Subject Granularity in Academic Roadmaps")
    add_p(doc, "Undergraduate engineering students rarely study a single discipline in isolation; an active semester demands simultaneous mastery across four to six demanding technical subjects. Yet, existing academic planning tools either offer static calendar deadlines or isolated single-course progress bars. Students are left to mentally juggle the complex, concurrent milestone trajectories of Operating Systems, DBMS, Data Structures, and Computer Networks. There is no centralized intelligence that synchronizes multi-subject semester syllabi into cohesive, month-by-month and week-by-week learning roadmaps, backed by daily structured practice routines that prevent end-of-semester cramming.")

    add_heading_2(doc, "3.6 Summary")
    add_p(doc, "These pervasive structural deficiencies demonstrate the urgent necessity for a comprehensive, privacy-compliant, and mathematically grounded educational analytics platform. EduPulse is engineered specifically to eliminate these systemic barriers by unifying deep attentive knowledge tracing, exam paper deduction autopsy, multi-subject syllabus progression roadmaps, and syllabus-grounded conversational remediation into a single coherent architecture.")
