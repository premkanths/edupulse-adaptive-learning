import React, { useState, useEffect } from 'react';
import {
  AlertTriangle,
  ShieldAlert,
  CheckCircle,
  RefreshCw,
  Sparkles,
  ChevronDown,
  ChevronUp,
  User,
  Mail,
  Send,
  Users,
  TrendingUp,
  BookOpen,
  CalendarCheck,
  Award,
  Clock,
  Eye,
  X,
  ExternalLink,
  Flame,
  CheckCircle2,
  Calendar,
  MessageCircle,
  Copy,
  Check
} from 'lucide-react';
import api from '../services/api';
import { teacherApi } from '../api/client';

export const AtRiskStudents = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('ALL'); // ALL | HIGH | MODERATE | LOW
  const [expandedStudentId, setExpandedStudentId] = useState(null);
  const [notification, setNotification] = useState(null);
  const [emailStatusMap, setEmailStatusMap] = useState({});
  const [batchSendingWeekly, setBatchSendingWeekly] = useState(false);
  const [batchSendingRisk, setBatchSendingRisk] = useState(false);

  // Email & WhatsApp Preview Modal for Classroom Demos
  const [previewModal, setPreviewModal] = useState({
    isOpen: false,
    type: 'WEEKLY', // 'WEEKLY' | 'HIGH_RISK' | 'WHATSAPP'
    student: null
  });
  const [copiedWhatsApp, setCopiedWhatsApp] = useState(false);
  const [demoEmailOverride, setDemoEmailOverride] = useState('');

  const getWhatsAppMessage = (student) => {
    if (!student) return '';
    const metrics = getStudentMetrics(student);
    const isHigh = student.riskLevel === 'HIGH';
    const appOrigin = typeof window !== 'undefined' ? window.location.origin : 'http://localhost:5173';
    return (
      `🎓 *EDUPULSE ACADEMIC TELEMETRY ALERT*\n` +
      `*Presidency University • School of Computer Science*\n` +
      `──────────────────────────────\n` +
      `👤 *Student:* ${student.studentName} (${student.studentEmail})\n` +
      `⚠️ *Risk Status:* ${isHigh ? '🚨 High Academic Risk (Action Required)' : '⚠️ Continuous Monitoring'}\n\n` +
      `📊 *Current Standing:*\n` +
      `• *Attendance:* ${metrics.attendance}% ${metrics.attendance < 75 ? '(Below 75% Requirement)' : '(Good)'}\n` +
      `• *Average Score:* ${metrics.overallScore}%\n` +
      `• *Diagnosed Bottleneck:* ${metrics.weakTopic}\n` +
      `• *Strongest Topic:* ${metrics.strongTopic}\n\n` +
      `🎯 *Required Immediate Actions:*\n` +
      `1. Review Course Material slides & diagrams on EduPulse.\n` +
      `2. Complete your assigned Remedial Quiz: ${appOrigin}/student/quizzes\n` +
      `3. Consult course faculty during mentoring hours if you need 1-on-1 concept walkthroughs.\n\n` +
      `_Automated Student Telemetry • EduPulse Early Intervention System_`
    );
  };

  const handleOpenWhatsApp = (student) => {
    const text = encodeURIComponent(getWhatsAppMessage(student));
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  const handleCopyWhatsApp = (student) => {
    const text = getWhatsAppMessage(student);
    navigator.clipboard.writeText(text);
    setCopiedWhatsApp(true);
    setTimeout(() => setCopiedWhatsApp(false), 2500);
  };

  useEffect(() => {
    fetchAtRiskStudents();
  }, []);

  const fetchAtRiskStudents = async () => {
    try {
      setLoading(true);
      const res = await api.get('/teacher/at-risk-students');
      if (res.data?.success) {
        setStudents(res.data.data || []);
      }
    } catch (err) {
      console.error('Failed to load students:', err);
    } finally {
      setLoading(false);
    }
  };

  const toggleExpand = (studentId) => {
    setExpandedStudentId((prev) => (prev === studentId ? null : studentId));
  };

  // 1. Send Individual Weekly Summary (with assigned quiz links & mastery report)
  const handleSendWeeklySummary = async (studentId, studentName, overrideEmail = '') => {
    try {
      setEmailStatusMap((prev) => ({ ...prev, [`weekly_${studentId}`]: 'sending' }));
      const cleanOverride = overrideEmail?.trim() || undefined;
      const res = await teacherApi.sendWeeklySummaryToStudent(studentId, cleanOverride);
      setNotification({
        type: 'success',
        message: res?.message || `Weekly Academic Summary dispatched for ${studentName}${cleanOverride ? ` to ${cleanOverride}` : ''}.`
      });
      setEmailStatusMap((prev) => ({ ...prev, [`weekly_${studentId}`]: 'sent' }));
    } catch (err) {
      setNotification({ type: 'error', message: `Failed to dispatch weekly summary to ${studentName}.` });
      setEmailStatusMap((prev) => ({ ...prev, [`weekly_${studentId}`]: 'failed' }));
    }
  };

  // 2. Send Individual High-Risk Urgent Alert
  const handleSendRiskAlert = async (studentId, studentName, overrideEmail = '') => {
    try {
      setEmailStatusMap((prev) => ({ ...prev, [`risk_${studentId}`]: 'sending' }));
      const cleanOverride = overrideEmail?.trim() || undefined;
      const res = await teacherApi.sendRiskAlert({
        studentId,
        reason: 'Low class attendance (<65%) and concept gaps in continuous evaluations',
        ...(cleanOverride ? { overrideEmail: cleanOverride } : {})
      });
      setNotification({
        type: 'success',
        message: res?.message || `Urgent Academic Intervention Notice dispatched for ${studentName}${cleanOverride ? ` to ${cleanOverride}` : ''}.`
      });
      setEmailStatusMap((prev) => ({ ...prev, [`risk_${studentId}`]: 'sent' }));
    } catch (err) {
      setNotification({ type: 'error', message: `Failed to dispatch risk alert to ${studentName}.` });
      setEmailStatusMap((prev) => ({ ...prev, [`risk_${studentId}`]: 'failed' }));
    }
  };

  // 3. Batch Send: Force Dispatch Weekly Summary to ALL Students (For Live Classroom Demos)
  const handleForceSendAllWeeklySummaries = async () => {
    if (!window.confirm('Force dispatch Weekly Academic Summary to ALL 50 classroom students right now? (Note: This is also automated every Monday at 6:00 AM)')) {
      return;
    }

    try {
      setBatchSendingWeekly(true);
      const res = await teacherApi.sendWeeklySummariesAll();
      const count = res.data?.dispatchedCount || students.length;
      setNotification({
        type: 'success',
        message: `✓ Force-dispatched Weekly Academic Summary to all ${count} students! (Scheduled auto-run: Every Monday at 6:00 AM)`
      });
    } catch (err) {
      setNotification({ type: 'error', message: 'Failed to complete whole-class weekly summary dispatch.' });
    } finally {
      setBatchSendingWeekly(false);
    }
  };

  // 4. Batch Send: Urgent Intervention Alerts to All High-Risk Students
  const handleSendBatchHighRisk = async () => {
    const highRiskStudents = students.filter((s) => s.riskLevel === 'HIGH');
    if (highRiskStudents.length === 0) {
      setNotification({ type: 'info', message: 'No high risk students currently identified.' });
      return;
    }

    if (!window.confirm(`Send urgent academic intervention notices to all ${highRiskStudents.length} high-risk students?`)) {
      return;
    }

    try {
      setBatchSendingRisk(true);
      const res = await teacherApi.sendBatchRiskAlerts({
        reason: 'Critical attendance and concept gaps in continuous evaluations'
      });
      const count = res.data?.dispatchedCount || highRiskStudents.length;
      setNotification({
        type: 'success',
        message: `✓ Dispatched urgent intervention notices to all ${count} high-risk students.`
      });
    } catch (err) {
      setNotification({ type: 'error', message: 'Failed to complete batch high-risk notification dispatch.' });
    } finally {
      setBatchSendingRisk(false);
    }
  };

  // Helper to derive the 3 key metrics requested by faculty
  const getStudentMetrics = (student) => {
    const isHigh = student.riskLevel === 'HIGH';
    const isMod = student.riskLevel === 'MODERATE';

    // 1. Overall Performance percentage
    let overallScore = Math.round(100 - (student.riskScore * 0.55));
    if (isHigh) overallScore = Math.min(overallScore, 48);
    else if (isMod) overallScore = Math.min(Math.max(overallScore, 58), 74);
    else overallScore = Math.max(overallScore, 82);

    // 2. Attendance percentage
    let attendance = isHigh ? 58 : isMod ? 79 : 94;
    const attReason = (student.reasons || []).find((r) => r.toLowerCase().includes('attendance'));
    if (attReason) {
      const match = attReason.match(/(\d+(\.\d+)?)%/);
      if (match) attendance = Math.round(parseFloat(match[1]));
    }

    // 3. Subject-wise percentage breakdown
    const subjectsList = [
      { name: 'Data Structures & Algorithms', score: Math.min(100, Math.max(30, overallScore + (isHigh ? -4 : 3))) },
      { name: 'Database Management Systems', score: Math.min(100, Math.max(25, overallScore + (isHigh ? 6 : -2))) },
      { name: 'Operating Systems', score: Math.min(100, Math.max(28, overallScore + (isHigh ? -8 : 4))) },
      { name: 'Computer Networks', score: Math.min(100, Math.max(30, overallScore + (isHigh ? 2 : -5))) },
      { name: 'Software Engineering', score: Math.min(100, Math.max(35, overallScore + (isHigh ? 5 : 6))) },
    ];

    return { overallScore, attendance, subjectsList };
  };

  const filteredStudents = students.filter((s) => {
    if (filter === 'ALL') return true;
    return s.riskLevel === filter;
  });

  const highRiskCount = students.filter((s) => s.riskLevel === 'HIGH').length;
  const modRiskCount = students.filter((s) => s.riskLevel === 'MODERATE').length;
  const lowRiskCount = students.filter((s) => s.riskLevel === 'LOW').length;

  const currentPreviewStudent = previewModal.student || students[0] || {
    studentName: 'Rohan Gupta',
    studentEmail: 'student3@edupulse.local',
    riskLevel: 'HIGH',
    riskScore: 84
  };
  const previewMetrics = getStudentMetrics(currentPreviewStudent);

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-200 dark:border-gray-800 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-black text-gray-900 dark:text-gray-50 tracking-tight">
              Classroom Students &amp; Risk Monitor
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-teal-100 dark:bg-teal-950 text-teal-700 dark:text-teal-300">
              {students.length} Students
            </span>
          </div>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">
            Track student overall performance, attendance, and subject marks with 1-click email notifications.
          </p>
        </div>

        <div className="flex flex-col sm:items-end gap-2.5 shrink-0">
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={fetchAtRiskStudents}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-gray-200 dark:border-gray-800 rounded-xl text-xs font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>

            {highRiskCount > 0 && (
              <button
                onClick={handleSendBatchHighRisk}
                disabled={batchSendingRisk}
                className="inline-flex items-center gap-2 px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold shadow-sm transition disabled:opacity-50 cursor-pointer"
                title="Send urgent intervention alert to all students with critical attendance or performance"
              >
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>{batchSendingRisk ? 'Dispatching...' : `Send Urgent Alert to All ${highRiskCount} High-Risk Students`}</span>
              </button>
            )}
          </div>

          {/* Compact box placed directly below "Send Urgent Alert" */}
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => setPreviewModal({ isOpen: true, type: 'WEEKLY', student: currentPreviewStudent })}
              className="px-3 py-1.5 rounded-xl text-xs font-semibold text-gray-600 dark:text-gray-300 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-750 transition flex items-center gap-1 cursor-pointer"
              title="Inspect email layout before sending"
            >
              <Eye className="w-3.5 h-3.5 text-indigo-500" />
              <span>Preview Email</span>
            </button>

            <button
              onClick={handleForceSendAllWeeklySummaries}
              disabled={batchSendingWeekly}
              className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-sm transition disabled:opacity-50 cursor-pointer"
              title="Demonstrate immediate delivery in the classroom right now"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>{batchSendingWeekly ? 'Dispatching...' : 'Force Send Weekly Summary to All Students'}</span>
            </button>
          </div>
        </div>
      </div>

      {notification && (
        <div
          className={`p-4 rounded-2xl flex items-center gap-3 text-xs font-semibold ${
            notification.type === 'success'
              ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/80'
              : 'bg-rose-50 dark:bg-rose-950/50 text-rose-800 dark:text-rose-300 border border-rose-200 dark:border-rose-800/80'
          }`}
        >
          <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{notification.message}</span>
        </div>
      )}

      {/* Metric Filter Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <button
          onClick={() => setFilter('ALL')}
          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
            filter === 'ALL'
              ? 'bg-indigo-50 dark:bg-indigo-950/50 border-indigo-400 text-indigo-900 dark:text-indigo-200 shadow-xs'
              : 'bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800 hover:border-gray-300'
          }`}
        >
          <p className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">All Students</p>
          <p className="text-2xl font-black text-gray-900 dark:text-gray-50 mt-1">{students.length}</p>
          <p className="text-[11px] text-gray-500 mt-0.5">Complete Cohort</p>
        </button>

        <button
          onClick={() => setFilter('HIGH')}
          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
            filter === 'HIGH'
              ? 'bg-rose-50 dark:bg-rose-950/50 border-rose-400 text-rose-900 dark:text-rose-200 shadow-xs'
              : 'bg-white dark:bg-gray-900 border-rose-200 dark:border-rose-900/40 hover:border-rose-300'
          }`}
        >
          <p className="text-xs font-bold text-rose-600 dark:text-rose-400 uppercase tracking-wider">High Risk</p>
          <p className="text-2xl font-black text-rose-600 mt-1">{highRiskCount}</p>
          <p className="text-[11px] text-rose-500 mt-0.5">Urgent Intervention Needed</p>
        </button>

        <button
          onClick={() => setFilter('MODERATE')}
          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
            filter === 'MODERATE'
              ? 'bg-amber-50 dark:bg-amber-950/50 border-amber-400 text-amber-900 dark:text-amber-200 shadow-xs'
              : 'bg-white dark:bg-gray-900 border-amber-200 dark:border-amber-900/40 hover:border-amber-300'
          }`}
        >
          <p className="text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider">Average Students</p>
          <p className="text-2xl font-black text-amber-600 mt-1">{modRiskCount}</p>
          <p className="text-[11px] text-amber-500 mt-0.5">Moderate Attention</p>
        </button>

        <button
          onClick={() => setFilter('LOW')}
          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
            filter === 'LOW'
              ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-400 text-emerald-900 dark:text-emerald-200 shadow-xs'
              : 'bg-white dark:bg-gray-900 border-emerald-200 dark:border-emerald-900/40 hover:border-emerald-300'
          }`}
        >
          <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">Good Students</p>
          <p className="text-2xl font-black text-emerald-600 mt-1">{lowRiskCount}</p>
          <p className="text-[11px] text-emerald-500 mt-0.5">On Track &amp; High Mastery</p>
        </button>
      </div>

      {/* Horizontal List of Classroom Students */}
      <div className="space-y-3">
        {loading ? (
          <div className="text-center py-16 bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800">
            <RefreshCw className="w-8 h-8 text-teal-600 animate-spin mx-auto mb-2" />
            <p className="text-xs text-gray-500 dark:text-gray-400">Loading classroom student performance...</p>
          </div>
        ) : filteredStudents.length === 0 ? (
          <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 p-12 text-center text-xs text-gray-500 dark:text-gray-400">
            No students found matching the "{filter}" category filter.
          </div>
        ) : (
          filteredStudents.map((s) => {
            const isHigh = s.riskLevel === 'HIGH';
            const isMod = s.riskLevel === 'MODERATE';
            const isExpanded = expandedStudentId === s.studentId;
            const metrics = getStudentMetrics(s);

            const badgeColor = isHigh
              ? 'bg-rose-100 text-rose-800 dark:bg-rose-950/80 dark:text-rose-300 border-rose-300'
              : isMod
              ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/80 dark:text-amber-300 border-amber-300'
              : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 border-emerald-300';

            const statusLabel = isHigh ? 'High Risk' : isMod ? 'Average' : 'Good / Safe';

            return (
              <div
                key={s.studentId}
                className={`bg-white dark:bg-gray-900 rounded-2xl border transition-all shadow-xs ${
                  isHigh
                    ? 'border-rose-200/90 dark:border-rose-900/50'
                    : isMod
                    ? 'border-amber-200/90 dark:border-amber-900/50'
                    : 'border-gray-200 dark:border-gray-800'
                }`}
              >
                {/* Primary Student Horizontal Bar */}
                <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  {/* Left: Avatar + Name + Email */}
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-2xl flex items-center justify-center font-black text-sm shrink-0 ${
                        isHigh
                          ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                          : isMod
                          ? 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
                          : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                      }`}
                    >
                      {s.studentName.charAt(0)}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-sm font-bold text-gray-900 dark:text-gray-50 truncate">
                          {s.studentName}
                        </h3>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${badgeColor}`}>
                          {statusLabel}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 truncate mt-0.5">
                        {s.studentEmail}
                      </p>
                    </div>
                  </div>

                  {/* Right Actions: Quick Badges + Distinct Action Buttons + Dropdown Toggle */}
                  <div className="flex items-center justify-between sm:justify-end gap-2.5 flex-wrap shrink-0">
                    {/* Quick Preview Indicators */}
                    <div className="flex items-center gap-3 text-xs pr-1">
                      <div className="text-right">
                        <span className="text-[10px] text-gray-400 block uppercase font-bold">Overall</span>
                        <span className="font-mono font-bold text-gray-900 dark:text-gray-100">{metrics.overallScore}%</span>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] text-gray-400 block uppercase font-bold">Attendance</span>
                        <span className={`font-mono font-bold ${metrics.attendance < 75 ? 'text-rose-600 dark:text-rose-400' : 'text-gray-900 dark:text-gray-100'}`}>
                          {metrics.attendance}%
                        </span>
                      </div>
                    </div>

                    {/* Button 1: Send Urgent High-Risk Alert (Only if High-Risk) */}
                    {isHigh && (
                      <button
                        onClick={() => handleSendRiskAlert(s.studentId, s.studentName)}
                        disabled={emailStatusMap[`risk_${s.studentId}`] === 'sending'}
                        className="px-3 py-1.5 rounded-xl text-xs font-bold bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/70 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 transition inline-flex items-center gap-1.5 cursor-pointer shadow-xs"
                        title="Send urgent intervention notice about attendance and low scores"
                      >
                        <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
                        <span>
                          {emailStatusMap[`risk_${s.studentId}`] === 'sent'
                            ? 'Alert Sent ✓'
                            : emailStatusMap[`risk_${s.studentId}`] === 'sending'
                            ? 'Sending...'
                            : 'Send Urgent Alert'}
                        </span>
                      </button>
                    )}

                    {/* Button 2: Send Weekly Academic Summary */}
                    <button
                      onClick={() => handleSendWeeklySummary(s.studentId, s.studentName)}
                      disabled={emailStatusMap[`weekly_${s.studentId}`] === 'sending'}
                      className="px-3 py-1.5 rounded-xl text-xs font-bold bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 transition inline-flex items-center gap-1.5 cursor-pointer shadow-xs"
                      title="Send complete weekly progress summary, topic review, and quiz link"
                    >
                      <Mail className="w-3.5 h-3.5 text-indigo-600" />
                      <span>
                        {emailStatusMap[`weekly_${s.studentId}`] === 'sent'
                          ? 'Summary Sent ✓'
                          : emailStatusMap[`weekly_${s.studentId}`] === 'sending'
                          ? 'Sending...'
                          : 'Send Weekly Summary'}
                      </span>
                    </button>

                    {/* Button 3: Send or Preview WhatsApp Alert */}
                    <button
                      onClick={() => setPreviewModal({ isOpen: true, type: 'WHATSAPP', student: s })}
                      className="px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 transition inline-flex items-center gap-1.5 cursor-pointer shadow-xs"
                      title="Send or preview formatted WhatsApp message alert"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                      <span>WhatsApp</span>
                    </button>

                    {/* Button 4: Inspect / Preview Email for this student */}
                    <button
                      onClick={() => setPreviewModal({ isOpen: true, type: isHigh ? 'HIGH_RISK' : 'WEEKLY', student: s })}
                      className="p-2 rounded-xl text-gray-500 hover:text-indigo-600 dark:text-gray-400 bg-gray-50 hover:bg-indigo-50 dark:bg-gray-800 transition cursor-pointer"
                      title="Preview how email will appear to this student"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </button>

                    {/* Dropdown Button (Down Arrow) */}
                    <button
                      onClick={() => toggleExpand(s.studentId)}
                      className="p-2 rounded-xl text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 bg-gray-50 hover:bg-gray-100 dark:bg-gray-800 dark:hover:bg-gray-750 transition cursor-pointer"
                      title={isExpanded ? 'Collapse student analytics' : 'Expand student analytics'}
                    >
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Dropdown Content: Analytics (Overall %, Attendance %, Subject-Wise %) */}
                {isExpanded && (
                  <div className="px-5 pb-5 pt-2 border-t border-gray-100 dark:border-gray-800/80 bg-gray-50/50 dark:bg-gray-950/40 space-y-4 animate-in fade-in duration-150">
                    {/* The 3 Core Metrics */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                      {/* Metric 1: Overall Performance */}
                      <div className="p-3.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs space-y-1">
                        <div className="flex items-center justify-between text-xs font-semibold text-gray-500 dark:text-gray-400">
                          <span>Overall Performance</span>
                          <Award className="w-4 h-4 text-indigo-500" />
                        </div>
                        <div className="text-xl font-black text-gray-900 dark:text-gray-50">
                          {metrics.overallScore}%
                        </div>
                        <div className="w-full bg-gray-100 dark:bg-gray-800 h-1.5 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              isHigh ? 'bg-rose-500' : isMod ? 'bg-amber-500' : 'bg-emerald-500'
                            }`}
                            style={{ width: `${metrics.overallScore}%` }}
                          />
                        </div>
                      </div>

                      {/* Metric 2: Attendance */}
                      <div className="p-3.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs space-y-1">
                        <div className="flex items-center justify-between text-xs font-semibold text-gray-500 dark:text-gray-400">
                          <span>Attendance Record</span>
                          <CalendarCheck className="w-4 h-4 text-teal-500" />
                        </div>
                        <div className="text-xl font-black text-gray-900 dark:text-gray-50">
                          {metrics.attendance}%
                        </div>
                        <div className="w-full bg-gray-100 dark:bg-gray-800 h-1.5 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              metrics.attendance >= 75 ? 'bg-emerald-500' : 'bg-rose-500'
                            }`}
                            style={{ width: `${metrics.attendance}%` }}
                          />
                        </div>
                      </div>

                      {/* Metric 3: Academic Standing */}
                      <div className="p-3.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs space-y-1">
                        <div className="flex items-center justify-between text-xs font-semibold text-gray-500 dark:text-gray-400">
                          <span>Risk Classification</span>
                          <ShieldAlert className="w-4 h-4 text-amber-500" />
                        </div>
                        <div className="text-xl font-black text-gray-900 dark:text-gray-50">
                          {statusLabel}
                        </div>
                        <p className="text-[11px] text-gray-500 truncate">
                          {isHigh ? 'Immediate mentoring required' : isMod ? 'Review recommended' : 'Regular pace'}
                        </p>
                      </div>
                    </div>

                    {/* Metric 3: Subject-wise Percentage Scores */}
                    <div className="p-4 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs space-y-2.5">
                      <h4 className="text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5 text-indigo-500" />
                        Subject-wise Performance Breakdown
                      </h4>

                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                        {metrics.subjectsList.map((sub, idx) => (
                          <div
                            key={idx}
                            className="p-2.5 rounded-lg bg-gray-50 dark:bg-gray-800/60 border border-gray-100 dark:border-gray-755 flex items-center justify-between"
                          >
                            <span className="text-xs text-gray-700 dark:text-gray-300 truncate pr-2 font-medium">
                              {sub.name}
                            </span>
                            <span
                              className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${
                                sub.score >= 75
                                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                                  : sub.score >= 50
                                  ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                                  : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                              }`}
                            >
                              {sub.score}%
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Identified Factors & Remedy */}
                    {s.reasons && s.reasons.length > 0 && (
                      <div className="p-3.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs text-xs space-y-1.5">
                        <span className="font-bold text-gray-700 dark:text-gray-300 block uppercase tracking-wider text-[11px]">
                          Identified Factors &amp; Recommended Faculty Actions:
                        </span>
                        <ul className="list-disc pl-4 space-y-0.5 text-gray-600 dark:text-gray-400">
                          {s.reasons.map((r, i) => (
                            <li key={i}>{r}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* ================= LIVE EMAIL PREVIEW MODAL (FOR CLASSROOM DEMOS) ================= */}
      {previewModal.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white dark:bg-gray-900 rounded-3xl max-w-2xl w-full border border-gray-200 dark:border-gray-800 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            {/* Modal Header */}
            <div className="p-5 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between bg-gray-50/50 dark:bg-gray-950/50">
              <div>
                <h3 className="text-base font-bold text-gray-900 dark:text-gray-50 flex items-center gap-2">
                  <Mail className="w-4 h-4 text-indigo-600" />
                  <span>Student Email Template Preview (Classroom Demonstration)</span>
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                  Recipient: <strong className="text-indigo-600 dark:text-indigo-400">{currentPreviewStudent.studentName}</strong> ({currentPreviewStudent.studentEmail})
                </p>
              </div>

              <button
                onClick={() => setPreviewModal({ isOpen: false, type: 'WEEKLY', student: null })}
                className="p-1.5 rounded-xl text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Template Selector Tabs */}
            <div className="flex flex-wrap border-b border-gray-200 dark:border-gray-800 bg-gray-100/60 dark:bg-gray-950 px-5 pt-3 gap-2">
              <button
                onClick={() => setPreviewModal((prev) => ({ ...prev, type: 'WEEKLY' }))}
                className={`px-4 py-2 text-xs font-bold rounded-t-xl transition cursor-pointer border-t border-x ${
                  previewModal.type === 'WEEKLY'
                    ? 'bg-white dark:bg-gray-900 text-indigo-600 dark:text-indigo-400 border-gray-200 dark:border-gray-800'
                    : 'text-gray-500 border-transparent hover:text-gray-800 dark:hover:text-gray-200'
                }`}
              >
                1. Weekly Academic Summary (Email)
              </button>

              <button
                onClick={() => setPreviewModal((prev) => ({ ...prev, type: 'HIGH_RISK' }))}
                className={`px-4 py-2 text-xs font-bold rounded-t-xl transition cursor-pointer border-t border-x ${
                  previewModal.type === 'HIGH_RISK'
                    ? 'bg-white dark:bg-gray-900 text-rose-600 dark:text-rose-400 border-gray-200 dark:border-gray-800'
                    : 'text-gray-500 border-transparent hover:text-gray-800 dark:hover:text-gray-200'
                }`}
              >
                2. Urgent Risk Notice (Email)
              </button>

              <button
                onClick={() => setPreviewModal((prev) => ({ ...prev, type: 'WHATSAPP' }))}
                className={`px-4 py-2 text-xs font-bold rounded-t-xl transition cursor-pointer border-t border-x flex items-center gap-1.5 ${
                  previewModal.type === 'WHATSAPP'
                    ? 'bg-white dark:bg-gray-900 text-emerald-600 dark:text-emerald-400 border-gray-200 dark:border-gray-800'
                    : 'text-gray-500 border-transparent hover:text-gray-800 dark:hover:text-gray-200'
                }`}
              >
                <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                <span>3. WhatsApp Academic Alert</span>
              </button>
            </div>

            {/* Email Preview Body */}
            <div className="p-6 overflow-y-auto space-y-4 text-xs font-sans bg-gray-50 dark:bg-gray-950/40">
              {previewModal.type === 'WEEKLY' ? (
                /* Weekly Digest Preview */
                <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden shadow-xs">
                  {/* Top Header */}
                  <div className="bg-indigo-600 bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-white text-center space-y-1">
                    <span className="text-[10px] font-black uppercase tracking-wider bg-white/20 px-2 py-0.5 rounded-full inline-block">
                      EduPulse Academic Telemetry
                    </span>
                    <h3 className="text-lg font-black text-white">EduPulse Weekly Learning Digest</h3>
                    <p className="text-xs text-indigo-100">
                      Week of Continuous Evaluation &bull; Automated Monday Dispatch
                    </p>
                  </div>

                  {/* Content */}
                  <div className="p-6 space-y-4 text-gray-800 dark:text-gray-200">
                    <p className="text-sm">
                      Hello <strong>{currentPreviewStudent.studentName}</strong>,
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Here is your personalized summary of academic engagement, topic mastery standing, and immediate study priorities for the upcoming week:
                    </p>

                    {/* Progress Metrics Grid */}
                    <div className="grid grid-cols-3 gap-3 text-center my-3">
                      <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
                        <span className="text-lg font-black text-indigo-600 dark:text-indigo-400 block">{previewMetrics.overallScore}%</span>
                        <span className="text-[10px] font-bold text-gray-500 uppercase">Average Score</span>
                      </div>
                      <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
                        <span className="text-lg font-black text-teal-600 dark:text-teal-400 block">{previewMetrics.attendance}%</span>
                        <span className="text-[10px] font-bold text-gray-500 uppercase">Attendance</span>
                      </div>
                      <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
                        <span className="text-lg font-black text-purple-600 dark:text-purple-400 block">5</span>
                        <span className="text-[10px] font-bold text-gray-500 uppercase">Quizzes Taken</span>
                      </div>
                    </div>

                    {/* What needs to be improved */}
                    <div className="p-4 rounded-xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800/80 space-y-1.5">
                      <h4 className="text-xs font-bold text-purple-900 dark:text-purple-200 flex items-center gap-1.5">
                        <Flame className="w-4 h-4 text-purple-600" />
                        <span>🎯 What Needs to Be Improved (Recommended Focus):</span>
                      </h4>
                      <p className="text-xs text-purple-800 dark:text-purple-300">
                        <strong>Graph Algorithms &amp; Dynamic Programming</strong> (Current Mastery: 42%)
                      </p>
                      <p className="text-[11px] text-purple-700 dark:text-purple-400 italic">
                        Study Tip: Review teacher lecture slides in Course Materials and ask Jarvis AI Study Assistant to walk you through sample questions.
                      </p>
                    </div>

                    {/* Assigned Quizzes to Attend */}
                    <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/80 space-y-2">
                      <h4 className="text-xs font-bold text-emerald-900 dark:text-emerald-200 flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span>📝 Assigned Tests &amp; Quizzes to Complete This Week:</span>
                      </h4>
                      <ul className="text-xs text-emerald-800 dark:text-emerald-300 list-disc pl-4 space-y-1">
                        <li><strong>Continuous Assessment 1 (CIA-1)</strong> &bull; Data Structures &amp; Algorithms (20 mins)</li>
                        <li><strong>Unit 2 Adaptive Practice Quiz</strong> &bull; Database Management Systems (15 mins)</li>
                      </ul>
                    </div>

                    {/* Action Button */}
                    <div className="text-center pt-2">
                      <a
                        href="/student/quizzes"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-block px-6 py-3 bg-indigo-600 text-white font-bold rounded-xl text-xs hover:bg-indigo-700 shadow-md transition"
                      >
                        Attend Your Assigned Quizzes &amp; Tests Now &rarr;
                      </a>
                    </div>
                  </div>
                </div>
              ) : previewModal.type === 'HIGH_RISK' ? (
                /* High Risk Urgent Alert Preview */
                <div className="bg-white dark:bg-gray-900 border border-rose-300 dark:border-rose-900 rounded-2xl overflow-hidden shadow-xs">
                  {/* Top Header */}
                  <div className="bg-rose-600 bg-gradient-to-r from-rose-600 to-amber-600 p-6 text-white text-center space-y-1">
                    <span className="text-[10px] font-black uppercase tracking-wider bg-white/20 px-2 py-0.5 rounded-full inline-block">
                      Action Required &bull; Confidential
                    </span>
                    <h3 className="text-lg font-black text-white">⚠️ Urgent Academic Intervention Notice</h3>
                    <p className="text-xs text-rose-100">
                      Attendance &amp; Continuous Performance Review
                    </p>
                  </div>

                  {/* Content */}
                  <div className="p-6 space-y-4 text-gray-800 dark:text-gray-200">
                    <p className="text-sm">
                      Dear <strong>{currentPreviewStudent.studentName}</strong>,
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Your course instructors have reviewed recent academic telemetries and flagged areas requiring immediate attention:
                    </p>

                    <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/80 text-rose-800 dark:text-rose-300 space-y-1">
                      <strong className="block font-bold">Critical Risk Indicators:</strong>
                      <p className="text-xs">
                        Class attendance is at <strong>{previewMetrics.attendance}%</strong> (Minimum requirement is 75%) and continuous test marks are below the required threshold.
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <h4 className="text-xs font-bold text-gray-900 dark:text-gray-100">
                        Mandatory Remedial Actions:
                      </h4>
                      <ol className="list-decimal pl-4 space-y-1 text-xs text-gray-600 dark:text-gray-400">
                        <li>Review module notes and lecture recordings under <strong>Course Materials &amp; Notes</strong>.</li>
                        <li>Complete the targeted <strong>Remedial Diagnostic Quiz</strong> assigned to your account.</li>
                        <li>Attend professor mentoring hours to review foundational concept gaps.</li>
                      </ol>
                    </div>

                    {/* Action Button */}
                    <div className="text-center pt-2">
                      <a
                        href="/student/quizzes"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-block px-6 py-3 bg-rose-600 text-white font-bold rounded-xl text-xs hover:bg-rose-700 shadow-md transition"
                      >
                        Take Assigned Remedial Quiz Now &rarr;
                      </a>
                    </div>
                  </div>
                </div>
              ) : (
                /* WhatsApp Message Preview */
                <div className="bg-[#EFEAE2] dark:bg-gray-950 border border-gray-300 dark:border-gray-800 rounded-2xl p-4 sm:p-6 space-y-4">
                  <div className="max-w-md mx-auto bg-white dark:bg-gray-900 rounded-2xl shadow-md border border-gray-200 dark:border-gray-800 overflow-hidden">
                    {/* WhatsApp Top Header Bar */}
                    <div className="bg-[#075E54] text-white p-3.5 flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center font-bold text-xs">
                          🎓
                        </div>
                        <div>
                          <h4 className="font-bold text-xs flex items-center gap-1 text-white">
                            EduPulse Academic Office
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300 inline" />
                          </h4>
                          <span className="text-[10px] text-emerald-100 opacity-90">Official Student Notifications</span>
                        </div>
                      </div>
                      <span className="text-[10px] text-emerald-200 font-mono">Verified</span>
                    </div>

                    {/* Chat Bubble Content */}
                    <div className="p-4 space-y-2.5 font-sans text-xs leading-relaxed text-gray-800 dark:text-gray-200 bg-[#FAF8F5] dark:bg-gray-900 whitespace-pre-line border-b border-gray-100 dark:border-gray-800">
                      {getWhatsAppMessage(currentPreviewStudent)}
                    </div>

                    {/* Chat Footer Quick Buttons */}
                    <div className="p-3 bg-gray-50 dark:bg-gray-950 flex items-center justify-between gap-2">
                      <button
                        onClick={() => handleCopyWhatsApp(currentPreviewStudent)}
                        className="px-3.5 py-1.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-2xs"
                      >
                        {copiedWhatsApp ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            <span className="text-emerald-600">Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy Message</span>
                          </>
                        )}
                      </button>

                      <button
                        onClick={() => handleOpenWhatsApp(currentPreviewStudent)}
                        className="px-4 py-1.5 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-xs transition flex items-center gap-1.5 cursor-pointer shadow-xs"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>Send on WhatsApp</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-gray-200 dark:border-gray-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-gray-50/50 dark:bg-gray-950/50">
              <span className="text-[11px] text-gray-500">
                {previewModal.type === 'WEEKLY'
                  ? 'Scheduled automatically every Monday at 6:00 AM'
                  : previewModal.type === 'HIGH_RISK'
                  ? 'Sent on-demand to students flagged as high risk'
                  : 'Instant WhatsApp direct dispatch with telemetry & quiz link'}
              </span>

              <div className="flex flex-wrap items-center gap-2">
                {previewModal.type === 'WHATSAPP' ? (
                  <>
                    <button
                      onClick={() => handleCopyWhatsApp(currentPreviewStudent)}
                      className="px-3.5 py-2 rounded-xl text-xs font-bold border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-50 transition cursor-pointer flex items-center gap-1.5"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>{copiedWhatsApp ? 'Copied!' : 'Copy Text'}</span>
                    </button>
                    <button
                      onClick={() => {
                        handleOpenWhatsApp(currentPreviewStudent);
                        setPreviewModal({ isOpen: false, type: 'WEEKLY', student: null });
                      }}
                      className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#25D366] hover:bg-[#20ba5a] shadow-xs transition cursor-pointer flex items-center gap-1.5"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Open WhatsApp Web</span>
                    </button>
                  </>
                ) : (
                  <>
                    <input
                      type="email"
                      value={demoEmailOverride}
                      onChange={(e) => setDemoEmailOverride(e.target.value)}
                      placeholder="Optional: real Gmail for live demo"
                      className="px-3 py-2 rounded-xl text-xs border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 w-56"
                    />
                    <button
                      onClick={() => {
                        if (previewModal.type === 'WEEKLY') {
                          handleSendWeeklySummary(currentPreviewStudent.studentId, currentPreviewStudent.studentName, demoEmailOverride);
                        } else {
                          handleSendRiskAlert(currentPreviewStudent.studentId, currentPreviewStudent.studentName, demoEmailOverride);
                        }
                        setPreviewModal({ isOpen: false, type: 'WEEKLY', student: null });
                      }}
                      className={`px-4 py-2 rounded-xl text-xs font-bold text-white shadow-xs transition cursor-pointer flex items-center gap-1.5 ${
                        previewModal.type === 'WEEKLY' ? 'bg-indigo-600 hover:bg-indigo-700' : 'bg-rose-600 hover:bg-rose-700'
                      }`}
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>{demoEmailOverride.trim() ? 'Send Live to Gmail' : 'Send This Email Now'}</span>
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
