import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  GraduationCap,
  Users,
  ShieldCheck,
  Brain,
  TrendingUp,
  Sparkles,
  ArrowRight,
  CheckCircle,
  Bot,
  Database,
  Lightbulb,
  BarChart3,
  Network,
  Mail,
  PenTool
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { ThemeToggle } from '../components/ui/ThemeToggle';

export const LandingPage = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();

  const handlePortalSelect = (role) => {
    if (isAuthenticated) {
      if (!role || user?.role === role) {
        if (user?.role === 'STUDENT') navigate('/student/dashboard');
        else if (user?.role === 'TEACHER') navigate('/teacher/dashboard');
        else if (user?.role === 'ADMIN') navigate('/admin/dashboard');
        else navigate('/login');
      } else {
        // Logged in under a different role — redirect to login for requested portal
        navigate(`/login?role=${role}`);
      }
    } else {
      navigate(`/login?role=${role || 'STUDENT'}`);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors relative overflow-hidden">
      {/* Top Header */}
      <header className="border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 sticky top-0 z-30 transition-colors shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-indigo-600 flex items-center justify-center text-white font-black text-base sm:text-lg shadow-xs shrink-0">
              E
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-black text-lg sm:text-xl text-gray-900 dark:text-gray-50 tracking-tight">
                  EduPulse
                </span>
              </div>
              <span className="hidden sm:block text-[11px] font-medium text-gray-500 dark:text-gray-400 leading-tight mt-0.5">
                Adaptive Learning &amp; Student Analytics
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              onClick={() => navigate('/architecture')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-amber-200 bg-[#271d12] border border-amber-800/50 hover:bg-[#362716] shadow-xs transition-all cursor-pointer font-mono"
              title="Open full interactive system architecture and data flowchart"
            >
              <Network className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden sm:inline">System Architecture</span>
              <span className="sm:hidden">Architecture</span>
            </button>
            <ThemeToggle />
            {isAuthenticated ? (
              <button
                onClick={() => handlePortalSelect(user?.role)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                Go to Dashboard <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => navigate('/login')}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold border border-gray-200 dark:border-gray-800 hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-200 transition-all cursor-pointer"
                >
                  Sign In
                </button>
                <button
                  onClick={() => navigate('/register')}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs hover:-translate-y-0.5 transition-all cursor-pointer"
                >
                  Get Started
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Hero & Portals */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 md:py-16 w-full space-y-10 sm:space-y-14 relative z-10">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto space-y-4 sm:space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
            <span>EduPulse | Adaptive Learning &amp; Student Analytics</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight sm:leading-tight md:leading-tight text-gray-900 dark:text-gray-50">
            Adaptive Learning.{' '}
            <span className="text-indigo-600 dark:text-indigo-400">
              AI Exam Evaluation.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 leading-relaxed font-normal">
            EduPulse combines Attentive Knowledge Tracing (AKT), handwritten exam paper AI evaluation, faculty AI quiz generation with review approval, Jarvis AI tutoring, and live Gmail weekly digests &amp; study check-ins across Student, Faculty, and Admin portals.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => handlePortalSelect(isAuthenticated ? user?.role : 'STUDENT')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
            >
              Student Portal <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => handlePortalSelect('TEACHER')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm bg-teal-600 hover:bg-teal-700 text-white shadow-xs hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
            >
              Faculty &amp; Exam Demo <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => handlePortalSelect('ADMIN')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm bg-white dark:bg-gray-900 hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-800 dark:text-gray-100 border border-gray-200 dark:border-gray-700 shadow-xs transition-all cursor-pointer"
            >
              Admin Portal
            </button>
          </div>
        </div>

        {/* Highlight Strip: Key Live Capabilities */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto w-full">
          <div className="p-5 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs space-y-2">
            <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
              <PenTool className="w-4 h-4" />
            </div>
            <h3 className="text-xs font-black text-gray-900 dark:text-gray-50 uppercase tracking-wide">Handwritten Paper Viewer</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
              Inspect unchecked blue-ink student sheets &amp; simple Q&amp;A keys first, then grade all scripts with 1 click.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs space-y-2">
            <div className="w-9 h-9 rounded-xl bg-teal-50 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400 flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </div>
            <h3 className="text-xs font-black text-gray-900 dark:text-gray-50 uppercase tracking-wide">AI Quiz Review &amp; Approval</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
              Generate topic MCQs with AI, inspect questions &amp; answers right below, approve drafts, and assign to class.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs space-y-2">
            <div className="w-9 h-9 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center">
              <Bot className="w-4 h-4" />
            </div>
            <h3 className="text-xs font-black text-gray-900 dark:text-gray-50 uppercase tracking-wide">Jarvis AI &amp; Today&rsquo;s Plan</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
              Personalized daily study schedules, mistake breakdowns, course notes summaries, and career guidance.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs space-y-2">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <Mail className="w-4 h-4" />
            </div>
            <h3 className="text-xs font-black text-gray-900 dark:text-gray-50 uppercase tracking-wide">Live Gmail Digests &amp; Alerts</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
              Send weekly learning digests and study check-in emails straight to student Gmail inboxes with direct portal links.
            </p>
          </div>
        </div>

        {/* Two Clear Role Options (Student vs Faculty) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Option 1: Student Portal */}
          <div className="group relative bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:border-indigo-500 dark:hover:border-indigo-400 rounded-3xl p-8 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between">
            <div className="space-y-5">
              <div className="w-14 h-14 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-xs">
                <GraduationCap className="w-7 h-7" />
              </div>

              <div>
                <span className="text-xs font-extrabold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
                  Learner Gateway
                </span>
                <h2 className="text-2xl font-black text-gray-900 dark:text-gray-50 mt-1 tracking-tight">
                  Student Portal
                </h2>
                <p className="text-sm text-gray-600 dark:text-gray-300 mt-2 leading-relaxed">
                  Track your personalized Today&rsquo;s Plan, weekly AI summary, quiz attempts, exam results, AKT mastery gauges, and step-by-step help from Jarvis AI.
                </p>
              </div>

              <div className="space-y-2.5 pt-3 border-t border-gray-100 dark:border-gray-800">
                <div className="flex items-center gap-2.5 text-xs font-medium text-gray-700 dark:text-gray-300">
                  <CheckCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                  <span>Today&rsquo;s Plan &amp; AI Weekly Summary</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs font-medium text-gray-700 dark:text-gray-300">
                  <CheckCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                  <span>Assigned Quizzes &amp; Exam Paper Marks Review</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs font-medium text-gray-700 dark:text-gray-300">
                  <CheckCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                  <span>Course Notes Access &amp; Career Guidance</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs font-medium text-gray-700 dark:text-gray-300">
                  <CheckCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                  <span>Jarvis AI Concept &amp; Mistake Explanations</span>
                </div>
              </div>
            </div>

            <div className="pt-8">
              <button
                onClick={() => handlePortalSelect('STUDENT')}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
              >
                Access Student Portal <ArrowRight className="w-4 h-4" />
              </button>
              <p className="text-center text-xs text-gray-500 dark:text-gray-400 mt-3">
                New student?{' '}
                <button
                  onClick={() => navigate('/register')}
                  className="font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                >
                  Create an account (Auto-joins live faculty class)
                </button>
              </p>
            </div>
          </div>

          {/* Option 2: Teacher / Faculty Portal */}
          <div className="group relative bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:border-teal-500 dark:hover:border-teal-400 rounded-3xl p-8 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between">
            <div className="space-y-5">
              <div className="w-14 h-14 rounded-2xl bg-teal-600 text-white flex items-center justify-center shadow-xs">
                <Users className="w-7 h-7" />
              </div>

              <div>
                <span className="text-xs font-extrabold uppercase tracking-widest text-teal-600 dark:text-teal-400">
                  Instructor Gateway
                </span>
                <h2 className="text-2xl font-black text-gray-900 dark:text-gray-50 mt-1 tracking-tight">
                  Teacher / Faculty Portal
                </h2>
                <p className="text-sm text-gray-600 dark:text-gray-300 mt-2 leading-relaxed">
                  Monitor 40+ classroom students, run the AI Handwritten Exam Paper Evaluation Demo, generate &amp; approve AI quizzes, upload notes, and send live Gmail alerts.
                </p>
              </div>

              <div className="space-y-2.5 pt-3 border-t border-gray-100 dark:border-gray-800">
                <div className="flex items-center gap-2.5 text-xs font-medium text-gray-700 dark:text-gray-300">
                  <CheckCircle className="w-4 h-4 text-teal-600 dark:text-teal-400 flex-shrink-0" />
                  <span>Handwritten Answer Sheet Evaluation &amp; Rubric Key</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs font-medium text-gray-700 dark:text-gray-300">
                  <CheckCircle className="w-4 h-4 text-teal-600 dark:text-teal-400 flex-shrink-0" />
                  <span>AI Quiz Generator with Question Review &amp; Approval</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs font-medium text-gray-700 dark:text-gray-300">
                  <CheckCircle className="w-4 h-4 text-teal-600 dark:text-teal-400 flex-shrink-0" />
                  <span>Live Classroom Risk Monitor &amp; Gmail Dispatch</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs font-medium text-gray-700 dark:text-gray-300">
                  <CheckCircle className="w-4 h-4 text-teal-600 dark:text-teal-400 flex-shrink-0" />
                  <span>Course Notes Upload &amp; Class Analytics</span>
                </div>
              </div>
            </div>

            <div className="pt-8">
              <button
                onClick={() => handlePortalSelect('TEACHER')}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm bg-teal-600 hover:bg-teal-700 text-white shadow-xs hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
              >
                Access Faculty Portal <ArrowRight className="w-4 h-4" />
              </button>
              <p className="text-center text-xs text-gray-500 dark:text-gray-400 mt-3">
                Faculty accounts are assigned by institutional administration
              </p>
            </div>
          </div>
        </div>

        {/* Section: How EduPulse Works */}
        <div className="max-w-5xl mx-auto w-full space-y-8 pt-4">
          <div className="text-center space-y-2">
            <span className="text-xs font-extrabold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
              Workflow Overview
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-gray-50 tracking-tight">
              How EduPulse Works
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              A structured four-step process connecting multimodal academic data with intelligent sequence modeling and automated guidance.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Step 01 */}
            <div className="relative bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl p-6 shadow-xs flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold shadow-xs">
                    <Database className="w-5 h-5" />
                  </div>
                  <span className="text-2xl font-black text-gray-300 dark:text-gray-700 font-mono">
                    01
                  </span>
                </div>
                <h3 className="text-sm font-bold text-gray-900 dark:text-gray-50">
                  Academic &amp; External Data
                </h3>
                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed font-normal">
                  Uses available academic records, marks, attendance, quiz responses, and supported external coding-profile data from platforms such as GitHub, LeetCode, and HackerRank.
                </p>
              </div>
            </div>

            {/* Step 02 */}
            <div className="relative bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl p-6 shadow-xs flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-2xl bg-teal-50 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400 flex items-center justify-center font-bold shadow-xs">
                    <Brain className="w-5 h-5" />
                  </div>
                  <span className="text-2xl font-black text-gray-300 dark:text-gray-700 font-mono">
                    02
                  </span>
                </div>
                <h3 className="text-sm font-bold text-gray-900 dark:text-gray-50">
                  Intelligent Analysis
                </h3>
                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed font-normal">
                  Analyses available student data using machine learning and knowledge tracing to identify strengths and learning gaps.
                </p>
              </div>
            </div>

            {/* Step 03 */}
            <div className="relative bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl p-6 shadow-xs flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-2xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center font-bold shadow-xs">
                    <Lightbulb className="w-5 h-5" />
                  </div>
                  <span className="text-2xl font-black text-gray-300 dark:text-gray-700 font-mono">
                    03
                  </span>
                </div>
                <h3 className="text-sm font-bold text-gray-900 dark:text-gray-50">
                  Personalized Learning
                </h3>
                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed font-normal">
                  Provides relevant practice suggestions, learning resources, and AI-powered explanations based on identified learning needs.
                </p>
              </div>
            </div>

            {/* Step 04 */}
            <div className="relative bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl p-6 shadow-xs flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-2xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold shadow-xs">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <span className="text-2xl font-black text-gray-300 dark:text-gray-700 font-mono">
                    04
                  </span>
                </div>
                <h3 className="text-sm font-bold text-gray-900 dark:text-gray-50">
                  Progress Insights
                </h3>
                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed font-normal">
                  Helps students track their progress and enables instructors to understand academic performance and areas needing support.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Section: Core Technologies Behind EduPulse */}
        <div className="max-w-5xl mx-auto w-full space-y-8 pt-4">
          <div className="text-center space-y-2">
            <span className="text-xs font-extrabold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
              Technical Architecture
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-gray-50 tracking-tight">
              Core Technologies Behind EduPulse
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Key machine learning models, sequence algorithms, and AI assistance architectures powering the platform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
            {/* Card 1: Attentive Knowledge Tracing (AKT) */}
            <div className="lg:col-span-2 p-6 rounded-3xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center gap-2.5 text-indigo-600 dark:text-indigo-400 font-bold text-sm">
                  <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 flex items-center justify-center shrink-0 shadow-xs">
                    <Brain className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <h3 className="text-sm font-bold text-gray-900 dark:text-gray-50">
                    Attentive Knowledge Tracing (AKT)
                  </h3>
                </div>
                <ul className="space-y-2 text-xs text-gray-600 dark:text-gray-300 font-normal leading-relaxed pt-1">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 shrink-0" />
                    <span>Learns from student quiz-response sequences.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 shrink-0" />
                    <span>Predicts performance on upcoming questions.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 shrink-0" />
                    <span>Helps identify topics needing more practice.</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Card 2: Multi-Model Machine Learning */}
            <div className="lg:col-span-2 p-6 rounded-3xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center gap-2.5 text-teal-600 dark:text-teal-400 font-bold text-sm">
                  <div className="w-9 h-9 rounded-xl bg-teal-50 dark:bg-teal-950/60 flex items-center justify-center shrink-0 shadow-xs">
                    <TrendingUp className="w-5 h-5 text-teal-600 dark:text-teal-400" />
                  </div>
                  <h3 className="text-sm font-bold text-gray-900 dark:text-gray-50">
                    Multi-Model Machine Learning
                  </h3>
                </div>
                <ul className="space-y-2 text-xs text-gray-600 dark:text-gray-300 font-normal leading-relaxed pt-1">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-500 mt-1.5 shrink-0" />
                    <span>Analyses academic performance indicators.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-500 mt-1.5 shrink-0" />
                    <span>Uses Random Forest and Gradient Boosting where implemented.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-500 mt-1.5 shrink-0" />
                    <span>Supports identifying learning difficulties.</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Card 3: AI-Powered Learning Assistant */}
            <div className="lg:col-span-2 p-6 rounded-3xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center gap-2.5 text-purple-600 dark:text-purple-400 font-bold text-sm">
                  <div className="w-9 h-9 rounded-xl bg-purple-50 dark:bg-purple-950/60 flex items-center justify-center shrink-0 shadow-xs">
                    <Bot className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                  </div>
                  <h3 className="text-sm font-bold text-gray-900 dark:text-gray-50">
                    AI-Powered Learning Assistant
                  </h3>
                </div>
                <ul className="space-y-1.5 text-xs text-gray-600 dark:text-gray-300 font-normal leading-relaxed pt-1">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-1.5 shrink-0" />
                    <span><strong className="text-gray-800 dark:text-gray-200 font-semibold">Multi-Provider AI Chain:</strong> Gemini &rarr; Groq &rarr; Ollama &rarr; Offline deterministic engine.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-1.5 shrink-0" />
                    <span><strong className="text-gray-800 dark:text-gray-200 font-semibold">Course Notes RAG:</strong> Grounded in faculty lecture materials &amp; PDFs.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-1.5 shrink-0" />
                    <span><strong className="text-gray-800 dark:text-gray-200 font-semibold">Exam Paper OCR &amp; Grader:</strong> Reads handwritten scripts &amp; explains mistakes.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-1.5 shrink-0" />
                    <span><strong className="text-gray-800 dark:text-gray-200 font-semibold">Gmail SMTP Alerts:</strong> Live Weekly Digests &amp; Study Check-In emails.</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Card 4: Student Performance Analytics */}
            <div className="lg:col-span-3 p-6 rounded-3xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center gap-2.5 text-blue-600 dark:text-blue-400 font-bold text-sm">
                  <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/60 flex items-center justify-center shrink-0 shadow-xs">
                    <BarChart3 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h3 className="text-sm font-bold text-gray-900 dark:text-gray-50">
                    Student Performance Analytics
                  </h3>
                </div>
                <ul className="space-y-2 text-xs text-gray-600 dark:text-gray-300 font-normal leading-relaxed pt-1">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                    <span>Visualizes available marks and attendance.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                    <span>Tracks academic performance and trends.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                    <span>Highlights areas where students may need support.</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Card 5: Adaptive Learning Recommendations */}
            <div className="lg:col-span-3 p-6 rounded-3xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center gap-2.5 text-amber-600 dark:text-amber-400 font-bold text-sm">
                  <div className="w-9 h-9 rounded-xl bg-amber-50 dark:bg-amber-950/60 flex items-center justify-center shrink-0 shadow-xs">
                    <Lightbulb className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                  </div>
                  <h3 className="text-sm font-bold text-gray-900 dark:text-gray-50">
                    Adaptive Learning Recommendations
                  </h3>
                </div>
                <ul className="space-y-2 text-xs text-gray-600 dark:text-gray-300 font-normal leading-relaxed pt-1">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                    <span>Identifies topics needing more practice.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                    <span>Suggests relevant questions and resources.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                    <span>Supports individual learning needs.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>



        {/* Restricted Admin Access Link */}
        <div className="text-center pt-6 border-t border-gray-200 dark:border-gray-800 max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 text-xs text-gray-600 dark:text-gray-300 bg-white dark:bg-gray-900 px-4 py-2 rounded-full border border-gray-200 dark:border-gray-800">
            <ShieldCheck className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span>Campus Administrator?</span>
            <button
              onClick={() => handlePortalSelect('ADMIN')}
              className="font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
            >
              Access Institutional Administration
            </button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-gray-800 py-6 text-center text-xs text-gray-500 dark:text-gray-400 relative z-10 space-y-1">
        <p className="font-semibold text-gray-700 dark:text-gray-300">
          EduPulse — Adaptive Learning and Student Performance Analytics Platform
        </p>
        <p>
          Technology stack: React, Spring Boot, MySQL, and Python-based Machine Learning.
        </p>
      </footer>
    </div>
  );
};
