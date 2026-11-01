import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { teacherApi } from '../api/client';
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
  Target
} from 'lucide-react';
import { Card, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';

export const TeacherDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        setLoading(true);
        const res = await teacherApi.getDashboard();
        if (res.success) {
          setData(res.data);
        } else {
          setError(res.message);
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

      {/* 2.5 QUICK SCAN & GRADEBOOK ACTION BANNER */}
      <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-r from-teal-50 via-emerald-50/50 to-white dark:from-teal-950/30 dark:via-gray-900 dark:to-gray-900 border border-teal-200 dark:border-teal-900/60 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-teal-600 text-white shadow-xs">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-base font-bold text-gray-900 dark:text-gray-50 flex items-center gap-2">
              <span>Student Paper Scanner &amp; Class Gradebook</span>
              <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-teal-100 dark:bg-teal-900 text-teal-800 dark:text-teal-200">
                New
              </span>
            </h3>
            <p className="text-xs text-gray-600 dark:text-gray-400">
              Search any student by name or roll number to snap &amp; upload their written exam sheet, or manage the whole-class gradebook.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0 w-full sm:w-auto">
          <Link
            to="/teacher/exam-papers?tab=papers"
            className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl text-xs font-bold bg-teal-600 hover:bg-teal-700 text-white shadow-xs transition flex items-center justify-center gap-1.5"
          >
            <span>📷 Scan Student Paper</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            to="/teacher/exam-papers?tab=gradebook"
            className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl text-xs font-bold bg-white dark:bg-gray-800 text-teal-800 dark:text-teal-200 border border-teal-200 dark:border-teal-800 hover:bg-teal-50 transition flex items-center justify-center gap-1.5 shadow-xs"
          >
            <span>Open Class Gradebook</span>
          </Link>
        </div>
      </div>

      {/* 3. REMEDIAL INTERVENTIONS & AT-RISK MONITOR HUB */}
      <div className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-gray-900 border border-teal-200/80 dark:border-teal-900/40 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 dark:border-gray-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-gray-900 dark:text-gray-50 flex items-center gap-2">
                <span>Faculty Remedial Intervention Queue</span>
                {atRiskCount > 0 && (
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-rose-100 dark:bg-rose-950/80 text-rose-700 dark:text-rose-300">
                    {atRiskCount} Student{atRiskCount === 1 ? '' : 's'} At-Risk
                  </span>
                )}
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Identified curriculum bottlenecks and suggested teacher interventions based on AKT state and quiz accuracy.
              </p>
            </div>
          </div>

          <Link to="/teacher/at-risk">
            <Button variant="secondary" size="sm" icon={ShieldAlert}>
              Inspect At-Risk Students &rarr;
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {remedialItems.map((item, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950/50 flex flex-col justify-between space-y-3"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-gray-900 dark:text-gray-50 flex items-center gap-1.5">
                    <Target className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                    {item.topic}
                  </span>
                  <Badge variant={item.severity === 'HIGH' ? 'danger' : 'warning'} size="sm">
                    {item.severity} Priority
                  </Badge>
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
                  {item.issue}
                </p>
                <div className="text-[11px] text-teal-700 dark:text-teal-300 font-medium bg-teal-50 dark:bg-teal-950/40 p-2 rounded-xl border border-teal-100 dark:border-teal-900/30">
                  <strong>Recommended Remedy:</strong> {item.remedy}
                </div>
              </div>

              <div className="pt-2 border-t border-gray-100 dark:border-gray-800">
                <Link to={item.actionUrl || '/teacher/quizzes/ai-generate'}>
                  <Button variant="outline" size="sm" className="w-full justify-between">
                    <span>{item.actionLabel || 'Take Remedial Action'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. ACTIVE KNOWLEDGE TRACING STATUS */}
      {data?.knowledgeTracingModel && (
        <div className="bg-white/95 dark:bg-gray-900 backdrop-blur-xl rounded-3xl p-6 sm:p-7 border border-teal-200/60 dark:border-teal-900/40 shadow-sm relative overflow-hidden">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 border-b border-gray-100 dark:border-gray-800 pb-4 mb-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-2xl bg-teal-50 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400">
                <Brain className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-base font-bold text-gray-900 dark:text-gray-50">
                    Active Cognitive Learning Model: {data.knowledgeTracingModel.displayName || 'Attentive Knowledge Tracing (AKT)'}
                  </h3>
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                    data.knowledgeTracingModel.status === 'ACTIVE'
                      ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                      : 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                  }`}>
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Neural Knowledge Tracing Engine Online</span>
                  </span>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                  {data.knowledgeTracingModel.architecture || 'Context-Aware Attention with Monotonic Temporal Distance Decay'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
              <span className="font-semibold text-gray-700 dark:text-gray-300">Calibration:</span>
              <span className="px-2 py-0.5 rounded-md bg-gray-100 dark:bg-gray-800 font-mono text-[11px] text-gray-700 dark:text-gray-300">
                Multi-Model Ensemble Active
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="p-3.5 rounded-2xl bg-gray-50 dark:bg-gray-950/60 border border-gray-100 dark:border-gray-800">
              <span className="font-bold text-gray-900 dark:text-gray-100 block mb-1">What Predictions Represent</span>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Calculates the exact probability (0% to 100%) that a student has mastered each topic by observing their sequence of quiz responses over time rather than simple raw test averages.
              </p>
            </div>
            <div className="p-3.5 rounded-2xl bg-gray-50 dark:bg-gray-950/60 border border-gray-100 dark:border-gray-800">
              <span className="font-bold text-gray-900 dark:text-gray-100 block mb-1">Student Trends &amp; Learning Gaps</span>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Topics below 50% mastery are flagged as learning gaps. The system guides students through prerequisite topics before testing them on complex algorithms.
              </p>
            </div>
            <div className="p-3.5 rounded-2xl bg-gray-50 dark:bg-gray-950/60 border border-gray-100 dark:border-gray-800">
              <span className="font-bold text-gray-900 dark:text-gray-100 block mb-1">How Recommendations Are Generated</span>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Formative quizzes, study guides, and lecture passages are recommended dynamically by synthesizing AKT cognitive state, curriculum dependencies, and ML risk scores.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* 5. QUICK WORKFLOW NAVIGATION BAR */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        <Link to="/teacher/exam-papers" className="block">
          <div className="p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:border-teal-400 transition-all group shadow-xs">
            <div className="flex items-center justify-between mb-2">
              <div className="p-2 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400">
                <Award className="w-5 h-5" />
              </div>
              <ArrowRight className="w-4 h-4 text-gray-400 group-hover:translate-x-1 transition-transform" />
            </div>
            <h4 className="text-sm font-bold text-gray-900 dark:text-gray-50">Evaluated Papers</h4>
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5">Upload &amp; AI Diagnose</p>
          </div>
        </Link>

        <Link to="/teacher/questions" className="block">
          <div className="p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:border-teal-400 transition-all group shadow-xs">
            <div className="flex items-center justify-between mb-2">
              <div className="p-2 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400">
                <HelpCircle className="w-5 h-5" />
              </div>
              <ArrowRight className="w-4 h-4 text-gray-400 group-hover:translate-x-1 transition-transform" />
            </div>
            <h4 className="text-sm font-bold text-gray-900 dark:text-gray-50">Question Bank</h4>
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5">Author &amp; weight questions</p>
          </div>
        </Link>

        <Link to="/teacher/quizzes" className="block">
          <div className="p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:border-teal-400 transition-all group shadow-xs">
            <div className="flex items-center justify-between mb-2">
              <div className="p-2 rounded-xl bg-teal-50 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400">
                <BookOpen className="w-5 h-5" />
              </div>
              <ArrowRight className="w-4 h-4 text-gray-400 group-hover:translate-x-1 transition-transform" />
            </div>
            <h4 className="text-sm font-bold text-gray-900 dark:text-gray-50">Quizzes &amp; Tests</h4>
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5">Publish &amp; assign evaluations</p>
          </div>
        </Link>

        <Link to="/teacher/import" className="block">
          <div className="p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:border-teal-400 transition-all group shadow-xs">
            <div className="flex items-center justify-between mb-2">
              <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
                <UploadCloud className="w-5 h-5" />
              </div>
              <ArrowRight className="w-4 h-4 text-gray-400 group-hover:translate-x-1 transition-transform" />
            </div>
            <h4 className="text-sm font-bold text-gray-900 dark:text-gray-50">CSV Data Import</h4>
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5">Bulk upload marks &amp; attendance</p>
          </div>
        </Link>

        <Link to="/teacher/at-risk" className="block">
          <div className="p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:border-teal-400 transition-all group shadow-xs">
            <div className="flex items-center justify-between mb-2">
              <div className="p-2 rounded-xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <ArrowRight className="w-4 h-4 text-gray-400 group-hover:translate-x-1 transition-transform" />
            </div>
            <h4 className="text-sm font-bold text-gray-900 dark:text-gray-50">At-Risk Early Warning</h4>
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5">Machine learning intervention</p>
          </div>
        </Link>
      </div>

      {/* 6. CLASSES & ACTIVITY GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Managed Cohorts */}
        <Card>
          <CardHeader
            title="Assigned Cohorts &amp; Classes"
            subtitle="Sections linked to your faculty account"
            action={
              <Link to="/teacher/analytics">
                <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">
                  Full Analytics &rarr;
                </span>
              </Link>
            }
          />

          <div className="space-y-3">
            {data?.managedClasses?.length > 0 ? (
              data.managedClasses.map((cls, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950/60 flex items-center justify-between hover:bg-gray-100 dark:hover:bg-gray-800/60 transition-colors"
                >
                  <div>
                    <h4 className="text-sm font-bold text-gray-900 dark:text-gray-50">{cls.name}</h4>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5">{cls.studentCount} enrolled students</p>
                  </div>
                  <Link to="/teacher/analytics">
                    <Button variant="secondary" size="sm">
                      Inspect Cohort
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
            subtitle="Live student assessment telemetry"
          />

          <div className="space-y-3">
            {data?.recentActivities?.length > 0 ? (
              data.recentActivities.map((act, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950/60 flex items-start gap-3"
                >
                  <div className="p-2 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 rounded-xl mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 dark:text-gray-50">{act.title}</h4>
                    <p className="text-xs text-gray-600 dark:text-gray-300 mt-0.5">{act.description}</p>
                    <span className="text-[11px] text-gray-500 dark:text-gray-400 mt-1 block">{act.timestamp}</span>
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
