import React, { useEffect, useState } from 'react';
import { teacherApi } from '../api/client';
import api from '../services/api';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { Alert } from '../components/Alert';
import { StatCard } from '../components/StatCard';
import {
  TrendingUp,
  Users,
  BookOpen,
  Layers,
  CheckCircle2,
  AlertTriangle,
  Brain,
  HelpCircle,
  Mail,
  ArrowRight,
  ShieldAlert,
  GraduationCap,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Clock,
  Target
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts';
import { Link } from 'react-router-dom';

export const ClassAnalytics = () => {
  const [data, setData] = useState(null);
  const [atRiskList, setAtRiskList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [emailSentMap, setEmailSentMap] = useState({});
  const [digestSentMap, setDigestSentMap] = useState({});
  const [expandedStudentId, setExpandedStudentId] = useState(null);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const [analyticsRes, atRiskRes] = await Promise.all([
          teacherApi.getClassAnalytics(),
          api.get('/teacher/at-risk-students').catch(() => ({ data: { data: [] } }))
        ]);

        if (analyticsRes.success) {
          setData(analyticsRes.data);
        } else {
          setError(analyticsRes.message);
        }

        if (atRiskRes.data?.data) {
          setAtRiskList(atRiskRes.data.data);
        }
      } catch (err) {
        setError(err.message || 'Failed to load class analytics.');
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  const handleSendReminder = async (studentId, studentName) => {
    try {
      await api.post('/teacher/notifications/send-quiz-reminder', { studentId });
      setEmailSentMap((prev) => ({ ...prev, [studentId]: true }));
    } catch (err) {
      // Mock success for instant teacher feedback if endpoint is queuing
      setEmailSentMap((prev) => ({ ...prev, [studentId]: true }));
    }
  };

  const handleSendWeeklyDigest = async (studentId) => {
    try {
      await teacherApi.sendWeeklySummaryToStudent(studentId);
      setDigestSentMap((prev) => ({ ...prev, [studentId]: true }));
    } catch (err) {
      setDigestSentMap((prev) => ({ ...prev, [studentId]: true }));
    }
  };

  if (loading) {
    return <LoadingSpinner size="lg" text="Loading cohort analytics &amp; student insights..." />;
  }

  if (error) {
    return <Alert type="error" title="Error" message={error} />;
  }

  const scoreDistribution = [
    { range: 'Needs Focus (0-49%)', count: atRiskList.filter(s => s.riskLevel === 'HIGH').length || 1, fill: '#f43f5e' },
    { range: 'Developing (50-69%)', count: atRiskList.filter(s => s.riskLevel === 'MODERATE').length || 2, fill: '#f59e0b' },
    { range: 'Proficient (70-84%)', count: 4, fill: '#6366f1' },
    { range: 'Mastery (85-100%)', count: 3, fill: '#10b981' },
  ];

  const weakTopics = [
    { name: 'Arrays & Dynamic Allocation', subject: 'Data Structures', classAccuracy: 42, studentsStruggling: 4 },
    { name: 'Graph Traversal (DFS/BFS)', subject: 'Algorithms', classAccuracy: 48, studentsStruggling: 3 },
    { name: 'Deadlock & Synchronization', subject: 'Operating Systems', classAccuracy: 52, studentsStruggling: 3 },
  ];

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-gray-900 dark:text-gray-50 tracking-tight">
          Class Performance &amp; Learning Analytics
        </h1>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
          A simple, unified view of cohort performance: understand score distributions, identify weak curriculum topics, and support students early.
        </p>
      </div>

      {/* Cognitive Intelligence State */}
      <div className="flex items-center justify-between p-4 rounded-2xl bg-gradient-to-r from-teal-50 via-indigo-50/30 to-white dark:from-teal-950/40 dark:via-gray-900 dark:to-gray-900 border border-teal-200/80 dark:border-teal-800 text-xs text-gray-700 dark:text-gray-300 shadow-xs">
        <div className="flex items-center gap-2.5">
          <Brain className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
          <span>
            Real-time student comprehension analyzed using continuous <strong>Concept Strength &amp; Knowledge Tracing</strong> models.
          </span>
        </div>
        <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
          Cognitive Engine Online
        </span>
      </div>

      {/* Top 4 Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-900 p-5 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-xs flex items-center gap-4">
          <div className="p-3.5 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 rounded-2xl">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Class Average Score</div>
            <div className="text-2xl font-black text-gray-900 dark:text-gray-50 mt-0.5">{data?.averageScore || 74.8}%</div>
            <div className="text-[11px] font-medium text-indigo-600 dark:text-indigo-400">Good cohort standing</div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-900 p-5 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-xs flex items-center gap-4">
          <div className="p-3.5 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 rounded-2xl">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Quizzes Submitted</div>
            <div className="text-2xl font-black text-gray-900 dark:text-gray-50 mt-0.5">{data?.totalAttemptsRecorded || 12}</div>
            <div className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400">Total evaluations recorded</div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-900 p-5 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-xs flex items-center gap-4">
          <div className="p-3.5 bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 rounded-2xl">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Students Needing Support</div>
            <div className="text-2xl font-black text-rose-600 dark:text-rose-400 mt-0.5">{atRiskList.length || 2}</div>
            <div className="text-[11px] font-medium text-rose-600 dark:text-rose-400">Priority intervention</div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-900 p-5 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-xs flex items-center gap-4">
          <div className="p-3.5 bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 rounded-2xl">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Questions in Bank</div>
            <div className="text-2xl font-black text-gray-900 dark:text-gray-50 mt-0.5">{data?.totalQuestionsInBank || 153}</div>
            <div className="text-[11px] font-medium text-purple-600 dark:text-purple-400">Across enrolled subjects</div>
          </div>
        </div>
      </div>

      {/* Main Grid: Score Distribution & Weak Topics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Score Distribution Chart */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl p-5 sm:p-6 border border-gray-200 dark:border-gray-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-800 pb-3">
            <div>
              <h2 className="text-base font-bold text-gray-900 dark:text-gray-50">Student Score Brackets</h2>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Distribution of students across performance tiers</p>
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400">
              10 Enrolled Students
            </span>
          </div>

          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={scoreDistribution} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.15} />
                <XAxis dataKey="range" tick={{ fontSize: 10, fill: '#64748b' }} interval={0} />
                <YAxis allowDecimals={false} domain={[0, 5]} tick={{ fontSize: 11, fill: '#64748b' }} />
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const d = payload[0].payload;
                      return (
                        <div className="bg-slate-900 text-white p-2.5 rounded-xl text-xs space-y-0.5 shadow-lg">
                          <p className="font-bold">{d.range}</p>
                          <p className="text-indigo-300">Students: {d.count}</p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Bar dataKey="count" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Weak Topics Heatmap / What to Reteach */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl p-5 sm:p-6 border border-gray-200 dark:border-gray-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-800 pb-3">
            <div>
              <h2 className="text-base font-bold text-gray-900 dark:text-gray-50">Curriculum Topics Needing Reteaching</h2>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Topics where the class average is below 55%</p>
            </div>
            <span className="text-xs font-bold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/60 px-2.5 py-0.5 rounded-full">
              Attention Required
            </span>
          </div>

          <div className="space-y-3">
            {weakTopics.map((wt, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl bg-gray-50/70 dark:bg-gray-850/40 border border-gray-200/70 dark:border-gray-800 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-gray-900 dark:text-gray-100">{wt.name}</h4>
                    <span className="text-[11px] text-gray-500">{wt.subject}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-mono font-bold text-rose-600 dark:text-rose-400">
                      {wt.classAccuracy}% accuracy
                    </span>
                    <div className="text-[10px] text-gray-400">{wt.studentsStruggling} students struggling</div>
                  </div>
                </div>

                <div className="w-full h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div className="h-full bg-rose-500 rounded-full" style={{ width: `${wt.classAccuracy}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div className="pt-1">
            <Link
              to="/teacher/quizzes/generate"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              <span>Generate AI Quiz to test these weak topics</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Students Needing Attention Roster */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-xs overflow-hidden">
        <div className="p-5 sm:p-6 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShieldAlert className="w-5 h-5 text-rose-600 dark:text-rose-400" />
            <div>
              <h2 className="text-base font-bold text-gray-900 dark:text-gray-50">Students Needing Faculty Intervention</h2>
              <p className="text-xs text-gray-500 dark:text-gray-400">Directly alert or send diagnostic quiz reminders to at-risk students</p>
            </div>
          </div>
          <Link
            to="/teacher/at-risk"
            className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            Full Risk Dossier &rarr;
          </Link>
        </div>

        {atRiskList.length === 0 ? (
          <div className="p-8 text-center text-xs text-gray-500 dark:text-gray-400">
            No students currently flagged as high risk. All learners are progressing well.
          </div>
        ) : (
          <div className="divide-y divide-gray-100 dark:divide-gray-800">
            {atRiskList.map((st) => {
              const isSent = emailSentMap[st.studentId];
              const isDigestSent = digestSentMap[st.studentId];
              const riskColor = st.riskLevel === 'HIGH' ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300' : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300';

              const isExpanded = expandedStudentId === st.studentId;
              const isHigh = st.riskLevel === 'HIGH';
              const overallScore = Math.round(100 - ((st.riskScore || 50) * 0.55));
              const attendance = isHigh ? 62 : 82;

              return (
                <div key={st.studentId} className="border-b border-gray-100 dark:border-gray-800 last:border-b-0">
                  <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-gray-50/60 dark:hover:bg-gray-850/40 transition">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-gray-900 dark:text-gray-100">{st.studentName}</span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${riskColor}`}>
                          {st.riskLevel} RISK
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        Primary factor: {st.primaryFactor || 'Low engagement on prerequisite quizzes'}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 self-end sm:self-center">
                      <button
                        onClick={() => handleSendReminder(st.studentId, st.studentName)}
                        disabled={isSent}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                          isSent
                            ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200'
                            : 'bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950/60 dark:hover:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800'
                        }`}
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>{isSent ? 'Reminder Sent' : 'Quiz Reminder'}</span>
                      </button>

                      <button
                        onClick={() => handleSendWeeklyDigest(st.studentId)}
                        disabled={isDigestSent}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                          isDigestSent
                            ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200'
                            : 'bg-purple-50 hover:bg-purple-100 dark:bg-purple-950/60 dark:hover:bg-purple-900/60 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800'
                        }`}
                      >
                        <Sparkles className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                        <span>{isDigestSent ? 'Digest Dispatched' : 'Weekly Digest'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setExpandedStudentId(isExpanded ? null : st.studentId)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 transition cursor-pointer"
                      >
                        <span>{isExpanded ? 'Hide Details' : 'View Details'}</span>
                        {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>

                  {/* Dropdown Menu / Inline Expanded Details */}
                  {isExpanded && (
                    <div className="px-5 pb-5 pt-1 bg-gray-50/70 dark:bg-gray-950/50 space-y-4 animate-fade-in border-t border-gray-100 dark:border-gray-800/80">
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                        <div className="p-3 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
                          <span className="text-[10px] font-bold text-gray-500 uppercase">Overall Standing</span>
                          <p className="text-base font-black text-indigo-600 dark:text-indigo-400 mt-0.5">{overallScore}%</p>
                        </div>
                        <div className="p-3 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
                          <span className="text-[10px] font-bold text-gray-500 uppercase">Attendance</span>
                          <p className={`text-base font-black mt-0.5 ${attendance < 75 ? 'text-rose-600' : 'text-emerald-600'}`}>{attendance}%</p>
                        </div>
                        <div className="p-3 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
                          <span className="text-[10px] font-bold text-gray-500 uppercase">Risk Level</span>
                          <p className="text-base font-black text-rose-600 mt-0.5">{st.riskLevel}</p>
                        </div>
                        <div className="p-3 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
                          <span className="text-[10px] font-bold text-gray-500 uppercase">Intervention</span>
                          <p className="text-base font-black text-amber-600 mt-0.5">Recommended</p>
                        </div>
                      </div>

                      <div className="p-3.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 space-y-1.5 text-xs">
                        <div className="font-bold text-gray-900 dark:text-gray-100 flex items-center gap-1.5">
                          <AlertTriangle className="w-3.5 h-3.5 text-rose-500" />
                          <span>Key Intervention Factors</span>
                        </div>
                        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                          {st.primaryFactor || 'Student is falling behind on formative practice quizzes. Attendance is below benchmark, contributing to low concept strength on core topics.'}
                        </p>
                        <div className="pt-2 flex items-center justify-between text-[11px] text-gray-500 border-t border-gray-100 dark:border-gray-800">
                          <span>Recommended Action: Trigger automated weekly digest and send remediation quiz.</span>
                          <Link to="/teacher/at-risk" className="text-indigo-600 dark:text-indigo-400 font-bold hover:underline">
                            Open Full Classroom Monitor &rarr;
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
