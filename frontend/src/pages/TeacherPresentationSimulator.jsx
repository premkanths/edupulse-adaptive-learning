import React, { useState, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import {
  FileCheck,
  Award,
  AlertTriangle,
  CheckCircle2,
  Bot,
  ArrowRight,
  Sparkles,
  Download,
  ChevronDown,
  ChevronUp,
  User,
  Clock,
  Layers,
  X,
  Upload,
  RefreshCw,
  Camera,
  FileText,
  KeyRound,
  Eye,
  FileCheck2,
  ListCollapse,
  ListOrdered,
  FolderOpen,
  Play,
  Globe,
  Search,
  ExternalLink,
  PenTool,
  Image as ImageIcon
} from 'lucide-react';

// ============================================================================
// DOWNLOADABLE REALISTIC HUMAN-HANDWRITTEN EXAM PAPER PNG GENERATOR (CANVAS)
// ============================================================================
function wrapCanvasText(ctx, text, maxWidth) {
  const words = String(text || '').split(' ');
  const lines = [];
  let line = '';
  for (let i = 0; i < words.length; i++) {
    const test = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = words[i];
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function downloadHandwrittenSheetPng(student, showGrades = false) {
  if (!student) return;
  const width = 1080;
  const lineH = 34;
  const startY = 175;
  const leftMarginX = 112;
  const textMaxW = width - leftMarginX - 95;

  // Estimate height cleanly
  const tempCanvas = document.createElement('canvas');
  const tCtx = tempCanvas.getContext('2d');
  tCtx.font = "600 24px 'Caveat', 'Kalam', cursive";
  let neededLines = 4;
  student.questions.forEach((q) => {
    neededLines += 2;
    neededLines += wrapCanvasText(tCtx, q.studentAnswer, textMaxW).length;
    neededLines += showGrades ? 2 : 1;
  });

  const height = Math.max(1280, startY + neededLines * lineH + 90);
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  // Warm notebook paper background
  ctx.fillStyle = '#fffdf5';
  ctx.fillRect(0, 0, width, height);

  // Horizontal ruled blue notebook lines
  ctx.strokeStyle = '#cfe0f5';
  ctx.lineWidth = 1;
  for (let y = startY - 24; y < height - 30; y += lineH) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  // Double red vertical margin lines
  ctx.strokeStyle = '#e11d48';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(92, 0);
  ctx.lineTo(92, height);
  ctx.stroke();
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.moveTo(98, 0);
  ctx.lineTo(98, height);
  ctx.stroke();

  // Binder punch holes
  [220, Math.round(height * 0.5), height - 220].forEach((hy) => {
    ctx.fillStyle = '#e2e8f0';
    ctx.beginPath();
    ctx.arc(46, hy, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#cbd5e1';
    ctx.stroke();
  });

  // Exam Sheet Top Header Box
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(114, 24, width - 150, 114);
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 20px sans-serif';
  ctx.fillText(`EDUPULSE EXAM ANSWER BOOKLET — ${student.subject.toUpperCase()} (${student.subjectCode})`, 132, 54);
  ctx.font = '15px sans-serif';
  ctx.fillStyle = '#475569';
  ctx.fillText(`Exam: ${student.examTitle}   |   Evaluator: ${student.evaluatorName}`, 132, 80);

  // Handwritten Name + Roll No in blue ballpoint pen
  ctx.fillStyle = '#1e3a8a';
  ctx.font = "700 26px 'Caveat', 'Kalam', cursive";
  ctx.fillText(`Name: ${student.studentName}      Roll No: ${student.rollNo}`, 132, 118);

  // Red-ink teacher total score circle at top-right ONLY after evaluation
  if (showGrades) {
    ctx.save();
    ctx.translate(width - 125, 82);
    ctx.rotate(-0.08);
    ctx.strokeStyle = '#dc2626';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(0, 0, 58, 34, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#dc2626';
    ctx.font = "700 28px 'Caveat', cursive";
    ctx.textAlign = 'center';
    ctx.fillText(`${student.totalScore} / ${student.maxScore}`, 0, 9);
    ctx.restore();
  }

  // Write each question & student's blue handwritten response on ruled lines
  let y = startY;
  student.questions.forEach((q) => {
    ctx.fillStyle = '#dc2626';
    ctx.font = "700 22px 'Caveat', cursive";
    ctx.fillText(q.qNo, 28, y);

    ctx.fillStyle = '#334155';
    ctx.font = 'bold 14px sans-serif';
    const qShort = q.questionText.length > 96 ? `${q.questionText.slice(0, 93)}...` : q.questionText;
    ctx.fillText(`Q: ${qShort}`, leftMarginX, y - 4);
    y += lineH;

    // Student handwritten answer in blue ink
    ctx.fillStyle = '#1d4ed8';
    ctx.font = "600 25px 'Caveat', 'Kalam', cursive";
    const ansLines = wrapCanvasText(ctx, `Ans: ${q.studentAnswer}`, textMaxW - 55);
    ansLines.forEach((ln) => {
      ctx.fillText(ln, leftMarginX + 6, y);
      y += lineH;
    });

    if (showGrades) {
      ctx.fillStyle = q.deductedMarks === 0 ? '#15803d' : '#dc2626';
      ctx.font = "700 23px 'Caveat', cursive";
      const markNote =
        q.deductedMarks === 0
          ? `[✓ ${q.awardedMarks}/${q.maxMarks} — Good!]`
          : `[${q.awardedMarks}/${q.maxMarks} — ${q.deductionDetails}]`;
      const noteLines = wrapCanvasText(ctx, markNote, textMaxW - 20);
      noteLines.forEach((nl) => {
        ctx.fillText(nl, leftMarginX + 12, y);
        y += lineH;
      });
    }

    y += Math.round(lineH * 0.5);
  });

  const link = document.createElement('a');
  link.download = `${student.studentName.replace(/\s+/g, '_')}_${student.subjectCode}_${showGrades ? 'Graded' : 'Unchecked'}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

// ============================================================================
// 4 SUBJECTS: SUPER SIMPLE QUESTIONS & ANSWERS (50 MARKS EACH)
// ============================================================================
const SUBJECT_PAPERS = {
  os: {
    id: 'os',
    subject: 'Operating Systems',
    subjectCode: 'CS501',
    examTitle: 'Simple Concept Test 2026',
    evaluatorName: 'Prof. Ada Lovelace',
    maxScore: 50,
    passingScore: 20,
    rubricOverview:
      'Simple grading on clear everyday concepts: what an OS does, Round Robin turns, Deadlock, RAM vs Hard Disk, and Virtual Memory.',
    sampleFileName: 'OS_CS501_Simple_10_Answer_Sheets.pdf',
    defaultPdfUrl: '/demo_files/Evaluated_Answer_Paper_RohanGupta_OS.pdf',
    webSearchQuery: 'operating systems handwritten exam answer sheet sample',
    questions: [
      {
        qNo: 'Q1',
        topic: 'What is an OS & 5 States',
        maxMarks: 10,
        questionText: 'What does an Operating System do, and what are the 5 states of a running program?',
        correctAnswer: 'An OS connects users to hardware and manages memory/CPU. The 5 states are: New, Ready, Running, Waiting, and Finished.',
        rubricPoints: ['Explains OS role clearly (5 pts)', 'Names all 5 states (5 pts)'],
        strongAns: 'An OS is the main software between us and computer hardware. A program moves through 5 simple steps: New, Ready, Running, Waiting (for input/files), and Finished.',
        midAns: 'An OS helps open apps on hardware. The 4 steps are New, Ready, Running, and Finished.',
        midReason: '-3 marks: Missed the "Waiting" state when a program pauses for input or disk.',
        weakAns: 'An Operating System is just a folder where we save photos and songs.',
        weakReason: '-6 marks: Did not explain hardware control or name any of the 5 program states.'
      },
      {
        qNo: 'Q2',
        topic: 'Round Robin Turn-Taking',
        maxMarks: 10,
        questionText: 'How does Round Robin CPU scheduling share time fairly between 3 apps?',
        correctAnswer: 'Each app gets an equal small time slice (for example 2 ms) in a circle. After its turn, it goes to the back of the line.',
        rubricPoints: ['Equal small time slice idea (5 pts)', 'Queue rotation so none waits forever (5 pts)'],
        strongAns: 'Round Robin gives every waiting app an equal short turn (like 2ms). When time ends, it pauses the app and moves it to the back of the queue so all apps feel fast.',
        midAns: 'Round Robin runs the first app completely until it ends, and only then starts the second app.',
        midReason: '-3 marks: That is First-Come First-Served; Round Robin takes small equal turns.',
        weakAns: 'Round Robin deletes the slowest app so the fast app finishes quickly.',
        weakReason: '-7 marks: Wrong — Round Robin never deletes apps; it shares CPU turns fairly.'
      },
      {
        qNo: 'Q3',
        topic: 'Deadlock (Traffic Jam)',
        maxMarks: 10,
        questionText: 'What is a Deadlock? Explain with one easy real-life example.',
        correctAnswer: 'Deadlock happens when two programs wait for each other forever. Example: Two cars facing each other on a narrow bridge and neither moves back.',
        rubricPoints: ['Mutual waiting meaning (5 pts)', 'Clear everyday example (5 pts)'],
        strongAns: 'Deadlock is a freeze where App 1 holds File A and wants File B, while App 2 holds File B and wants File A. It is just like two cars stuck face-to-face on a one-lane bridge.',
        midAns: 'Deadlock means the laptop becomes slow when we open too many YouTube tabs.',
        midReason: '-3 marks: That is slow memory, not two programs blocking each other forever.',
        weakAns: 'Deadlock means entering a wrong phone PIN 3 times.',
        weakReason: '-8 marks: Confused a screen password lock with resource deadlock.'
      },
      {
        qNo: 'Q4',
        topic: 'RAM vs Hard Disk (SSD)',
        maxMarks: 10,
        questionText: 'Write two simple differences between RAM and Hard Disk (SSD).',
        correctAnswer: '1. RAM is fast temporary memory wiped when power turns off. 2. Hard Disk/SSD saves files safely forever even when switched off.',
        rubricPoints: ['Temporary vs permanent storage (5 pts)', 'Speed / purpose difference (5 pts)'],
        strongAns: 'RAM holds apps open right now and forgets everything when power shuts off. Hard Disk or SSD stores files, photos, and movies permanently even with power off.',
        midAns: 'RAM is small and Hard Disk is big, and both lose all data when power turns off.',
        midReason: '-3 marks: Hard Disk/SSD keeps your data safe after shutdown; only RAM gets wiped.',
        weakAns: 'RAM and Hard Disk are two names for the exact same part.',
        weakReason: '-6 marks: Did not separate temporary RAM from permanent disk storage.'
      },
      {
        qNo: 'Q5',
        topic: 'Virtual Memory',
        maxMarks: 10,
        questionText: 'Why does a computer use Virtual Memory when RAM becomes full?',
        correctAnswer: 'The OS borrows a small piece of free Hard Disk space to act like extra backup RAM so open apps do not crash.',
        rubricPoints: ['Uses disk as backup RAM (6 pts)', 'Stops out-of-memory crash (4 pts)'],
        strongAns: 'When RAM runs full, Virtual Memory borrows spare space on the Hard Disk to temporarily hold idle app parts, stopping apps from crashing.',
        midAns: 'Virtual Memory deletes old apps forever from RAM to free space.',
        midReason: '-2 marks: It does not delete them; it safely parks them on disk and brings them back.',
        weakAns: 'Virtual Memory means storing files online in Google Drive.',
        weakReason: '-8 marks: Confused cloud backup (Google Drive) with local disk Virtual Memory.'
      }
    ]
  },

  dbms: {
    id: 'dbms',
    subject: 'Database Management Systems',
    subjectCode: 'CS402',
    examTitle: 'Simple Concept Test 2026',
    evaluatorName: 'Prof. Alan Turing',
    maxScore: 50,
    passingScore: 20,
    rubricOverview:
      'Simple database basics: Primary Key, basic SQL SELECT/WHERE, why we split tables, Foreign Key links, and safe bank transactions.',
    sampleFileName: 'DBMS_CS402_Simple_10_Answer_Sheets.pdf',
    defaultPdfUrl: '/demo_files/Evaluated_Answer_Paper_AnanyaPatel_DBMS.pdf',
    webSearchQuery: 'dbms sql handwritten exam answer sheet sample',
    questions: [
      {
        qNo: 'Q1',
        topic: 'Primary Key',
        maxMarks: 10,
        questionText: 'What is a Primary Key in a table? Give one everyday example.',
        correctAnswer: 'A unique column that identifies each row with no repeats and no blanks. Example: Student Roll Number or Phone Number.',
        rubricPoints: ['Unique & not blank rule (6 pts)', 'Valid real example (4 pts)'],
        strongAns: 'A Primary Key is a unique ID column for every row — two people cannot share it and it cannot stay blank. Example: Student Roll_No.',
        midAns: 'A Primary Key identifies each row, for example Student First Name.',
        midReason: '-3 marks: Two students can have the same First Name, so Name is not unique.',
        weakAns: 'A Primary Key is the admin password used to unlock the database.',
        weakReason: '-7 marks: Confused a unique row ID column with a login password.'
      },
      {
        qNo: 'Q2',
        topic: 'Simple SQL SELECT',
        maxMarks: 10,
        questionText: 'Write a simple SQL query to show names of students who got more than 80 marks.',
        correctAnswer: 'SELECT name FROM students WHERE marks > 80;',
        rubricPoints: ['SELECT name FROM students (5 pts)', 'WHERE marks > 80 filter (5 pts)'],
        strongAns: 'SELECT name FROM students WHERE marks > 80;',
        midAns: 'SELECT name FROM students ORDER BY marks > 80;',
        midReason: '-2 marks: Used ORDER BY instead of WHERE to filter rows above 80.',
        weakAns: 'GET students IF marks = 80;',
        weakReason: '-7 marks: Not valid SQL — missing SELECT ... FROM ... WHERE marks > 80.'
      },
      {
        qNo: 'Q3',
        topic: 'Why Split Big Tables',
        maxMarks: 10,
        questionText: 'Why is it better to split one huge messy table into clean smaller tables (Normalization)?',
        correctAnswer: 'To stop repeating the same info again and again, save storage space, and avoid spelling/update mistakes.',
        rubricPoints: ['Removes repeated data (6 pts)', 'Prevents update mistakes (4 pts)'],
        strongAns: 'Splitting tables stops us from writing a teacher phone number 100 times for 100 students. Changing it once updates it everywhere cleanly.',
        midAns: 'We split tables just to make the database look bigger with extra columns.',
        midReason: '-2 marks: Splitting removes repeated data and clutter, not to make tables bigger.',
        weakAns: 'Normalization means deleting half the rows when the database is slow.',
        weakReason: '-6 marks: Normalization never deletes student records; it organizes columns cleanly.'
      },
      {
        qNo: 'Q4',
        topic: 'Foreign Key Link',
        maxMarks: 10,
        questionText: 'What is a Foreign Key and how does it connect two tables?',
        correctAnswer: 'A column in one table that matches the Primary Key of another table to connect related data safely.',
        rubricPoints: ['Matches another table Primary Key (6 pts)', 'Stops broken links (4 pts)'],
        strongAns: 'A Foreign Key is a link ID column. For instance, student_id in Marks points to id in Students so marks can never be entered for a fake student.',
        midAns: 'A Foreign Key copies the entire student table text inside the marks table.',
        midReason: '-3 marks: It only stores the small matching ID reference, not the whole table copy.',
        weakAns: 'A Foreign Key is used when a user translates English data to another language.',
        weakReason: '-7 marks: Foreign Key means cross-table reference key, nothing to do with languages.'
      },
      {
        qNo: 'Q5',
        topic: 'Safe Bank Transfer (ACID)',
        maxMarks: 10,
        questionText: 'If power cuts off halfway while sending Rs. 500 from A to B, what must the database do?',
        correctAnswer: 'Cancel (Rollback) the half-done transfer so A keeps Rs. 500 safely — either all steps finish together or none happen.',
        rubricPoints: ['Rollback on failure (6 pts)', 'All-or-nothing safety (4 pts)'],
        strongAns: 'Because of Transactions (Atomicity), if power cuts after taking Rs. 500 from A and before giving to B, the database cancels (rolls back) everything so no money disappears.',
        midAns: 'Keep Rs. 500 removed from A and ask the customer to write an email.',
        midReason: '-2 marks: A proper ACID database must automatically undo half-finished changes.',
        weakAns: 'Erase both bank accounts completely and restart from zero.',
        weakReason: '-6 marks: Missed Transaction Commit / Rollback concept.'
      }
    ]
  },

  dsa: {
    id: 'dsa',
    subject: 'Data Structures & Algorithms',
    subjectCode: 'CS301',
    examTitle: 'Simple Concept Test 2026',
    evaluatorName: 'Prof. Sarah Connor',
    maxScore: 50,
    passingScore: 20,
    rubricOverview:
      'Simple data structure ideas: Stack vs Queue everyday examples, Array vs Linked List, Binary Search phone book trick, Tree Root/Leaf, and Bubble Sort.',
    sampleFileName: 'DSA_CS301_Simple_10_Answer_Sheets.pdf',
    defaultPdfUrl: '/demo_files/Evaluated_Answer_Paper_AakashVarma_DSA.pdf',
    webSearchQuery: 'data structures handwritten exam answer sheet sample',
    questions: [
      {
        qNo: 'Q1',
        topic: 'Stack vs Queue',
        maxMarks: 10,
        questionText: 'What is the difference between a Stack and a Queue? Give one simple example of each.',
        correctAnswer: 'Stack is Last-In First-Out (pile of plates: top taken first). Queue is First-In First-Out (ticket line: first person served first).',
        rubricPoints: ['Stack LIFO + example (5 pts)', 'Queue FIFO + example (5 pts)'],
        strongAns: 'Stack is LIFO (last on, first off), like a pile of dinner plates. Queue is FIFO (first in, first out), like people standing in a bus ticket line.',
        midAns: 'Stack takes the top plate first, and Queue also serves the last person in line first.',
        midReason: '-3 marks: In a Queue, the FIRST person in line goes out first (FIFO), not the last person.',
        weakAns: 'Stack and Queue are tools used only to draw pie charts.',
        weakReason: '-7 marks: Missed LIFO vs FIFO order and real-life examples.'
      },
      {
        qNo: 'Q2',
        topic: 'Array vs Linked List',
        maxMarks: 10,
        questionText: 'How is a Linked List different from a normal Array?',
        correctAnswer: 'Arrays sit together side-by-side in memory (fast number lookup). Linked List boxes sit anywhere and hold an arrow/link pointing to the next box (easy insert/delete).',
        rubricPoints: ['Side-by-side vs pointer arrows (6 pts)', 'Fast lookup vs easy insert (4 pts)'],
        strongAns: 'An Array sits side-by-side like numbered movie seats so jumping to seat #4 is instant. A Linked List stores boxes anywhere connected by next-pointers, making adding items in the middle easy.',
        midAns: 'Arrays hold numbers only while Linked Lists hold English words only.',
        midReason: '-2 marks: Both can hold numbers or words; the real difference is fixed blocks vs next pointers.',
        weakAns: 'A Linked List is a clickable website link on Google.',
        weakReason: '-6 marks: Confused web hyperlinks with memory pointer nodes.'
      },
      {
        qNo: 'Q3',
        topic: 'Binary Search Trick',
        maxMarks: 10,
        questionText: 'Explain how Binary Search finds a name quickly inside an alphabetical phone book.',
        correctAnswer: 'Open right to the middle page. Check if the name is before or after, throw away the wrong half, and repeat on the remaining half.',
        rubricPoints: ['Start in middle of sorted list (5 pts)', 'Cut half each step (5 pts)'],
        strongAns: 'Open the middle page first. Since names are A-to-Z, if our name comes later we ignore the whole first half and open the middle of the second half — cutting work in half each check.',
        midAns: 'Check the middle page once, then read every single page from Page 1 one by one.',
        midReason: '-3 marks: Reading one by one is slow Linear Search; Binary Search keeps cutting in half.',
        weakAns: 'Flip to random pages with your eyes closed until you see the name.',
        weakReason: '-7 marks: Random guessing is not Binary Search.'
      },
      {
        qNo: 'Q4',
        topic: 'Tree Root & Leaf',
        maxMarks: 10,
        questionText: 'In a Binary Tree, what do the words "Root Node" and "Leaf Node" mean?',
        correctAnswer: 'Root Node is the single top starting node. Leaf Nodes are the bottom end nodes that have zero children.',
        rubricPoints: ['Root at top with no parent (5 pts)', 'Leaf at bottom with zero children (5 pts)'],
        strongAns: 'Root Node is the very top parent node where the tree begins. Leaf Nodes are the bottom end nodes that have no child nodes hanging under them.',
        midAns: 'Root is at the top and Leaf means any node sitting in the middle of the tree.',
        midReason: '-2 marks: Leaf nodes only sit at the ends with ZERO children, not middle nodes.',
        weakAns: 'A Binary Tree can have 10 branches on every node like an oak tree.',
        weakReason: '-6 marks: Binary tree nodes have at most 2 children, and missed Root/Leaf meaning.'
      },
      {
        qNo: 'Q5',
        topic: 'Why Sort & Bubble Sort',
        maxMarks: 10,
        questionText: 'Why do we sort data first, and how does Bubble Sort arrange numbers?',
        correctAnswer: 'Sorted lists let us search way faster. Bubble Sort checks two neighbor numbers at a time and swaps them if they are in the wrong order.',
        rubricPoints: ['Faster search after sorting (4 pts)', 'Neighbor compare & swap loop (6 pts)'],
        strongAns: 'Sorting arranges items in order so Binary Search works fast. Bubble Sort walks left-to-right comparing every pair of neighbors and swapping them until the largest number bubbles to the end.',
        midAns: 'Bubble Sort picks the middle item directly and never swaps neighbor numbers.',
        midReason: '-4 marks: Bubble Sort always compares and swaps adjacent pairs step-by-step.',
        weakAns: 'Bubble Sort draws colorful round bubbles on the screen.',
        weakReason: '-7 marks: Confused sorting method with visual bubble graphics.'
      }
    ]
  },

  cn: {
    id: 'cn',
    subject: 'Computer Networks',
    subjectCode: 'CS405',
    examTitle: 'Simple Concept Test 2026',
    evaluatorName: 'Prof. Sarah Connor',
    maxScore: 50,
    passingScore: 20,
    rubricOverview:
      'Simple networking concepts: IP vs MAC address, DNS phone book, Switch vs Router, why HTTPS is safe, and TCP vs UDP speed vs accuracy.',
    sampleFileName: 'CN_CS405_Simple_10_Answer_Sheets.pdf',
    defaultPdfUrl: '/demo_files/OS_Module4_Process_Scheduling_and_Deadlocks.pdf',
    webSearchQuery: 'computer networks handwritten exam answer sheet sample',
    questions: [
      {
        qNo: 'Q1',
        topic: 'IP vs MAC Address',
        maxMarks: 10,
        questionText: 'What is the simple difference between an IP address and a MAC address?',
        correctAnswer: 'IP address is your temporary location address on Wi-Fi/Internet. MAC address is the permanent hardware serial number built into your device chip.',
        rubricPoints: ['Changing network IP (5 pts)', 'Permanent factory MAC (5 pts)'],
        strongAns: 'An IP address changes when you move from home Wi-Fi to college Wi-Fi. A MAC address is burned into your Wi-Fi chip at the factory and never changes.',
        midAns: 'Both IP and MAC change every morning when you open Google Chrome.',
        midReason: '-3 marks: MAC address is permanent hardware ID; Chrome does not create MAC or IP.',
        weakAns: 'MAC address only exists inside Apple MacBook laptops.',
        weakReason: '-6 marks: MAC (Media Access Control) exists on all phones, PCs, and laptops.'
      },
      {
        qNo: 'Q2',
        topic: 'What DNS Does',
        maxMarks: 10,
        questionText: 'Why do we need DNS when we type www.google.com in a browser?',
        correctAnswer: 'DNS works like a phone book: it turns human names like google.com into computer IP numbers.',
        rubricPoints: ['Phone book analogy (4 pts)', 'Name-to-IP translation (6 pts)'],
        strongAns: 'Humans remember names like google.com, but computers need IP numbers. DNS automatically looks up google.com and hands back its IP number in milliseconds.',
        midAns: 'DNS boosts download speed by compressing large video files.',
        midReason: '-2 marks: DNS translates website names to IP numbers; it does not compress videos.',
        weakAns: 'DNS stands for Download Network Speed.',
        weakReason: '-7 marks: Wrong — DNS means Domain Name System (name-to-IP lookup).'
      },
      {
        qNo: 'Q3',
        topic: 'Switch vs Router',
        maxMarks: 10,
        questionText: 'In plain words, what is the difference between a Switch and a Router?',
        correctAnswer: 'A Switch connects computers inside one room/building. A Router connects your home/office network out to the wider internet.',
        rubricPoints: ['Switch inside local room/LAN (5 pts)', 'Router connects to internet (5 pts)'],
        strongAns: 'A Switch wires PCs and printers together inside one office lab. A Router sits at the door of that network, choosing the best road out to the global internet.',
        midAns: 'Switch connects to the internet outside, while Router turns the computer power on and off.',
        midReason: '-2 marks: Swapped — Switch stays inside the local network; Router connects to the outside internet.',
        weakAns: 'Router and Switch are electrical light switches mounted on the classroom wall.',
        weakReason: '-8 marks: Confused electrical wall switches with computer network hardware.'
      },
      {
        qNo: 'Q4',
        topic: 'Why HTTPS is Safer',
        maxMarks: 10,
        questionText: 'Why is HTTPS safer than HTTP when typing a password or paying online?',
        correctAnswer: 'HTTPS locks (scrambles) your message with encryption so hackers on public Wi-Fi cannot read it, while HTTP sends plain readable text.',
        rubricPoints: ['Encryption scrambles data (6 pts)', 'HTTP is plain readable text (4 pts)'],
        strongAns: 'HTTP sends passwords as plain readable letters that anyone sniffing Wi-Fi could see. HTTPS scrambles every word with SSL/TLS padlock encryption so only your bank can read it.',
        midAns: 'HTTPS only adds a green lock icon to look pretty without hiding any data.',
        midReason: '-3 marks: HTTPS genuinely scrambles/encrypts all sent data, not just the visual icon.',
        weakAns: 'The letter S in HTTPS stands for Slow mode.',
        weakReason: '-7 marks: S stands for Secure (encrypted traffic).'
      },
      {
        qNo: 'Q5',
        topic: 'TCP vs UDP (Simple Use)',
        maxMarks: 10,
        questionText: 'When should we use TCP vs UDP? Give one everyday example for each.',
        correctAnswer: 'TCP checks and resends every lost piece (great for Email & downloads). UDP sends fast without waiting (great for live video calls & online games).',
        rubricPoints: ['TCP reliable + example (5 pts)', 'UDP fast live stream + example (5 pts)'],
        strongAns: 'TCP makes sure zero words go missing and in the right order — perfect for Email and file downloads. UDP sends super fast without waiting for receipts — perfect for Zoom video calls and BGMI.',
        midAns: 'TCP is used for live Zoom calls, and UDP is used for bank statements.',
        midReason: '-2 marks: Swapped! Bank files need safe TCP, while live calls need fast UDP.',
        weakAns: 'TCP means wired internet cable and UDP means Bluetooth.',
        weakReason: '-7 marks: Both TCP and UDP run over cables or Wi-Fi; they are delivery rules.'
      }
    ]
  }
};

// 10 Realistic Student Profiles (including user's real Gmail names + section cohort)
const TEN_STUDENTS_ROSTER = [
  { rollNo: 'CS21B001', name: 'Premkanth KS', email: 'premkanthks@gmail.com', avatar: 'PK', profile: 'TOP', qTiers: ['S', 'S', 'S', 'S', 'M'] },
  { rollNo: 'CS21B002', name: 'Ananya Patel', email: 'student2@edupulse.local', avatar: 'AP', profile: 'MID', qTiers: ['S', 'S', 'M', 'W', 'S'] },
  { rollNo: 'CS21B003', name: 'Rohan Gupta', email: 'student3@edupulse.local', avatar: 'RG', profile: 'WEAK', qTiers: ['S', 'M', 'W', 'M', 'W'] },
  { rollNo: 'CS21B004', name: 'Premkanth Srinivas', email: 'preamsrinivas081@gmail.com', avatar: 'PS', profile: 'WEAK', qTiers: ['W', 'W', 'W', 'M', 'W'] },
  { rollNo: 'CS21B005', name: 'Premkanth S', email: 'premkanths497@gmail.com', avatar: 'PS', profile: 'TOP', qTiers: ['S', 'S', 'S', 'M', 'S'] },
  { rollNo: 'CS21B006', name: 'Aakash Varma', email: 'student51@edupulse.local', avatar: 'AV', profile: 'MID', qTiers: ['S', 'M', 'W', 'W', 'S'] },
  { rollNo: 'CS21B007', name: 'Meera Sen', email: 'student6@edupulse.local', avatar: 'MS', profile: 'TOP', qTiers: ['S', 'S', 'M', 'S', 'S'] },
  { rollNo: 'CS21B008', name: 'Priya Nair', email: 'student4@edupulse.local', avatar: 'PN', profile: 'MID', qTiers: ['M', 'S', 'M', 'S', 'M'] },
  { rollNo: 'CS21B009', name: 'Prem KS', email: 'premkanths21@gmail.com', avatar: 'PK', profile: 'WEAK', qTiers: ['M', 'W', 'W', 'M', 'W'] },
  { rollNo: 'CS21B010', name: 'For Bgmi (Learner)', email: 'forbgmi416@gmail.com', avatar: 'FB', profile: 'MID', qTiers: ['S', 'M', 'M', 'S', 'W'] }
];

function buildEvaluatedStudentsForSubject(subjectKey, customOverride = null) {
  const subj = SUBJECT_PAPERS[subjectKey] || SUBJECT_PAPERS.os;

  const list = TEN_STUDENTS_ROSTER.map((st, idx) => {
    let totalAwarded = 0;
    const evaluatedQuestions = subj.questions.map((q, qIdx) => {
      const tier = st.qTiers[qIdx] || 'M';
      let awarded = q.maxMarks;
      let studentAnswer = q.strongAns;
      let deductionDetails = 'Full rubric credit awarded. No mistakes found.';

      if (tier === 'M') {
        const lost = Math.min(q.maxMarks - 2, (qIdx % 2 === 0 ? 3 : 2));
        awarded = q.maxMarks - lost;
        studentAnswer = q.midAns;
        deductionDetails = q.midReason;
      } else if (tier === 'W') {
        const lost = Math.min(q.maxMarks - 1, (qIdx % 2 === 0 ? 7 : 6));
        awarded = q.maxMarks - lost;
        studentAnswer = q.weakAns;
        deductionDetails = q.weakReason;
      }

      totalAwarded += awarded;
      return {
        qNo: q.qNo,
        topic: q.topic,
        maxMarks: q.maxMarks,
        awardedMarks: awarded,
        deductedMarks: q.maxMarks - awarded,
        questionText: q.questionText,
        studentAnswer,
        correctAnswer: q.correctAnswer,
        deductionDetails
      };
    });

    const pct = Math.round((totalAwarded / subj.maxScore) * 100);
    const grade = pct >= 85 ? 'Distinction (O)' : pct >= 70 ? 'Grade B+' : pct >= 55 ? 'Grade C' : 'Remedial Alert (D)';
    const statusLabel = pct >= 85 ? 'Top Performer' : pct >= 60 ? 'Needs Minor Review' : 'At-Risk • Remedial';

    return {
      id: `${subjectKey}_${st.rollNo}`,
      rollNo: st.rollNo,
      studentName: st.name,
      email: st.email,
      avatar: st.avatar,
      subject: subj.subject,
      subjectCode: subj.subjectCode,
      examTitle: subj.examTitle,
      evaluatorName: subj.evaluatorName,
      totalScore: totalAwarded,
      maxScore: subj.maxScore,
      marksDeducted: subj.maxScore - totalAwarded,
      percentage: pct,
      grade,
      statusLabel,
      paperFileName: `${st.name.replace(/\s+/g, '_')}_${subj.subjectCode}_AnswerSheet.pdf`,
      pdfUrl: subj.defaultPdfUrl,
      questions: evaluatedQuestions,
      isCustomDesktopUpload: idx === 0 && Boolean(customOverride)
    };
  });

  if (customOverride && list.length > 0) {
    list[0] = {
      ...list[0],
      paperFileName: customOverride.fileName,
      isCustomDesktopUpload: true
    };
  }

  return list;
}

export const TeacherPresentationSimulator = () => {
  const [selectedSubjectKey, setSelectedSubjectKey] = useState('os');
  const [customUploadMeta, setCustomUploadMeta] = useState(null); // { subjectKey, fileName, sourceType, timestamp }
  const [evaluatedStudents, setEvaluatedStudents] = useState(() => buildEvaluatedStudentsForSubject('os'));

  // Step 1 = False (Not Evaluated yet — show unchecked student papers & Answer Key to Mam)
  // Step 2 = True (After clicking "Evaluate All Papers" — reveal scores, mistakes & red grading!)
  const [isEvaluated, setIsEvaluated] = useState(false);

  // Which student rows are expanded (ALL COLLAPSED BY DEFAULT — click student name to drop down!)
  const [expandedStudents, setExpandedStudents] = useState({});

  // Upload Answer Sheet Modal state
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploadMode, setUploadMode] = useState('SAMPLE_SUBJECT'); // 'SAMPLE_SUBJECT' | 'DESKTOP' | 'WEB_SEARCH'
  const [modalSubjectKey, setModalSubjectKey] = useState('os');
  const [desktopFile, setDesktopFile] = useState(null);
  const [desktopPreviewUrl, setDesktopPreviewUrl] = useState(null);
  const [webSearchText, setWebSearchText] = useState('handwritten exam answer sheet sample computer science');
  const [webPaperUrl, setWebPaperUrl] = useState('');

  // Answer Paper Viewer Modal & Master Q&A Modal & Jarvis Modal
  const [viewingPaperStudent, setViewingPaperStudent] = useState(null);
  const [paperViewMode, setPaperViewMode] = useState('HANDWRITTEN'); // 'HANDWRITTEN' | 'TYPED'
  const [showMasterKeyModal, setShowMasterKeyModal] = useState(false);
  const [customAnswerKeyFile, setCustomAnswerKeyFile] = useState(null);
  const [scanningProgress, setScanningProgress] = useState(null);
  const [activeJarvisModal, setActiveJarvisModal] = useState(null);
  const [jarvisLoading, setJarvisLoading] = useState(false);

  const cameraInputRef = useRef(null);
  const desktopInputRef = useRef(null);
  const answerKeyInputRef = useRef(null);
  const navigate = useNavigate();

  const activeSubject = SUBJECT_PAPERS[selectedSubjectKey] || SUBJECT_PAPERS.os;

  const switchSubject = (subjKey) => {
    setSelectedSubjectKey(subjKey);
    setEvaluatedStudents(buildEvaluatedStudentsForSubject(subjKey));
    setIsEvaluated(false);
    setCustomUploadMeta(null);
    setExpandedStudents({});
  };

  const toggleStudentDropdown = (studentId) => {
    setExpandedStudents((prev) => ({
      ...prev,
      [studentId]: !prev[studentId]
    }));
  };

  const toggleAllStudents = (expand) => {
    if (!expand) {
      setExpandedStudents({});
      return;
    }
    const all = {};
    evaluatedStudents.forEach((s) => {
      all[s.id] = true;
    });
    setExpandedStudents(all);
  };

  const readFileAsDataUrl = (file) =>
    new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : null);
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(file);
    });

  const tryExtractOcrHint = async (file, examTitle) => {
    if (!file || !file.type?.startsWith('image/')) return null;
    try {
      const dataUrl = await readFileAsDataUrl(file);
      if (!dataUrl) return null;
      const base64 = dataUrl.includes(',') ? dataUrl.split(',')[1] : dataUrl;
      const mlBase = import.meta.env.VITE_ML_SERVICE_URL || 'http://localhost:8001';
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 2400);
      const res = await fetch(`${mlBase}/ocr/analyze-script`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image_base64: base64, raw_text_hint: file.name, exam_title: examTitle }),
        signal: controller.signal
      });
      clearTimeout(timeout);
      if (!res.ok) return null;
      const payload = await res.json();
      const text = payload?.extracted_text || payload?.ocr_text || '';
      return text ? text.slice(0, 140) : null;
    } catch {
      return null;
    }
  };

  const runEvaluationAnimation = async (label, targetSubjectKey, customMeta, optionalImageFile = null) => {
    setShowUploadModal(false);
    setScanningProgress({
      message: `Reading 10 handwritten scripts ("${label}")...`,
      step: 1
    });

    const ocrSnippet = optionalImageFile
      ? await tryExtractOcrHint(optionalImageFile, SUBJECT_PAPERS[targetSubjectKey].subject)
      : null;

    setTimeout(() => {
      setScanningProgress({
        message: `Comparing student answers against ${SUBJECT_PAPERS[targetSubjectKey].subject} Answer Key...`,
        step: 2
      });
    }, 600);

    setTimeout(() => {
      setScanningProgress({
        message: 'Calculating marks and finding mistakes for each question...',
        step: 3
      });
    }, 1200);

    setTimeout(() => {
      const nextList = buildEvaluatedStudentsForSubject(targetSubjectKey, customMeta);
      setSelectedSubjectKey(targetSubjectKey);
      setEvaluatedStudents(nextList);
      setIsEvaluated(true);
      setCustomUploadMeta({
        ...customMeta,
        ocrSnippet: ocrSnippet || customMeta?.ocrSnippet || null
      });
      setScanningProgress(null);
      setExpandedStudents({});
    }, 1750);
  };

  // Evaluate the currently loaded 10 unchecked papers (Step 2 for presentation!)
  const handleEvaluateCurrentPapers = () => {
    const subj = SUBJECT_PAPERS[selectedSubjectKey];
    const label = customUploadMeta?.fileName || subj.sampleFileName;
    runEvaluationAnimation(
      label,
      selectedSubjectKey,
      customUploadMeta || {
        subjectKey: selectedSubjectKey,
        fileName: subj.sampleFileName,
        sourceType: `${subj.subject} (${subj.subjectCode}) Answer Papers`,
        timestamp: new Date().toLocaleTimeString()
      },
      desktopFile
    );
  };

  const handleSelectDesktopFile = async (f) => {
    if (!f) return;
    setDesktopFile(f);
    setUploadMode('DESKTOP');
    if (f.type?.startsWith('image/')) {
      const url = await readFileAsDataUrl(f);
      setDesktopPreviewUrl(url);
    } else {
      setDesktopPreviewUrl(null);
    }
  };

  // Load selected/uploaded papers into NOT EVALUATED state first so presenter can show Mam paper + key first!
  const handleLoadFromModal = (evaluateImmediately = false) => {
    let customMeta;
    let optFile = null;
    if (uploadMode === 'DESKTOP') {
      if (!desktopFile) return;
      optFile = desktopFile;
      customMeta = {
        subjectKey: modalSubjectKey,
        fileName: desktopFile.name,
        sourceType: 'Desktop File Upload',
        timestamp: new Date().toLocaleTimeString()
      };
    } else if (uploadMode === 'WEB_SEARCH') {
      const cleanedUrl = webPaperUrl.trim();
      customMeta = {
        subjectKey: modalSubjectKey,
        fileName: cleanedUrl || `${SUBJECT_PAPERS[modalSubjectKey].subjectCode}_Web_Sample.png`,
        sourceType: 'Web / Google Sample Paper',
        timestamp: new Date().toLocaleTimeString()
      };
    } else {
      const subj = SUBJECT_PAPERS[modalSubjectKey];
      customMeta = {
        subjectKey: modalSubjectKey,
        fileName: subj.sampleFileName,
        sourceType: `${subj.subject} (${subj.subjectCode}) Sample Papers`,
        timestamp: new Date().toLocaleTimeString()
      };
    }

    if (evaluateImmediately) {
      runEvaluationAnimation(customMeta.fileName, modalSubjectKey, customMeta, optFile);
    } else {
      setShowUploadModal(false);
      setSelectedSubjectKey(modalSubjectKey);
      setEvaluatedStudents(buildEvaluatedStudentsForSubject(modalSubjectKey, customMeta));
      setCustomUploadMeta(customMeta);
      setIsEvaluated(false);
      setExpandedStudents({});
    }
  };

  const handleCameraCapture = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    runEvaluationAnimation(file.name, selectedSubjectKey, {
      subjectKey: selectedSubjectKey,
      fileName: file.name,
      sourceType: 'Live Camera Scan',
      timestamp: new Date().toLocaleTimeString()
    });
  };

  const handleAnswerKeyUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCustomAnswerKeyFile({
      name: file.name,
      size: `${(file.size / 1024).toFixed(1)} KB`,
      uploadDate: new Date().toLocaleTimeString()
    });
  };

  const handleOpenJarvisTutor = (student, q) => {
    setJarvisLoading(true);
    setActiveJarvisModal({
      studentName: student.studentName,
      subjectName: student.subject,
      question: q
    });
    setTimeout(() => setJarvisLoading(false), 500);
  };

  const handleNavigateToJarvis = (student, q) => {
    const prompt = `On my ${student.subject} Exam (${student.examTitle}), ${student.studentName} lost ${q.deductedMarks} marks on ${q.qNo} (${q.topic}).\nQuestion: "${q.questionText}"\nStudent Answer: "${q.studentAnswer}"\nWhy marks were lost: "${q.deductionDetails}"\nPlease explain the mistake simply and show the exact correct solution.`;
    navigate(`/student/assistant?prompt=${encodeURIComponent(prompt)}`);
  };

  const classAveragePct = Math.round(
    evaluatedStudents.reduce((acc, s) => acc + s.percentage, 0) / Math.max(1, evaluatedStudents.length)
  );
  const atRiskCount = evaluatedStudents.filter((s) => s.percentage < 60).length;

  return (
    <div className="space-y-5 w-full max-w-5xl mx-auto overflow-x-hidden animate-fade-in pb-12">
      {/* ========================================================================= */}
      {/* 1. CLEAN COMPACT HEADER: SHOW PAPERS + ANSWER KEY -> THEN EVALUATE!       */}
      {/* ========================================================================= */}
      <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs space-y-4">
        <div className="space-y-2 border-b border-gray-100 dark:border-gray-800 pb-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                <FileCheck className="w-3.5 h-3.5" />
                Exam Evaluation Demo
              </span>
              <span
                className={`text-xs font-bold px-2.5 py-1 rounded-full border ${
                  isEvaluated
                    ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800'
                    : 'bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-800'
                }`}
              >
                {isEvaluated ? 'Evaluated (Results Ready)' : 'Step 1: Pending Evaluation (Unchecked)'}
              </span>
            </div>

            {isEvaluated && (
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="px-2.5 py-1 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-bold border border-indigo-200 dark:border-indigo-800">
                  Class Avg: {classAveragePct}%
                </span>
                <span className="px-2.5 py-1 rounded-xl bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 font-bold border border-rose-200 dark:border-rose-800">
                  Need Help: {atRiskCount}
                </span>
              </div>
            )}
          </div>

          <h1 className="text-xl sm:text-2xl font-black text-gray-900 dark:text-gray-50 tracking-tight">
            AI Exam Paper Evaluation
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
            {isEvaluated
              ? 'Evaluation complete! Click any student name below to see marks for each question and where mistakes happened.'
              : 'Show the unchecked handwritten Answer Papers and the Correct Answer Key first, then click Evaluate All Papers to grade.'}
          </p>
        </div>

        <input
          ref={cameraInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          onChange={handleCameraCapture}
          className="hidden"
        />
        <input
          ref={desktopInputRef}
          type="file"
          accept=".pdf,image/*,.docx,.txt"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) handleSelectDesktopFile(f);
          }}
          className="hidden"
        />
        <input
          ref={answerKeyInputRef}
          type="file"
          accept=".pdf,.docx,.txt,image/*"
          onChange={handleAnswerKeyUpload}
          className="hidden"
        />

        {/* Neat Wrapping Action Row (Never Overflows Viewport) */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              setModalSubjectKey(selectedSubjectKey);
              setShowUploadModal(true);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs transition cursor-pointer"
          >
            <Upload className="w-4 h-4" />
            <span>Upload / Pick Paper</span>
          </button>

          <button
            type="button"
            onClick={() => setShowMasterKeyModal(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-100 border border-gray-300 dark:border-gray-700 shadow-xs transition cursor-pointer"
          >
            <KeyRound className="w-4 h-4 text-emerald-600" />
            <span>View Correct Answer Key</span>
          </button>

          <button
            type="button"
            onClick={() => cameraInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-100 border border-gray-300 dark:border-gray-700 shadow-xs transition cursor-pointer"
          >
            <Camera className="w-4 h-4 text-purple-600" />
            <span>Camera</span>
          </button>

          {!isEvaluated ? (
            <button
              type="button"
              onClick={handleEvaluateCurrentPapers}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-500/25 transition cursor-pointer sm:ml-auto"
            >
              <Play className="w-4 h-4" />
              <span>Evaluate All 10 Papers</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setIsEvaluated(false);
                setExpandedStudents({});
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold bg-amber-100 hover:bg-amber-200 dark:bg-amber-950/60 dark:hover:bg-amber-900 text-amber-900 dark:text-amber-200 border border-amber-300 dark:border-amber-800 transition cursor-pointer sm:ml-auto"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Reset (Mark Unchecked)</span>
            </button>
          )}
        </div>

        {/* Loaded File Banner (if uploaded/custom) */}
        {customUploadMeta && (
          <div className="p-3 bg-indigo-50/80 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 rounded-2xl flex items-center justify-between gap-3 text-xs animate-fade-in">
            <div className="min-w-0">
              <span className="font-bold text-indigo-900 dark:text-indigo-100 block truncate">
                {isEvaluated ? 'Evaluated:' : 'Loaded (Ready to Evaluate):'} {customUploadMeta.fileName} ({customUploadMeta.sourceType})
              </span>
              {customUploadMeta.ocrSnippet && (
                <p className="text-[11px] font-mono text-indigo-700 dark:text-indigo-300 truncate mt-0.5">
                  OCR Preview: &ldquo;{customUploadMeta.ocrSnippet}&rdquo;
                </p>
              )}
            </div>
            <button
              onClick={() => setCustomUploadMeta(null)}
              className="text-indigo-700 dark:text-indigo-300 p-1 cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Subject Tabs (4 Simple Subjects — Clean Wrap Row) */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-xs font-bold text-gray-500 mr-1 flex items-center gap-1">
            <Award className="w-3.5 h-3.5 text-indigo-500" /> Subject:
          </span>
          {Object.values(SUBJECT_PAPERS).map((subj) => {
            const active = selectedSubjectKey === subj.id;
            return (
              <button
                key={subj.id}
                onClick={() => switchSubject(subj.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1.5 ${
                  active
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300'
                }`}
              >
                <span>{subj.subject}</span>
                <span className={`text-[10px] font-mono px-1.5 rounded ${active ? 'bg-white/20 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}>
                  {subj.subjectCode}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. 10 STUDENTS WITH ANSWER PAPERS & CLICK-TO-DROPDOWN MARKS/MISTAKES      */}
      {/* ========================================================================= */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <h2 className="text-base font-bold text-gray-900 dark:text-gray-50">
              {isEvaluated
                ? `10 Evaluated Students — ${activeSubject.subject} (${activeSubject.subjectCode})`
                : `10 Student Answer Papers (Pending Evaluation) — ${activeSubject.subject} (${activeSubject.subjectCode})`}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => toggleAllStudents(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 cursor-pointer"
            >
              <ListOrdered className="w-3.5 h-3.5" />
              <span>Expand All</span>
            </button>
            <button
              onClick={() => toggleAllStudents(false)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 cursor-pointer"
            >
              <ListCollapse className="w-3.5 h-3.5" />
              <span>Collapse All</span>
            </button>
          </div>
        </div>

        <div className="space-y-3">
          {evaluatedStudents.map((student, idx) => {
            const isExpanded = Boolean(expandedStudents[student.id]);
            const isAtRisk = isEvaluated && student.percentage < 60;
            const isTop = isEvaluated && student.percentage >= 85;

            return (
              <div
                key={student.id}
                className={`rounded-3xl border transition-all overflow-hidden ${
                  !isEvaluated
                    ? 'bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800'
                    : isAtRisk
                    ? 'bg-rose-50/30 dark:bg-rose-950/15 border-rose-200 dark:border-rose-900/60'
                    : isTop
                    ? 'bg-emerald-50/25 dark:bg-emerald-950/15 border-emerald-200 dark:border-emerald-900/50'
                    : 'bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800'
                } shadow-xs`}
              >
                {/* CLICKABLE STUDENT HEADER ROW */}
                <div
                  onClick={() => toggleStudentDropdown(student.id)}
                  className="p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-3 cursor-pointer hover:bg-gray-50/70 dark:hover:bg-gray-800/40 transition"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`w-10 h-10 rounded-2xl flex items-center justify-center font-black text-xs shrink-0 ${
                        !isEvaluated
                          ? 'bg-slate-600 text-white'
                          : isAtRisk
                          ? 'bg-rose-600 text-white'
                          : isTop
                          ? 'bg-emerald-600 text-white'
                          : 'bg-indigo-600 text-white'
                      }`}
                    >
                      {idx + 1}
                    </span>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm sm:text-base font-black text-gray-900 dark:text-gray-50">
                          {student.studentName}
                        </span>
                        <span className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300">
                          {student.rollNo}
                        </span>
                        {isEvaluated ? (
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                              isAtRisk
                                ? 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300'
                                : isTop
                                ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                                : 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300'
                            }`}
                          >
                            {student.statusLabel}
                          </span>
                        ) : (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300">
                            Not Evaluated
                          </span>
                        )}
                        {student.isCustomDesktopUpload && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700">
                            Uploaded File
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 flex items-center gap-1.5 truncate">
                        <FileText className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                        <span className="truncate">Answer Paper: {student.paperFileName}</span>
                      </p>
                    </div>
                  </div>

                  {/* Right Side: View Handwritten Paper + Score (or Pending) + Dropdown Chevron */}
                  <div className="flex flex-wrap items-center gap-3 self-end md:self-center shrink-0">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setPaperViewMode('HANDWRITTEN');
                        setViewingPaperStudent(student);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-white dark:bg-gray-800 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 text-indigo-600 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 transition cursor-pointer shadow-2xs"
                    >
                      <PenTool className="w-3.5 h-3.5" />
                      <span>{isEvaluated ? 'View Graded Paper' : 'View Answer Paper'}</span>
                    </button>

                    {isEvaluated ? (
                      <div className="text-right min-w-[85px]">
                        <span className="text-base font-black font-mono text-gray-900 dark:text-gray-100 block">
                          {student.totalScore} / {student.maxScore}
                        </span>
                        <span className={`text-[11px] font-bold font-mono ${isAtRisk ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'}`}>
                          {student.percentage}% &bull; Lost -{student.marksDeducted}
                        </span>
                      </div>
                    ) : (
                      <div className="text-right min-w-[85px]">
                        <span className="text-base font-black font-mono text-gray-400 block">
                          -- / {student.maxScore}
                        </span>
                        <span className="text-[11px] font-bold text-amber-600 dark:text-amber-400">
                          Waiting Evaluation
                        </span>
                      </div>
                    )}

                    <div className="p-1.5 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-500">
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </div>
                </div>

                {/* DROPDOWN BODY: UNCHECKED VIEW vs FULL EVALUATED BREAKDOWN */}
                {isExpanded && !isEvaluated && (
                  <div className="p-5 pt-4 border-t border-gray-200/80 dark:border-gray-800 bg-gray-50/70 dark:bg-gray-900/80 space-y-3 animate-fade-in">
                    <div className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 flex flex-wrap items-center justify-between gap-3 text-xs">
                      <span className="font-semibold text-amber-900 dark:text-amber-100">
                        This student&rsquo;s handwritten answers have NOT been graded yet. Click <strong>Evaluate All 10 Papers</strong> above to calculate marks and check mistakes.
                      </span>
                      <button
                        type="button"
                        onClick={handleEvaluateCurrentPapers}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl font-black bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer shrink-0"
                      >
                        <Play className="w-3.5 h-3.5" />
                        <span>Evaluate Now</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                      {student.questions.map((q) => (
                        <div key={q.qNo} className="p-3 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 space-y-1">
                          <span className="font-bold text-indigo-600 dark:text-indigo-400 block">
                            {q.qNo}: {q.questionText}
                          </span>
                          <p className="text-blue-800 dark:text-blue-300 text-base" style={{ fontFamily: "'Caveat', cursive" }}>
                            Written: {q.studentAnswer}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {isExpanded && isEvaluated && (
                  <div className="p-5 pt-4 border-t border-gray-200/80 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 space-y-4 animate-fade-in">
                    {/* Quick Marks-Per-Question Pill Strip */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold text-gray-600 dark:text-gray-300 mr-1">
                        Marks Breakdown:
                      </span>
                      {student.questions.map((q) => (
                        <span
                          key={q.qNo}
                          className={`text-xs font-mono font-bold px-2.5 py-1 rounded-xl border ${
                            q.deductedMarks === 0
                              ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800'
                              : q.deductedMarks >= 5
                              ? 'bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800'
                              : 'bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-800'
                          }`}
                        >
                          {q.qNo} ({q.topic}): {q.awardedMarks}/{q.maxMarks}
                        </span>
                      ))}
                    </div>

                    {/* Question-by-Question Clear Evaluation Cards */}
                    <div className="space-y-3">
                      {student.questions.map((q, qIdx) => {
                        const lostMarks = q.deductedMarks > 0;
                        return (
                          <div
                            key={qIdx}
                            className={`p-4 rounded-2xl border space-y-3 ${
                              q.deductedMarks >= 5
                                ? 'bg-rose-50/40 dark:bg-rose-950/20 border-rose-200 dark:border-rose-900/50'
                                : lostMarks
                                ? 'bg-amber-50/40 dark:bg-amber-950/15 border-amber-200 dark:border-amber-900/40'
                                : 'bg-emerald-50/30 dark:bg-emerald-950/15 border-emerald-200/80 dark:border-emerald-900/40'
                            }`}
                          >
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                              <div className="flex items-center gap-2">
                                <span className="text-xs font-mono font-black px-2 py-0.5 rounded-lg bg-indigo-600 text-white">
                                  {q.qNo}
                                </span>
                                <span className="text-sm font-bold text-gray-900 dark:text-gray-100">
                                  {q.topic}
                                </span>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="text-xs font-mono font-black text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-800 px-2.5 py-1 rounded-lg border border-gray-200 dark:border-gray-700">
                                  Awarded: {q.awardedMarks} / {q.maxMarks}
                                </span>
                                {lostMarks ? (
                                  <span className="text-xs font-bold text-rose-600 dark:text-rose-400">
                                    Lost -{q.deductedMarks} marks
                                  </span>
                                ) : (
                                  <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                                    Full Marks
                                  </span>
                                )}
                              </div>
                            </div>

                            <p className="text-xs text-gray-600 dark:text-gray-300">
                              <strong>Question:</strong> {q.questionText}
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                              <div className="p-3 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700">
                                <span className="font-bold text-gray-700 dark:text-gray-300 flex items-center gap-1 mb-1">
                                  <User className="w-3.5 h-3.5 text-gray-500" /> What {student.studentName} Wrote:
                                </span>
                                <p className="text-gray-600 dark:text-gray-300 italic">{q.studentAnswer}</p>
                              </div>

                              <div className="p-3 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50">
                                <span className="font-bold text-emerald-800 dark:text-emerald-300 flex items-center gap-1 mb-1">
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Correct Model Answer:
                                </span>
                                <p className="text-gray-800 dark:text-gray-200">{q.correctAnswer}</p>
                              </div>
                            </div>

                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1">
                              <div
                                className={`text-xs font-semibold flex items-start gap-1.5 ${
                                  lostMarks ? 'text-rose-700 dark:text-rose-300' : 'text-emerald-700 dark:text-emerald-300'
                                }`}
                              >
                                {lostMarks ? (
                                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
                                ) : (
                                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
                                )}
                                <span>
                                  <strong>{lostMarks ? 'Where Mistake Happened:' : 'Result:'}</strong> {q.deductionDetails}
                                </span>
                              </div>

                              {lostMarks && (
                                <button
                                  type="button"
                                  onClick={() => handleOpenJarvisTutor(student, q)}
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-teal-50 dark:bg-teal-950/60 hover:bg-teal-100 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800 transition cursor-pointer shrink-0"
                                >
                                  <Bot className="w-3.5 h-3.5 text-teal-600" />
                                  <span>Ask Jarvis to Explain</span>
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3A. UPLOAD ANSWER SHEET MODAL (4 SUBJECTS / DESKTOP / GOOGLE & WEB)       */}
      {/* ========================================================================= */}
      {showUploadModal &&
        createPortal(
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-900/75 backdrop-blur-md animate-fade-in overflow-y-auto">
            <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 p-6 sm:p-7 max-w-3xl w-full space-y-5 shadow-2xl animate-scale-up my-auto max-h-[92vh] overflow-y-auto">
              <div className="flex items-center justify-between pb-4 border-b border-gray-100 dark:border-gray-800">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-2xl bg-indigo-600 text-white">
                    <Upload className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-gray-900 dark:text-gray-50">
                      Upload or Find Answer Papers for AI Evaluation
                    </h3>
                    <p className="text-xs text-gray-500">
                      Pick from 4 simple subject batches, upload a paper file from your Desktop, or find real handwritten papers from Google &amp; Web.
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setShowUploadModal(false)}
                  className="p-1.5 rounded-xl text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Three Source Option Tabs */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <button
                  type="button"
                  onClick={() => setUploadMode('SAMPLE_SUBJECT')}
                  className={`p-3.5 rounded-2xl border text-left transition cursor-pointer ${
                    uploadMode === 'SAMPLE_SUBJECT'
                      ? 'bg-indigo-50 dark:bg-indigo-950/50 border-indigo-500 ring-2 ring-indigo-500/20'
                      : 'bg-gray-50 dark:bg-gray-800/50 border-gray-200 dark:border-gray-700'
                  }`}
                >
                  <span className="text-xs font-black text-indigo-700 dark:text-indigo-300 flex items-center gap-1.5">
                    <Layers className="w-4 h-4" /> 1. 4 Subject Sets
                  </span>
                  <p className="text-[11px] text-gray-500 mt-1">
                    Simple Q&amp;A sheets across 4 CS subjects.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setUploadMode('DESKTOP')}
                  className={`p-3.5 rounded-2xl border text-left transition cursor-pointer ${
                    uploadMode === 'DESKTOP'
                      ? 'bg-purple-50 dark:bg-purple-950/50 border-purple-500 ring-2 ring-purple-500/20'
                      : 'bg-gray-50 dark:bg-gray-800/50 border-gray-200 dark:border-gray-700'
                  }`}
                >
                  <span className="text-xs font-black text-purple-700 dark:text-purple-300 flex items-center gap-1.5">
                    <FolderOpen className="w-4 h-4" /> 2. Choose from Desktop
                  </span>
                  <p className="text-[11px] text-gray-500 mt-1">
                    Pick any scanned PNG/JPG/PDF paper on your PC.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setUploadMode('WEB_SEARCH');
                    setWebSearchText(SUBJECT_PAPERS[modalSubjectKey].webSearchQuery);
                  }}
                  className={`p-3.5 rounded-2xl border text-left transition cursor-pointer ${
                    uploadMode === 'WEB_SEARCH'
                      ? 'bg-teal-50 dark:bg-teal-950/50 border-teal-500 ring-2 ring-teal-500/20'
                      : 'bg-gray-50 dark:bg-gray-800/50 border-gray-200 dark:border-gray-700'
                  }`}
                >
                  <span className="text-xs font-black text-teal-700 dark:text-teal-300 flex items-center gap-1.5">
                    <Globe className="w-4 h-4" /> 3. Google &amp; Web Papers
                  </span>
                  <p className="text-[11px] text-gray-500 mt-1">
                    Search Google / open web datasets or paste URL.
                  </p>
                </button>
              </div>

              {uploadMode === 'SAMPLE_SUBJECT' && (
                <div className="space-y-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-gray-500 block">
                    Choose a Subject &amp; Evaluate (Simple Words Q&amp;A):
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {Object.values(SUBJECT_PAPERS).map((subj) => {
                      const selected = modalSubjectKey === subj.id;
                      const previewStudent = buildEvaluatedStudentsForSubject(subj.id)[0];
                      return (
                        <div
                          key={subj.id}
                          onClick={() => setModalSubjectKey(subj.id)}
                          className={`p-4 rounded-2xl border text-left transition cursor-pointer space-y-2 ${
                            selected
                              ? 'bg-indigo-600 text-white border-indigo-600 shadow-md'
                              : 'bg-gray-50 dark:bg-gray-800/60 border-gray-200 dark:border-gray-700 hover:border-indigo-400'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-black">{subj.subject}</span>
                            <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${selected ? 'bg-white/20' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200'}`}>
                              {subj.subjectCode}
                            </span>
                          </div>
                          <p className={`text-[11px] ${selected ? 'text-indigo-100' : 'text-gray-500'}`}>
                            5 Simple Questions &bull; 10 Handwritten Student Scripts
                          </p>
                          <div className="flex items-center justify-between pt-1">
                            <span className={`text-[10px] font-mono truncate max-w-[58%] ${selected ? 'text-indigo-200' : 'text-gray-400'}`}>
                              {subj.sampleFileName}
                            </span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                downloadHandwrittenSheetPng(previewStudent);
                              }}
                              className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-lg transition cursor-pointer ${
                                selected
                                  ? 'bg-white/20 hover:bg-white/30 text-white'
                                  : 'bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-200'
                              }`}
                            >
                              <Download className="w-3 h-3" /> Save PNG
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {uploadMode === 'DESKTOP' && (
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1.5">
                      Match Uploaded Paper Against Subject Key:
                    </label>
                    <select
                      value={modalSubjectKey}
                      onChange={(e) => setModalSubjectKey(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-xs font-semibold text-gray-800 dark:text-gray-100"
                    >
                      {Object.values(SUBJECT_PAPERS).map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.subject} ({s.subjectCode}) — {s.examTitle}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div
                    onClick={() => desktopInputRef.current?.click()}
                    className="p-7 rounded-2xl border-2 border-dashed border-purple-300 dark:border-purple-800 bg-purple-50/40 dark:bg-purple-950/20 text-center cursor-pointer hover:bg-purple-50 transition space-y-2.5"
                  >
                    {desktopPreviewUrl ? (
                      <div className="space-y-2">
                        <img
                          src={desktopPreviewUrl}
                          alt="Uploaded Answer Sheet Preview"
                          className="max-h-48 mx-auto rounded-xl border border-purple-200 shadow-sm object-contain bg-white"
                        />
                        <p className="text-xs font-black text-purple-900 dark:text-purple-100">
                          Ready to Evaluate: {desktopFile?.name}
                        </p>
                        <p className="text-[11px] text-purple-600">
                          Click here to swap file &bull; AI OCR will scan handwriting automatically
                        </p>
                      </div>
                    ) : desktopFile ? (
                      <>
                        <FolderOpen className="w-9 h-9 text-purple-600 mx-auto" />
                        <p className="text-sm font-black text-purple-900 dark:text-purple-100">
                          Selected: {desktopFile.name}
                        </p>
                        <p className="text-xs text-purple-600">
                          {(desktopFile.size / 1024).toFixed(1)} KB &bull; Click to pick a different file
                        </p>
                      </>
                    ) : (
                      <>
                        <FolderOpen className="w-9 h-9 text-purple-600 mx-auto" />
                        <p className="text-sm font-bold text-gray-800 dark:text-gray-200">
                          Click to Choose Handwritten Paper from Desktop
                        </p>
                        <p className="text-xs text-gray-500">
                          Supports PNG, JPG, PDF, DOCX, TXT answer sheets (Tip: you can download any subject PNG from Tab 1 or Tab 3 and upload it here!)
                        </p>
                      </>
                    )}
                  </div>
                </div>
              )}

              {uploadMode === 'WEB_SEARCH' && (
                <div className="space-y-4">
                  {/* Google & Web Live Paper Finder */}
                  <div className="p-4 rounded-2xl bg-teal-50/70 dark:bg-teal-950/30 border border-teal-200 dark:border-teal-800 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-black text-teal-900 dark:text-teal-100 flex items-center gap-1.5">
                        <Search className="w-4 h-4 text-teal-600" /> Find Sample Handwritten Exam Papers on Google / Web
                      </span>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="text"
                        value={webSearchText}
                        onChange={(e) => setWebSearchText(e.target.value)}
                        placeholder="Type topic e.g. operating systems handwritten answer sheet..."
                        className="flex-1 px-3.5 py-2 rounded-xl border border-teal-300 dark:border-teal-700 bg-white dark:bg-gray-900 text-xs text-gray-800 dark:text-gray-100"
                      />
                      <a
                        href={`https://www.google.com/search?tbm=isch&q=${encodeURIComponent(webSearchText || 'handwritten exam answer sheet sample')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white shrink-0"
                      >
                        <ImageIcon className="w-3.5 h-3.5" />
                        <span>Google Images</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                      <a
                        href={`https://www.google.com/search?q=${encodeURIComponent((webSearchText || 'handwritten exam answer sheet') + ' filetype:pdf')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-teal-600 hover:bg-teal-700 text-white shrink-0"
                      >
                        <Globe className="w-3.5 h-3.5" />
                        <span>Google PDFs</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>

                    {/* Quick Subject Search Chips */}
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                      <span className="font-bold text-gray-500 mr-1">Quick Find:</span>
                      {Object.values(SUBJECT_PAPERS).map((s) => (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => {
                            setModalSubjectKey(s.id);
                            setWebSearchText(s.webSearchQuery);
                          }}
                          className="px-2.5 py-1 rounded-lg bg-white dark:bg-gray-800 border border-teal-200 dark:border-teal-800 text-teal-800 dark:text-teal-200 hover:bg-teal-100 font-semibold cursor-pointer"
                        >
                          {s.subject}
                        </button>
                      ))}
                    </div>

                    {/* Verified Public Handwritten Exam Datasets */}
                    <div className="pt-2 border-t border-teal-200/70 dark:border-teal-800/70">
                      <span className="text-[11px] font-bold text-gray-600 dark:text-gray-300 block mb-1.5">
                        Open Public Handwritten Exam Paper Archives (Web):
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px]">
                        <a
                          href="https://commons.wikimedia.org/wiki/Category:Examinations"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 hover:border-teal-400 flex items-center justify-between font-semibold text-gray-700 dark:text-gray-200"
                        >
                          <span>Wikimedia Exam Sheets</span>
                          <ExternalLink className="w-3 h-3 text-teal-600 shrink-0" />
                        </a>
                        <a
                          href="https://github.com/JoelMoreno99/tfg-exam-processing"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 hover:border-teal-400 flex items-center justify-between font-semibold text-gray-700 dark:text-gray-200"
                        >
                          <span>GitHub Pen Exam Dataset</span>
                          <ExternalLink className="w-3 h-3 text-teal-600 shrink-0" />
                        </a>
                        <a
                          href="https://github.com/deepak5512/Evaluation-of-Handwritten-Answer-Sheets"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 hover:border-teal-400 flex items-center justify-between font-semibold text-gray-700 dark:text-gray-200"
                        >
                          <span>Handwritten Answer Dataset</span>
                          <ExternalLink className="w-3 h-3 text-teal-600 shrink-0" />
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Quick Download Ready Handwritten PNG + Optional Web Image URL Input */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="p-3.5 rounded-2xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 space-y-2">
                      <span className="font-bold text-gray-800 dark:text-gray-100 block">
                        Or Paste Any Web Paper Link Found on Google:
                      </span>
                      <input
                        type="url"
                        value={webPaperUrl}
                        onChange={(e) => setWebPaperUrl(e.target.value)}
                        placeholder="https://example.com/student-answer-sheet.jpg"
                        className="w-full px-3 py-2 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-xs"
                      />
                      <select
                        value={modalSubjectKey}
                        onChange={(e) => setModalSubjectKey(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-xs"
                      >
                        {Object.values(SUBJECT_PAPERS).map((s) => (
                          <option key={s.id} value={s.id}>
                            Grade using {s.subject} Key
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800 space-y-2">
                      <span className="font-bold text-indigo-900 dark:text-indigo-100 block">
                        Need a Handwritten Image Right Now?
                      </span>
                      <p className="text-[11px] text-gray-600 dark:text-gray-300">
                        Generate a realistic blue-ink handwritten PNG sheet to your Downloads folder, then pick it in Desktop Upload!
                      </p>
                      <button
                        type="button"
                        onClick={() => downloadHandwrittenSheetPng(buildEvaluatedStudentsForSubject(modalSubjectKey)[0], isEvaluated)}
                        className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download {SUBJECT_PAPERS[modalSubjectKey].subjectCode} Handwritten PNG</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              <div className="pt-3 border-t border-gray-100 dark:border-gray-800 flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setShowUploadModal(false)}
                  className="px-4 py-2.5 rounded-xl text-xs font-bold bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 cursor-pointer"
                >
                  Cancel
                </button>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={uploadMode === 'DESKTOP' && !desktopFile}
                    onClick={() => handleLoadFromModal(false)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-black bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white shadow-sm cursor-pointer transition"
                  >
                    <Upload className="w-4 h-4" />
                    <span>Load Papers (Unchecked)</span>
                  </button>
                  <button
                    type="button"
                    disabled={uploadMode === 'DESKTOP' && !desktopFile}
                    onClick={() => handleLoadFromModal(true)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-black bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white shadow-md shadow-emerald-500/25 cursor-pointer transition"
                  >
                    <Play className="w-4 h-4" />
                    <span>Load &amp; Evaluate Now</span>
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* ========================================================================= */}
      {/* 3B. HUMAN-WRITTEN RULED EXAM PAPER VIEWER MODAL                           */}
      {/* ========================================================================= */}
      {viewingPaperStudent &&
        createPortal(
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-900/75 backdrop-blur-md animate-fade-in overflow-y-auto">
            <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 p-5 sm:p-6 max-w-4xl w-full space-y-4 shadow-2xl max-h-[92vh] overflow-y-auto animate-scale-up">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-gray-100 dark:border-gray-800">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 flex items-center gap-1">
                    <PenTool className="w-3 h-3" /> {isEvaluated ? 'Graded Student Answer Booklet' : 'Unchecked Student Answer Booklet (Before Evaluation)'}
                  </span>
                  <h3 className="text-lg font-black text-gray-900 dark:text-gray-50">
                    {viewingPaperStudent.studentName} ({viewingPaperStudent.rollNo}) — {viewingPaperStudent.subject}
                  </h3>
                  <p className="text-xs text-gray-500">
                    File: {viewingPaperStudent.paperFileName} &bull;{' '}
                    {isEvaluated
                      ? `Score: ${viewingPaperStudent.totalScore}/${viewingPaperStudent.maxScore} (${viewingPaperStudent.percentage}%)`
                      : 'Status: Not Evaluated Yet'}
                  </p>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center">
                  <div className="inline-flex rounded-xl bg-gray-100 dark:bg-gray-800 p-1 text-xs font-bold">
                    <button
                      type="button"
                      onClick={() => setPaperViewMode('HANDWRITTEN')}
                      className={`px-3 py-1.5 rounded-lg cursor-pointer transition ${
                        paperViewMode === 'HANDWRITTEN'
                          ? 'bg-indigo-600 text-white shadow-xs'
                          : 'text-gray-600 dark:text-gray-300'
                      }`}
                    >
                      Handwritten Sheet
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaperViewMode('TYPED')}
                      className={`px-3 py-1.5 rounded-lg cursor-pointer transition ${
                        paperViewMode === 'TYPED'
                          ? 'bg-indigo-600 text-white shadow-xs'
                          : 'text-gray-600 dark:text-gray-300'
                      }`}
                    >
                      Typed Summary
                    </button>
                  </div>
                  <button
                    onClick={() => setViewingPaperStudent(null)}
                    className="p-1.5 rounded-xl text-gray-400 hover:text-gray-700 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {paperViewMode === 'HANDWRITTEN' ? (
                /* REALISTIC RULED PHYSICAL NOTEBOOK ANSWER PAPER */
                <div
                  className="relative rounded-2xl border-2 border-amber-200/80 shadow-inner overflow-hidden text-slate-900"
                  style={{
                    backgroundColor: '#fffdf5',
                    backgroundImage:
                      'repeating-linear-gradient(transparent, transparent 31px, #cbdcf7 31px, #cbdcf7 32px)',
                    backgroundPosition: '0 22px'
                  }}
                >
                  {/* Double Red Vertical Margin */}
                  <div className="hidden sm:block absolute top-0 bottom-0 left-14 w-[2px] bg-rose-400/80 pointer-events-none" />
                  <div className="hidden sm:block absolute top-0 bottom-0 left-[60px] w-[1px] bg-rose-300/70 pointer-events-none" />

                  <div className="relative pl-5 sm:pl-20 pr-5 sm:pr-7 py-6 space-y-6">
                    {/* College Exam Front Sheet Box */}
                    <div className="bg-[#fffef9]/95 border-2 border-slate-700 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
                      <div className="space-y-1">
                        <div className="text-[11px] font-black uppercase tracking-widest text-slate-700">
                          EduPulse University Examination Booklet &bull; {viewingPaperStudent.subjectCode}
                        </div>
                        <div
                          className="text-2xl text-blue-900 font-bold leading-tight"
                          style={{ fontFamily: "'Caveat', 'Kalam', cursive" }}
                        >
                          Name: {viewingPaperStudent.studentName} &nbsp;&nbsp;|&nbsp;&nbsp; Roll No: {viewingPaperStudent.rollNo}
                        </div>
                        <div className="text-[11px] text-slate-500">
                          Subject: <strong>{viewingPaperStudent.subject}</strong> &bull; {viewingPaperStudent.examTitle}
                        </div>
                      </div>

                      {/* Teacher Stamp: Graded Circle AFTER Evaluation OR Unchecked Stamp BEFORE Evaluation */}
                      {isEvaluated ? (
                        <div
                          className="shrink-0 w-24 h-16 rounded-full border-[3px] border-red-600 flex flex-col items-center justify-center text-red-600 bg-red-50/40 -rotate-6 shadow-xs"
                          style={{ fontFamily: "'Caveat', cursive" }}
                        >
                          <span className="text-2xl font-bold leading-none">
                            {viewingPaperStudent.totalScore}/{viewingPaperStudent.maxScore}
                          </span>
                          <span className="text-xs font-bold uppercase tracking-wide">
                            {viewingPaperStudent.percentage}%
                          </span>
                        </div>
                      ) : (
                        <div className="shrink-0 px-3 py-2 rounded-xl border-2 border-dashed border-amber-500 text-amber-700 bg-amber-50/60 text-xs font-black uppercase tracking-wider -rotate-2">
                          Pending Evaluation
                        </div>
                      )}
                    </div>

                    {/* Handwritten Blue Ink Answers (+ Red Teacher Checks ONLY After Evaluation) */}
                    <div className="space-y-6">
                      {viewingPaperStudent.questions.map((q, qIdx) => {
                        const isPerfect = q.deductedMarks === 0;
                        const tiltClass = qIdx % 2 === 0 ? '-rotate-[0.35deg]' : 'rotate-[0.25deg]';
                        return (
                          <div key={q.qNo} className="relative space-y-1.5">
                            <div className="flex flex-wrap items-start justify-between gap-2">
                              <p className="text-xs font-sans font-bold text-slate-700 leading-relaxed">
                                <span
                                  className="inline-block mr-2 text-lg font-bold text-red-600"
                                  style={{ fontFamily: "'Caveat', cursive" }}
                                >
                                  {q.qNo}.
                                </span>
                                {q.questionText}
                              </p>
                              {isEvaluated && (
                                <span
                                  className={`shrink-0 px-2.5 py-0.5 rounded-full border-2 text-lg font-bold -rotate-3 ${
                                    isPerfect
                                      ? 'border-emerald-600 text-emerald-700 bg-emerald-50/60'
                                      : 'border-red-600 text-red-600 bg-red-50/60'
                                  }`}
                                  style={{ fontFamily: "'Caveat', cursive" }}
                                >
                                  {isPerfect ? '✓ ' : ''}
                                  {q.awardedMarks}/{q.maxMarks}
                                </span>
                              )}
                            </div>

                            {/* Human Blue Ballpoint Handwriting */}
                            <div
                              className={`text-[23px] leading-[32px] text-blue-800 pl-2 sm:pl-4 ${tiltClass}`}
                              style={{ fontFamily: "'Caveat', 'Kalam', 'Segoe Print', cursive" }}
                            >
                              <span className="font-bold underline decoration-blue-400/60 mr-2">Ans:</span>
                              {q.studentAnswer}
                            </div>

                            {/* Red Ink Teacher Remark — Hidden until Evaluated */}
                            {isEvaluated && (
                              <div
                                className={`text-[19px] leading-[26px] pl-4 sm:pl-8 font-bold ${
                                  isPerfect ? 'text-emerald-700' : 'text-red-600'
                                }`}
                                style={{ fontFamily: "'Caveat', cursive" }}
                              >
                                {isPerfect
                                  ? '✓ Correct answer! Full marks.'
                                  : `✗ Mistake (${q.deductedMarks} marks cut): ${q.deductionDetails}`}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  {viewingPaperStudent.questions.map((q) => (
                    <div
                      key={q.qNo}
                      className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 space-y-2 text-xs"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-indigo-600 dark:text-indigo-400">
                          {q.qNo}: {q.topic}
                        </span>
                        <span className="font-mono font-black px-2 py-0.5 rounded bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700">
                          {isEvaluated ? `${q.awardedMarks} / ${q.maxMarks} pts` : 'Not Graded'}
                        </span>
                      </div>
                      <p className="text-gray-700 dark:text-gray-300 font-medium">Q: {q.questionText}</p>
                      <div className="p-3 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 italic text-gray-700 dark:text-gray-200">
                        <strong>Student Answer Written:</strong> &ldquo;{q.studentAnswer}&rdquo;
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="pt-2 border-t border-gray-100 dark:border-gray-800 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    type="button"
                    onClick={() => downloadHandwrittenSheetPng(viewingPaperStudent, isEvaluated)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Handwritten Paper (.png)</span>
                  </button>
                  <a
                    href={viewingPaperStudent.pdfUrl}
                    download
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Sample PDF</span>
                  </a>
                </div>
                <button
                  onClick={() => setViewingPaperStudent(null)}
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer"
                >
                  Close Paper
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* ========================================================================= */}
      {/* 3C. AI EVALUATION PROGRESS MODAL                                          */}
      {/* ========================================================================= */}
      {scanningProgress &&
        createPortal(
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md animate-fade-in">
            <div className="bg-white dark:bg-gray-900 rounded-3xl border border-indigo-200 dark:border-indigo-800 p-7 max-w-md w-full space-y-5 shadow-2xl text-center animate-scale-up">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                <RefreshCw className="w-7 h-7 animate-spin" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-black text-gray-900 dark:text-gray-50">
                  Evaluating Answer Sheets...
                </h3>
                <p className="text-xs text-gray-600 dark:text-gray-300">{scanningProgress.message}</p>
              </div>
              <div className="space-y-2 text-left pt-2 border-t border-gray-100 dark:border-gray-800 text-xs">
                <div className={`flex items-center gap-2 ${scanningProgress.step >= 1 ? 'text-indigo-600 font-bold' : 'text-gray-400'}`}>
                  {scanningProgress.step > 1 ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <RefreshCw className="w-3.5 h-3.5 animate-spin" />}
                  <span>1. Reading 10 Student Answer Papers</span>
                </div>
                <div className={`flex items-center gap-2 ${scanningProgress.step >= 2 ? 'text-indigo-600 font-bold' : 'text-gray-400'}`}>
                  {scanningProgress.step > 2 ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : scanningProgress.step === 2 ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Clock className="w-3.5 h-3.5" />}
                  <span>2. Matching Against Master Answer Key</span>
                </div>
                <div className={`flex items-center gap-2 ${scanningProgress.step >= 3 ? 'text-indigo-600 font-bold' : 'text-gray-400'}`}>
                  {scanningProgress.step >= 3 ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Clock className="w-3.5 h-3.5" />}
                  <span>3. Calculating Marks &amp; Highlighting Mistakes</span>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* ========================================================================= */}
      {/* 3D. MASTER QUESTION PAPER & MODEL ANSWER KEY MODAL                        */}
      {/* ========================================================================= */}
      {showMasterKeyModal &&
        createPortal(
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-900/75 backdrop-blur-md animate-fade-in overflow-y-auto">
            <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 p-6 sm:p-7 max-w-3xl w-full space-y-5 shadow-2xl max-h-[90vh] overflow-y-auto animate-scale-up">
              <div className="flex items-center justify-between pb-4 border-b border-gray-100 dark:border-gray-800">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-2xl bg-emerald-600 text-white">
                    <KeyRound className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-gray-900 dark:text-gray-50">
                      Correct Q&amp;A Key &amp; Rubric — {activeSubject.subject} ({activeSubject.subjectCode})
                    </h3>
                    <p className="text-xs text-gray-500">{activeSubject.examTitle} &bull; Max Marks: {activeSubject.maxScore}</p>
                  </div>
                </div>
                <button onClick={() => setShowMasterKeyModal(false)} className="p-1.5 text-gray-400 hover:text-gray-700 cursor-pointer">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div>
                  <span className="font-bold text-emerald-900 dark:text-emerald-100 flex items-center gap-1.5">
                    <FileCheck2 className="w-4 h-4 text-emerald-600" />
                    {customAnswerKeyFile ? `Uploaded Key: ${customAnswerKeyFile.name} (${customAnswerKeyFile.size})` : activeSubject.rubricOverview}
                  </span>
                </div>
                <button
                  onClick={() => answerKeyInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold bg-white dark:bg-gray-900 text-emerald-700 dark:text-emerald-300 border border-emerald-300 shrink-0 cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload Custom Key</span>
                </button>
              </div>

              <div className="space-y-3">
                {activeSubject.questions.map((item, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-800/40 border border-gray-200 dark:border-gray-800 space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-indigo-600 dark:text-indigo-400">
                        {item.qNo}: {item.topic}
                      </span>
                      <span className="font-mono font-bold px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                        {item.maxMarks} Marks
                      </span>
                    </div>
                    <p className="font-medium text-gray-800 dark:text-gray-200">{item.questionText}</p>
                    <p className="text-emerald-900 dark:text-emerald-200 bg-emerald-50/70 dark:bg-emerald-950/30 p-2.5 rounded-xl border border-emerald-100 dark:border-emerald-900">
                      <strong>Correct Answer:</strong> {item.correctAnswer}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex justify-end pt-2">
                <button onClick={() => setShowMasterKeyModal(false)} className="px-5 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white cursor-pointer">
                  Close
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* ========================================================================= */}
      {/* 3E. JARVIS AI EXPLANATION MODAL                                           */}
      {/* ========================================================================= */}
      {activeJarvisModal &&
        createPortal(
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-900/75 backdrop-blur-md animate-fade-in overflow-y-auto">
            <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 p-6 max-w-2xl w-full space-y-4 shadow-2xl animate-scale-up">
              <div className="flex items-center justify-between pb-3 border-b border-gray-100 dark:border-gray-800">
                <div className="flex items-center gap-2.5">
                  <div className="p-2.5 rounded-2xl bg-teal-600 text-white">
                    <Bot className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-gray-900 dark:text-gray-50">
                      Jarvis AI Mistake Explanation
                    </h3>
                    <p className="text-xs text-gray-500">
                      {activeJarvisModal.studentName} &bull; {activeJarvisModal.question.qNo}: {activeJarvisModal.question.topic}
                    </p>
                  </div>
                </div>
                <button onClick={() => setActiveJarvisModal(null)} className="p-1.5 text-gray-400 hover:text-gray-600 cursor-pointer">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {jarvisLoading ? (
                <div className="py-10 text-center space-y-2">
                  <RefreshCw className="w-8 h-8 text-teal-600 animate-spin mx-auto" />
                  <p className="text-xs text-gray-500">Jarvis is explaining the mistake in simple words...</p>
                </div>
              ) : (
                <div className="space-y-3 text-xs">
                  <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
                    <strong className="text-rose-700 dark:text-rose-300 block mb-1">Why Marks Were Lost:</strong>
                    <p className="text-rose-900 dark:text-rose-100">{activeJarvisModal.question.deductionDetails}</p>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900">
                    <strong className="text-emerald-800 dark:text-emerald-300 block mb-1">Exact Correct Answer:</strong>
                    <p className="text-gray-800 dark:text-gray-200">{activeJarvisModal.question.correctAnswer}</p>
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <button onClick={() => setActiveJarvisModal(null)} className="px-4 py-2 rounded-xl text-xs font-bold bg-gray-100 text-gray-700 cursor-pointer">
                      Close
                    </button>
                    <button
                      onClick={() => {
                        const modalData = activeJarvisModal;
                        setActiveJarvisModal(null);
                        handleNavigateToJarvis({ studentName: modalData.studentName, subject: modalData.subjectName, examTitle: activeSubject.examTitle }, modalData.question);
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Open Full Jarvis Chat</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};

export default TeacherPresentationSimulator;
