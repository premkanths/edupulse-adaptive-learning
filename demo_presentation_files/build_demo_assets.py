import os
import csv
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle

demo_dir = r"C:\Users\pream\.gemini\antigravity\scratch\edupulse\demo_presentation_files"
os.makedirs(demo_dir, exist_ok=True)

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

# -------------------------------------------------------------
# 1. Evaluated Answer Paper PDF
# -------------------------------------------------------------
pdf_path = os.path.join(demo_dir, "Evaluated_Answer_Paper_AakashVarma_DSA.pdf")
doc = SimpleDocTemplate(pdf_path, pagesize=letter, rightMargin=36, leftMargin=36, topMargin=36, bottomMargin=36)
story = []

story.append(Paragraph("PRESIDENCY UNIVERSITY - BENGALURU", header_style))
story.append(Paragraph("School of Computer Science & Engineering | Academic Year 2025-2026", subhead_style))
story.append(Paragraph("OFFICIAL EVALUATED MIDTERM ANSWER SCRIPT & QUESTION-LEVEL DIAGNOSIS", header_style))
story.append(HRFlowable(width="100%", thickness=1.5, color=colors.HexColor('#1E3A8A'), spaceAfter=8))

meta_data = [
    [Paragraph("<b>Student Name:</b> Aakash Varma", cell_style), Paragraph("<b>Student Email:</b> student51@edupulse.local", cell_style)],
    [Paragraph("<b>Course Subject:</b> Data Structures & Algorithms", cell_style), Paragraph("<b>Class Section:</b> CS Year 4 - Section D (Live Demo)", cell_style)],
    [Paragraph("<b>Faculty Evaluator:</b> Prof. Maya Lin", cell_style), Paragraph("<b>Total Score:</b> <font color='#B91C1C'><b>34.0 / 50.0 (68.0% - Grade C+)</b></font>", cell_style)]
]
t_meta = Table(meta_data, colWidths=[265, 265])
t_meta.setStyle(TableStyle([
    ('BACKGROUND', (0,0), (-1,-1), colors.HexColor('#F8FAFC')),
    ('BOX', (0,0), (-1,-1), 0.5, colors.HexColor('#CBD5E1')),
    ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
    ('BOTTOMPADDING', (0,0), (-1,-1), 4),
    ('TOPPADDING', (0,0), (-1,-1), 4),
]))
story.append(t_meta)
story.append(Spacer(1, 8))

q_header = [
    Paragraph("Q#", tbl_header_style),
    Paragraph("Assessed Topic & Problem Statement", tbl_header_style),
    Paragraph("Max", tbl_header_style),
    Paragraph("Awarded", tbl_header_style),
    Paragraph("Deductions & Evaluator Misconception Notes", tbl_header_style)
]

