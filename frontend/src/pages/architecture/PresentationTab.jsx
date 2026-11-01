import React from 'react';
import { VIVA_QUESTIONS } from './architectureData';
import {
  Sparkles,
  HelpCircle,
  Award,
  CheckCircle2,
  TrendingUp,
  Brain,
  ShieldCheck,
  Zap,
  Target
} from 'lucide-react';

export const PresentationTab = () => {
  return (
    <div className="space-y-6 animate-fade-in text-amber-50">
      {/* HEADER BANNER */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-[#241a0e] via-[#1a1309] to-[#241a0e] border border-amber-500/30 shadow-xl space-y-2">
        <div className="flex items-center gap-2">
          <span className="p-2 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30">
            <Sparkles className="w-4 h-4 text-amber-400" />
          </span>
          <span className="text-xs font-bold uppercase tracking-wider text-amber-400 font-mono">
            Executive &amp; Academic Review
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-black text-amber-50 tracking-tight">
          Presentation Pitch Deck &amp; Viva Defense Guide
        </h2>
        <p className="text-xs sm:text-sm text-amber-200/80 max-w-3xl leading-relaxed">
          Structured technical justifications and direct answers for professors, technical reviewers, and viva examination boards.
        </p>
      </div>

      {/* 4 CORE VALUE PILLARS (PITCH DECK) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-3xl bg-[#141009] border border-amber-900/40 shadow-lg space-y-2">
          <span className="w-8 h-8 rounded-xl bg-amber-950 text-amber-400 border border-amber-800/40 flex items-center justify-center font-bold text-xs">
            01
          </span>
          <h4 className="text-sm font-bold text-amber-100">Attention Over Time</h4>
          <p className="text-xs text-amber-200/70 leading-relaxed">
            Replaces static percentages with PyTorch AKT self-attention modeling learning curves and concept retention.
          </p>
        </div>

        <div className="p-5 rounded-3xl bg-[#141009] border border-amber-900/40 shadow-lg space-y-2">
          <span className="w-8 h-8 rounded-xl bg-teal-950 text-teal-400 border border-teal-800/40 flex items-center justify-center font-bold text-xs">
            02
          </span>
          <h4 className="text-sm font-bold text-teal-100">Zero Hallucinations</h4>
          <p className="text-xs text-slate-300 leading-relaxed">
            Semantic RAG strictly grounds the Jarvis AI tutor in faculty lecture PDFs with explicit page citations.
          </p>
        </div>

        <div className="p-5 rounded-3xl bg-[#141009] border border-amber-900/40 shadow-lg space-y-2">
          <span className="w-8 h-8 rounded-xl bg-purple-950 text-purple-400 border border-purple-800/40 flex items-center justify-center font-bold text-xs">
            03
          </span>
          <h4 className="text-sm font-bold text-purple-100">BKT Fallback Safety</h4>
          <p className="text-xs text-slate-300 leading-relaxed">
            Deterministic Bayesian Knowledge Tracing ensures the application never crashes even if ML servers stall.
          </p>
        </div>

        <div className="p-5 rounded-3xl bg-[#141009] border border-amber-900/40 shadow-lg space-y-2">
          <span className="w-8 h-8 rounded-xl bg-rose-950 text-rose-400 border border-rose-800/40 flex items-center justify-center font-bold text-xs">
            04
          </span>
          <h4 className="text-sm font-bold text-rose-100">Human-in-the-Loop</h4>
          <p className="text-xs text-slate-300 leading-relaxed">
            Paper exams evaluated by OCR require faculty verification before publication, preserving academic integrity.
          </p>
        </div>
      </div>

      {/* TOP EXPECTED VIVA QUESTIONS & DIRECT ANSWERS */}
      <div className="p-6 sm:p-7 rounded-3xl bg-[#141009] border border-amber-900/40 shadow-xl space-y-5">
        <div className="flex items-center gap-2.5 border-b border-amber-900/30 pb-3">
          <HelpCircle className="w-5 h-5 text-amber-400" />
          <h3 className="text-base font-bold text-amber-100">
            Top Expected Viva / Defense Questions &amp; Technical Explanations
          </h3>
        </div>

        <div className="space-y-4">
          {VIVA_QUESTIONS.map((item, idx) => (
            <div
              key={idx}
              className="p-4 sm:p-5 rounded-2xl bg-[#0a0805] border border-amber-900/30 space-y-2 hover:border-amber-700/50 transition-all"
            >
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-xs sm:text-sm font-bold text-amber-300 leading-snug">
                  Q{idx + 1}: &ldquo;{item.q}&rdquo;
                </h4>
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${item.badgeColor} shrink-0`}>
                  {item.category}
                </span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                <strong className="text-amber-200">Answer:</strong> {item.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
