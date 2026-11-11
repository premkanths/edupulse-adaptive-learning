import React, { useEffect, useState } from 'react';
import { studentApi } from '../api/client';
import api from '../services/api';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { Alert } from '../components/Alert';
import {
  Lightbulb,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Sparkles,
  Layers,
  Github,
  Code2,
  ExternalLink,
  FileText,
  Briefcase,
  GraduationCap,
  RotateCw,
  Compass,
  Calendar,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const Recommendations = () => {
  const [recs, setRecs] = useState([]);
  const [externalProfiles, setExternalProfiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [selectedSemesterPlan, setSelectedSemesterPlan] = useState('SEM_5');
  const [showStepDetails, setShowStepDetails] = useState(false);
  const [showGhTips, setShowGhTips] = useState(false);
  const [showLcTips, setShowLcTips] = useState(false);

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

  const fetchPlanData = async () => {
    try {
      setLoading(true);
      setError(null);
      const [recsRes, profileRes] = await Promise.all([
        studentApi.getRecommendations(),
        api.get('/student/external-profiles').catch(() => ({ data: { data: [] } }))
      ]);

      if (recsRes.success) {
        setRecs(recsRes.data || []);
      } else {
        setError(recsRes.message);
      }

      if (profileRes.data?.data) {
        setExternalProfiles(profileRes.data.data);
      }
    } catch (err) {
      setError(err.message || 'Failed to load today\'s plan.');
    } finally {
      setLoading(false);
    }
  };

  const handleRefreshPlan = async () => {
    try {
      setRefreshing(true);
      const res = await api.post('/student/recommendations/refresh');
      if (res.data?.success) {
        setRecs(res.data.data || []);
      }
    } catch (err) {
      console.error('Failed to refresh plan:', err);
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchPlanData();
  }, []);

  if (loading) {
    return <LoadingSpinner size="lg" text="Tailoring your today's academic reading plan..." />;
  }

  if (error) {
    return <Alert type="error" title="Error Loading Plan" message={error} />;
  }

  const primaryRec = recs[0] || null;

  // Developer profiles data
  const gh = externalProfiles.find((p) => p.platform === 'GITHUB');
  const lc = externalProfiles.find((p) => p.platform === 'LEETCODE');
  const hasProfiles = !!(gh || lc);

  let ghMetrics = { totalCommits: 142, publicRepos: 12, topLanguage: 'TypeScript' };
  let lcMetrics = { totalSolved: 68, easySolved: 35, mediumSolved: 28, hardSolved: 5, ranking: 'Top 25%' };

  try {
    if (gh?.metricsJson) {
      const parsed = typeof gh.metricsJson === 'string' ? JSON.parse(gh.metricsJson) : gh.metricsJson;
      ghMetrics = { ...ghMetrics, ...parsed };
    }
  } catch (e) {}

  try {
    if (lc?.metricsJson) {
      const parsed = typeof lc.metricsJson === 'string' ? JSON.parse(lc.metricsJson) : lc.metricsJson;
      lcMetrics = { ...lcMetrics, ...parsed };
    }
  } catch (e) {}

  return (
    <div className="space-y-8 max-w-7xl mx-auto animate-fade-in">
      {/* 1. PAGE HEADER */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-gray-200 dark:border-gray-800 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              <span>Personalized Study Routine</span>
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-gray-50 tracking-tight">
            Today's Plan
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 max-w-2xl leading-relaxed">
            Your concise 30-minute daily academic workflow and non-academic career &amp; portfolio guidance.
          </p>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <Link
            to="/student/career-guidance"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 shadow-xs transition cursor-pointer shrink-0"
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Semester Roadmap</span>
          </Link>

          <button
            onClick={handleRefreshPlan}
            disabled={refreshing}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 shadow-xs transition cursor-pointer disabled:opacity-50 shrink-0"
          >
            <RotateCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
            <span>{refreshing ? 'Refreshing...' : 'Re-calculate'}</span>
          </button>
        </div>
      </div>

      {/* 2. SECTION 1: 3-STEP DAILY ACADEMIC WORKFLOW */}
      <div className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 dark:border-gray-800 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-gray-900 dark:text-gray-50">
                Daily Academic Routine
              </h2>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                3 focused steps to turn learning gaps into verified mastery
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> ~30m
            </span>
            <button
              onClick={() => setShowStepDetails(!showStepDetails)}
              className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>{showStepDetails ? 'Hide details' : 'Show details'}</span>
              {showStepDetails ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Step 1 */}
          <div className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700/80 space-y-2 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 px-2.5 py-0.5 rounded-md">
                  Step 1 · 15m
                </span>
                <BookOpen className="w-4 h-4 text-indigo-500" />
              </div>
              <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100">
                Read Lecture Notes
              </h3>
              {showStepDetails && (
                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed animate-fade-in">
                  Open your faculty's uploaded lecture PDF for {primaryRec?.topic?.name || 'your key topic'} and review key definitions and solved examples.
                </p>
              )}
            </div>
            <Link
              to={`/student/materials?topic=${encodeURIComponent(primaryRec?.topic?.name || '')}&autoOpen=true`}
              className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline pt-2 border-t border-gray-200/60 dark:border-gray-700/60"
            >
              <span>Open Notes</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>

          {/* Step 2 */}
          <div className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700/80 space-y-2 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/60 px-2.5 py-0.5 rounded-md">
                  Step 2 · 10m
                </span>
                <FileText className="w-4 h-4 text-rose-500" />
              </div>
              <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100">
                Inspect Exam Mistakes
              </h3>
              {showStepDetails && (
                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed animate-fade-in">
                  Review points lost on your marked test answer sheets and understand the teacher's AI diagnosis.
                </p>
              )}
            </div>
            <Link
              to="/student/results"
              className="inline-flex items-center gap-1 text-xs font-bold text-rose-600 dark:text-rose-400 hover:underline pt-2 border-t border-gray-200/60 dark:border-gray-700/60"
            >
              <span>Review Deductions</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>

          {/* Step 3 */}
          <div className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700/80 space-y-2 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-0.5 rounded-md">
                  Step 3 · 5m
                </span>
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              </div>
              <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100">
                Verify with Practice Quiz
              </h3>
              {showStepDetails && (
                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed animate-fade-in">
                  Attempt a brief multiple-choice quiz to update your cognitive mastery score and confirm concept retention.
                </p>
              )}
            </div>
            <Link
              to={`/student/quizzes?topic=${encodeURIComponent(primaryRec?.topic?.name || '')}&autoStart=true`}
              className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline pt-2 border-t border-gray-200/60 dark:border-gray-700/60"
            >
              <span>Launch Quiz</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </div>
      </div>

      {/* 2.5 SECTION: THIS SEMESTER PLAN (6-MONTH ACADEMIC MILESTONES) */}
      <div className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 dark:border-gray-800 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-gray-900 dark:text-gray-50">
                This Semester Plan (6-Month Academic Milestones)
              </h2>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Select your academic roadmap to view monthly syllabus goals and milestones
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <select
                value={selectedSemesterPlan}
                onChange={(e) => setSelectedSemesterPlan(e.target.value)}
                className="appearance-none py-2 pl-3 pr-8 rounded-xl text-xs font-bold bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="SEM_5">Semester 5 (Current 6 Months Plan)</option>
                <option value="SEM_6">Semester 6 (Upcoming 6 Months Plan)</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 absolute right-2.5 top-3 text-gray-400 pointer-events-none" />
            </div>

            <Link
              to="/student/career-guidance"
              className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1 shrink-0"
            >
              <span>Full Roadmap</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* 6 Monthly Milestone Horizontal Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {semesterPlans[selectedSemesterPlan].milestones.map((m, idx) => (
            <div
              key={idx}
              className={`p-3.5 rounded-2xl border text-xs flex flex-col justify-between space-y-2 transition ${
                m.status === 'COMPLETED'
                  ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800'
                  : m.status === 'IN_PROGRESS'
                  ? 'bg-indigo-50/60 dark:bg-indigo-950/40 border-indigo-200 dark:border-indigo-800 ring-2 ring-indigo-500/20'
                  : 'bg-gray-50 dark:bg-gray-800/40 border-gray-200 dark:border-gray-800'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-mono font-black text-[11px] text-gray-500 dark:text-gray-400">
                    {m.month}
                  </span>
                  <span
                    className={`text-[9px] font-black uppercase px-1.5 py-0.5 rounded ${
                      m.status === 'COMPLETED'
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-300'
                        : m.status === 'IN_PROGRESS'
                        ? 'bg-indigo-600 text-white animate-pulse'
                        : 'bg-gray-200 text-gray-600 dark:bg-gray-700 dark:text-gray-300'
                    }`}
                  >
                    {m.status === 'IN_PROGRESS' ? 'Current' : m.status === 'COMPLETED' ? 'Done' : 'Next'}
                  </span>
                </div>
                <h4 className="font-bold text-gray-900 dark:text-gray-100 line-clamp-2 leading-tight">
                  {m.focus}
                </h4>
              </div>
              <p className="text-[11px] text-gray-500 dark:text-gray-400 line-clamp-2">
                {m.target}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 3. SECTION 2: NON-ACADEMIC CAREER & PORTFOLIO GUIDANCE */}
      <div className="space-y-6">
        {/* HEADER HERO FOR PORTFOLIO GUIDANCE */}
        <div className="p-6 sm:p-7 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white shadow-md border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-xl bg-indigo-600/30 text-indigo-300 border border-indigo-500/30">
                <Briefcase className="w-5 h-5" />
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-300">
                Placement &amp; Industry Alignment
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight">
              Non-Academic Career &amp; Portfolio Guidance
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
              Recruiters look for strong classroom fundamentals plus demonstrable GitHub repositories and algorithmic problem-solving. Here is your portfolio readiness snapshot.
            </p>
          </div>

          <Link
            to="/student/connected-accounts"
            className="px-4 py-2.5 rounded-xl text-xs font-bold bg-white text-slate-900 hover:bg-indigo-50 shadow-md transition flex items-center gap-2 shrink-0 cursor-pointer"
          >
            <ExternalLink className="w-4 h-4 text-indigo-600" />
            <span>{hasProfiles ? 'Manage Connected Accounts' : 'Connect GitHub & LeetCode'}</span>
          </Link>
        </div>

        {/* TWO MAIN CARDS: GITHUB & LEETCODE */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* GITHUB CARD */}
          <div className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs space-y-5 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-800 pb-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-slate-900 text-white dark:bg-slate-800 shadow-xs">
                    <Github className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-gray-900 dark:text-gray-50 flex items-center gap-2">
                      <span>GitHub Engineering Portfolio</span>
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Version control, software architecture &amp; project evidence
                    </p>
                  </div>
                </div>

                {gh ? (
                  <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-200 dark:border-emerald-800">
                    @{gh.username}
                  </span>
                ) : (
                  <span className="text-[11px] font-bold text-gray-500 bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-full">
                    Sample Data
                  </span>
                )}
              </div>

              {/* METRICS ROW */}
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3.5 rounded-2xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200/70 dark:border-gray-700/70 text-center">
                  <span className="text-lg font-black text-gray-900 dark:text-gray-100 font-mono">
                    {ghMetrics.totalCommits || 142}
                  </span>
                  <span className="text-[10px] text-gray-500 dark:text-gray-400 block font-semibold uppercase mt-0.5">
                    Total Commits
                  </span>
                </div>

                <div className="p-3.5 rounded-2xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200/70 dark:border-gray-700/70 text-center">
                  <span className="text-lg font-black text-gray-900 dark:text-gray-100 font-mono">
                    {ghMetrics.publicRepos || 12}
                  </span>
                  <span className="text-[10px] text-gray-500 dark:text-gray-400 block font-semibold uppercase mt-0.5">
                    Public Repos
                  </span>
                </div>

                <div className="p-3.5 rounded-2xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200/70 dark:border-gray-700/70 text-center">
                  <span className="text-lg font-black text-gray-900 dark:text-gray-100 font-mono">
                    {ghMetrics.topLanguage || 'TypeScript'}
                  </span>
                  <span className="text-[10px] text-gray-500 dark:text-gray-400 block font-semibold uppercase mt-0.5">
                    Primary Tech
                  </span>
                </div>
              </div>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => setShowGhTips(!showGhTips)}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700/70 text-xs font-bold text-gray-800 dark:text-gray-200 flex items-center justify-between cursor-pointer transition"
                >
                  <span className="flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    <span>Portfolio Placement Tips</span>
                  </span>
                  {showGhTips ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                </button>

                {showGhTips && (
                  <p className="mt-2 p-3 rounded-xl bg-slate-100/70 dark:bg-slate-800/80 text-xs text-gray-600 dark:text-gray-300 leading-relaxed border border-slate-200 dark:border-slate-700 animate-fade-in">
                    Pin 3 full-stack projects showing clean directory structure, README setup instructions, API error handling, and test suites.
                  </p>
                )}
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between">
              <span className="text-xs text-gray-500">Active Contributor</span>
              <Link
                to="/student/connected-accounts"
                className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
              >
                <span>Edit Account</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* LEETCODE CARD */}
          <div className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs space-y-5 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-800 pb-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-amber-500 text-white shadow-xs">
                    <Code2 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-gray-900 dark:text-gray-50 flex items-center gap-2">
                      <span>LeetCode Algorithmic Readiness</span>
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Coding interview prep &amp; problem metrics
                    </p>
                  </div>
                </div>

                {lc ? (
                  <span className="text-[11px] font-bold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60 px-3 py-1 rounded-full border border-amber-200 dark:border-amber-800">
                    @{lc.username}
                  </span>
                ) : (
                  <span className="text-[11px] font-bold text-gray-500 bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-full">
                    Sample Data
                  </span>
                )}
              </div>

              {/* METRICS ROW */}
              <div className="grid grid-cols-4 gap-2">
                <div className="p-3 rounded-2xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200/70 dark:border-gray-700/70 text-center">
                  <span className="text-lg font-black text-gray-900 dark:text-gray-100 font-mono">
                    {lcMetrics.totalSolved || 68}
                  </span>
                  <span className="text-[10px] text-gray-500 dark:text-gray-400 block font-semibold uppercase mt-0.5">
                    Solved
                  </span>
                </div>

                <div className="p-3 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200/70 dark:border-emerald-800/60 text-center">
                  <span className="text-lg font-black text-emerald-700 dark:text-emerald-300 font-mono">
                    {lcMetrics.easySolved || 35}
                  </span>
                  <span className="text-[10px] text-emerald-600 dark:text-emerald-400 block font-semibold uppercase mt-0.5">
                    Easy
                  </span>
                </div>

                <div className="p-3 rounded-2xl bg-amber-50/70 dark:bg-amber-950/40 border border-amber-200/70 dark:border-amber-800/60 text-center">
                  <span className="text-lg font-black text-amber-700 dark:text-amber-300 font-mono">
                    {lcMetrics.mediumSolved || 28}
                  </span>
                  <span className="text-[10px] text-amber-600 dark:text-amber-400 block font-semibold uppercase mt-0.5">
                    Medium
                  </span>
                </div>

                <div className="p-3 rounded-2xl bg-rose-50/70 dark:bg-rose-950/40 border border-rose-200/70 dark:border-rose-800/60 text-center">
                  <span className="text-lg font-black text-rose-700 dark:text-rose-300 font-mono">
                    {lcMetrics.hardSolved || 5}
                  </span>
                  <span className="text-[10px] text-rose-600 dark:text-rose-400 block font-semibold uppercase mt-0.5">
                    Hard
                  </span>
                </div>
              </div>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => setShowLcTips(!showLcTips)}
                  className="w-full p-2.5 rounded-xl bg-amber-50/60 dark:bg-amber-950/30 hover:bg-amber-100/60 dark:hover:bg-amber-900/40 border border-amber-200/80 dark:border-amber-900/40 text-xs font-bold text-amber-900 dark:text-amber-200 flex items-center justify-between cursor-pointer transition"
                >
                  <span className="flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                    <span>Interview Milestone Guidance</span>
                  </span>
                  {showLcTips ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                </button>

                {showLcTips && (
                  <p className="mt-2 p-3 rounded-xl bg-amber-100/50 dark:bg-amber-950/40 text-xs text-gray-700 dark:text-gray-300 leading-relaxed border border-amber-200 dark:border-amber-900/40 animate-fade-in">
                    Focus on mastering <strong>Binary Search Trees</strong> and <strong>Graph BFS/DFS</strong> to cross the 100+ problem solved milestone for technical campus interviews.
                  </p>
                )}
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between">
              <span className="text-xs text-gray-500">Ranking: {lcMetrics.ranking || 'Top 25%'}</span>
              <Link
                to="/student/connected-accounts"
                className="text-xs font-bold text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1"
              >
                <span>Edit Account</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Recommendations;
