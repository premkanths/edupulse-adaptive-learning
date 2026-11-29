import os
import shutil
import csv
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle

demo_dirs = [
    r"C:\Users\pream\.gemini\antigravity\scratch\edupulse\demo_presentation_files",
    r"C:\Users\pream\.gemini\antigravity\scratch\edupulse\frontend\public\demo_files"
]

for d in demo_dirs:
    os.makedirs(d, exist_ok=True)

styles = getSampleStyleSheet()

header_style = ParagraphStyle(
    'DocHeader',
    parent=styles['Normal'],
    fontName='Helvetica-Bold',
    fontSize=13,
    leading=16,
    textColor=colors.HexColor('#0F172A'),
    alignment=1,
    spaceAfter=3
)
subhead_style = ParagraphStyle(
    'SubHeader',
    parent=styles['Normal'],
    fontName='Helvetica',
    fontSize=9,
    leading=12,
    textColor=colors.HexColor('#475569'),
    alignment=1,
    spaceAfter=8
)
tbl_header_style = ParagraphStyle(
    'TblHead',
    parent=styles['Normal'],
    fontName='Helvetica-Bold',
    fontSize=8,
    leading=10,
    textColor=colors.white
)
cell_bold = ParagraphStyle(
    'CellB',
    parent=styles['Normal'],
    fontName='Helvetica-Bold',
    fontSize=8,
    leading=10,
    textColor=colors.HexColor('#0F172A')
)
cell_style = ParagraphStyle(
    'Cell',
    parent=styles['Normal'],
    fontName='Helvetica',
    fontSize=8,
    leading=10,
    textColor=colors.HexColor('#1E293B')
)
cell_red = ParagraphStyle(
    'CellR',
    parent=styles['Normal'],
    fontName='Helvetica-Bold',
    fontSize=8,
    leading=10,
    textColor=colors.HexColor('#B91C1C')
)

# ----------------------------------------------------------------------
# 1. OS Course Material PDF: OS_Module4_Process_Scheduling_and_Deadlocks.pdf
# ----------------------------------------------------------------------
def build_os_material(target_dir):
    pdf_path = os.path.join(target_dir, "OS_Module4_Process_Scheduling_and_Deadlocks.pdf")
    doc = SimpleDocTemplate(pdf_path, pagesize=letter, rightMargin=36, leftMargin=36, topMargin=36, bottomMargin=36)
    story = []
    story.append(Paragraph("PRESIDENCY UNIVERSITY - BENGALURU", header_style))
    story.append(Paragraph("School of Computer Science & Engineering | Academic Year 2025-2026", subhead_style))
    story.append(Paragraph("COURSE STUDY MATERIAL: OPERATING SYSTEMS (CS304)", header_style))
    story.append(Paragraph("Module 4: CPU Scheduling Algorithms & Deadlock Avoidance", subhead_style))
    story.append(HRFlowable(width="100%", thickness=1.5, color=colors.HexColor('#1E3A8A'), spaceAfter=8))

    content = [
        "<b>1. CPU Scheduling Fundamentals:</b><br/>CPU scheduling is the basis of multiprogrammed operating systems. By switching the CPU among processes, the OS achieves maximum CPU utilization and system throughput. Key scheduling metrics include CPU utilization, throughput, turnaround time, waiting time, and response time.",
        "<b>2. Preemptive vs Non-Preemptive Scheduling:</b><br/>Under non-preemptive scheduling, once the CPU has been allocated to a process, the process keeps the CPU until it releases it, either by terminating or by switching to the waiting state. Preemptive scheduling incurs context-switch overhead but prevents CPU starvation.",
        "<b>3. Round Robin (RR) and Quantum Sizing:</b><br/>Round Robin is designed especially for time-sharing systems. A small unit of time called a time quantum (typically 10-100 ms) is defined. The ready queue is treated as a circular FIFO queue. If the quantum is too small, excessive context switching degrades CPU efficiency. If too large, RR behaves like FCFS.",
        "<b>4. Deadlock Characterization (Coffman Conditions):</b><br/>A deadlock state occurs if and only if all four conditions hold simultaneously:<br/>1. Mutual Exclusion<br/>2. Hold and Wait<br/>3. No Preemption<br/>4. Circular Wait",
        "<b>5. Banker's Algorithm for Deadlock Avoidance:</b><br/>Dijkstra's Banker's Algorithm tests for safety by simulating the allocation for predetermined maximum possible amounts of all resources, and then makes an 's-state' check to test for possible activities, before deciding whether allocation should be allowed to continue."
    ]
    for c in content:
        story.append(Paragraph(c, cell_style))
        story.append(Spacer(1, 6))

    doc.build(story)

