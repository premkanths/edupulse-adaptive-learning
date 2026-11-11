import React, { useEffect, useState } from 'react';
import { studentApi } from '../api/client';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { Alert } from '../components/Alert';
import {
  Award,
  CheckCircle2,
  FileSpreadsheet,
  FileText,
  Download,
  ChevronDown,
  ChevronUp,
  Bot,
  Sparkles,
  AlertTriangle,
  ArrowRight,
  Eye,
  X
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { API_BASE } from '../api/client';

export const StudentResultMarks = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Evaluated Exam Paper State
  const [examAnalyses, setExamAnalyses] = useState([]);
  const [expandedPaperId, setExpandedPaperId] = useState(null);
  const [previewPdfPaper, setPreviewPdfPaper] = useState(null);
  const [pdfBlobUrl, setPdfBlobUrl] = useState(null);
  const [loadingPdf, setLoadingPdf] = useState(false);
  const [showContinuousAssessments, setShowContinuousAssessments] = useState(false);
  const [expandedMistakeKey, setExpandedMistakeKey] = useState(null);

  const navigate = useNavigate();

  const handleOpenPaper = async (paper) => {
    setPreviewPdfPaper(paper);
    if (pdfBlobUrl) {
      URL.revokeObjectURL(pdfBlobUrl);
      setPdfBlobUrl(null);
    }
    setLoadingPdf(true);
    try {
      const token = localStorage.getItem('edupulse_token') || localStorage.getItem('token');
      const res = await fetch(`${API_BASE}/student/exam-papers/${paper.id}/download?inline=true`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {}
      });
      if (res.ok) {
        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        setPdfBlobUrl(url);
      }
    } catch (err) {
      console.error('Failed to stream exam paper PDF:', err);
    } finally {
      setLoadingPdf(false);
    }
  };

  const handleClosePaper = () => {
    if (pdfBlobUrl) {
      URL.revokeObjectURL(pdfBlobUrl);
      setPdfBlobUrl(null);
    }
    setPreviewPdfPaper(null);
  };

  useEffect(() => {
    fetchMarksAndAnalyses();
  }, []);

  const fetchMarksAndAnalyses = async () => {
    try {
      setLoading(true);
      const [marksRes, papersRes] = await Promise.all([
        studentApi.getAcademicRecords(),
        studentApi.getExamPapers().catch(() => ({ success: false, data: [] }))
      ]);

      if (marksRes.success) {
        setData(marksRes.data);
      } else {
        setError(marksRes.message);
      }

      if (papersRes.success && Array.isArray(papersRes.data)) {
        setExamAnalyses(papersRes.data);
        if (papersRes.data.length > 0) {
          setExpandedPaperId(papersRes.data[0].id);
        }
      }
    } catch (err) {
      setError(err.message || 'Failed to fetch academic marks.');
    } finally {
      setLoading(false);
    }
  };

  const parseJsonSafe = (raw, fallback = []) => {
    if (!raw) return fallback;
    if (typeof raw === 'object') return raw;
    try {
      return JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  };

  if (loading) {
    return <LoadingSpinner size="lg" text="Loading your evaluated marks and exam papers..." />;
  }

  if (error) {
    return <Alert type="error" title="Error" message={error} />;
  }

  const marks = data?.marksRecords || [];
  const avgMarks = data?.averageMarksPercentage ?? 0;
  const attendancePct = data?.attendancePercentage ?? 100;
  const totalAssessments = data?.totalAssessments ?? marks.length;

  const getGradeBadge = (pct) => {
    if (pct >= 85) return { label: 'Distinction (A+)', bg: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-300' };
    if (pct >= 70) return { label: 'First Class (A)', bg: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300 border-indigo-300' };
    if (pct >= 55) return { label: 'Second Class (B)', bg: 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 border-amber-300' };
    return { label: 'Needs Improvement (C)', bg: 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300 border-rose-300' };
  };

  const gradeBadge = getGradeBadge(avgMarks);

  return (
    <div className="space-y-6 max-w-5xl mx-auto animate-fade-in-up">
      {/* 1. PAGE HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-200 dark:border-gray-800 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-gray-50 tracking-tight">
              Exam Results &amp; Paper Evaluation
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
              Verified Diagnostics
            </span>
          </div>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1 max-w-2xl">
            Inspect your marked examination answer sheets, view evaluator comments, and resolve question misconceptions with Jarvis AI.
          </p>
        </div>

        <Link
          to="/student/assistant"
          className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-md shadow-indigo-500/20 transition flex items-center gap-2 cursor-pointer shrink-0 self-start sm:self-center"
        >
          <Bot className="w-4 h-4" />
          <span>Ask Jarvis to Teach Mistakes</span>
        </Link>
      </div>

      {/* 2. SIMPLE, ELEGANT STANDING HERO CARD */}
      <div className="bg-gradient-to-r from-indigo-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 sm:p-7 shadow-lg border border-indigo-800/40 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 relative z-10 divide-y md:divide-y-0 md:divide-x divide-white/10">
          <div className="space-y-1">
            <span className="text-[11px] font-bold text-indigo-300 uppercase tracking-wider block">Overall Score</span>
            <div className="text-3xl font-black font-mono text-white">{avgMarks}%</div>
            <span className={`inline-block text-[11px] font-bold px-2 py-0.5 rounded-full border ${gradeBadge.bg}`}>
              {gradeBadge.label}
            </span>
          </div>

          <div className="space-y-1 md:pl-4 pt-3 md:pt-0">
            <span className="text-[11px] font-bold text-indigo-300 uppercase tracking-wider block">Attendance Rate</span>
            <div className="text-3xl font-black font-mono text-white">{attendancePct}%</div>
            <span className="text-[11px] text-emerald-300 font-semibold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> Exam Eligible (&ge; 75%)
            </span>
          </div>

          <div className="space-y-1 md:pl-4 pt-3 md:pt-0">
            <span className="text-[11px] font-bold text-indigo-300 uppercase tracking-wider block">Evaluated Papers</span>
            <div className="text-3xl font-black font-mono text-indigo-200">{examAnalyses.length}</div>
            <span className="text-[11px] text-gray-300">Faculty Marked</span>
          </div>

          <div className="space-y-1 md:pl-4 pt-3 md:pt-0">
            <span className="text-[11px] font-bold text-indigo-300 uppercase tracking-wider block">Continuous Tests</span>
            <div className="text-3xl font-black font-mono text-indigo-200">{totalAssessments}</div>
            <span className="text-[11px] text-gray-300">Recorded Assessments</span>
          </div>
        </div>
      </div>

      {/* 3. EVALUATED EXAM PAPERS & MISTAKE DIAGNOSIS */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
            <Award className="w-5 h-5 text-indigo-600" />
            <span>Evaluated Examination Scripts ({examAnalyses.length})</span>
          </h2>
          <span className="text-xs text-gray-500">Click any paper to inspect mistakes</span>
        </div>

        {examAnalyses.length === 0 ? (
          <div className="p-8 text-center rounded-3xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 space-y-2">
            <FileText className="w-10 h-10 text-gray-400 mx-auto" />
            <h3 className="text-sm font-bold text-gray-800 dark:text-gray-200">No Exam Papers Graded Yet</h3>
            <p className="text-xs text-gray-500 max-w-md mx-auto">
              Your professors will upload and diagnose your continuous assessment and semester exam papers here once graded.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {examAnalyses.map((paper) => {
              const isExpanded = expandedPaperId === paper.id;
              const mistakes = parseJsonSafe(paper.mistakesJson, []);
              const pct = Math.round(paper.percentage || ((paper.totalScore / (paper.maxScore || 100)) * 100));

              return (
                <div
                  key={paper.id}
                  className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-xs overflow-hidden transition-all"
                >
                  {/* Paper Header */}
                  <div
                    onClick={() => setExpandedPaperId(isExpanded ? null : paper.id)}
                    className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer hover:bg-gray-50/50 dark:hover:bg-gray-850/50 transition"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                          {paper.subjectName || 'Course'}
                        </span>
                        <span className="text-xs font-mono text-gray-400">
                          Evaluated by {paper.teacher?.name || 'Course Faculty'}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-gray-900 dark:text-gray-50">
                        {paper.examTitle}
                      </h3>
                      {paper.feedbackSummary && (
                        <p className="text-xs text-gray-500 line-clamp-1">
                          {paper.feedbackSummary}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <div className="text-right">
                        <div className="text-base font-black font-mono text-indigo-600 dark:text-indigo-400">
                          {paper.totalScore} / {paper.maxScore || 50} pts
                        </div>
                        <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 font-mono">
                          {pct}% &bull; Grade {paper.grade || 'A'}
                        </span>
                      </div>

                      {paper.fileData && (
                        <a
                          href={studentApi.getExamPaperFileUrl(paper.id)}
                          onClick={(e) => e.stopPropagation()}
                          download
                          className="p-2 rounded-xl bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 transition"
                          title="Download Marked PDF"
                        >
                          <Download className="w-4 h-4" />
                        </a>
                      )}

                      <button
                        type="button"
                        className="p-2 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300"
                      >
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Expanded Paper Details */}
                  {isExpanded && (
                    <div className="border-t border-gray-100 dark:border-gray-800 p-5 bg-gray-50/50 dark:bg-gray-950/40 space-y-4 animate-fade-in">
                      {/* IN THE MIDDLE: PROMINENT VIEW PAPER BANNER */}
                      <div className="p-4 rounded-2xl bg-indigo-50/80 dark:bg-indigo-950/40 border border-indigo-200/80 dark:border-indigo-900/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="p-2.5 rounded-xl bg-indigo-600 text-white shrink-0">
                            <FileText className="w-5 h-5" />
                          </div>
                          <div>
                            <h4 className="text-xs sm:text-sm font-bold text-gray-900 dark:text-gray-50">
                              Evaluated Answer Paper Script
                            </h4>
                            <p className="text-[11px] text-gray-600 dark:text-gray-300">
                              View evaluator marks, red ink annotations, and rubrics directly on your submitted answer sheet.
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0 self-start sm:self-auto">
                          <button
                            type="button"
                            onClick={() => handleOpenPaper(paper)}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition shadow-xs cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>View Exam Paper</span>
                          </button>

                          {paper.fileData && (
                            <a
                              href={studentApi.getExamPaperFileUrl(paper.id)}
                              download
                              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 text-xs font-semibold transition cursor-pointer"
                            >
                              <Download className="w-3.5 h-3.5" />
                              <span>Download</span>
                            </a>
                          )}
                        </div>
                      </div>

                      {/* Faculty Diagnostic Summary */}
                      <div className="p-4 rounded-2xl bg-white dark:bg-gray-900 border border-indigo-100 dark:border-indigo-900/40 text-xs space-y-1">
                        <div className="flex items-center gap-1.5 font-bold text-indigo-900 dark:text-indigo-200 uppercase tracking-wider">
                          <Sparkles className="w-4 h-4 text-indigo-600" />
                          <span>AI Feedback &amp; Exam Diagnosis</span>
                        </div>
                        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                          {paper.feedbackSummary || 'Evaluation complete. Review the question mistakes below.'}
                        </p>
                      </div>

                      {/* Question by Question Mistakes */}
                      <div className="space-y-3">
                        <h4 className="text-xs font-bold text-gray-800 dark:text-gray-200 uppercase tracking-wider flex items-center gap-1.5">
                          <AlertTriangle className="w-3.5 h-3.5 text-rose-500" />
                          <span>Questions Where Marks Were Deducted ({mistakes.length})</span>
                        </h4>

                        {mistakes.length === 0 ? (
                          <div className="p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-xs text-gray-500 text-center">
                            Excellent! No specific question misconceptions detected on this paper.
                          </div>
                        ) : (
                          <div className="space-y-2.5">
                            {mistakes.map((m, idx) => {
                              const mistakeKey = `${paper.id}_${idx}`;
                              const isMistakeOpen = expandedMistakeKey === mistakeKey;
                              return (
                                <div
                                  key={idx}
                                  className="p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs space-y-2 text-xs flex flex-col justify-between"
                                >
                                  <div>
                                    <div className="flex items-center justify-between mb-1">
                                      <div className="flex items-center gap-2">
                                        <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                                          {m.question || `Question ${idx + 1}`}
                                        </span>
                                        <span className="text-gray-400">&bull;</span>
                                        <span className="font-semibold text-gray-900 dark:text-gray-100">
                                          {m.topic}
                                        </span>
                                      </div>
                                      <span className="px-2 py-0.5 rounded font-mono font-bold bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300 text-[11px]">
                                        Lost {m.marksLost}m
                                      </span>
                                    </div>

                                    {/* Progressive Disclosure Toggle */}
                                    <button
                                      type="button"
                                      onClick={() => setExpandedMistakeKey(isMistakeOpen ? null : mistakeKey)}
                                      className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1 cursor-pointer pt-0.5"
                                    >
                                      <span>{isMistakeOpen ? 'Hide diagnosis' : 'Why marks were deducted'}</span>
                                      {isMistakeOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                                    </button>

                                    {isMistakeOpen && (
                                      <div className="mt-2 p-3 rounded-xl bg-gray-50 dark:bg-gray-850 border border-gray-100 dark:border-gray-800 space-y-1.5 animate-fade-in">
                                        <div className="text-gray-700 dark:text-gray-300 leading-relaxed">
                                          <strong className="text-gray-900 dark:text-gray-100">Misconception: </strong>
                                          {m.errorReason}
                                        </div>

                                        <div className="text-emerald-700 dark:text-emerald-400 leading-relaxed">
                                          <strong className="text-emerald-800 dark:text-emerald-300">How to Fix: </strong>
                                          {m.suggestedReview}
                                        </div>
                                      </div>
                                    )}
                                  </div>

                                  <div className="pt-2 flex justify-end">
                                    <button
                                      onClick={() =>
                                        navigate(
                                          `/student/assistant?prompt=${encodeURIComponent(
                                            `On my ${paper.examTitle}, I lost ${m.marksLost} marks on ${m.question} (${m.topic}). My mistake was: "${m.errorReason}". Please teach me step-by-step how to solve this correctly.`
                                          )}`
                                        )
                                      }
                                      className="px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950 dark:hover:bg-indigo-900 text-indigo-700 dark:text-indigo-300 font-bold text-[11px] inline-flex items-center gap-1.5 cursor-pointer transition"
                                    >
                                      <Bot className="w-3.5 h-3.5" />
                                      <span>Ask Jarvis: {m.topic}</span>
                                      <ArrowRight className="w-3 h-3" />
                                    </button>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 4. CONTINUOUS ASSESSMENT ROSTER TABLE (COLLAPSED / CLOSED BY DEFAULT) */}
      {marks.length > 0 && (
        <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-xs overflow-hidden transition-all">
          <button
            type="button"
            onClick={() => setShowContinuousAssessments(!showContinuousAssessments)}
            className="w-full p-5 flex items-center justify-between text-left cursor-pointer hover:bg-gray-50/70 dark:hover:bg-gray-850/50 transition"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
                <FileSpreadsheet className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
                  <span>Continuous Internal Assessments ({marks.length})</span>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-500">
                    Faculty Gradebook
                  </span>
                </h3>
                <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">
                  Internal class tests, assignments, and continuous assessment marks
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs font-bold text-indigo-600 dark:text-indigo-400">
              <span>{showContinuousAssessments ? 'Hide Records' : 'View Records'}</span>
              {showContinuousAssessments ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </div>
          </button>

          {showContinuousAssessments && (
            <div className="p-5 pt-0 border-t border-gray-100 dark:border-gray-800 animate-fade-in">
              <div className="overflow-x-auto pt-3">
                <table className="w-full text-left text-xs">
                  <thead className="bg-gray-50 dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800 text-gray-500 font-semibold">
                    <tr>
                      <th className="py-2.5 px-3">Assessment Name</th>
                      <th className="py-2.5 px-3">Subject</th>
                      <th className="py-2.5 px-3">Date</th>
                      <th className="py-2.5 px-3">Marks Obtained</th>
                      <th className="py-2.5 px-3">Percentage</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                    {marks.map((rec) => {
                      const pct = rec.maximumMarks ? Math.round((rec.marksObtained / rec.maximumMarks) * 100) : 0;
                      return (
                        <tr key={rec.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/40 transition">
                          <td className="py-2.5 px-3 font-bold text-gray-900 dark:text-gray-100">
                            {rec.assessmentName}
                          </td>
                          <td className="py-2.5 px-3 text-gray-600 dark:text-gray-400">
                            {rec.subject?.name || 'General'}
                          </td>
                          <td className="py-2.5 px-3 text-gray-400 font-mono">
                            {rec.assessmentDate || '2026-10-15'}
                          </td>
                          <td className="py-2.5 px-3 font-mono font-bold text-gray-900 dark:text-gray-100">
                            {rec.marksObtained} / {rec.maximumMarks}
                          </td>
                          <td className="py-2.5 px-3">
                            <span className={`font-mono font-bold px-2 py-0.5 rounded text-[11px] ${
                              pct >= 75
                                ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                                : pct >= 50
                                ? 'bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
                                : 'bg-rose-50 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                            }`}>
                              {pct}%
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 5. PDF VIEWER MODAL FOR EVALUATED EXAM PAPER */}
      {previewPdfPaper && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-xs animate-fade-in">
          <div className="bg-white dark:bg-gray-900 w-full max-w-4xl max-h-[92vh] rounded-3xl border border-gray-200 dark:border-gray-800 shadow-2xl flex flex-col overflow-hidden">
            {/* Modal Header */}
            <div className="p-4 sm:p-5 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between bg-gray-50/80 dark:bg-gray-950/80">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-indigo-600 text-white">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-gray-900 dark:text-gray-50">
                    {previewPdfPaper.examTitle}
                  </h3>
                  <p className="text-xs text-gray-500">
                    {previewPdfPaper.subjectName} • Scored {previewPdfPaper.totalScore} / {previewPdfPaper.maxScore || 50} pts ({previewPdfPaper.grade || 'A'})
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {previewPdfPaper.fileData && (
                  <a
                    href={studentApi.getExamPaperFileUrl(previewPdfPaper.id)}
                    download
                    className="p-2 rounded-xl bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 transition"
                    title="Download Marked Script"
                  >
                    <Download className="w-4 h-4" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={handleClosePaper}
                  className="p-2 rounded-xl text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800 transition cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-4 sm:p-6 flex-1 overflow-y-auto space-y-4">
              <div className="w-full min-h-[55vh] flex flex-col items-center justify-center bg-gray-100 dark:bg-gray-950 rounded-2xl border border-gray-200 dark:border-gray-800 overflow-hidden">
                {loadingPdf ? (
                  <div className="py-20">
                    <LoadingSpinner size="md" text="Loading marked exam script..." />
                  </div>
                ) : pdfBlobUrl ? (
                  <iframe
                    src={pdfBlobUrl}
                    title={previewPdfPaper.examTitle}
                    className="w-full h-[65vh] border-0 rounded-2xl"
                  />
                ) : (
                  <div className="p-8 text-center space-y-3 max-w-lg mx-auto">
                    <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mx-auto">
                      <FileText className="w-6 h-6" />
                    </div>
                    <h4 className="text-base font-bold text-gray-900 dark:text-gray-50">
                      Evaluated Answer Script — {previewPdfPaper.examTitle}
                    </h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Score: <strong>{previewPdfPaper.totalScore} / {previewPdfPaper.maxScore || 50} pts</strong> ({previewPdfPaper.grade || 'A'})
                    </p>
                    <div className="text-left text-xs p-4 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 space-y-2">
                      <div className="font-semibold text-gray-700 dark:text-gray-300">Evaluator Rubric Summary:</div>
                      <p className="text-gray-600 dark:text-gray-400">{previewPdfPaper.feedbackSummary || 'All answers reviewed by faculty.'}</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="p-4 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-900/40 text-xs text-gray-700 dark:text-gray-300">
                <strong>Evaluator Notes:</strong> {previewPdfPaper.feedbackSummary || 'Evaluation complete. Check question mistake breakdown.'}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-gray-200 dark:border-gray-800 bg-gray-50/80 dark:bg-gray-950/80 flex items-center justify-between">
              <span className="text-xs text-gray-500">Official Evaluated Examination Sheet</span>
              <button
                type="button"
                onClick={handleClosePaper}
                className="px-4 py-2 rounded-xl bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 text-xs font-bold text-gray-800 dark:text-gray-200 transition cursor-pointer"
              >
                Close Viewer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentResultMarks;
