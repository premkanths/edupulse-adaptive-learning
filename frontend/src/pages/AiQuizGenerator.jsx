import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { teacherApi } from '../api/client';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { Alert } from '../components/Alert';
import { Sparkles, CheckCircle2, ArrowRight, BookOpen, Layers, ShieldCheck } from 'lucide-react';

export const AiQuizGenerator = () => {
  const [subjects, setSubjects] = useState([]);
  const [topics, setTopics] = useState([]);
  const [subjectId, setSubjectId] = useState('');
  const [topicId, setTopicId] = useState('');
  const [questionCount, setQuestionCount] = useState(20);
  const [difficulty, setDifficulty] = useState('MEDIUM');

  const [generating, setGenerating] = useState(false);
  const [generatedDraft, setGeneratedDraft] = useState(null);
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
      const sRes = await teacherApi.getSubjects();
      if (sRes.success && sRes.data.length > 0) {
        setSubjects(sRes.data);
        setSubjectId(sRes.data[0].id);
      }
    } catch (err) {
      setError(err.message);
    }
  };

  const handleGenerate = async (e) => {
    e.preventDefault();
    setError(null);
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
      }
    } catch (err) {
      setError(err.message || 'AI generation failed.');
    } finally {
      setGenerating(false);
    }
  };

  const handleApproveAndPublish = async () => {
    if (!generatedDraft) return;
    try {
      const res = await teacherApi.publishQuiz(generatedDraft.id);
      if (res.success) {
        alert('Quiz approved and published successfully! Students can now attempt it.');
        navigate('/teacher/quizzes');
      }
    } catch (err) {
      alert('Error publishing quiz: ' + err.message);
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

      {/* Generated Draft Review Banner */}
      {generatedDraft && (
        <div className="bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800/80 rounded-3xl p-6 shadow-sm space-y-4">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-emerald-100 text-emerald-800 dark:text-emerald-300 rounded-2xl">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-base font-bold text-emerald-950">Draft Questions Successfully Generated!</h2>
                <p className="text-xs text-emerald-700 dark:text-emerald-300 mt-0.5">
                  Quiz Draft Title: <strong>{generatedDraft.title}</strong> (Saved in Question Bank with status DRAFT).
                </p>
              </div>
            </div>

            <button
              onClick={handleApproveAndPublish}
              className="py-2.5 px-5 rounded-xl text-xs font-bold text-white bg-emerald-700 hover:bg-emerald-800 transition-colors shadow-sm flex items-center gap-1.5 cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" /> Approve & Publish Quiz
            </button>
          </div>

          <p className="text-xs text-emerald-800 dark:text-emerald-300 leading-relaxed border-t border-emerald-200/80 pt-3">
            In accordance with educational AI safety standards, all AI-generated items are initially quarantined in <strong>DRAFT</strong> status until instructor review and publication.
          </p>
        </div>
      )}
    </div>
  );
};
