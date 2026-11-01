import React, { useState } from 'react';
import {
  ZoomIn,
  ZoomOut,
  Maximize2,
  Minimize2,
  Activity,
  Terminal,
  HelpCircle,
  Award,
  Bot,
  ShieldAlert,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { FLOWCHART_NODES } from './architectureData';

export const FlowchartTab = () => {
  const [activeFlowFilter, setActiveFlowFilter] = useState('ALL'); // 'ALL' | 'QUIZ' | 'EXAM' | 'RAG' | 'RISK' | 'AUTH'
  const [selectedNodeId, setSelectedNodeId] = useState(null);
  const [zoomLevel, setZoomLevel] = useState(1.0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [flowAnimation, setFlowAnimation] = useState(true);

  const handleZoomIn = () => setZoomLevel((prev) => Math.min(Number((prev + 0.15).toFixed(2)), 2.2));
  const handleZoomOut = () => setZoomLevel((prev) => Math.max(Number((prev - 0.15).toFixed(2)), 0.6));
  const handleResetZoom = () => setZoomLevel(1.0);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  const isHighlighted = (flowTags) => {
    if (activeFlowFilter === 'ALL') return true;
    return flowTags.includes(activeFlowFilter);
  };

  return (
    <div className="space-y-5 animate-fade-in">
      {/* FLOW HIGHLIGHTER CONTROLS — PREMIUM GOLD & BRONZE STYLING */}
      <div className="p-4 sm:p-5 rounded-3xl bg-gradient-to-r from-[#1c150c] via-[#241a0e] to-[#1c150c] text-amber-50 border border-amber-500/30 shadow-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5 font-mono">
            <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            <span>Interactive Data Stream Highlighting</span>
          </span>
          <p className="text-xs text-amber-200/80">
            Click any workflow button below to illuminate its exact data journey across microservices and dim unrelated paths.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            onClick={() => setActiveFlowFilter('ALL')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeFlowFilter === 'ALL'
                ? 'bg-amber-600 text-white shadow-md shadow-amber-900/40 ring-1 ring-amber-400'
                : 'bg-[#2b1f11] text-amber-200/70 hover:bg-[#362716] border border-amber-900/40'
            }`}
          >
            All Connections
          </button>

          <button
            onClick={() => setActiveFlowFilter('QUIZ')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeFlowFilter === 'QUIZ'
                ? 'bg-purple-600 text-white shadow-md shadow-purple-900/40 ring-1 ring-purple-400'
                : 'bg-[#2b1f11] text-purple-300 hover:bg-[#362716] border border-purple-900/40'
            }`}
          >
            <HelpCircle className="w-3 h-3" />
            <span>Quiz &rarr; PyTorch AKT</span>
          </button>

          <button
            onClick={() => setActiveFlowFilter('EXAM')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeFlowFilter === 'EXAM'
                ? 'bg-teal-600 text-white shadow-md shadow-teal-900/40 ring-1 ring-teal-400'
                : 'bg-[#2b1f11] text-teal-300 hover:bg-[#362716] border border-teal-900/40'
            }`}
          >
            <Award className="w-3 h-3" />
            <span>Exam Scan &rarr; OCR</span>
          </button>

          <button
            onClick={() => setActiveFlowFilter('RAG')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeFlowFilter === 'RAG'
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-900/40 ring-1 ring-emerald-400'
                : 'bg-[#2b1f11] text-emerald-300 hover:bg-[#362716] border border-emerald-900/40'
            }`}
          >
            <Bot className="w-3 h-3" />
            <span>Lecture PDF &rarr; RAG</span>
          </button>

          <button
            onClick={() => setActiveFlowFilter('RISK')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeFlowFilter === 'RISK'
                ? 'bg-rose-600 text-white shadow-md shadow-rose-900/40 ring-1 ring-rose-400'
                : 'bg-[#2b1f11] text-rose-300 hover:bg-[#362716] border border-rose-900/40'
            }`}
          >
            <ShieldAlert className="w-3 h-3" />
            <span>At-Risk &amp; Digest</span>
          </button>

          <button
            onClick={() => setActiveFlowFilter('AUTH')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeFlowFilter === 'AUTH'
                ? 'bg-amber-600 text-white shadow-md shadow-amber-900/40 ring-1 ring-amber-400'
                : 'bg-[#2b1f11] text-amber-300 hover:bg-[#362716] border border-amber-900/40'
            }`}
          >
            <ShieldCheck className="w-3 h-3" />
            <span>Auth &amp; RBAC</span>
          </button>
        </div>
      </div>

      {/* CANVAS ZOOM & PRESENTATION CONTROLS TOOLBAR */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 bg-[#17130d] border border-amber-900/40 rounded-2xl text-xs shadow-md">
        <div className="flex items-center gap-2">
          <span className="font-bold text-amber-300/80 uppercase tracking-wider text-[11px] font-mono">
            Canvas Zoom:
          </span>
          <button
            onClick={handleZoomOut}
            disabled={zoomLevel <= 0.6}
            className="p-1.5 rounded-lg bg-[#271d12] hover:bg-[#362716] text-amber-200 disabled:opacity-40 transition cursor-pointer border border-amber-900/30"
            title="Zoom Out (-15%)"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <span className="px-2.5 py-1 rounded-md bg-[#271d12] text-amber-400 font-mono font-bold border border-amber-800/40">
            {Math.round(zoomLevel * 100)}%
          </span>
          <button
            onClick={handleZoomIn}
            disabled={zoomLevel >= 2.2}
            className="p-1.5 rounded-lg bg-[#271d12] hover:bg-[#362716] text-amber-200 disabled:opacity-40 transition cursor-pointer border border-amber-900/30"
            title="Zoom In (+15%)"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            onClick={handleResetZoom}
            className="px-2.5 py-1 rounded-lg bg-[#271d12] hover:bg-[#362716] text-amber-300/90 transition cursor-pointer text-[11px] font-semibold border border-amber-900/30"
            title="Reset Zoom to 100%"
          >
            Reset (100%)
          </button>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setFlowAnimation((prev) => !prev)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition cursor-pointer font-bold text-xs border ${
              flowAnimation
                ? 'bg-amber-950/80 text-amber-300 border-amber-600/60 shadow-xs'
                : 'bg-[#271d12] text-amber-400/50 hover:bg-[#362716] border-amber-900/30'
            }`}
            title="Toggle animated data flow pulses"
          >
            <Activity className="w-3.5 h-3.5 text-amber-400" />
            <span>{flowAnimation ? 'Data Stream Active' : 'Data Stream Paused'}</span>
          </button>

          <button
            onClick={toggleFullscreen}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#271d12] hover:bg-[#362716] text-amber-200 border border-amber-900/40 transition cursor-pointer font-bold text-xs shadow-xs"
            title="Expand to Fullscreen presentation mode"
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            <span>{isFullscreen ? 'Exit Fullscreen' : 'Fullscreen Canvas'}</span>
          </button>
        </div>
      </div>

      {/* MAIN SVG FLOWCHART CANVAS (SCROLLABLE & EXPANDABLE) */}
      <div
        className="bg-[#0f0d0a] rounded-3xl p-4 sm:p-6 border border-amber-900/40 shadow-2xl relative overflow-auto no-scrollbar"
        style={{ maxHeight: isFullscreen ? 'calc(100vh - 160px)' : '840px' }}
      >
        <div
          style={{
            transform: `scale(${zoomLevel})`,
            transformOrigin: 'top left',
            width: `${1180 * zoomLevel}px`,
            minHeight: `${760 * zoomLevel}px`,
            transition: 'transform 0.15s ease-out'
          }}
          className="relative"
        >
          <svg
            viewBox="0 0 1180 760"
            className="w-full h-auto select-none"
            style={{ filter: 'drop-shadow(0px 8px 32px rgba(0,0,0,0.8))' }}
          >
            <style>{`
              @keyframes flowDashAnim {
                to { stroke-dashoffset: -20; }
              }
              .active-data-flow {
                stroke-dasharray: 6 3;
                animation: flowDashAnim 1s linear infinite;
              }
            `}</style>

            {/* SVG ARROWHEAD MARKERS */}
            <defs>
              <marker id="arrow-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 9 5 L 0 9 z" fill="#f59e0b" />
              </marker>
              <marker id="arrow-indigo" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 9 5 L 0 9 z" fill="#818cf8" />
              </marker>
              <marker id="arrow-emerald" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 9 5 L 0 9 z" fill="#10b981" />
              </marker>
              <marker id="arrow-purple" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 9 5 L 0 9 z" fill="#c084fc" />
              </marker>
              <marker id="arrow-rose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 9 5 L 0 9 z" fill="#f43f5e" />
              </marker>
              <marker id="arrow-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 9 5 L 0 9 z" fill="#14b8a6" />
              </marker>
            </defs>

            {/* 1. CONTAINER: ACADEMIC WORKFLOWS (TOP AMBER/GOLD BOX) */}
            <g className="transition-opacity duration-300">
              <rect x="50" y="30" width="770" height="105" rx="20" fill="#1f1609" stroke="#d97706" strokeWidth="1.5" strokeDasharray="4 2" opacity="0.9" />
              <text x="70" y="52" fill="#fde68a" fontSize="12" fontWeight="800" letterSpacing="0.05em">
                ACADEMIC WORKFLOWS
              </text>

              {/* 1.1 Exam paper diagnosis */}
              <g onClick={() => setSelectedNodeId('exam_paper_diagnosis')} className="cursor-pointer group" opacity={isHighlighted(['EXAM']) ? 1 : 0.3}>
                <rect x="65" y="65" width="115" height="52" rx="12" fill="#30200d" stroke="#f59e0b" strokeWidth="1.2" />
                <text x="122" y="88" fill="#fef3c7" fontSize="10" fontWeight="bold" textAnchor="middle">Exam paper</text>
                <text x="122" y="102" fill="#fef3c7" fontSize="10" fontWeight="bold" textAnchor="middle">diagnosis</text>
              </g>

              {/* 1.2 Course materials RAG */}
              <g onClick={() => setSelectedNodeId('course_materials_rag')} className="cursor-pointer group" opacity={isHighlighted(['RAG']) ? 1 : 0.3}>
                <rect x="195" y="65" width="115" height="52" rx="12" fill="#30200d" stroke="#f59e0b" strokeWidth="1.2" />
                <text x="252" y="88" fill="#fef3c7" fontSize="10" fontWeight="bold" textAnchor="middle">Course materials</text>
                <text x="252" y="102" fill="#fbbf24" fontSize="10" fontWeight="bold" textAnchor="middle">RAG</text>
              </g>

              {/* 1.3 Quiz attempts */}
              <g onClick={() => setSelectedNodeId('quiz_attempts')} className="cursor-pointer group" opacity={isHighlighted(['QUIZ']) ? 1 : 0.3}>
                <rect x="325" y="65" width="110" height="52" rx="12" fill="#30200d" stroke="#f59e0b" strokeWidth="1.2" />
                <text x="380" y="88" fill="#fef3c7" fontSize="10" fontWeight="bold" textAnchor="middle">Quiz</text>
                <text x="380" y="102" fill="#fef3c7" fontSize="10" fontWeight="bold" textAnchor="middle">attempts</text>
              </g>

              {/* 1.4 Academic data import */}
              <g onClick={() => setSelectedNodeId('academic_data_import')} className="cursor-pointer group" opacity={isHighlighted(['AUTH']) ? 1 : 0.3}>
                <rect x="450" y="65" width="115" height="52" rx="12" fill="#30200d" stroke="#f59e0b" strokeWidth="1.2" />
                <text x="507" y="88" fill="#fef3c7" fontSize="10" fontWeight="bold" textAnchor="middle">Academic</text>
                <text x="507" y="102" fill="#fef3c7" fontSize="10" fontWeight="bold" textAnchor="middle">data import</text>
              </g>

              {/* 1.5 Adaptive quizzes [QuizService.java] */}
              <g onClick={() => setSelectedNodeId('adaptive_quizzes')} className="cursor-pointer group" opacity={isHighlighted(['QUIZ']) ? 1 : 0.3}>
                <rect x="580" y="65" width="115" height="52" rx="12" fill="#30200d" stroke="#f59e0b" strokeWidth="1.2" />
                <text x="637" y="86" fill="#fef3c7" fontSize="10" fontWeight="bold" textAnchor="middle">Adaptive quizzes</text>
                <text x="637" y="101" fill="#cbd5e1" fontSize="8" fontStyle="italic" textAnchor="middle">[QuizService.java]</text>
              </g>

              {/* 1.6 Topics & subjects [Topic.java] */}
              <g onClick={() => setSelectedNodeId('topics_subjects')} className="cursor-pointer group" opacity={isHighlighted(['QUIZ', 'EXAM']) ? 1 : 0.3}>
                <rect x="710" y="65" width="95" height="52" rx="12" fill="#30200d" stroke="#f59e0b" strokeWidth="1.2" />
                <text x="757" y="86" fill="#fef3c7" fontSize="10" fontWeight="bold" textAnchor="middle">Topics &amp; subjects</text>
                <text x="757" y="101" fill="#cbd5e1" fontSize="8" fontStyle="italic" textAnchor="middle">[Topic.java]</text>
              </g>
            </g>

            {/* 2. CONTAINER: LEARNING INTELLIGENCE (MIDDLE-LEFT EMERALD BOX) */}
            <g className="transition-opacity duration-300">
              <rect x="50" y="180" width="530" height="365" rx="20" fill="#081a12" stroke="#10b981" strokeWidth="1.5" strokeDasharray="4 2" opacity="0.9" />
              <text x="70" y="202" fill="#34d399" fontSize="12" fontWeight="800" letterSpacing="0.05em">
                LEARNING INTELLIGENCE &amp; COGNITIVE TRACING
              </text>

              {/* 2.1 Learning dashboards */}
              <g onClick={() => setSelectedNodeId('learning_dashboards')} className="cursor-pointer group" opacity={isHighlighted(['QUIZ', 'EXAM', 'RISK']) ? 1 : 0.3}>
                <rect x="110" y="220" width="135" height="48" rx="12" fill="#132e22" stroke="#10b981" strokeWidth="1.2" />
                <text x="177" y="249" fill="#a7f3d0" fontSize="11" fontWeight="bold" textAnchor="middle">Learning dashboards</text>
              </g>

              {/* 2.2 AI tutor orchestration */}
              <g onClick={() => setSelectedNodeId('ai_tutor_orchestration')} className="cursor-pointer group" opacity={isHighlighted(['RAG', 'EXAM']) ? 1 : 0.3}>
                <rect x="310" y="220" width="145" height="48" rx="12" fill="#132e22" stroke="#10b981" strokeWidth="1.2" />
                <text x="382" y="249" fill="#a7f3d0" fontSize="11" fontWeight="bold" textAnchor="middle">AI tutor orchestration</text>
              </g>

              {/* 2.3 Topic mastery */}
              <g onClick={() => setSelectedNodeId('topic_mastery')} className="cursor-pointer group" opacity={isHighlighted(['QUIZ', 'EXAM']) ? 1 : 0.3}>
                <rect x="70" y="320" width="115" height="48" rx="12" fill="#132e22" stroke="#10b981" strokeWidth="1.2" />
                <text x="127" y="349" fill="#a7f3d0" fontSize="11" fontWeight="bold" textAnchor="middle">Topic mastery</text>
              </g>

              {/* 2.4 Study recommendations */}
              <g onClick={() => setSelectedNodeId('study_recommendations')} className="cursor-pointer group" opacity={isHighlighted(['QUIZ', 'EXAM']) ? 1 : 0.3}>
                <rect x="210" y="320" width="135" height="48" rx="12" fill="#132e22" stroke="#10b981" strokeWidth="1.2" />
                <text x="277" y="349" fill="#a7f3d0" fontSize="11" fontWeight="bold" textAnchor="middle">Study recommendations</text>
              </g>

              {/* 2.5 AKT & BKT tracing [AktService.java] */}
              <g onClick={() => setSelectedNodeId('akt_bkt_tracing')} className="cursor-pointer group" opacity={isHighlighted(['QUIZ']) ? 1 : 0.3}>
                <rect x="375" y="320" width="150" height="52" rx="12" fill="#132e22" stroke="#10b981" strokeWidth="1.2" />
                <text x="450" y="343" fill="#a7f3d0" fontSize="10" fontWeight="bold" textAnchor="middle">AKT &amp; BKT tracing</text>
                <text x="450" y="358" fill="#94a3b8" fontSize="8" fontStyle="italic" textAnchor="middle">[AktService.java]</text>
              </g>

              {/* 2.6 At-risk predictions */}
              <g onClick={() => setSelectedNodeId('at_risk_predictions')} className="cursor-pointer group" opacity={isHighlighted(['RISK']) ? 1 : 0.3}>
                <rect x="180" y="445" width="125" height="48" rx="12" fill="#132e22" stroke="#10b981" strokeWidth="1.2" />
                <text x="242" y="474" fill="#a7f3d0" fontSize="10" fontWeight="bold" textAnchor="middle">At-risk predictions</text>
              </g>

              {/* 2.7 Mastery records [TopicMastery.java] */}
              <g onClick={() => setSelectedNodeId('mastery_records')} className="cursor-pointer group" opacity={isHighlighted(['QUIZ']) ? 1 : 0.3}>
                <rect x="330" y="445" width="115" height="52" rx="12" fill="#132e22" stroke="#10b981" strokeWidth="1.2" />
                <text x="387" y="468" fill="#a7f3d0" fontSize="10" fontWeight="bold" textAnchor="middle">Mastery records</text>
                <text x="387" y="483" fill="#94a3b8" fontSize="8" fontStyle="italic" textAnchor="middle">[TopicMastery.java]</text>
              </g>

              {/* 2.8 AKT inference service [akt_inference.py :8001] */}
              <g onClick={() => setSelectedNodeId('akt_inference_service')} className="cursor-pointer group" opacity={isHighlighted(['QUIZ']) ? 1 : 0.3}>
                <rect x="460" y="445" width="105" height="52" rx="12" fill="#201133" stroke="#c084fc" strokeWidth="1.5" />
                <text x="512" y="468" fill="#e9d5ff" fontSize="9" fontWeight="bold" textAnchor="middle">AKT inference</text>
                <text x="512" y="483" fill="#c084fc" fontSize="8" fontStyle="italic" textAnchor="middle">[akt_inference.py :8001]</text>
              </g>
            </g>

            {/* 3. CONTAINER: USER EXPERIENCE (RIGHT INDIGO BOX) */}
            <g className="transition-opacity duration-300">
              {/* Students & faculty Actor Circle */}
              <g onClick={() => setSelectedNodeId('students_faculty')} className="cursor-pointer group" opacity={isHighlighted(['QUIZ', 'EXAM', 'RAG', 'RISK', 'AUTH']) ? 1 : 0.3}>
                <circle cx="1020" cy="80" r="38" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2" />
                <text x="1020" y="77" fill="#e0e7ff" fontSize="11" fontWeight="bold" textAnchor="middle">Students</text>
                <text x="1020" y="91" fill="#e0e7ff" fontSize="11" fontWeight="bold" textAnchor="middle">&amp; faculty</text>
              </g>

              {/* User Experience Container */}
              <rect x="890" y="180" width="260" height="230" rx="20" fill="#0f172a" stroke="#818cf8" strokeWidth="1.5" strokeDasharray="4 2" opacity="0.9" />
              <text x="910" y="202" fill="#a5b4fc" fontSize="12" fontWeight="800" letterSpacing="0.05em">
                USER EXPERIENCE (CLIENT)
              </text>

              {/* 3.1 React application [App.jsx :5173] */}
              <g onClick={() => setSelectedNodeId('react_application')} className="cursor-pointer group" opacity={isHighlighted(['QUIZ', 'EXAM', 'RAG', 'RISK', 'AUTH']) ? 1 : 0.3}>
                <rect x="925" y="220" width="190" height="52" rx="12" fill="#1e293b" stroke="#818cf8" strokeWidth="1.5" />
                <text x="1020" y="243" fill="#e0e7ff" fontSize="11" fontWeight="bold" textAnchor="middle">React application</text>
                <text x="1020" y="258" fill="#94a3b8" fontSize="9" fontStyle="italic" textAnchor="middle">[App.jsx :5173]</text>
              </g>

              {/* 3.2 Authentication state [AuthContext.jsx] */}
              <g onClick={() => setSelectedNodeId('auth_state')} className="cursor-pointer group" opacity={isHighlighted(['AUTH']) ? 1 : 0.3}>
                <rect x="910" y="325" width="105" height="52" rx="12" fill="#1e293b" stroke="#818cf8" strokeWidth="1.2" />
                <text x="962" y="347" fill="#e0e7ff" fontSize="9" fontWeight="bold" textAnchor="middle">Authentication state</text>
                <text x="962" y="362" fill="#94a3b8" fontSize="8" fontStyle="italic" textAnchor="middle">[AuthContext.jsx]</text>
              </g>

              {/* 3.3 API client [client.js] */}
              <g onClick={() => setSelectedNodeId('api_client')} className="cursor-pointer group" opacity={isHighlighted(['QUIZ', 'EXAM', 'RAG', 'RISK', 'AUTH']) ? 1 : 0.3}>
                <rect x="1035" y="325" width="95" height="52" rx="12" fill="#1e293b" stroke="#818cf8" strokeWidth="1.2" />
                <text x="1082" y="347" fill="#e0e7ff" fontSize="10" fontWeight="bold" textAnchor="middle">API client</text>
                <text x="1082" y="362" fill="#94a3b8" fontSize="8" fontStyle="italic" textAnchor="middle">[client.js]</text>
              </g>
            </g>

            {/* 4. CONTAINER: PLATFORM SERVICES (BOTTOM-RIGHT ROSE BOX) */}
            <g className="transition-opacity duration-300">
              <rect x="620" y="520" width="300" height="195" rx="20" fill="#1f1118" stroke="#f43f5e" strokeWidth="1.5" strokeDasharray="4 2" opacity="0.9" />
              <text x="640" y="542" fill="#fda4af" fontSize="12" fontWeight="800" letterSpacing="0.05em">
                PLATFORM SERVICES (SPRING BOOT :8080)
              </text>

              {/* 4.1 Weekly learning digests */}
              <g onClick={() => setSelectedNodeId('weekly_digests')} className="cursor-pointer group" opacity={isHighlighted(['RISK']) ? 1 : 0.3}>
                <rect x="640" y="565" width="125" height="50" rx="12" fill="#38131e" stroke="#f43f5e" strokeWidth="1.2" />
                <text x="702" y="587" fill="#fecdd3" fontSize="10" fontWeight="bold" textAnchor="middle">Weekly learning</text>
                <text x="702" y="602" fill="#fecdd3" fontSize="10" fontWeight="bold" textAnchor="middle">digests (Email)</text>
              </g>

              {/* 4.2 REST controllers */}
              <g onClick={() => setSelectedNodeId('rest_controllers')} className="cursor-pointer group" opacity={isHighlighted(['QUIZ', 'EXAM', 'RAG', 'RISK', 'AUTH']) ? 1 : 0.3}>
                <rect x="785" y="565" width="115" height="50" rx="12" fill="#38131e" stroke="#f43f5e" strokeWidth="1.2" />
                <text x="842" y="594" fill="#fecdd3" fontSize="10" fontWeight="bold" textAnchor="middle">REST controllers</text>
              </g>

              {/* 4.3 Login & registration [AuthService.java] */}
              <g onClick={() => setSelectedNodeId('auth_service')} className="cursor-pointer group" opacity={isHighlighted(['AUTH']) ? 1 : 0.3}>
                <rect x="765" y="640" width="135" height="52" rx="12" fill="#38131e" stroke="#f43f5e" strokeWidth="1.2" />
                <text x="832" y="662" fill="#fecdd3" fontSize="10" fontWeight="bold" textAnchor="middle">Login &amp; registration</text>
                <text x="832" y="677" fill="#94a3b8" fontSize="8" fontStyle="italic" textAnchor="middle">[AuthService.java]</text>
              </g>
            </g>

            {/* 5. DATABASE CYLINDER: ACADEMIC DATA STORE (TEAL CYLINDER) */}
            <g onClick={() => setSelectedNodeId('academic_data_store')} className="cursor-pointer group transition-opacity duration-300" opacity={isHighlighted(['QUIZ', 'EXAM', 'RAG', 'RISK', 'AUTH']) ? 1 : 0.3}>
              <rect x="370" y="630" width="155" height="75" rx="18" fill="#0f2628" stroke="#14b8a6" strokeWidth="2" />
              <ellipse cx="447" cy="630" rx="77" ry="10" fill="#134e4a" stroke="#14b8a6" strokeWidth="2" />
              <text x="447" y="665" fill="#ccfbf1" fontSize="11" fontWeight="bold" textAnchor="middle">Academic data store</text>
              <text x="447" y="682" fill="#2dd4bf" fontSize="10" fontStyle="italic" textAnchor="middle">[MySQL 8.0 :3306]</text>
            </g>

            {/* 6. DIRECTIONAL DATA FLOW PATHS WITH ACTIVE FLOW ANIMATION */}
            {/* Flow: Students & faculty -> use -> React application */}
            <path
              d="M 1020 118 L 1020 220"
              stroke="#818cf8"
              strokeWidth="1.8"
              fill="none"
              markerEnd="url(#arrow-indigo)"
              className={flowAnimation && isHighlighted(['QUIZ', 'EXAM', 'RAG', 'RISK', 'AUTH']) ? 'active-data-flow' : ''}
              opacity={isHighlighted(['QUIZ', 'EXAM', 'RAG', 'RISK', 'AUTH']) ? 1 : 0.15}
            />
            <rect x="1005" y="155" width="30" height="16" rx="4" fill="#1e1b4b" />
            <text x="1020" y="167" fill="#c7d2fe" fontSize="9" fontWeight="bold" textAnchor="middle">use</text>

            {/* Flow: React application -> provides auth -> Authentication state */}
            <path
              d="M 975 272 L 962 325"
              stroke="#818cf8"
              strokeWidth="1.5"
              fill="none"
              markerEnd="url(#arrow-indigo)"
              className={flowAnimation && isHighlighted(['AUTH']) ? 'active-data-flow' : ''}
              opacity={isHighlighted(['AUTH']) ? 1 : 0.15}
            />
            <text x="940" y="302" fill="#94a3b8" fontSize="8">provides auth</text>

            {/* Flow: React application -> requests data -> API client */}
            <path
              d="M 1065 272 L 1082 325"
              stroke="#818cf8"
              strokeWidth="1.5"
              fill="none"
              markerEnd="url(#arrow-indigo)"
              className={flowAnimation && isHighlighted(['QUIZ', 'EXAM', 'RAG', 'RISK', 'AUTH']) ? 'active-data-flow' : ''}
              opacity={isHighlighted(['QUIZ', 'EXAM', 'RAG', 'RISK', 'AUTH']) ? 1 : 0.15}
            />
            <text x="1080" y="302" fill="#94a3b8" fontSize="8">requests data</text>

            {/* Flow: API client -> calls REST -> REST controllers */}
            <path
              d="M 1082 377 L 1082 590 L 900 590"
              stroke="#f43f5e"
              strokeWidth="1.8"
              fill="none"
              markerEnd="url(#arrow-rose)"
              className={flowAnimation && isHighlighted(['QUIZ', 'EXAM', 'RAG', 'RISK', 'AUTH']) ? 'active-data-flow' : ''}
              opacity={isHighlighted(['QUIZ', 'EXAM', 'RAG', 'RISK', 'AUTH']) ? 1 : 0.15}
            />
            <rect x="1010" y="580" width="60" height="16" rx="4" fill="#38131e" />
            <text x="1040" y="592" fill="#fecdd3" fontSize="8" fontWeight="bold" textAnchor="middle">calls REST</text>

            {/* Flow: REST controllers -> authenticates -> Login & registration */}
            <path
              d="M 842 615 L 842 640"
              stroke="#f43f5e"
              strokeWidth="1.5"
              fill="none"
              markerEnd="url(#arrow-rose)"
              className={flowAnimation && isHighlighted(['AUTH']) ? 'active-data-flow' : ''}
              opacity={isHighlighted(['AUTH']) ? 1 : 0.15}
            />

            {/* Flow: Login & registration -> authenticates -> Academic data store */}
            <path
              d="M 765 670 L 525 670"
              stroke="#14b8a6"
              strokeWidth="1.8"
              fill="none"
              markerEnd="url(#arrow-teal)"
              className={flowAnimation && isHighlighted(['AUTH']) ? 'active-data-flow' : ''}
              opacity={isHighlighted(['AUTH']) ? 1 : 0.15}
            />
            <rect x="620" y="660" width="75" height="16" rx="4" fill="#0f2628" />
            <text x="657" y="672" fill="#5eead4" fontSize="8" fontWeight="bold" textAnchor="middle">authenticates</text>

            {/* Flow: Exam paper diagnosis -> updates weak topics -> Topic mastery */}
            <path
              d="M 122 117 L 122 320"
              stroke="#f59e0b"
              strokeWidth="1.8"
              fill="none"
              markerEnd="url(#arrow-amber)"
              className={flowAnimation && isHighlighted(['EXAM']) ? 'active-data-flow' : ''}
              opacity={isHighlighted(['EXAM']) ? 1 : 0.15}
            />
            <rect x="80" y="150" width="95" height="16" rx="4" fill="#292011" />
            <text x="127" y="162" fill="#fde68a" fontSize="8" fontWeight="bold" textAnchor="middle">updates weak topics</text>

            {/* Flow: Exam paper diagnosis -> records diagnoses -> Academic data store */}
            <path
              d="M 70 117 L 30 117 L 30 680 L 370 680"
              stroke="#f59e0b"
              strokeWidth="1.5"
              fill="none"
              strokeDasharray="4 2"
              markerEnd="url(#arrow-amber)"
              className={flowAnimation && isHighlighted(['EXAM']) ? 'active-data-flow' : ''}
              opacity={isHighlighted(['EXAM']) ? 1 : 0.15}
            />
            <rect x="15" y="400" width="90" height="16" rx="4" fill="#292011" />
            <text x="60" y="412" fill="#fde68a" fontSize="8" textAnchor="middle">records diagnoses</text>

            {/* Flow: Course materials RAG -> grounds responses -> AI tutor orchestration */}
            <path
              d="M 252 117 L 252 145 L 382 145 L 382 220"
              stroke="#10b981"
              strokeWidth="1.8"
              fill="none"
              markerEnd="url(#arrow-emerald)"
              className={flowAnimation && isHighlighted(['RAG']) ? 'active-data-flow' : ''}
              opacity={isHighlighted(['RAG']) ? 1 : 0.15}
            />
            <rect x="290" y="137" width="95" height="16" rx="4" fill="#132e22" />
            <text x="337" y="149" fill="#a7f3d0" fontSize="8" fontWeight="bold" textAnchor="middle">grounds responses</text>

            {/* Flow: Course materials RAG -> stores materials -> Academic data store */}
            <path
              d="M 290 117 L 290 135 L 50 135 L 50 655 L 370 655"
              stroke="#14b8a6"
              strokeWidth="1.5"
              fill="none"
              strokeDasharray="4 2"
              markerEnd="url(#arrow-teal)"
              className={flowAnimation && isHighlighted(['RAG']) ? 'active-data-flow' : ''}
              opacity={isHighlighted(['RAG']) ? 1 : 0.15}
            />
            <rect x="60" y="580" width="80" height="16" rx="4" fill="#0f2628" />
            <text x="100" y="592" fill="#5eead4" fontSize="8" textAnchor="middle">stores materials</text>

            {/* Flow: Quiz attempts -> provides attempt history -> AKT & BKT tracing */}
            <path
              d="M 380 117 L 380 160 L 450 160 L 450 320"
              stroke="#c084fc"
              strokeWidth="1.8"
              fill="none"
              markerEnd="url(#arrow-purple)"
              className={flowAnimation && isHighlighted(['QUIZ']) ? 'active-data-flow' : ''}
              opacity={isHighlighted(['QUIZ']) ? 1 : 0.15}
            />
            <rect x="390" y="170" width="115" height="16" rx="4" fill="#201133" />
            <text x="447" y="182" fill="#e9d5ff" fontSize="8" fontWeight="bold" textAnchor="middle">provides attempt history</text>

            {/* Flow: Quiz attempts -> uses quiz data -> Academic data store */}
            <path
              d="M 400 117 L 400 630"
              stroke="#14b8a6"
              strokeWidth="1.5"
              fill="none"
              markerEnd="url(#arrow-teal)"
              className={flowAnimation && isHighlighted(['QUIZ']) ? 'active-data-flow' : ''}
              opacity={isHighlighted(['QUIZ']) ? 1 : 0.15}
            />
            <rect x="360" y="570" width="70" height="16" rx="4" fill="#0f2628" />
            <text x="395" y="582" fill="#5eead4" fontSize="8" textAnchor="middle">uses quiz data</text>

            {/* Flow: Academic data import -> imports records -> Academic data store */}
            <path
              d="M 507 117 L 507 630"
              stroke="#f59e0b"
              strokeWidth="1.5"
              fill="none"
              markerEnd="url(#arrow-amber)"
              className={flowAnimation && isHighlighted(['AUTH']) ? 'active-data-flow' : ''}
              opacity={isHighlighted(['AUTH']) ? 1 : 0.15}
            />
            <rect x="475" y="400" width="75" height="16" rx="4" fill="#292011" />
            <text x="512" y="412" fill="#fde68a" fontSize="8" textAnchor="middle">imports records</text>

            {/* Flow: Adaptive quizzes -> persists curriculum -> Academic data store */}
            <path
              d="M 637 117 L 637 495 L 450 495 L 450 630"
              stroke="#f59e0b"
              strokeWidth="1.5"
              fill="none"
              markerEnd="url(#arrow-amber)"
              className={flowAnimation && isHighlighted(['QUIZ']) ? 'active-data-flow' : ''}
              opacity={isHighlighted(['QUIZ']) ? 1 : 0.15}
            />
            <rect x="520" y="505" width="95" height="16" rx="4" fill="#292011" />
            <text x="567" y="517" fill="#fde68a" fontSize="8" textAnchor="middle">persists curriculum</text>

            {/* Flow: Topics & subjects -> persists curriculum -> Academic data store */}
            <path
              d="M 757 117 L 757 480 L 460 480 L 460 630"
              stroke="#f59e0b"
              strokeWidth="1.2"
              fill="none"
              strokeDasharray="4 2"
              markerEnd="url(#arrow-amber)"
              className={flowAnimation && isHighlighted(['QUIZ', 'EXAM']) ? 'active-data-flow' : ''}
              opacity={isHighlighted(['QUIZ', 'EXAM']) ? 1 : 0.15}
            />

            {/* Flow: Learning dashboards -> reads mastery -> Topic mastery */}
            <path
              d="M 177 268 L 127 320"
              stroke="#10b981"
              strokeWidth="1.5"
              fill="none"
              markerEnd="url(#arrow-emerald)"
              className={flowAnimation && isHighlighted(['QUIZ', 'EXAM']) ? 'active-data-flow' : ''}
              opacity={isHighlighted(['QUIZ', 'EXAM']) ? 1 : 0.15}
            />
            <text x="110" y="295" fill="#a7f3d0" fontSize="8">reads mastery</text>

            {/* Flow: Learning dashboards -> reads recommendations -> Study recommendations */}
            <path
              d="M 177 268 L 277 320"
              stroke="#10b981"
              strokeWidth="1.5"
              fill="none"
              markerEnd="url(#arrow-emerald)"
              className={flowAnimation && isHighlighted(['QUIZ', 'EXAM']) ? 'active-data-flow' : ''}
              opacity={isHighlighted(['QUIZ', 'EXAM']) ? 1 : 0.15}
            />
            <text x="210" y="295" fill="#a7f3d0" fontSize="8">reads recommendations</text>

            {/* Flow: AI tutor orchestration -> requests predictions -> AKT & BKT tracing */}
            <path
              d="M 382 268 L 450 320"
              stroke="#10b981"
              strokeWidth="1.5"
              fill="none"
              markerEnd="url(#arrow-emerald)"
              className={flowAnimation && isHighlighted(['RAG', 'QUIZ']) ? 'active-data-flow' : ''}
              opacity={isHighlighted(['RAG', 'QUIZ']) ? 1 : 0.15}
            />
            <text x="410" y="295" fill="#a7f3d0" fontSize="8">requests predictions</text>

            {/* Flow: AKT & BKT tracing -> requests predictions -> AKT inference service */}
            <path
              d="M 450 372 L 512 445"
              stroke="#c084fc"
              strokeWidth="1.8"
              fill="none"
              markerEnd="url(#arrow-purple)"
              className={flowAnimation && isHighlighted(['QUIZ']) ? 'active-data-flow' : ''}
              opacity={isHighlighted(['QUIZ']) ? 1 : 0.15}
            />
            <rect x="470" y="398" width="100" height="16" rx="4" fill="#201133" />
            <text x="520" y="410" fill="#e9d5ff" fontSize="8" fontWeight="bold" textAnchor="middle">requests predictions</text>

            {/* Flow: AKT & BKT tracing -> uses fallback state -> Mastery records */}
            <path
              d="M 450 372 L 387 445"
              stroke="#10b981"
              strokeWidth="1.5"
              fill="none"
              strokeDasharray="4 2"
              markerEnd="url(#arrow-emerald)"
              className={flowAnimation && isHighlighted(['QUIZ']) ? 'active-data-flow' : ''}
              opacity={isHighlighted(['QUIZ']) ? 1 : 0.15}
            />
            <text x="355" y="410" fill="#a7f3d0" fontSize="8">uses fallback state</text>

            {/* Flow: Mastery records -> Academic data store */}
            <path
              d="M 387 497 L 387 630"
              stroke="#14b8a6"
              strokeWidth="1.5"
              fill="none"
              markerEnd="url(#arrow-teal)"
              className={flowAnimation && isHighlighted(['QUIZ']) ? 'active-data-flow' : ''}
              opacity={isHighlighted(['QUIZ']) ? 1 : 0.15}
            />

            {/* Flow: At-risk predictions -> uses academic signals -> Academic data store */}
            <path
              d="M 242 493 L 242 660 L 370 660"
              stroke="#f43f5e"
              strokeWidth="1.5"
              fill="none"
              markerEnd="url(#arrow-rose)"
              className={flowAnimation && isHighlighted(['RISK']) ? 'active-data-flow' : ''}
              opacity={isHighlighted(['RISK']) ? 1 : 0.15}
            />
            <rect x="235" y="590" width="100" height="16" rx="4" fill="#38131e" />
            <text x="285" y="602" fill="#fecdd3" fontSize="8" textAnchor="middle">uses academic signals</text>

            {/* Flow: Weekly learning digests -> summarizes learning -> Academic data store */}
            <path
              d="M 640 590 L 480 590 L 480 630"
              stroke="#f43f5e"
              strokeWidth="1.5"
              fill="none"
              markerEnd="url(#arrow-rose)"
              className={flowAnimation && isHighlighted(['RISK']) ? 'active-data-flow' : ''}
              opacity={isHighlighted(['RISK']) ? 1 : 0.15}
            />
            <rect x="500" y="582" width="95" height="16" rx="4" fill="#38131e" />
            <text x="547" y="594" fill="#fecdd3" fontSize="8" textAnchor="middle">summarizes learning</text>
          </svg>
        </div>
      </div>

      {/* COMPONENT INSPECTOR DRAWER (WHEN ANY NODE IN FLOWCHART IS CLICKED) */}
      {selectedNodeId && FLOWCHART_NODES[selectedNodeId] && (
        <div className="p-6 rounded-3xl bg-[#17130d] border-2 border-amber-500/80 shadow-2xl space-y-4 animate-scale-up text-amber-50">
          <div className="flex items-center justify-between border-b border-amber-900/40 pb-3">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-2xl bg-amber-950/80 text-amber-400 border border-amber-700/50">
                <Terminal className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-amber-100">
                  {FLOWCHART_NODES[selectedNodeId].name}
                </h3>
                <p className="text-xs text-amber-400 font-mono">
                  {FLOWCHART_NODES[selectedNodeId].group} &bull; {FLOWCHART_NODES[selectedNodeId].type}
                </p>
              </div>
            </div>

            <button
              onClick={() => setSelectedNodeId(null)}
              className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-[#271d12] text-amber-300 hover:bg-[#362716] cursor-pointer border border-amber-900/40"
            >
              Close Spec
            </button>
          </div>

          <p className="text-xs text-amber-200/90 leading-relaxed">
            {FLOWCHART_NODES[selectedNodeId].summary}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
            <div className="p-3 rounded-2xl bg-[#0f0d0a] border border-amber-900/40 space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 font-mono">
                Source Code File
              </span>
              <p className="text-xs font-mono text-amber-200 truncate">
                {FLOWCHART_NODES[selectedNodeId].fileRef}
              </p>
            </div>

            <div className="p-3 rounded-2xl bg-[#0f0d0a] border border-amber-900/40 space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-teal-400 font-mono">
                Incoming Data Signals
              </span>
              <p className="text-xs text-slate-300 truncate">
                {FLOWCHART_NODES[selectedNodeId].incoming.join(', ')}
              </p>
            </div>

            <div className="p-3 rounded-2xl bg-[#0f0d0a] border border-amber-900/40 space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-rose-400 font-mono">
                Outgoing Action / Dispatch
              </span>
              <p className="text-xs text-slate-300 truncate">
                {FLOWCHART_NODES[selectedNodeId].outgoing.join(', ')}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
