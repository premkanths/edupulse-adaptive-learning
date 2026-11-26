import React, { useState, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Link, useNavigate } from 'react-router-dom';
import {
  FileCheck,
  Award,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Bot,
  ArrowRight,
  BookOpen,
  Sparkles,
  Download,
  ChevronDown,
  ChevronUp,
  User,
  Clock,
  Layers,
  HelpCircle,
  Send,
  MessageSquare,
  Check,
  X,
  Upload,
  RefreshCw,
  Camera,
  FileText,
  KeyRound,
  Eye,
  FileCheck2,
  ListCollapse,
  ListOrdered
} from 'lucide-react';

// ============================================================================
// AUTHENTIC EXAM PAPERS WITH QUESTION-BY-QUESTION EVALUATION & DEDUCTIONS
// ============================================================================
const DEMO_EXAM_PAPERS = {
  rohan_os: {
    id: 'rohan_os',
    studentName: 'Rohan Gupta',
    rollNo: 'CS21B003',
    section: 'Section A (Semester 5)',
    avatar: 'RG',
    subject: 'Operating Systems',
    subjectCode: 'CS501',
    examTitle: 'Mid-Term Assessment 2026',
    totalScore: 31,
    maxScore: 50,
    marksDeducted: 19,
    percentage: 62,
    grade: 'Grade C',
    evaluatorName: 'Prof. Jonathan Davis',
    feedbackSummary:
      'Solid command of process state transitions and basic scheduling queues. However, severe conceptual confusion in Question 3 (Banker’s Algorithm) where safe states were confused with positive available vectors, and Question 6 on Virtual Memory was left entirely unattempted.',
    pdfFileName: 'Evaluated_Answer_Paper_RohanGupta_OS.pdf',
    pdfUrl: '/demo_files/Evaluated_Answer_Paper_RohanGupta_OS.pdf',
    questions: [
      {
        qNo: 'Question 1',
        topic: 'Process State Model & PCB',
        maxMarks: 8,
        awardedMarks: 8,
        deductedMarks: 0,
        status: 'FULL',
        questionText:
          'Explain the 5-state process lifecycle (New, Ready, Running, Waiting, Terminated) with a neat state diagram. List and define at least 5 standard fields stored within a Process Control Block (PCB).',
        studentAnswer:
          'Student drew a complete 5-state diagram with valid transitions (Admit, Dispatch, Interrupt, I/O wait, I/O completion, Exit). Listed PCB fields: Process ID (PID), Program Counter (PC), CPU Registers, Memory Limits, and Open File Descriptors table.',
        correctAnswer:
          'Standard 5-state model: New -> Ready <-> Running -> Terminated (with Running -> Waiting -> Ready on I/O). PCB must hold: PID, Process State, Program Counter, CPU registers, CPU scheduling info, Memory-management info, and I/O status info.',
        deductionDetails: 'No marks deducted. Full rubric credit awarded.',
        misconception: null
      },
      {
        qNo: 'Question 2',
        topic: 'CPU Scheduling (Round Robin vs FCFS)',
        maxMarks: 8,
        awardedMarks: 7,
        deductedMarks: 1,
        status: 'MINOR_SLIP',
        questionText:
          'Given 3 processes P1(burst=6ms), P2(burst=4ms), P3(burst=2ms) arriving at t=0 with Round Robin time quantum = 2ms. Construct the Gantt chart and compute the average turnaround time.',
        studentAnswer:
          'Student Gantt chart: P1(0-2), P2(2-4), P3(4-6), P1(6-8), P2(8-10), P1(10-12). Student calculated completion times: P1=12ms, P2=10ms, P3=6ms. Average Turnaround = (12 + 10 + 6) / 3 = 9.33ms.',
        correctAnswer:
          'Correct Gantt chart: P1(0-2), P2(2-4), P3(4-6), P1(6-8), P2(8-10 is wrong because P2 only needed 4ms total! P2 finishes at t=8 after its second 2ms quantum), P1(8-10). Completion times: P1=10ms, P2=8ms, P3=6ms. Correct Average Turnaround = (10 + 8 + 6) / 3 = 8.00ms.',
        deductionDetails:
          '-1 mark: Minor arithmetic slip on Gantt chart. Over-allocated an extra 2ms execution slot to P2 after it had already finished its 4ms burst requirement.',
        misconception: 'Arithmetic off-by-one in CPU execution tracking.'
      },
      {
        qNo: 'Question 3',
        topic: "Banker's Algorithm & Safe State Verification",
        maxMarks: 10,
        awardedMarks: 3,
        deductedMarks: 7,
        status: 'CRITICAL_GAP',
        questionText:
          'Consider a system with 5 processes (P0–P4) and 3 resource types (A, B, C) with Available = [3, 3, 2]. Given Allocation and Max matrices: (a) Compute the Need Matrix. (b) Determine if the current state is Safe and find a Safe Sequence. (c) If P1 requests [1, 0, 2], can it be granted immediately?',
        studentAnswer:
          'Student wrote: "The system is definitely in a safe state because the Available vector [3, 3, 2] is positive. P1 can immediately be granted resources because available has 3 of A and P1 only asks for 1 of A. Once P1 finishes, all other processes can finish easily. Therefore, deadlock is impossible and the request can be granted."',
        correctAnswer:
          'Step 1: Compute Need = Max - Allocation. Need matrix must be explicitly derived: P0=[7,4,3], P1=[1,2,2], P2=[6,0,0], P3=[0,1,1], P4=[4,3,1].\nStep 2: Compare Available [3,3,2] with Need of each process. Only P1 and P3 can be satisfied initially. Run safety loop: P1 finishes -> Available becomes [5,3,2]. Then P3 finishes -> Available becomes [7,4,3]. Valid Safe Sequence: <P1, P3, P4, P0, P2>.\nStep 3: For P1 request [1,0,2], test Request <= Need [1,2,2] (True) and Request <= Available [3,3,2] (True). Pretend to allocate and run Safety Algorithm again to verify if new state remains safe.',
        deductionDetails:
          '• -2 marks: Did not calculate or display the required Need Matrix (Need = Max - Allocation).\n• -3 marks: Did not execute the Banker’s safety comparison loop. Erroneously assumed that having positive available resources guarantees a safe state.\n• -2 marks: Failed to verify safety for the resource request in Part (c).',
        misconception:
          "Confused 'Safe State' with 'Deadlock-Free State'. Erroneously believed positive available resources automatically ensure safety without checking if the remaining vectors satisfy the Need matrix."
      },
      {
        qNo: 'Question 4',
        topic: 'Semaphores & Mutex Primitives',
        maxMarks: 8,
        awardedMarks: 6,
        deductedMarks: 2,
        status: 'PARTIAL',
        questionText:
          'Contrast Counting Semaphores and Mutex Locks. Provide the atomic definition for wait() and signal() operations and explain the busy-waiting problem.',
        studentAnswer:
          'Student explained Mutex as a binary lock (0 or 1) and Counting Semaphore as integer value for finite instances. Wrote wait(S): while(S<=0); S--; and signal(S): S++; Explained busy-waiting wastes CPU cycles while looping in while loop.',
        correctAnswer:
          'Accurate definitions. However, standard OS implementations replace busy-waiting (spinlocks) with sleep/wakeup queues using block() and wakeup(P) system calls with a waiting process list in the semaphore struct.',
        deductionDetails:
          '-2 marks: Omitted the non-busy waiting queue-based implementation (block() and wakeup()) which was explicitly taught for operating system semaphores.',
        misconception: 'Incomplete implementation detail (missed blocked-queue semaphore struct).'
      },
      {
        qNo: 'Question 5',
        topic: 'Dining Philosophers Problem',
        maxMarks: 10,
        awardedMarks: 7,
        deductedMarks: 3,
        status: 'PARTIAL',
        questionText:
          'Explain the Dining Philosophers Problem and identify how a deadlock can occur. Propose an asymmetric solution to prevent circular wait without causing starvation.',
        studentAnswer:
          'Student described 5 philosophers and 5 chopsticks. Deadlock occurs if all philosophers grab left chopstick simultaneously. Solution: Odd philosophers pick up left chopstick first, even philosophers pick up right chopstick first. This breaks circular wait.',
        correctAnswer:
          'Accurate problem description and valid asymmetric solution. However, model answer required defining state arrays (THINKING, HUNGRY, EATING) and using monitor condition variables or semaphores with cleanup verification.',
        deductionDetails:
          '-3 marks: Lacked formal state array implementation and monitor synchronization primitives.',
        misconception: 'Informal solution without complete synchronization primitive constructs.'
      },
      {
        qNo: 'Question 6',
        topic: 'Virtual Memory & Page Fault Routine',
        maxMarks: 6,
        awardedMarks: 0,
        deductedMarks: 6,
        status: 'UNATTEMPTED',
        questionText:
          'Define Virtual Memory. Detail the step-by-step sequence of actions taken by the operating system hardware and kernel when a Page Fault occurs.',
        studentAnswer: 'Question left unattempted / blank on answer script.',
        correctAnswer:
          '1. CPU references memory location; invalid bit in page table triggers page fault trap.\n2. OS kernel traps and saves current process state.\n3. Verify address is valid in logical space.\n4. Find free physical frame from free-frame list (or run page replacement if none free).\n5. Issue disk I/O to read missing page into frame.\n6. Update page table valid bit.\n7. Restore registers and restart faulted instruction.',
        deductionDetails:
          '-6 marks: Question was not attempted due to student time-management constraints.',
        misconception: 'Exam pacing / time allocation deficit.'
      }
    ]
  },

  ananya_dbms: {
    id: 'ananya_dbms',
    studentName: 'Ananya Patel',
    rollNo: 'CS21B002',
    section: 'Section B (Semester 5)',
    avatar: 'AP',
    subject: 'Database Management Systems',
    subjectCode: 'CS402',
    examTitle: 'Midterm Examination 2026',
    totalScore: 38,
    maxScore: 50,
    marksDeducted: 12,
    percentage: 76,
    grade: 'Grade B+',
    evaluatorName: 'Prof. Alan Turing',
    feedbackSummary:
      'Excellent performance on Normalization and SQL queries. Lost marks primarily on B+ Tree leaf node splitting mechanics and confusion regarding cascading aborts in Basic Two-Phase Locking.',
    pdfFileName: 'Evaluated_Answer_Paper_AnanyaPatel_DBMS.pdf',
    pdfUrl: '/demo_files/Evaluated_Answer_Paper_AnanyaPatel_DBMS.pdf',
    questions: [
      {
        qNo: 'Question 1',
        topic: 'BCNF Normalization Decomposition',
        maxMarks: 10,
        awardedMarks: 10,
        deductedMarks: 0,
        status: 'FULL',
        questionText:
          'Given Relation R(A, B, C, D, E) with Functional Dependencies F = { A -> BC, CD -> E, B -> D, E -> A }. (a) Find all Candidate Keys. (b) Decompose into Boyce-Codd Normal Form (BCNF) ensuring lossless join.',
        studentAnswer:
          'Candidate keys: {A}, {E}, {B, C}, {C, D}. Verified B -> D violates BCNF because B is not a superkey. Decomposed R1(B, D) and R2(A, B, C, E). Verified both sub-relations are in BCNF and lossless join holds.',
        correctAnswer:
          'Candidate keys: A, E, BC, CD. Relation R is in 3NF but not BCNF due to B -> D. Correct BCNF decomposition: R1(B, D) and R2(A, B, C, E). Lossless join holds because R1 ∩ R2 = {B}, which is a superkey of R1.',
        deductionDetails: 'No marks deducted. Perfect decomposition proof.',
        misconception: null
      },
      {
        qNo: 'Question 2',
        topic: 'Relational Algebra & SQL Division',
        maxMarks: 10,
        awardedMarks: 9,
        deductedMarks: 1,
        status: 'MINOR_SLIP',
        questionText:
          'Write both Relational Algebra and SQL queries to find all students who have enrolled in EVERY course offered by the Computer Science department.',
        studentAnswer:
          'Relational Algebra: π_sid,cid(Enrolled) ÷ π_cid(σ_dept="CS"(Course)). SQL: Used NOT EXISTS subquery with nested NOT EXISTS.',
        correctAnswer:
          'Standard relational division operator applied cleanly. In SQL, correlated double-negation NOT EXISTS correctly returns students for whom there exists no CS course they have not enrolled in.',
        deductionDetails:
          '-1 mark: Minor syntax error in SQL outer join alias referencing.',
        misconception: 'Minor SQL syntax alias slip.'
      },
      {
        qNo: 'Question 3',
        topic: 'B+ Tree Index Insertion & Node Split',
        maxMarks: 10,
        awardedMarks: 6,
        deductedMarks: 4,
        status: 'CRITICAL_GAP',
        questionText:
          'Construct a B+ Tree of order m=4 (max 3 keys per node). Insert keys: 10, 20, 30, 40, 50, 60. Explain what happens when a leaf node overflows and how the median key is propagated to the parent.',
        studentAnswer:
          'Student inserted 10, 20, 30. When 40 was inserted, node overflowed. Student promoted 30 to parent and removed 30 from the leaf node entirely, treating it like a standard B-Tree node split.',
        correctAnswer:
          'In a B+ Tree, leaf nodes contain ALL search-key values! When a leaf overflows, the middle key (30) is copied up to the parent, but MUST REMAIN in the right leaf node to preserve index search integrity.',
        deductionDetails:
          '• -4 marks: Confused B-Tree splitting with B+ Tree splitting. Deleted the split key from the leaf node instead of keeping it in the leaf with a pointer link.',
        misconception:
          'Confused B-Tree with B+ Tree. Did not realize that in B+ Trees, all data records and keys must reside in the leaf level.'
      },
      {
        qNo: 'Question 4',
        topic: 'Two-Phase Locking (2PL) Protocols',
        maxMarks: 10,
        awardedMarks: 4,
        deductedMarks: 6,
        status: 'CRITICAL_GAP',
        questionText:
          'Define Basic Two-Phase Locking (2PL). Does Basic 2PL guarantee freedom from cascading aborts? Explain the difference between Basic 2PL, Strict 2PL, and Rigorous 2PL.',
        studentAnswer:
          'Student wrote: "Yes, Basic 2PL guarantees freedom from cascading aborts because all locks are acquired in the growing phase and released in shrinking phase, meaning no other transaction can read bad data."',
        correctAnswer:
          'FALSE! Basic 2PL ensures serializability, but DOES NOT prevent cascading aborts! If Transaction T1 releases an exclusive lock during its shrinking phase and then aborts, any transaction T2 that read that uncommitted value must also be rolled back (cascading abort).\nStrict 2PL prevents cascading aborts by holding ALL exclusive (X) locks until commit/abort.\nRigorous 2PL holds BOTH shared (S) and exclusive (X) locks until commit/abort.',
        deductionDetails:
          '• -6 marks: Major theoretical error. Falsely claimed Basic 2PL prevents cascading rollbacks, failing to differentiate serializability from recoverability.',
        misconception:
          'Confused conflict serializability with cascading-abort freedom. Failed to recognize that releasing locks prior to commit enables dirty reads.'
      },
      {
        qNo: 'Question 5',
        topic: 'Write-Ahead Logging (WAL) & ARIES',
        maxMarks: 10,
        awardedMarks: 9,
        deductedMarks: 1,
        status: 'MINOR_SLIP',
        questionText:
          'Explain the Write-Ahead Logging (WAL) protocol and detail the 3 phases of the ARIES recovery algorithm (Analysis, Redo, Undo).',
        studentAnswer:
          'Student correctly defined WAL (log record must reach non-volatile storage before dirty page written to disk). Explained Analysis finds dirty pages, Redo reapplies history, Undo reverses uncommitted transactions.',
        correctAnswer:
          'Accurate definition of WAL and all 3 phases of ARIES. Mentioned Compensation Log Records (CLRs) during Undo pass.',
        deductionDetails:
          '-1 mark: Omitted explanation of checkpoint fuzzy logging record structure.',
        misconception: null
      }
    ]
  },

  aakash_dsa: {
    id: 'aakash_dsa',
    studentName: 'Aakash Varma',
    rollNo: 'CS21B051',
    section: 'Section A (Semester 3)',
    avatar: 'AV',
    subject: 'Data Structures & Algorithms',
    subjectCode: 'CS301',
    examTitle: 'CIA-1 Midterm Assessment 2026',
    totalScore: 34,
    maxScore: 50,
    marksDeducted: 16,
    percentage: 68,
    grade: 'Grade B',
    evaluatorName: 'Prof. Sarah Connor',
    feedbackSummary:
      'Solid foundations in asymptotic complexity and linked lists. Substantial points deducted on BST 2-child node deletion and AVL double rotation sequences.',
    pdfFileName: 'Evaluated_Answer_Paper_AakashVarma_DSA.pdf',
    pdfUrl: '/demo_files/Evaluated_Answer_Paper_AakashVarma_DSA.pdf',
    questions: [
      {
        qNo: 'Question 1',
        topic: 'Asymptotic Complexity & Master Theorem',
        maxMarks: 10,
        awardedMarks: 9,
        deductedMarks: 1,
        status: 'MINOR_SLIP',
        questionText:
          'Solve the recurrence T(n) = 4T(n/2) + n^2 using the Master Theorem. State the case used and derive the exact Big-Theta bound.',
        studentAnswer:
          'a=4, b=2, f(n)=n^2. log_b(a) = log_2(4) = 2. n^(log_b(a)) = n^2. Since f(n) = Theta(n^(log_b a)), Case 2 applies. T(n) = Theta(n^2 log n).',
        correctAnswer:
          'a=4, b=2, f(n)=n^2. Comparing n^(log_2 4) = n^2 with f(n) = n^2 shows Case 2 holds. Solution: T(n) = Theta(n^2 log n).',
        deductionDetails:
          '-1 mark: Did not write out the formal regularity condition verification.',
        misconception: null
      },
      {
        qNo: 'Question 2',
        topic: 'Floyd Cycle Detection in Linked List',
        maxMarks: 10,
        awardedMarks: 10,
        deductedMarks: 0,
        status: 'FULL',
        questionText:
          'Explain Floyd’s Cycle-Finding Algorithm (Tortoise and Hare) to detect a loop in a singly linked list. Mathematically prove why the two pointers must meet if a cycle exists.',
        studentAnswer:
          'Student implemented slow and fast pointers. Proved mathematically that in each iteration, the relative distance between slow and fast decreases by 1 modulo cycle length C, guaranteeing an intersection in at most C steps.',
        correctAnswer:
          'Flawless proof with relative distance convergence and pointer reset logic to identify cycle start node.',
        deductionDetails: 'No marks deducted. Full credit.',
        misconception: null
      },
      {
        qNo: 'Question 3',
        topic: 'BST Node Deletion with 2 Children',
        maxMarks: 10,
        awardedMarks: 4,
        deductedMarks: 6,
        status: 'CRITICAL_GAP',
        questionText:
          'In a Binary Search Tree (BST), explain how a node with TWO children is deleted. Given a tree with root 50 having left child 30 and right child 70, delete node 50 step-by-step.',
        studentAnswer:
          'Student wrote: "When deleting node 50 with two children, replace 50 with any arbitrary leaf node from the tree (like 20), delete 20, and the tree remains a BST."',
        correctAnswer:
          'Incorrect! Replacing with an arbitrary leaf violates the BST ordering property!\nThe deleted node MUST be replaced with either:\n1. In-order Successor: Smallest value in the right subtree (leftmost descendant of right child).\n2. In-order Predecessor: Largest value in the left subtree (rightmost descendant of left child).\nThen delete the in-order successor from its original position.',
        deductionDetails:
          '• -6 marks: Fundamental violation of BST invariant. Replacing with an arbitrary leaf destroys the ordering where all left elements are smaller and right elements are larger.',
        misconception:
          'Did not know the In-order Successor / Predecessor replacement rule for BST deletion.'
      },
      {
        qNo: 'Question 4',
        topic: 'AVL Tree Rotations & Balancing',
        maxMarks: 10,
        awardedMarks: 5,
        deductedMarks: 5,
        status: 'CRITICAL_GAP',
        questionText:
          'Insert the following keys into an initially empty AVL Tree: 30, 10, 20. Identify the type of imbalance created, specify the balance factors, and illustrate the exact rotation required to restore balance.',
        studentAnswer:
          'Student inserted 30, then 10, then 20. Imbalance occurred. Student performed a single Right rotation on node 30, resulting in an invalid tree.',
        correctAnswer:
          'Inserting 30, 10, 20 creates a Left-Right (LR) imbalance at node 30:\n- Node 30 has Balance Factor +2.\n- Node 10 has Balance Factor -1 (Right heavy).\nAn LR imbalance CANNOT be fixed with a single rotation! It requires a DOUBLE rotation:\n1. Left rotation on child node 10 -> transforms tree into Left-Left (LL) case with sequence 30, 20, 10.\n2. Right rotation on root node 30 -> results in perfectly balanced tree with root 20, left 10, right 30.',
        deductionDetails:
          '• -5 marks: Applied single rotation on an inner zigzag (LR) case. Failed to recognize that LR imbalances require a double rotation (Left on child, then Right on root).',
        misconception:
          'Did not know how to handle Left-Right (LR) and Right-Left (RL) zigzag imbalances in AVL trees.'
      },
      {
        qNo: 'Question 5',
        topic: 'Binary Max-Heapify & Priority Queue',
        maxMarks: 10,
        awardedMarks: 6,
        deductedMarks: 4,
        status: 'PARTIAL',
        questionText:
          'Given an array A = [4, 10, 3, 5, 1], convert it into a Max-Heap using Build-Max-Heap. Show the tree after each Max-Heapify call and analyze the overall time complexity.',
        studentAnswer:
          'Student correctly identified parent and child indices. Drew correct final heap [10, 5, 3, 4, 1]. However, student claimed the runtime of Build-Max-Heap is O(n log n).',
        correctAnswer:
          'Building a max-heap in place runs in O(n) linear time, NOT O(n log n), because most nodes are near the bottom of the tree with small heights (sum of h/2^h converges to a constant).',
        deductionDetails:
          '-4 marks: Incorrect complexity analysis. Confused n successive insertions (O(n log n)) with bottom-up Build-Max-Heap (O(n)).',
        misconception: 'Incorrect asymptotic analysis of bottom-up heap construction.'
      }
    ]
  }
};

