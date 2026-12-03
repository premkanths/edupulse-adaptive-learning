import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { teacherApi } from '../api/client';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { Alert } from '../components/Alert';
import { Sparkles, CheckCircle2, ArrowRight, BookOpen, Layers, ShieldCheck, Users, ChevronDown, ChevronUp } from 'lucide-react';

export const AiQuizGenerator = () => {
  const [subjects, setSubjects] = useState([]);
  const [topics, setTopics] = useState([]);
  const [classes, setClasses] = useState([]);
  const [selectedClassId, setSelectedClassId] = useState('');
  const [subjectId, setSubjectId] = useState('');
  const [topicId, setTopicId] = useState('');
  const [questionCount, setQuestionCount] = useState(5);
  const [difficulty, setDifficulty] = useState('MEDIUM');

  const [generating, setGenerating] = useState(false);
  const [generatedDraft, setGeneratedDraft] = useState(null);
  const [draftQuizzes, setDraftQuizzes] = useState([]);
  const [expandedDraftId, setExpandedDraftId] = useState(null);
  const [approvingId, setApprovingId] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    loadMetadata();
  }, []);

  useEffect(() => {
    if (subjectId) {
      teacherApi.getTopics(subjectId).then((res) => {
        if (res.success) {
          setTopics(res.data);
          if (res.data.length > 0) setTopicId(res.data[0].id);
        }
      });
    }
  }, [subjectId]);

  const loadMetadata = async () => {
    try {
      const [sRes, qRes, cRes] = await Promise.all([
        teacherApi.getSubjects(),
        teacherApi.getQuizzes(),
        teacherApi.getClasses()
      ]);
      if (sRes.success && sRes.data.length > 0) {
        setSubjects(sRes.data);
        if (!subjectId) setSubjectId(sRes.data[0].id);
      }
      if (qRes.success) {
        const drafts = (qRes.data || []).filter((q) => q.status === 'DRAFT');
        setDraftQuizzes(drafts);
      }
      if (cRes.success && cRes.data.length > 0) {
        setClasses(cRes.data);
        if (!selectedClassId) setSelectedClassId(cRes.data[0].id);
      }
    } catch (err) {
      setError(err.message);
    }
  };

  const handleGenerate = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);
    setGenerating(true);
    setGeneratedDraft(null);

    try {
      const res = await teacherApi.generateAiQuiz({
        subjectId: Number(subjectId),
        topicId: Number(topicId),
        questionCount: Number(questionCount),
        difficulty,
      });

      if (res.success) {
        setGeneratedDraft(res.data);
        setExpandedDraftId(res.data?.id || null);
        await loadMetadata();
      }
    } catch (err) {
      setError(err.message || 'AI generation failed.');
    } finally {
      setGenerating(false);
    }
  };

  const handleApproveAndPublish = async (quizId, assignToo = false) => {
    if (!quizId) return;
    setApprovingId(quizId);
    setError(null);
    setSuccessMsg(null);
    try {
      const res = await teacherApi.publishQuiz(quizId);
      if (res.success) {
        if (assignToo && selectedClassId) {
          await teacherApi.assignQuiz(quizId, Number(selectedClassId));
          setSuccessMsg('Quiz approved, published, and assigned to your class! Students can take it now.');
        } else {
          setSuccessMsg('Quiz approved and published successfully! Students can now attempt it.');
        }
        if (generatedDraft?.id === quizId) {
          setGeneratedDraft(null);
        }
        await loadMetadata();
      }
    } catch (err) {
      setError('Error publishing quiz: ' + err.message);
    } finally {
      setApprovingId(null);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      <div className="border-b border-gray-200 dark:border-gray-800 pb-5">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800/80 mb-2">
          <Sparkles className="w-3.5 h-3.5" /> Powered by Gemini Academic Intelligence
        </span>
        <h1 className="text-2xl font-black text-gray-900 dark:text-gray-50">AI-Powered Quiz Generator</h1>
        <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">
          Draft structured, syllabus-grounded question sets with automated duplicate detection and teacher review before publication.
        </p>
      </div>

      {/* Top Assessment Suite Tabs */}
      <div className="flex items-center gap-2 border-b border-gray-200 dark:border-gray-800 pb-3">
        <Link
          to="/teacher/quizzes"
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 border border-gray-200 dark:border-gray-800 transition"
        >
          <BookOpen className="w-4 h-4" />
          <span>All Quizzes &amp; Assignments</span>
        </Link>
        <Link
          to="/teacher/questions"
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 border border-gray-200 dark:border-gray-800 transition"
        >
          <BookOpen className="w-4 h-4" />
          <span>Question Bank</span>
        </Link>
        <Link
          to="/teacher/quizzes/ai-generate"
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white shadow-sm"
        >
          <Sparkles className="w-4 h-4" />
          <span>AI Quiz Generator</span>
        </Link>
      </div>

      {error && <Alert type="error" message={error} />}
      {successMsg && (
        <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-xs font-semibold text-emerald-800 dark:text-emerald-200 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{successMsg}</span>
          </div>
          <Link to="/teacher/quizzes" className="text-indigo-600 dark:text-indigo-400 font-bold hover:underline shrink-0">
            View All Quizzes &rarr;
          </Link>
        </div>
      )}

      {/* Configuration Form */}
      <div className="bg-white/95 dark:bg-gray-900 backdrop-blur-xl rounded-3xl p-6 border border-gray-200 dark:border-gray-800 shadow-sm space-y-6">
        <form onSubmit={handleGenerate} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-2">
                Curriculum Subject
              </label>
              <select
                value={subjectId}
                onChange={(e) => setSubjectId(e.target.value)}
                required
                className="w-full py-2.5 px-3.5 bg-gray-50 dark:bg-slate-800/60 border border-gray-200 dark:border-gray-800 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                {subjects.map((s) => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-2">
                Target Topic
              </label>
              <select
                value={topicId}
                onChange={(e) => setTopicId(e.target.value)}
                required
                className="w-full py-2.5 px-3.5 bg-gray-50 dark:bg-slate-800/60 border border-gray-200 dark:border-gray-800 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                {topics.map((t) => (
                  <option key={t.id} value={t.id}>{t.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-2">
                Question Count
              </label>
              <select
                value={questionCount}
                onChange={(e) => setQuestionCount(e.target.value)}
                className="w-full py-2.5 px-3.5 bg-gray-50 dark:bg-slate-800/60 border border-gray-200 dark:border-gray-800 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value={5}>5 Questions (Rapid Spot-Check)</option>
                <option value={10}>10 Questions (Standard Quiz Assessment)</option>
                <option value={15}>15 Questions (Module Diagnostic Practice)</option>
                <option value={20}>20 Questions (Comprehensive Unit Evaluation)</option>
                <option value={25}>25 Questions (Mid-Term Assessment Benchmark)</option>
                <option value={30}>30 Questions (Full Semester Final Examination)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-2">
                Cognitive Difficulty
              </label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                className="w-full py-2.5 px-3.5 bg-gray-50 dark:bg-slate-800/60 border border-gray-200 dark:border-gray-800 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="EASY">Easy (Foundational Definitions)</option>
                <option value="MEDIUM">Medium (Conceptual Application)</option>
                <option value="HARD">Hard (Advanced Proofs & Complex Analysis)</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={generating}
            className="w-full py-3 px-4 rounded-xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm shadow-indigo-100 disabled:opacity-50"
          >
            {generating ? (
              <>
                <Sparkles className="w-4 h-4 animate-spin" />
                <span>Generating and Validating Questions with AI Provider...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Generate Questions with AI</span>
              </>
            )}
          </button>
        </form>
      </div>

      {/* Generated Quizzes Ready Below for Review & Approval */}
      {(() => {
        const draftsToShow = [...(generatedDraft ? [generatedDraft] : []), ...draftQuizzes.filter((d) => d.id !== generatedDraft?.id)];
        if (draftsToShow.length === 0) return null;

        return (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-black text-gray-900 dark:text-gray-50 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                <span>Generated Quizzes Pending Faculty Approval ({draftsToShow.length})</span>
              </h2>
              {classes.length > 0 && (
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-bold text-gray-500">Assign Class:</span>
                  <select
                    value={selectedClassId}
                    onChange={(e) => setSelectedClassId(e.target.value)}
                    className="px-3 py-1.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-xs font-semibold"
                  >
                    {classes.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            {draftsToShow.map((draft) => {
              const isJustCreated = generatedDraft?.id === draft.id;
              const isExpanded = expandedDraftId === draft.id || isJustCreated;
              const qList = draft.questions || [];
              return (
                <div
                  key={draft.id}
                  className={`rounded-3xl p-5 sm:p-6 border shadow-sm space-y-4 ${
                    isJustCreated
                      ? 'bg-emerald-50/70 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800'
                      : 'bg-white dark:bg-gray-900 border-amber-200 dark:border-amber-900/50'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div className="p-2.5 bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300 rounded-2xl shrink-0">
                        <CheckCircle2 className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="text-sm sm:text-base font-black text-gray-900 dark:text-gray-50">
                            {draft.title}
                          </h3>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-300">
                            DRAFT &bull; {qList.length} Questions
                          </span>
                        </div>
                        <p className="text-xs text-gray-600 dark:text-gray-300 mt-0.5">
                          Subject: <strong>{draft.subject?.name || 'Curriculum'}</strong> &bull; Review the questions below and click Approve to publish.
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => setExpandedDraftId(isExpanded ? null : draft.id)}
                        className="px-3 py-2 rounded-xl text-xs font-bold bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-200 inline-flex items-center gap-1 cursor-pointer"
                      >
                        {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                        <span>{isExpanded ? 'Hide Questions' : `View Questions (${qList.length})`}</span>
                      </button>

                      <button
                        type="button"
                        disabled={approvingId === draft.id}
                        onClick={() => handleApproveAndPublish(draft.id, false)}
                        className="py-2 px-4 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 transition shadow-xs inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <ShieldCheck className="w-4 h-4" />
                        <span>{approvingId === draft.id ? 'Approving...' : 'Approve & Publish'}</span>
                      </button>

                      {selectedClassId && (
                        <button
                          type="button"
                          disabled={approvingId === draft.id}
                          onClick={() => handleApproveAndPublish(draft.id, true)}
                          className="py-2 px-4 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 transition shadow-xs inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <Users className="w-4 h-4" />
                          <span>Approve &amp; Assign Class</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Show Full List of Generated Questions for Review Before Approval */}
                  {isExpanded && qList.length > 0 && (
                    <div className="space-y-3 pt-3 border-t border-emerald-200/70 dark:border-gray-800 max-h-[460px] overflow-y-auto pr-1">
                      {qList.map((q, idx) => (
                        <div key={q.id || idx} className="p-3.5 rounded-2xl bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 space-y-2 text-xs">
                          <div className="font-bold text-gray-900 dark:text-gray-100">
                            Q{idx + 1}. {q.text}
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                            {(q.options || []).map((opt, oIdx) => {
                              const isCorrect = Number(q.correctIndex) === oIdx;
                              return (
                                <div
                                  key={oIdx}
                                  className={`px-2.5 py-1.5 rounded-lg border ${
                                    isCorrect
                                      ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-400 text-emerald-800 dark:text-emerald-200 font-bold'
                                      : 'bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-300'
                                  }`}
                                >
                                  {String.fromCharCode(65 + oIdx)}. {opt} {isCorrect ? ' ✓' : ''}
                                </div>
                              );
                            })}
                          </div>
                          {q.explanation && (
                            <p className="text-[11px] text-indigo-700 dark:text-indigo-300 italic">
                              <strong>Explanation:</strong> {q.explanation}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        );
      })()}
    </div>
  );
};
