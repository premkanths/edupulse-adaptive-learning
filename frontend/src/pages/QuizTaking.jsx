import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { studentApi } from '../api/client';
import {
  Clock,
  AlertCircle,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  Send,
  Bookmark,
  BookmarkCheck,
  Lightbulb,
  LayoutGrid,
  X,
  Sparkles
} from 'lucide-react';
import { LoadingSpinner } from '../components/LoadingSpinner';

export const QuizTaking = () => {
  const { quizId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const [quizData, setQuizData] = useState(location.state?.quizData || null);
  const [loading, setLoading] = useState(!location.state?.quizData);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState(() => {
    try {
      const saved = sessionStorage.getItem(`quiz_answers_${quizId}`);
      return saved ? JSON.parse(saved) : {};
    } catch (e) {
      return {};
    }
  }); // qId -> chosenIndex
  const [flaggedQuestions, setFlaggedQuestions] = useState(new Set());
  const [showHint, setShowHint] = useState(false);
  const [showGridModal, setShowGridModal] = useState(false);
  const [timeTaken, setTimeTaken] = useState({}); // qId -> seconds
  const [timeLeft, setTimeLeft] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const questionStartTime = useRef(Date.now());

  // Autosave answers to sessionStorage to guard against accidental page reloads
  useEffect(() => {
    if (quizId && Object.keys(answers).length > 0) {
      try {
        sessionStorage.setItem(`quiz_answers_${quizId}`, JSON.stringify(answers));
      } catch (e) {}
    }
  }, [quizId, answers]);

// Load quiz attempt data if not passed in state
  useEffect(() => {
    if (!quizData) {
      studentApi.startQuizAttempt(quizId)
        .then((res) => {
          if (res.success) {
            setQuizData(res.data);
            setTimeLeft((res.data.timeLimitMinutes || 20) * 60);
          }
        })
        .catch((err) => {
          alert('Could not start quiz: ' + err.message);
          navigate('/student/quizzes');
        })
        .finally(() => setLoading(false));
    } else {
      setTimeLeft((quizData.timeLimitMinutes || 20) * 60);
    }
  }, [quizId]);

// Countdown Timer
  useEffect(() => {
    if (timeLeft === null || timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleAutoSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const recordTimeForCurrentQuestion = () => {
    const elapsed = Math.round((Date.now() - questionStartTime.current) / 1000);
    const currentQ = quizData?.questions?.[currentIndex];
    if (currentQ) {
      setTimeTaken((prev) => ({
        ...prev,
        [currentQ.id]: (prev[currentQ.id] || 0) + elapsed,
      }));
    }
    questionStartTime.current = Date.now();
  };

  const handleSelectOption = (chosenIdx) => {
    const currentQ = quizData?.questions?.[currentIndex];
    if (!currentQ) return;
    setAnswers((prev) => ({
      ...prev,
      [currentQ.id]: chosenIdx,
    }));
  };

  const handleToggleFlag = (qId) => {
    setFlaggedQuestions((prev) => {
      const next = new Set(prev);
      if (next.has(qId)) next.delete(qId);
      else next.add(qId);
      return next;
    });
  };

  const handleNext = () => {
    recordTimeForCurrentQuestion();
    setShowHint(false);
    if (currentIndex < (quizData?.questions?.length || 0) - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrev = () => {
    recordTimeForCurrentQuestion();
    setShowHint(false);
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleJumpTo = (index) => {
    recordTimeForCurrentQuestion();
    setShowHint(false);
    setShowGridModal(false);
    setCurrentIndex(index);
  };

  const handleAutoSubmit = () => {
    alert('Time limit expired! Your answers are being submitted automatically.');
    performSubmission();
  };

  const performSubmission = async () => {
    recordTimeForCurrentQuestion();
    setSubmitting(true);
    setShowConfirmModal(false);

    try {
      const res = await studentApi.submitQuizAttempt(quizData.attemptId, answers, timeTaken);
      if (res.success) {
        try {
          sessionStorage.removeItem(`quiz_answers_${quizId}`);
        } catch (e) {}
        navigate(`/student/attempts/${quizData.attemptId}/result`, { state: { evaluation: res.data } });
      }
    } catch (err) {
      alert(err.message || 'Error submitting attempt.');
      setSubmitting(false);
    }
  };

  if (loading || !quizData) {
    return <LoadingSpinner size="lg" text="Preparing quiz session..." />;
  }

  const questions = quizData.questions || [];
  const currentQ = questions[currentIndex];
  const isAnswered = (qId) => answers[qId] !== undefined;

  const minutes = Math.floor((timeLeft || 0) / 60);
  const seconds = (timeLeft || 0) % 60;
  const answeredCount = Object.keys(answers).length;

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      {/* Top Header with Timer & Progress */}
      <div className="bg-white/95 dark:bg-gray-900 backdrop-blur-xl rounded-3xl p-4 sm:p-6 border border-gray-200 dark:border-gray-800 shadow-sm space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
              {quizData.subjectName}
            </span>
            <h1 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-gray-50">{quizData.title}</h1>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3">
            <div
              className={`flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-2xl font-mono text-xs sm:text-sm font-bold border ${
                timeLeft < 300
                  ? 'bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800/80 animate-pulse'
                  : 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800/80'
              }`}
            >
              <Clock className="w-4 h-4" />
              <span>
                {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
              </span>
            </div>

            <button
              onClick={() => setShowConfirmModal(true)}
              disabled={submitting}
              className="py-2 px-3.5 sm:px-4 rounded-xl text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
            >
              <Send className="w-3.5 h-3.5" /> Submit Quiz
            </button>
          </div>
        </div>

        {/* Progress Bar & Status Line */}
        <div className="space-y-1.5 pt-1">
          <div className="flex items-center justify-between text-[11px] font-bold text-gray-500 dark:text-gray-400">
            <span>
              Progress: <strong className="text-indigo-600 dark:text-indigo-400">{answeredCount}</strong> of {questions.length} answered ({Math.round((answeredCount / (questions.length || 1)) * 100)}%)
            </span>
            <span className="flex items-center gap-2">
              {flaggedQuestions.size > 0 && (
                <span className="text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60 px-2 py-0.5 rounded-full border border-amber-200 dark:border-amber-800/80 flex items-center gap-1 font-bold">
                  <Bookmark className="w-3 h-3 fill-current" /> {flaggedQuestions.size} Flagged
                </span>
              )}
              <span>{questions.length - answeredCount} Remaining</span>
            </span>
          </div>
          <div className="w-full bg-gray-100 dark:bg-gray-800 h-2 rounded-full overflow-hidden">
            <div
              className="bg-indigo-600 dark:bg-indigo-500 h-full rounded-full transition-all duration-300"
              style={{ width: `${(answeredCount / (questions.length || 1)) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Question Navigator Bar with Palette Drawer Button */}
      <div className="bg-white/95 dark:bg-gray-900 backdrop-blur-xl p-3 sm:p-4 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm flex items-center gap-2 overflow-x-auto">
        <button
          onClick={() => setShowGridModal(true)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 shrink-0 hover:bg-indigo-100 dark:hover:bg-indigo-900 transition cursor-pointer"
          title="Open full question matrix"
        >
          <LayoutGrid className="w-3.5 h-3.5" />
          <span>Palette ({questions.length})</span>
        </button>

        <div className="h-5 w-px bg-gray-200 dark:border-gray-800 shrink-0 mx-1" />

        {questions.map((q, idx) => {
          const isCurr = idx === currentIndex;
          const isAns = isAnswered(q.id);
          const isFlag = flaggedQuestions.has(q.id);

          return (
            <button
              key={q.id}
              onClick={() => handleJumpTo(idx)}
              className={`w-8 h-8 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer relative ${
                isCurr
                  ? 'bg-indigo-600 text-white ring-2 ring-indigo-400 shadow-xs'
                  : isFlag
                  ? 'bg-amber-100 text-amber-900 border border-amber-300 dark:bg-amber-950/70 dark:text-amber-200 dark:border-amber-700'
                  : isAns
                  ? 'bg-emerald-100 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/80'
                  : 'bg-gray-100 dark:bg-gray-800/80 text-gray-600 dark:text-gray-400 hover:bg-slate-200'
              }`}
            >
              {idx + 1}
              {isFlag && (
                <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-amber-500 ring-1 ring-white dark:ring-gray-900" />
              )}
            </button>
          );
        })}
        <span className="ml-auto text-xs text-gray-400 font-medium shrink-0 pl-2">
          {answeredCount} / {questions.length} Done
        </span>
      </div>

      {/* Active Question Card */}
      {currentQ && (
        <div key={currentIndex} className="bg-white/95 dark:bg-gray-900 backdrop-blur-xl rounded-3xl p-4 sm:p-8 border border-gray-200 dark:border-gray-800 shadow-sm space-y-6 animate-fade-in-up">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-gray-500 dark:text-gray-400 border-b border-gray-100 dark:border-gray-800 pb-3">
            <span>Question {currentIndex + 1} of {questions.length}</span>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-800/80 text-gray-700 dark:text-gray-300 font-medium">
                {currentQ.topicName}
              </span>
              <span className="px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-semibold">
                {currentQ.difficulty}
              </span>

              {/* Bookmark / Flag Toggle */}
              <button
                type="button"
                onClick={() => handleToggleFlag(currentQ.id)}
                className={`py-1 px-2.5 rounded-xl border text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                  flaggedQuestions.has(currentQ.id)
                    ? 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-300 dark:border-amber-800 shadow-xs'
                    : 'bg-white dark:bg-gray-800 text-gray-500 hover:text-gray-700 dark:hover:text-gray-200 border-gray-200 dark:border-gray-700'
                }`}
                title="Flag question to review later"
              >
                <Bookmark className={`w-3.5 h-3.5 ${flaggedQuestions.has(currentQ.id) ? 'fill-current text-amber-600' : ''}`} />
                <span>{flaggedQuestions.has(currentQ.id) ? 'Flagged' : 'Flag'}</span>
              </button>

              {/* Need a Hint Button */}
              <button
                type="button"
                onClick={() => setShowHint(!showHint)}
                className={`py-1 px-2.5 rounded-xl border text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                  showHint
                    ? 'bg-purple-100 dark:bg-purple-950/70 text-purple-700 dark:text-purple-300 border-purple-300 dark:border-purple-800 shadow-xs'
                    : 'bg-white dark:bg-gray-800 text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-950/30 border-purple-200 dark:border-purple-800'
                }`}
                title="Get Socratic thinking clue"
              >
                <Lightbulb className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                <span>{showHint ? 'Hide Clue' : 'Hint'}</span>
              </button>
            </div>
          </div>

          {/* Socratic Hint Box */}
          {showHint && (
            <div className="p-3.5 rounded-2xl bg-gradient-to-r from-purple-50/90 to-indigo-50/90 dark:from-purple-950/40 dark:to-indigo-950/40 border border-purple-200 dark:border-purple-800/80 text-xs text-purple-900 dark:text-purple-200 flex items-start gap-2.5">
              <Sparkles className="w-4 h-4 text-purple-600 dark:text-purple-400 shrink-0 mt-0.5" />
              <div>
                <strong className="block font-bold mb-0.5">Socratic Cognitive Clue:</strong>
                <span>
                  {currentQ.explanation
                    ? `Recall the core property of "${currentQ.topicName}": ${currentQ.explanation.split('.')[0]}. Evaluate which option directly satisfies this invariant.`
                    : `Analyze the time and space complexity tradeoffs for "${currentQ.topicName}". Discard any options that represent brute-force or degenerate cases.`}
                </span>
              </div>
            </div>
          )}

          <p className="text-base font-semibold text-gray-900 dark:text-gray-50 leading-relaxed">
            {currentQ.text}
          </p>

          {/* Options */}
          <div className="space-y-3 pt-2">
            {currentQ.options?.map((option, optIdx) => {
              const isSelected = answers[currentQ.id] === optIdx;
              return (
                <button
                  key={optIdx}
                  onClick={() => handleSelectOption(optIdx)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between cursor-pointer ${
                    isSelected
                      ? 'border-indigo-600 dark:border-indigo-500 bg-indigo-50 dark:bg-indigo-950/80 text-indigo-950 dark:text-indigo-100 font-semibold shadow-sm ring-1 ring-indigo-500/30'
                      : 'border-gray-200 dark:border-gray-800 hover:border-indigo-300 dark:hover:border-slate-700 bg-white dark:bg-gray-900 text-slate-800 dark:text-gray-200 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 ${
                        isSelected
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      {String.fromCharCode(65 + optIdx)}
                    </span>
                    <span className="text-sm">{option}</span>
                  </div>
                  {isSelected && <CheckCircle2 className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0 ml-2" />}
                </button>
              );
            })}
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between pt-6 border-t border-gray-100 dark:border-gray-800">
            <button
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className="py-2.5 px-4 rounded-xl text-sm font-semibold border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-800/60 dark:bg-slate-800/60 transition-colors disabled:opacity-40 flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" /> Previous
            </button>

            {currentIndex === questions.length - 1 ? (
              <button
                onClick={() => setShowConfirmModal(true)}
                className="py-2.5 px-6 rounded-xl text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 transition-colors shadow-sm flex items-center gap-1.5 cursor-pointer"
              >
                Review & Submit <Send className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleNext}
                className="py-2.5 px-5 rounded-xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 transition-colors shadow-sm flex items-center gap-1.5 cursor-pointer"
              >
                Next <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Question Palette Matrix Modal */}
      {showGridModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4">
          <div className="bg-white/95 dark:bg-gray-900 backdrop-blur-xl rounded-3xl p-6 max-w-lg w-full border border-gray-200 dark:border-gray-800 shadow-2xl space-y-4 max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-800 pb-3">
              <div className="flex items-center gap-2">
                <LayoutGrid className="w-5 h-5 text-indigo-600" />
                <h3 className="text-base font-bold text-gray-900 dark:text-gray-50">
                  Question Palette ({questions.length} Total)
                </h3>
              </div>
              <button
                onClick={() => setShowGridModal(false)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Legend */}
            <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold text-gray-500 border-b border-gray-100 dark:border-gray-800 pb-2">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-emerald-100 border border-emerald-300 dark:bg-emerald-950" /> Answered ({answeredCount})
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-amber-100 border border-amber-300 dark:bg-amber-950" /> Flagged ({flaggedQuestions.size})
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-gray-100 border border-gray-300 dark:bg-gray-800" /> Unanswered ({questions.length - answeredCount})
              </span>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-5 sm:grid-cols-6 gap-2.5 overflow-y-auto p-1">
              {questions.map((q, idx) => {
                const isCurr = idx === currentIndex;
                const isAns = isAnswered(q.id);
                const isFlag = flaggedQuestions.has(q.id);

                return (
                  <button
                    key={q.id}
                    onClick={() => handleJumpTo(idx)}
                    className={`h-11 rounded-xl text-xs font-bold transition flex flex-col items-center justify-center relative cursor-pointer ${
                      isCurr
                        ? 'bg-indigo-600 text-white ring-2 ring-indigo-400'
                        : isFlag
                        ? 'bg-amber-100 text-amber-900 border border-amber-300 dark:bg-amber-950/70 dark:text-amber-200'
                        : isAns
                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-200 dark:bg-emerald-950/70 dark:text-emerald-300'
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200'
                    }`}
                  >
                    <span>Q{idx + 1}</span>
                    <span className="text-[9px] font-normal opacity-80">
                      {isFlag ? 'Flag' : isAns ? 'Done' : '-'}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="pt-2 border-t border-gray-100 dark:border-gray-800 flex justify-end">
              <button
                onClick={() => setShowGridModal(false)}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition"
              >
                Close Palette
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4">
          <div className="bg-white/95 dark:bg-gray-900 backdrop-blur-xl rounded-3xl p-6 max-w-md w-full border border-gray-200 dark:border-gray-800 shadow-xl space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-amber-50 dark:bg-amber-950/50 text-amber-600 rounded-2xl">
                <AlertCircle className="w-6 h-6" />
              </div>
              <h2 className="text-lg font-bold text-gray-900 dark:text-gray-50">Confirm Quiz Submission</h2>
            </div>

            <div className="p-3 rounded-2xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700/60 space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span className="text-gray-500">Total Questions:</span>
                <span className="font-bold text-gray-900 dark:text-gray-100">{questions.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-emerald-600 font-semibold">Answered:</span>
                <span className="font-bold text-emerald-600">{answeredCount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-amber-600 font-semibold">Flagged for Review:</span>
                <span className="font-bold text-amber-600">{flaggedQuestions.size}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-rose-600 font-semibold">Unanswered:</span>
                <span className="font-bold text-rose-600">{questions.length - answeredCount}</span>
              </div>
            </div>

            <p className="text-xs text-gray-500 dark:text-gray-400">
              Once submitted, your responses will be evaluated, and your Attentive Knowledge Tracing (AKT) mastery standing will be refreshed.
            </p>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100 dark:border-gray-800">
              <button
                onClick={() => setShowConfirmModal(false)}
                className="px-4 py-2 text-xs font-semibold text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800/80 rounded-xl transition-colors cursor-pointer"
              >
                Review Answers
              </button>
              <button
                onClick={performSubmission}
                disabled={submitting}
                className="px-5 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-colors shadow-sm cursor-pointer disabled:opacity-50"
              >
                {submitting ? 'Scoring Answers...' : 'Yes, Submit Final Exam'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