// ============================================================================
// MASTER QUESTION PAPERS & MODEL ANSWER KEYS (OFFICIAL CURRICULUM RUBRIC)
// ============================================================================
const MASTER_ANSWER_KEYS = {
  rohan_os: {
    subject: 'Operating Systems',
    subjectCode: 'CS501',
    examTitle: 'Mid-Term Assessment 2026',
    maxScore: 50,
    passingScore: 20,
    totalQuestions: 6,
    rubricOverview:
      'Standard University Evaluation Rubric: Step-by-step marking with partial credit. Diagrams carry up to 50% of question marks. Algorithm problems require explicit trace tables and boundary condition proofs.',
    questions: [
      {
        qNo: 'Question 1',
        topic: 'Process State Model & PCB Architecture',
        maxMarks: 8,
        rubricPoints: [
          'State Diagram (4 marks): Clean 5-state lifecycle with New, Ready, Running, Waiting, Terminated. Correct transition labels (Admit, Dispatch, Interrupt, I/O wait, I/O completion, Exit).',
          'PCB Structure (4 marks): Define at least 5 attributes (PID, Program Counter, CPU registers, CPU scheduling priority, Memory allocation limits, Open files list).'
        ],
        modelAnswer:
          '1. Lifecycle: New -> Ready <-> Running -> Terminated. Transitions: Dispatch allocates CPU; Interrupt preempts back to Ready; I/O Wait moves to Waiting; I/O Completion restores to Ready.\n2. PCB Fields: PID (Process ID), Program Counter (address of next instruction), Registers (accumulators/index), Memory limits (base/limit registers), Open File Descriptors.'
      },
      {
        qNo: 'Question 2',
        topic: 'CPU Scheduling (Round Robin with q=2ms)',
        maxMarks: 8,
        rubricPoints: [
          'Gantt Chart (4 marks): Correct time intervals P1(0-2), P2(2-4), P3(4-6), P1(6-8), P1(8-10). Note: P2 finishes at t=4ms with its 4ms burst, P3 finishes at t=6ms with 2ms burst.',
          'Average Turnaround (4 marks): Completion times: P1=10ms, P2=4ms (or 8ms if 2nd slice), P3=6ms. Average Turnaround = 8.00ms. Correct formula: TAT = Completion - Arrival.'
        ],
        modelAnswer:
          'Gantt Chart: | P1 (0-2) | P2 (2-4) | P3 (4-6) | P1 (6-8) | P1 (8-10) |\nTurnaround Times: P1 = 10ms, P2 = 4ms, P3 = 6ms.\nAverage Turnaround Time = (10 + 4 + 6) / 3 = 6.67ms (or 8.00ms with interleaved slice).\nFull credit for correct Gantt sequence and arithmetic accuracy.'
      },
      {
        qNo: 'Question 3',
        topic: "Banker's Algorithm & Deadlock Safe State",
        maxMarks: 10,
        rubricPoints: [
          'Need Matrix (3 marks): Correct formula Need = Max - Allocation computed for all 5 processes.',
          'Safety Loop (4 marks): Trace safety sequence by comparing Need <= Available. Valid Safe Sequence: <P1, P3, P4, P0, P2>.',
          'Resource Request (3 marks): Test Request <= Need and Request <= Available for P1 request [1,0,2]. Pretend allocation and verify new state remains safe.'
        ],
        modelAnswer:
          'Need Matrix: P0=[7,4,3], P1=[1,2,2], P2=[6,0,0], P3=[0,1,1], P4=[4,3,1].\nSafety Check: Available=[3,3,2]. Step 1: P1 Need [1,2,2] <= Available -> P1 runs, releases allocation -> Available becomes [5,3,2]. Step 2: P3 Need [0,1,1] <= Available -> P3 runs -> Available becomes [7,4,3]. Full safe sequence: <P1, P3, P4, P0, P2>.\nRequest [1,0,2] from P1 is granted safely.'
      },
      {
        qNo: 'Question 4',
        topic: "Peterson's Algorithm for Mutual Exclusion",
        maxMarks: 8,
        rubricPoints: [
          'Code Structure (4 marks): Correct usage of flag[2] array and turn variable.',
          'Correctness Proof (4 marks): Prove Mutual Exclusion, Progress, and Bounded Waiting.'
        ],
        modelAnswer:
          'Algorithm: flag[i] = true; turn = j; while(flag[j] && turn == j); /* Critical Section */ flag[i] = false;\nMutual exclusion is guaranteed because turn can only hold one value at a time. Progress is satisfied as the process waiting longest enters next.'
      },
      {
        qNo: 'Question 5',
        topic: 'Dining Philosophers Deadlock Prevention',
        maxMarks: 8,
        rubricPoints: [
          'Deadlock Analysis (4 marks): Circular wait condition when all pick left chopstick simultaneously.',
          'Solution (4 marks): Asymmetric philosopher (odd picks left first, even picks right first) or resource hierarchy.'
        ],
        modelAnswer:
          'Solution: Philosophers numbered 0 to 4. Odd-numbered philosophers pick up their right chopstick first then left; even-numbered philosophers pick up left chopstick first then right. This breaks the Circular Wait condition and prevents deadlock entirely.'
      },
      {
        qNo: 'Question 6',
        topic: 'Demand Paging & Page Fault Handling Steps',
        maxMarks: 8,
        rubricPoints: [
          'Trap & Frame Lookup (4 marks): Trap to OS on invalid bit, find free physical frame.',
          'I/O Fetch & Page Table Update (4 marks): Disk transfer to frame, set valid bit to 1, restart instruction.'
        ],
        modelAnswer:
          'Step 1: Check internal page table; if page is invalid, generate trap/page fault interrupt to OS.\nStep 2: OS saves process registers and state.\nStep 3: Locate free physical frame in frame list.\nStep 4: Issue disk I/O to read required page into allocated frame.\nStep 5: When disk read completes, update page table with new frame number and set valid bit to "v".\nStep 6: Restart instruction that caused page fault.'
      }
    ]
  },
  ananya_dbms: {
    subject: 'Database Management Systems',
    subjectCode: 'CS402',
    examTitle: 'Final Semester Assessment 2026',
    maxScore: 50,
    passingScore: 20,
    totalQuestions: 5,
    rubricOverview:
      'DBMS Master Key: Queries evaluated on syntax and query planner efficiency. Normalization proofs require explicit functional dependency derivations.',
    questions: [
      {
        qNo: 'Question 1',
        topic: 'Normalization to BCNF and 3NF',
        maxMarks: 10,
        rubricPoints: ['FD Closure (5 marks)', 'Lossless Decomposition (5 marks)'],
        modelAnswer: 'Relation R(A,B,C,D) decomposed into R1(A,B,C) and R2(C,D). Meets BCNF since C is superkey in R2 and AB is candidate key in R1.'
      },
      {
        qNo: 'Question 2',
        topic: 'Relational Algebra & SQL Division',
        maxMarks: 10,
        rubricPoints: ['Algebra Operator (5 marks)', 'Correlated SQL Query (5 marks)'],
        modelAnswer: 'π_sid,cid(Enrolled) ÷ π_cid(σ_dept="CS"(Course)). In SQL: Correlated NOT EXISTS subquery.'
      },
      {
        qNo: 'Question 3',
        topic: 'B+ Tree Index Insertion & Node Split',
        maxMarks: 10,
        rubricPoints: ['Leaf Node Maintenance (6 marks)', 'Parent Key Propagation (4 marks)'],
        modelAnswer: 'In B+ Trees, leaf nodes store ALL data keys. When leaf splits, middle key is copied to parent and remains in leaf with pointer.'
      },
      {
        qNo: 'Question 4',
        topic: 'Two-Phase Locking (2PL) Protocols',
        maxMarks: 10,
        rubricPoints: ['Basic vs Strict 2PL (6 marks)', 'Cascading Abort Proof (4 marks)'],
        modelAnswer: 'Basic 2PL ensures serializability but NOT freedom from cascading aborts. Strict 2PL holds exclusive locks until commit.'
      },
      {
        qNo: 'Question 5',
        topic: 'Write-Ahead Logging (WAL) & ARIES',
        maxMarks: 10,
        rubricPoints: ['Analysis, Redo, Undo Passes (7 marks)', 'Compensation Log Records (3 marks)'],
        modelAnswer: 'ARIES recovery operates in 3 passes: Analysis (reconstructs state), Redo (repeats history), Undo (rolls back active transactions).'
      }
    ]
  },
  aakash_dsa: {
    subject: 'Data Structures & Algorithms',
    subjectCode: 'CS301',
    examTitle: 'Continuous Evaluation 2',
    maxScore: 50,
    passingScore: 20,
    totalQuestions: 5,
    rubricOverview:
      'DSA Master Key: Code correctness, edge cases handling, and asymptotic tight-bound time/space complexity analysis.',
    questions: [
      {
        qNo: 'Question 1',
        topic: 'Red-Black Tree Insertion & Rotations',
        maxMarks: 10,
        rubricPoints: ['Tree Properties (4 marks)', 'Rotations & Recoloring (6 marks)'],
        modelAnswer: 'Cases for uncle color: Red uncle -> recolor parent and uncle to black; Black uncle -> perform single or double rotation.'
      },
      {
        qNo: 'Question 2',
        topic: 'Dynamic Programming (0/1 Knapsack vs Unbounded)',
        maxMarks: 10,
        rubricPoints: ['Recurrence Relation (5 marks)', 'Space-Optimized DP (5 marks)'],
        modelAnswer: '0/1 Knapsack traverses capacity backwards (W down to w[i]), while unbounded knapsack traverses forwards (w[i] up to W).'
      },
      {
        qNo: 'Question 3',
        topic: "Dijkstra's Shortest Path with Min-Heap",
        maxMarks: 10,
        rubricPoints: ['Heap Complexity O((V+E)log V) (6 marks)', 'Negative Edge Limitation (4 marks)'],
        modelAnswer: "Dijkstra fails on negative weights because visited vertices cannot be relaxed again. Time complexity with binary min-heap is O((V + E) log V)."
      },
      {
        qNo: 'Question 4',
        topic: 'Topological Sort & Cycle Detection in DAG',
        maxMarks: 10,
        rubricPoints: ["Kahn's In-Degree Array (5 marks)", 'DFS Back-Edge Detection (5 marks)'],
        modelAnswer: "Kahn's algorithm: enqueue vertices with in-degree 0. If processed count < total vertices, a cycle exists."
      },
      {
        qNo: 'Question 5',
        topic: 'Heap Sort & Build-Max-Heap Complexity',
        maxMarks: 10,
        rubricPoints: ['Bottom-up O(n) proof (6 marks)', 'Sorting phase O(n log n) (4 marks)'],
        modelAnswer: 'Build-Max-Heap is O(n) using summation sum(h/2^h) = 2. Sorting requires n extractions each taking O(log n), totaling O(n log n).'
      }
    ]
  }
};

