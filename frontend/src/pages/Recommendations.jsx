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
  FileText,
  RotateCw,
  Calendar,
  Flame,
  ChevronDown,
  ChevronUp,
  Target,
  Bot,
  CircleCheck,
  Check
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export const Recommendations = () => {
  const [recs, setRecs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [showStepDetails, setShowStepDetails] = useState(false);
  const navigate = useNavigate();

  // Daily task checklist completion tracked in localStorage for today
  const todayKey = `edupulse_daily_plan_${new Date().toISOString().slice(0, 10)}`;
  const [completedTasks, setCompletedTasks] = useState(() => {
    try {
      const saved = localStorage.getItem(todayKey);
      return saved ? JSON.parse(saved) : { step1: false, step2: false, step3: false };
    } catch (e) {
      return { step1: false, step2: false, step3: false };
    }
  });

  const toggleTask = (stepKey) => {
    setCompletedTasks((prev) => {
      const updated = { ...prev, [stepKey]: !prev[stepKey] };
      try {
        localStorage.setItem(todayKey, JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });
  };

  const fetchPlanData = async () => {
    try {
      setLoading(true);
      setError(null);
      const recsRes = await studentApi.getRecommendations();

      if (recsRes.success) {
        setRecs(recsRes.data || []);
      } else {
        setError(recsRes.message);
      }
    } catch (err) {
      setError(err.message || "Failed to load today's plan.");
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
    return <LoadingSpinner size="lg" text="Tailoring your daily academic plan..." />;
  }

  if (error) {
    return <Alert type="error" title="Error Loading Plan" message={error} />;
  }

  const primaryRec = recs[0] || null;
  const secondaryRec = recs[1] || null;
  const completedCount = Object.values(completedTasks).filter(Boolean).length;
  const progressPercent = Math.round((completedCount / 3) * 100);

  const formattedDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <div className="space-y-6 max-w-5xl mx-auto animate-fade-in pb-12">
      {/* 1. PAGE HEADER */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-gray-200 dark:border-gray-800 pb-5">
        <div>
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 shadow-xs">
              <Calendar className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              <span>{formattedDate}</span>
            </span>

            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
              <Flame className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              <span>4-Day Consistency Streak</span>
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-gray-50 tracking-tight">
            Today's Academic Plan
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-1 max-w-2xl leading-relaxed">
            Your focused 30-minute daily learning routine. Complete these 3 core actions today to turn knowledge gaps into verified concept strength.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={handleRefreshPlan}
            disabled={refreshing}
            className="inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-750 text-gray-700 dark:text-gray-200 shadow-xs transition cursor-pointer disabled:opacity-50"
          >
            <RotateCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
            <span>{refreshing ? 'Refreshing...' : 'Re-sync Plan'}</span>
          </button>
        </div>
      </div>

      {/* 2. PROGRESS BANNER */}
      <div 
        className="p-5 rounded-3xl bg-indigo-950 bg-gradient-to-r from-indigo-900 via-indigo-950 to-purple-950 text-white shadow-md border border-indigo-800/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        style={{ backgroundColor: '#1e1b4b' }}
      >
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold tracking-wider uppercase text-indigo-300">Daily Goal Progress</span>
            <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-full bg-white/15 text-white border border-white/20">
              {completedCount} of 3 Done ({progressPercent}%)
            </span>
          </div>
          <p className="text-sm font-semibold text-white">
            {completedCount === 3
              ? '🎉 Outstanding! You completed all daily learning tasks for today.'
              : completedCount === 0
              ? 'Dedicate just 30 minutes today to maintain your academic momentum.'
              : 'Great start! Continue with your remaining practice steps.'}
          </p>
        </div>

        <div className="w-full sm:w-48 bg-white/20 h-3 rounded-full overflow-hidden p-0.5 border border-white/10">
          <div
            className="bg-emerald-400 h-full rounded-full transition-all duration-500 shadow-xs"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* 3. TODAY'S 3-STEP ACADEMIC ROUTINE */}
      <div className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs space-y-5">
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
                3 sequential steps calibrated to your current syllabus and weak topics
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> Total ~30m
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
          <div
            className={`p-5 rounded-2xl border transition-all flex flex-col justify-between space-y-3 ${
              completedTasks.step1
                ? 'bg-emerald-50/40 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-800/80 ring-1 ring-emerald-500/20'
                : 'bg-gray-50/80 dark:bg-gray-800/40 border-gray-200 dark:border-gray-700/80 hover:border-indigo-300'
            }`}
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 px-2.5 py-0.5 rounded-md">
                  Step 1 · 15m
                </span>
                <button
                  type="button"
                  onClick={() => toggleTask('step1')}
                  className={`w-6 h-6 rounded-lg flex items-center justify-center transition-all cursor-pointer ${
                    completedTasks.step1
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'border-2 border-gray-300 dark:border-gray-600 hover:border-indigo-500'
                  }`}
                  title={completedTasks.step1 ? 'Mark as incomplete' : 'Mark as completed'}
                >
                  {completedTasks.step1 && <Check className="w-3.5 h-3.5" />}
                </button>
              </div>

              <div>
                <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-indigo-500 shrink-0" />
                  <span>Read Lecture Notes</span>
                </h3>
                <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 mt-0.5">
                  {primaryRec?.topic?.name || 'Binary Trees & Balanced Structures'}
                </p>
              </div>

              {showStepDetails && (
                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed animate-fade-in pt-1">
                  Open your faculty's uploaded lecture PDF. Review key theorems, standard definitions, and solved examples to reinforce prerequisite knowledge.
                </p>
              )}
            </div>

            <div className="pt-2 border-t border-gray-200/60 dark:border-gray-700/60 flex items-center justify-between">
              <Link
                to={`/student/materials?topic=${encodeURIComponent(primaryRec?.topic?.name || '')}&autoOpen=true`}
                className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
              >
                <span>Open Notes PDF</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
              {completedTasks.step1 && (
                <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">Completed</span>
              )}
            </div>
          </div>

          {/* Step 2 */}
          <div
            className={`p-5 rounded-2xl border transition-all flex flex-col justify-between space-y-3 ${
              completedTasks.step2
                ? 'bg-emerald-50/40 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-800/80 ring-1 ring-emerald-500/20'
                : 'bg-gray-50/80 dark:bg-gray-800/40 border-gray-200 dark:border-gray-700/80 hover:border-rose-300'
            }`}
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/60 px-2.5 py-0.5 rounded-md">
                  Step 2 · 10m
                </span>
                <button
                  type="button"
                  onClick={() => toggleTask('step2')}
                  className={`w-6 h-6 rounded-lg flex items-center justify-center transition-all cursor-pointer ${
                    completedTasks.step2
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'border-2 border-gray-300 dark:border-gray-600 hover:border-rose-500'
                  }`}
                  title={completedTasks.step2 ? 'Mark as incomplete' : 'Mark as completed'}
                >
                  {completedTasks.step2 && <Check className="w-3.5 h-3.5" />}
                </button>
              </div>

              <div>
                <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-rose-500 shrink-0" />
                  <span>Inspect Exam Mistakes</span>
                </h3>
                <p className="text-xs font-semibold text-rose-600 dark:text-rose-400 mt-0.5">
                  Points of Deduction &amp; Deductive Gaps
                </p>
              </div>

              {showStepDetails && (
                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed animate-fade-in pt-1">
                  Inspect the questions on your marked mid-term examination where marks were deducted. Read the evaluator notes to avoid repeating the same mistake.
                </p>
              )}
            </div>

            <div className="pt-2 border-t border-gray-200/60 dark:border-gray-700/60 flex items-center justify-between">
              <Link
                to="/student/results"
                className="inline-flex items-center gap-1 text-xs font-bold text-rose-600 dark:text-rose-400 hover:underline"
              >
                <span>View Exam Paper</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
              {completedTasks.step2 && (
                <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">Completed</span>
              )}
            </div>
          </div>

          {/* Step 3 */}
          <div
            className={`p-5 rounded-2xl border transition-all flex flex-col justify-between space-y-3 ${
              completedTasks.step3
                ? 'bg-emerald-50/40 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-800/80 ring-1 ring-emerald-500/20'
                : 'bg-gray-50/80 dark:bg-gray-800/40 border-gray-200 dark:border-gray-700/80 hover:border-emerald-300'
            }`}
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-0.5 rounded-md">
                  Step 3 · 5m
                </span>
                <button
                  type="button"
                  onClick={() => toggleTask('step3')}
                  className={`w-6 h-6 rounded-lg flex items-center justify-center transition-all cursor-pointer ${
                    completedTasks.step3
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'border-2 border-gray-300 dark:border-gray-600 hover:border-emerald-500'
                  }`}
                  title={completedTasks.step3 ? 'Mark as incomplete' : 'Mark as completed'}
                >
                  {completedTasks.step3 && <Check className="w-3.5 h-3.5" />}
                </button>
              </div>

              <div>
                <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>5-Question Practice Quiz</span>
                </h3>
                <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 mt-0.5">
                  Cement Retention &amp; Update Score
                </p>
              </div>

              {showStepDetails && (
                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed animate-fade-in pt-1">
                  Complete 5 quick multiple choice questions. Answering correctly immediately updates your concept strength telemetry and logs continuous progress.
                </p>
              )}
            </div>

            <div className="pt-2 border-t border-gray-200/60 dark:border-gray-700/60 flex items-center justify-between">
              <Link
                to={`/student/quizzes?topic=${encodeURIComponent(primaryRec?.topic?.name || '')}&autoStart=true`}
                className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
              >
                <span>Start Practice</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
              {completedTasks.step3 && (
                <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">Completed</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 4. TODAY'S PRIMARY CONCEPT FOCUS CARD */}
      {primaryRec && (
        <div className="p-6 rounded-3xl bg-indigo-50/60 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800/80 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex items-center gap-2">
              <Target className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                Today's Core Focus Concept
              </span>
            </div>
            <h3 className="text-lg font-black text-gray-900 dark:text-gray-50">
              {primaryRec.topic?.name} ({primaryRec.topic?.subject?.name || 'Computer Science'})
            </h3>
            <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
              {primaryRec.explanation || 'Mastering this topic today strengthens your foundation for upcoming course modules and continuous assessments.'}
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              to={`/student/assistant?prompt=${encodeURIComponent(`Can you explain the key concepts of "${primaryRec.topic?.name}" in simple terms and test me with 1 question?`)}`}
              className="px-3.5 py-2 rounded-xl text-xs font-bold bg-white dark:bg-gray-800 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800 hover:bg-teal-50 shadow-xs transition flex items-center gap-1.5"
            >
              <Bot className="w-3.5 h-3.5" />
              <span>Ask Jarvis</span>
            </Link>

            <Link
              to={`/student/quizzes?topic=${encodeURIComponent(primaryRec.topic?.name || '')}&autoStart=true`}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs transition flex items-center gap-1.5"
            >
              <span>Take Quiz</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default Recommendations;
