import React, { useState } from 'react';
import { DATA_JOURNEYS } from './architectureData';
import {
  Activity,
  ArrowRight,
  Code2,
  Terminal,
  Layers,
  Sparkles,
  CheckCircle2,
  FileText
} from 'lucide-react';

export const FlowsTab = () => {
  const [selectedFlowIndex, setSelectedFlowIndex] = useState(0);
  const activeFlow = DATA_JOURNEYS[selectedFlowIndex];

  return (
    <div className="space-y-6 animate-fade-in text-amber-50">
      {/* FLOW SELECTION PILLS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {DATA_JOURNEYS.map((flow, idx) => (
          <button
            key={flow.id}
            onClick={() => setSelectedFlowIndex(idx)}
            className={`p-4 rounded-2xl text-left border transition-all cursor-pointer relative overflow-hidden ${
              selectedFlowIndex === idx
                ? 'bg-gradient-to-br from-[#2b1f11] via-[#1f160c] to-[#140e07] border-amber-500 shadow-xl shadow-amber-950/40 ring-1 ring-amber-400'
                : 'bg-[#15110a] border-amber-900/40 hover:bg-[#1e170e]'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${flow.badgeColor} font-mono`}>
                Step Flow 0{idx + 1}
              </span>
              {selectedFlowIndex === idx && (
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
              )}
            </div>
            <h4 className="text-xs font-bold text-amber-100 line-clamp-2 leading-snug">
              {flow.title.split(':')[1]?.trim() || flow.title}
            </h4>
            <p className="text-[11px] text-amber-300/60 mt-1 line-clamp-2">
              {flow.category}
            </p>
          </button>
        ))}
      </div>

      {/* SELECTED FLOW HEADER BANNER */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-[#241a0e] via-[#1a1309] to-[#241a0e] border border-amber-500/30 shadow-xl space-y-2">
        <div className="flex items-center gap-2">
          <span className="p-2 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30">
            <Activity className="w-4 h-4" />
          </span>
          <span className="text-xs font-bold uppercase tracking-wider text-amber-400 font-mono">
            {activeFlow.category}
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-black text-amber-50 tracking-tight">
          {activeFlow.title}
        </h2>
        <p className="text-xs sm:text-sm text-amber-200/80 max-w-3xl leading-relaxed">
          {activeFlow.description}
        </p>
      </div>

      {/* STEP-BY-STEP SEQUENTIAL TIMELINE CARDS */}
      <div className="space-y-4">
        {activeFlow.steps.map((step, sIdx) => (
          <div
            key={sIdx}
            className="p-5 sm:p-6 rounded-3xl bg-[#141009] border border-amber-900/40 shadow-lg hover:border-amber-700/60 transition-all flex flex-col md:flex-row items-start gap-5 relative overflow-hidden group"
          >
            {/* Step Number Badge */}
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-600 to-amber-800 text-amber-50 flex items-center justify-center font-black text-base font-mono shadow-md shrink-0 border border-amber-400/40">
              {step.step}
            </div>

            {/* Step Content */}
            <div className="flex-1 space-y-3 w-full">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-amber-900/30 pb-2.5">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-amber-300 font-mono">
                    Actor:
                  </span>
                  <span className="text-xs font-bold text-amber-100 bg-[#271d12] px-2.5 py-0.5 rounded-lg border border-amber-800/40">
                    {step.actor}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-amber-400/80 truncate">
                  <Code2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span className="truncate">{step.file}</span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-amber-100/90 leading-relaxed font-medium">
                {step.action}
              </p>

              {/* Payload Box */}
              <div className="p-3 rounded-2xl bg-[#0a0805] border border-amber-900/30 font-mono text-xs text-amber-300/90 flex items-start gap-2 overflow-x-auto">
                <Terminal className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                <span className="whitespace-pre-wrap break-all">{step.payload}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
