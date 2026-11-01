import React from 'react';
import {
  Layers,
  Server,
  Database,
  Cpu,
  Monitor,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Zap,
  Code2,
  Terminal,
  Network
} from 'lucide-react';

export const MapTab = () => {
  const tiers = [
    {
      tierNumber: 'Tier 1',
      title: 'Client Presentation Tier',
      subtitle: 'Vite React 18 Single-Page Application (SPA)',
      port: 'Port 5173 (Development) / Nginx Edge',
      badgeColor: 'border-indigo-500/40 bg-indigo-500/10 text-indigo-300',
      icon: Monitor,
      components: [
        { name: 'Routing & Layout Guards', ref: 'frontend/src/App.jsx & ProtectedRoute.jsx', desc: 'Enforces role-based view isolation for STUDENT, TEACHER, and ADMIN.' },
        { name: 'AuthContext & Session Store', ref: 'frontend/src/context/AuthContext.jsx', desc: 'Maintains JWT in localStorage, handles silent refreshes and reactive state.' },
        { name: 'API Client & Interceptor', ref: 'frontend/src/api/client.js', desc: 'Appends Bearer authorization headers and intercepts expired token responses.' },
        { name: 'Interactive Dashboards', ref: 'frontend/src/pages/*', desc: 'Renders Recharts telemetry, KaTeX math formulas, and webcam/PDF exam scanners.' }
      ]
    },
    {
      tierNumber: 'Tier 2',
      title: 'Transactional & Business Logic Tier',
      subtitle: 'Java 21 · Spring Boot 3.4 Micro-Engine',
      port: 'Port 8080 (REST API)',
      badgeColor: 'border-rose-500/40 bg-rose-500/10 text-rose-300',
      icon: Server,
      components: [
        { name: 'Security Filter & JWT Claims', ref: 'com.edupulse.security.JwtAuthFilter', desc: 'HMAC-SHA256 signature verification and stateless SecurityContext injection.' },
        { name: 'Curriculum & Assessment Engines', ref: 'com.edupulse.service.QuizService', desc: 'Manages adaptive testing, question pools, and time-stamped interaction history.' },
        { name: 'Cognitive Orchestrator (AKT/BKT)', ref: 'com.edupulse.service.AktService', desc: 'Bridges Spring Boot with FastAPI PyTorch microservice with BKT fallback.' },
        { name: 'Semantic RAG Grounding Engine', ref: 'com.edupulse.service.RagService', desc: 'Chunks faculty lecture PDFs and conditions Gemini 2.5 Flash Socratic responses.' }
      ]
    },
    {
      tierNumber: 'Tier 3',
      title: 'Deep Neural & Predictive ML Compute Tier',
      subtitle: 'FastAPI Python 3.13 + PyTorch Neural Engine',
      port: 'Port 8001 (Inference Engine)',
      badgeColor: 'border-purple-500/40 bg-purple-500/10 text-purple-300',
      icon: Cpu,
      components: [
        { name: 'PyTorch Attentive Knowledge Tracing', ref: 'ml-service/akt_model.py', desc: 'Multi-head self-attention network with monotonic exponential forgetting decay.' },
        { name: 'Early Warning Risk Ensemble', ref: 'ml-service/main.py', desc: 'Random Forest + Gradient Boosting evaluating attendance dips and failure rates.' },
        { name: 'Checkpoint & State Validator', ref: 'ml-service/checkpoints/*', desc: 'Preserves trained weight tensors and validates incoming question ID ranges.' },
        { name: 'Async High-Throughput Worker', ref: 'Uvicorn ASGI Server', desc: 'Non-blocking tensor processing returning calibrated mastery probabilities [0.0 - 1.0].' }
      ]
    },
    {
      tierNumber: 'Tier 4',
      title: 'Persistent Storage & Relational Layer',
      subtitle: 'MySQL 8.0 ACID Relational Database',
      port: 'Port 3306 (InnoDB Engine)',
      badgeColor: 'border-teal-500/40 bg-teal-500/10 text-teal-300',
      icon: Database,
      components: [
        { name: 'Master Roster & Identity Records', ref: 'tables: users, classes, cohorts', desc: 'Transactional user authentication, role profiles, and cohort registrations.' },
        { name: 'Knowledge Tracing History', ref: 'tables: topic_mastery, quiz_attempts', desc: 'Historical mastery progressions with model audit tags (AKT vs BKT).' },
        { name: 'Curriculum & Evaluation Storage', ref: 'tables: topics, quizzes, exam_papers', desc: 'Curriculum prerequisite graphs, exam PDFs, and OCR mistake diagnoses.' },
        { name: 'Audit & Compliance Trails', ref: 'tables: audit_logs', desc: 'Tracks institutional actions, permission changes, and marks updates.' }
      ]
    }
  ];

  return (
    <div className="space-y-6 animate-fade-in text-amber-50">
      {/* TIER ARCHITECTURE OVERVIEW BANNER */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-[#241a0e] via-[#1a1309] to-[#241a0e] border border-amber-500/30 shadow-xl space-y-2">
        <div className="flex items-center gap-2">
          <span className="p-2 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30">
            <Layers className="w-4 h-4" />
          </span>
          <span className="text-xs font-bold uppercase tracking-wider text-amber-400 font-mono">
            System Topology
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-black text-amber-50 tracking-tight">
          Multi-Tier Architectural Blueprint &amp; Layer Isolation
        </h2>
        <p className="text-xs sm:text-sm text-amber-200/80 max-w-3xl leading-relaxed">
          EduPulse decouples stateless UI presentation, transactional business routing, heavy PyTorch tensor math, and ACID persistence across 4 isolated network tiers.
        </p>
      </div>

      {/* 4 TIER CARDS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {tiers.map((tier, idx) => {
          const Icon = tier.icon;
          return (
            <div
              key={idx}
              className="p-6 rounded-3xl bg-[#141009] border border-amber-900/40 shadow-xl space-y-4 hover:border-amber-700/60 transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${tier.badgeColor} font-mono`}>
                    {tier.tierNumber}
                  </span>
                  <span className="text-xs font-mono font-bold text-amber-400 bg-[#271d12] px-2.5 py-1 rounded-lg border border-amber-800/40">
                    {tier.port}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-[#271d12] text-amber-400 border border-amber-800/50 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-amber-100">
                      {tier.title}
                    </h3>
                    <p className="text-xs text-amber-300/70 font-mono">
                      {tier.subtitle}
                    </p>
                  </div>
                </div>

                {/* Subcomponents list */}
                <div className="space-y-2 pt-2 border-t border-amber-900/30">
                  {tier.components.map((comp, cIdx) => (
                    <div key={cIdx} className="p-2.5 rounded-xl bg-[#0a0805] border border-amber-900/30 space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-amber-200">{comp.name}</span>
                        <span className="font-mono text-[10px] text-amber-400/80 truncate max-w-[200px]">{comp.ref}</span>
                      </div>
                      <p className="text-[11px] text-slate-300 leading-snug">
                        {comp.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
