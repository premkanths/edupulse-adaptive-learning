import React, { useEffect, useState } from 'react';
import { studentApi } from '../api/client';
import api from '../services/api';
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
  Briefcase
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export const CareerGuidance = () => {
  const [recs, setRecs] = useState([]);
  const [examPapers, setExamPapers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedSemesterPlan, setSelectedSemesterPlan] = useState('SEM_5');
  const [expandedWeakConcept, setExpandedWeakConcept] = useState(null);
  const [expandedRecId, setExpandedRecId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchGuidanceData();
  }, []);

  const fetchGuidanceData = async () => {
    try {
      setLoading(true);
      setError(null);
      const [recsRes, papersRes] = await Promise.all([
        studentApi.getRecommendations(),
        studentApi.getExamPapers().catch(() => ({ success: false, data: [] }))
      ]);

      if (recsRes.success) {
        setRecs(recsRes.data || []);
      } else {
        setError(recsRes.message);
      }

      if (papersRes.success && Array.isArray(papersRes.data)) {
        setExamPapers(papersRes.data);
      }
    } catch (err) {
      setError(err.message || 'Failed to load career guidance and roadmap.');
    } finally {
      setLoading(false);
    }
  };

  // Extract weak concepts from exam papers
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

  const semesterPlans = {
    SEM_5: {
      name: 'Semester 5 — Current 6 Months Plan (Advanced DSA & Database Systems)',
      duration: 'Month 1 to Month 6 (24 Weeks)',
      milestones: [
        { month: 'Month 1', focus: 'Linear Data Structures & Relational SQL', status: 'COMPLETED', target: 'Arrays, Linked Lists, Basic Queries' },
        { month: 'Month 2', focus: 'Non-Linear Trees & Database Normalization', status: 'IN_PROGRESS', target: 'Binary Trees, BST, B-Trees, 1NF to BCNF' },
        { month: 'Month 3', focus: 'Graph Algorithms & Transactions', status: 'UPCOMING', target: 'BFS, DFS, Dijkstra, ACID Properties, Concurrency' },
        { month: 'Month 4', focus: 'Indexing & Dynamic Programming', status: 'UPCOMING', target: 'B+ Tree Indexing, Memoization, DP Patterns' },
        { month: 'Month 5', focus: 'Comprehensive Mocks & Technical Placement', status: 'UPCOMING', target: 'Company-specific MCQs, Coding Rounds, System Design' },
        { month: 'Month 6', focus: 'University Semester Examinations & Viva', status: 'UPCOMING', target: 'End-term evaluation, final portfolio submission' }
      ]
    },
    SEM_6: {
      name: 'Semester 6 — Upcoming 6 Months Plan (Operating Systems, Networks & Cloud)',
      duration: 'Upcoming Semester (24 Weeks)',
      milestones: [
        { month: 'Month 1', focus: 'Processes, Threads & CPU Scheduling', status: 'UPCOMING', target: 'Process control blocks, scheduling algorithms' },
        { month: 'Month 2', focus: 'Memory Management & Virtual Memory', status: 'UPCOMING', target: 'Paging, TLB, Page replacement algorithms' },
        { month: 'Month 3', focus: 'Computer Networks: OSI & TCP/IP Stack', status: 'UPCOMING', target: 'Subnetting, routing algorithms, transport layer' },
        { month: 'Month 4', focus: 'Application Protocols & Web Infrastructure', status: 'UPCOMING', target: 'HTTP/3, DNS, Load balancers, microservices' },
        { month: 'Month 5', focus: 'Distributed Systems & Cloud Computing', status: 'UPCOMING', target: 'Docker, Kubernetes, AWS/GCP essentials' },
        { month: 'Month 6', focus: 'Capstone Project Evaluation & Placement Drive', status: 'UPCOMING', target: 'Full-stack industry project defense' }
      ]
    }
  };

  const activePlan = semesterPlans[selectedSemesterPlan] || semesterPlans.SEM_5;

  if (loading) {
    return <LoadingSpinner size="lg" text="Loading your career roadmap and guidance..." />;
  }

  if (error) {
    return <Alert type="error" title="Error Loading Guidance" message={error} />;
  }

  return (
    <div className="space-y-8 max-w-7xl mx-auto animate-fade-in">
      {/* 1. PAGE HEADER */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-gray-200 dark:border-gray-800 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 shadow-xs">
              <Compass className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              <span>Career Guidance &amp; Academic Progression</span>
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-gray-50 tracking-tight">
            Semester Roadmap &amp; Career Guidance
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 max-w-3xl leading-relaxed">
            Your structured 6-month semester learning roadmap, diagnosed concepts requiring revision, and targeted practice to prepare you for college exams and industry hiring.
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

      {/* 2. SEMESTER ROADMAP (6 MONTHS PLAN) */}
      <div className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 dark:border-gray-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-gray-900 dark:text-gray-50">
                Semester Roadmap (6 Months Plan)
              </h2>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Track syllabus progression month-by-month and maintain steady exam readiness
              </p>
            </div>
          </div>

          {/* Semester Selector Dropdown */}
          <div className="relative min-w-[280px]">
            <select
              value={selectedSemesterPlan}
              onChange={(e) => setSelectedSemesterPlan(e.target.value)}
              className="w-full appearance-none px-4 py-2.5 rounded-xl text-xs font-bold bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer pr-10"
            >
              <option value="SEM_5">Semester 5 (Current: DSA &amp; DBMS 6-Month Plan)</option>
              <option value="SEM_6">Semester 6 (Upcoming: OS, Networks &amp; Cloud)</option>
            </select>
            <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-3 pointer-events-none" />
          </div>
        </div>

        {/* 6 Months Roadmap Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {activePlan.milestones.map((m, idx) => {
            const isCompleted = m.status === 'COMPLETED';
            const isInProgress = m.status === 'IN_PROGRESS';

            return (
              <div
                key={idx}
                className={`p-4 rounded-2xl border transition-all flex flex-col justify-between space-y-3 ${
                  isInProgress
                    ? 'bg-indigo-50/50 dark:bg-indigo-950/30 border-indigo-300 dark:border-indigo-800 ring-2 ring-indigo-500/20'
                    : isCompleted
                    ? 'bg-emerald-50/30 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900/40'
                    : 'bg-gray-50/50 dark:bg-gray-800/40 border-gray-200 dark:border-gray-800'
                }`}
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black font-mono text-gray-500 dark:text-gray-400">
                      {m.month}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                        isInProgress
                          ? 'bg-indigo-600 text-white'
                          : isCompleted
                          ? 'bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300'
                          : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
                      }`}
                    >
                      {isInProgress ? 'Active Phase' : isCompleted ? 'Completed' : 'Upcoming'}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-gray-900 dark:text-gray-50 leading-snug">
                    {m.focus}
                  </h3>
                  <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                    {m.target}
                  </p>
                </div>

                <div className="pt-2 border-t border-gray-100 dark:border-gray-800 text-[11px] font-medium text-gray-500 dark:text-gray-400 flex items-center justify-between">
                  <span>Target Milestones</span>
                  <span className="text-indigo-600 dark:text-indigo-400 font-bold">Week {idx * 4 + 1}–{idx * 4 + 4}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. WEAK CONCEPTS IDENTIFIED THROUGH QUIZZES AND EXAM PAPERS */}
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
                        <strong className="text-rose-600 dark:text-rose-400">Misconception:</strong> {item.diagnosis}
                      </p>
                      <p className="text-[11px] leading-relaxed text-emerald-700 dark:text-emerald-400">
                        <strong className="text-emerald-800 dark:text-emerald-300">Remedy:</strong> {item.action}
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
                        <ArrowRight className="w-3 h-3" />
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

      {/* 4. SIMPLIFIED CORE COURSE TOPICS FOR REVISION */}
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
                Checklist prioritized by difficulty and prerequisite impact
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
                    {isRecOpen ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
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
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CareerGuidance;
