import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Network,
  Activity,
  Layers,
  Database,
  Sparkles,
  Printer,
  Home,
  ArrowRight,
  ShieldCheck,
  GraduationCap,
  Users
} from 'lucide-react';
import { FlowchartTab } from './FlowchartTab';
import { FlowsTab } from './FlowsTab';
import { MapTab } from './MapTab';
import { DatabaseTab } from './DatabaseTab';
import { PresentationTab } from './PresentationTab';

export const ArchitecturePage = () => {
  const [searchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') || 'FLOWCHART';
  const [activeTab, setActiveTab] = useState(initialTab);

  return (
    <div className="min-h-screen bg-[#0c0a07] text-amber-50 flex flex-col font-sans selection:bg-amber-600 selection:text-white pb-20">
      {/* 1. TOP PREMIUM APP BAR */}
      <header className="border-b border-amber-900/40 bg-[#141009]/95 backdrop-blur-md sticky top-0 z-40 px-4 sm:px-6 py-3 shadow-xl">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-white font-black text-sm shadow-md group-hover:scale-105 transition-transform border border-amber-400/30">
                E
              </div>
              <span className="font-black text-lg text-amber-50 tracking-tight">EduPulse</span>
            </Link>
            <span className="hidden md:inline-block text-xs font-bold text-amber-700/60">/</span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30 font-mono">
              <Network className="w-3.5 h-3.5 text-amber-400" />
              <span>System Architecture &amp; Data Flowchart</span>
            </span>
            <span className="hidden lg:inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-[11px] font-mono font-bold bg-emerald-950/80 text-emerald-300 border border-emerald-800/50">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Live Stack Operational
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#22180e] hover:bg-[#2e2013] text-amber-200 border border-amber-900/40 transition cursor-pointer"
            >
              <Home className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden sm:inline">Home</span>
            </Link>
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#22180e] hover:bg-[#2e2013] text-amber-200 border border-amber-900/40 transition cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden sm:inline">Print Blueprint</span>
            </button>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white shadow-md shadow-amber-950/50 border border-amber-400/40 transition"
            >
              <span>Return to Home</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 pt-6 sm:pt-8 space-y-6 flex-1">
        {/* Title & Banner */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-amber-900/30 pb-5">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30 font-mono">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Premium Engineering Blueprint</span>
              </span>
              <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-amber-950/80 text-amber-300 border border-amber-800/50">
                All 4 Microservices Operational
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-amber-50 tracking-tight">
              EduPulse Architecture &amp; Data Flowchart
            </h1>
            <p className="text-xs sm:text-sm text-amber-200/70 mt-1 max-w-3xl leading-relaxed">
              Complete engineering blueprint showing microservices, directional data flow, ACID data store, PyTorch ML inference, and Spring Boot REST integration.
            </p>
          </div>

          {/* Quick Microservices Status Chips */}
          <div className="flex items-center gap-2 text-[11px] font-mono text-amber-300/80 bg-[#17130d] border border-amber-900/40 px-3.5 py-2 rounded-2xl shrink-0 shadow-sm">
            <span className="text-teal-400 font-bold">MySQL :3306</span>
            <span className="text-amber-700">•</span>
            <span className="text-purple-400 font-bold">PyTorch :8001</span>
            <span className="text-amber-700">•</span>
            <span className="text-rose-400 font-bold">Spring :8080</span>
            <span className="text-amber-700">•</span>
            <span className="text-amber-400 font-bold">Vite :5173</span>
          </div>
        </div>

        {/* 2. MAIN TABS NAVIGATION */}
        <div className="flex items-center gap-2 border-b border-amber-900/30 pb-2 overflow-x-auto no-scrollbar">
          <button
            onClick={() => setActiveTab('FLOWCHART')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 whitespace-nowrap ${
              activeTab === 'FLOWCHART'
                ? 'bg-gradient-to-r from-amber-600 to-amber-700 text-white shadow-md shadow-amber-950/40 border border-amber-400/40'
                : 'text-amber-300/70 hover:bg-[#1f170e] hover:text-amber-200'
            }`}
          >
            <Network className="w-4 h-4" />
            <span>Interactive Flowchart Diagram</span>
          </button>

          <button
            onClick={() => setActiveTab('FLOWS')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 whitespace-nowrap ${
              activeTab === 'FLOWS'
                ? 'bg-gradient-to-r from-amber-600 to-amber-700 text-white shadow-md shadow-amber-950/40 border border-amber-400/40'
                : 'text-amber-300/70 hover:bg-[#1f170e] hover:text-amber-200'
            }`}
          >
            <Activity className="w-4 h-4" />
            <span>Step-by-Step Data Journeys (4 Flows)</span>
          </button>

          <button
            onClick={() => setActiveTab('MAP')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 whitespace-nowrap ${
              activeTab === 'MAP'
                ? 'bg-gradient-to-r from-amber-600 to-amber-700 text-white shadow-md shadow-amber-950/40 border border-amber-400/40'
                : 'text-amber-300/70 hover:bg-[#1f170e] hover:text-amber-200'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Multi-Tier Architecture Blueprint</span>
          </button>

          <button
            onClick={() => setActiveTab('DATABASE')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 whitespace-nowrap ${
              activeTab === 'DATABASE'
                ? 'bg-gradient-to-r from-amber-600 to-amber-700 text-white shadow-md shadow-amber-950/40 border border-amber-400/40'
                : 'text-amber-300/70 hover:bg-[#1f170e] hover:text-amber-200'
            }`}
          >
            <Database className="w-4 h-4" />
            <span>Database Schema &amp; ER Map</span>
          </button>

          <button
            onClick={() => setActiveTab('PRESENTATION')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 whitespace-nowrap ${
              activeTab === 'PRESENTATION'
                ? 'bg-gradient-to-r from-amber-600 to-amber-700 text-white shadow-md shadow-amber-950/40 border border-amber-400/40'
                : 'text-amber-300/70 hover:bg-[#1f170e] hover:text-amber-200'
            }`}
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>Presentation Pitch Deck &amp; Viva Q&amp;A</span>
          </button>
        </div>

        {/* 3. TAB VIEWS */}
        {activeTab === 'FLOWCHART' && <FlowchartTab />}
        {activeTab === 'FLOWS' && <FlowsTab />}
        {activeTab === 'MAP' && <MapTab />}
        {activeTab === 'DATABASE' && <DatabaseTab />}
        {activeTab === 'PRESENTATION' && <PresentationTab />}
      </div>
    </div>
  );
};

export default ArchitecturePage;