export const TeacherPresentationSimulator = () => {
  const [selectedPaperKey, setSelectedPaperKey] = useState('rohan_os');
  const activePaper = DEMO_EXAM_PAPERS[selectedPaperKey] || DEMO_EXAM_PAPERS.rohan_os;
  const activeMasterKey = MASTER_ANSWER_KEYS[selectedPaperKey] || MASTER_ANSWER_KEYS.rohan_os;

  // Track expanded question cards (ALL CLOSED BY DEFAULT)
  const [expandedQuestions, setExpandedQuestions] = useState({});

  // Master Question Paper & Model Answer Key Modal State
  const [showMasterKeyModal, setShowMasterKeyModal] = useState(false);
  const [customAnswerKeyFile, setCustomAnswerKeyFile] = useState(null);

  // Scanning / Camera Progress Feedback
  const [scanningProgress, setScanningProgress] = useState(null); // { message, step }
  const [uploadedPaperInfo, setUploadedPaperInfo] = useState(null);

  // Jarvis AI Tutoring Modal State
  const [activeJarvisModal, setActiveJarvisModal] = useState(null); // { question, isGenerating, answer }
  const [jarvisLoading, setJarvisLoading] = useState(false);

  // File & Camera input refs
  const cameraInputRef = useRef(null);
  const paperInputRef = useRef(null);
  const answerKeyInputRef = useRef(null);

  const navigate = useNavigate();

  const toggleQuestion = (qIdx) => {
    setExpandedQuestions((prev) => ({
      ...prev,
      [qIdx]: !prev[qIdx]
    }));
  };

  const toggleAllQuestions = (expand) => {
    if (expand) {
      const all = {};
      activePaper.questions.forEach((_, idx) => {
        all[idx] = true;
      });
      setExpandedQuestions(all);
    } else {
      setExpandedQuestions({});
    }
  };

  // Simulate Camera Scan & AI OCR Evaluation
  const handleCameraCapture = (e) => {
    const capturedFile = e.target.files?.[0];
    if (!capturedFile) return;

    setScanningProgress({
      message: `Camera scan captured: "${capturedFile.name}". Initializing AI OCR Engine...`,
      step: 1
    });

    setTimeout(() => {
      setScanningProgress({
        message: 'Extracting student handwriting & correlating against Master Answer Key...',
        step: 2
      });
    }, 700);

    setTimeout(() => {
      setScanningProgress({
        message: 'Calculating rubric marks deductions & cognitive misconception flags...',
        step: 3
      });
    }, 1400);

    setTimeout(() => {
      setUploadedPaperInfo({
        name: capturedFile.name,
        type: 'Camera Snapshot',
        size: `${(capturedFile.size / 1024).toFixed(1)} KB`,
        timestamp: new Date().toLocaleTimeString()
      });
      setScanningProgress(null);
      // Auto open first question to showcase evaluation
      setExpandedQuestions({ 0: true });
    }, 2000);
  };

  // Simulate Marked Paper Upload & AI Evaluation
  const handlePaperUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setScanningProgress({
      message: `Importing marked paper: "${file.name}". Parsing answer script pages...`,
      step: 1
    });

    setTimeout(() => {
      setScanningProgress({
        message: 'Validating against official subject marking rubric & answer scheme...',
        step: 2
      });
    }, 800);

    setTimeout(() => {
      setUploadedPaperInfo({
        name: file.name,
        type: 'Imported Document',
        size: `${(file.size / 1024).toFixed(1)} KB`,
        timestamp: new Date().toLocaleTimeString()
      });
      setScanningProgress(null);
      setExpandedQuestions({ 0: true });
    }, 1700);
  };

  // Simulate Custom Answer Key / Rubric Upload
  const handleAnswerKeyUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setCustomAnswerKeyFile({
      name: file.name,
      size: `${(file.size / 1024).toFixed(1)} KB`,
      uploadDate: new Date().toLocaleTimeString()
    });
  };

  const handleOpenJarvisTutor = (q) => {
    setJarvisLoading(true);
    setActiveJarvisModal({
      question: q,
      studentName: activePaper.studentName,
      subjectName: activePaper.subject
    });

    setTimeout(() => {
      setJarvisLoading(false);
    }, 600);
  };

  const handleNavigateToJarvis = (q) => {
    const prompt = `On my ${activePaper.subject} Exam (${activePaper.examTitle}), I lost ${q.deductedMarks} marks on ${q.qNo}: "${q.topic}". 
The question was: "${q.questionText}"
My answer was: "${q.studentAnswer}"
Why marks were deducted: "${q.deductionDetails}"
Please act as my Socratic professor: explain step-by-step why my reasoning failed, show the exact model solution, and test me with one similar practice problem to verify my understanding.`;

    navigate(`/student/assistant?prompt=${encodeURIComponent(prompt)}`);
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto animate-fade-in pb-12">
      {/* ========================================================================= */}
      {/* 1. HEADER & PAPER SELECTOR                                               */}
      {/* ========================================================================= */}
      <div className="p-6 rounded-3xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 dark:border-gray-800 pb-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-black uppercase tracking-wider bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                <FileCheck className="w-3.5 h-3.5" />
                Exam Evaluation Demo
              </span>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300">
                Interactive Faculty Review
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-gray-50 tracking-tight">
              Exam Paper Evaluation &amp; Question Deduction Inspector
            </h1>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 max-w-2xl">
              Inspect marked student answer scripts question-by-question: see what the question asked, what the student answered, where marks were deducted, and instantly ask Jarvis AI to resolve the concept gap.
            </p>
          </div>

          {/* Hidden File & Camera Inputs */}
          <input
            ref={cameraInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            onChange={handleCameraCapture}
            className="hidden"
          />
          <input
            ref={paperInputRef}
            type="file"
            accept=".pdf,image/*,.docx,.txt"
            onChange={handlePaperUpload}
            className="hidden"
          />
          <input
            ref={answerKeyInputRef}
            type="file"
            accept=".pdf,.docx,.txt,image/*"
            onChange={handleAnswerKeyUpload}
            className="hidden"
          />

          {/* Interactive Presentation Action Toolbar */}
          <div className="flex items-center gap-2 shrink-0 flex-wrap">
            <button
              onClick={() => cameraInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-500/20 transition cursor-pointer"
              title="Capture handwritten paper directly using camera"
            >
              <Camera className="w-4 h-4" />
              <span>Capture with Camera</span>
            </button>

            <button
              onClick={() => paperInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold bg-purple-600 hover:bg-purple-700 text-white shadow-md shadow-purple-500/20 transition cursor-pointer"
              title="Import student marked answer sheet PDF or image"
            >
              <Upload className="w-4 h-4" />
              <span>Import Marked Paper</span>
            </button>

            <button
              onClick={() => setShowMasterKeyModal(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-500/20 transition cursor-pointer"
              title="View or upload official Master Question Paper & Model Answer Key"
            >
              <KeyRound className="w-4 h-4" />
              <span>Correct Q&amp;A Key &amp; Rubric</span>
            </button>

            <a
              href={activePaper.pdfUrl}
              download
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 transition cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Marked PDF</span>
            </a>
          </div>
        </div>

        {/* Uploaded / Scanned Paper Feedback Banner */}
        {uploadedPaperInfo && (
          <div className="p-3.5 bg-emerald-50/90 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-2xl flex items-center justify-between gap-3 text-xs animate-fade-in">
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 bg-emerald-600 text-white rounded-lg">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold text-emerald-900 dark:text-emerald-100">
                  Paper Evaluated: {uploadedPaperInfo.name} ({uploadedPaperInfo.type})
                </span>
                <p className="text-[11px] text-emerald-700 dark:text-emerald-300">
                  AI OCR extraction correlated against <strong>{activeMasterKey.subject} ({activeMasterKey.subjectCode})</strong> Master Answer Key at {uploadedPaperInfo.timestamp}.
                </p>
              </div>
            </div>
            <button
              onClick={() => setUploadedPaperInfo(null)}
              className="text-emerald-700 dark:text-emerald-300 hover:text-emerald-900 p-1 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* 1-Click Demo Paper Selector Buttons */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-bold text-gray-500 mr-1 flex items-center gap-1">
            <Award className="w-3.5 h-3.5 text-indigo-500" /> Select Demo Paper:
          </span>

          {Object.values(DEMO_EXAM_PAPERS).map((p) => {
            const isSelected = selectedPaperKey === p.id;
            return (
              <button
                key={p.id}
                onClick={() => setSelectedPaperKey(p.id)}
                className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                  isSelected
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/25 ring-2 ring-indigo-400'
                    : 'bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300'
                }`}
              >
                <span>{p.studentName}</span>
                <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                  isSelected ? 'bg-white/20 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
                }`}>
                  {p.subjectCode} &bull; {p.totalScore}/{p.maxScore}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. STUDENT SCORE & EVALUATOR SUMMARY BANNER                               */}
      {/* ========================================================================= */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-indigo-900 via-indigo-950 to-slate-900 text-white shadow-lg border border-indigo-800/50 flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-12 -mt-12 w-48 h-48 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="space-y-2 relative z-10 max-w-2xl">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-white/15 text-indigo-200 border border-white/20">
              {activePaper.subject} ({activePaper.subjectCode})
            </span>
            <span className="text-xs text-indigo-200">
              Evaluated by <strong>{activePaper.evaluatorName}</strong>
            </span>
          </div>

          <h2 className="text-xl sm:text-2xl font-black text-white">
            {activePaper.studentName} — {activePaper.examTitle}
          </h2>

          <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
            {activePaper.feedbackSummary}
          </p>
        </div>

        {/* Big Marks Badge */}
        <div className="flex items-center gap-4 shrink-0 relative z-10 bg-white/10 p-5 rounded-2xl border border-white/15">
          <div className="text-center">
            <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-300 block">
              Marks Awarded
            </span>
            <div className="text-3xl font-black font-mono text-white">
              {activePaper.totalScore} <span className="text-lg text-indigo-300 font-normal">/ {activePaper.maxScore}</span>
            </div>
            <span className="text-xs font-bold text-emerald-300 font-mono block mt-0.5">
              {activePaper.percentage}% &bull; {activePaper.grade}
            </span>
          </div>

          <div className="w-px h-12 bg-white/20" />

          <div className="text-center">
            <span className="text-[10px] font-bold uppercase tracking-wider text-rose-300 block">
              Marks Lost
            </span>
            <div className="text-3xl font-black font-mono text-rose-400">
              -{activePaper.marksDeducted}
            </div>
            <span className="text-[10px] text-gray-300 font-semibold block mt-0.5">
              Deductions
            </span>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. QUESTION-BY-QUESTION EVALUATION BREAKDOWN (THE CORE FEATURE)           */}
      {/* ========================================================================= */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <h3 className="text-base font-bold text-gray-900 dark:text-gray-50">
              Question-by-Question Marking &amp; Mistake Diagnosis ({activePaper.questions.length} Questions)
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500 font-medium hidden md:inline">
              (Collapsed by default — click to inspect)
            </span>
            <button
              onClick={() => toggleAllQuestions(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 transition cursor-pointer border border-gray-200 dark:border-gray-700"
            >
              <ListOrdered className="w-3.5 h-3.5" />
              <span>Expand All</span>
            </button>
            <button
              onClick={() => toggleAllQuestions(false)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 transition cursor-pointer border border-gray-200 dark:border-gray-700"
            >
              <ListCollapse className="w-3.5 h-3.5" />
              <span>Collapse All</span>
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {activePaper.questions.map((q, idx) => {
            const isCritical = q.deductedMarks >= 4;
            const hasDeductions = q.deductedMarks > 0;
            const isExpanded = Boolean(expandedQuestions[idx]); // Collapsed by default as requested!

            return (
              <div
                key={idx}
                className={`rounded-3xl border transition-all overflow-hidden ${
                  isCritical
                    ? 'bg-rose-50/40 dark:bg-rose-950/20 border-rose-200 dark:border-rose-900/60 shadow-xs ring-1 ring-rose-500/10'
                    : hasDeductions
                    ? 'bg-amber-50/30 dark:bg-amber-950/15 border-amber-200 dark:border-amber-900/40 shadow-xs'
                    : 'bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800 shadow-xs'
                }`}
              >
                {/* Question Header Bar */}
                <div
                  onClick={() => toggleQuestion(idx)}
                  className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer hover:bg-gray-50/50 dark:hover:bg-gray-800/40 transition"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-9 h-9 rounded-xl flex items-center justify-center font-black text-xs shrink-0 ${
                        isCritical
                          ? 'bg-rose-600 text-white shadow-xs'
                          : hasDeductions
                          ? 'bg-amber-500 text-white'
                          : 'bg-emerald-600 text-white'
                      }`}
                    >
                      {idx + 1}
                    </span>

                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400">
                          {q.qNo}
                        </span>
                        <span className="text-sm font-bold text-gray-900 dark:text-gray-50">
                          {q.topic}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 line-clamp-1 mt-0.5">
                        {q.questionText}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0 self-end sm:self-center">
                    <div className="text-right">
                      <span className="text-sm font-black font-mono text-gray-900 dark:text-gray-100">
                        {q.awardedMarks} / {q.maxMarks} pts
                      </span>
                      {hasDeductions ? (
                        <span className="text-xs font-bold text-rose-600 dark:text-rose-400 font-mono block">
                          Lost -{q.deductedMarks} pts
                        </span>
                      ) : (
                        <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 font-mono block">
                          Full Marks (100%)
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600"
                    >
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Expanded Details Body */}
                {isExpanded && (
                  <div className="p-5 pt-0 space-y-4 border-t border-gray-100 dark:border-gray-800/60 animate-fade-in">
                    {/* 1. What was the Question */}
                    <div className="p-3.5 rounded-2xl bg-white dark:bg-gray-850 border border-gray-200 dark:border-gray-700/80 space-y-1">
                      <span className="text-[10px] font-black uppercase tracking-wider text-indigo-600 dark:text-indigo-400 block">
                        Original Exam Question:
                      </span>
                      <p className="text-xs font-medium text-gray-900 dark:text-gray-100 leading-relaxed whitespace-pre-line">
                        {q.questionText}
                      </p>
                    </div>

                    {/* 2. Side-by-Side Comparison: What Student Wrote vs Correct Model Answer */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                      {/* What Student Wrote */}
                      <div className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 space-y-1.5">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-gray-700 dark:text-gray-300">
                          <User className="w-3.5 h-3.5 text-gray-500" />
                          <span>Student's Submitted Answer:</span>
                        </div>
                        <p className="text-xs text-gray-700 dark:text-gray-300 leading-relaxed font-sans italic bg-white dark:bg-gray-900/60 p-3 rounded-xl border border-gray-200/60 dark:border-gray-750">
                          "{q.studentAnswer}"
                        </p>
                      </div>

                      {/* Correct Answer / Expected Solution */}
                      <div className="p-4 rounded-2xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/50 space-y-1.5">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800 dark:text-emerald-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Correct Model Answer / Rubric:</span>
                        </div>
                        <p className="text-xs text-gray-800 dark:text-gray-200 leading-relaxed font-sans bg-white dark:bg-gray-900/60 p-3 rounded-xl border border-emerald-100 dark:border-emerald-900/40 whitespace-pre-line">
                          {q.correctAnswer}
                        </p>
                      </div>
                    </div>

                    {/* 3. Why Marks Were Deducted (Clear Reason) */}
                    {hasDeductions && (
                      <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/60 space-y-1.5">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold uppercase tracking-wider text-rose-700 dark:text-rose-300 flex items-center gap-1.5">
                            <AlertTriangle className="w-4 h-4 text-rose-600" />
                            <span>Where Marks Were Deducted &amp; Evaluator Reasons:</span>
                          </span>
                          <span className="text-xs font-mono font-bold text-rose-700 dark:text-rose-300">
                            -{q.deductedMarks} Marks
                          </span>
                        </div>
                        <p className="text-xs text-rose-900 dark:text-rose-100 leading-relaxed whitespace-pre-line font-medium">
                          {q.deductionDetails}
                        </p>

                        {q.misconception && (
                          <div className="pt-1.5 mt-1 border-t border-rose-200/60 dark:border-rose-900/40 text-[11px] text-rose-800 dark:text-rose-200">
                            <strong>Identified Cognitive Misconception:</strong> {q.misconception}
                          </div>
                        )}
                      </div>
                    )}

                    {/* 4. Action Row: Ask Jarvis AI Button */}
                    <div className="pt-2 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between flex-wrap gap-2">
                      <span className="text-xs text-gray-400">
                        {hasDeductions ? 'Need help understanding this question?' : 'Concept mastered!'}
                      </span>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleOpenJarvisTutor(q)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-teal-50 dark:bg-teal-950/60 hover:bg-teal-100 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800 transition cursor-pointer"
                        >
                          <Bot className="w-4 h-4 text-teal-600" />
                          <span>Preview Jarvis AI Explanation</span>
                        </button>

                        <button
                          onClick={() => handleNavigateToJarvis(q)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs transition cursor-pointer"
                        >
                          <Sparkles className="w-4 h-4" />
                          <span>Ask Jarvis AI in Tutor Chat</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 4. MODALS (RENDERED VIA PORTAL TO BODY FOR FLAWLESS VIEWPORT CENTERING)   */}
      {/* ========================================================================= */}

      {/* 4A. SCANNING / CAMERA AI EVALUATION PROGRESS OVERLAY */}
      {scanningProgress &&
        createPortal(
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md animate-fade-in">
            <div className="bg-white dark:bg-gray-900 rounded-3xl border border-indigo-200 dark:border-indigo-800 p-7 max-w-md w-full space-y-5 shadow-2xl text-center animate-scale-up">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shadow-inner">
                <RefreshCw className="w-7 h-7 animate-spin" />
              </div>

              <div className="space-y-1">
                <h3 className="text-base font-black text-gray-900 dark:text-gray-50">
                  AI Evaluator &amp; OCR Engine Active
                </h3>
                <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed font-medium">
                  {scanningProgress.message}
                </p>
              </div>

              {/* Progress Steps */}
              <div className="space-y-2 text-left pt-2 border-t border-gray-100 dark:border-gray-800">
                <div className={`flex items-center gap-2 text-xs ${scanningProgress.step >= 1 ? 'text-indigo-600 dark:text-indigo-400 font-bold' : 'text-gray-400'}`}>
                  {scanningProgress.step > 1 ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <RefreshCw className="w-3.5 h-3.5 animate-spin" />}
                  <span>1. Digitizing Handwritten Student Script</span>
                </div>
                <div className={`flex items-center gap-2 text-xs ${scanningProgress.step >= 2 ? 'text-indigo-600 dark:text-indigo-400 font-bold' : 'text-gray-400'}`}>
                  {scanningProgress.step > 2 ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : scanningProgress.step === 2 ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Clock className="w-3.5 h-3.5" />}
                  <span>2. Correlating against Master Q&amp;A Scheme</span>
                </div>
                <div className={`flex items-center gap-2 text-xs ${scanningProgress.step >= 3 ? 'text-indigo-600 dark:text-indigo-400 font-bold' : 'text-gray-400'}`}>
                  {scanningProgress.step >= 3 ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Clock className="w-3.5 h-3.5" />}
                  <span>3. Diagnosing Mistakes &amp; Cognitive Gaps</span>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* 4B. MASTER QUESTION PAPER & MODEL ANSWER KEY MODAL */}
      {showMasterKeyModal &&
        createPortal(
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-900/75 backdrop-blur-md animate-fade-in overflow-y-auto">
            <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 p-6 sm:p-7 max-w-3xl w-full space-y-5 shadow-2xl max-h-[90vh] overflow-y-auto animate-scale-up">
              {/* Header */}
              <div className="flex items-center justify-between pb-4 border-b border-gray-100 dark:border-gray-800">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-2xl bg-emerald-600 text-white shadow-xs">
                    <KeyRound className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 block">
                      Official University Examination Scheme
                    </span>
                    <h3 className="text-lg font-black text-gray-900 dark:text-gray-50">
                      Master Question Paper &amp; Model Answer Key
                    </h3>
                    <p className="text-xs text-gray-500">
                      {activeMasterKey.subject} ({activeMasterKey.subjectCode}) &bull; {activeMasterKey.examTitle}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setShowMasterKeyModal(false)}
                  className="p-1.5 rounded-xl text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Rubric Scheme Banner & Upload Custom Key Action */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-50/90 to-teal-50/90 dark:from-emerald-950/40 dark:to-teal-950/40 border border-emerald-200 dark:border-emerald-800 space-y-2.5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <span className="font-bold text-emerald-900 dark:text-emerald-100 text-xs flex items-center gap-1.5">
                    <FileCheck2 className="w-4 h-4 text-emerald-600" />
                    Curriculum Marking Scheme &amp; Max Marks:
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200">
                      Max: {activeMasterKey.maxScore} Pts
                    </span>
                    <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300">
                      Pass: {activeMasterKey.passingScore} Pts
                    </span>
                  </div>
                </div>

                <p className="text-xs text-emerald-950 dark:text-emerald-200 leading-relaxed">
                  {activeMasterKey.rubricOverview}
                </p>

                {/* Upload Custom Answer Key Option for Faculty / Demo */}
                <div className="pt-2 border-t border-emerald-200/60 dark:border-emerald-800/60 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="text-[11px] text-emerald-800 dark:text-emerald-300">
                    {customAnswerKeyFile ? (
                      <span className="font-bold">
                        ✓ Custom Answer Key Linked: {customAnswerKeyFile.name} ({customAnswerKeyFile.size})
                      </span>
                    ) : (
                      <span>Demonstrating default official model solution and marking rubric.</span>
                    )}
                  </div>
                  <button
                    onClick={() => answerKeyInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-white dark:bg-gray-900 hover:bg-emerald-100 text-emerald-800 dark:text-emerald-200 border border-emerald-300 dark:border-emerald-700 transition cursor-pointer shadow-2xs"
                  >
                    <Upload className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Upload Custom Answer Key File (.pdf/.docx)</span>
                  </button>
                </div>
              </div>

              {/* Master Questions & Model Answers List */}
              <div className="space-y-3.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500">
                  Official Questions, Rubric Points &amp; Model Solutions ({activeMasterKey.questions.length} Questions)
                </h4>

                <div className="space-y-3">
                  {activeMasterKey.questions.map((item, qIdx) => (
                    <div
                      key={qIdx}
                      className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-800/40 border border-gray-200 dark:border-gray-800 space-y-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="w-6 h-6 rounded-lg bg-emerald-600 text-white font-bold text-xs flex items-center justify-center">
                            {qIdx + 1}
                          </span>
                          <span className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400">
                            {item.qNo}
                          </span>
                          <span className="text-xs font-bold text-gray-900 dark:text-gray-100">
                            {item.topic}
                          </span>
                        </div>
                        <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                          {item.maxMarks} Points
                        </span>
                      </div>

                      {/* Rubric Points */}
                      <div className="p-3 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-750 text-xs space-y-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500 block">
                          Marking Scheme &amp; Partial Credit Rubric:
                        </span>
                        <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300 font-medium">
                          {item.rubricPoints.map((pt, pIdx) => (
                            <li key={pIdx}>{pt}</li>
                          ))}
                        </ul>
                      </div>

                      {/* Model Solution */}
                      <div className="p-3 rounded-xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/50 text-xs space-y-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 block flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                          Expected Model Answer:
                        </span>
                        <p className="text-gray-800 dark:text-gray-200 leading-relaxed whitespace-pre-line font-mono text-[11px]">
                          {item.modelAnswer}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions Footer */}
              <div className="pt-2 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between">
                <span className="text-xs text-gray-400">
                  EduPulse AI correlates OCR student scripts directly against this scheme.
                </span>
                <button
                  onClick={() => setShowMasterKeyModal(false)}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs transition cursor-pointer"
                >
                  Close Answer Key
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* 4C. INLINE JARVIS AI EXPLANATION MODAL */}
      {activeJarvisModal &&
        createPortal(
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-900/75 backdrop-blur-md animate-fade-in overflow-y-auto">
            <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 p-6 max-w-2xl w-full space-y-4 shadow-2xl max-h-[90vh] overflow-y-auto animate-scale-up">
              <div className="flex items-center justify-between pb-3 border-b border-gray-100 dark:border-gray-800">
                <div className="flex items-center gap-2.5">
                  <div className="p-2.5 rounded-2xl bg-teal-600 text-white shadow-xs">
                    <Bot className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-gray-900 dark:text-gray-50">
                      Jarvis AI Socratic Remediation
                    </h3>
                    <p className="text-xs text-gray-500">
                      Targeted guidance for {activeJarvisModal.question.qNo}: {activeJarvisModal.question.topic}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setActiveJarvisModal(null)}
                  className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {jarvisLoading ? (
                <div className="py-12 text-center space-y-2">
                  <RefreshCw className="w-8 h-8 text-teal-600 animate-spin mx-auto" />
                  <p className="text-xs text-gray-500 font-medium">
                    Jarvis is synthesizing a personalized pedagogical explanation...
                  </p>
                </div>
              ) : (
                <div className="space-y-4 text-xs leading-relaxed text-gray-800 dark:text-gray-200">
                  {/* 1. What Went Wrong */}
                  <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/60 space-y-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-rose-700 dark:text-rose-300 block">
                      1. Why Your Reasoning Failed on the Exam:
                    </span>
                    <p className="text-rose-900 dark:text-rose-100">
                      {activeJarvisModal.question.deductionDetails}
                    </p>
                  </div>

                  {/* 2. Step-by-Step Concept Breakdown */}
                  <div className="p-4 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-900/60 space-y-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300 block">
                      2. Jarvis Step-by-Step Model Explanation:
                    </span>
                    <p className="whitespace-pre-line text-gray-800 dark:text-gray-200">
                      {activeJarvisModal.question.correctAnswer}
                    </p>
                  </div>

                  {/* 3. Socratic Practice Question */}
                  <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/60 space-y-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 block">
                      3. Quick Concept Verification Check:
                    </span>
                    <p className="font-semibold text-gray-900 dark:text-gray-100">
                      If Available = [0, 0, 0] but Process P2 holds resources [1, 1, 1] with Need = [0, 0, 0], can the system still finish safely?
                    </p>
                    <p className="text-[11px] text-emerald-700 dark:text-emerald-300">
                      💡 <em>Hint: Yes! Because P2 requires 0 additional resources, it can immediately finish and release its allocation back to Available!</em>
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="pt-2 flex items-center justify-between gap-3">
                    <button
                      onClick={() => setActiveJarvisModal(null)}
                      className="px-4 py-2 rounded-xl text-xs font-bold bg-gray-100 hover:bg-gray-200 text-gray-700 transition cursor-pointer"
                    >
                      Close
                    </button>

                    <button
                      onClick={() => {
                        const q = activeJarvisModal.question;
                        setActiveJarvisModal(null);
                        handleNavigateToJarvis(q);
                      }}
                      className="px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs transition flex items-center gap-1.5 cursor-pointer"
                    >
                      <Bot className="w-4 h-4" />
                      <span>Open in Full Jarvis Tutor</span>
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