q_rows = [
    q_header,
    [
        Paragraph("Q1", cell_bold),
        Paragraph("Binary Tree In-Order & Pre-Order Traversals", cell_style),
        Paragraph("10.0", cell_style),
        Paragraph("10.0", cell_style),
        Paragraph("Full marks: Accurate iterative and recursive traversal implementation with stack.", cell_style)
    ],
    [
        Paragraph("Q2", cell_bold),
        Paragraph("Binary Search Tree Deletion (Two Children)", cell_style),
        Paragraph("10.0", cell_red),
        Paragraph("4.0", cell_red),
        Paragraph("<b>Deduction (-6.0):</b> Failed to locate in-order successor. Direct pointer rewiring caused memory leak and lost right subtree. <i>[Misconception: Procedural / Node Pointer Swap Logic]</i>", cell_style)
    ],
    [
        Paragraph("Q3", cell_bold),
        Paragraph("Self-Balancing AVL Trees: Left-Right (LR) Rotation", cell_style),
        Paragraph("10.0", cell_red),
        Paragraph("5.0", cell_red),
        Paragraph("<b>Deduction (-5.0):</b> Performed single Right rotation instead of Left-Right double rotation upon detecting balance factor +2. <i>[Misconception: Conceptual Imbalance Resolution]</i>", cell_style)
    ],
    [
        Paragraph("Q4", cell_bold),
        Paragraph("Recursive Tree Height & Depth Invariants", cell_style),
        Paragraph("10.0", cell_red),
        Paragraph("7.0", cell_red),
        Paragraph("<b>Deduction (-3.0):</b> Omitted terminating null-pointer guard condition in recursive step; runtime stack overflow on degenerate trees. <i>[Misconception: Edge Case Handling]</i>", cell_style)
    ],
    [
        Paragraph("Q5", cell_bold),
        Paragraph("Hash Table Collision Resolution with Quadratic Probing", cell_style),
        Paragraph("10.0", cell_style),
        Paragraph("8.0", cell_style),
        Paragraph("<b>Deduction (-2.0):</b> Minor arithmetic offset error in step probing index calculation.", cell_style)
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
    [Paragraph("<b>Faculty Diagnostic Assessment & Mandatory Remediation:</b><br/>"
               "&bull; Demonstrates strong comprehension of basic traversal mechanics.<br/>"
               "&bull; Critical cognitive deficits diagnosed in <b>Binary Search Tree Node Deletion</b> and <b>AVL Rotation Sequences</b>.<br/>"
               "&bull; Latent mastery penalty applied (-0.30 mastery). Student must review Module 2 notes and complete targeted adaptive MCQ practice.", cell_style)]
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
print("Built Evaluated_Answer_Paper_AakashVarma_DSA.pdf successfully")

# -------------------------------------------------------------
# 2. Text versions of the files (for easy review & text upload)
# -------------------------------------------------------------
with open(os.path.join(demo_dir, "DSA_Module2_Binary_Search_Trees.txt"), "w", encoding="utf-8") as f:
    f.write("""Presidency School of Computer Science & Engineering
Course Material: Data Structures & Algorithms (CS301)
Module 2: Binary Search Trees, Self-Balancing Trees & Recursion Mechanics

1. Introduction and Binary Search Tree Property
A Binary Search Tree (BST) is a hierarchical node-based binary tree data structure with the following key invariant:
For any node X, all keys in its left subtree are strictly smaller than key(X), and all keys in its right subtree are strictly greater than key(X). This ordering property allows efficient average-case search, insertion, and deletion operations in O(log n) time.

2. Recursive Search and Insertion Mechanics
Searching in a BST is governed by recursive comparison:
- If target < root.key, branch into left subtree.
- If target > root.key, branch into right subtree.
- Otherwise, target key is found.
A common conceptual flaw is omitting the base-case null check, leading to null-pointer dereferences or infinite recursion when the key does not exist.

Recursive Insertion Invariant:
Node insert(Node root, int key) {
    if (root == null) return new Node(key);
    if (key < root.key) root.left = insert(root.left, key);
    else if (key > root.key) root.right = insert(root.right, key);
    return root;
}

3. Node Deletion with Two Children (In-Order Successor)
Deletion in a BST involves three distinct structural scenarios:
- Case A (Leaf Node): Simply remove the pointer reference from its parent node.
- Case B (Single Child): Bypass the deleted node by directly linking its parent to its child.
- Case C (Two Children): Locate the in-order successor (the minimum key in the right subtree) or in-order predecessor (the maximum key in the left subtree). Copy its value to the current node, then recursively delete the in-order successor from the right subtree.

4. Self-Balancing AVL Trees and Rotations
An AVL tree maintains height balance such that |height(left) - height(right)| <= 1 for every node.
When an insertion violates balance (balance factor > +1 or < -1), four rotation operations restore equilibrium:
1. Left-Left (LL): Single Right Rotation on root.
2. Right-Right (RR): Single Left Rotation on root.
3. Left-Right (LR): Double rotation - Left rotation on left child, followed by Right rotation on root.
4. Right-Left (RL): Double rotation - Right rotation on right child, followed by Left rotation on root.
""")

with open(os.path.join(demo_dir, "DBMS_Module3_Indexing_and_B_Trees.txt"), "w", encoding="utf-8") as f:
    f.write("""Presidency School of Computer Science & Engineering
Course Material: Database Management Systems (CS302)
Module 3: Database Indexing, B-Trees & Query Optimization

1. Overview of Database Indexing
An index is an auxiliary data structure designed to optimize search operations in data files by avoiding exhaustive linear table scans.
- Dense Index: Contains an index record for every single search key value in the table.
- Sparse Index: Contains index records for only some data values (typically one entry per disk block anchor).

2. B-Tree vs. B+ Tree Architectural Invariants
B-Trees and B+ Trees are self-balancing multiway search trees optimized for secondary storage systems that read and write data in blocks:
- B-Tree: Internal nodes store both routing search keys and record pointers. This shortens path length for frequent queries but reduces internal node fanout.
- B+ Tree: Internal nodes store exclusively routing keys and child page pointers, maximizing fanout. All actual data pointers or tuples are stored in leaf nodes, which are sequentially linked via a doubly-linked list. This architecture makes B+ Trees exceptionally well-suited for range scans (BETWEEN x AND y).

3. B+ Tree Node Splitting and Merge Rules
For a B+ Tree of order m: every node except the root has at least ceil(m/2) pointers.
When an insertion causes an overflow (> m-1 keys), the node splits into two halves, and the median key is copied (for leaf split) or pushed up (for internal node split) into the parent node.

4. Clustered vs. Secondary Indexes in MySQL InnoDB
MySQL InnoDB tables are organized as Clustered B+ Tree indexes ordered by the Primary Key. Secondary indexes store the secondary key alongside the primary key value. Therefore, a secondary index lookup performs two traversals unless covered by a Covering Index.
""")

with open(os.path.join(demo_dir, "Evaluated_Answer_Paper_AakashVarma_DSA.txt"), "w", encoding="utf-8") as f:
    f.write("""PRESIDENCY UNIVERSITY - BENGALURU
School of Computer Science & Engineering | Academic Year 2025-2026
OFFICIAL EVALUATED MIDTERM ANSWER SCRIPT & QUESTION-LEVEL DIAGNOSIS

Student Name: Aakash Varma
Student Email: student51@edupulse.local
Course Subject: Data Structures & Algorithms
Class Section: CS Year 4 - Section D (Live Demo)
Faculty Evaluator: Prof. Maya Lin
Total Score: 34.0 / 50.0 (68.0% - Grade C+)

QUESTION-BY-QUESTION EVALUATION AND DEDUCTION NOTES:

Q1: Binary Tree In-Order & Pre-Order Traversals
Max Marks: 10.0 | Marks Awarded: 10.0
Evaluation: Full marks. Student accurately demonstrated both iterative (using stack) and recursive traversal routines.

Q2: Binary Search Tree Deletion (Case: Two Children)
Max Marks: 10.0 | Marks Awarded: 4.0
Deduction: -6.0 marks
Faculty Feedback: Failed to locate in-order successor. Directly rewired left child pointer to right child node, severing the entire right subtree and causing a fatal memory leak.
Misconception Tag: PROCEDURAL_LOGIC (Tree pointer manipulation)

Q3: Self-Balancing AVL Trees: Left-Right (LR) Double Rotation
Max Marks: 10.0 | Marks Awarded: 5.0
Deduction: -5.0 marks
Faculty Feedback: When balance factor was +2 with a right-heavy left child, performed a single Right rotation instead of the necessary Left-Right double rotation sequence.
Misconception Tag: CONCEPTUAL (AVL balance factor restoration)

Q4: Recursive Tree Height & Depth Invariants
Max Marks: 10.0 | Marks Awarded: 7.0
Deduction: -3.0 marks
Faculty Feedback: Omitted terminating null-pointer guard condition in recursive height function; triggers runtime stack overflow on degenerate trees.
Misconception Tag: EDGE_CASE_SYNTACTIC

Q5: Hash Table Collision Resolution with Quadratic Probing
Max Marks: 10.0 | Marks Awarded: 8.0
Deduction: -2.0 marks
Faculty Feedback: Minor arithmetic error in step probing index computation formula.

FACULTY DIAGNOSTIC ASSESSMENT & MANDATORY REMEDIATION:
- Demonstrates strong comprehension of basic traversal mechanics.
- Critical cognitive deficits diagnosed in Binary Search Tree Node Deletion and AVL Rotation Sequences.
- Latent mastery penalty applied (-0.30 mastery). Student must review Module 2 notes and complete targeted adaptive MCQ practice.
""")

# -------------------------------------------------------------
# 3. Academic Records CSV (Section_D_Marks_Import.csv)
# -------------------------------------------------------------
marks_csv = os.path.join(demo_dir, "Section_D_Marks_Import.csv")
marks_data = [
    ["student_email", "subject_name", "assessment_type", "marks_obtained", "max_marks", "semester", "academic_year"],
    ["student51@edupulse.local", "Data Structures & Algorithms", "MIDTERM", 44.5, 50.0, "Fall", "2025-2026"],
    ["student52@edupulse.local", "Data Structures & Algorithms", "MIDTERM", 41.0, 50.0, "Fall", "2025-2026"],
    ["student53@edupulse.local", "Data Structures & Algorithms", "MIDTERM", 38.5, 50.0, "Fall", "2025-2026"],
    ["student54@edupulse.local", "Data Structures & Algorithms", "MIDTERM", 46.0, 50.0, "Fall", "2025-2026"],
    ["student55@edupulse.local", "Data Structures & Algorithms", "MIDTERM", 48.0, 50.0, "Fall", "2025-2026"],
    ["student56@edupulse.local", "Data Structures & Algorithms", "MIDTERM", 35.0, 50.0, "Fall", "2025-2026"],
    ["student57@edupulse.local", "Data Structures & Algorithms", "MIDTERM", 43.0, 50.0, "Fall", "2025-2026"],
    ["student58@edupulse.local", "Data Structures & Algorithms", "MIDTERM", 39.5, 50.0, "Fall", "2025-2026"],
    ["student59@edupulse.local", "Data Structures & Algorithms", "MIDTERM", 47.0, 50.0, "Fall", "2025-2026"],
    ["student60@edupulse.local", "Data Structures & Algorithms", "MIDTERM", 42.0, 50.0, "Fall", "2025-2026"]
]
with open(marks_csv, "w", newline="", encoding="utf-8") as f:
    writer = csv.writer(f)
    writer.writerows(marks_data)
print("Built Section_D_Marks_Import.csv")

# -------------------------------------------------------------
# 4. Attendance Records CSV (Section_D_Attendance_Import.csv)
# -------------------------------------------------------------
att_csv = os.path.join(demo_dir, "Section_D_Attendance_Import.csv")
att_data = [
    ["student_email", "subject_name", "attendance_date", "status"],
    ["student51@edupulse.local", "Data Structures & Algorithms", "2026-10-24", "PRESENT"],
    ["student52@edupulse.local", "Data Structures & Algorithms", "2026-10-24", "PRESENT"],
    ["student53@edupulse.local", "Data Structures & Algorithms", "2026-10-24", "ABSENT"],
    ["student54@edupulse.local", "Data Structures & Algorithms", "2026-10-24", "PRESENT"],
    ["student55@edupulse.local", "Data Structures & Algorithms", "2026-10-24", "PRESENT"],
    ["student56@edupulse.local", "Data Structures & Algorithms", "2026-10-24", "PRESENT"],
    ["student57@edupulse.local", "Data Structures & Algorithms", "2026-10-24", "PRESENT"],
    ["student58@edupulse.local", "Data Structures & Algorithms", "2026-10-24", "ABSENT"],
    ["student59@edupulse.local", "Data Structures & Algorithms", "2026-10-24", "PRESENT"],
    ["student60@edupulse.local", "Data Structures & Algorithms", "2026-10-24", "PRESENT"]
]
with open(att_csv, "w", newline="", encoding="utf-8") as f:
    writer = csv.writer(f)
    writer.writerows(att_data)
print("Built Section_D_Attendance_Import.csv")
