import React, { useEffect, useState, useRef } from 'react';
import { studentApi } from '../api/client';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { Alert } from '../components/Alert';
import {
  HelpCircle,
  Clock,
  BookOpen,
  Calendar,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Target,
  History,
  Award,
  Eye,
  FileCheck
} from 'lucide-react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { findMatchingQuiz } from '../utils/quizLauncher';

export const StudentQuizzes = () => {
  const [quizzes, setQuizzes] = useState([]);
  const [historyAttempts, setHistoryAttempts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [startingQuizId, setStartingQuizId] = useState(null);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const targetTopic = searchParams.get('topic');
  const targetSubject = searchParams.get('subject');
  const targetQuizId = searchParams.get('quizId');
  const autoStart = searchParams.get('autoStart') === 'true';
  const autoStartedRef = useRef(false);

  useEffect(() => {
    const fetchQuizzesAndHistory = async () => {
      try {
        setLoading(true);
        const [quizRes, dashRes] = await Promise.all([
          studentApi.getAssignedQuizzes(),
          studentApi.getDashboard().catch(() => ({ success: false, data: {} }))
        ]);

        if (quizRes.success) {
          const list = quizRes.data || [];
          setQuizzes(list);

          // Check if autoStart is requested
          if (autoStart && !autoStartedRef.current && list.length > 0) {
            autoStartedRef.current = true;
            const matched = findMatchingQuiz(list, {
              topic: targetTopic,
              subject: targetSubject,
              quizId: targetQuizId
            });
            if (matched) {
              setStartingQuizId(matched.quizId);
              try {
                const startRes = await studentApi.startQuizAttempt(matched.quizId);
                if (startRes.success) {
                  navigate(`/student/quizzes/${matched.quizId}/take`, { state: { quizData: startRes.data } });
                  return;
                }
              } catch (startErr) {
                console.warn('Auto start attempt failed, staying on list:', startErr);
                setStartingQuizId(null);
              }
            }
          }
        } else {
          setError(quizRes.message);
        }

        if (dashRes.success && dashRes.data?.recentQuizzes) {
          setHistoryAttempts(dashRes.data.recentQuizzes);
        }
      } catch (err) {
        setError(err.message || 'Failed to load assigned quizzes.');
      } finally {
        setLoading(false);
      }
    };

    fetchQuizzesAndHistory();
  }, [autoStart, targetTopic, targetSubject, targetQuizId]);

  if (loading) {
    return <LoadingSpinner size="lg" text="Loading your assigned quizzes and attempt history..." />;
  }

  if (error) {
    return <Alert type="error" title="Error" message={error} />;
  }

  const handleStart = async (quizId) => {
    try {
      setStartingQuizId(quizId);
      const res = await studentApi.startQuizAttempt(quizId);
      if (res.success) {
        navigate(`/student/quizzes/${quizId}/take`, { state: { quizData: res.data } });
      }
    } catch (err) {
      alert(err.message || 'Failed to start quiz attempt.');
    } finally {
      setStartingQuizId(null);
    }
  };

  const matchedRecommended = (targetTopic || targetSubject || targetQuizId)
    ? findMatchingQuiz(quizzes, { topic: targetTopic, subject: targetSubject, quizId: targetQuizId })
    : null;

  // Group Quizzes by Date (like Google Photos date clusters)
  const groupQuizzesByDate = (list) => {
    const groups = {};
    list.forEach((quiz) => {
      let dateKey = 'Active Course Assessments';
      if (quiz.dueDate) {
        try {
          const d = new Date(quiz.dueDate);
          dateKey = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
        } catch (e) {}
      } else if (quiz.createdAt) {
        try {
          const d = new Date(quiz.createdAt);
          dateKey = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
        } catch (e) {}
      }
      if (!groups[dateKey]) groups[dateKey] = [];
      groups[dateKey].push(quiz);
    });
    return groups;
  };

  const groupedQuizzes = groupQuizzesByDate(quizzes);

  return (
    <div className="space-y-10 relative max-w-6xl mx-auto animate-fade-in">
      {/* Auto-start full-screen transition overlay */}
      {startingQuizId && (
        <div className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center space-y-4 animate-fade-in text-white">
          <div className="w-16 h-16 rounded-3xl bg-indigo-600/90 flex items-center justify-center shadow-2xl animate-pulse">
            <Sparkles className="w-8 h-8 text-white animate-spin" />
          </div>
          <div>
            <h3 className="text-lg font-bold">Entering Practice Quiz...</h3>
            <p className="text-xs text-indigo-200 mt-1 max-w-sm">
              Loading your questions and starting your timer for targeted concept practice.
            </p>
          </div>
        </div>
      )}

      {/* Page Header */}
      <div className="border-b border-gray-200 dark:border-gray-800 pb-5">
        <div className="flex items-center gap-2 mb-1">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 shadow-xs">
            <HelpCircle className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
            <span>Formative Assessments</span>
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-gray-50 tracking-tight">
          Practice &amp; Assigned Quizzes
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Take quizzes arranged by schedule. Submissions update your topic mastery immediately and adapt your daily study recommendations.
        </p>

        {targetTopic && (
          <div className="mt-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 text-xs text-indigo-700 dark:text-indigo-300 font-bold">
            <Target className="w-4 h-4 text-indigo-600" />
            <span>Targeted Practice for: <u>{targetTopic}</u></span>
          </div>
        )}
      </div>

      {/* 1. QUIZZES ARRANGED BY DATE (GOOGLE PHOTOS STYLE) */}
      <div className="space-y-8">
        {quizzes.length === 0 ? (
          <div className="bg-white/95 dark:bg-gray-900 rounded-3xl p-12 text-center border border-gray-200 dark:border-gray-800 shadow-xs space-y-2">
            <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
            <h2 className="text-base font-bold text-slate-800 dark:text-gray-200">You're all caught up!</h2>
            <p className="text-xs text-gray-500 dark:text-gray-400">No pending quizzes assigned to your cohort right now.</p>
          </div>
        ) : (
          Object.entries(groupedQuizzes).map(([dateLabel, dateQuizzes]) => (
            <div key={dateLabel} className="space-y-4">
              {/* Clean Date Header (Google Photos style cluster) */}
              <div className="flex items-center gap-2.5 pb-1 border-b border-gray-100 dark:border-gray-800">
                <Calendar className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <h2 className="text-xs font-black uppercase tracking-wider text-gray-700 dark:text-gray-300">
                  {dateLabel}
                </h2>
                <span className="text-[11px] font-semibold text-gray-400 px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-800">
                  {dateQuizzes.length} {dateQuizzes.length === 1 ? 'quiz' : 'quizzes'}
                </span>
              </div>

              {/* Side-by-Side Clean Grid for this Date */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {dateQuizzes.map((quiz) => {
                  const isTarget = matchedRecommended && quiz.quizId === matchedRecommended.quizId;

                  return (
                    <div
                      key={quiz.quizId}
                      className={`bg-white dark:bg-gray-900 rounded-3xl p-6 border transition-all duration-200 flex flex-col justify-between space-y-4 ${
                        isTarget
                          ? 'border-indigo-500 ring-2 ring-indigo-500/20 shadow-md bg-indigo-50/10'
                          : 'border-gray-200 dark:border-gray-800 shadow-xs hover:border-indigo-300 dark:hover:border-indigo-700'
                      }`}
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-extrabold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800">
                            {quiz.subjectName || 'Course'}
                          </span>
                          <div className="flex items-center gap-1.5">
                            {isTarget && (
                              <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-indigo-600 text-white shadow-xs">
                                🎯 Recommended
                              </span>
                            )}
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                              Active Test
                            </span>
                          </div>
                        </div>

                        <div>
                          <h3 className="text-base font-bold text-gray-900 dark:text-gray-50 tracking-tight leading-snug">
                            {quiz.title}
                          </h3>
                        </div>

                        <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400 pt-2 border-t border-gray-100 dark:border-gray-800">
                          <div className="flex items-center gap-1.5">
                            <BookOpen className="w-3.5 h-3.5 text-gray-400" />
                            <span><strong>{quiz.questionCount}</strong> Questions</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5 text-gray-400" />
                            <span><strong>{quiz.timeLimitMinutes}</strong> Mins</span>
                          </div>
                        </div>
                      </div>

                      <div className="pt-2">
                        <button
                          onClick={() => handleStart(quiz.quizId)}
                          disabled={startingQuizId !== null}
                          className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold text-white transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 ${
                            isTarget
                              ? 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-indigo-500/20'
                              : 'bg-indigo-600 hover:bg-indigo-700'
                          }`}
                        >
                          <span>{isTarget ? 'Launch Recommended Quiz' : 'Start Quiz Attempt'}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))
        )}
      </div>

      {/* 2. SINGLE HORIZONTAL LINE & COMPLETED QUIZ ATTEMPT HISTORY SECTION */}
      <div className="pt-6 border-t border-gray-200 dark:border-gray-800 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
              <History className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900 dark:text-gray-50">
                Evaluated Quiz Attempt History
              </h2>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Click any evaluated attempt line below to open the complete question-by-question review &amp; AI score diagnosis
              </p>
            </div>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300">
            {historyAttempts.length} Completed
          </span>
        </div>

        {historyAttempts.length === 0 ? (
          <div className="p-8 text-center rounded-3xl bg-gray-50 dark:bg-gray-900/40 border border-gray-200 dark:border-gray-800 text-xs text-gray-500 space-y-2">
            <FileCheck className="w-8 h-8 text-gray-400 mx-auto" />
            <p className="font-semibold text-gray-700 dark:text-gray-300">No submitted quizzes yet</p>
            <p>Take your first practice quiz above to see your diagnostic attempt summaries here.</p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {historyAttempts.map((att) => {
              const scorePct = Math.round(att.score || 0);
              const isPassing = scorePct >= 60;

              return (
                <div
                  key={att.id}
                  onClick={() => navigate(`/student/attempts/${att.id}/review`)}
                  className="p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:border-indigo-400 dark:hover:border-indigo-600 shadow-xs hover:shadow-sm transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3 group"
                >
                  {/* Left: Checkmark + Title + Subject + Date */}
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                        isPassing
                          ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400'
                          : 'bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400'
                      }`}
                    >
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition truncate">
                          {att.title}
                        </h3>
                        {att.subjectName && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400">
                            {att.subjectName}
                          </span>
                        )}
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                          Evaluated &amp; Recorded
                        </span>
                      </div>
                      <p className="text-xs text-gray-400 mt-0.5 flex items-center gap-2">
                        <span>Attempted: {att.date || 'Recently'}</span>
                        <span>&bull;</span>
                        <span className="truncate">{att.feedback}</span>
                      </p>
                    </div>
                  </div>

                  {/* Right: Score + Open Action */}
                  <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                    <div className="text-right">
                      <span className="text-[10px] uppercase font-bold text-gray-400 block">Score</span>
                      <span
                        className={`text-sm font-black font-mono px-2.5 py-0.5 rounded-lg border ${
                          scorePct >= 75
                            ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800'
                            : scorePct >= 50
                            ? 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800'
                            : 'bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800'
                        }`}
                      >
                        {scorePct}%
                      </span>
                    </div>

                    <div className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-xs font-bold group-hover:bg-indigo-600 group-hover:text-white transition">
                      <Eye className="w-3.5 h-3.5" />
                      <span>Inspect Review</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentQuizzes;