# ----------------------------------------------------------------------
# 2. Evaluated Exam Paper: Evaluated_Answer_Paper_AnanyaPatel_DBMS.pdf
# ----------------------------------------------------------------------
def build_ananya_dbms_paper(target_dir):
    pdf_path = os.path.join(target_dir, "Evaluated_Answer_Paper_AnanyaPatel_DBMS.pdf")
    doc = SimpleDocTemplate(pdf_path, pagesize=letter, rightMargin=36, leftMargin=36, topMargin=36, bottomMargin=36)
    story = []
    story.append(Paragraph("PRESIDENCY UNIVERSITY - BENGALURU", header_style))
    story.append(Paragraph("School of Computer Science & Engineering | Academic Year 2025-2026", subhead_style))
    story.append(Paragraph("OFFICIAL EVALUATED MIDTERM ANSWER SCRIPT & QUESTION-LEVEL DIAGNOSIS", header_style))
    story.append(HRFlowable(width="100%", thickness=1.5, color=colors.HexColor('#1E3A8A'), spaceAfter=8))

    meta = [
        [Paragraph("<b>Student Name:</b> Ananya Patel", cell_style), Paragraph("<b>Student Email:</b> student2@edupulse.local", cell_style)],
        [Paragraph("<b>Course Subject:</b> Database Management Systems", cell_style), Paragraph("<b>Class Section:</b> CS Year 3 - Section A", cell_style)],
        [Paragraph("<b>Faculty Evaluator:</b> Prof. Alan Turing", cell_style), Paragraph("<b>Total Score:</b> <font color='#B91C1C'><b>38.0 / 50.0 (76.0% - Grade B)</b></font>", cell_style)]
    ]
    t_meta = Table(meta, colWidths=[265, 265])
    t_meta.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor('#F8FAFC')),
        ('BOX', (0,0), (-1,-1), 0.5, colors.HexColor('#CBD5E1')),
        ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
        ('BOTTOMPADDING', (0,0), (-1,-1), 4),
        ('TOPPADDING', (0,0), (-1,-1), 4),
    ]))
    story.append(t_meta)
    story.append(Spacer(1, 8))

    q_rows = [
        [
            Paragraph("Q#", tbl_header_style),
            Paragraph("Assessed Topic & Problem Statement", tbl_header_style),
            Paragraph("Max", tbl_header_style),
            Paragraph("Awarded", tbl_header_style),
            Paragraph("Deductions & Evaluator Misconception Notes", tbl_header_style)
        ],
        [
            Paragraph("Q1", cell_bold),
            Paragraph("ER Modeling & Relational Schema Mapping", cell_style),
            Paragraph("10.0", cell_style),
            Paragraph("10.0", cell_style),
            Paragraph("Full marks: Proper primary key constraints and foreign key mappings.", cell_style)
        ],
        [
            Paragraph("Q2", cell_bold),
            Paragraph("BCNF vs 3NF Decomposition & Dependency Preservation", cell_style),
            Paragraph("10.0", cell_red),
            Paragraph("6.0", cell_red),
            Paragraph("<b>Deduction (-4.0):</b> Decomposition achieved BCNF but failed dependency preservation check. <i>[Misconception: Functional Dependency Closure]</i>", cell_style)
        ],
        [
            Paragraph("Q3", cell_bold),
            Paragraph("B+ Tree Internal Node Splitting & Fanout Calculation", cell_style),
            Paragraph("10.0", cell_red),
            Paragraph("5.0", cell_red),
            Paragraph("<b>Deduction (-5.0):</b> Pushed key up with pointer duplicate instead of copy-up at leaf level. <i>[Misconception: B+ Tree Structural Splitting]</i>", cell_style)
        ],
        [
            Paragraph("Q4", cell_bold),
            Paragraph("Two-Phase Locking (2PL) Serializability Verification", cell_style),
            Paragraph("10.0", cell_red),
            Paragraph("7.0", cell_red),
            Paragraph("<b>Deduction (-3.0):</b> Permitted lock acquisition during shrinking phase violating strict 2PL rule.", cell_style)
        ],
        [
            Paragraph("Q5", cell_bold),
            Paragraph("ACID Transaction Isolation Levels (Dirty Read vs Phantom)", cell_style),
            Paragraph("10.0", cell_style),
            Paragraph("10.0", cell_style),
            Paragraph("Full marks: Comprehensive explanation of Read Committed vs Repeatable Read.", cell_style)
        ]
    ]
    t_q = Table(q_rows, colWidths=[25, 145, 35, 45, 280])
    t_q.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), colors.HexColor('#1E3A8A')),
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor('#CBD5E1')),
        ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.white, colors.HexColor('#F8FAFC')]),
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('TOPPADDING', (0,0), (-1,-1), 4),
        ('BOTTOMPADDING', (0,0), (-1,-1), 4),
    ]))
    story.append(t_q)
    story.append(Spacer(1, 8))

    remarks = [
        [Paragraph("<b>Faculty Diagnostic Assessment:</b><br/>"
                   "&bull; Good database design fundamentals.<br/>"
                   "&bull; Conceptual remediation required for <b>B+ Tree Splitting Algorithms</b> and <b>BCNF Lossless Dependency</b>.<br/>"
                   "&bull; Suggested Action: Review Module 3 indexing slides with Jarvis tutor.", cell_style)]
    ]
    t_rem = Table(remarks, colWidths=[530])
    t_rem.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor('#FEF3C7')),
        ('BOX', (0,0), (-1,-1), 1, colors.HexColor('#D97706')),
        ('TOPPADDING', (0,0), (-1,-1), 6),
        ('BOTTOMPADDING', (0,0), (-1,-1), 6),
    ]))
    story.append(t_rem)

    doc.build(story)

