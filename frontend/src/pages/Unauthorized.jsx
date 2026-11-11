import React from 'react';
import { ShieldAlert, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const Unauthorized = () => {
  const { role, logout } = useAuth();

  const getDashboardPath = () => {
    switch (role) {
      case 'ADMIN':
        return '/admin/dashboard';
      case 'TEACHER':
        return '/teacher/dashboard';
      case 'STUDENT':
      default:
        return '/student/dashboard';
    }
  };

  const handleSwitchToStudent = () => {
    logout();
    window.location.href = '/login?role=STUDENT';
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-6 bg-gray-50 dark:bg-gray-950/70 transition-colors relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-rose-500/10 dark:bg-rose-500/15 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-md w-full bg-white/95 dark:bg-gray-900 backdrop-blur-xl rounded-3xl p-8 border border-gray-200 dark:border-gray-800 text-center space-y-5 shadow-2xl relative z-10">
        <div className="w-16 h-16 bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-800 rounded-2xl flex items-center justify-center mx-auto shadow-md shadow-rose-500/20">
          <ShieldAlert className="w-8 h-8" />
        </div>
        <h1 className="text-2xl font-black text-gray-900 dark:text-gray-50 tracking-tight">Access Denied (403)</h1>
        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed font-normal">
          You are currently signed in as <strong className="text-rose-600 dark:text-rose-400">{role || 'Unauthenticated'}</strong>. This page requires a <strong className="text-indigo-600 dark:text-indigo-400">Student</strong> account.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <button
            onClick={handleSwitchToStudent}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 shadow-md shadow-indigo-500/25 transition-all hover:-translate-y-0.5 cursor-pointer"
          >
            Switch to Student Login
          </button>
          <Link
            to={getDashboardPath()}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-gray-700 dark:text-gray-200 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 transition-all hover:-translate-y-0.5"
          >
            <ArrowLeft className="w-4 h-4" /> Go to {role} Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
};
