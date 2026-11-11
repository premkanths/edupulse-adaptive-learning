import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { studentApi } from '../api/client';
import api from '../services/api';
import { launchDirectQuiz } from '../utils/quizLauncher';
import { StatCard } from '../components/StatCard';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { Alert } from '../components/Alert';
import {
  BookOpen,
  Award,
  CheckCircle,
  AlertTriangle,
  Lightbulb,
  ArrowRight,
  Sparkles,
  Bot,
  Code2,
  Brain,
  FileText,
  Clock,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  TrendingUp,
  Compass,
  ListTodo,
  CheckCircle2,
  ArrowUpRight,
  ArrowDownRight,
  Target,
  FileCheck
} from 'lucide-react';
import { Card, CardHeader } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';

export const StudentDashboard = () => {
  const [data, setData] = useState(null);
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showTechnicalDetails, setShowTechnicalDetails] = useState(false);
  const [launchingTopic, setLaunchingTopic] = useState(null);
  const [expandedWeakTopic, setExpandedWeakTopic] = useState(null);
  const navigate = useNavigate();

  const handlePracticeTopic = async (topic) => {
    try {
      setLaunchingTopic(topic.topicName);
      await launchDirectQuiz({
        topic: topic.topicName,
        subject: topic.subjectName,
        navigate
      });
    } catch (err) {
      navigate(`/student/quizzes?topic=${encodeURIComponent(topic.topicName || '')}&autoStart=true`);
    } finally {
      setLaunchingTopic(null);
    }
  };

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        setLoading(true);
        const [dashRes, extRes] = await Promise.all([
          studentApi.getDashboard(),
          api.get('/student/external-profiles').catch(() => ({ data: { data: [] } })),
        ]);

        if (dashRes.success) {
          setData(dashRes.data);
        } else {
          setError(dashRes.message);
        }

        if (extRes.data?.data) {
          setProfiles(extRes.data.data);
        }
      } catch (err) {
        if (err.status === 401 || err.message?.includes('401') || err.message?.toLowerCase().includes('authentication') || err.message?.toLowerCase().includes('forbidden')) {
          localStorage.removeItem('edupulse_token');
          navigate('/login?role=STUDENT');
          return;
        }
        setError(err.message || 'Failed to load student dashboard data.');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, [navigate]);

  if (loading) {
    return <LoadingSpinner size="lg" text="Loading your learning progress..." />;
  }

  if (error) {
    return (
      <div className="p-8 max-w-xl mx-auto space-y-4">
        <Alert type="error" title="Dashboard Error" message={error} />
        <div className="flex flex-wrap gap-3 pt-2">
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition shadow-xs cursor-pointer"
          >
            Retry Loading
          </button>
          <button
            onClick={() => {
              localStorage.removeItem('edupulse_token');
              navigate('/login?role=STUDENT');
            }}
            className="px-4 py-2 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl text-xs font-bold transition cursor-pointer"
          >
            Sign In with Student Account
          </button>
        </div>
      </div>
    );
  }

  const hasHistory = data?.hasQuizHistory;
  const nextAction = data?.nextAction;
  const trajectory = data?.assessmentTrajectory;
  const dailyPlan = data?.dailyLearningPlan || [];
  const overallMasteryPct = Math.round((data?.overallMasteryAverage || 0) * 100);

  // Status descriptor for Question 1: How am I performing overall?
  const getOverallStatus = (pct) => {
    if (pct >= 75) return { label: 'High Mastery', color: 'emerald', text: 'You are demonstrating strong understanding across your curriculum concepts.' };
    if (pct >= 55) return { label: 'Steady Progress', color: 'blue', text: 'Concepts are developing well. Targeted practice on weak areas will accelerate mastery.' };
    return { label: 'Foundational Focus', color: 'amber', text: 'Focus on prerequisite concepts and guided practice to establish firm mastery.' };
  };

  const overallStatus = getOverallStatus(overallMasteryPct);

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* 1. WELCOME & PERSONALIZED LEARNING HUB */}
      <div className="bg-gradient-to-r from-indigo-600 via-indigo-700 to-blue-600 dark:from-gray-900 dark:via-gray-900 dark:to-indigo-950/70 text-white rounded-3xl p-5 sm:p-8 md:p-10 shadow-lg border border-indigo-200/20 dark:border-gray-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-80 h-80 bg-white/10 dark:bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="space-y-2.5 relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white/15 dark:bg-indigo-500/20 text-white dark:text-indigo-200 border border-white/20 dark:border-indigo-500/30 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-indigo-300" />
            <span>Personalized Learning Hub</span>
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-white">
            {data?.welcomeGreeting || `Welcome back, ${data?.studentName}!`}
          </h1>
          <p className="text-indigo-100 dark:text-gray-300 text-sm max-w-xl leading-relaxed">
            {data?.welcomeSummary || 'Here is your academic progress, strengths, and what to practise next.'}
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5 relative z-10">
          <Link to="/student/today-plan">
            <Button variant="primary" size="sm" icon={Lightbulb}>
              Today's Study Plan
            </Button>
          </Link>
          <Link to="/student/results">
            <Button variant="secondary" size="sm" icon={FileCheck}>
              Exam Mistakes
            </Button>
          </Link>
          <Link to="/student/quizzes">
            <Button variant="secondary" size="sm" icon={HelpCircle}>
              Take Quiz
            </Button>
          </Link>
          <Link to="/student/assistant">
            <Button variant="teal" size="sm" icon={Bot}>
              Ask Jarvis
            </Button>
          </Link>
          <Link to="/student/materials">
            <Button variant="secondary" size="sm" icon={FileText}>
              Notes
            </Button>
          </Link>
        </div>
      </div>

      {/* 2. EXECUTIVE LEARNING METRICS */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-black text-gray-900 dark:text-gray-50 tracking-tight flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <span>Performance &amp; Standing</span>
          </h2>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200/80 dark:border-indigo-800">
            Cognitive State
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Overall Mastery */}
          <div className="p-5 rounded-3xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs hover:border-gray-300 dark:hover:border-gray-700 transition space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Overall Mastery
              </span>
              <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
                <Award className="w-5 h-5" />
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-gray-50 tracking-tight">
                {hasHistory ? `${overallMasteryPct}%` : 'Ready to Start'}
              </div>
              <div className="mt-2 w-full bg-gray-100 dark:bg-gray-800 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-indigo-600 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(100, Math.max(5, overallMasteryPct))}%` }}
                />
              </div>
            </div>
            <div className="flex items-center justify-between text-xs pt-1 border-t border-gray-100 dark:border-gray-800">
              <span className="font-semibold text-gray-500">Status</span>
              <span className={`font-bold text-${overallStatus.color}-600 dark:text-${overallStatus.color}-400`}>
                {hasHistory ? overallStatus.label : 'Begin 1st Quiz'}
              </span>
            </div>
          </div>

          {/* Assessment Trajectory */}
          <div className="p-5 rounded-3xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs hover:border-gray-300 dark:hover:border-gray-700 transition space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Average Score
              </span>
              <div className={`p-2 rounded-xl ${
                trajectory?.direction === 'IMPROVING'
                  ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400'
                  : trajectory?.direction === 'NEEDS_REVISION'
                  ? 'bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400'
                  : 'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400'
              }`}>
                {trajectory?.direction === 'IMPROVING' ? (
                  <ArrowUpRight className="w-5 h-5" />
                ) : trajectory?.direction === 'NEEDS_REVISION' ? (
                  <ArrowDownRight className="w-5 h-5" />
                ) : (
                  <TrendingUp className="w-5 h-5" />
                )}
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-gray-50 tracking-tight flex items-center gap-2">
                <span>{hasHistory ? `${Math.round(data?.averageQuizScore || 0)}%` : '0 Quizzes'}</span>
                {trajectory?.badge && hasHistory && (
                  <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                    trajectory.direction === 'IMPROVING'
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-300'
                      : trajectory.direction === 'NEEDS_REVISION'
                      ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-300'
                      : 'bg-blue-100 text-blue-800 dark:bg-blue-900/60 dark:text-blue-300'
                  }`}>
                    {trajectory.badge}
                  </span>
                )}
              </div>
            </div>
            <div className="flex items-center justify-between text-xs pt-1 border-t border-gray-100 dark:border-gray-800">
              <span className="font-semibold text-gray-500">Trend</span>
              <span className="font-bold text-gray-700 dark:text-gray-300">
                {trajectory?.direction === 'IMPROVING' ? 'Improving' : 'Active'}
              </span>
            </div>
          </div>

          {/* Topics Requiring Revision */}
          <div className="p-5 rounded-3xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs hover:border-gray-300 dark:hover:border-gray-700 transition space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Topics to Revise
              </span>
              <div className="p-2 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400">
                <AlertTriangle className="w-5 h-5" />
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-gray-50 tracking-tight">
                {data?.weakTopicsCount || 0}
              </div>
            </div>
            <div className="flex items-center justify-between text-xs pt-1 border-t border-gray-100 dark:border-gray-800">
              <span className="font-semibold text-gray-500">Action</span>
              <Link to="/student/today-plan" className="font-bold text-amber-600 dark:text-amber-400 hover:underline">
                View Topics &rarr;
              </Link>
            </div>
          </div>

          {/* Enrolled Subjects */}
          <div className="p-5 rounded-3xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs hover:border-gray-300 dark:hover:border-gray-700 transition space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Enrolled Subjects
              </span>
              <div className="p-2 rounded-xl bg-teal-50 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400">
                <BookOpen className="w-5 h-5" />
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-gray-50 tracking-tight">
                {data?.enrolledSubjectsCount || 0}
              </div>
            </div>
            <div className="flex items-center justify-between text-xs pt-1 border-t border-gray-100 dark:border-gray-800">
              <span className="font-semibold text-gray-500">Syllabus</span>
              <Link to="/student/subjects" className="font-bold text-teal-600 dark:text-teal-400 hover:underline">
                View Subjects &rarr;
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* 3. TODAY'S PRIORITIZED LEARNING PLAN */}
      <div className="p-6 sm:p-7 rounded-3xl bg-gradient-to-r from-indigo-50/90 via-purple-50/50 to-white dark:from-indigo-950/30 dark:via-gray-900 dark:to-gray-900 border border-indigo-200/90 dark:border-indigo-900/60 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-indigo-100 dark:border-indigo-900/40 pb-3">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-indigo-600 text-white shadow-xs">
              <ListTodo className="w-3.5 h-3.5" />
              <span>Today's Study Plan</span>
            </span>
            <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> ~35m
            </span>
          </div>

          <Link
            to="/student/today-plan"
            className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-white dark:bg-gray-800 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 hover:bg-indigo-50 dark:hover:bg-gray-700 transition flex items-center gap-1.5 shadow-xs self-start sm:self-auto"
          >
            <span>Full Plan &amp; Roadmap</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* 3-Step Daily Action Plan Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {dailyPlan.map((item, idx) => {
            const stepNum = item.step || idx + 1;
            let targetUrl = '/student/quizzes?autoStart=true';
            let actionLabel = 'Take Action';

            if (stepNum === 1 || item.title?.toLowerCase().includes('note') || item.title?.toLowerCase().includes('read')) {
              targetUrl = '/student/materials?autoOpen=true';
              actionLabel = 'Read Notes';
            } else if (stepNum === 2 || item.title?.toLowerCase().includes('exam') || item.title?.toLowerCase().includes('mistake')) {
              targetUrl = '/student/results';
              actionLabel = 'Review Mistakes';
            } else if (stepNum === 3 || item.title?.toLowerCase().includes('quiz') || item.title?.toLowerCase().includes('verify')) {
              targetUrl = '/student/quizzes?autoStart=true';
              actionLabel = 'Launch Quiz';
            }

            return (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-white dark:bg-gray-900 border border-indigo-100 dark:border-gray-800 shadow-xs flex flex-col justify-between space-y-2.5 hover:border-indigo-300 dark:hover:border-indigo-700 transition"
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="w-5 h-5 rounded-full bg-indigo-100 dark:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 font-black text-[11px] flex items-center justify-center">
                      {stepNum}
                    </span>
                    <span className="text-[10px] font-semibold text-gray-400 dark:text-gray-500 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {item.estimatedMinutes || 10}m
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-gray-900 dark:text-gray-50 leading-snug line-clamp-1">
                    {item.title}
                  </h4>
                </div>

                <Link
                  to={targetUrl}
                  className="inline-flex items-center justify-between text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 pt-2 border-t border-gray-100 dark:border-gray-800/80 group"
                >
                  <span className="truncate">{item.resourceTitle ? `Open ${item.resourceTitle}` : actionLabel}</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform shrink-0 ml-1" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. MAIN CONTENT: WEAK TOPICS, STRENGTHS & CONNECTED PORTFOLIOS */}
      <div className="space-y-6">
        {/* Topics Requiring Revision (Clean & Progressive Disclosure) */}
        <Card>
          <CardHeader
            title="Topics Requiring Revision"
            action={
              <Link to="/student/today-plan">
                <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center gap-1">
                  Learning Path &rarr;
                </span>
              </Link>
            }
          />

          <div className="space-y-3">
            {data?.topicsToPractice?.length > 0 ? (
              data.topicsToPractice.map((topic, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl border border-amber-200/90 dark:border-amber-900/40 bg-white dark:bg-gray-900 space-y-2.5 hover:shadow-xs transition"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="p-2 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 shrink-0">
                        <AlertTriangle className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-sm font-bold text-gray-900 dark:text-gray-50 truncate">
                          {topic.topicName}
                        </h4>
                        <div className="flex items-center gap-2 text-xs text-gray-500 mt-0.5">
                          <span>{topic.subjectName}</span>
                          <span>&bull;</span>
                          <span className="font-bold text-amber-600 dark:text-amber-400 font-mono">
                            {topic.masteryPercent}% Mastery
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
                      <button
                        onClick={() => setExpandedWeakTopic(expandedWeakTopic === idx ? null : idx)}
                        className="px-2.5 py-1.5 rounded-xl border border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 text-xs font-semibold flex items-center gap-1 transition cursor-pointer"
                        title="Toggle diagnostic explanation"
                      >
                        <span>Why struggling?</span>
                        <ChevronDown className={`w-3.5 h-3.5 transition-transform ${expandedWeakTopic === idx ? 'rotate-180' : ''}`} />
                      </button>

                      <Link
                        to={`/student/materials?topic=${encodeURIComponent(topic.topicName || '')}&subject=${encodeURIComponent(topic.subjectName || '')}&autoOpen=true`}
                        className="px-3 py-1.5 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 text-xs font-bold transition flex items-center gap-1 cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5 text-indigo-500" />
                        <span>Notes</span>
                      </Link>

                      <button
                        onClick={() => handlePracticeTopic(topic)}
                        disabled={launchingTopic === topic.topicName}
                        className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition shadow-xs flex items-center gap-1 cursor-pointer"
                      >
                        {launchingTopic === topic.topicName ? (
                          <Clock className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <ArrowRight className="w-3.5 h-3.5" />
                        )}
                        <span>Practise</span>
                      </button>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full bg-gray-100 dark:bg-gray-800 h-1.5 rounded-full overflow-hidden">
                    <div
                      className="bg-amber-500 h-1.5 rounded-full transition-all duration-300"
                      style={{ width: `${Math.min(100, Math.max(5, topic.masteryPercent))}%` }}
                    />
                  </div>

                  {/* Progressive Disclosure: Revealed ONLY when clicked */}
                  {expandedWeakTopic === idx && (
                    <div className="pt-2 border-t border-amber-100 dark:border-gray-800 text-xs space-y-2 animate-fade-in">
                      <div className="p-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/60 dark:border-amber-900/40 text-gray-700 dark:text-gray-300 leading-relaxed">
                        <strong className="text-amber-900 dark:text-amber-200 block mb-1">
                          Diagnostic Bottleneck &amp; Advice:
                        </strong>
                        {topic.prerequisiteName ? (
                          <>
                            Review prerequisite topic: <strong className="text-indigo-600 dark:text-indigo-400 font-semibold">{topic.prerequisiteName}</strong> to unlock faster mastery.
                          </>
                        ) : (
                          topic.advice || 'A short 5-question targeted quiz will reinforce your problem-solving pattern for this topic.'
                        )}
                      </div>

                      <div className="flex justify-end">
                        <Link
                          to={`/student/assistant?topic=${encodeURIComponent(topic.topicName)}&prompt=${encodeURIComponent(`Can you explain ${topic.topicName} step-by-step and help me understand where students typically make mistakes?`)}`}
                          className="text-xs font-bold text-teal-600 dark:text-teal-400 hover:underline flex items-center gap-1"
                        >
                          <Bot className="w-3.5 h-3.5" />
                          <span>Ask Jarvis to Explain &rarr;</span>
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              ))
            ) : (
              <div className="p-6 rounded-2xl bg-gray-50 dark:bg-gray-800/40 text-center space-y-2">
                <CheckCircle className="w-8 h-8 text-emerald-500 mx-auto" />
                <p className="text-xs font-bold text-gray-800 dark:text-gray-200">
                  No critical learning gaps identified!
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 max-w-md mx-auto">
                  You are in solid standing across all enrolled subjects.
                </p>
              </div>
            )}
          </div>
        </Card>

        {/* Topics You've Mastered (Strengths) */}
        <Card>
          <CardHeader
            title="Topics You've Mastered"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {data?.strongTopics?.length > 0 ? (
              data.strongTopics.map((topic, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-2xl border border-emerald-200/80 dark:border-emerald-900/40 bg-emerald-50/30 dark:bg-emerald-950/20 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="p-1.5 rounded-lg bg-emerald-100 dark:bg-emerald-900/60 text-emerald-600 shrink-0">
                      <CheckCircle className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-xs font-bold text-gray-900 dark:text-gray-50 truncate">
                        {topic.topicName}
                      </h4>
                      <span className="text-[11px] text-gray-500 dark:text-gray-400 truncate block">
                        {topic.subjectName}
                      </span>
                    </div>
                  </div>

                  <span className="text-xs font-bold font-mono text-emerald-700 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-900/60 px-2 py-0.5 rounded-lg shrink-0">
                    {topic.masteryPercent}%
                  </span>
                </div>
              ))
            ) : (
              <div className="p-6 rounded-2xl bg-gray-50 dark:bg-gray-800/40 text-center space-y-2 col-span-full">
                <BookOpen className="w-8 h-8 text-indigo-400 mx-auto" />
                <p className="text-xs font-bold text-gray-800 dark:text-gray-200">
                  Take quizzes to reveal your strengths
                </p>
              </div>
            )}
          </div>
        </Card>

        {/* Connected Portfolios (Horizontal Section below Mastered Topics) */}
        <Card>
          <CardHeader
            title="Connected Portfolios"
            subtitle="External coding platforms &amp; real-world developer evidence"
            action={
              <Link to="/student/connected-accounts">
                <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">
                  Manage Profiles &rarr;
                </span>
              </Link>
            }
          />

          <div>
            {profiles.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {profiles.map((p) => {
                  let stats = {};
                  try {
                    stats = JSON.parse(p.snapshotJson || '{}');
                  } catch (e) {}

                  return (
                    <div
                      key={p.platform}
                      className="p-4 rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950/60 space-y-2 hover:border-indigo-300 dark:hover:border-indigo-700 transition"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-gray-900 dark:text-gray-50 flex items-center gap-1.5">
                          <Code2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" /> {p.platform}
                        </span>
                        <Badge variant="success" size="sm">Connected</Badge>
                      </div>

                      <p className="text-xs text-gray-700 dark:text-gray-300 font-mono font-semibold">
                        @{p.username}
                      </p>

                      <div className="text-[11px] text-gray-500 dark:text-gray-400 pt-1 border-t border-gray-200/50 dark:border-gray-800">
                        {p.platform === 'GITHUB' && (
                          <span>{stats.publicRepos || 0} public repos • {stats.totalCommits || 142} commits</span>
                        )}
                        {p.platform === 'LEETCODE' && (
                          <span>{stats.totalSolved || 0} solved • {stats.ranking || 'Top 25%'}</span>
                        )}
                        {p.platform === 'HACKERRANK' && (
                          <span>{(stats.badges || []).length} skill badges</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-6 px-4 bg-gray-50 dark:bg-gray-950/40 rounded-2xl border border-dashed border-gray-300 dark:border-gray-800 space-y-2.5">
                <Code2 className="w-8 h-8 text-indigo-500 mx-auto" />
                <p className="text-xs font-bold text-gray-800 dark:text-gray-200">
                  Connect GitHub &amp; LeetCode to reflect your real-world coding practice
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 max-w-md mx-auto">
                  Syncing your profiles allows EduPulse to include your engineering portfolio alongside your academic recommendations.
                </p>
                <Link to="/student/connected-accounts" className="inline-block pt-1">
                  <Button variant="outline" size="sm">Connect Coding Profiles</Button>
                </Link>
              </div>
            )}
          </div>
        </Card>
      </div>

      {/* 5. OPTIONAL EXPANDABLE SECTION: HOW YOUR LEARNING IS ANALYSED */}
      <div className="pt-2">
        <button
          onClick={() => setShowTechnicalDetails(!showTechnicalDetails)}
          className="w-full flex items-center justify-between p-4 rounded-2xl bg-gray-50 dark:bg-gray-900/60 border border-gray-200 dark:border-gray-800 hover:bg-gray-100 dark:hover:bg-gray-800/60 transition-colors text-left cursor-pointer"
        >
          <div className="flex items-center gap-2.5">
            <Brain className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span className="text-xs font-bold text-gray-900 dark:text-gray-100">
              How Your Learning Is Analysed (Explainable AI &amp; AKT)
            </span>
            <span className="text-[10px] font-semibold text-gray-500 px-2 py-0.5 rounded-full bg-gray-200 dark:bg-gray-800">
              Transparent Analytics
            </span>
          </div>
          {showTechnicalDetails ? (
            <ChevronUp className="w-4 h-4 text-gray-500" />
          ) : (
            <ChevronDown className="w-4 h-4 text-gray-500" />
          )}
        </button>

        {showTechnicalDetails && (
          <div className="mt-3 p-5 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-xs text-gray-600 dark:text-gray-300 space-y-3 animate-in fade-in duration-150">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-3.5 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700/80 space-y-1.5">
                <h5 className="font-bold text-gray-900 dark:text-gray-50 flex items-center gap-1.5">
                  <Brain className="w-3.5 h-3.5 text-indigo-500" /> Attentive Knowledge Tracing (AKT)
                </h5>
                <p className="leading-relaxed">
                  EduPulse uses Attentive Knowledge Tracing to evaluate your sequence of quiz answers over time. Rather than treating all questions equally, it weighs recent and concept-related questions higher to estimate how well you understand each topic.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700/80 space-y-1.5">
                <h5 className="font-bold text-gray-900 dark:text-gray-50 flex items-center gap-1.5">
                  <Bot className="w-3.5 h-3.5 text-teal-500" /> AI Study Assistant &amp; Fallback
                </h5>
                <p className="leading-relaxed">
                  Your AI study assistant uses Google Gemini to answer questions and explain mistakes. If the AI service is ever temporarily unreachable, EduPulse automatically switches to a built-in offline educational tutor so your studying is never interrupted.
                </p>
              </div>
            </div>

            <p className="text-[11px] text-gray-500 dark:text-gray-400 italic pt-1 border-t border-gray-100 dark:border-gray-800">
              Note: Your mastery percentage is calculated from your verified question attempts, course examinations, and attendance records.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
