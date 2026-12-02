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
  Play
} from 'lucide-react';

// ============================================================================
// 4 SUBJECTS: MASTER Q&A RUBRICS + REALISTIC QUESTION BANKS (50 PTS EACH)
// ============================================================================
const SUBJECT_PAPERS = {
  os: {
    id: 'os',
    subject: 'Operating Systems',
    subjectCode: 'CS501',
    examTitle: 'Mid-Term Assessment 2026',
    evaluatorName: 'Prof. Ada Lovelace',
    maxScore: 50,
    passingScore: 20,
    rubricOverview:
      'Step-by-step evaluation against official OS rubric: state diagrams, scheduling Gantt trace, Banker safety matrices, synchronization primitives, and page fault handling.',
    sampleFileName: 'OS_CS501_MidTerm_10_Answer_Sheets.pdf',
    defaultPdfUrl: '/demo_files/Evaluated_Answer_Paper_RohanGupta_OS.pdf',
    questions: [
      {
        qNo: 'Q1',
        topic: '5-State Process Lifecycle & PCB',
        maxMarks: 10,
        questionText: 'Explain the 5-state process lifecycle (New, Ready, Running, Waiting, Terminated) and list 5 fields in a Process Control Block (PCB).',
        correctAnswer: 'New -> Ready <-> Running -> Terminated (Running -> Waiting -> Ready on I/O). PCB stores PID, Process State, Program Counter, CPU Registers, Memory Limits, and Open File Descriptors.',
        rubricPoints: ['5-state transition diagram (5 pts)', 'At least 5 valid PCB attributes (5 pts)'],
        strongAns: 'Drew complete 5-state lifecycle diagram with Admit, Dispatch, Interrupt, I/O Wait, and Exit transitions. Defined PID, PC, Registers, Memory Limits, and Open Files in PCB.',
        midAns: 'Drew the 5 states accurately with transitions, but only listed 3 PCB fields (PID, PC, Registers) and omitted memory limits and I/O status info.',
        midReason: '-3 marks: Listed only 3 PCB fields instead of the required 5 attributes.',
        weakAns: 'Listed state names without explaining I/O Waiting -> Ready transition and left PCB fields mostly blank.',
        weakReason: '-6 marks: Missing Waiting-to-Ready I/O transition and missing PCB field definitions.'
      },
      {
        qNo: 'Q2',
        topic: 'Round Robin CPU Scheduling (q=2ms)',
        maxMarks: 10,
        questionText: 'For P1(6ms), P2(4ms), P3(2ms) arriving at t=0 with Round Robin q=2ms, draw the Gantt chart and compute average turnaround time.',
        correctAnswer: 'Gantt: P1(0-2), P2(2-4), P3(4-6), P1(6-8), P2(8-10? No, P2 finishes at t=8 after its 2nd 2ms slice!), P1(8-10). Completion: P1=10, P2=8, P3=6. Avg TAT = (10+8+6)/3 = 8.00ms.',
        rubricPoints: ['Accurate Gantt chart (5 pts)', 'Correct Completion & Average Turnaround Time (5 pts)'],
        strongAns: 'Constructed exact Gantt chart P1(0-2), P2(2-4), P3(4-6), P1(6-8), P2(8-10->wait: P2 4ms finishes at 8), P1=10, P2=8, P3=6. Avg TAT = 8.00ms.',
        midAns: 'Gave P2 an extra 2ms slot after its 4ms burst finished, inflating P1 completion to 12ms and computing Avg TAT = 9.33ms.',
        midReason: '-3 marks: Arithmetic slip on Gantt chart—gave P2 an extra execution slice after finishing 4ms burst.',
        weakAns: 'Used FCFS order P1(0-6), P2(6-10), P3(10-12) instead of preemptive Round Robin time slicing.',
        weakReason: '-7 marks: Applied FCFS scheduling instead of Round Robin with time quantum q=2ms.'
      },
      {
        qNo: 'Q3',
        topic: "Banker's Algorithm & Safe State",
        maxMarks: 10,
        questionText: 'Given Available=[3,3,2], Allocation, and Max matrices: compute Need = Max - Allocation, find a Safe Sequence, and check if P1 request [1,0,2] is safe.',
        correctAnswer: 'Need = Max - Allocation: P0=[7,4,3], P1=[1,2,2], P2=[6,0,0], P3=[0,1,1], P4=[4,3,1]. Safe sequence: <P1, P3, P4, P0, P2>. Request [1,0,2] <= Need and Available, and resulting state remains safe.',
        rubricPoints: ['Need Matrix derivation (3 pts)', 'Safe Sequence execution trace (4 pts)', 'Resource Request safety check (3 pts)'],
        strongAns: 'Derived complete Need matrix, verified P1 and P3 first, produced valid safe sequence <P1, P3, P4, P0, P2>, and re-ran safety loop after granting [1,0,2].',
        midAns: 'Computed the Need matrix accurately and found <P1, P3, P4, P0, P2>, but skipped re-running the safety check for P1 request [1,0,2].',
        midReason: '-3 marks: Skipped Part (c) safety verification after pretending to allocate P1 request [1,0,2].',
        weakAns: 'Wrote "System is safe because Available [3,3,2] is positive so deadlock cannot happen" without computing Need matrix or safe sequence.',
        weakReason: '-8 marks: Confused positive Available resources with a Safe State; omitted Need matrix and safety loop.'
      },
      {
        qNo: 'Q4',
        topic: 'Semaphores & Mutex Locks',
        maxMarks: 10,
        questionText: 'Contrast Mutex Locks and Counting Semaphores. Show sleep/wakeup wait() and signal() definitions avoiding busy waiting.',
        correctAnswer: 'Mutex is a binary locking mechanism with ownership; Counting Semaphore manages N resource instances. Use block() and wakeup(P) with a waiting PCB queue instead of spinloops.',
        rubricPoints: ['Mutex vs Semaphore contrast (5 pts)', 'Non-busy waiting block()/wakeup() queue logic (5 pts)'],
        strongAns: 'Explained lock ownership difference and wrote waiting-list semaphore struct using block() and wakeup(P) to prevent CPU busy-waiting.',
        midAns: 'Defined Mutex and Counting Semaphore clearly, but wrote busy-wait spinlock while(S<=0); instead of blocked process queue.',
        midReason: '-3 marks: Used busy-waiting spinloop instead of queue-based block()/wakeup() implementation.',
        weakAns: 'Described both as simple boolean flags without showing wait() / signal() atomic logic.',
        weakReason: '-6 marks: Incorrect definition of counting semaphore and missing wait()/signal() operations.'
      },
      {
        qNo: 'Q5',
        topic: 'Virtual Memory & Page Fault Routine',
        maxMarks: 10,
        questionText: 'Explain Virtual Memory and detail the step-by-step OS & hardware sequence when a Page Fault trap occurs.',
        correctAnswer: '1. Invalid page table bit traps to OS. 2. Save process state. 3. Validate address. 4. Find free frame. 5. Disk I/O loads page. 6. Set valid bit=1. 7. Restart instruction.',
        rubricPoints: ['Virtual memory concept (3 pts)', 'Ordered 7-step page fault handler sequence (7 pts)'],
        strongAns: 'Explained logical vs physical address separation and wrote all 7 kernel steps from trap interrupt through disk fetch to restarting the instruction.',
        midAns: 'Explained demand paging well and covered disk I/O + valid bit update, but forgot instruction restart after trap return.',
        midReason: '-2 marks: Omitted final step of restoring registers and restarting the faulted instruction.',
        weakAns: 'Left page fault handling steps unattempted; only wrote one sentence defining RAM.',
        weakReason: '-8 marks: Missing kernel trap, free-frame lookup, disk fetch, and page table update sequence.'
      }
    ]
  },

  dbms: {
    id: 'dbms',
    subject: 'Database Management Systems',
    subjectCode: 'CS402',
    examTitle: 'Midterm Examination 2026',
    evaluatorName: 'Prof. Alan Turing',
    maxScore: 50,
    passingScore: 20,
    rubricOverview:
      'Evaluated on functional dependency closure accuracy, BCNF lossless join proofs, relational division SQL, B+ Tree leaf splits, and Strict 2PL recoverability.',
    sampleFileName: 'DBMS_CS402_MidTerm_10_Answer_Sheets.pdf',
    defaultPdfUrl: '/demo_files/Evaluated_Answer_Paper_AnanyaPatel_DBMS.pdf',
    questions: [
      {
        qNo: 'Q1',
        topic: 'BCNF Normalization & Lossless Join',
        maxMarks: 10,
        questionText: 'Given R(A,B,C,D,E) with F={A->BC, CD->E, B->D, E->A}, find Candidate Keys and decompose into BCNF with lossless join proof.',
        correctAnswer: 'Candidate keys: {A, E, BC, CD}. Violates BCNF at B->D. Decompose into R1(B,D) and R2(A,B,C,E); R1∩R2={B} is superkey of R1, proving lossless join.',
        rubricPoints: ['All Candidate Keys via closure (4 pts)', 'BCNF split + lossless join proof (6 pts)'],
        strongAns: 'Derived closures showing A+, E+, BC+, CD+ cover ABCDE. Split B->D into R1(B,D) and R2(A,B,C,E) and proved lossless join via R1∩R2={B}.',
        midAns: 'Found candidate keys A and E, split B->D into R1(B,D), but skipped proving why the decomposition is lossless.',
        midReason: '-3 marks: Missed candidate keys BC, CD and omitted formal lossless-join intersection proof.',
        weakAns: 'Stopped at 1NF/2NF definitions without computing attribute closures or decomposing B->D.',
        weakReason: '-7 marks: Failed to compute attribute closures or derive BCNF sub-relations.'
      },
      {
        qNo: 'Q2',
        topic: 'Relational Algebra & SQL Division',
        maxMarks: 10,
        questionText: 'Write Relational Algebra and SQL queries to find students enrolled in EVERY CS department course.',
        correctAnswer: 'RA: π_sid,cid(Enrolled) ÷ π_cid(σ_dept="CS"(Course)). SQL: Double-negated NOT EXISTS correlated subquery.',
        rubricPoints: ['Relational Algebra division query (5 pts)', 'SQL NOT EXISTS double-negation query (5 pts)'],
        strongAns: 'Wrote exact RA division operator and nested NOT EXISTS SQL returning students with zero un-enrolled CS courses.',
        midAns: 'Correct Relational Algebra division expression, minor table alias bug in inner SQL NOT EXISTS clause.',
        midReason: '-2 marks: Inner SQL subquery missed correlation reference to outer student ID.',
        weakAns: 'Used simple WHERE dept="CS" join which returns students taking ANY CS course instead of EVERY course.',
        weakReason: '-7 marks: Query returns students in at least one course rather than universal quantification.'
      },
      {
        qNo: 'Q3',
        topic: 'B+ Tree Leaf Overflow & Split',
        maxMarks: 10,
        questionText: 'Insert 10, 20, 30, 40 into a B+ Tree (order m=4, max 3 keys/node). Explain how the median key propagates.',
        correctAnswer: 'When 40 causes leaf [10,20,30] to overflow, copy 30 up to parent AND keep 30 in the right leaf [30,40] because B+ Tree leaves retain all search keys.',
        rubricPoints: ['Leaf-level key retention rule (6 pts)', 'Linked leaf pointer structure (4 pts)'],
        strongAns: 'Split leaf into [10,20] and [30,40], copied 30 to root, and maintained sequential leaf-to-leaf pointer link.',
        midAns: 'Split into [10,20] and [30,40] correctly, but forgot to draw/explain the horizontal sibling pointer linking leaf nodes.',
        midReason: '-2 marks: Omitted sibling pointer link between split leaf nodes.',
        weakAns: 'Promoted 30 to parent and DELETED 30 from the leaf node, treating it like a plain B-Tree instead of a B+ Tree.',
        weakReason: '-6 marks: Deleted split key from leaf level (B-Tree behavior instead of B+ Tree).'
      },
      {
        qNo: 'Q4',
        topic: 'Two-Phase Locking (2PL) Protocols',
        maxMarks: 10,
        questionText: 'Does Basic 2PL prevent cascading aborts? Contrast Basic 2PL, Strict 2PL, and Rigorous 2PL.',
        correctAnswer: 'NO—Basic 2PL ensures conflict serializability but NOT cascading-abort freedom. Strict 2PL holds X-locks until commit; Rigorous 2PL holds both S and X locks until commit.',
        rubricPoints: ['Basic 2PL cascading abort counterexample (5 pts)', 'Strict vs Rigorous 2PL comparison (5 pts)'],
        strongAns: 'Proved with T1->T2 dirty read example why Basic 2PL suffers cascading rollbacks, and contrasted Strict (X-locks) vs Rigorous (S+X locks).',
        midAns: 'Correctly stated Basic 2PL allows cascading aborts and defined Strict 2PL, but mixed up Rigorous 2PL lock holding rule.',
        midReason: '-3 marks: Confused Rigorous 2PL with holding only shared locks instead of all S and X locks.',
        weakAns: 'Claimed "Yes, Basic 2PL prevents cascading aborts because locks grow and shrink in two phases."',
        weakReason: '-7 marks: Confused conflict serializability with recoverability / cascading-abort prevention.'
      },
      {
        qNo: 'Q5',
        topic: 'Write-Ahead Logging (WAL) & ARIES',
        maxMarks: 10,
        questionText: 'Explain Write-Ahead Logging (WAL) and the 3 passes of ARIES crash recovery (Analysis, Redo, Undo).',
        correctAnswer: 'WAL forces log records to stable storage before dirty buffer pages flush to disk. ARIES: Analysis (scan from checkpoint), Redo (repeat history), Undo (reverse losers + write CLRs).',
        rubricPoints: ['WAL durability rule (4 pts)', 'ARIES Analysis, Redo, Undo passes + CLRs (6 pts)'],
        strongAns: 'Explained WAL disk flush ordering and detailed Analysis, Redo-history, and Undo passes including Compensation Log Records (CLRs).',
        midAns: 'Defined WAL and all 3 ARIES passes clearly, omitted Compensation Log Records (CLRs) in Undo.',
        midReason: '-2 marks: Omitted explanation of CLRs during the Undo pass.',
        weakAns: 'Wrote only "Undo deletes bad logs and Redo saves good logs" without WAL rule or Analysis pass.',
        weakReason: '-6 marks: Missing WAL precondition and ARIES 3-pass recovery mechanics.'
      }
    ]
  },

  dsa: {
    id: 'dsa',
    subject: 'Data Structures & Algorithms',
    subjectCode: 'CS301',
    examTitle: 'CIA-1 Assessment 2026',
    evaluatorName: 'Prof. Sarah Connor',
    maxScore: 50,
    passingScore: 20,
    rubricOverview:
      'Graded on tight asymptotic bounds, mathematical loop proofs, BST structural invariants, AVL double rotation mechanics, and heapify complexity.',
    sampleFileName: 'DSA_CS301_CIA1_10_Answer_Sheets.pdf',
    defaultPdfUrl: '/demo_files/Evaluated_Answer_Paper_AakashVarma_DSA.pdf',
    questions: [
      {
        qNo: 'Q1',
        topic: 'Master Theorem Recurrence',
        maxMarks: 10,
        questionText: 'Solve T(n) = 4T(n/2) + n^2 using Master Theorem. State case and exact Big-Theta bound.',
        correctAnswer: 'a=4, b=2, log_2(4)=2 => n^2 compares equally with f(n)=n^2 (Case 2). T(n) = Theta(n^2 log n).',
        rubricPoints: ['Compute n^(log_b a) = n^2 (4 pts)', 'Identify Case 2 & Theta(n^2 log n) (6 pts)'],
        strongAns: 'Identified a=4, b=2, n^(log_2 4)=n^2 matching f(n)=n^2, applied Master Theorem Case 2 -> T(n)=Theta(n^2 log n).',
        midAns: 'Derived n^(log_2 4)=n^2 correctly, but mistakenly wrote Theta(n^2) forgetting the log n multiplier of Case 2.',
        midReason: '-3 marks: Forgot the log n factor required in Master Theorem Case 2.',
        weakAns: 'Selected Case 1 and answered Theta(n log n) without comparing n^(log_b a) against f(n).',
        weakReason: '-7 marks: Incorrect Master Theorem case comparison and wrong bound.'
      },
      {
        qNo: 'Q2',
        topic: "Floyd's Cycle Detection",
        maxMarks: 10,
        questionText: 'Explain Tortoise & Hare cycle detection in a linked list and prove why fast and slow pointers must collide.',
        correctAnswer: 'Slow moves 1 step, fast moves 2 steps. Inside a cycle of length C, gap closes by 1 per step, guaranteeing meeting within C steps.',
        rubricPoints: ['Two-pointer traversal logic (5 pts)', 'Relative distance convergence proof (5 pts)'],
        strongAns: 'Wrote clean 1-step/2-step pointer code and proved relative distance decreases by 1 mod C each iteration.',
        midAns: 'Correct algorithm and code, but stated "fast eventually catches slow" without showing step-by-step gap reduction proof.',
        midReason: '-2 marks: Informal argument without relative distance convergence proof.',
        weakAns: 'Suggested sorting the linked list first to find duplicates instead of O(1)-space two-pointer algorithm.',
        weakReason: '-6 marks: Did not use slow/fast pointers; sorting breaks O(1) auxiliary space constraint.'
      },
      {
        qNo: 'Q3',
        topic: 'BST Deletion (2 Children)',
        maxMarks: 10,
        questionText: 'Explain step-by-step how to delete a Binary Search Tree node having TWO children.',
        correctAnswer: 'Replace node value with its In-order Successor (smallest node in right subtree) or In-order Predecessor (largest in left subtree), then delete that successor node.',
        rubricPoints: ['In-order Successor/Predecessor rule (6 pts)', 'Preserve BST ordering invariant (4 pts)'],
        strongAns: 'Replaced target with minimum node in right subtree (In-order Successor) and deleted the successor cleanly while keeping left < root < right.',
        midAns: 'Mentioned In-order Successor correctly, but forgot to recursively delete the duplicate successor node from the right subtree.',
        midReason: '-3 marks: Left duplicate node in right subtree after copying successor key.',
        weakAns: 'Wrote "Replace the deleted node with any leaf node in the tree" — breaking BST ordering!',
        weakReason: '-7 marks: Replacing with an arbitrary leaf destroys BST left < root < right invariant.'
      },
      {
        qNo: 'Q4',
        topic: 'AVL Tree LR Double Rotation',
        maxMarks: 10,
        questionText: 'Insert 30, 10, 20 into an AVL tree. Identify imbalance, balance factors, and perform rotation.',
        correctAnswer: 'Node 30 has BF=+2, Node 10 has BF=-1 -> Left-Right (LR) zigzag imbalance. Fix with DOUBLE rotation: Left on 10, then Right on 30 -> Root 20 (L=10, R=30).',
        rubricPoints: ['Identify BF (+2, -1) LR case (4 pts)', 'Double rotation Left(10) then Right(30) (6 pts)'],
        strongAns: 'Identified BF(30)=+2, BF(10)=-1 as LR case, applied Left rotation on 10 then Right rotation on 30 producing balanced root 20.',
        midAns: 'Correctly calculated Balance Factors +2 and -1, rotated properly to root 20, minor notation mix-up labeling LL vs LR.',
        midReason: '-2 marks: Mislabeled LR case name despite producing valid final balanced tree.',
        weakAns: 'Applied a single Right rotation on node 30, leaving 20 attached incorrectly and violating BST/AVL balance.',
        weakReason: '-6 marks: Used single rotation on a Left-Right (LR) zigzag imbalance instead of double rotation.'
      },
      {
        qNo: 'Q5',
        topic: 'Build-Max-Heap Complexity',
        maxMarks: 10,
        questionText: 'Convert [4,10,3,5,1] to a Max-Heap and prove why Build-Max-Heap runs in O(n) linear time.',
        correctAnswer: 'Final heap: [10,5,3,4,1]. Bottom-up Build-Max-Heap runs in O(n) because leaf-heavy lower levels have height 0-1 (sum h/2^h converges to 2).',
        rubricPoints: ['Correct Max-Heap array [10,5,3,4,1] (5 pts)', 'O(n) bottom-up height summation proof (5 pts)'],
        strongAns: 'Built [10,5,3,4,1] step-by-step and proved sum(n/2^(h+1) * O(h)) = O(n) linear complexity.',
        midAns: 'Built valid heap [10,5,3,4,1], but claimed Build-Max-Heap takes O(n log n) instead of O(n).',
        midReason: '-4 marks: Confused n successive insertions O(n log n) with bottom-up Build-Max-Heap O(n).',
        weakAns: 'Sorted array in ascending order [1,3,4,5,10] instead of building a Max-Heap.',
        weakReason: '-7 marks: Confused sorted min-order array with Max-Heap parent >= children property.'
      }
    ]
  },

  cn: {
    id: 'cn',
    subject: 'Computer Networks',
    subjectCode: 'CS405',
    examTitle: 'CIA-2 Assessment 2026',
    evaluatorName: 'Prof. Sarah Connor',
    maxScore: 50,
    passingScore: 20,
    rubricOverview:
      'Evaluated on OSI encapsulation order, CIDR /26 subnet math, ARP resolution flow, TCP congestion window dynamics, and OSPF Dijkstra shortest paths.',
    sampleFileName: 'CN_CS405_CIA2_10_Answer_Sheets.pdf',
    defaultPdfUrl: '/demo_files/OS_Module4_Process_Scheduling_and_Deadlocks.pdf',
    questions: [
      {
        qNo: 'Q1',
        topic: 'OSI Model & Encapsulation',
        maxMarks: 10,
        questionText: 'List the 7 OSI layers top-to-bottom and identify PDU names at Transport, Network, and Data Link layers.',
        correctAnswer: 'Application, Presentation, Session, Transport (Segment), Network (Packet), Data Link (Frame), Physical (Bits).',
        rubricPoints: ['All 7 layers in exact order (5 pts)', 'Correct Segment / Packet / Frame PDUs (5 pts)'],
        strongAns: 'Listed all 7 layers in exact top-down order and matched Segment (L4), Packet (L3), Frame (L2), Bits (L1).',
        midAns: 'Listed all 7 layers correctly, swapped Session and Presentation order and mixed Segment vs Packet.',
        midReason: '-3 marks: Swapped Layer 5/6 order and confused Transport Segment with Network Packet.',
        weakAns: 'Listed only 4 TCP/IP layers instead of the 7 OSI layers requested.',
        weakReason: '-6 marks: Provided TCP/IP 4-layer stack instead of 7-layer OSI model.'
      },
      {
        qNo: 'Q2',
        topic: 'CIDR Subnetting (/26)',
        maxMarks: 10,
        questionText: 'For network 192.168.10.0/26, compute Subnet Mask, total usable hosts, and Broadcast Address.',
        correctAnswer: 'Mask: 255.255.255.192 (6 host bits => 2^6 - 2 = 62 usable hosts). First subnet range 192.168.10.0 - .63; Broadcast = 192.168.10.63.',
        rubricPoints: ['Mask 255.255.255.192 (4 pts)', '62 usable hosts & .63 broadcast (6 pts)'],
        strongAns: 'Computed 32-26=6 host bits, mask 255.255.255.192, usable hosts 64-2=62, broadcast 192.168.10.63.',
        midAns: 'Found mask 255.255.255.192 and broadcast .63, but reported 64 usable hosts forgetting to subtract network and broadcast addresses.',
        midReason: '-2 marks: Forgot "- 2" for network and broadcast addresses (reported 64 instead of 62).',
        weakAns: 'Used /24 mask (255.255.255.0) and answered 254 hosts.',
        weakReason: '-7 marks: Ignored /26 CIDR prefix bits and defaulted to Class C /24.'
      },
      {
        qNo: 'Q3',
        topic: 'ARP & MAC Address Resolution',
        maxMarks: 10,
        questionText: 'Explain step-by-step how ARP resolves an IPv4 address to a 48-bit MAC address on a LAN.',
        correctAnswer: 'Host checks ARP cache; on miss broadcasts ARP Request (FF:FF:FF:FF:FF:FF) asking "Who has IP X?"; target replies via Unicast ARP Reply with its MAC.',
        rubricPoints: ['Broadcast ARP Request (5 pts)', 'Unicast ARP Reply & cache update (5 pts)'],
        strongAns: 'Explained ARP cache check, Layer 2 broadcast FF:FF:FF:FF:FF:FF request, and unicast ARP reply caching MAC.',
        midAns: 'Described broadcast request correctly, but mistakenly claimed the ARP Reply is also broadcast to everyone.',
        midReason: '-2 marks: ARP Reply is sent as Unicast directly to requester MAC, not broadcast.',
        weakAns: 'Confused ARP (IP->MAC) with DNS (Domain->IP) resolution.',
        weakReason: '-8 marks: Confused Layer 2 ARP hardware resolution with DNS hostname lookup.'
      },
      {
        qNo: 'Q4',
        topic: 'TCP Congestion Control (AIMD)',
        maxMarks: 10,
        questionText: 'Contrast Slow Start vs Congestion Avoidance and explain how cwnd reacts to 3 Duplicate ACKs vs Timeout.',
        correctAnswer: 'Slow Start grows cwnd exponentially (2x per RTT) until ssthresh; Congestion Avoidance grows linearly (+1 MSS per RTT). 3 Dup ACKs -> Fast Recovery (cwnd = ssthresh/2); Timeout -> cwnd = 1 MSS.',
        rubricPoints: ['Exponential Slow Start vs Linear AIMD (5 pts)', '3 Dup ACKs vs Timeout recovery (5 pts)'],
        strongAns: 'Graphed exponential Slow Start until ssthresh, linear growth after, Fast Recovery halving on 3 Dup ACKs, and reset to 1 MSS on Timeout.',
        midAns: 'Correctly explained Slow Start and AIMD growth, treated 3 Duplicate ACKs identically to Timeout (resetting cwnd to 1).',
        midReason: '-3 marks: Did not distinguish Fast Retransmit/Recovery (halves cwnd) from Timeout (resets cwnd to 1).',
        weakAns: 'Explained TCP 3-way handshake (SYN, SYN-ACK, ACK) instead of congestion control.',
        weakReason: '-7 marks: Answered connection establishment instead of cwnd congestion control.'
      },
      {
        qNo: 'Q5',
        topic: 'OSPF Link-State & Dijkstra',
        maxMarks: 10,
        questionText: 'Contrast Distance Vector (RIP) vs Link-State (OSPF) routing and explain how OSPF avoids routing loops.',
        correctAnswer: 'RIP shares neighbor vectors (hop limit 15, slow convergence / count-to-infinity). OSPF floods LSAs so every router builds the full topology graph and runs Dijkstra SPF locally.',
        rubricPoints: ['RIP vs OSPF comparison (5 pts)', 'Full-graph LSA flooding + SPF loop freedom (5 pts)'],
        strongAns: 'Contrasted Bellman-Ford neighbor tables vs global LSA graph + Dijkstra SPF, explaining why identical link-state databases prevent loops.',
        midAns: 'Correctly contrasted RIP hop counts with OSPF bandwidth cost, missed Count-to-Infinity limitation of RIP.',
        midReason: '-2 marks: Omitted explanation of RIP Count-to-Infinity routing loop problem.',
        weakAns: 'Wrote that OSPF is a Transport layer protocol like UDP.',
        weakReason: '-7 marks: Misclassified Network layer routing protocol as Transport layer.'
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

  // Which student rows are expanded (ALL COLLAPSED BY DEFAULT — click student name to drop down!)
  const [expandedStudents, setExpandedStudents] = useState({});

  // Upload Answer Sheet Modal state
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploadMode, setUploadMode] = useState('SAMPLE_SUBJECT'); // 'SAMPLE_SUBJECT' | 'DESKTOP'
  const [modalSubjectKey, setModalSubjectKey] = useState('os');
  const [desktopFile, setDesktopFile] = useState(null);

  // Answer Paper Viewer Modal & Master Q&A Modal & Jarvis Modal
  const [viewingPaperStudent, setViewingPaperStudent] = useState(null);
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

  const runEvaluationAnimation = (label, targetSubjectKey, customMeta) => {
    setShowUploadModal(false);
    setScanningProgress({
      message: `Loading "${label}". Initializing EduPulse AI Evaluator...`,
      step: 1
    });

    setTimeout(() => {
      setScanningProgress({
        message: `Extracting 10 student answer sheets & checking against ${SUBJECT_PAPERS[targetSubjectKey].subject} Master Key...`,
        step: 2
      });
    }, 650);

    setTimeout(() => {
      setScanningProgress({
        message: 'Computing question-by-question marks, deductions, and mistake reasons...',
        step: 3
      });
    }, 1300);

    setTimeout(() => {
      const nextList = buildEvaluatedStudentsForSubject(targetSubjectKey, customMeta);
      setSelectedSubjectKey(targetSubjectKey);
      setEvaluatedStudents(nextList);
      setCustomUploadMeta(customMeta);
      setScanningProgress(null);
      // Keep list cleanly collapsed, or open first student slightly? Keep collapsed so user clicks any student name to drop down!
      setExpandedStudents({});
    }, 1900);
  };

  const handleEvaluateFromModal = () => {
    if (uploadMode === 'DESKTOP') {
      if (!desktopFile) return;
      runEvaluationAnimation(desktopFile.name, modalSubjectKey, {
        subjectKey: modalSubjectKey,
        fileName: desktopFile.name,
        sourceType: 'Desktop Answer Sheet Upload',
        timestamp: new Date().toLocaleTimeString()
      });
    } else {
      const subj = SUBJECT_PAPERS[modalSubjectKey];
      runEvaluationAnimation(subj.sampleFileName, modalSubjectKey, {
        subjectKey: modalSubjectKey,
        fileName: subj.sampleFileName,
        sourceType: `${subj.subject} (${subj.subjectCode}) Sample Batch`,
        timestamp: new Date().toLocaleTimeString()
      });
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
    <div className="space-y-6 max-w-6xl mx-auto animate-fade-in pb-12">
      {/* ========================================================================= */}
      {/* 1. TOP TOOLBAR: UPLOAD ANSWER SHEET, CAMERA CAPTURE & MASTER Q&A KEY      */}
      {/* ========================================================================= */}
      <div className="p-6 rounded-3xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-gray-100 dark:border-gray-800 pb-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-black uppercase tracking-wider bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                <FileCheck className="w-3.5 h-3.5" />
                Exam Evaluation Demo
              </span>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300">
                10 Student Scripts &bull; AI Auto-Grader
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-gray-50 tracking-tight">
              AI Exam Answer Sheet Evaluation
            </h1>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 max-w-2xl">
              Upload a sample subject answer batch or pick a file from your computer, click <strong>Evaluate the Answers</strong>, and click any of the 10 students below to drop down their marks and exact question mistakes.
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
              if (f) {
                setDesktopFile(f);
                setUploadMode('DESKTOP');
              }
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

          {/* Primary Action Buttons */}
          <div className="flex items-center gap-2.5 shrink-0 flex-wrap">
            <button
              onClick={() => {
                setModalSubjectKey(selectedSubjectKey);
                setShowUploadModal(true);
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-black bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-500/25 transition cursor-pointer"
            >
              <Upload className="w-4 h-4" />
              <span>Upload Answer Sheet</span>
            </button>

            <button
              onClick={() => cameraInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold bg-purple-600 hover:bg-purple-700 text-white shadow-md shadow-purple-500/20 transition cursor-pointer"
            >
              <Camera className="w-4 h-4" />
              <span>Capture Camera</span>
            </button>

            <button
              onClick={() => setShowMasterKeyModal(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-500/20 transition cursor-pointer"
            >
              <KeyRound className="w-4 h-4" />
              <span>Correct Q&amp;A Key</span>
            </button>
          </div>
        </div>

        {/* Last Evaluated Batch Status Banner */}
        {customUploadMeta && (
          <div className="p-3.5 bg-emerald-50/90 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-2xl flex items-center justify-between gap-3 text-xs animate-fade-in">
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 bg-emerald-600 text-white rounded-lg">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold text-emerald-900 dark:text-emerald-100">
                  Evaluated: {customUploadMeta.fileName} ({customUploadMeta.sourceType})
                </span>
                <p className="text-[11px] text-emerald-700 dark:text-emerald-300">
                  All 10 student scripts correlated against <strong>{activeSubject.subject} ({activeSubject.subjectCode})</strong> official rubric at {customUploadMeta.timestamp}. Click any student below to inspect marks and mistakes.
                </p>
              </div>
            </div>
            <button
              onClick={() => setCustomUploadMeta(null)}
              className="text-emerald-700 dark:text-emerald-300 hover:text-emerald-900 p-1 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Subject Tabs (4 Subjects) + Class Quick Stats */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-bold text-gray-500 mr-1 flex items-center gap-1">
              <Award className="w-3.5 h-3.5 text-indigo-500" /> Subject:
            </span>
            {Object.values(SUBJECT_PAPERS).map((subj) => {
              const active = selectedSubjectKey === subj.id;
              return (
                <button
                  key={subj.id}
                  onClick={() => switchSubject(subj.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1.5 ${
                    active
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300'
                  }`}
                >
                  <span>{subj.subject}</span>
                  <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded ${active ? 'bg-white/20 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}>
                    {subj.subjectCode}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 text-xs">
            <span className="px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-bold border border-indigo-200 dark:border-indigo-800">
              Class Avg: {classAveragePct}%
            </span>
            <span className="px-3 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 font-bold border border-rose-200 dark:border-rose-800">
              Need Help (&lt;60%): {atRiskCount} Students
            </span>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. 10 STUDENTS WITH ANSWER PAPERS & CLICK-TO-DROPDOWN MARKS/MISTAKES      */}
      {/* ========================================================================= */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <h2 className="text-base font-bold text-gray-900 dark:text-gray-50">
              10 Evaluated Students — {activeSubject.subject} ({activeSubject.subjectCode})
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500 hidden md:inline">
              Click any student name to drop down marks &amp; mistakes
            </span>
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
            const isAtRisk = student.percentage < 60;
            const isTop = student.percentage >= 85;

            return (
              <div
                key={student.id}
                className={`rounded-3xl border transition-all overflow-hidden ${
                  isAtRisk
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
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`w-10 h-10 rounded-2xl flex items-center justify-center font-black text-xs shrink-0 ${
                        isAtRisk
                          ? 'bg-rose-600 text-white'
                          : isTop
                          ? 'bg-emerald-600 text-white'
                          : 'bg-indigo-600 text-white'
                      }`}
                    >
                      {idx + 1}
                    </span>

                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm sm:text-base font-black text-gray-900 dark:text-gray-50">
                          {student.studentName}
                        </span>
                        <span className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300">
                          {student.rollNo}
                        </span>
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
                        {student.isCustomDesktopUpload && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700">
                            Uploaded File
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 flex items-center gap-1.5">
                        <FileText className="w-3.5 h-3.5 text-indigo-500" />
                        <span>Answer Paper: {student.paperFileName}</span>
                      </p>
                    </div>
                  </div>

                  {/* Right Side: Score + View Answer Paper + Dropdown Chevron */}
                  <div className="flex items-center gap-3 self-end md:self-center shrink-0">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setViewingPaperStudent(student);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-white dark:bg-gray-800 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 text-indigo-600 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 transition cursor-pointer shadow-2xs"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View Answer Paper</span>
                    </button>

                    <div className="text-right min-w-[85px]">
                      <span className="text-base font-black font-mono text-gray-900 dark:text-gray-100 block">
                        {student.totalScore} / {student.maxScore}
                      </span>
                      <span className={`text-[11px] font-bold font-mono ${isAtRisk ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'}`}>
                        {student.percentage}% &bull; Lost -{student.marksDeducted}
                      </span>
                    </div>

                    <div className="p-1.5 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-500">
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </div>
                </div>

                {/* DROPDOWN BODY: CLEAR MARKS FOR WHAT & WHERE MISTAKES HAPPENED */}
                {isExpanded && (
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
      {/* 3A. UPLOAD ANSWER SHEET MODAL (4 SAMPLE SUBJECTS OR DESKTOP FILE)         */}
      {/* ========================================================================= */}
      {showUploadModal &&
        createPortal(
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-900/75 backdrop-blur-md animate-fade-in overflow-y-auto">
            <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 p-6 sm:p-7 max-w-2xl w-full space-y-5 shadow-2xl animate-scale-up">
              <div className="flex items-center justify-between pb-4 border-b border-gray-100 dark:border-gray-800">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-2xl bg-indigo-600 text-white">
                    <Upload className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-gray-900 dark:text-gray-50">
                      Upload Answer Sheet for AI Evaluation
                    </h3>
                    <p className="text-xs text-gray-500">
                      Choose one of 4 subject sample answer sets or select an answer sheet file from your desktop.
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

              {/* Two Source Option Tabs */}
              <div className="grid grid-cols-2 gap-3">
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
                    <Layers className="w-4 h-4" /> Option 1: 4 Subject Answer Sets
                  </span>
                  <p className="text-[11px] text-gray-500 mt-1">
                    Ready-to-evaluate answer sheets &amp; model keys across 4 CS subjects.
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
                    <FolderOpen className="w-4 h-4" /> Option 2: Choose from Desktop
                  </span>
                  <p className="text-[11px] text-gray-500 mt-1">
                    Browse any PDF, Word doc, or scanned paper image from your PC.
                  </p>
                </button>
              </div>

              {uploadMode === 'SAMPLE_SUBJECT' ? (
                <div className="space-y-2.5">
                  <span className="text-xs font-bold uppercase tracking-wider text-gray-500 block">
                    Select Subject Paper &amp; Answers to Evaluate (4 Subjects):
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {Object.values(SUBJECT_PAPERS).map((subj) => {
                      const selected = modalSubjectKey === subj.id;
                      return (
                        <button
                          key={subj.id}
                          type="button"
                          onClick={() => setModalSubjectKey(subj.id)}
                          className={`p-4 rounded-2xl border text-left transition cursor-pointer space-y-1 ${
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
                            {subj.examTitle} &bull; 10 Student Answer Sheets
                          </p>
                          <p className={`text-[10px] font-mono truncate ${selected ? 'text-indigo-200' : 'text-gray-400'}`}>
                            {subj.sampleFileName}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1.5">
                      Match Against Subject Rubric:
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
                    className="p-8 rounded-2xl border-2 border-dashed border-purple-300 dark:border-purple-800 bg-purple-50/40 dark:bg-purple-950/20 text-center cursor-pointer hover:bg-purple-50 transition space-y-2"
                  >
                    <FolderOpen className="w-9 h-9 text-purple-600 mx-auto" />
                    {desktopFile ? (
                      <>
                        <p className="text-sm font-black text-purple-900 dark:text-purple-100">
                          Selected: {desktopFile.name}
                        </p>
                        <p className="text-xs text-purple-600">
                          {(desktopFile.size / 1024).toFixed(1)} KB &bull; Click to pick a different file
                        </p>
                      </>
                    ) : (
                      <>
                        <p className="text-sm font-bold text-gray-800 dark:text-gray-200">
                          Click to Choose Answer Sheet from Desktop
                        </p>
                        <p className="text-xs text-gray-500">
                          Supports PDF, DOCX, TXT, JPG, PNG scanned answer sheets
                        </p>
                      </>
                    )}
                  </div>
                </div>
              )}

              <div className="pt-3 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setShowUploadModal(false)}
                  className="px-4 py-2.5 rounded-xl text-xs font-bold bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={uploadMode === 'DESKTOP' && !desktopFile}
                  onClick={handleEvaluateFromModal}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white shadow-md shadow-emerald-500/25 cursor-pointer transition"
                >
                  <Play className="w-4 h-4" />
                  <span>Evaluate the Answers</span>
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* ========================================================================= */}
      {/* 3B. ANSWER PAPER VIEWER MODAL (WHEN CLICKING "VIEW ANSWER PAPER")         */}
      {/* ========================================================================= */}
      {viewingPaperStudent &&
        createPortal(
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-900/75 backdrop-blur-md animate-fade-in overflow-y-auto">
            <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 p-6 sm:p-7 max-w-3xl w-full space-y-4 shadow-2xl max-h-[90vh] overflow-y-auto animate-scale-up">
              <div className="flex items-center justify-between pb-3 border-b border-gray-100 dark:border-gray-800">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 block">
                    Submitted Student Answer Script
                  </span>
                  <h3 className="text-lg font-black text-gray-900 dark:text-gray-50">
                    {viewingPaperStudent.studentName} ({viewingPaperStudent.rollNo}) — {viewingPaperStudent.subject}
                  </h3>
                  <p className="text-xs text-gray-500">
                    File: {viewingPaperStudent.paperFileName} &bull; Score: {viewingPaperStudent.totalScore}/{viewingPaperStudent.maxScore} ({viewingPaperStudent.percentage}%)
                  </p>
                </div>
                <button
                  onClick={() => setViewingPaperStudent(null)}
                  className="p-1.5 rounded-xl text-gray-400 hover:text-gray-700 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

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
                        {q.awardedMarks} / {q.maxMarks} pts
                      </span>
                    </div>
                    <p className="text-gray-700 dark:text-gray-300 font-medium">Q: {q.questionText}</p>
                    <div className="p-3 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 italic text-gray-700 dark:text-gray-200">
                      <strong>Student Answer Written:</strong> "{q.studentAnswer}"
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between">
                <a
                  href={viewingPaperStudent.pdfUrl}
                  download
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Marked PDF</span>
                </a>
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