# ----------------------------------------------------------------------
# 3. Evaluated Exam Paper: Evaluated_Answer_Paper_RohanGupta_OS.pdf
# ----------------------------------------------------------------------
def build_rohan_os_paper(target_dir):
    pdf_path = os.path.join(target_dir, "Evaluated_Answer_Paper_RohanGupta_OS.pdf")
    doc = SimpleDocTemplate(pdf_path, pagesize=letter, rightMargin=36, leftMargin=36, topMargin=36, bottomMargin=36)
    story = []
    story.append(Paragraph("PRESIDENCY UNIVERSITY - BENGALURU", header_style))
    story.append(Paragraph("School of Computer Science & Engineering | Academic Year 2025-2026", subhead_style))
    story.append(Paragraph("OFFICIAL EVALUATED MIDTERM ANSWER SCRIPT & QUESTION-LEVEL DIAGNOSIS", header_style))
    story.append(HRFlowable(width="100%", thickness=1.5, color=colors.HexColor('#1E3A8A'), spaceAfter=8))

    meta = [
        [Paragraph("<b>Student Name:</b> Rohan Gupta", cell_style), Paragraph("<b>Student Email:</b> student3@edupulse.local", cell_style)],
        [Paragraph("<b>Course Subject:</b> Operating Systems", cell_style), Paragraph("<b>Class Section:</b> CS Year 3 - Section A", cell_style)],
        [Paragraph("<b>Faculty Evaluator:</b> Prof. Sarah Connor", cell_style), Paragraph("<b>Total Score:</b> <font color='#B91C1C'><b>31.0 / 50.0 (62.0% - Grade C)</b></font>", cell_style)]
    ]
    t_meta = Table(meta, colWidths=[265, 265])
    t_meta.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor('#F8FAFC')),
        ('BOX', (0,0), (-1,-1), 0.5, colors.HexColor('#CBD5E1')),
        ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
        ('BOTTOMPADDING', (0,0), (-1,-1), 4),
        ('TOPPADDING', (0,0), (-1,-1), 4),
    ]))
    story.append(t_meta)
    story.append(Spacer(1, 8))

    q_rows = [
        [
            Paragraph("Q#", tbl_header_style),
            Paragraph("Assessed Topic & Problem Statement", tbl_header_style),
            Paragraph("Max", tbl_header_style),
            Paragraph("Awarded", tbl_header_style),
            Paragraph("Deductions & Evaluator Misconception Notes", tbl_header_style)
        ],
        [
            Paragraph("Q1", cell_bold),
            Paragraph("Process State Transition Diagram & Context Switch", cell_style),
            Paragraph("10.0", cell_style),
            Paragraph("9.0", cell_style),
            Paragraph("Minor detail missed on PCB register swap.", cell_style)
        ],
        [
            Paragraph("Q2", cell_bold),
            Paragraph("Round Robin Scheduling Quantum Tradeoffs", cell_style),
            Paragraph("10.0", cell_red),
            Paragraph("4.0", cell_red),
            Paragraph("<b>Deduction (-6.0):</b> Inaccurate calculation of average waiting time; missed context switch penalty overhead. <i>[Misconception: Preemptive Scheduling Metrics]</i>", cell_style)
        ],
        [
            Paragraph("Q3", cell_bold),
            Paragraph("Banker's Deadlock Avoidance Safety State Calculation", cell_style),
            Paragraph("10.0", cell_red),
            Paragraph("4.0", cell_red),
            Paragraph("<b>Deduction (-6.0):</b> Incorrect Need matrix computation (Need = Max - Allocation). Declared unsafe state erroneously. <i>[Misconception: Matrix Arithmetic & Resource Vector]</i>", cell_style)
        ],
        [
            Paragraph("Q4", cell_bold),
            Paragraph("Dining Philosophers Semaphore Solution", cell_style),
            Paragraph("10.0", cell_red),
            Paragraph("6.0", cell_red),
            Paragraph("<b>Deduction (-4.0):</b> Symmetric pickup sequence leads to circular deadlock.", cell_style)
        ],
        [
            Paragraph("Q5", cell_bold),
            Paragraph("Virtual Memory Paging & TLB Hit Ratio", cell_style),
            Paragraph("10.0", cell_style),
            Paragraph("8.0", cell_style),
            Paragraph("Good effective memory access time formula application.", cell_style)
        ]
    ]
    t_q = Table(q_rows, colWidths=[25, 145, 35, 45, 280])
    t_q.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), colors.HexColor('#1E3A8A')),
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor('#CBD5E1')),
        ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.white, colors.HexColor('#F8FAFC')]),
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('TOPPADDING', (0,0), (-1,-1), 4),
        ('BOTTOMPADDING', (0,0), (-1,-1), 4),
    ]))
    story.append(t_q)
    story.append(Spacer(1, 8))

    remarks = [
        [Paragraph("<b>Faculty Diagnostic Assessment:</b><br/>"
                   "&bull; Critical misconception in <b>Banker's Algorithm Resource Matrices</b>.<br/>"
                   "&bull; High risk of failing final examination without intervention.<br/>"
                   "&bull; Dispatched remedial quiz on CPU Scheduling & Deadlocks.", cell_style)]
    ]
    t_rem = Table(remarks, colWidths=[530])
    t_rem.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor('#FEF3C7')),
        ('BOX', (0,0), (-1,-1), 1, colors.HexColor('#D97706')),
        ('TOPPADDING', (0,0), (-1,-1), 6),
        ('BOTTOMPADDING', (0,0), (-1,-1), 6),
    ]))
    story.append(t_rem)

    doc.build(story)

