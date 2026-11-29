import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { teacherApi, notificationApi } from '../api/client';
import { StatCard } from '../components/StatCard';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { Alert } from '../components/Alert';
import {
  Users,
  BookOpen,
  HelpCircle,
  TrendingUp,
  Layers,
  Sparkles,
  ShieldAlert,
  ArrowRight,
  UploadCloud,
  CheckCircle2,
  Brain,
  Cpu,
  Activity,
  Info,
  Mail,
  Award,
  AlertTriangle,
  FileCheck,
  Target,
  ChevronDown,
  ChevronUp,
  Bell,
  Presentation
} from 'lucide-react';
import { Card, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';

export const TeacherDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expandedRemedyIndex, setExpandedRemedyIndex] = useState(null);
  const [showAktGuide, setShowAktGuide] = useState(false);
  const [liveAlerts, setLiveAlerts] = useState([]);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        setLoading(true);
        const [dashRes, notifRes] = await Promise.allSettled([
          teacherApi.getDashboard(),
          notificationApi.getFacultyNotifications()
        ]);

        if (dashRes.status === 'fulfilled' && dashRes.value.success) {
          setData(dashRes.value.data);
        } else if (dashRes.status === 'fulfilled') {
          setError(dashRes.value.message);
        }

        if (notifRes.status === 'fulfilled' && Array.isArray(notifRes.value)) {
          setLiveAlerts(notifRes.value);
        }
      } catch (err) {
        setError(err.message || 'Failed to load teacher analytics.');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) {
    return <LoadingSpinner size="lg" text="Loading faculty metrics..." />;
  }

  if (error) {
    return (
      <div className="p-8">
        <Alert type="error" title="Dashboard Error" message={error} />
      </div>
    );
  }

  const remedialItems = data?.remedialActionItems || [];
  const atRiskCount = data?.atRiskCount || 0;

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* 1. WELCOME HEADER */}
      <div className="bg-gradient-to-r from-teal-700 via-emerald-700 to-teal-900 dark:from-gray-900 dark:via-gray-900 dark:to-teal-950/70 text-white rounded-3xl p-8 sm:p-10 shadow-lg border border-teal-200/20 dark:border-gray-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
        {/* Ambient glow */}
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-80 h-80 bg-white/10 dark:bg-teal-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="space-y-2.5 relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white/15 dark:bg-teal-500/20 text-white dark:text-teal-200 border border-white/20 dark:border-teal-500/30 shadow-xs">
            Faculty Instructor Portal &amp; Academic Cohorts
          </div>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
            Welcome, {data?.teacherName}!
          </h1>
          <p className="text-teal-100 dark:text-gray-300 text-sm max-w-xl leading-relaxed">
            Monitor class performance, assign formative assessments, inspect curriculum bottlenecks, and review student exam papers with AI diagnostics.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5 relative z-10">
          <Link to="/teacher/presentation">
            <Button variant="accent" size="sm" icon={FileCheck}>
              Exam Evaluation Demo
            </Button>
          </Link>
          <Link to="/teacher/exam-papers">
            <Button variant="primary" size="sm" icon={Award}>
              Exam Papers &amp; Gradebook
            </Button>
          </Link>
          <Link to="/teacher/quizzes/ai-generate">
            <Button variant="teal" size="sm" icon={Sparkles}>
              AI Quiz Generator
            </Button>
          </Link>
          <Link to="/teacher/at-risk">
            <Button variant="secondary" size="sm" icon={ShieldAlert}>
              At-Risk Monitor
            </Button>
          </Link>
        </div>
      </div>

      {/* LIVE REAL-TIME FACULTY NOTIFICATION FEED */}
      {liveAlerts && liveAlerts.length > 0 && (
        <div className="bg-amber-500/10 dark:bg-amber-950/20 border border-amber-500/30 rounded-2xl p-4 flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0 mt-0.5">
              <Bell className="w-5 h-5 animate-bounce" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                  Real-Time Faculty Alert
                </span>
                <span className="text-[10px] bg-amber-500/20 text-amber-800 dark:text-amber-200 px-2 py-0.5 rounded-full font-semibold">
                  Live WebSocket
                </span>
              </div>
              <p className="text-sm font-semibold text-gray-900 dark:text-gray-100 mt-0.5">
                {liveAlerts[0]?.title}
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5">
                {liveAlerts[0]?.message}
              </p>
            </div>
          </div>
          <Link to="/teacher/at-risk">
            <Button variant="outline" size="xs">
              Review Student
            </Button>
          </Link>
        </div>
      )}

      {/* 2. CORE METRICS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          title="Assigned Students"
          value={data?.totalStudentsCount || 0}
          subtitle="Enrolled in active cohorts"
          icon={Users}
          color="blue"
        />
        <StatCard
          title="Managed Classes"
          value={data?.classesCount || 0}
          subtitle="Assigned teaching sections"
          icon={Layers}
          color="teal"
        />
        <StatCard
          title="Question Bank"
          value={data?.questionsInBankCount || 0}
          subtitle="Ready for quizzes &amp; exams"
          icon={HelpCircle}
          color="indigo"
        />
        <StatCard
          title="Class Average"
          value={`${data?.classAverageScore || 0}%`}
          subtitle="Across recent evaluations"
          icon={TrendingUp}
          color="emerald"
        />
      </div>

      {/* 3. RECOMMENDED REMEDIAL ACTIONS */}
      <div className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-gray-900 border border-teal-200/80 dark:border-teal-900/40 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 dark:border-gray-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-gray-900 dark:text-gray-50 flex items-center gap-2">
                <span>Recommended Remedial Actions (Targeted Quizzes)</span>
                {atRiskCount > 0 && (
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-rose-100 dark:bg-rose-950/80 text-rose-700 dark:text-rose-300">
                    {atRiskCount} Student{atRiskCount === 1 ? '' : 's'} Needing Support
                  </span>
                )}
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Concepts where multiple students struggle. Generate and assign targeted review quizzes in 1 click.
              </p>
            </div>
          </div>

          <Link to="/teacher/at-risk">
            <Button variant="secondary" size="sm" icon={ShieldAlert}>
              View Student Monitor &rarr;
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {remedialItems.map((item, idx) => {
            const isRemedyOpen = expandedRemedyIndex === idx;
            return (
              <div
                key={idx}
                className="p-4 rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950/50 flex flex-col justify-between space-y-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-gray-900 dark:text-gray-50 flex items-center gap-1.5">
                      <Target className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                      {item.topic}
                    </span>
                    <Badge variant={item.severity === 'HIGH' ? 'danger' : 'warning'} size="sm">
                      {item.severity} Priority
                    </Badge>
                  </div>

                  {/* Progressive Disclosure Toggle */}
                  <button
                    type="button"
                    onClick={() => setExpandedRemedyIndex(isRemedyOpen ? null : idx)}
                    className="text-[11px] font-bold text-teal-700 dark:text-teal-300 hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <span>{isRemedyOpen ? 'Hide struggle diagnosis' : 'Why students struggle'}</span>
                    {isRemedyOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>

                  {isRemedyOpen && (
                    <div className="space-y-1.5 animate-fade-in pt-1">
                      <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
                        {item.issue}
                      </p>
                      <div className="text-[11px] text-teal-700 dark:text-teal-300 font-medium bg-teal-50 dark:bg-teal-950/40 p-2.5 rounded-xl border border-teal-100 dark:border-teal-900/30">
                        <strong>Remedy:</strong> {item.remedy}
                      </div>
                    </div>
                  )}
                </div>

                <div className="pt-2 border-t border-gray-100 dark:border-gray-800">
                  <Link to={item.actionUrl || '/teacher/quizzes/ai-generate'}>
                    <Button variant="outline" size="sm" className="w-full justify-between">
                      <span>Generate Remedial Quiz</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Button>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. ACTIVE KNOWLEDGE TRACING STATUS */}
      {data?.knowledgeTracingModel && (
        <div className="bg-white/95 dark:bg-gray-900 backdrop-blur-xl rounded-3xl p-5 sm:p-6 border border-teal-200/60 dark:border-teal-900/40 shadow-sm relative overflow-hidden space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-2xl bg-teal-50 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400">
                <Brain className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-sm sm:text-base font-bold text-gray-900 dark:text-gray-50">
                    Active Cognitive Model: {data.knowledgeTracingModel.displayName || 'Attentive Knowledge Tracing (AKT)'}
                  </h3>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Online
                  </span>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                  Continuous Concept Tracking &amp; Memory Retention Assessment
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowAktGuide(!showAktGuide)}
              className="text-xs font-bold text-teal-700 dark:text-teal-300 hover:underline flex items-center gap-1 cursor-pointer self-start sm:self-auto"
            >
              <span>{showAktGuide ? 'Hide model details' : 'How AKT works'}</span>
              {showAktGuide ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          </div>

          {showAktGuide && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 text-xs pt-3 border-t border-gray-100 dark:border-gray-800 animate-fade-in">
              <div className="p-3.5 rounded-2xl bg-gray-50 dark:bg-gray-950/60 border border-gray-100 dark:border-gray-800">
                <span className="font-bold text-gray-900 dark:text-gray-100 block mb-1">Predictions</span>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-[11px]">
                  Estimates true concept mastery probability (0–100%) from response sequences over time.
                </p>
              </div>
              <div className="p-3.5 rounded-2xl bg-gray-50 dark:bg-gray-950/60 border border-gray-100 dark:border-gray-800">
                <span className="font-bold text-gray-900 dark:text-gray-100 block mb-1">Learning Gaps</span>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-[11px]">
                  Concepts below 50% mastery flag prerequisites and targeted formative practice.
                </p>
              </div>
              <div className="p-3.5 rounded-2xl bg-gray-50 dark:bg-gray-950/60 border border-gray-100 dark:border-gray-800">
                <span className="font-bold text-gray-900 dark:text-gray-100 block mb-1">Targeted Remediation</span>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-[11px]">
                  Generates 1-click quizzes and study passages based on detected student bottlenecks.
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 5. CLASSES & ACTIVITY OVERVIEW */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Managed Cohorts */}
        <Card>
          <CardHeader
            title="Assigned Cohorts &amp; Classes"
            subtitle="Sections linked to your faculty account"
            action={
              <Link to="/teacher/analytics">
                <span className="text-xs font-semibold text-teal-600 dark:text-teal-400 hover:underline">
                  View Analytics &rarr;
                </span>
              </Link>
            }
          />

          <div className="space-y-3">
            {data?.managedClasses?.length > 0 ? (
              data.managedClasses.map((cls, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950/60 flex items-center justify-between hover:bg-gray-100 dark:hover:bg-gray-800/60 transition-colors"
                >
                  <div>
                    <h4 className="text-sm font-bold text-gray-900 dark:text-gray-50">{cls.name}</h4>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5">{cls.studentCount} enrolled students</p>
                  </div>
                  <Link to="/teacher/at-risk">
                    <Button variant="secondary" size="sm">
                      Students
                    </Button>
                  </Link>
                </div>
              ))
            ) : (
              <p className="text-xs text-gray-500 dark:text-gray-400 py-4 text-center">No assigned classes found.</p>
            )}
          </div>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader
            title="Recent Student Activity"
            subtitle="Live classroom test completions"
          />

          <div className="space-y-3">
            {data?.recentActivities?.length > 0 ? (
              data.recentActivities.slice(0, 3).map((act, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950/60 flex items-start gap-3"
                >
                  <div className="p-2 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 rounded-xl mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs font-semibold text-gray-900 dark:text-gray-50 truncate">{act.title}</h4>
                    <p className="text-xs text-gray-600 dark:text-gray-300 mt-0.5 line-clamp-1">{act.description}</p>
                    <span className="text-[10px] text-gray-500 dark:text-gray-400 mt-1 block">{act.timestamp}</span>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-xs text-gray-500 dark:text-gray-400 py-4 text-center">No student activity logged in the past 24 hours.</p>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};
