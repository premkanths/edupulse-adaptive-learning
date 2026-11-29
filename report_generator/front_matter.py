# -*- coding: utf-8 -*-
import docx
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from report_generator.common import (
    add_heading_1, add_heading_2, add_p, add_bullet, 
    add_styled_table, set_cell_background, set_cell_margins
)

def build_front_matter(doc):
    # ==========================================
    # 1. COVER PAGE (Page i)
    # ==========================================
    p_inst = doc.add_paragraph()
    p_inst.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_inst.paragraph_format.space_before = Pt(36)
    p_inst.paragraph_format.space_after = Pt(4)
    r_uni = p_inst.add_run("PRESIDENCY UNIVERSITY\n")
    r_uni.font.name = "Times New Roman"
    r_uni.font.size = Pt(16)
    r_uni.font.bold = True
    r_uni.font.color.rgb = RGBColor(0x1E, 0x3A, 0x8A)

    r_sch = p_inst.add_run("SCHOOL OF COMPUTER SCIENCE AND ENGINEERING\nDEPARTMENT OF COMPUTER SCIENCE & ENGINEERING\n")
    r_sch.font.name = "Times New Roman"
    r_sch.font.size = Pt(12)
    r_sch.font.bold = True

    p_logo = doc.add_paragraph()
    p_logo.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_logo.paragraph_format.space_before = Pt(18)
    p_logo.paragraph_format.space_after = Pt(18)
    r_logo = p_logo.add_run("[ PRESIDENCY UNIVERSITY 50-YEAR HERITAGE EMBLEM ]\n(It is in our DNA to reach greater heights)")
    r_logo.font.name = "Times New Roman"
    r_logo.font.size = Pt(10)
    r_logo.font.italic = True
    r_logo.font.color.rgb = RGBColor(0x6B, 0x72, 0x80)

    p_title = doc.add_paragraph()
    p_title.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_title.paragraph_format.space_before = Pt(16)
    p_title.paragraph_format.space_after = Pt(12)
    r_t1 = p_title.add_run("“EDUPULSE: ADAPTIVE LEARNING AND PERSONALIZED STUDENT PERFORMANCE ANALYTICS PLATFORM”\n\n")
    r_t1.font.name = "Times New Roman"
    r_t1.font.size = Pt(15)
    r_t1.font.bold = True
    r_t1.font.color.rgb = RGBColor(0x11, 0x18, 0x27)
    
    r_sub = p_title.add_run("A PROJECT REPORT\nSubmitted in partial fulfilment of the requirements for the award of degree of\nBACHELOR OF TECHNOLOGY\nIN\nCOMPUTER SCIENCE AND ENGINEERING\n")
    r_sub.font.name = "Times New Roman"
    r_sub.font.size = Pt(11)
    r_sub.font.italic = True

    p_auth = doc.add_paragraph()
    p_auth.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_auth.paragraph_format.space_before = Pt(14)
    p_auth.paragraph_format.space_after = Pt(10)
    r_subm = p_auth.add_run("Submitted by:\n")
    r_subm.font.name = "Times New Roman"
    r_subm.font.size = Pt(11)
    r_subm.font.bold = True

    authors = [
        ("PREMKANTH K.S.", "20231CSE0649", "B.Tech CSE"),
        ("RAJATH S.K.", "20231CSE0678", "B.Tech CSE"),
        ("RUTHIK P.H.", "20231CSE0573", "B.Tech CSE")
    ]
    for name, usn, deg in authors:
        r_a = p_auth.add_run(f"{name}  ({usn})  –  {deg}\n")
        r_a.font.name = "Times New Roman"
        r_a.font.size = Pt(11)
        r_a.font.bold = True

    p_guide = doc.add_paragraph()
    p_guide.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_guide.paragraph_format.space_before = Pt(16)
    p_guide.paragraph_format.space_after = Pt(6)
    r_g1 = p_guide.add_run("Under the Guidance of\n")
    r_g1.font.name = "Times New Roman"
    r_g1.font.size = Pt(11)
    r_g1.font.bold = True

    r_g2 = p_guide.add_run("Mr. NAYEEM AKHTAR SHOLAPUR\nAssistant Professor\nDepartment of Computer Science and Engineering\nPresidency University, Bengaluru\n\n")
    r_g2.font.name = "Times New Roman"
    r_g2.font.size = Pt(11)

    r_date = p_guide.add_run("NOVEMBER 2026")
    r_date.font.name = "Times New Roman"
    r_date.font.size = Pt(12)
    r_date.font.bold = True

    # ==========================================
    # 2. BONAFIDE CERTIFICATE (Page ii)
    # ==========================================
    doc.add_page_break()
    p_cert_hdr = doc.add_paragraph()
    p_cert_hdr.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_cert_hdr.paragraph_format.space_before = Pt(20)
    p_cert_hdr.paragraph_format.space_after = Pt(4)
    r_c1 = p_cert_hdr.add_run("PRESIDENCY UNIVERSITY\nSCHOOL OF COMPUTER SCIENCE AND ENGINEERING\nDEPARTMENT OF COMPUTER SCIENCE & ENGINEERING\n\n")
    r_c1.font.name = "Times New Roman"
    r_c1.font.size = Pt(13)
    r_c1.font.bold = True
    
    r_c2 = p_cert_hdr.add_run("BONAFIDE CERTIFICATE\n")
    r_c2.font.name = "Times New Roman"
    r_c2.font.size = Pt(14)
    r_c2.font.bold = True
    r_c2.font.underline = True

    add_p(doc, "This is to certify that the project report titled “EduPulse: Adaptive Learning and Personalized Student Performance Analytics Platform” is a bonafide work carried out by PREMKANTH K.S. (20231CSE0649) - B.Tech CSE, RAJATH S.K. (20231CSE0678) - B.Tech CSE, and RUTHIK P.H. (20231CSE0573) - B.Tech CSE, who have successfully carried out the technical design, algorithm implementation, full-stack microservices integration, and experimental evaluation under my supervision.")
    add_p(doc, "This report is submitted in partial fulfilment of the requirements for the award of the degree of Bachelor of Technology in Computer Science and Engineering from Presidency University, Bengaluru, during the academic semester November 2026. The technical contributions, algorithms, experimental evaluations, and system artifacts presented in this report have not been submitted to any other University or Institution for the award of any other degree, diploma, or fellowship.")

    p_sig = doc.add_paragraph()
    p_sig.paragraph_format.space_before = Pt(48)
    p_sig.paragraph_format.space_after = Pt(12)
    
    # 3-column signature block
    sig_table = doc.add_table(rows=1, cols=3)
    sig_table.alignment = WD_TABLE_ALIGNMENT.CENTER
    sig_cells = sig_table.rows[0].cells
    sig_cells[0].width = Inches(2.2)
    sig_cells[1].width = Inches(2.2)
    sig_cells[2].width = Inches(2.2)
    
    sig_cells[0].paragraphs[0].text = "_____________________\nMr. Nayeem Akhtar Sholapur\nProject Guide\nAssistant Professor, CSE\nPresidency University"
    sig_cells[1].paragraphs[0].text = "_____________________\nDr. Jayavadivel Ravi\nProject Coordinator\nAssociate Professor, CSE\nPresidency University"
    sig_cells[2].paragraphs[0].text = "_____________________\nDr. Asif Mohammed H. B.\nHead of Department\nProfessor & HOD, SOCSE\nPresidency University"
    
    for c in sig_cells:
        for p in c.paragraphs:
            p.alignment = WD_ALIGN_PARAGRAPH.CENTER
            for r in p.runs:
                r.font.name = "Times New Roman"
                r.font.size = Pt(9.5)
                r.font.bold = True

    # ==========================================
    # 3. CERTIFICATE OF VIVA-VOCE EXAMINATION (Page iii)
    # ==========================================
    doc.add_page_break()
    p_viva = doc.add_paragraph()
    p_viva.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_viva.paragraph_format.space_before = Pt(20)
    p_viva.paragraph_format.space_after = Pt(10)
    r_v1 = p_viva.add_run("PRESIDENCY UNIVERSITY\nSCHOOL OF COMPUTER SCIENCE AND ENGINEERING\n\n")
    r_v1.font.name = "Times New Roman"
    r_v1.font.size = Pt(13)
    r_v1.font.bold = True
    
    r_v2 = p_viva.add_run("CERTIFICATE OF VIVA-VOCE EXAMINATION\n")
    r_v2.font.name = "Times New Roman"
    r_v2.font.size = Pt(14)
    r_v2.font.bold = True
    r_v2.font.underline = True

    add_p(doc, "This is to certify that Mr. PREMKANTH K.S. (20231CSE0649), Mr. RAJATH S.K. (20231CSE0678), and Mr. RUTHIK P.H. (20231CSE0573) have been subjected to the technical Viva-Voce Examination for their B.Tech Major Project titled “EduPulse: Adaptive Learning and Personalized Student Performance Analytics Platform” on 28-11-2026 at the School of Computer Science and Engineering, Presidency University, Bengaluru.")
    add_p(doc, "The candidates have defended their architectural design, deep attentive knowledge tracing models, Bayesian baselines, exam evaluation deduction engine, and cloud microservices implementation to the satisfaction of the Board of Examiners.")

    p_ex_sig = doc.add_paragraph()
    p_ex_sig.paragraph_format.space_before = Pt(64)
    p_ex_sig.paragraph_format.space_after = Pt(12)
    
    viva_table = doc.add_table(rows=1, cols=2)
    viva_table.alignment = WD_TABLE_ALIGNMENT.CENTER
    viva_cells = viva_table.rows[0].cells
    viva_cells[0].width = Inches(3.2)
    viva_cells[1].width = Inches(3.2)
    
    viva_cells[0].paragraphs[0].text = "_____________________________\nExaminer - 1\nMr. Sachin Kumar\nAssistant Professor\nPresidency University, Bengaluru"
    viva_cells[1].paragraphs[0].text = "_____________________________\nExaminer - 2\nMr. Asif Ahmad Najar\nAssistant Professor\nPresidency University, Bengaluru"
    
    for c in viva_cells:
        for p in c.paragraphs:
            p.alignment = WD_ALIGN_PARAGRAPH.CENTER
            for r in p.runs:
                r.font.name = "Times New Roman"
                r.font.size = Pt(10)
                r.font.bold = True

    # ==========================================
    # 4. DECLARATION (Page iv)
    # ==========================================
    doc.add_page_break()
    p_dec = doc.add_paragraph()
    p_dec.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_dec.paragraph_format.space_before = Pt(20)
    p_dec.paragraph_format.space_after = Pt(10)
    r_d1 = p_dec.add_run("PRESIDENCY UNIVERSITY\nSCHOOL OF COMPUTER SCIENCE AND ENGINEERING\n\n")
    r_d1.font.name = "Times New Roman"
    r_d1.font.size = Pt(13)
    r_d1.font.bold = True
    
    r_d2 = p_dec.add_run("DECLARATION\n")
    r_d2.font.name = "Times New Roman"
    r_d2.font.size = Pt(14)
    r_d2.font.bold = True
    r_d2.font.underline = True

    add_p(doc, "We, the students of final year B.Tech in Computer Science and Engineering at Presidency University, Bengaluru, named PREMKANTH K.S. (20231CSE0649), RAJATH S.K. (20231CSE0678), and RUTHIK P.H. (20231CSE0573), hereby declare that the project work titled “EduPulse: Adaptive Learning and Personalized Student Performance Analytics Platform” has been independently authored, architected, and validated by us.")
    add_p(doc, "We confirm that this report represents our original engineering work carried out under the continuous academic supervision of Mr. Nayeem Akhtar Sholapur, Assistant Professor, Department of Computer Science & Engineering. All technical libraries, algorithms, third-party frameworks, academic datasets, and literature cited have been acknowledged with appropriate references.")
    add_p(doc, "We further declare that this report has not been submitted previously in part or in full to any other university, institute, or examining body for the conferment of any degree, diploma, or academic honor.")

    p_d_sig = doc.add_paragraph()
    p_d_sig.paragraph_format.space_before = Pt(50)
    p_d_sig.paragraph_format.space_after = Pt(6)
    
    d_table = doc.add_table(rows=1, cols=3)
    d_table.alignment = WD_TABLE_ALIGNMENT.CENTER
    d_cells = d_table.rows[0].cells
    d_cells[0].width = Inches(2.2)
    d_cells[1].width = Inches(2.2)
    d_cells[2].width = Inches(2.2)
    
    d_cells[0].paragraphs[0].text = "_____________________\nPREMKANTH K.S.\n20231CSE0649\nDate: 28-11-2026"
    d_cells[1].paragraphs[0].text = "_____________________\nRAJATH S.K.\n20231CSE0678\nDate: 28-11-2026"
    d_cells[2].paragraphs[0].text = "_____________________\nRUTHIK P.H.\n20231CSE0573\nDate: 28-11-2026"
    
    for c in d_cells:
        for p in c.paragraphs:
            p.alignment = WD_ALIGN_PARAGRAPH.CENTER
            for r in p.runs:
                r.font.name = "Times New Roman"
                r.font.size = Pt(9.5)
                r.font.bold = True

    # ==========================================
    # 5. ACKNOWLEDGEMENT (Page v)
    # ==========================================
    doc.add_page_break()
    p_ack = doc.add_paragraph()
    p_ack.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_ack.paragraph_format.space_before = Pt(20)
    p_ack.paragraph_format.space_after = Pt(12)
    r_ak = p_ack.add_run("ACKNOWLEDGEMENT\n")
    r_ak.font.name = "Times New Roman"
    r_ak.font.size = Pt(14)
    r_ak.font.bold = True
    r_ak.font.underline = True

    add_p(doc, "For completing this ambitious engineering project, we have received continuous guidance, administrative support, technical mentorship, and computational resources from many esteemed individuals to whom we express our profound gratitude and indebtedness.")
    add_p(doc, "We extend our deepest gratitude to our beloved Chancellor, Vice-Chancellor, Pro-Vice Chancellor, and Registrar of Presidency University, Bengaluru, for fostering an academic environment dedicated to high-impact technical innovation and research excellence.")
    add_p(doc, "We express our sincere thanks to Dr. Asif Mohammed H. B., Professor and Head of the Department, School of Computer Science and Engineering, for providing outstanding laboratory facilities, server infrastructure, and institutional encouragement throughout the project lifecycle.")
    add_p(doc, "We register our heartfelt appreciation to Dr. Jayavadivel Ravi, Associate Professor and Project Coordinator, Department of CSE, for his rigorous evaluation frameworks, constructive feedback during technical milestone reviews, and insightful suggestions.")
    add_p(doc, "We are profoundly grateful to our project guide, Mr. Nayeem Akhtar Sholapur, Assistant Professor, Department of CSE, whose exemplary guidance, deep mathematical insights into knowledge tracing models, and unwavering patience directed our research and engineering implementations from conception to completion.")
    add_p(doc, "We express our sincere thanks to our Viva-Voce Examiners, Mr. Sachin Kumar and Mr. Asif Ahmad Najar, for their technical scrutiny, valuable critique, and recommendations that substantially enhanced the analytical depth of this research.")
    add_p(doc, "Finally, we dedicate our deepest gratitude to our parents, family members, and peers whose encouragement, moral support, and faith made this major project work possible.")

    p_names = doc.add_paragraph()
    p_names.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    p_names.paragraph_format.space_before = Pt(24)
    r_n = p_names.add_run("Premkanth K.S. (20231CSE0649)\nRajath S.K. (20231CSE0678)\nRuthik P.H. (20231CSE0573)")
    r_n.font.name = "Times New Roman"
    r_n.font.size = Pt(10.5)
    r_n.font.bold = True

    # ==========================================
    # 6. ABSTRACT (Page vi)
    # ==========================================
    doc.add_page_break()
    p_abs = doc.add_paragraph()
    p_abs.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_abs.paragraph_format.space_before = Pt(20)
    p_abs.paragraph_format.space_after = Pt(10)
    r_ab = p_abs.add_run("ABSTRACT\n")
    r_ab.font.name = "Times New Roman"
    r_ab.font.size = Pt(14)
    r_ab.font.bold = True
    r_ab.font.underline = True

    add_p(doc, "Higher educational institutions increasingly rely on Learning Management Systems (LMS) and automated assessment platforms to administer examinations, collect submission metrics, and record end-of-term scores. However, conventional educational platforms suffer from severe structural limitations: they treat student evaluation as a static, aggregate percentage rather than an evolving, concept-by-concept cognitive journey. Traditional grading systems merely report that a student scored 31 out of 50 in Operating Systems or 38 out of 50 in Database Management Systems, completely failing to identify the underlying misconceptions, cognitive gaps, or specific question-level errors that triggered marks deductions. Furthermore, commercial LMS environments lack dynamic, time-aware predictive intelligence to flag students at risk of academic probation weeks before midterm examinations occur.")
    add_p(doc, "To resolve these critical pedagogical shortcomings, this project introduces EduPulse: an end-to-end, privacy-compliant, adaptive learning intelligence and student performance analytics platform. EduPulse pioneers three foundational innovations: (1) An Attentive Knowledge Tracing (AKT) deep sequence neural architecture coupled with a classic Bayesian Knowledge Tracing (BKT) baseline that models dynamic knowledge acquisition, temporal forgetting decay, and concept-level mastery probabilities across multi-step student learning sequences; (2) An Exam Evaluation Deduction Engine that performs granular question-level autopsy on evaluated student answer papers—explicitly pinpointing marks deducted, rubric criteria missed, and student cognitive misconceptions—integrated with a 1-click Jarvis AI contextual remediation tutor that immediately bridges diagnosed deficiencies using course syllabi; and (3) A Multi-Subject Academic Roadmap engine that breaks down semester syllabi month-by-month and week-by-week across all concurrent subjects (Operating Systems, DBMS, Data Structures & Algorithms, Computer Networks, and AI), generating daily personalized learning routines.")
    add_p(doc, "The platform is engineered using a robust enterprise microservices architecture: a reactive Spring Boot 3.3.4 (Java 17) backend with JWT authentication and MySQL 8 persistence, a high-performance Python FastAPI microservice housing PyTorch AKT models and Scikit-Learn risk classification pipelines (achieving 96.0% accuracy with Gradient Boosting and 94.33% with Random Forest), and a modern React 18 / Tailwind CSS client featuring dark/light modes and responsive teacher/student portals. Empirical evaluations confirm that the AKT model achieves a ROC-AUC of 0.7625 compared to 0.5880 for standard BKT, demonstrating superior temporal mastery prediction and proactive remediation capability.")

    p_kw = doc.add_paragraph()
    p_kw.paragraph_format.space_before = Pt(10)
    p_kw.paragraph_format.space_after = Pt(6)
    r_kw_lbl = p_kw.add_run("Keywords: ")
    r_kw_lbl.font.name = "Times New Roman"
    r_kw_lbl.font.size = Pt(10.5)
    r_kw_lbl.font.bold = True
    r_kw_val = p_kw.add_run("Attentive Knowledge Tracing (AKT), Bayesian Knowledge Tracing (BKT), Exam Evaluation Diagnostics, Academic Roadmaps, Retrieval-Augmented Generation, Early Academic Risk Stratification, Microservices Architecture.")
    r_kw_val.font.name = "Times New Roman"
    r_kw_val.font.size = Pt(10.5)
    r_kw_val.font.italic = True

    # ==========================================
    # 7. TABLE OF CONTENTS (Pages vii - x)
    # ==========================================
    doc.add_page_break()
    p_toc = doc.add_paragraph()
    p_toc.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_toc.paragraph_format.space_before = Pt(20)
    p_toc.paragraph_format.space_after = Pt(12)
    r_toc = p_toc.add_run("TABLE OF CONTENTS\n")
    r_toc.font.name = "Times New Roman"
    r_toc.font.size = Pt(14)
    r_toc.font.bold = True
    r_toc.font.underline = True

    toc_headers = ["CHAPTER NO.", "TITLE", "PAGE NO."]
    toc_data = [
        ["", "ABSTRACT", "vi"],
        ["", "TABLE OF CONTENTS", "vii"],
        ["", "LIST OF FIGURES", "xi"],
        ["", "LIST OF TABLES", "xii"],
        ["", "ABBREVIATIONS", "xiii"],
        ["1.", "INTRODUCTION", "1"],
        ["1.1", "Background and Motivation", "1"],
        ["1.2", "Scope and Limitations", "2"],
        ["1.3", "Problem Statement", "2"],
        ["1.4", "Motivation", "3"],
        ["1.5", "Methodology Overview", "3"],
        ["1.6", "Organization of the Report", "4"],
        ["1.6.1", "Logical Flow", "4"],
        ["1.6.2", "Contribution Mapping to Chapters", "4"],
        ["1.6.3", "Chapter Overview Summary", "4"],
        ["2.", "LITERATURE REVIEW", "5"],
        ["2.1", "Introduction", "5"],
        ["2.2", "Survey of Existing Systems", "5"],
        ["2.2.1", "Learning Management Systems (LMS) and Traditional Analytics", "5"],
        ["2.2.2", "Learning Analytics and Educational Data Mining (EDM)", "6"],
        ["2.2.3", "Bayesian Knowledge Tracing (BKT) and Deep Knowledge Tracing (DKT)", "6"],
        ["2.2.4", "Attentive Knowledge Tracing (AKT) Models", "7"],
        ["2.2.5", "Retrieval-Augmented Generation (RAG) and AI Tutors in Education", "7"],
        ["2.2.6", "Automated Assessment and Exam Paper Diagnostics", "8"],
        ["2.3", "Research Gaps Identified from Literature", "8"],
        ["2.4", "Objectives Derived from Literature Review", "9"],
        ["2.5", "Summary and Comparative Analysis", "9"],
        ["3.", "RESEARCH GAPS OF EXISTING METHODS", "11"],
        ["3.1", "The Aggregate Score Fallacy in Academic Evaluation", "11"],
        ["3.2", "Temporal Blindness of Static Performance Classifiers", "11"],
        ["3.3", "Disconnect Between Exam Grading and Student Remediation", "12"],
        ["3.4", "Hallucination and Syllabus Mismatch in Generic LLM Tutors", "12"],
        ["3.5", "Lack of Multi-Subject Granularity in Academic Roadmaps", "13"],
        ["3.6", "Summary", "13"],
        ["4.", "PROPOSED METHODOLOGY", "14"],
        ["4.1", "Methodology Outline and Design Goals", "14"],
        ["4.2", "Tools, Technologies, and Platforms Used", "15"],
        ["4.3", "Proposed Architecture and System Topology", "16"],
        ["4.4", "Data Collection, Cleansing, and Preprocessing", "17"],
        ["4.4.1", "Interaction Sequence Generation and Normalization", "17"],
        ["4.4.2", "Tabular Academic Risk Feature Engineering", "17"],
        ["4.4.3", "Rubric Modeling and Exam Paper Parsing", "18"],
        ["4.4.4", "Curriculum Ingestion and Syllabus Embeddings", "18"],
        ["4.5", "Dataset Description and Feature Schemas", "19"],
        ["4.5.1", "Student Sequence Interaction Dataset", "19"],
        ["4.5.2", "Academic Risk Classification Dataset", "19"],
        ["4.5.3", "Curricular Content and Question Bank", "20"],
        ["4.6", "System Workflow and Request Flow Architecture", "20"],
        ["4.7", "Summary", "21"],
        ["5.", "OBJECTIVES", "22"],
        ["5.1", "Primary Objectives", "22"],
        ["5.2", "Technical Milestones and Target Metrics", "22"],
        ["5.3", "Summary", "23"],
        ["6.", "SYSTEM DESIGN AND IMPLEMENTATION", "24"],
        ["6.1", "Module-wise Implementation", "24"],
        ["6.1.1", "User Authentication and Role-Based Access Control (RBAC)", "24"],
        ["6.1.2", "Attentive Knowledge Tracing (AKT) Engine", "25"],
        ["6.1.3", "Bayesian Knowledge Tracing (BKT) Engine", "26"],
        ["6.1.4", "Early Student Academic Risk Stratification Classifier", "27"],
        ["6.1.5", "Exam Evaluation Paper Deduction Engine", "28"],
        ["6.1.6", "Multi-Subject Syllabus Roadmap and Daily Routine Engine", "29"],
        ["6.1.7", "Jarvis AI Contextual Tutor and WhatsApp/Email Dispatcher", "30"],
        ["6.2", "Algorithms and Mathematical Formulations", "31"],
        ["6.2.1", "Attentive Knowledge Tracing Attention and Decay Formulations", "31"],
        ["6.2.2", "Bayesian Knowledge Tracing Probability Update Equations", "32"],
        ["6.2.3", "Multi-Factor Student Risk Stratification Index (SRI)", "33"],
        ["6.2.4", "Worked Numerical Example: Complete Step-by-Step Calculation", "34"],
        ["6.3", "Database Architecture and Schema Design", "35"],
        ["6.4", "Component Integration and Inter-Service Communication", "37"],
        ["6.5", "Summary", "38"],
        ["7.", "TIMELINE FOR EXECUTION", "39"],
        ["7.1", "Development Phases and Milestones", "39"],
        ["7.2", "Gantt Chart Representation", "40"],
        ["7.3", "Project Risk Register and Mitigation Strategies", "41"],
        ["7.4", "Summary", "41"],
        ["8.", "OUTCOMES", "42"],
        ["8.1", "Technical Deliverables", "42"],
        ["8.2", "Architectural and Computational Achievements", "43"],
        ["8.3", "Relevance to United Nations Sustainable Development Goals (SDGs)", "43"],
        ["8.4", "Summary", "44"],
        ["9.", "RESULTS AND DISCUSSION", "45"],
        ["9.1", "Experimental Setup and Hardware Configuration", "45"],
        ["9.2", "Evaluation Metrics Used", "45"],
        ["9.3", "Comparative Experimental Results", "46"],
        ["9.3.1", "End-to-End System Functional Verification", "46"],
        ["9.3.2", "Machine Learning and Knowledge Tracing Benchmarks", "47"],
        ["9.3.3", "Exam Paper Deduction and Remediation Case Studies", "48"],
        ["9.4", "Analysis and Interpretation of Results", "49"],
        ["9.5", "Discussion on Threats to Validity and System Limitations", "50"],
        ["9.6", "Summary", "51"],
        ["10.", "CONCLUSION AND FUTURE WORK", "52"],
        ["10.1", "Summary of Contributions", "52"],
        ["10.2", "Key Findings", "52"],
        ["10.3", "Limitations of the Study", "53"],
        ["10.4", "Suggestions for Future Research", "53"],
        ["10.5", "Summary", "54"],
        ["", "REFERENCES", "55"],
        ["", "APPENDIX A: PSEUDOCODE", "58"],
        ["", "APPENDIX B: SCREENSHOT ARTIFACTS", "61"],
        ["", "APPENDIX C: ENCLOSURES AND COMPLIANCE", "65"]
    ]
    add_styled_table(doc, toc_headers, toc_data, col_widths=[1.2, 4.3, 0.9])

    # ==========================================
    # 8. LIST OF FIGURES (Page xi)
    # ==========================================
    doc.add_page_break()
    p_lof = doc.add_paragraph()
    p_lof.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_lof.paragraph_format.space_before = Pt(20)
    p_lof.paragraph_format.space_after = Pt(12)
    r_lof = p_lof.add_run("LIST OF FIGURES\n")
    r_lof.font.name = "Times New Roman"
    r_lof.font.size = Pt(14)
    r_lof.font.bold = True
    r_lof.font.underline = True

    lof_headers = ["SL. NO.", "FIGURE NAME", "CAPTION", "PAGE NO."]
    lof_data = [
        ["1", "Figure 4.1", "Layered Microservices Architecture of EduPulse Platform", "16"],
        ["2", "Figure 4.2", "End-to-End Decision Flow for Exam Paper Evaluation and Remediation", "20"],
        ["3", "Figure 6.1", "Attentive Knowledge Tracing (AKT) Encoder-Decoder Sequence Flow", "25"],
        ["4", "Figure 6.2", "Bayesian Knowledge Tracing (BKT) State Transition and Emission Model", "26"],
        ["5", "Figure 6.3", "Multi-Class Academic Risk Classification Pipeline (RF & GB)", "27"],
        ["6", "Figure 6.4", "Exam Evaluation Deduction Engine: Question-Level Misconception Diagnosis", "28"],
        ["7", "Figure 6.5", "Multi-Subject Syllabus Roadmap and Daily Routine Scheduler", "29"],
        ["8", "Figure 6.6", "Entity-Relationship (ER) Schema Diagram of MySQL 8 Storage", "36"],
        ["9", "Figure 7.1", "Gantt Chart Illustrating the Six Project Execution Phases", "40"],
        ["10", "Figure 9.1", "ROC-AUC Comparison: Deep AKT vs Baseline BKT Mastery Models", "47"],
        ["11", "Figure B.1", "Teacher Dashboard Overview: Cohort Analytics and Real-Time Risk Distribution", "61"],
        ["12", "Figure B.2", "Exam Evaluation Demo: Question-by-Question Marks Deduction Interface", "61"],
        ["13", "Figure B.3", "Misconception Diagnosis & One-Click Jarvis AI Prompt Drawer", "62"],
        ["14", "Figure B.4", "Student Modern Learning Portal: Dynamic Overview and Academic Roadmap", "62"],
        ["15", "Figure B.5", "Multi-Subject Syllabus Roadmap: Operating Systems Month-by-Month Progress", "62"],
        ["16", "Figure B.6", "Multi-Subject Syllabus Roadmap: DBMS Module Progression and Topic Milestones", "63"],
        ["17", "Figure B.7", "Today's Academic Plan: Daily Routine Progress and High-Contrast Indicator", "63"],
        ["18", "Figure B.8", "Interactive Practice Quiz Engine with Immediate Formative Feedback", "63"],
        ["19", "Figure B.9", "Jarvis AI Contextual Tutor Chat Interface with Syllabus Guardrails", "64"],
        ["20", "Figure B.10", "Academic Risk Heatmap and Early Intervention Stratification Panel", "64"],
        ["21", "Figure B.11", "Automated WhatsApp and Email Notification Dispatcher Console", "64"],
        ["22", "Figure B.12", "Student Career Guidance and Semester Syllabus Milestone Tracker", "64"]
    ]
    add_styled_table(doc, lof_headers, lof_data, col_widths=[0.8, 1.3, 3.5, 0.9])

    # ==========================================
    # 9. LIST OF TABLES (Page xii)
    # ==========================================
    doc.add_page_break()
    p_lot = doc.add_paragraph()
    p_lot.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_lot.paragraph_format.space_before = Pt(20)
    p_lot.paragraph_format.space_after = Pt(12)
    r_lot = p_lot.add_run("LIST OF TABLES\n")
    r_lot.font.name = "Times New Roman"
    r_lot.font.size = Pt(14)
    r_lot.font.bold = True
    r_lot.font.underline = True

    lot_headers = ["SL. NO.", "TABLE NAME", "TABLE CAPTION", "PAGE NO."]
    lot_data = [
        ["1", "Table 1.1", "Mapping of Project Innovations and Deliverables to Report Chapters", "4"],
        ["2", "Table 2.1", "Comparative Analysis of EduPulse with Existing LMS and Analytics Systems", "10"],
        ["3", "Table 4.1", "Technology Stack, Component Frameworks, and Architectural Responsibilities", "15"],
        ["4", "Table 4.2", "Representative Feature Set for Student Interaction and Risk Datasets", "18"],
        ["5", "Table 5.1", "Technical Milestones, Target Specifications, and Quantitative Acceptance Criteria", "23"],
        ["6", "Table 6.1", "AKT Hyperparameters, Layer Dimensions, and Optimization Configuration", "25"],
        ["7", "Table 6.2", "Initial Parameter Priors for Bayesian Knowledge Tracing (BKT) Engine", "26"],
        ["8", "Table 6.3", "Representative Student Academic Risk Feature Schema and Weights", "28"],
        ["9", "Table 6.4", "Sample Rubric Evaluation Data for Operating Systems Midterm Exam", "29"],
        ["10", "Table 6.5", "Core Database Entities, Primary Keys, Relationships, and Field Types", "36"],
        ["11", "Table 7.1", "Six-Phase Project Execution Timeline, Deliverables, and Team Ownership", "39"],
        ["12", "Table 7.2", "Project Risk Register, Impact Assessment, and Contingency Protocols", "41"],
        ["13", "Table 8.1", "Alignment of EduPulse Deliverables with UN Sustainable Development Goals", "43"],
        ["14", "Table 9.1", "System Functional Test Cases, Test Vectors, and Verification Status", "46"],
        ["15", "Table 9.2", "Performance Benchmark: Machine Learning Risk Classifiers and KT Models", "47"],
        ["16", "Table 9.3", "Exam Evaluation Deduction Case Studies: Marks Deductions and AI Prompts", "48"],
        ["17", "Table C.1", "Institutional Project Rubric Evaluation Matrix and Compliance Checklist", "65"]
    ]
    add_styled_table(doc, lot_headers, lot_data, col_widths=[0.8, 1.3, 3.5, 0.9])

    # ==========================================
    # 10. ABBREVIATIONS (Page xiii)
    # ==========================================
    doc.add_page_break()
    p_abb = doc.add_paragraph()
    p_abb.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_abb.paragraph_format.space_before = Pt(20)
    p_abb.paragraph_format.space_after = Pt(12)
    r_abb = p_abb.add_run("ABBREVIATIONS\n")
    r_abb.font.name = "Times New Roman"
    r_abb.font.size = Pt(14)
    r_abb.font.bold = True
    r_abb.font.underline = True

    abb_headers = ["ABBREVIATION", "EXPANSION / DEFINITION"]
    abb_data = [
        ["AI", "Artificial Intelligence"],
        ["AKT", "Attentive Knowledge Tracing"],
        ["API", "Application Programming Interface"],
        ["AUC", "Area Under the ROC Curve"],
        ["BCNF", "Boyce-Codd Normal Form"],
        ["BKT", "Bayesian Knowledge Tracing"],
        ["CNN", "Convolutional Neural Network"],
        ["CPU", "Central Processing Unit"],
        ["DBMS", "Database Management System"],
        ["DKT", "Deep Knowledge Tracing"],
        ["DSA", "Data Structures and Algorithms"],
        ["EDM", "Educational Data Mining"],
        ["ER", "Entity-Relationship"],
        ["F1-Score", "Harmonic Mean of Precision and Recall"],
        ["GB", "Gradient Boosting"],
        ["GPU", "Graphics Processing Unit"],
        ["HTTP", "Hypertext Transfer Protocol"],
        ["IDE", "Integrated Development Environment"],
        ["IEEE", "Institute of Electrical and Electronics Engineers"],
        ["IR", "Information Retrieval"],
        ["JPA", "Java Persistence API"],
        ["JSON", "JavaScript Object Notation"],
        ["JWT", "JSON Web Token"],
        ["LLM", "Large Language Model"],
        ["LMS", "Learning Management System"],
        ["LR", "Logistic Regression"],
        ["ML", "Machine Learning"],
        ["MLP", "Multilayer Perceptron"],
        ["MVC", "Model-View-Controller"],
        ["OCR", "Optical Character Recognition"],
        ["OS", "Operating System"],
        ["RAG", "Retrieval-Augmented Generation"],
        ["RAM", "Random Access Memory"],
        ["REST", "Representational State Transfer"],
        ["RF", "Random Forest"],
        ["RLS", "Row-Level Security"],
        ["RMSE", "Root Mean Square Error"],
        ["ROC", "Receiver Operating Characteristic"],
        ["SDG", "Sustainable Development Goal (United Nations)"],
        ["SQL", "Structured Query Language"],
        ["SRI", "Student Risk Index"],
        ["SSL", "Secure Sockets Layer"],
        ["TLB", "Translation Lookaside Buffer"],
        ["UI", "User Interface"],
        ["URI", "Uniform Resource Identifier"],
        ["URL", "Uniform Resource Locator"],
        ["USN", "University Seat Number"],
        ["UX", "User Experience"],
        ["VM", "Virtual Memory"],
        ["W3C", "World Wide Web Consortium"],
        ["XSS", "Cross-Site Scripting"]
    ]
    add_styled_table(doc, abb_headers, abb_data, col_widths=[1.8, 4.6])
