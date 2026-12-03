import React, { useEffect, useState } from 'react';
import { teacherApi } from '../api/client';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { Alert } from '../components/Alert';
import { BookOpen, Plus, Sparkles, Send, CheckCircle2, Clock, Users, ChevronDown, ChevronUp } from 'lucide-react';
import { Link } from 'react-router-dom';

export const TeacherQuizzes = () => {
  const [quizzes, setQuizzes] = useState([]);
  const [expandedQuizId, setExpandedQuizId] = useState(null);
  const [subjects, setSubjects] = useState([]);
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [selectedQuiz, setSelectedQuiz] = useState(null);

// Form states
  const [title, setTitle] = useState('');
  const [subjectId, setSubjectId] = useState('');
  const [timeLimitMinutes, setTimeLimitMinutes] = useState(20);
  const [selectedClassId, setSelectedClassId] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [qRes, sRes, cRes] = await Promise.all([
        teacherApi.getQuizzes(),
        teacherApi.getSubjects(),
        teacherApi.getClasses(),
      ]);

      if (qRes.success) setQuizzes(qRes.data);
      if (sRes.success) {
        setSubjects(sRes.data);
        if (sRes.data.length > 0 && !subjectId) setSubjectId(sRes.data[0].id);
      }
      if (cRes.success) {
        setClasses(cRes.data);
        if (cRes.data.length > 0 && !selectedClassId) setSelectedClassId(cRes.data[0].id);
      }
    } catch (err) {
      setError(err.message || 'Failed to load quizzes.');
    } finally {
      setLoading(false);
    }
  };

  const handlePublish = async (quizId) => {
    try {
      const res = await teacherApi.publishQuiz(quizId);
      if (res.success) {
        alert('Quiz published successfully! Students can now attempt it.');
        loadData();
      }
    } catch (err) {
      alert(err.message || 'Error publishing quiz');
    }
  };

  const handleCreateQuiz = async (e) => {
    e.preventDefault();
    if (!title.trim() || !subjectId) return;

    setSaving(true);
    try {
      const res = await teacherApi.createQuiz({
        title: title.trim(),
        subjectId: Number(subjectId),
        timeLimitMinutes: Number(timeLimitMinutes) || 20,
        questionIds: []
      });
      if (res.success) {
        alert('Custom quiz created as draft! You can now publish and assign it to classes.');
        setShowCreateModal(false);
        setTitle('');
        loadData();
      }
    } catch (err) {
      alert(err.message || 'Error creating quiz');
    } finally {
      setSaving(false);
    }
  };

  const handleOpenAssign = (quiz) => {
    setSelectedQuiz(quiz);
    setShowAssignModal(true);
  };

  const handleAssignToClass = async (e) => {
    e.preventDefault();
    if (!selectedQuiz || !selectedClassId) return;

    setSaving(true);
    try {
      const res = await teacherApi.assignQuiz(selectedQuiz.id, Number(selectedClassId));
      if (res.success) {
        alert('Quiz assigned successfully to class!');
        setShowAssignModal(false);
      }
    } catch (err) {
      alert(err.message || 'Error assigning quiz');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <LoadingSpinner size="lg" text="Loading quizzes..." />;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-gray-200 dark:border-gray-800 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-black text-gray-900 dark:text-gray-50 tracking-tight">Assessments &amp; Quiz Orchestration</h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
              Faculty Hub
            </span>
          </div>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">
            Manage quizzes, maintain question banks, and generate curriculum-grounded quizzes with Gemini AI.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowCreateModal(true)}
            className="py-2.5 px-4 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 transition flex items-center gap-1.5 shadow-sm cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Create Custom Quiz
          </button>
        </div>
      </div>

      {/* Top Assessment Suite Tabs */}
      <div className="flex items-center gap-2 border-b border-gray-200 dark:border-gray-800 pb-3">
        <Link
          to="/teacher/quizzes"
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white shadow-sm"
        >
          <BookOpen className="w-4 h-4" />
          <span>All Quizzes &amp; Assignments ({quizzes.length})</span>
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
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 border border-gray-200 dark:border-gray-800 transition"
        >
          <Sparkles className="w-4 h-4 text-indigo-500" />
          <span>AI Quiz Generator</span>
        </Link>
      </div>

      {error && <Alert type="error" message={error} />}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {quizzes.map((quiz) => (
          <div
            key={quiz.id}
            className="bg-white/95 dark:bg-gray-900 backdrop-blur-xl rounded-3xl p-6 border border-gray-200 dark:border-gray-800 shadow-sm flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                  {quiz.subject?.name}
                </span>
                <span
                  className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                    quiz.status === 'PUBLISHED'
                      ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/80'
                      : 'bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800/80'
                  }`}
                >
                  {quiz.status}
                </span>
              </div>

              <h2 className="text-lg font-bold text-gray-900 dark:text-gray-50">{quiz.title}</h2>

              <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400 py-2 border-y border-gray-100 dark:border-gray-800">
                <div className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{quiz.timeLimitMinutes} mins</span>
                </div>
                {quiz.aiProvider && (
                  <span className="text-indigo-600 dark:text-indigo-400 font-semibold bg-indigo-50 dark:bg-indigo-950/60 px-2 py-0.5 rounded">
                    AI: {quiz.aiProvider}
                  </span>
                )}
                {quiz.questions && quiz.questions.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setExpandedQuizId(expandedQuizId === quiz.id ? null : quiz.id)}
                    className="ml-auto inline-flex items-center gap-1 font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                  >
                    {expandedQuizId === quiz.id ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    <span>View Questions ({quiz.questions.length})</span>
                  </button>
                )}
              </div>

              {expandedQuizId === quiz.id && quiz.questions && quiz.questions.length > 0 && (
                <div className="space-y-2 max-h-56 overflow-y-auto pr-1 text-xs">
                  {quiz.questions.map((q, qIdx) => (
                    <div key={q.id || qIdx} className="p-2.5 rounded-xl bg-gray-50 dark:bg-gray-800/70 border border-gray-200 dark:border-gray-700 space-y-1">
                      <div className="font-bold text-gray-800 dark:text-gray-100">Q{qIdx + 1}. {q.text}</div>
                      <div className="text-[11px] text-emerald-700 dark:text-emerald-300 font-semibold">
                        Answer: {q.options && q.correctIndex != null ? q.options[q.correctIndex] : '—'}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center gap-2 pt-4 border-t border-gray-100 dark:border-gray-800 mt-4">
              {quiz.status === 'DRAFT' && (
                <button
                  onClick={() => handlePublish(quiz.id)}
                  className="flex-1 py-2 px-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" /> Approve &amp; Publish Quiz
                </button>
              )}

              <button
                onClick={() => handleOpenAssign(quiz)}
                className="flex-1 py-2 px-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-md shadow-indigo-500/25 rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
              >
                <Users className="w-3.5 h-3.5" /> Assign to Class
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Create Custom Quiz Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-white/95 dark:bg-gray-900 backdrop-blur-xl rounded-3xl p-6 max-w-md w-full border border-gray-200 dark:border-gray-800 shadow-2xl space-y-4 animate-scale-up">
            <h2 className="text-lg font-bold text-gray-900 dark:text-gray-50 flex items-center gap-2">
              <Plus className="w-5 h-5 text-indigo-600" />
              <span>Create Custom Quiz</span>
            </h2>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Create a custom quiz draft. You can assign it to cohorts once published.
            </p>

            <form onSubmit={handleCreateQuiz} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-gray-700 dark:text-gray-300 uppercase mb-1">
                  Quiz Title
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Unit 2 Quiz: Trees & Graphs"
                  className="w-full py-2 px-3 border border-gray-200 dark:border-gray-800 rounded-xl bg-gray-50 dark:bg-slate-800/60 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-700 dark:text-gray-300 uppercase mb-1">
                  Target Curriculum Subject
                </label>
                <select
                  value={subjectId}
                  onChange={(e) => setSubjectId(e.target.value)}
                  required
                  className="w-full py-2 px-3 border border-gray-200 dark:border-gray-800 rounded-xl bg-gray-50 dark:bg-slate-800/60 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  {subjects.map((s) => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-bold text-gray-700 dark:text-gray-300 uppercase mb-1">
                  Time Limit (Minutes)
                </label>
                <input
                  type="number"
                  min="5"
                  max="180"
                  value={timeLimitMinutes}
                  onChange={(e) => setTimeLimitMinutes(e.target.value)}
                  className="w-full py-2 px-3 border border-gray-200 dark:border-gray-800 rounded-xl bg-gray-50 dark:bg-slate-800/60 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-gray-100 dark:border-gray-800">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800/80 rounded-xl font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving || !title.trim()}
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-semibold rounded-xl transition-colors shadow-sm cursor-pointer"
                >
                  {saving ? 'Creating...' : 'Create Quiz Draft'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Assign Modal */}
      {showAssignModal && selectedQuiz && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-white/95 dark:bg-gray-900 backdrop-blur-xl rounded-3xl p-6 max-w-md w-full border border-gray-200 dark:border-gray-800 shadow-2xl space-y-4 animate-scale-up">
            <h2 className="text-lg font-bold text-gray-900 dark:text-gray-50">Assign Quiz to Class</h2>
            <p className="text-xs text-gray-500 dark:text-gray-400">Assigning: <strong>{selectedQuiz.title}</strong></p>

            <form onSubmit={handleAssignToClass} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-gray-700 dark:text-gray-300 uppercase mb-1">Target Class Cohort</label>
                <select
                  value={selectedClassId}
                  onChange={(e) => setSelectedClassId(e.target.value)}
                  required
                  className="w-full py-2 px-3 border border-gray-200 dark:border-gray-800 rounded-xl bg-gray-50 dark:bg-slate-800/60 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  {classes.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-gray-100 dark:border-gray-800">
                <button
                  type="button"
                  onClick={() => setShowAssignModal(false)}
                  className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800/80 dark:bg-gray-800/80 rounded-xl font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-md shadow-indigo-500/25 font-semibold rounded-xl transition-colors shadow-sm cursor-pointer"
                >
                  {saving ? 'Assigning...' : 'Confirm Assignment'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
