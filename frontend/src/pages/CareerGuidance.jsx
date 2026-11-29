import React, { useEffect, useState } from 'react';
import { studentApi } from '../api/client';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { Alert } from '../components/Alert';
import {
  Compass,
  Calendar,
  Layers,
  AlertTriangle,
  CheckCircle2,
  BookOpen,
  ArrowRight,
  Bot,
  FileText,
  Target,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Clock,
  Briefcase,
  GraduationCap,
  Cpu,
  Database,
  Network,
  Code,
  Check,
  ExternalLink,
  BookMarked,
  Award,
  Filter,
  Flame
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

// ============================================================================
// SUBJECT-SPECIFIC ACADEMIC ROADMAP CURRICULUM (SEMESTER 5 — 24-WEEK TERM)
// ============================================================================
const SUBJECT_ROADMAPS = [
  {
    id: 'os',
    name: 'Operating Systems',
    code: 'CS501',
    credits: 4,
    faculty: 'Prof. Ada Lovelace',
    badgeColor: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800',
    icon: Cpu,
    progressPercent: 50,
    currentUnit: 'Unit 3: Process Synchronization & Deadlocks',
    modules: [
      {
        month: 'Month 1',
        weeks: 'Week 1–4',
        unitNumber: 'Unit 1',
        title: 'OS Architecture, System Calls & Process States',
        status: 'COMPLETED',
        mastery: 88,
        topics: ['Dual-mode Operation & Kernel Space', 'Process Control Block (PCB)', 'fork(), exec(), wait() System Calls', 'CPU Context Switching Dynamics'],
        labPractical: 'Lab 1: POSIX Process Creation & Shell Script Automation',
        textbookRef: 'Silberschatz & Galvin: Chapters 1–3',
        hasExamGap: false
      },
      {
        month: 'Month 2',
        weeks: 'Week 5–8',
        unitNumber: 'Unit 2',
        title: 'CPU Scheduling Algorithms & Threading',
        status: 'COMPLETED',
        mastery: 82,
        topics: ['FCFS, SJF & Shortest Remaining Time', 'Round Robin Quantum Calibration', 'Multilevel Feedback Queues', 'POSIX Pthreads & User vs Kernel Threads'],
        labPractical: 'Lab 2: Simulation of Scheduling Queues in C/Python',
        textbookRef: 'Silberschatz & Galvin: Chapter 4–5',
        hasExamGap: false
      },
      {
        month: 'Month 3',
        weeks: 'Week 9–12',
        unitNumber: 'Unit 3',
        title: 'Process Synchronization & Deadlock Dynamics',
        status: 'IN_PROGRESS',
        mastery: 38,
        topics: ['Critical Section & Peterson’s Algorithm', 'Counting & Binary Semaphores', 'Banker’s Algorithm & Safe Sequences', 'Resource Allocation Graphs (RAG)'],
        labPractical: 'Lab 3: Producer-Consumer & Reader-Writer Semaphore Locks',
        textbookRef: 'Silberschatz & Galvin: Chapters 6–7',
        hasExamGap: true,
        gapWarning: 'Identified Misconception in Midterm: Confused Safe State with Deadlock-Free State in Q3 (-7 marks). Focus on safety matrix validation.'
      },
      {
        month: 'Month 4',
        weeks: 'Week 13–16',
        unitNumber: 'Unit 4',
        title: 'Main Memory Management, Paging & Segmentation',
        status: 'UPCOMING',
        mastery: 65,
        topics: ['Logical vs Physical Address Space', 'Hardware TLB Hit/Miss Ratio', 'Hierarchical & Inverted Page Tables', 'Memory Protection & Shared Pages'],
        labPractical: 'Lab 4: Virtual Address to Physical Frame Translation Simulation',
        textbookRef: 'Silberschatz & Galvin: Chapter 8',
        hasExamGap: false
      },
      {
        month: 'Month 5',
        weeks: 'Week 17–20',
        unitNumber: 'Unit 5',
        title: 'Virtual Memory Page Replacement & File Systems',
        status: 'UPCOMING',
        mastery: 60,
        topics: ['Demand Paging & Page Fault Routine', 'FIFO, LRU & Optimal Page Replacement', "Belady's Anomaly & Working Set Model", 'Unix Inode Architecture & File Allocation'],
        labPractical: 'Lab 5: Page Replacement Algorithm Benchmark Lab',
        textbookRef: 'Silberschatz & Galvin: Chapters 9–11',
        hasExamGap: false
      },
      {
        month: 'Month 6',
        weeks: 'Week 21–24',
        unitNumber: 'Unit 6',
        title: 'Secondary Storage, Disk Scheduling & University Finals',
        status: 'UPCOMING',
        mastery: 70,
        topics: ['Disk Scheduling (SSTF, SCAN, C-LOOK)', 'RAID Configurations (0, 1, 5, 6)', 'Comprehensive 5-Year University Paper Solves', 'End-Semester University Theory & Viva Examination'],
        labPractical: 'Lab 6: Comprehensive OS Lab Practical Examination',
        textbookRef: 'Silberschatz & Galvin: Chapters 12–14',
        hasExamGap: false
      }
    ]
  },

  {
    id: 'dbms',
    name: 'Database Management Systems',
    code: 'CS502',
    credits: 4,
    faculty: 'Prof. Alan Turing',
    badgeColor: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
    icon: Database,
    progressPercent: 50,
    currentUnit: 'Unit 3: Physical Storage & B+ Tree Indexing',
    modules: [
      {
        month: 'Month 1',
        weeks: 'Week 1–4',
        unitNumber: 'Unit 1',
        title: 'Relational Model, ER Schemas & Complex SQL',
        status: 'COMPLETED',
        mastery: 90,
        topics: ['Entity-Relationship & Enhanced ER Mapping', 'Relational Algebra (Select, Project, Cartesian, Division)', 'Complex SQL Aggregations & Group By', 'Nested Subqueries & Correlated Subqueries'],
        labPractical: 'Lab 1: University Database Schema Design & SQL DML Drills',
        textbookRef: 'Korth, Silberschatz & Sudarshan: Chapters 1–3',
        hasExamGap: false
      },
      {
        month: 'Month 2',
        weeks: 'Week 5–8',
        unitNumber: 'Unit 2',
        title: 'Functional Dependencies & Database Normalization',
        status: 'COMPLETED',
        mastery: 84,
        topics: ["Armstrong's Inference Axioms", 'Attribute Closure & Canonical Cover', '1NF, 2NF, 3NF & Boyce-Codd (BCNF)', 'Lossless Join & Dependency Preservation Proofs'],
        labPractical: 'Lab 2: Normalization Decomposition & Functional Dependency Analysis',
        textbookRef: 'Korth, Silberschatz & Sudarshan: Chapter 7',
        hasExamGap: false
      },
      {
        month: 'Month 3',
        weeks: 'Week 9–12',
        unitNumber: 'Unit 3',
        title: 'Physical File Organization & B+ Tree Indexing',
        status: 'IN_PROGRESS',
        mastery: 54,
        topics: ['Primary, Clustered & Unclustered Indexes', 'B-Tree vs B+ Tree Structural Properties', 'B+ Tree Node Insertion, Leaf Splitting & Key Propagation', 'Hash-based Indexing & Extendible Hashing'],
        labPractical: 'Lab 3: Query Execution Plan Profiling (EXPLAIN ANALYZE) & Index Tuning',
        textbookRef: 'Korth, Silberschatz & Sudarshan: Chapters 11–12',
        hasExamGap: true,
        gapWarning: 'Identified Misconception: Leaf Node Splitting & Key Promotion on Midterm Question 3. Practice B+ Tree splits.'
      },
      {
        month: 'Month 4',
        weeks: 'Week 13–16',
        unitNumber: 'Unit 4',
        title: 'Transaction Management & ACID Principles',
        status: 'UPCOMING',
        mastery: 68,
        topics: ['Atomicity, Consistency, Isolation & Durability', 'Conflict Serializability & Precedence Graphs', 'View Serializability & NP-Completeness', 'Recoverable & Cascadeless Transaction Schedules'],
        labPractical: 'Lab 4: Concurrent Transaction Execution & Isolation Levels',
        textbookRef: 'Korth, Silberschatz & Sudarshan: Chapter 14',
        hasExamGap: false
      },
      {
        month: 'Month 5',
        weeks: 'Week 17–20',
        unitNumber: 'Unit 5',
        title: 'Concurrency Control Protocols & Crash Recovery',
        status: 'UPCOMING',
        mastery: 60,
        topics: ['Two-Phase Locking (Basic, Strict & Rigorous 2PL)', 'Timestamp-Based Ordering & Thomas Write Rule', 'Write-Ahead Logging (WAL) Protocol', 'ARIES Crash Recovery Algorithm (Analysis, Redo, Undo)'],
        labPractical: 'Lab 5: Deadlock Detection & Lock Manager Emulation',
        textbookRef: 'Korth, Silberschatz & Sudarshan: Chapters 15–16',
        hasExamGap: false
      },
      {
        month: 'Month 6',
        weeks: 'Week 21–24',
        unitNumber: 'Unit 6',
        title: 'Distributed Databases, NoSQL & University Finals',
        status: 'UPCOMING',
        mastery: 72,
        topics: ['CAP Theorem & Distributed Commit (2PC, 3PC)', 'Document & Key-Value Stores (MongoDB / Redis)', 'End-Semester Comprehensive Revision & Previous Papers', 'University End-Semester DBMS Practical & Theory Examination'],
        labPractical: 'Lab 6: End-Semester Database Application Project Defense',
        textbookRef: 'Korth, Silberschatz & Sudarshan: Chapters 19–20',
        hasExamGap: false
      }
    ]
  },

  {
    id: 'dsa',
    name: 'Data Structures & Algorithms',
    code: 'CS503',
    credits: 4,
    faculty: 'Prof. Sarah Connor',
    badgeColor: 'bg-purple-50 text-purple-700 dark:bg-purple-950 dark:text-purple-300 border-purple-200 dark:border-purple-800',
    icon: Layers,
    progressPercent: 50,
    currentUnit: 'Unit 3: Self-Balancing Trees & Priority Queues',
    modules: [
      {
        month: 'Month 1',
        weeks: 'Week 1–4',
        unitNumber: 'Unit 1',
        title: 'Asymptotic Analysis & Linear Structures',
        status: 'COMPLETED',
        mastery: 92,
        topics: ['Big-O, Omega, Theta & Master Theorem', 'Singly & Doubly Linked List Inversions', 'Monotonic Stacks & Circular Queues', 'Amortized Analysis of Dynamic Arrays'],
        labPractical: 'Lab 1: Memory-Efficient Linked Lists & Stack Applications',
        textbookRef: 'Cormen, Leiserson, Rivest & Stein (CLRS): Chapters 1–4',
        hasExamGap: false
      },
      {
        month: 'Month 2',
        weeks: 'Week 5–8',
        unitNumber: 'Unit 2',
        title: 'Binary Trees & Binary Search Trees (BST)',
        status: 'COMPLETED',
        mastery: 74,
        topics: ['Tree Traversals (DFS, BFS Level Order)', 'BST Insertion & Search Optimization', 'BST Node Deletion (In-order Successor / Predecessor)', 'Lowest Common Ancestor (LCA) in BST'],
        labPractical: 'Lab 2: Binary Search Tree Implementation & Deletion Verification',
        textbookRef: 'CLRS: Chapters 10 & 12',
        hasExamGap: true,
        gapWarning: 'Identified Misconception: Replaced 2-child deleted node with wrong leaf on CIA-1. Master In-order Successor substitution.'
      },
      {
        month: 'Month 3',
        weeks: 'Week 9–12',
        unitNumber: 'Unit 3',
        title: 'Self-Balancing Trees & Priority Heaps',
        status: 'IN_PROGRESS',
        mastery: 48,
        topics: ['AVL Tree Rotations (LL, RR, LR, RL)', 'Red-Black Tree Invariants & Color Flips', 'Binary Heaps (Max-Heapify, Min-Heap)', 'Priority Queue & Heap Sort Runtime Analysis'],
        labPractical: 'Lab 3: AVL Tree Rotations & Heap Priority Scheduler',
        textbookRef: 'CLRS: Chapters 6 & 13',
        hasExamGap: true,
        gapWarning: 'Exam Deduction: Missed double rotation sequence on Left-Right (LR) imbalance. Review AVL rotation mechanics.'
      },
      {
        month: 'Month 4',
        weeks: 'Week 13–16',
        unitNumber: 'Unit 4',
        title: 'Graph Algorithms & Shortest Path Paradigms',
        status: 'UPCOMING',
        mastery: 65,
        topics: ['Adjacency List/Matrix & Connected Components', 'Breadth-First Search (BFS) & Depth-First Search (DFS)', 'Topological Sorting & Cycle Detection', "Dijkstra's Algorithm & Bellman-Ford Shortest Paths"],
        labPractical: 'Lab 4: Graph Routing & Maze Pathfinding in Python/C++',
        textbookRef: 'CLRS: Chapters 22–24',
        hasExamGap: false
      },
      {
        month: 'Month 5',
        weeks: 'Week 17–20',
        unitNumber: 'Unit 5',
        title: 'Dynamic Programming & Greedy Algorithms',
        status: 'UPCOMING',
        mastery: 58,
        topics: ['Overlapping Subproblems & Optimal Substructure', '0/1 Knapsack & Unbounded Knapsack', 'Longest Common Subsequence (LCS) & Edit Distance', "Kruskal's & Prim's Minimum Spanning Tree (MST)"],
        labPractical: 'Lab 5: Dynamic Programming Memoization vs Tabulation Benchmarks',
        textbookRef: 'CLRS: Chapters 15–16 & 23',
        hasExamGap: false
      },
      {
        month: 'Month 6',
        weeks: 'Week 21–24',
        unitNumber: 'Unit 6',
        title: 'Placement Technical Coding & University Finals',
        status: 'UPCOMING',
        mastery: 75,
        topics: ['LeetCode Medium/Hard Pattern Review', 'System Problem Solving & Whiteboard Coding', 'Mock Vivas & University Practical Exams', 'End-Semester University Comprehensive Theory Examination'],
        labPractical: 'Lab 6: Final Coding Viva Voce & Timed Competitive Mock',
        textbookRef: 'CLRS: Comprehensive Exercises',
        hasExamGap: false
      }
    ]
  },

  {
    id: 'cn',
    name: 'Computer Networks',
    code: 'CS504',
    credits: 3,
    faculty: 'Prof. Sarah Connor',
    badgeColor: 'bg-teal-50 text-teal-700 dark:bg-teal-950 dark:text-teal-300 border-teal-200 dark:border-teal-800',
    icon: Network,
    progressPercent: 40,
    currentUnit: 'Unit 3: Network Layer & CIDR Subnetting',
    modules: [
      {
        month: 'Month 1',
        weeks: 'Week 1–4',
        unitNumber: 'Unit 1',
        title: 'Network Architecture & Physical Layer',
        status: 'COMPLETED',
        mastery: 86,
        topics: ['OSI 7-Layer Architecture vs TCP/IP Protocol Stack', 'Circuit Switching vs Packet Switching', 'Transmission Media & Modulation Techniques', 'Throughput, Bandwidth, Propagation & Transmission Delay'],
        labPractical: 'Lab 1: Wireshark Packet Inspection & Ethernet Cable Crimping',
        textbookRef: 'Tanenbaum & Wetherall: Chapters 1–2',
        hasExamGap: false
      },
      {
        month: 'Month 2',
        weeks: 'Week 5–8',
        unitNumber: 'Unit 2',
        title: 'Data Link Layer, Framing & Error Control',
        status: 'COMPLETED',
        mastery: 80,
        topics: ['Framing (Bit & Byte Stuffing)', 'Error Detection (CRC Polynomials & Checksum)', 'Sliding Window Protocols (Go-Back-N, Selective Repeat)', 'CSMA/CD & Ethernet Collision Resolution'],
        labPractical: 'Lab 2: Simulation of Sliding Window ARQ Protocols in NS2/Python',
        textbookRef: 'Tanenbaum & Wetherall: Chapter 3',
        hasExamGap: false
      },
      {
        month: 'Month 3',
        weeks: 'Week 9–12',
        unitNumber: 'Unit 3',
        title: 'Network Layer, IPv4/IPv6 & CIDR Subnetting',
        status: 'IN_PROGRESS',
        mastery: 62,
        topics: ['IPv4 Header Fields & Fragmentation', 'CIDR Classless Addressing & Subnet Masking', 'Address Resolution Protocol (ARP) & DHCP', 'Distance Vector (RIP) vs Link State (OSPF) Routing'],
        labPractical: 'Lab 3: Cisco Packet Tracer Subnet Topology & Router Configuration',
        textbookRef: 'Tanenbaum & Wetherall: Chapter 5',
        hasExamGap: false
      },
      {
        month: 'Month 4',
        weeks: 'Week 13–16',
        unitNumber: 'Unit 4',
        title: 'Transport Layer Protocols (TCP & UDP)',
        status: 'UPCOMING',
        mastery: 60,
        topics: ['TCP 3-Way Handshake & Connection Teardown', 'TCP Flow Control & Sliding Window', 'Congestion Control: Slow Start, AIMD & Tahoe/Reno', 'UDP Header Simplicity & Real-Time Media Streaming'],
        labPractical: 'Lab 4: Client-Server Socket Programming in Python/C',
        textbookRef: 'Tanenbaum & Wetherall: Chapter 6',
        hasExamGap: false
      },
      {
        month: 'Month 5',
        weeks: 'Week 17–20',
        unitNumber: 'Unit 5',
        title: 'Application Layer Protocols & DNS',
        status: 'UPCOMING',
        mastery: 65,
        topics: ['Domain Name System (DNS) Resolution Hierarchy', 'HTTP/1.1 vs HTTP/2 vs HTTP/3 (QUIC)', 'Email Protocols: SMTP, POP3, IMAP', 'Network Address Translation (NAT) & Proxies'],
        labPractical: 'Lab 5: Multi-threaded Web Server Implementation',
        textbookRef: 'Tanenbaum & Wetherall: Chapter 7',
        hasExamGap: false
      },
      {
        month: 'Month 6',
        weeks: 'Week 21–24',
        unitNumber: 'Unit 6',
        title: 'Network Security, TLS & University Finals',
        status: 'UPCOMING',
        mastery: 70,
        topics: ['Symmetric & Asymmetric Encryption (AES, RSA)', 'TLS/SSL Cryptographic Handshake', 'Firewalls, Intrusion Detection Systems (IDS)', 'End-Semester University Comprehensive Theory Examination'],
        labPractical: 'Lab 6: End-Semester Networks Practical Examination',
        textbookRef: 'Tanenbaum & Wetherall: Chapter 8',
        hasExamGap: false
      }
    ]
  },

  {
    id: 'se',
    name: 'Software Engineering & System Design',
    code: 'CS505',
    credits: 3,
    faculty: 'Prof. Alan Turing',
    badgeColor: 'bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300 border-amber-200 dark:border-amber-800',
    icon: Code,
    progressPercent: 40,
    currentUnit: 'Unit 3: Software Design Patterns & Clean Architecture',
    modules: [
      {
        month: 'Month 1',
        weeks: 'Week 1–4',
        unitNumber: 'Unit 1',
        title: 'SDLC Methodologies & Agile Scrum',
        status: 'COMPLETED',
        mastery: 88,
        topics: ['Waterfall vs Spiral vs Agile Scrum', 'User Stories, Acceptance Criteria & Story Points', 'Sprint Planning, Daily Standups & Retrospectives', 'Git Branching Strategies & Pull Request Reviews'],
        labPractical: 'Lab 1: Agile Sprint Board Setup & GitHub Workflow Simulation',
        textbookRef: 'Pressman & Maxim: Chapters 1–3',
        hasExamGap: false
      },
      {
        month: 'Month 2',
        weeks: 'Week 5–8',
        unitNumber: 'Unit 2',
        title: 'UML Modeling & Object-Oriented Analysis',
        status: 'COMPLETED',
        mastery: 82,
        topics: ['Use Case Diagrams & Actor Specifications', 'Class Diagrams & Object Relationships', 'Sequence Diagrams & Dynamic Interactions', 'State Machine & Activity Diagrams'],
        labPractical: 'Lab 2: UML Modeling for an E-Commerce Platform using PlantUML',
        textbookRef: 'Pressman & Maxim: Chapters 8–9',
        hasExamGap: false
      },
      {
        month: 'Month 3',
        weeks: 'Week 9–12',
        unitNumber: 'Unit 3',
        title: 'Software Design Patterns & SOLID Principles',
        status: 'IN_PROGRESS',
        mastery: 60,
        topics: ['SOLID Principles (Single Responsibility to Dependency Inversion)', 'Creational Patterns (Factory Method, Singleton, Builder)', 'Structural Patterns (Adapter, Decorator, Facade)', 'Behavioral Patterns (Observer, Strategy, Command)'],
        labPractical: 'Lab 3: Refactoring Legacy Codebase using Design Patterns',
        textbookRef: 'Gang of Four (GoF) / Pressman: Chapter 12',
        hasExamGap: false
      },
      {
        month: 'Month 4',
        weeks: 'Week 13–16',
        unitNumber: 'Unit 4',
        title: 'Software Testing, Quality Assurance & CI/CD',
        status: 'UPCOMING',
        mastery: 65,
        topics: ['Unit Testing (JUnit / Mockito)', 'Integration & End-to-End Testing (Selenium / Cypress)', 'Test-Driven Development (TDD) Paradigm', 'Continuous Integration / Continuous Deployment (CI/CD)'],
        labPractical: 'Lab 4: Automated CI/CD Pipeline with GitHub Actions & Code Coverage',
        textbookRef: 'Pressman & Maxim: Chapters 19–20',
        hasExamGap: false
      },
      {
        month: 'Month 5',
        weeks: 'Week 17–20',
        unitNumber: 'Unit 5',
        title: 'Scalable System Design & Cloud Microservices',
        status: 'UPCOMING',
        mastery: 58,
        topics: ['Monolithic vs Microservices Architecture', 'RESTful API Design & OpenAPI Specifications', 'API Gateways, Load Balancers & Reverse Proxies', 'Horizontal vs Vertical Scaling & In-Memory Caching (Redis)'],
        labPractical: 'Lab 5: Containerizing Microservices with Docker & Docker Compose',
        textbookRef: 'Martin Kleppmann: Designing Data-Intensive Applications',
        hasExamGap: false
      },
      {
        month: 'Month 6',
        weeks: 'Week 21–24',
        unitNumber: 'Unit 6',
        title: 'Capstone Project Defense & University Finals',
        status: 'UPCOMING',
        mastery: 72,
        topics: ['Capstone Architecture Presentation', 'Code Review, Security & Performance Audit', 'Technical Documentation & Swagger Artifacts', 'End-Semester University Project Defense & Theory Exam'],
        labPractical: 'Lab 6: Final Capstone Software Engineering Project Defense',
        textbookRef: 'Pressman & Maxim: Capstone Guidelines',
        hasExamGap: false
      }
    ]
  }
];

export const CareerGuidance = () => {
  const [recs, setRecs] = useState([]);
  const [examPapers, setExamPapers] = useState([]);
  const [enrolledSubjects, setEnrolledSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expandedWeakConcept, setExpandedWeakConcept] = useState(null);
  const [expandedRecId, setExpandedRecId] = useState(null);

  // Subject Roadmap State
  const [selectedSubjectId, setSelectedSubjectId] = useState('ALL'); // 'ALL' | 'os' | 'dbms' | 'dsa' | 'cn' | 'se'
  const [roadmapFilter, setRoadmapFilter] = useState('ALL'); // 'ALL' | 'IN_PROGRESS' | 'COMPLETED' | 'UPCOMING'
  const [expandedModuleKey, setExpandedModuleKey] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    fetchGuidanceData();
  }, []);

  const fetchGuidanceData = async () => {
    try {
      setLoading(true);
      setError(null);
      const [recsRes, papersRes, subjectsRes] = await Promise.all([
        studentApi.getRecommendations(),
        studentApi.getExamPapers().catch(() => ({ success: false, data: [] })),
        studentApi.getSubjects().catch(() => ({ success: false, data: [] }))
      ]);

      if (recsRes.success) {
        setRecs(recsRes.data || []);
      } else {
        setError(recsRes.message);
      }

      if (papersRes.success && Array.isArray(papersRes.data)) {
        setExamPapers(papersRes.data);
      }

      if (subjectsRes.success && Array.isArray(subjectsRes.data)) {
        setEnrolledSubjects(subjectsRes.data);
      }
    } catch (err) {
      setError(err.message || 'Failed to load career guidance and roadmap.');
    } finally {
      setLoading(false);
    }
  };

  // Extract weak concepts from evaluated exam papers
  const examWeakTopics = [];
  examPapers.forEach((paper) => {
    let mistakes = [];
    try {
      mistakes = typeof paper.mistakesJson === 'string' ? JSON.parse(paper.mistakesJson) : paper.mistakesJson || [];
    } catch (e) {}

    mistakes.forEach((m) => {
      examWeakTopics.push({
        paperTitle: paper.examTitle,
        subjectName: paper.subjectName,
        topicName: m.topic || 'Core Concept',
        diagnosis: m.errorReason || 'Conceptual mistake identified in paper',
        marksLost: m.marksLost || 2,
        action: m.suggestedReview || 'Review lecture notes and practice worked examples'
      });
    });
  });

  const activeSubject = SUBJECT_ROADMAPS.find((s) => s.id === selectedSubjectId);

  if (loading) {
    return <LoadingSpinner size="lg" text="Loading your career roadmap and multi-subject guidance..." />;
  }

  if (error) {
    return <Alert type="error" title="Error Loading Guidance" message={error} />;
  }

  return (
    <div className="space-y-8 max-w-7xl mx-auto animate-fade-in pb-12">
      {/* ========================================================================= */}
      {/* 1. PAGE HEADER                                                            */}
      {/* ========================================================================= */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-gray-200 dark:border-gray-800 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 shadow-xs">
              <Compass className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              <span>Multi-Subject Academic Progression &amp; Career Roadmap</span>
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-gray-50 tracking-tight">
            Academic Roadmaps &amp; Semester Plan
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 max-w-3xl leading-relaxed">
            Personalized syllabus progressions across all your enrolled courses, prioritized exam remediation, and unit-by-unit milestone tracking.
          </p>
        </div>

        <Link
          to="/student/today-plan"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 shadow-xs transition shrink-0 cursor-pointer"
        >
          <span>Today's Daily Plan</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* ========================================================================= */}
      {/* 2. WEAK CONCEPTS IDENTIFIED THROUGH QUIZZES AND EXAM PAPERS              */}
      {/* ========================================================================= */}
      <div className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 dark:border-gray-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-gray-900 dark:text-gray-50 flex items-center gap-2">
                <span>Weak Concepts Identified from Quizzes &amp; Exam Papers</span>
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-full bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300">
                  {examWeakTopics.length > 0 ? `${examWeakTopics.length} Points of Loss` : 'Evaluated'}
                </span>
              </h2>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Targeted practice recommendations derived directly from questions where marks were deducted
              </p>
            </div>
          </div>

          <Link
            to="/student/results"
            className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1 self-start sm:self-auto"
          >
            <span>View All Evaluated Papers</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {examWeakTopics.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {examWeakTopics.map((item, idx) => {
              const isExpanded = expandedWeakConcept === idx;
              return (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-800/40 border border-gray-200 dark:border-gray-700/80 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0" />
                      <span className="text-xs font-bold text-gray-900 dark:text-gray-100 truncate">
                        {item.topicName}
                      </span>
                      <span className="text-[10px] text-gray-400 truncate hidden sm:inline">
                        ({item.paperTitle})
                      </span>
                    </div>
                    <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-rose-100 dark:bg-rose-950/80 text-rose-700 dark:text-rose-300 shrink-0">
                      Lost {item.marksLost}m
                    </span>
                  </div>

                  {/* Progressive Disclosure Toggle */}
                  <button
                    type="button"
                    onClick={() => setExpandedWeakConcept(isExpanded ? null : idx)}
                    className="text-[11px] font-bold text-rose-600 dark:text-rose-400 hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <span>{isExpanded ? 'Hide diagnostic reason' : 'Why marks were lost'}</span>
                    {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>

                  {isExpanded && (
                    <div className="text-xs text-gray-600 dark:text-gray-300 space-y-1.5 p-3 rounded-xl bg-white dark:bg-gray-900 border border-rose-100 dark:border-rose-900/40 animate-fade-in">
                      <p className="text-[11px] leading-relaxed text-gray-700 dark:text-gray-300">
                        <strong className="text-rose-600 dark:text-rose-400">Where You Got Stuck:</strong> {item.diagnosis}
                      </p>
                      <p className="text-[11px] leading-relaxed text-emerald-700 dark:text-emerald-400">
                        <strong className="text-emerald-800 dark:text-emerald-300">How to Fix It:</strong> {item.action}
                      </p>
                    </div>
                  )}

                  <div className="pt-2 border-t border-gray-200/60 dark:border-gray-700/60 flex items-center justify-between text-xs">
                    <Link
                      to={`/student/materials?topic=${encodeURIComponent(item.topicName)}&autoOpen=true`}
                      className="text-xs font-semibold text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 flex items-center gap-1"
                    >
                      <BookOpen className="w-3.5 h-3.5 text-indigo-500" />
                      <span>Notes</span>
                    </Link>

                    <div className="flex items-center gap-2">
                      <Link
                        to={`/student/assistant?topic=${encodeURIComponent(item.topicName)}&prompt=${encodeURIComponent(`On my exam paper, I lost marks on ${item.topicName} due to: "${item.diagnosis}". Please teach me step-by-step how to solve this correctly.`)}`}
                        className="px-2.5 py-1 bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800 rounded-lg text-xs font-bold hover:bg-teal-100 transition flex items-center gap-1"
                      >
                        <Bot className="w-3.5 h-3.5" />
                        <span>Jarvis</span>
                      </Link>

                      <Link
                        to={`/student/quizzes?topic=${encodeURIComponent(item.topicName)}&autoStart=true`}
                        className="px-3 py-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold shadow-xs transition flex items-center gap-1"
                      >
                        <span>Practise</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="p-6 text-center bg-gray-50 dark:bg-gray-800/40 rounded-2xl border border-gray-200 dark:border-gray-700/80 space-y-2">
            <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto" />
            <h3 className="text-xs font-bold text-gray-800 dark:text-gray-200">No Critical Exam Misconceptions</h3>
            <p className="text-xs text-gray-500 max-w-md mx-auto">
              Your test answers reflect solid grasp of assessed topics. Continue with practice problems to maintain your edge.
            </p>
          </div>
        )}
      </div>

      {/* ========================================================================= */}
      {/* 3. CORE COURSE TOPICS FOR REVISION                                        */}
      {/* ========================================================================= */}
      <div className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs space-y-5">
        <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-gray-900 dark:text-gray-50">
                Core Course Topics for Revision
              </h2>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Prioritized checklist of key concepts requiring review to build robust exam readiness
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {recs.slice(0, 6).map((rec) => {
            const isRecOpen = expandedRecId === rec.id;
            return (
              <div
                key={rec.id}
                className="p-4 rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-950/40 space-y-3 flex flex-col justify-between hover:border-indigo-300 dark:hover:border-indigo-700 transition"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                      {rec.topic?.subject?.name || 'Computer Science'}
                    </span>
                    <span className="text-[11px] text-gray-400 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> ~{rec.estimatedMinutes || 15}m
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-gray-900 dark:text-gray-50">
                    {rec.topic?.name}
                  </h3>

                  {isRecOpen ? (
                    <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed animate-fade-in">
                      {rec.explanation}
                    </p>
                  ) : null}

                  <button
                    type="button"
                    onClick={() => setExpandedRecId(isRecOpen ? null : rec.id)}
                    className="text-[11px] font-semibold text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 flex items-center gap-1 cursor-pointer"
                  >
                    <span>{isRecOpen ? 'Hide' : 'Details'}</span>
                    {isRecOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>
                </div>

                <div className="pt-2 border-t border-gray-100 dark:border-gray-800/80 flex items-center justify-between">
                  <Link
                    to={`/student/materials?topic=${encodeURIComponent(rec.topic?.name || '')}&autoOpen=true`}
                    className="text-xs font-semibold text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400"
                  >
                    Notes
                  </Link>

                  <Link
                    to={`/student/quizzes?topic=${encodeURIComponent(rec.topic?.name || '')}&autoStart=true`}
                    className="inline-flex items-center gap-1 px-3 py-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold shadow-xs transition"
                  >
                    <span>Practice</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 4. CURRENT SEMESTER ACADEMIC ROADMAPS (INDIVIDUAL ROADMAPS FOR ALL SUBJECTS) */}
      {/* ========================================================================= */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs space-y-6">
        {/* Section Title & Description */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-gray-100 dark:border-gray-800 pb-5">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-indigo-600 text-white shadow-md shadow-indigo-500/20">
              <Calendar className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg sm:text-xl font-black text-gray-900 dark:text-gray-50 tracking-tight">
                  Subject-Specific Academic Roadmaps
                </h2>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
                  Semester 5
                </span>
              </div>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-0.5">
                Each enrolled subject has its own dedicated 24-week syllabus progression, unit milestones, textbook readings, and lab targets.
              </p>
            </div>
          </div>

          <span className="text-xs font-mono font-bold px-3 py-1.5 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 self-start lg:self-center">
            24-Week Term &bull; 5 Enrolled Courses
          </span>
        </div>

        {/* ======================================================================= */}
        {/* SUBJECT SELECTOR BAR (PILL BUTTONS)                                     */}
        {/* ======================================================================= */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4 text-indigo-500" />
              <span>Select Subject Roadmap:</span>
            </span>

            {/* Filter Milestones by status */}
            <div className="flex items-center gap-1 text-xs">
              <span className="text-gray-400 mr-1 hidden sm:inline">Filter:</span>
              {[
                { id: 'ALL', label: 'All Units' },
                { id: 'IN_PROGRESS', label: 'Active Focus' },
                { id: 'COMPLETED', label: 'Completed' },
                { id: 'UPCOMING', label: 'Upcoming' }
              ].map((f) => (
                <button
                  key={f.id}
                  onClick={() => setRoadmapFilter(f.id)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer ${
                    roadmapFilter === f.id
                      ? 'bg-indigo-600 text-white'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
            {/* All Subjects Overview Tab */}
            <button
              onClick={() => setSelectedSubjectId('ALL')}
              className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 shrink-0 ${
                selectedSubjectId === 'ALL'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/25 ring-2 ring-indigo-400'
                  : 'bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-750 text-gray-700 dark:text-gray-300'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>All Courses (Term Overview)</span>
            </button>

            {/* Individual Subject Buttons */}
            {SUBJECT_ROADMAPS.map((subj) => {
              const Icon = subj.icon;
              const isSelected = selectedSubjectId === subj.id;

              return (
                <button
                  key={subj.id}
                  onClick={() => setSelectedSubjectId(subj.id)}
                  className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 shrink-0 ${
                    isSelected
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/25 ring-2 ring-indigo-400'
                      : 'bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-750 text-gray-700 dark:text-gray-300'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{subj.name}</span>
                  <span className={`text-[10px] font-mono font-black px-1.5 py-0.5 rounded ${
                    isSelected ? 'bg-white/20 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
                  }`}>
                    {subj.code}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ======================================================================= */}
        {/* VIEW 1: INDIVIDUAL SUBJECT ROADMAP DETAILS                              */}
        {/* ======================================================================= */}
        {selectedSubjectId !== 'ALL' && activeSubject && (
          <div className="space-y-6 animate-fade-in">
            {/* Subject Profile Banner */}
            <div className="p-6 rounded-3xl bg-gradient-to-r from-indigo-900 via-indigo-950 to-slate-900 text-white shadow-lg border border-indigo-800/50 flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 -mr-12 -mt-12 w-48 h-48 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />

              <div className="space-y-2 relative z-10">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-white/15 text-indigo-200 border border-white/20">
                    {activeSubject.code} &bull; {activeSubject.credits} Credits
                  </span>
                  <span className="text-xs text-gray-300 font-medium">
                    Instructor: <strong>{activeSubject.faculty}</strong>
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-black text-white">
                  {activeSubject.name} — Full Course Roadmap
                </h3>
                <p className="text-xs sm:text-sm text-indigo-200 leading-relaxed max-w-2xl">
                  Currently in <strong>{activeSubject.currentUnit}</strong>. Target this month's milestones to maintain steady progress toward end-semester exams.
                </p>
              </div>

              {/* Progress Gauges */}
              <div className="flex items-center gap-4 shrink-0 relative z-10 bg-white/10 p-4 rounded-2xl border border-white/10">
                <div className="space-y-1 text-center">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-300 block">
                    Term Progress
                  </span>
                  <div className="text-2xl font-black font-mono text-white">
                    {activeSubject.progressPercent}%
                  </div>
                  <span className="text-[10px] text-emerald-300 font-semibold block">
                    Month 3 of 6
                  </span>
                </div>

                <div className="w-px h-12 bg-white/20" />

                <div className="space-y-1 text-center">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-300 block">
                    Subject Modules
                  </span>
                  <div className="text-2xl font-black font-mono text-indigo-200">
                    6 Units
                  </div>
                  <span className="text-[10px] text-gray-300 font-semibold block">
                    24 Weeks
                  </span>
                </div>
              </div>
            </div>

            {/* 6-Month Modules Timeline Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {activeSubject.modules
                .filter((m) => {
                  if (roadmapFilter === 'ALL') return true;
                  return m.status === roadmapFilter;
                })
                .map((m, idx) => {
                  const isCompleted = m.status === 'COMPLETED';
                  const isInProgress = m.status === 'IN_PROGRESS';
                  const moduleKey = `${activeSubject.id}_${idx}`;
                  const isExpanded = expandedModuleKey === moduleKey;

                  return (
                    <div
                      key={idx}
                      className={`p-5 rounded-3xl border transition-all flex flex-col justify-between space-y-4 ${
                        isInProgress
                          ? 'bg-indigo-50/70 dark:bg-indigo-950/40 border-indigo-300 dark:border-indigo-700/80 ring-2 ring-indigo-500/25 shadow-md'
                          : isCompleted
                          ? 'bg-emerald-50/40 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900/50'
                          : 'bg-gray-50/60 dark:bg-gray-800/40 border-gray-200 dark:border-gray-800'
                      }`}
                    >
                      <div className="space-y-3">
                        {/* Month & Status Badge */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-black font-mono text-indigo-600 dark:text-indigo-400">
                              {m.month}
                            </span>
                            <span className="text-[11px] font-mono text-gray-400">
                              ({m.weeks})
                            </span>
                          </div>

                          <span
                            className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1 ${
                              isInProgress
                                ? 'bg-indigo-600 text-white animate-pulse'
                                : isCompleted
                                ? 'bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300'
                                : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
                            }`}
                          >
                            {isInProgress && <Flame className="w-3 h-3 text-amber-400" />}
                            {isCompleted && <Check className="w-3 h-3 text-emerald-600" />}
                            <span>{isInProgress ? 'Active Focus' : isCompleted ? 'Completed' : 'Upcoming'}</span>
                          </span>
                        </div>

                        {/* Unit Title */}
                        <div>
                          <span className="text-[10px] font-black uppercase text-gray-400 tracking-wider">
                            {m.unitNumber}
                          </span>
                          <h4 className="text-sm font-bold text-gray-900 dark:text-gray-50 leading-snug">
                            {m.title}
                          </h4>
                        </div>

                        {/* Diagnostic Gap Warning (if student lost marks on this unit) */}
                        {m.hasExamGap && (
                          <div className="p-3 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 text-[11px] space-y-1">
                            <div className="flex items-center gap-1 font-bold text-rose-700 dark:text-rose-300">
                              <AlertTriangle className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                              <span>Evaluated Exam Gap</span>
                            </div>
                            <p className="text-rose-800 dark:text-rose-200 leading-relaxed">
                              {m.gapWarning}
                            </p>
                          </div>
                        )}

                        {/* Core Syllabus Topics List */}
                        <div className="space-y-1">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">
                            Key Competencies &amp; Topics:
                          </span>
                          <ul className="text-xs text-gray-700 dark:text-gray-300 space-y-1">
                            {m.topics.map((t, tIdx) => (
                              <li key={tIdx} className="flex items-start gap-1.5 leading-relaxed">
                                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0 mt-1.5" />
                                <span>{t}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Progressive Details Toggle */}
                        {isExpanded && (
                          <div className="p-3 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700/80 text-[11px] space-y-2 animate-fade-in">
                            <div>
                              <strong className="text-indigo-600 dark:text-indigo-400 block">Lab &amp; Practical Milestone:</strong>
                              <span className="text-gray-600 dark:text-gray-300">{m.labPractical}</span>
                            </div>
                            <div>
                              <strong className="text-gray-500 dark:text-gray-400 block">Recommended Textbook Reading:</strong>
                              <span className="text-gray-700 dark:text-gray-300">{m.textbookRef}</span>
                            </div>
                          </div>
                        )}

                        <button
                          type="button"
                          onClick={() => setExpandedModuleKey(isExpanded ? null : moduleKey)}
                          className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1 cursor-pointer"
                        >
                          <span>{isExpanded ? 'Hide Readings & Lab' : 'View Readings & Lab'}</span>
                          {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                        </button>
                      </div>

                      {/* Action Links & Materials Footer */}
                      <div className="pt-3 border-t border-gray-200/60 dark:border-gray-800 flex items-center justify-between text-xs">
                        <Link
                          to={`/student/materials?topic=${encodeURIComponent(m.title)}&autoOpen=true`}
                          className="text-xs font-semibold text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 flex items-center gap-1"
                        >
                          <BookOpen className="w-3.5 h-3.5 text-indigo-500" />
                          <span>Notes</span>
                        </Link>

                        <div className="flex items-center gap-2">
                          <Link
                            to={`/student/assistant?prompt=${encodeURIComponent(`I am studying ${m.unitNumber}: "${m.title}" in ${activeSubject.name}. Can you explain the core concepts and give me 1 practice question?`)}`}
                            className="px-2.5 py-1 bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800 rounded-lg text-xs font-bold hover:bg-teal-100 transition flex items-center gap-1"
                          >
                            <Bot className="w-3.5 h-3.5" />
                            <span>Jarvis</span>
                          </Link>

                          <Link
                            to={`/student/quizzes?topic=${encodeURIComponent(m.title)}&autoStart=true`}
                            className="px-3 py-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold shadow-xs transition flex items-center gap-1"
                          >
                            <span>Practise</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        )}

        {/* ======================================================================= */}
        {/* VIEW 2: ALL SUBJECTS (COMPOSITE TERM MATRIX OVERVIEW)                   */}
        {/* ======================================================================= */}
        {selectedSubjectId === 'ALL' && (
          <div className="space-y-6 animate-fade-in">
            {/* Multi-Course Semester Progression Matrix */}
            <div className="p-5 rounded-3xl bg-indigo-50/50 dark:bg-indigo-950/30 border border-indigo-200/80 dark:border-indigo-900/60 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                  Semester 5 Comprehensive Term Trajectory
                </span>
                <h3 className="text-base font-black text-gray-900 dark:text-gray-50">
                  Synchronized Multi-Subject Month-by-Month View
                </h3>
                <p className="text-xs text-gray-600 dark:text-gray-300">
                  Track how your 5 enrolled courses advance together across the 24-week term. Select any individual subject above to inspect full unit reading lists.
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs font-mono font-bold px-3 py-1.5 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200">
                  Month 3 Active &bull; Midterm Assessments
                </span>
              </div>
            </div>

            {/* 6 Months Term Cards with Cross-Subject Units */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                {
                  month: 'Month 1',
                  weeks: 'Week 1–4',
                  status: 'COMPLETED',
                  theme: 'Foundational Systems & Relational Architectures',
                  deliverables: [
                    { code: 'CS501', subj: 'OS', unit: 'Kernel & Process States' },
                    { code: 'CS502', subj: 'DBMS', unit: 'Relational Model & SQL' },
                    { code: 'CS503', subj: 'DSA', unit: 'Asymptotic & Linear Structures' },
                    { code: 'CS504', subj: 'Networks', unit: 'OSI Architecture & Physical' },
                    { code: 'CS505', subj: 'SE', unit: 'Agile Scrum & SDLC' }
                  ]
                },
                {
                  month: 'Month 2',
                  weeks: 'Week 5–8',
                  status: 'COMPLETED',
                  theme: 'Structural Algorithms, Normalization & CIA-1 Exams',
                  deliverables: [
                    { code: 'CS501', subj: 'OS', unit: 'CPU Scheduling & Pthreads' },
                    { code: 'CS502', subj: 'DBMS', unit: 'Normalization & BCNF' },
                    { code: 'CS503', subj: 'DSA', unit: 'Binary Search Trees (BST)' },
                    { code: 'CS504', subj: 'Networks', unit: 'Data Link Layer & ARQ' },
                    { code: 'CS505', subj: 'SE', unit: 'UML Object Modeling' }
                  ]
                },
                {
                  month: 'Month 3',
                  weeks: 'Week 9–12',
                  status: 'IN_PROGRESS',
                  theme: 'Current Term Focus: Concurrency, Deadlocks & Indexing',
                  deliverables: [
                    { code: 'CS501', subj: 'OS', unit: 'Deadlock Avoidance & Banker’s', alert: true },
                    { code: 'CS502', subj: 'DBMS', unit: 'B+ Tree Indexing & Splits', alert: true },
                    { code: 'CS503', subj: 'DSA', unit: 'AVL Trees & Heaps', alert: true },
                    { code: 'CS504', subj: 'Networks', unit: 'IPv4/IPv6 & CIDR Subnetting' },
                    { code: 'CS505', subj: 'SE', unit: 'SOLID & Design Patterns' }
                  ]
                },
                {
                  month: 'Month 4',
                  weeks: 'Week 13–16',
                  status: 'UPCOMING',
                  theme: 'Virtual Paging, Transactions & Graph Algorithms (CIA-2)',
                  deliverables: [
                    { code: 'CS501', subj: 'OS', unit: 'Paging & Memory Management' },
                    { code: 'CS502', subj: 'DBMS', unit: 'ACID & Serializability' },
                    { code: 'CS503', subj: 'DSA', unit: 'Dijkstra & Graph Traversals' },
                    { code: 'CS504', subj: 'Networks', unit: 'TCP Handshake & Congestion' },
                    { code: 'CS505', subj: 'SE', unit: 'Automated CI/CD Testing' }
                  ]
                },
                {
                  month: 'Month 5',
                  weeks: 'Week 17–20',
                  status: 'UPCOMING',
                  theme: 'System Scalability, Lab Practicals & Placement Vivas',
                  deliverables: [
                    { code: 'CS501', subj: 'OS', unit: 'Page Replacement & Inodes' },
                    { code: 'CS502', subj: 'DBMS', unit: '2PL Protocols & WAL Recovery' },
                    { code: 'CS503', subj: 'DSA', unit: 'Dynamic Programming & LCS' },
                    { code: 'CS504', subj: 'Networks', unit: 'Application Layer & DNS' },
                    { code: 'CS505', subj: 'SE', unit: 'Cloud Microservices Architecture' }
                  ]
                },
                {
                  month: 'Month 6',
                  weeks: 'Week 21–24',
                  status: 'UPCOMING',
                  theme: 'University Comprehensive Theory & Practical Examinations',
                  deliverables: [
                    { code: 'CS501', subj: 'OS', unit: 'Disk Scheduling & Finals' },
                    { code: 'CS502', subj: 'DBMS', unit: 'NoSQL & University Exam' },
                    { code: 'CS503', subj: 'DSA', unit: 'Competitive Finals' },
                    { code: 'CS504', subj: 'Networks', unit: 'Network Security & Finals' },
                    { code: 'CS505', subj: 'SE', unit: 'Capstone Project Defense' }
                  ]
                }
              ].map((termMonth, mIdx) => {
                const isInProgress = termMonth.status === 'IN_PROGRESS';
                const isCompleted = termMonth.status === 'COMPLETED';

                return (
                  <div
                    key={mIdx}
                    className={`p-5 rounded-3xl border transition-all flex flex-col justify-between space-y-4 ${
                      isInProgress
                        ? 'bg-indigo-50/70 dark:bg-indigo-950/40 border-indigo-300 dark:border-indigo-700 ring-2 ring-indigo-500/20 shadow-md'
                        : isCompleted
                        ? 'bg-emerald-50/40 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900/50'
                        : 'bg-gray-50/60 dark:bg-gray-800/40 border-gray-200 dark:border-gray-800'
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-black font-mono text-indigo-600 dark:text-indigo-400">
                            {termMonth.month}
                          </span>
                          <span className="text-[11px] font-mono text-gray-400">
                            ({termMonth.weeks})
                          </span>
                        </div>

                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                            isInProgress
                              ? 'bg-indigo-600 text-white animate-pulse'
                              : isCompleted
                              ? 'bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300'
                              : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
                          }`}
                        >
                          {isInProgress ? 'Active Phase' : isCompleted ? 'Completed' : 'Upcoming'}
                        </span>
                      </div>

                      <h4 className="text-xs sm:text-sm font-bold text-gray-900 dark:text-gray-50 leading-snug">
                        {termMonth.theme}
                      </h4>

                      {/* Course Deliverables List */}
                      <div className="space-y-1.5 pt-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">
                          5-Course Synchronized Units:
                        </span>
                        <div className="space-y-1 text-xs">
                          {termMonth.deliverables.map((d, dIdx) => (
                            <div
                              key={dIdx}
                              onClick={() => {
                                const targetSubj = SUBJECT_ROADMAPS.find((s) => s.code === d.code);
                                if (targetSubj) setSelectedSubjectId(targetSubj.id);
                              }}
                              className="p-1.5 rounded-xl hover:bg-white dark:hover:bg-gray-900 border border-transparent hover:border-gray-200 dark:hover:border-gray-700 transition flex items-center justify-between gap-2 cursor-pointer"
                            >
                              <div className="flex items-center gap-1.5 min-w-0">
                                <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 shrink-0">
                                  {d.code}
                                </span>
                                <span className="truncate text-gray-800 dark:text-gray-200">
                                  {d.unit}
                                </span>
                              </div>
                              {d.alert && (
                                <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0" title="Identified Remedial Need" />
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-gray-200/60 dark:border-gray-800 text-[11px] text-gray-400 flex items-center justify-between">
                      <span>Term Target</span>
                      <span className="text-indigo-600 dark:text-indigo-400 font-bold">
                        {termMonth.weeks}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CareerGuidance;
