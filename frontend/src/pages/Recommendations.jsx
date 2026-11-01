import React, { useEffect, useState } from 'react';
import { studentApi } from '../api/client';
import api from '../services/api';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { Alert } from '../components/Alert';
import {
  Lightbulb,
  Info,
  ArrowRight,
  BookOpen,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Compass,
  RotateCw,
  X,
  Target,
  Sparkles,
  Layers,
  HelpCircle,
  Github,
  Code2,
  ExternalLink,
  FileText,
  Briefcase,
  GraduationCap,
  ChevronRight,
  Terminal,
  CheckCircle,
  TrendingUp,
  Star
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const Recommendations = () => {
  const [recs, setRecs] = useState([]);
  const [externalProfiles, setExternalProfiles] = useState([]);
  const [examPapers, setExamPapers] = useState([]);
  const [activeScope, setActiveScope] = useState('ACADEMIC'); // 'ACADEMIC' | 'CAREER'
  const [filterTab, setFilterTab] = useState('ALL'); // 'ALL' | 'WEAK' | 'CHALLENGE'
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [selectedWhyThis, setSelectedWhyThis] = useState(null);

  const fetchRecs = async () => {
    try {
      setLoading(true);
      setError(null);
      const [res, profileRes, papersRes] = await Promise.all([
        studentApi.getRecommendations(),
        api.get('/student/external-profiles').catch(() => ({ data: { data: [] } })),
        studentApi.getExamPapers().catch(() => ({ success: false, data: [] }))
      ]);

      if (res.success) {
        const deduplicated = deduplicateByTopic(res.data || []);
        setRecs(deduplicated);
      } else {
        setError(res.message);
      }

      if (profileRes.data?.data) {
        setExternalProfiles(profileRes.data.data);
      }

      if (papersRes.success && Array.isArray(papersRes.data)) {
        setExamPapers(papersRes.data);
      }
    } catch (err) {
      setError(err.message || 'Failed to load recommendations.');
    } finally {
      setLoading(false);
    }
  };

  const deduplicateByTopic = (list) => {
    const seen = new Set();
    const result = [];
    for (const r of list) {
      const topicId = r.topic?.id || r.id;
      if (!seen.has(topicId)) {
        seen.add(topicId);
        result.push(r);
      }
    }
    return result;
  };

  const handleRefreshRecs = async () => {
    try {
      setRefreshing(true);
      const res = await api.post('/student/recommendations/refresh');
      if (res.data?.success) {
        setRecs(deduplicateByTopic(res.data.data || []));
      }
    } catch (err) {
      console.error('Failed to refresh recommendations:', err);
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchRecs();
  }, []);

  if (loading) {
    return <LoadingSpinner size="lg" text="Tailoring your academic reading plan &amp; career guidance..." />;
  }

  if (error) {
    return <Alert type="error" title="Error Loading Guidance" message={error} />;
  }

  const typeConfig = {
    PRACTICE_WEAK_TOPIC: {
      badge: 'Focus Weak Concept',
      badgeColor: 'bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800',
      icon: AlertTriangle,
      actionText: 'Practice Topic',
    },
    REVIEW_PREREQUISITE: {
      badge: 'Prerequisite Required',
      badgeColor: 'bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800',
      icon: Info,
      actionText: 'Review Prerequisite',
    },
    REVIEW_MISCONCEPTION: {
      badge: 'Exam Misconception',
      badgeColor: 'bg-red-50 dark:bg-red-950/50 text-red-700 dark:text-red-300 border-red-200 dark:border-red-800',
      icon: AlertTriangle,
      actionText: 'Ask Jarvis to Explain',
    },
    LEARN_BASICS: {
      badge: 'Fundamental Concept',
      badgeColor: 'bg-sky-50 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300 border-sky-200 dark:border-sky-800',
      icon: BookOpen,
      actionText: 'Read Lecture Notes',
    },
    PRACTICE_WORKED_EXAMPLE: {
      badge: 'Worked Example &amp; Code',
      badgeColor: 'bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800',
      icon: Code2,
      actionText: 'Study Worked Example',
    },
    SPACED_REVISION: {
      badge: 'Spaced Memory Refresh',
      badgeColor: 'bg-purple-50 dark:bg-purple-950/50 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800',
      icon: Clock,
      actionText: '5-Min Refresh Quiz',
    },
    CHALLENGE_TOPIC: {
      badge: 'Advanced Mastery Set',
      badgeColor: 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
      icon: CheckCircle2,
      actionText: 'Try Advanced Challenge',
    },
  };

  // Filter recommendations based on active tab
  const filteredRecs = recs.filter((r) => {
    if (filterTab === 'WEAK') {
      return (
        r.recommendationType === 'PRACTICE_WEAK_TOPIC' ||
        r.recommendationType === 'REVIEW_PREREQUISITE' ||
        r.recommendationType === 'REVIEW_MISCONCEPTION' ||
        r.recommendationType === 'PRACTICE_WORKED_EXAMPLE' ||
        r.recommendationType === 'LEARN_BASICS'
      );
    }
    if (filterTab === 'CHALLENGE') return r.recommendationType === 'CHALLENGE_TOPIC';
    return true;
  });

  const primaryRec = filteredRecs.length > 0 ? filteredRecs[0] : (recs.length > 0 ? recs[0] : null);
  const otherRecs = filteredRecs.length > 1 ? filteredRecs.slice(1) : [];

  // Extract all weak topics from uploaded exam papers
  const examWeakTopicsList = [];
  examPapers.forEach((paper) => {
    try {
      const wt = typeof paper.weakTopicsJson === 'string' ? JSON.parse(paper.weakTopicsJson) : paper.weakTopicsJson;
      const mk = typeof paper.mistakesJson === 'string' ? JSON.parse(paper.mistakesJson) : paper.mistakesJson;
      if (Array.isArray(wt)) {
        wt.forEach((item) => {
          const tName = typeof item === 'string' ? item : item.topicName || item.name;
          const matchingMistake = Array.isArray(mk) ? mk.find((m) => m.topic && m.topic.toLowerCase().includes(tName.toLowerCase())) : null;
          examWeakTopicsList.push({
            topicName: tName,
            paperTitle: paper.examTitle || 'Exam Script',
            subjectName: paper.subjectName || 'Course Paper',
            marksLost: matchingMistake?.marksLost || 'Points deducted',
            diagnosis: matchingMistake?.errorReason || matchingMistake?.misconception || 'Errors detected during exam evaluation.',
            action: matchingMistake?.suggestedReview || 'Review course PDF notes and take a 5-question refresher quiz.'
          });
        });
      }
    } catch (e) {}
  });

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
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* 1. PAGE HEADER & MAIN PILL NAVIGATION */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-gray-200 dark:border-gray-800 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              <span>Personalized Recommendations</span>
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-gray-50 tracking-tight">
            Today's Learning Roadmap &amp; Guidance
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 max-w-2xl leading-relaxed">
            Your daily academic study tasks based on diagnosed exam mistakes, plus real-world coding and portfolio guidance.
          </p>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button
            onClick={handleRefreshRecs}
            disabled={refreshing}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 shadow-xs transition cursor-pointer disabled:opacity-50 shrink-0"
          >
            <RotateCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
            <span>{refreshing ? 'Refreshing...' : 'Re-calculate Plan'}</span>
          </button>
        </div>
      </div>

      {/* 2. PRIMARY TWO TABS: ACADEMIC READING PLAN vs. NON-ACADEMIC CAREER GUIDANCE */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 p-1.5 bg-gray-100 dark:bg-gray-800/80 rounded-2xl">
        <button
          onClick={() => setActiveScope('ACADEMIC')}
          className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all cursor-pointer ${
            activeScope === 'ACADEMIC'
              ? 'bg-white dark:bg-gray-900 text-indigo-600 dark:text-indigo-400 shadow-sm border border-gray-200/80 dark:border-gray-700'
              : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
          }`}
        >
          <GraduationCap className="w-4 h-4" />
          <span>Academic Study &amp; Daily Reading Plan</span>
          <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
            {recs.length} Topics
          </span>
        </button>

        <button
          onClick={() => setActiveScope('CAREER')}
          className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all cursor-pointer ${
            activeScope === 'CAREER'
              ? 'bg-white dark:bg-gray-900 text-indigo-600 dark:text-indigo-400 shadow-sm border border-gray-200/80 dark:border-gray-700'
              : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
          }`}
        >
          <Briefcase className="w-4 h-4" />
          <span>Non-Academic Career &amp; Portfolio Guidance</span>
          <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
            GitHub &amp; LeetCode
          </span>
        </button>
      </div>

      {/* ============================================================== */}
      {/* SCOPE 1: ACADEMIC STUDY & DAILY READING PLAN                   */}
      {/* ============================================================== */}
      {activeScope === 'ACADEMIC' && (
        <div className="space-y-8 animate-fade-in">
          {/* 4-STEP DAILY ACTION FLOW */}
          <div className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-800 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-gray-900 dark:text-gray-50">
                    Your 3-Step Daily Academic Workflow
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Follow this concise routine today to turn identified exam weaknesses into verified mastery
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700/80 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 px-2.5 py-0.5 rounded-md">
                    Step 1 · 15m
                  </span>
                  <BookOpen className="w-4 h-4 text-indigo-500" />
                </div>
                <h4 className="text-xs font-bold text-gray-900 dark:text-gray-100">
                  1. Read Course Lecture Notes
                </h4>
                <p className="text-[11px] text-gray-600 dark:text-gray-400 leading-relaxed">
                  Open your faculty's uploaded lecture PDF for {primaryRec?.topic?.name || 'your key topic'} and review definitions and solved proofs.
                </p>
                <Link
                  to={`/student/materials?topic=${encodeURIComponent(primaryRec?.topic?.name || '')}&autoOpen=true`}
                  className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline pt-1"
                >
                  <span>Open Lecture Notes</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>

              <div className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700/80 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/60 px-2.5 py-0.5 rounded-md">
                    Step 2 · 10m
                  </span>
                  <FileText className="w-4 h-4 text-rose-500" />
                </div>
                <h4 className="text-xs font-bold text-gray-900 dark:text-gray-100">
                  2. Inspect Scanned Exam Mistakes
                </h4>
                <p className="text-[11px] text-gray-600 dark:text-gray-400 leading-relaxed">
                  Look at why marks were deducted on your written test papers and review the teacher's AI breakdown.
                </p>
                <Link
                  to="/student/results"
                  className="inline-flex items-center gap-1 text-xs font-bold text-rose-600 dark:text-rose-400 hover:underline pt-1"
                >
                  <span>Review Exam Deductions</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>

              <div className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700/80 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-0.5 rounded-md">
                    Step 3 · 5m
                  </span>
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                </div>
                <h4 className="text-xs font-bold text-gray-900 dark:text-gray-100">
                  3. Verify with 5-Question Quiz
                </h4>
                <p className="text-[11px] text-gray-600 dark:text-gray-400 leading-relaxed">
                  Attempt a brief multiple-choice quiz to update your cognitive mastery score and confirm concept retention.
                </p>
                <Link
                  to={`/student/quizzes?topic=${encodeURIComponent(primaryRec?.topic?.name || '')}&autoStart=true`}
                  className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline pt-1"
                >
                  <span>Launch Practice Quiz</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </div>

          {/* EXAM PAPER IDENTIFIED WEAK TOPICS */}
          {examWeakTopicsList.length > 0 && (
            <div className="p-6 sm:p-7 rounded-3xl bg-gradient-to-r from-rose-50/80 via-white to-amber-50/60 dark:from-rose-950/30 dark:via-gray-900 dark:to-amber-950/20 border border-rose-200 dark:border-rose-900/60 shadow-xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-rose-100 dark:border-rose-900/40 pb-3">
                <div className="flex items-center gap-2.5">
                  <div className="p-2.5 rounded-xl bg-rose-100 dark:bg-rose-950/80 text-rose-600 dark:text-rose-400">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-gray-900 dark:text-gray-50 flex items-center gap-2">
                      <span>Weak Concepts Identified from Scanned Exam Papers</span>
                      <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-rose-200 dark:bg-rose-900 text-rose-800 dark:text-rose-200 font-bold">
                        Diagnostic
                      </span>
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Points were lost on these exact syllabus questions in your submitted exam answer sheets.
                    </p>
                  </div>
                </div>

                <Link
                  to="/student/results"
                  className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1 self-start sm:self-auto"
                >
                  <span>View All Exam Papers</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {examWeakTopicsList.slice(0, 4).map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-white dark:bg-gray-850 border border-rose-100 dark:border-rose-900/60 space-y-2.5 shadow-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-gray-900 dark:text-gray-100 flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                        {item.topicName}
                      </span>
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-rose-50 dark:bg-rose-950 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800">
                        {item.paperTitle}
                      </span>
                    </div>

                    <div className="text-xs text-gray-600 dark:text-gray-300 space-y-1">
                      <p className="text-[11px] leading-relaxed">
                        <strong className="text-gray-900 dark:text-gray-100">Diagnosis:</strong> {item.diagnosis}
                      </p>
                      <p className="text-[11px] text-indigo-600 dark:text-indigo-400">
                        <strong className="text-gray-800 dark:text-gray-200">Action:</strong> {item.action}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between text-xs">
                      <Link
                        to={`/student/materials?topic=${encodeURIComponent(item.topicName || '')}&autoOpen=true`}
                        className="text-xs font-semibold text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 flex items-center gap-1 cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5 text-indigo-500" />
                        <span>Read Lecture Notes</span>
                      </Link>

                      <Link
                        to={`/student/quizzes?topic=${encodeURIComponent(item.topicName || '')}&autoStart=true`}
                        className="inline-flex items-center gap-1 px-3 py-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold shadow-xs transition"
                      >
                        <span>Practice Topic</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SUB-FILTER TABS FOR ACADEMIC RECOMMENDATIONS */}
          <div className="flex items-center gap-2 border-b border-gray-200 dark:border-gray-800 pb-2 overflow-x-auto no-scrollbar">
            <button
              onClick={() => setFilterTab('ALL')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 whitespace-nowrap ${
                filterTab === 'ALL'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
              }`}
            >
              All Topics ({recs.length})
            </button>

            <button
              onClick={() => setFilterTab('WEAK')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shrink-0 whitespace-nowrap ${
                filterTab === 'WEAK'
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40'
              }`}
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>Priority Weak Topics ({recs.filter(r => r.recommendationType !== 'CHALLENGE_TOPIC').length})</span>
            </button>

            <button
              onClick={() => setFilterTab('CHALLENGE')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shrink-0 whitespace-nowrap ${
                filterTab === 'CHALLENGE'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/40'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Mastered Strengths ({recs.filter(r => r.recommendationType === 'CHALLENGE_TOPIC').length})</span>
            </button>
          </div>

          {/* FEATURED PRIMARY RECOMMENDATION CARD */}
          {primaryRec ? (
            <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-indigo-50 via-purple-50/40 to-white dark:from-indigo-950/40 dark:via-gray-900 dark:to-gray-900 border border-indigo-200 dark:border-indigo-900/60 shadow-md relative overflow-hidden">
              <div className="space-y-4">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                    primaryRec.recommendationType === 'CHALLENGE_TOPIC' ? 'bg-emerald-600 text-white' : 'bg-indigo-600 text-white'
                  } shadow-xs`}>
                    <Target className="w-3.5 h-3.5" />
                    <span>{primaryRec.recommendationType === 'CHALLENGE_TOPIC' ? 'Advanced Mastery Set' : 'Urgent Learning Gap'}</span>
                  </span>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-gray-500 dark:text-gray-400">
                      <Clock className="w-3.5 h-3.5" /> ~{primaryRec.estimatedMinutes || 15} mins
                    </span>
                    <button
                      onClick={() => setSelectedWhyThis(primaryRec)}
                      className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <Info className="w-3.5 h-3.5" /> Why this?
                    </button>
                  </div>
                </div>

                <div>
                  <h2 className="text-2xl font-black text-gray-900 dark:text-gray-50 tracking-tight">
                    {primaryRec.topic?.name}
                  </h2>
                  <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mt-0.5">
                    {primaryRec.topic?.subject?.name || 'Computer Science Course'}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                  <div className="p-4 rounded-2xl bg-white/80 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700/80 space-y-1">
                    <span className="text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider block">
                      Why this is recommended
                    </span>
                    <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300 leading-relaxed font-normal">
                      {primaryRec.explanation}
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-white/80 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700/80 space-y-1">
                    <span className="text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider block">
                      Your recommended next step
                    </span>
                    <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300 leading-relaxed font-normal">
                      {primaryRec.nextStepAction || 'Review the topic concepts in course materials, then try a short practice quiz.'}
                    </p>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between flex-wrap gap-3">
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    Evidence: {primaryRec.supportingEvidence}
                  </span>
                  <div className="flex items-center gap-2">
                    <Link
                      to={`/student/materials?topic=${encodeURIComponent(primaryRec.topic?.name || '')}&autoOpen=true`}
                      className="px-4 py-2 rounded-xl text-xs font-semibold bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 transition flex items-center gap-1.5"
                    >
                      <BookOpen className="w-3.5 h-3.5 text-indigo-500" />
                      <span>Review Lecture Notes</span>
                    </Link>
                    <Link
                      to={
                        primaryRec.recommendationType === 'REVIEW_MISCONCEPTION'
                          ? '/student/assistant'
                          : `/student/quizzes?topic=${encodeURIComponent(primaryRec.topic?.name || '')}&autoStart=true`
                      }
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 shadow-md hover:-translate-y-0.5 transition-all cursor-pointer"
                    >
                      <span>{typeConfig[primaryRec.recommendationType]?.actionText || 'Start Learning Activity'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-8 rounded-3xl bg-gray-50 dark:bg-gray-800/40 border border-gray-200 dark:border-gray-800 text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
              <h2 className="text-base font-bold text-gray-900 dark:text-gray-50">
                No Specific Topics Under this Filter
              </h2>
              <p className="text-xs text-gray-500 dark:text-gray-400 max-w-md mx-auto">
                Try switching filters above or taking another evaluation to update your knowledge profile.
              </p>
              <button
                onClick={() => setFilterTab('ALL')}
                className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold hover:bg-indigo-700 transition"
              >
                View All Topics
              </button>
            </div>
          )}

          {/* OTHER PERSONALIZED RECOMMENDATIONS IN GRID */}
          {otherRecs.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-black text-gray-900 dark:text-gray-50 tracking-tight">
                  Additional Course Topics for Revision
                </h3>
                <span className="text-xs text-gray-500">
                  {otherRecs.length} more topic{otherRecs.length === 1 ? '' : 's'}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {otherRecs.map((rec) => {
                  const cfg = typeConfig[rec.recommendationType] || typeConfig.PRACTICE_WEAK_TOPIC;
                  const Icon = cfg.icon;

                  return (
                    <div
                      key={rec.id}
                      className="bg-white dark:bg-gray-900 rounded-3xl p-6 border border-gray-200 dark:border-gray-800 shadow-xs flex flex-col justify-between hover:border-indigo-300 dark:hover:border-indigo-800 transition-all duration-200"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className={`text-[11px] font-bold px-3 py-1 rounded-full border ${cfg.badgeColor} flex items-center gap-1.5 shadow-xs`}>
                            <Icon className="w-3.5 h-3.5" /> {cfg.badge}
                          </span>
                          <button
                            onClick={() => setSelectedWhyThis(rec)}
                            className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1 cursor-pointer"
                          >
                            <Info className="w-3.5 h-3.5" /> Why this?
                          </button>
                        </div>

                        <div>
                          <h4 className="text-base font-bold text-gray-900 dark:text-gray-50 tracking-tight">
                            {rec.topic?.name}
                          </h4>
                          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 leading-relaxed">
                            {rec.explanation}
                          </p>
                        </div>

                        <div className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-gray-200 dark:border-gray-700/80 text-xs text-gray-600 dark:text-gray-300 flex items-center justify-between">
                          <span><strong>Next:</strong> {rec.nextStepAction || 'Review lecture notes &amp; take a 5-min quiz'}</span>
                          <span className="text-[11px] text-gray-400 shrink-0 ml-2">~{rec.estimatedMinutes || 15}m</span>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-gray-100 dark:border-gray-800 mt-4 flex items-center justify-between">
                        <span className="text-[11px] text-gray-400">
                          {rec.supportingEvidence}
                        </span>
                        <Link
                          to={
                            rec.recommendationType === 'REVIEW_MISCONCEPTION'
                              ? '/student/assistant'
                              : `/student/quizzes?topic=${encodeURIComponent(rec.topic?.name || '')}&autoStart=true`
                          }
                          className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 transition flex items-center gap-1.5 shadow-xs"
                        >
                          <span>{cfg.actionText}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ============================================================== */}
      {/* SCOPE 2: NON-ACADEMIC CAREER & PORTFOLIO GUIDANCE              */}
      {/* ============================================================== */}
      {activeScope === 'CAREER' && (
        <div className="space-y-8 animate-fade-in">
          {/* HEADER HERO FOR PORTFOLIO GUIDANCE */}
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white shadow-md border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="p-2 rounded-xl bg-indigo-600/30 text-indigo-300 border border-indigo-500/30">
                  <Briefcase className="w-5 h-5" />
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-300">
                  Placement &amp; Industry Alignment
                </span>
              </div>
              <h2 className="text-2xl font-black tracking-tight">
                Connect Academic Coursework with Real-World Coding
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
                Recruiters look for strong fundamentals plus demonstrable GitHub repositories and algorithmic problem-solving. Here is your targeted engineering roadmap.
              </p>
            </div>

            <Link
              to="/student/connected-accounts"
              className="px-5 py-3 rounded-xl text-xs font-bold bg-white text-slate-900 hover:bg-indigo-50 shadow-md transition flex items-center gap-2 shrink-0 cursor-pointer"
            >
              <ExternalLink className="w-4 h-4 text-indigo-600" />
              <span>{hasProfiles ? 'Manage Connected Accounts' : 'Connect GitHub &amp; LeetCode'}</span>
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
                    <span className="text-lg font-black text-indigo-600 dark:text-indigo-400 font-mono">
                      {ghMetrics.topLanguage || 'TypeScript'}
                    </span>
                    <span className="text-[10px] text-gray-500 dark:text-gray-400 block font-semibold uppercase mt-0.5">
                      Top Language
                    </span>
                  </div>
                </div>

                {/* SPECIFIC RECOMMENDATIONS */}
                <div className="space-y-3 pt-2">
                  <h4 className="text-xs font-bold text-gray-900 dark:text-gray-100 flex items-center gap-1.5 uppercase tracking-wider">
                    <Terminal className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                    <span>Project Polish Recommendations</span>
                  </h4>

                  <div className="p-3.5 rounded-xl bg-indigo-50/50 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/50 space-y-1.5">
                    <div className="flex items-center gap-2 text-xs font-bold text-gray-900 dark:text-gray-100">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
                      <span>Link College Theory to GitHub Projects</span>
                    </div>
                    <p className="text-[11px] text-gray-600 dark:text-gray-300 leading-relaxed pl-3.5">
                      Your coursework in <strong className="text-gray-900 dark:text-gray-100">Database Systems &amp; Concurrency</strong> can be demonstrated by adding ACID transaction tests or Redis cache layers to your API projects.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200/70 dark:border-gray-700/70 space-y-1.5">
                    <div className="flex items-center gap-2 text-xs font-bold text-gray-900 dark:text-gray-100">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                      <span>README &amp; Live Demo Audit</span>
                    </div>
                    <p className="text-[11px] text-gray-600 dark:text-gray-300 leading-relaxed pl-3.5">
                      Ensure your top 2 pinned repositories have architectural diagrams, reproduction steps, and a live deployment URL on Vercel/Fly.io.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100 dark:border-gray-800 mt-2">
                <Link
                  to="/student/connected-accounts"
                  className="w-full py-2.5 px-4 rounded-xl text-xs font-bold bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-200 transition flex items-center justify-center gap-2"
                >
                  <Github className="w-4 h-4" />
                  <span>Configure GitHub Integration</span>
                </Link>
              </div>
            </div>

            {/* LEETCODE CARD */}
            <div className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs space-y-5 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-800 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-900/60 shadow-xs">
                      <Code2 className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-gray-900 dark:text-gray-50 flex items-center gap-2">
                        <span>LeetCode Problem Solving</span>
                      </h3>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        Algorithms, Data Structures &amp; Technical Interviews
                      </p>
                    </div>
                  </div>

                  {lc ? (
                    <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-200 dark:border-emerald-800">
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

                  <div className="p-3 rounded-2xl bg-emerald-50/60 dark:bg-emerald-950/40 border border-emerald-200/70 dark:border-emerald-800/60 text-center">
                    <span className="text-lg font-black text-emerald-600 dark:text-emerald-400 font-mono">
                      {lcMetrics.easySolved || 35}
                    </span>
                    <span className="text-[10px] text-emerald-700 dark:text-emerald-300 block font-semibold uppercase mt-0.5">
                      Easy
                    </span>
                  </div>

                  <div className="p-3 rounded-2xl bg-amber-50/60 dark:bg-amber-950/40 border border-amber-200/70 dark:border-amber-800/60 text-center">
                    <span className="text-lg font-black text-amber-600 dark:text-amber-400 font-mono">
                      {lcMetrics.mediumSolved || 28}
                    </span>
                    <span className="text-[10px] text-amber-700 dark:text-amber-300 block font-semibold uppercase mt-0.5">
                      Medium
                    </span>
                  </div>

                  <div className="p-3 rounded-2xl bg-rose-50/60 dark:bg-rose-950/40 border border-rose-200/70 dark:border-rose-800/60 text-center">
                    <span className="text-lg font-black text-rose-600 dark:text-rose-400 font-mono">
                      {lcMetrics.hardSolved || 5}
                    </span>
                    <span className="text-[10px] text-rose-700 dark:text-rose-300 block font-semibold uppercase mt-0.5">
                      Hard
                    </span>
                  </div>
                </div>

                {/* TARGETED DSA CHALLENGES */}
                <div className="space-y-3 pt-2">
                  <h4 className="text-xs font-bold text-gray-900 dark:text-gray-100 flex items-center gap-1.5 uppercase tracking-wider">
                    <Target className="w-3.5 h-3.5 text-amber-500" />
                    <span>Curated Challenges for Your Course Weaknesses</span>
                  </h4>

                  <div className="space-y-2">
                    <div className="p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200/70 dark:border-gray-700/70 flex items-center justify-between text-xs">
                      <div>
                        <span className="font-bold text-gray-900 dark:text-gray-100">Invert Binary Tree</span>
                        <p className="text-[10px] text-gray-500 dark:text-gray-400">Reinforces tree traversals &amp; recursion base cases</p>
                      </div>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                        Easy
                      </span>
                    </div>

                    <div className="p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200/70 dark:border-gray-700/70 flex items-center justify-between text-xs">
                      <div>
                        <span className="font-bold text-gray-900 dark:text-gray-100">Validate Binary Search Tree</span>
                        <p className="text-[10px] text-gray-500 dark:text-gray-400">Directly tests BST invariants from Data Structures</p>
                      </div>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                        Medium
                      </span>
                    </div>

                    <div className="p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200/70 dark:border-gray-700/70 flex items-center justify-between text-xs">
                      <div>
                        <span className="font-bold text-gray-900 dark:text-gray-100">Coin Change (Dynamic Programming)</span>
                        <p className="text-[10px] text-gray-500 dark:text-gray-400">Optimal substructure &amp; memoization practice</p>
                      </div>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                        Medium
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100 dark:border-gray-800 mt-2">
                <Link
                  to="/student/connected-accounts"
                  className="w-full py-2.5 px-4 rounded-xl text-xs font-bold bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-200 transition flex items-center justify-center gap-2"
                >
                  <Code2 className="w-4 h-4 text-amber-500" />
                  <span>Configure LeetCode Integration</span>
                </Link>
              </div>
            </div>
          </div>

          {/* PLACEMENT & RESUME READINESS CHECKLIST */}
          <div className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-800 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400">
                  <Star className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-gray-900 dark:text-gray-50">
                    Campus Placement &amp; Career Readiness Checklist
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Industry benchmarks expected by tech companies during campus hiring drives
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700/80 space-y-2">
                <div className="flex items-center justify-between">
                  <CheckCircle className="w-4 h-4 text-emerald-500" />
                  <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded">
                    On Track
                  </span>
                </div>
                <h4 className="text-xs font-bold text-gray-900 dark:text-gray-100">
                  1. Core CS Fundamentals
                </h4>
                <p className="text-[11px] text-gray-600 dark:text-gray-400 leading-relaxed">
                  Maintain ≥ 75% concept mastery across Data Structures, DBMS, and Operating Systems.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700/80 space-y-2">
                <div className="flex items-center justify-between">
                  <Target className="w-4 h-4 text-amber-500" />
                  <span className="text-[10px] font-bold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950 px-2 py-0.5 rounded">
                    In Progress
                  </span>
                </div>
                <h4 className="text-xs font-bold text-gray-900 dark:text-gray-100">
                  2. 100+ LeetCode Solved
                </h4>
                <p className="text-[11px] text-gray-600 dark:text-gray-400 leading-relaxed">
                  Currently at {lcMetrics.totalSolved || 68}/100. Target 20 more Medium problems in Trees and Graphs.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700/80 space-y-2">
                <div className="flex items-center justify-between">
                  <Github className="w-4 h-4 text-indigo-500" />
                  <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950 px-2 py-0.5 rounded">
                    Action Needed
                  </span>
                </div>
                <h4 className="text-xs font-bold text-gray-900 dark:text-gray-100">
                  3. Pinned Full-Stack Project
                </h4>
                <p className="text-[11px] text-gray-600 dark:text-gray-400 leading-relaxed">
                  Create a production-ready application with user auth, database migration scripts, and unit tests.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700/80 space-y-2">
                <div className="flex items-center justify-between">
                  <Award className="w-4 h-4 text-purple-500" />
                  <span className="text-[10px] font-bold text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950 px-2 py-0.5 rounded">
                    Upcoming
                  </span>
                </div>
                <h4 className="text-xs font-bold text-gray-900 dark:text-gray-100">
                  4. Mock Technical Interview
                </h4>
                <p className="text-[11px] text-gray-600 dark:text-gray-400 leading-relaxed">
                  Practice explaining algorithmic time and space complexity out loud with Jarvis AI Assistant.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5. "WHY THIS?" EXPLANATION MODAL */}
      {selectedWhyThis && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 dark:bg-black/80 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-white dark:bg-gray-900 rounded-3xl p-6 md:p-7 max-w-lg w-full border border-gray-200 dark:border-gray-800 shadow-2xl space-y-5 animate-scale-up">
            <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-800 pb-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800 rounded-2xl shadow-xs">
                  <Lightbulb className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-gray-900 dark:text-gray-50">
                    Why We Recommended This
                  </h3>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    Personalized study guidance
                  </span>
                </div>
              </div>
              <button
                onClick={() => setSelectedWhyThis(null)}
                className="p-1.5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3.5 text-xs text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-gray-800/60 p-4 rounded-2xl border border-gray-200 dark:border-gray-800">
              <div>
                <span className="font-bold text-gray-800 dark:text-gray-200 uppercase tracking-wider text-[10px] block">
                  Topic
                </span>
                <p className="text-sm font-bold text-indigo-600 dark:text-indigo-400 mt-0.5">
                  {selectedWhyThis.topic?.name}
                </p>
              </div>

              <div>
                <span className="font-bold text-gray-800 dark:text-gray-200 uppercase tracking-wider text-[10px] block">
                  Explanation
                </span>
                <p className="mt-0.5 leading-relaxed text-gray-700 dark:text-gray-200">
                  {selectedWhyThis.explanation}
                </p>
              </div>

              <div>
                <span className="font-bold text-gray-800 dark:text-gray-200 uppercase tracking-wider text-[10px] block">
                  Diagnostic Evidence
                </span>
                <p className="mt-1 text-[11px] bg-white dark:bg-gray-800 p-2.5 rounded-xl border border-gray-200 dark:border-gray-700 leading-relaxed text-gray-700 dark:text-gray-300">
                  {selectedWhyThis.supportingEvidence}
                </p>
              </div>

              <div>
                <span className="font-bold text-gray-800 dark:text-gray-200 uppercase tracking-wider text-[10px] block">
                  Next Step Action
                </span>
                <p className="mt-0.5 text-gray-700 dark:text-gray-200">
                  {selectedWhyThis.nextStepAction || 'Review your notes and complete a 5-question practice quiz.'}
                </p>
              </div>
            </div>

            <div className="flex justify-end gap-2.5 pt-2">
              <button
                onClick={() => setSelectedWhyThis(null)}
                className="px-4 py-2 text-xs font-semibold text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition cursor-pointer"
              >
                Close
              </button>
              <Link
                to={`/student/quizzes?topic=${encodeURIComponent(selectedWhyThis?.topic?.name || '')}&autoStart=true`}
                onClick={() => setSelectedWhyThis(null)}
                className="px-5 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition shadow-xs flex items-center gap-1.5 cursor-pointer"
              >
                <span>Start Practice Quiz</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
