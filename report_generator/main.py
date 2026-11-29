# -*- coding: utf-8 -*-
"""
Main Orchestrator for EduPulse Academic Project Report Generator
Presidency University School of Computer Science & Engineering
Target: ~65-page comprehensive academic project report in Word (.docx)
"""

import os
import sys
import shutil
import docx

from report_generator.common import setup_document_styles
from report_generator.front_matter import build_front_matter
from report_generator.chapters_1_3 import build_chapters_1_to_3
from report_generator.chapters_4_5 import build_chapters_4_to_5
from report_generator.chapters_6_7 import build_chapters_6_to_7
from report_generator.chapters_8_10 import build_chapters_8_to_10
from report_generator.back_matter import build_back_matter

def generate_report():
    print("=" * 70)
    print("Initializing EduPulse Academic Project Report Generator...")
    print("Institution: Presidency University, Bengaluru")
    print("Department : Computer Science & Engineering")
    print("Project    : EduPulse - Adaptive Learning & Analytics Platform")
    print("=" * 70)

    doc = docx.Document()
    setup_document_styles(doc)

    print("[1/6] Building Front Matter (Cover, Certificates, TOC, Lists)...")
    build_front_matter(doc)

    print("[2/6] Building Chapters 1 - 3 (Introduction, Lit Review, Gaps)...")
    build_chapters_1_to_3(doc)

    print("[3/6] Building Chapters 4 - 5 (Methodology, Objectives)...")
    build_chapters_4_to_5(doc)

    print("[4/6] Building Chapters 6 - 7 (System Design, Math, Timeline)...")
    build_chapters_6_to_7(doc)

    print("[5/6] Building Chapters 8 - 10 (Outcomes, Results, Conclusion)...")
    build_chapters_8_to_10(doc)

    print("[6/6] Building Back Matter (References, Appendices A-C)...")
    build_back_matter(doc)

    output_filename = "EduPulse_Project_Report_Final.docx"
    output_path = os.path.abspath(output_filename)
    print(f"Saving compiled document to: {output_path}...")
    doc.save(output_path)

    # Destination in Artifact Directory
    artifact_dir = r"C:\Users\pream\.gemini\antigravity\brain\60c3d626-975a-4ee8-96e7-70da7bb3d162"
    if os.path.exists(artifact_dir):
        dest_path = os.path.join(artifact_dir, output_filename)
        print(f"Copying to artifact directory: {dest_path}...")
        shutil.copy2(output_path, dest_path)
    else:
        print(f"Artifact directory {artifact_dir} not found; skipping copy.")

    # Compute Statistics
    file_size_kb = os.path.getsize(output_path) / 1024
    total_paragraphs = len(doc.paragraphs)
    total_tables = len(doc.tables)
    
    # Calculate word count
    total_words = sum(len(p.text.split()) for p in doc.paragraphs)
    for t in doc.tables:
        for row in t.rows:
            for cell in row.cells:
                total_words += sum(len(p.text.split()) for p in cell.paragraphs)

    print("=" * 70)
    print("Report Generation Completed Successfully!")
    print(f"  - Output File      : {output_path}")
    print(f"  - File Size        : {file_size_kb:.2f} KB")
    print(f"  - Total Paragraphs : {total_paragraphs}")
    print(f"  - Total Tables     : {total_tables}")
    print(f"  - Total Word Count : {total_words:,} words")
    print("=" * 70)

if __name__ == "__main__":
    generate_report()
