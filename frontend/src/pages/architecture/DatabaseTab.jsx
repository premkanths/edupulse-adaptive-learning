import React from 'react';
import { DATABASE_SCHEMA_TABLES } from './architectureData';
import {
  Database,
  Table,
  Key,
  ShieldCheck,
  CheckCircle2,
  Layers,
  ArrowRight
} from 'lucide-react';

export const DatabaseTab = () => {
  return (
    <div className="space-y-6 animate-fade-in text-amber-50">
      {/* HEADER BANNER */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-[#241a0e] via-[#1a1309] to-[#241a0e] border border-amber-500/30 shadow-xl space-y-2">
        <div className="flex items-center gap-2">
          <span className="p-2 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30">
            <Database className="w-4 h-4" />
          </span>
          <span className="text-xs font-bold uppercase tracking-wider text-amber-400 font-mono">
            Relational Data Model
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-black text-amber-50 tracking-tight">
          MySQL 8.0 ACID Database Schema &amp; Entity Relationships
        </h2>
        <p className="text-xs sm:text-sm text-amber-200/80 max-w-3xl leading-relaxed">
          Normalized InnoDB relational tables maintaining strict ACID transactions, foreign key constraints, and cognitive progress records.
        </p>
      </div>

      {/* SCHEMA TABLES GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {DATABASE_SCHEMA_TABLES.map((table, tIdx) => (
          <div
            key={tIdx}
            className="p-5 sm:p-6 rounded-3xl bg-[#141009] border border-amber-900/40 shadow-xl space-y-4 hover:border-amber-700/60 transition-all flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-amber-900/30 pb-3">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-[#271d12] text-amber-400 border border-amber-800/40">
                    <Table className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-amber-100 font-mono">
                      {table.tableName}
                    </h3>
                    <span className="text-[10px] text-amber-400/70 font-mono">
                      {table.engine}
                    </span>
                  </div>
                </div>
                <span className="text-[10px] font-mono text-amber-300 bg-[#271d12] px-2 py-0.5 rounded-md border border-amber-800/40">
                  {table.primaryKey}
                </span>
              </div>

              <p className="text-xs text-amber-200/80 leading-relaxed">
                {table.description}
              </p>

              {/* Columns Table */}
              <div className="rounded-xl overflow-hidden border border-amber-900/30 bg-[#0a0805]">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#1c150c] text-amber-300 font-mono uppercase text-[10px] border-b border-amber-900/30">
                    <tr>
                      <th className="p-2.5">Column</th>
                      <th className="p-2.5">Type</th>
                      <th className="p-2.5">Constraints</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-amber-900/20 text-slate-300 font-mono text-[11px]">
                    {table.columns.map((col, cIdx) => (
                      <tr key={cIdx} className="hover:bg-[#1a1309] transition-colors">
                        <td className="p-2.5 font-bold text-amber-200">{col.name}</td>
                        <td className="p-2.5 text-amber-400/80">{col.type}</td>
                        <td className="p-2.5 text-slate-400 text-[10px]">{col.constraint}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
