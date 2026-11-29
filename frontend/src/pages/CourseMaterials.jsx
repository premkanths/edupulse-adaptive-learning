import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  BookOpen,
  Upload,
  Trash2,
  FileText,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Plus,
  Download,
  Eye,
  X,
  FileCheck,
  FolderOpen,
  Sparkles
} from 'lucide-react';
import api from '../services/api';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

export const CourseMaterials = () => {
  const [materials, setMaterials] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [selectedSubjectId, setSelectedSubjectId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [notification, setNotification] = useState(null);

  const [searchParams] = useSearchParams();
  const autoOpenedRef = useRef(false);

  // File Preview Modal State
  const [activeMaterial, setActiveMaterial] = useState(null);
  const [pdfBlobUrl, setPdfBlobUrl] = useState(null);
  const [pdfLoading, setPdfLoading] = useState(false);

  // Quick Upload Form State
  const [title, setTitle] = useState('');
  const [moduleNumber, setModuleNumber] = useState('Module 1');
  const [file, setFile] = useState(null);
  const [selectedDemoPreset, setSelectedDemoPreset] = useState('');

  const DEMO_PRESETS = [
    {
      id: 'dsa',
      label: 'DSA: Module 2 — Binary Search Trees & Recursion Mechanics',
      title: 'Module 2: Binary Search Trees & Recursion Mechanics',
      moduleNumber: 'Module 2',
      subjectKeyword: 'Data Structures',
      fileName: 'DSA_Module2_Binary_Search_Trees.pdf',
      fileUrl: '/demo_files/DSA_Module2_Binary_Search_Trees.pdf'
    },
    {
      id: 'dbms',
      label: 'DBMS: Module 3 — Database Indexing, B-Trees & ACID Transactions',
      title: 'Module 3: Database Indexing, B-Trees & ACID Transactions',
      moduleNumber: 'Module 3',
      subjectKeyword: 'Database',
      fileName: 'DBMS_Module3_Indexing_and_B_Trees.pdf',
      fileUrl: '/demo_files/DBMS_Module3_Indexing_and_B_Trees.pdf'
    },
    {
      id: 'os',
      label: 'OS: Module 4 — CPU Scheduling Algorithms & Deadlock Avoidance',
      title: 'Module 4: CPU Scheduling Algorithms & Deadlock Avoidance',
      moduleNumber: 'Module 4',
      subjectKeyword: 'Operating Systems',
      fileName: 'OS_Module4_Process_Scheduling_and_Deadlocks.pdf',
      fileUrl: '/demo_files/OS_Module4_Process_Scheduling_and_Deadlocks.pdf'
    }
  ];

  const handleSelectDemoPreset = async (presetId) => {
    setSelectedDemoPreset(presetId);
    if (!presetId) return;
    const preset = DEMO_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;

    setTitle(preset.title);
    setModuleNumber(preset.moduleNumber);

    const matched = subjects.find((s) =>
      s.name?.toLowerCase().includes(preset.subjectKeyword.toLowerCase())
    );
    if (matched) {
      setSelectedSubjectId(matched.id);
    }

    try {
      const res = await fetch(preset.fileUrl);
      const blob = await res.blob();
      const demoFile = new File([blob], preset.fileName, { type: 'application/pdf' });
      setFile(demoFile);
      setNotification({
        type: 'success',
        message: `✨ Demo Preset Loaded: "${preset.fileName}" ready for 1-click upload!`
      });
    } catch (err) {
      console.error('Failed to load demo preset:', err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [matRes, subRes] = await Promise.all([
        api.get('/teacher/materials'),
        api.get('/teacher/subjects'),
      ]);

      if (matRes.data?.success) {
        const allMats = matRes.data.data || [];
        setMaterials(allMats);

        const materialId = searchParams.get('materialId');
        if (!autoOpenedRef.current && materialId) {
          autoOpenedRef.current = true;
          const match = allMats.find((m) => String(m.id) === String(materialId));
          if (match) handleOpenMaterial(match);
        }
      }

      if (subRes.data?.success) {
        const subs = subRes.data.data || [];
        setSubjects(subs);
        if (subs.length > 0) {
          setSelectedSubjectId((prev) => (prev && subs.some((s) => String(s.id) === String(prev)) ? prev : subs[0].id));
        }
      }
    } catch (err) {
      console.error('Failed to load course materials:', err);
      setNotification({ type: 'error', message: 'Could not load course study materials.' });
    } finally {
      setLoading(false);
    }
  };

  const handleOpenMaterial = async (item) => {
    setActiveMaterial(item);
    setPdfBlobUrl(null);
    setPdfLoading(true);

    try {
      const token = localStorage.getItem('edupulse_token') || localStorage.getItem('token');
      const res = await fetch(`${API_BASE}/teacher/materials/${item.id}/file`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {}
      });
      if (!res.ok) throw new Error('Failed to stream file');
      const blob = await res.blob();
      if (blob) {
        const url = URL.createObjectURL(blob);
        setPdfBlobUrl(url);
      }
    } catch (err) {
      console.error('Failed to stream file preview:', err);
    } finally {
      setPdfLoading(false);
    }
  };

  const handleDownloadFile = async (item) => {
    try {
      const token = localStorage.getItem('edupulse_token') || localStorage.getItem('token');
      const res = await fetch(`${API_BASE}/teacher/materials/${item.id}/file`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {}
      });
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = item.fileName || `${item.title.replace(/\s+/g, '_')}.${item.fileType?.toLowerCase() || 'pdf'}`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
    } catch (err) {
      alert('Could not download file.');
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    const effectiveSubjectId = selectedSubjectId || subjects[0]?.id;

    if (!effectiveSubjectId) {
      setNotification({ type: 'error', message: 'Please select a subject to upload notes.' });
      return;
    }

    if (!file) {
      setNotification({ type: 'error', message: 'Please select a PDF document file to upload.' });
      return;
    }

    try {
      setUploading(true);
      setNotification(null);

      const formData = new FormData();
      formData.append('subjectId', effectiveSubjectId);
      formData.append('title', title.trim() || `${moduleNumber}: Lecture Notes`);
      formData.append('description', `${moduleNumber} official course lecture material`);
      formData.append('file', file);

      const res = await api.post('/teacher/materials/upload', formData);

      if (res.data?.success) {
        setNotification({ type: 'success', message: 'Lecture PDF uploaded successfully!' });
        setTitle('');
        setFile(null);
        // Reset file input element
        const fileInput = document.getElementById('material-file-input');
        if (fileInput) fileInput.value = '';
        fetchData();
      }
    } catch (err) {
      setNotification({ type: 'error', message: err.message || err.response?.data?.message || 'Failed to upload material.' });
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id, itemTitle) => {
    if (!confirm(`Are you sure you want to delete "${itemTitle}"?`)) return;

    try {
      const res = await api.delete(`/teacher/materials/${id}`);
      if (res.data?.success) {
        setNotification({ type: 'success', message: 'Course material removed.' });
        setMaterials((prev) => prev.filter((m) => m.id !== id));
      }
    } catch (err) {
      setNotification({ type: 'error', message: 'Failed to delete course material.' });
    }
  };

  // Filter materials based on selected subject tab
  const filteredMaterials = materials.filter((m) => {
    if (!selectedSubjectId) return true;
    return String(m.subject?.id) === String(selectedSubjectId);
  });

  const activeSubjectName = subjects.find((s) => String(s.id) === String(selectedSubjectId))?.name || subjects[0]?.name || 'Course Subject';

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-200 dark:border-gray-800 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-black text-gray-900 dark:text-gray-50 tracking-tight">
              Course &amp; Lecture Materials
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
              {materials.length} Documents
            </span>
          </div>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">
            Upload and organize official course lecture PDFs for your classroom students.
          </p>
        </div>

        <button
          onClick={fetchData}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-gray-200 dark:border-gray-800 rounded-xl text-xs font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition cursor-pointer self-start sm:self-auto"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh</span>
        </button>
      </div>

      {notification && (
        <div
          className={`p-4 rounded-2xl flex items-center gap-3 text-xs font-semibold ${
            notification.type === 'success'
              ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/80'
              : 'bg-rose-50 dark:bg-rose-950/50 text-rose-800 dark:text-rose-300 border border-rose-200 dark:border-rose-800/80'
          }`}
        >
          {notification.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          ) : (
            <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
          )}
          <span>{notification.message}</span>
        </div>
      )}

      {/* Semester Subject Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin">
        {subjects.map((sub) => {
          const count = materials.filter((m) => String(m.subject?.id) === String(sub.id)).length;
          const isSelected = String(selectedSubjectId) === String(sub.id);
          return (
            <button
              key={sub.id}
              onClick={() => setSelectedSubjectId(sub.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer shadow-xs flex items-center gap-1.5 ${
                isSelected
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50'
              }`}
            >
              <span>{sub.name}</span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                  isSelected ? 'bg-indigo-500 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-500'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Quick Upload Box for Selected Subject */}
      <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-800 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
              <Upload className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-900 dark:text-gray-50">
                Upload New Study Material
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Target Subject: <strong className="text-indigo-600 dark:text-indigo-400">{activeSubjectName}</strong>
              </p>
            </div>
          </div>

          {/* Quick Demo Preset Dropdown */}
          <div className="flex items-center gap-2.5 p-2 px-3 rounded-2xl bg-indigo-50/90 dark:bg-indigo-950/40 border border-indigo-200/80 dark:border-indigo-800">
            <span className="text-xs font-bold text-indigo-700 dark:text-indigo-300 flex items-center gap-1.5 whitespace-nowrap">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 animate-pulse" />
              Demo Presets:
            </span>
            <select
              value={selectedDemoPreset}
              onChange={(e) => handleSelectDemoPreset(e.target.value)}
              className="w-full sm:w-auto text-xs py-1 px-2.5 bg-white dark:bg-gray-900 border border-indigo-200 dark:border-indigo-700 rounded-xl font-medium text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer shadow-2xs"
            >
              <option value="">-- Quick Load Presentation Demo Notes --</option>
              {DEMO_PRESETS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <form onSubmit={handleUpload} className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-end text-xs">
          {/* Module Selector */}
          <div className="sm:col-span-3">
            <label className="block text-[11px] font-bold text-gray-600 dark:text-gray-400 uppercase mb-1">
              Module / Unit
            </label>
            <select
              value={moduleNumber}
              onChange={(e) => setModuleNumber(e.target.value)}
              className="w-full py-2.5 px-3 bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="Module 1">Module 1 (Basics &amp; Foundation)</option>
              <option value="Module 2">Module 2 (Core Concepts)</option>
              <option value="Module 3">Module 3 (Intermediate Theory)</option>
              <option value="Module 4">Module 4 (Advanced Topics)</option>
              <option value="Module 5">Module 5 (System Implementations)</option>
              <option value="General Syllabus">General Syllabus &amp; References</option>
            </select>
          </div>

          {/* Document Title */}
          <div className="sm:col-span-4">
            <label className="block text-[11px] font-bold text-gray-600 dark:text-gray-400 uppercase mb-1">
              Document Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Unit 2 Lecture Notes &amp; Diagrams"
              className="w-full py-2.5 px-3 bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Choose File */}
          <div className="sm:col-span-3">
            <div className="flex items-center justify-between mb-1">
              <label className="block text-[11px] font-bold text-gray-600 dark:text-gray-400 uppercase">
                Choose PDF File
              </label>
              {file && (
                <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                  <FileCheck className="w-3 h-3" />
                  Loaded
                </span>
              )}
            </div>
            <input
              id="material-file-input"
              type="file"
              accept=".pdf,.docx,.txt"
              required={!file}
              onChange={(e) => setFile(e.target.files[0])}
              className="w-full p-2 bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-xl text-xs file:mr-2 file:py-1 file:px-2 file:rounded-lg file:border-0 file:text-[11px] file:font-semibold file:bg-indigo-50 file:text-indigo-700"
            />
            {file && (
              <p className="mt-1 text-[10px] text-indigo-600 dark:text-indigo-400 font-medium truncate">
                Selected: {file.name} ({(file.size / 1024).toFixed(1)} KB)
              </p>
            )}
          </div>

          {/* Upload Button */}
          <div className="sm:col-span-2">
            <button
              type="submit"
              disabled={uploading}
              className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-xl text-xs font-bold transition shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
            >
              {uploading ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>Uploading...</span>
                </>
              ) : (
                <>
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload PDF</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Uploaded Materials List for Selected Subject */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-gray-900 dark:text-gray-50 flex items-center gap-2">
            <FolderOpen className="w-4 h-4 text-indigo-600" />
            <span>Uploaded Materials for {activeSubjectName} ({filteredMaterials.length})</span>
          </h2>
        </div>

        {filteredMaterials.length === 0 ? (
          <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 p-12 text-center text-xs text-gray-500 dark:text-gray-400 space-y-2">
            <FileText className="w-8 h-8 mx-auto text-gray-400" />
            <p className="font-bold text-gray-700 dark:text-gray-300">No lecture notes uploaded for this subject yet.</p>
            <p>Use the upload box above to add PDF documents for your students.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredMaterials.map((m) => (
              <div
                key={m.id}
                className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-4 shadow-xs hover:border-indigo-300 dark:hover:border-indigo-800 transition flex flex-col justify-between space-y-3"
              >
                <div>
                  {/* Badges: Subject Name & Module Number */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                      {m.subject?.name || 'General Subject'}
                    </span>
                    <span className="text-[10px] font-black px-2 py-0.5 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
                      {m.fileType || 'PDF'}
                    </span>
                  </div>

                  {/* Title & File info */}
                  <h3 className="text-sm font-bold text-gray-900 dark:text-gray-50 mt-2.5 line-clamp-2">
                    {m.title}
                  </h3>
                  <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-1">
                    {m.fileName || `${m.title}.pdf`}
                  </p>
                </div>

                {/* Clean Actions Line: View PDF, Download, Delete */}
                <div className="flex items-center gap-2 pt-3 border-t border-gray-100 dark:border-gray-800">
                  <button
                    onClick={() => handleOpenMaterial(m)}
                    className="flex-1 py-2 px-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View PDF</span>
                  </button>

                  <button
                    onClick={() => handleDownloadFile(m)}
                    className="p-2 text-gray-700 dark:text-gray-300 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-750 rounded-xl transition cursor-pointer"
                    title="Download PDF"
                  >
                    <Download className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => handleDelete(m.id, m.title)}
                    className="p-2 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-xl transition cursor-pointer"
                    title="Delete Material"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Interactive PDF Document Viewer Modal */}
      {activeMaterial && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 animate-fade-in">
          <div className="bg-white dark:bg-gray-900 rounded-3xl w-full max-w-5xl h-[88vh] flex flex-col shadow-2xl border border-gray-200 dark:border-gray-800 overflow-hidden animate-scale-up">
            {/* Modal Header */}
            <div className="p-4 sm:p-5 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between gap-3 bg-gray-50/50 dark:bg-gray-950/50">
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
                    {activeMaterial.subject?.name || 'Course Subject'}
                  </span>
                  <span className="text-xs font-mono text-gray-500">
                    {activeMaterial.fileType || 'PDF'}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-black text-gray-900 dark:text-gray-50 truncate">
                  {activeMaterial.title}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => handleDownloadFile(activeMaterial)}
                  className="p-2 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 transition cursor-pointer"
                  title="Download File"
                >
                  <Download className="w-4 h-4" />
                </button>

                <button
                  onClick={() => {
                    setActiveMaterial(null);
                    if (pdfBlobUrl) URL.revokeObjectURL(pdfBlobUrl);
                    setPdfBlobUrl(null);
                  }}
                  className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="flex-1 bg-gray-100 dark:bg-gray-950 overflow-hidden relative">
              {pdfLoading ? (
                <div className="h-full flex items-center justify-center">
                  <div className="flex flex-col items-center gap-3">
                    <RefreshCw className="w-8 h-8 text-indigo-600 animate-spin" />
                    <span className="text-xs font-semibold text-gray-600 dark:text-gray-300">
                      Loading lecture PDF viewer...
                    </span>
                  </div>
                </div>
              ) : pdfBlobUrl ? (
                <iframe
                  src={pdfBlobUrl}
                  title={activeMaterial.title}
                  className="w-full h-full border-0"
                />
              ) : (
                <div className="h-full flex flex-col items-center justify-center p-6 text-center space-y-3">
                  <FileText className="w-12 h-12 text-gray-400" />
                  <p className="text-xs text-gray-600 dark:text-gray-400 max-w-sm">
                    Unable to stream embedded PDF in browser. You can download the full original document file directly.
                  </p>
                  <button
                    onClick={() => handleDownloadFile(activeMaterial)}
                    className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold"
                  >
                    Download PDF File
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