# ----------------------------------------------------------------------
# 4. Section A Marks CSV
# ----------------------------------------------------------------------
def build_section_a_marks(target_dir):
    marks_csv = os.path.join(target_dir, "Section_A_Midterm_Marks_Import.csv")
    marks_data = [
        ["student_email", "subject_name", "assessment_type", "marks_obtained", "max_marks", "semester", "academic_year"],
        ["student1@edupulse.local", "Data Structures & Algorithms", "MIDTERM", 45.0, 50.0, "Fall", "2025-2026"],
        ["student2@edupulse.local", "Database Management Systems", "MIDTERM", 38.0, 50.0, "Fall", "2025-2026"],
        ["student3@edupulse.local", "Operating Systems", "MIDTERM", 31.0, 50.0, "Fall", "2025-2026"],
        ["student4@edupulse.local", "Data Structures & Algorithms", "MIDTERM", 47.5, 50.0, "Fall", "2025-2026"],
        ["student5@edupulse.local", "Data Structures & Algorithms", "MIDTERM", 29.0, 50.0, "Fall", "2025-2026"],
    ]
    with open(marks_csv, "w", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        writer.writerows(marks_data)

# Run generation for both target directories
for target_dir in demo_dirs:
    build_os_material(target_dir)
    build_ananya_dbms_paper(target_dir)
    build_rohan_os_paper(target_dir)
    build_section_a_marks(target_dir)

print("Successfully generated all new demo assets!")
