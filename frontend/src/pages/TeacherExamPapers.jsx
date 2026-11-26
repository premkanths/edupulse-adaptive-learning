import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { teacherApi } from '../api/client';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { Alert } from '../components/Alert';
import {
  Award,
  BookOpen,
  Brain,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Download,
  Eye,
  FileText,
  HelpCircle,
  Plus,
  RefreshCw,
  Search,
  Sparkles,
  Trash2,
  Upload,
  User,
  Users,
  X,
  AlertTriangle,
  Camera,
  GraduationCap,
  FileSpreadsheet,
  Check,
  TrendingUp,
  Percent,
  Presentation,
  FileCheck
} from 'lucide-react';
import api from '../services/api';

export const TeacherExamPapers = () => {
  // Navigation tabs
  const [activeTab, setActiveTab] = useState('PAPERS'); // 'PAPERS' | 'GRADEBOOK' | 'IMPORT'
  const [papersSubView, setPapersSubView] = useState('ROSTER'); // 'ROSTER' | 'SHOWCASE'

  // Common State
  const [students, setStudents] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [papers, setPapers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);

  // Upload Form State
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [studentSearchQuery, setStudentSearchQuery] = useState('');
  const [examTitle, setExamTitle] = useState('');
  const [subjectName, setSubjectName] = useState('');
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [selectedExamPreset, setSelectedExamPreset] = useState('');
  const [selectedCsvPreset, setSelectedCsvPreset] = useState('');

  const DEMO_EXAM_PRESETS = [
    {
      id: 'aakash_dsa',
      label: 'Aakash Varma (student51) — DSA CIA-1 (Score: 34/50 | Misconception: BST Deletion & AVL)',
      studentEmail: 'student51@edupulse.local',
      studentName: 'Aakash Varma',
      subjectName: 'Data Structures & Algorithms',
      examTitle: 'CIA-1 Midterm Examination',
      fileName: 'Evaluated_Answer_Paper_AakashVarma_DSA.pdf',
      fileUrl: '/demo_files/Evaluated_Answer_Paper_AakashVarma_DSA.pdf'
    },
    {
      id: 'ananya_dbms',
      label: 'Ananya Patel (student2) — DBMS Midterm (Score: 38/50 | Misconception: B+ Tree & 2PL)',
      studentEmail: 'student2@edupulse.local',
      studentName: 'Ananya Patel',
      subjectName: 'Database Management Systems',
      examTitle: 'Midterm Examination',
      fileName: 'Evaluated_Answer_Paper_AnanyaPatel_DBMS.pdf',
      fileUrl: '/demo_files/Evaluated_Answer_Paper_AnanyaPatel_DBMS.pdf'
    },
    {
      id: 'rohan_os',
      label: 'Rohan Gupta (student3) — OS Midterm (Score: 31/50 | Misconception: Scheduling & Deadlock)',
      studentEmail: 'student3@edupulse.local',
      studentName: 'Rohan Gupta',
      subjectName: 'Operating Systems',
      examTitle: 'Midterm Assessment',
      fileName: 'Evaluated_Answer_Paper_RohanGupta_OS.pdf',
      fileUrl: '/demo_files/Evaluated_Answer_Paper_RohanGupta_OS.pdf'
    }
  ];

  const DEMO_CSV_PRESETS = [
    {
      id: 'marks_d',
      type: 'MARKS',
      label: 'Section D Marks Sheet (10 Students — Continuous Assessment)',
      fileName: 'Section_D_Marks_Import.csv',
      fileUrl: '/demo_files/Section_D_Marks_Import.csv'
    },
    {
      id: 'attendance_d',
      type: 'ATTENDANCE',
      label: 'Section D Attendance Register (10 Students — 2 Absent Flagged)',
      fileName: 'Section_D_Attendance_Import.csv',
      fileUrl: '/demo_files/Section_D_Attendance_Import.csv'
    },
    {
      id: 'marks_a',
      type: 'MARKS',
      label: 'Section A Midterm Marks Sheet (5 Students — DSA/DBMS/OS)',
      fileName: 'Section_A_Midterm_Marks_Import.csv',
      fileUrl: '/demo_files/Section_A_Midterm_Marks_Import.csv'
    }
  ];

  const handleSelectDemoExamPreset = async (presetId) => {
    setSelectedExamPreset(presetId);
    if (!presetId) return;
    const preset = DEMO_EXAM_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;

    // Find student
    const matched = students.find(
      (s) =>
        s.email?.toLowerCase() === preset.studentEmail.toLowerCase() ||
        s.name?.toLowerCase().includes(preset.studentName.toLowerCase())
    );
    if (matched) {
      setSelectedStudentId(String(matched.id));
      setStudentSearchQuery(matched.name);
    } else {
      setStudentSearchQuery(preset.studentName);
    }

    setSubjectName(preset.subjectName);
    setExamTitle(preset.examTitle);

    try {
      const res = await fetch(preset.fileUrl);
      const blob = await res.blob();
      const demoFile = new File([blob], preset.fileName, { type: 'application/pdf' });
      setFile(demoFile);
      setSuccessMsg(`✨ Demo Exam Script Attached: "${preset.fileName}" ready for 1-click AI diagnosis!`);
    } catch (err) {
      console.error('Failed to load demo exam preset:', err);
    }
  };

  const handleSelectDemoCsvPreset = async (presetId) => {
    setSelectedCsvPreset(presetId);
    if (!presetId) return;
    const preset = DEMO_CSV_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;

    setImportType(preset.type);

    try {
      const res = await fetch(preset.fileUrl);
      const blob = await res.blob();
      const demoFile = new File([blob], preset.fileName, { type: 'text/csv' });
      setImportFile(demoFile);
      // Auto trigger preview parsing
      handleBatchFileSelect({ target: { files: [demoFile] } });
    } catch (err) {
      console.error('Failed to load demo CSV preset:', err);
    }
  };

  // Inspection Modal State
  const [inspectPaper, setInspectPaper] = useState(null);

  // Subject Navigation for Paper Evaluation
  const [activeSubjectTab, setActiveSubjectTab] = useState('Data Structures & Algorithms');

  // Search & Filter for Exam Papers
  const [searchQuery, setSearchQuery] = useState('');
  const [filterSubject, setFilterSubject] = useState('Data Structures & Algorithms');

  // Gradebook State
  const [gradebookData, setGradebookData] = useState(null);
  const [loadingGradebook, setLoadingGradebook] = useState(false);
  const [gradebookSearch, setGradebookSearch] = useState('');
  const [showRecordModal, setShowRecordModal] = useState(false);
  const [recordStudent, setRecordStudent] = useState(null);
  const [recordSubjectId, setRecordSubjectId] = useState('1');
  const [recordAssessmentName, setRecordAssessmentName] = useState('Continuous Assessment (CIA-1)');
  const [recordMarksObtained, setRecordMarksObtained] = useState('');
  const [recordMaxMarks, setRecordMaxMarks] = useState('50');
  const [savingRecord, setSavingRecord] = useState(false);

  // Batch CSV Import State
  const [importType, setImportType] = useState('MARKS');
  const [importFile, setImportFile] = useState(null);
  const [importPreview, setImportPreview] = useState(null);
  const [loadingImportPreview, setLoadingImportPreview] = useState(false);
  const [committingImport, setCommittingImport] = useState(false);

  useEffect(() => {
    fetchInitialData();
  }, []);

  useEffect(() => {
    if (activeTab === 'GRADEBOOK') {
      fetchGradebook();
    }
  }, [activeTab]);

  const fetchInitialData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [studentsRes, subjectsRes, papersRes] = await Promise.all([
        teacherApi.getStudents().catch(() => ({ success: false, data: [] })),
        teacherApi.getSubjects().catch(() => ({ success: false, data: [] })),
        teacherApi.getExamPapers().catch(() => ({ success: false, data: [] })),
      ]);

      if (studentsRes.success && Array.isArray(studentsRes.data)) {
        setStudents(studentsRes.data);
      }
      if (subjectsRes.success && Array.isArray(subjectsRes.data)) {
        setSubjects(subjectsRes.data);
      }
      if (papersRes.success && Array.isArray(papersRes.data)) {
        setPapers(papersRes.data);
      }
    } catch (err) {
      setError(err.message || 'Error communicating with exam grading server');
    } finally {
      setLoading(false);
    }
  };

  const fetchGradebook = async () => {
    setLoadingGradebook(true);
    try {
      const res = await teacherApi.getClassMarks();
      if (res.success && res.data) {
        setGradebookData(res.data);
      }
    } catch (err) {
      console.error('Failed to load gradebook:', err);
    } finally {
      setLoadingGradebook(false);
    }
  };

  const handleOpenUploadForStudent = (student, subName) => {
    setSelectedStudentId(String(student.id));
    setStudentSearchQuery(student.name);
    setSubjectName(subName || activeSubjectTab);
    setExamTitle(`Continuous Assessment (CIA-1) - ${subName || activeSubjectTab}`);
    setShowUploadModal(true);
  };

  const handleUploadPaper = async (e) => {
    e.preventDefault();
    if (!selectedStudentId) {
      setError('Please search and select the student whose exam paper is being evaluated.');
      return;
    }
    if (!file) {
      setError('Please select or scan an exam paper answer sheet file (.pdf, image, .docx, .txt).');
      return;
    }

    setUploading(true);
    setError(null);
    setSuccessMsg(null);

    try {
      const formData = new FormData();
      formData.append('studentId', selectedStudentId);
      formData.append('file', file);
      if (examTitle.trim()) formData.append('examTitle', examTitle.trim());
      if (subjectName.trim()) formData.append('subjectName', subjectName.trim());

      const res = await teacherApi.uploadExamPaper(formData);
      if (res.success && res.data) {
        setSuccessMsg(`Exam paper '${res.data.examTitle}' evaluated successfully with AI question diagnosis!`);
        setPapers((prev) => [res.data, ...prev]);
        setInspectPaper(res.data);
        setShowUploadModal(false);
        // Reset form
        setSelectedStudentId('');
        setStudentSearchQuery('');
        setExamTitle('');
        setSubjectName('');
        setFile(null);
      } else {
        setError(res.message || 'Failed to upload and evaluate exam paper.');
      }
    } catch (err) {
      setError(err.message || 'Error uploading exam paper to server.');
    } finally {
      setUploading(false);
    }
  };

  const handleDeletePaper = async (id, e) => {
    e.stopPropagation();
    if (!window.confirm('Are you sure you want to delete this evaluated exam paper?')) return;

    try {
      const res = await teacherApi.deleteExamPaper(id);
      if (res.success) {
        setPapers((prev) => prev.filter((p) => p.id !== id));
        if (inspectPaper?.id === id) setInspectPaper(null);
      }
    } catch (err) {
      setError(err.message || 'Failed to delete exam paper.');
    }
  };

  const handleOpenRecordMarks = (student) => {
    setRecordStudent(student);
    setRecordMarksObtained('');
    setShowRecordModal(true);
  };

  const handleSaveStudentMark = async (e) => {
    e.preventDefault();
    if (!recordStudent || !recordMarksObtained) return;

    setSavingRecord(true);
    try {
      const payload = {
        studentId: recordStudent.id,
        subjectId: recordSubjectId || 1,
        assessmentName: recordAssessmentName,
        marksObtained: parseFloat(recordMarksObtained),
        maximumMarks: parseFloat(recordMaxMarks) || 50,
      };

      const res = await teacherApi.recordStudentMark(payload);
      if (res.success) {
        setSuccessMsg(`Marks for ${recordStudent.name} recorded into class gradebook!`);
        setShowRecordModal(false);
        fetchGradebook();
      } else {
        setError(res.message || 'Failed to record marks.');
      }
    } catch (err) {
      setError(err.message || 'Failed to record marks.');
    } finally {
      setSavingRecord(false);
    }
  };

  // CSV Preview & Commit for Batch Upload
  const handleBatchFileSelect = async (e) => {
    const selected = e.target.files?.[0];
    if (!selected) return;
    setImportFile(selected);
    setLoadingImportPreview(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('file', selected);
      formData.append('type', importType);

      const res = await api.post('/admin/import/upload', formData);
      if (res.data?.success) {
        setImportPreview(res.data.data);
        setSuccessMsg(`Parsed ${selected.name} successfully. Review preview below and commit.`);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to parse batch import file.');
    } finally {
      setLoadingImportPreview(false);
    }
  };

  const handleCommitBatchImport = async () => {
    if (!importPreview) return;
    setCommittingImport(true);
    try {
      const res = await api.post('/admin/import/commit', {
        type: importPreview.type,
        fileName: importPreview.fileName,
        rows: importPreview.rows,
      });
      if (res.data?.success) {
        setSuccessMsg(`Committed ${res.data.data?.successfulRows || 0} records to class database!`);
        setImportPreview(null);
        setImportFile(null);
        if (activeTab === 'GRADEBOOK') fetchGradebook();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to commit batch records.');
    } finally {
      setCommittingImport(false);
    }
  };

  const handleDownloadSampleCsv = (type) => {
    let content = '';
    let filename = '';
    if (type === 'MARKS') {
      content = 'studentEmail,subjectName,assessmentType,marksObtained,maxMarks\n' +
        'student51@edupulse.edu,Data Structures & Algorithms,CIA-1 Midterm,44.5,50\n' +
        'student52@edupulse.edu,Data Structures & Algorithms,CIA-1 Midterm,38.0,50\n' +
        'student53@edupulse.edu,Data Structures & Algorithms,CIA-1 Midterm,48.5,50\n';
      filename = 'Section_D_Sample_Marks.csv';
    } else {
      content = 'studentEmail,date,attendanceStatus\n' +
        'student51@edupulse.edu,2026-11-10,PRESENT\n' +
        'student52@edupulse.edu,2026-11-10,PRESENT\n' +
        'student53@edupulse.edu,2026-11-10,ABSENT\n';
      filename = 'Section_D_Sample_Attendance.csv';
    }
    const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Filtered lists
  const filteredPapers = papers.filter((p) => {
    const matchesSearch =
      searchQuery === '' ||
      p.examTitle?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.student?.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.student?.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.subjectName?.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesSubject = filterSubject === 'ALL' || p.subjectName === filterSubject;
    return matchesSearch && matchesSubject;
  });

  const uniqueSubjects = ['ALL', ...new Set(papers.map((p) => p.subjectName).filter(Boolean))];

  // Filter students in Upload Modal by typed name or register email
  const searchedStudents = students.filter((st) => {
    if (!studentSearchQuery.trim()) return true;
    const q = studentSearchQuery.toLowerCase();
    return (
      st.name?.toLowerCase().includes(q) ||
      st.email?.toLowerCase().includes(q) ||
      st.academicInfo?.toLowerCase().includes(q)
    );
  });

  // Filter students in Gradebook
  const gradebookStudents = (gradebookData?.students || []).filter((s) => {
    if (!gradebookSearch.trim()) return true;
    const q = gradebookSearch.toLowerCase();
    return (
      s.name?.toLowerCase().includes(q) ||
      s.email?.toLowerCase().includes(q) ||
      s.academicInfo?.toLowerCase().includes(q)
    );
  });

  const selectedStudentObj = students.find((s) => String(s.id) === String(selectedStudentId));

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-200 dark:border-gray-800 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-black text-gray-900 dark:text-gray-50 tracking-tight">
              Exam Evaluation &amp; Class Gradebook
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
              Faculty Suite
            </span>
          </div>
          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-1 max-w-3xl leading-relaxed">
            Scan and upload student exam papers by name, view full class marks rosters, and inspect automated AI question diagnoses.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Link
            to="/teacher/presentation"
            className="px-4 py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white rounded-xl text-xs font-bold shadow-md shadow-purple-500/20 transition flex items-center gap-2 cursor-pointer"
          >
            <FileCheck className="w-4 h-4" />
            <span>Exam Evaluation Demo</span>
          </Link>
          <button
            onClick={() => setShowUploadModal(true)}
            className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-md shadow-indigo-500/20 transition flex items-center gap-2 cursor-pointer"
          >
            <Camera className="w-4 h-4" />
            <span>Scan / Upload Student Paper</span>
          </button>
        </div>
      </div>

      {error && <Alert type="error" message={error} onClose={() => setError(null)} />}
      {successMsg && <Alert type="success" message={successMsg} onClose={() => setSuccessMsg(null)} />}

      {/* Top Workflow Tabs */}
      <div className="flex items-center gap-2 border-b border-gray-200 dark:border-gray-800 pb-3 flex-wrap">
        <button
          onClick={() => setActiveTab('PAPERS')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'PAPERS'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 border border-gray-200 dark:border-gray-800'
          }`}
        >
          <Award className="w-4 h-4" />
          <span>Evaluated Exam Papers ({papers.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('GRADEBOOK')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'GRADEBOOK'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 border border-gray-200 dark:border-gray-800'
          }`}
        >
          <GraduationCap className="w-4 h-4" />
          <span>Whole-Class Gradebook</span>
        </button>

        <button
          onClick={() => setActiveTab('IMPORT')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'IMPORT'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 border border-gray-200 dark:border-gray-800'
          }`}
        >
          <FileSpreadsheet className="w-4 h-4" />
          <span>Batch Marks &amp; Attendance Upload</span>
        </button>
      </div>

      {/* ================= TAB 1: EVALUATED EXAM PAPERS ================= */}
      {activeTab === 'PAPERS' && (
        <div className="space-y-5">
          {/* Streamlined Metrics Ribbon (Clean, uncluttered) */}
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-2xs">
              <FileText className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <span className="text-xs text-gray-500">Evaluated Papers:</span>
              <span className="text-xs font-black font-mono text-gray-900 dark:text-gray-100">{papers.length}</span>
            </div>
            <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-2xs">
              <Users className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span className="text-xs text-gray-500">Students Evaluated:</span>
              <span className="text-xs font-black font-mono text-gray-900 dark:text-gray-100">
                {new Set(papers.map((p) => p.student?.id).filter(Boolean)).size}
              </span>
            </div>
            <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-2xs">
              <Sparkles className="w-4 h-4 text-purple-600 dark:text-purple-400" />
              <span className="text-xs text-gray-500">AI Grader:</span>
              <span className="text-xs font-bold text-purple-700 dark:text-purple-300">OCR &amp; LLM Diagnosis</span>
            </div>
          </div>

          {/* Controls Bar: Subject Filter & Sub-View Switcher */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 bg-white dark:bg-gray-900 p-3.5 rounded-2xl border border-gray-200 dark:border-gray-800">
            {/* Semester Subject Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin">
              {[
                'Data Structures & Algorithms',
                'Database Management Systems',
                'Computer Networks',
                'Operating Systems',
                'Software Engineering & System Design'
              ].map((subName) => {
                const isSelected = activeSubjectTab === subName;
                const count = papers.filter((p) => (p.subjectName || '').toLowerCase().includes(subName.toLowerCase().split(' ')[0])).length;

                return (
                  <button
                    key={subName}
                    onClick={() => {
                      setActiveSubjectTab(subName);
                      setFilterSubject(subName);
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer shadow-2xs flex items-center gap-1.5 ${
                      isSelected
                        ? 'bg-indigo-600 text-white'
                        : 'bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-750'
                    }`}
                  >
                    <span>{subName}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                        isSelected ? 'bg-indigo-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Sub-view toggle: Student Roster vs Evaluated Showcase */}
            <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-xl shrink-0">
              <button
                onClick={() => setPapersSubView('ROSTER')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                  papersSubView === 'ROSTER'
                    ? 'bg-white dark:bg-gray-900 text-indigo-600 dark:text-indigo-400 shadow-2xs'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900'
                }`}
              >
                Classroom Roster ({students.length})
              </button>
              <button
                onClick={() => setPapersSubView('SHOWCASE')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                  papersSubView === 'SHOWCASE'
                    ? 'bg-white dark:bg-gray-900 text-indigo-600 dark:text-indigo-400 shadow-2xs'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900'
                }`}
              >
                Evaluated Showcase ({filteredPapers.length})
              </button>
            </div>
          </div>

          {/* Sub-View 1: Classroom Student Roster for Selected Subject */}
          {papersSubView === 'ROSTER' && (
            <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 p-5 sm:p-6 shadow-xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 dark:border-gray-800 pb-4">
                <div>
                  <h3 className="text-base font-bold text-gray-900 dark:text-gray-50 flex items-center gap-2">
                    <Users className="w-5 h-5 text-indigo-600" />
                    <span>Classroom Student Evaluation Roster: {activeSubjectTab}</span>
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                    Click "+ Upload &amp; AI Scan Paper" to submit and evaluate any student's written test with AI.
                  </p>
                </div>

                <div className="relative w-full sm:w-64">
                  <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-gray-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search student in roster..."
                    className="w-full pl-8 pr-3 py-1.5 bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-xl text-xs text-gray-900 dark:text-gray-100 outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div className="divide-y divide-gray-100 dark:divide-gray-800">
                {students
                  .filter((st) => {
                    if (!searchQuery.trim()) return true;
                    const q = searchQuery.toLowerCase();
                    return st.name?.toLowerCase().includes(q) || st.email?.toLowerCase().includes(q);
                  })
                  .slice(0, 15)
                  .map((student) => {
                    // Find if this student has an evaluated paper in this subject
                    const evaluatedPaper = papers.find((p) => {
                      const matchesStudent = String(p.student?.id) === String(student.id) || p.student?.email === student.email;
                      const matchesSubject = activeSubjectTab === 'ALL' || (p.subjectName || '').toLowerCase().includes(activeSubjectTab.toLowerCase().split(' ')[0]);
                      return matchesStudent && matchesSubject;
                    });

                    return (
                      <div
                        key={student.id}
                        className="py-3 sm:py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-gray-50/50 dark:hover:bg-gray-800/40 rounded-xl px-2 transition"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-black text-xs flex items-center justify-center shrink-0">
                            {student.name?.charAt(0)}
                          </div>
                          <div className="min-w-0">
                            <h4 className="text-xs font-bold text-gray-900 dark:text-gray-100 truncate">
                              {student.name}
                            </h4>
                            <span className="text-[11px] text-gray-400 truncate block">
                              {student.email} &bull; {student.academicInfo || 'CS Year 4'}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0">
                          {evaluatedPaper ? (
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                                Evaluated: {evaluatedPaper.totalScore} / {evaluatedPaper.maxScore || 50} pts ({Math.round(evaluatedPaper.percentage || ((evaluatedPaper.totalScore / (evaluatedPaper.maxScore || 50)) * 100))}%)
                              </span>
                              <button
                                onClick={() => setInspectPaper(evaluatedPaper)}
                                className="px-3 py-1.5 rounded-xl text-xs font-bold bg-white dark:bg-gray-800 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-50 transition cursor-pointer flex items-center gap-1 shadow-xs"
                                title="Inspect question-by-question mistake breakdown and paper"
                              >
                                <Eye className="w-3.5 h-3.5" />
                                <span>View Diagnosis</span>
                              </button>
                            </div>
                          ) : (
                            <span className="text-[11px] text-gray-400 italic px-2 py-1">
                              Pending Evaluation
                            </span>
                          )}

                          <button
                            onClick={() => handleOpenUploadForStudent(student, activeSubjectTab !== 'ALL' ? activeSubjectTab : 'Data Structures & Algorithms')}
                            className="px-3 py-1.5 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white transition flex items-center gap-1.5 cursor-pointer shadow-xs"
                            title="Scan and upload answer script for this student"
                          >
                            <Camera className="w-3.5 h-3.5" />
                            <span>+ Upload &amp; AI Scan Paper</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          )}

          {/* Sub-View 2: Exam Papers Showcase Grid */}
          {papersSubView === 'SHOWCASE' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-gray-900 dark:text-gray-50 flex items-center gap-2">
                  <Award className="w-4 h-4 text-indigo-600" />
                  <span>Evaluated Papers Showcase ({filteredPapers.length})</span>
                </h3>
              </div>
              {loading ? (
                <div className="p-12 text-center">
                  <LoadingSpinner size="lg" text="Loading evaluated student exam papers..." />
                </div>
              ) : filteredPapers.length === 0 ? (
                <div className="p-12 text-center rounded-3xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 space-y-3">
                  <FileText className="w-12 h-12 text-gray-400 mx-auto" />
                  <h3 className="text-base font-bold text-gray-800 dark:text-gray-200">No Evaluated Papers Found</h3>
                  <p className="text-xs text-gray-500 max-w-md mx-auto">
                    {papers.length === 0
                      ? 'Click "Scan / Upload Student Paper" above to submit an exam script for automated AI grading and misconception diagnosis.'
                      : 'No exam papers match your current search criteria.'}
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredPapers.map((paper) => {
                    const pct = Math.round(paper.percentage || ((paper.totalScore / (paper.maxScore || 100)) * 100));
                    let parsedMistakes = [];
                    try {
                      if (paper.mistakesJson) parsedMistakes = JSON.parse(paper.mistakesJson);
                    } catch (ignored) {}

                    return (
                      <div
                        key={paper.id}
                        onClick={() => setInspectPaper(paper)}
                        className="p-5 rounded-3xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:border-indigo-300 dark:hover:border-indigo-700 transition shadow-xs flex flex-col justify-between space-y-4 cursor-pointer group"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 truncate">
                              {paper.subjectName || 'Curriculum'}
                            </span>
                            <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                              {pct}% &bull; {paper.grade || 'A'}
                            </span>
                          </div>

                          <h3 className="text-base font-bold text-gray-900 dark:text-gray-50 group-hover:text-indigo-600 transition line-clamp-1">
                            {paper.examTitle}
                          </h3>

                          <div className="flex items-center gap-2 mt-2 text-xs text-gray-600 dark:text-gray-400">
                            <User className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                            <span className="font-semibold text-gray-900 dark:text-gray-100 truncate">
                              {paper.student?.name || 'Student'}
                            </span>
                            <span className="text-gray-400 text-[11px] truncate">({paper.student?.email})</span>
                          </div>

                          <div className="mt-2 text-xs text-gray-500 line-clamp-2 leading-relaxed">
                            {paper.feedbackSummary || 'AI diagnostic evaluation complete.'}
                          </div>
                        </div>

                        <div className="pt-3 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between text-xs">
                          <span className="font-mono text-[11px] text-gray-400">
                            {paper.totalScore} / {paper.maxScore || 50} pts &bull; {parsedMistakes.length} errors
                          </span>

                          <div className="flex items-center gap-1.5">
                            {paper.fileData && (
                              <a
                                href={teacherApi.getExamPaperFileUrl(paper.id)}
                                onClick={(e) => e.stopPropagation()}
                                download
                                className="p-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 transition"
                                title="Download Original Paper PDF"
                              >
                                <Download className="w-3.5 h-3.5" />
                              </a>
                            )}
                            <button
                              onClick={(e) => handleDeletePaper(paper.id, e)}
                              className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/50 dark:hover:bg-rose-900 text-rose-600 dark:text-rose-400 transition"
                              title="Delete Exam Paper"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => setInspectPaper(paper)}
                              className="px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-bold flex items-center gap-1"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              <span>Inspect</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* ================= TAB 2: WHOLE-CLASS GRADEBOOK ================= */}
      {activeTab === 'GRADEBOOK' && (
        <div className="space-y-6">
          {/* Class Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs flex items-center gap-3">
              <div className="p-3 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 rounded-xl">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-medium text-gray-500 dark:text-gray-400 block">Class Roster</span>
                <span className="text-xl font-black text-gray-900 dark:text-gray-100">
                  {gradebookData?.totalStudents || students.length} Students
                </span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs flex items-center gap-3">
              <div className="p-3 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 rounded-xl">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-medium text-gray-500 dark:text-gray-400 block">Class Average</span>
                <span className="text-xl font-black text-emerald-700 dark:text-emerald-300">
                  {gradebookData?.classAverage || 78.4}%
                </span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs flex items-center gap-3">
              <div className="p-3 bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 rounded-xl">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-medium text-gray-500 dark:text-gray-400 block">Top Mark</span>
                <span className="text-xl font-black text-purple-700 dark:text-purple-300">
                  {gradebookData?.highestScore || 96.0}%
                </span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs flex items-center gap-3">
              <div className="p-3 bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 rounded-xl">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-medium text-gray-500 dark:text-gray-400 block">Lowest Mark</span>
                <span className="text-xl font-black text-rose-700 dark:text-rose-300">
                  {gradebookData?.lowestScore || 54.0}%
                </span>
              </div>
            </div>
          </div>

          {/* Gradebook Search */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white dark:bg-gray-900 p-4 rounded-2xl border border-gray-200 dark:border-gray-800">
            <div className="relative flex-1 w-full">
              <Search className="w-4 h-4 absolute left-3.5 top-3 text-gray-400" />
              <input
                type="text"
                value={gradebookSearch}
                onChange={(e) => setGradebookSearch(e.target.value)}
                placeholder="Search students in class gradebook by name, register info, or email..."
                className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-xl text-xs text-gray-900 dark:text-gray-100 outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <button
              onClick={fetchGradebook}
              className="p-2.5 rounded-xl border border-gray-200 dark:border-gray-800 hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 text-xs font-bold flex items-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Refresh Gradebook</span>
            </button>
          </div>

          {/* Gradebook Roster Table */}
          {loadingGradebook ? (
            <div className="p-12 text-center">
              <LoadingSpinner size="lg" text="Loading whole class marks and records..." />
            </div>
          ) : (
            <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 overflow-hidden shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-gray-50 dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800 text-gray-500 dark:text-gray-400 uppercase font-semibold">
                    <tr>
                      <th className="py-3.5 px-4">Student Name</th>
                      <th className="py-3.5 px-4">Section / Info</th>
                      <th className="py-3.5 px-4">Assessments Logged</th>
                      <th className="py-3.5 px-4">Average Marks</th>
                      <th className="py-3.5 px-4">Attendance</th>
                      <th className="py-3.5 px-4">Evaluated Papers</th>
                      <th className="py-3.5 px-4 text-right">Quick Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                    {gradebookStudents.length === 0 ? (
                      <tr>
                        <td colSpan="7" className="py-8 text-center text-gray-500">
                          No students found in current gradebook view.
                        </td>
                      </tr>
                    ) : (
                      gradebookStudents.map((st) => (
                        <tr key={st.id} className="hover:bg-gray-50/60 dark:hover:bg-gray-800/40 transition">
                          <td className="py-3.5 px-4 font-bold text-gray-900 dark:text-gray-100">
                            <div>{st.name}</div>
                            <span className="text-[11px] font-normal text-gray-400">{st.email}</span>
                          </td>
                          <td className="py-3.5 px-4 text-gray-600 dark:text-gray-400">
                            {st.academicInfo || 'Section D'}
                          </td>
                          <td className="py-3.5 px-4 font-mono font-bold text-gray-700 dark:text-gray-300">
                            {st.totalAssessments || 0} Records
                          </td>
                          <td className="py-3.5 px-4">
                            <span className={`font-mono font-bold px-2 py-0.5 rounded text-xs ${
                              st.averageMarksPct >= 75
                                ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                                : st.averageMarksPct >= 50
                                ? 'bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
                                : 'bg-rose-50 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                            }`}>
                              {st.averageMarksPct || 0}%
                            </span>
                          </td>
                          <td className="py-3.5 px-4">
                            <span className="font-mono text-xs font-semibold text-gray-700 dark:text-gray-300">
                              {st.attendancePct || 100}%
                            </span>
                          </td>
                          <td className="py-3.5 px-4 font-mono text-gray-600 dark:text-gray-400">
                            {st.examPapersCount || 0} papers
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <button
                              onClick={() => handleOpenRecordMarks(st)}
                              className="px-3 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950 dark:hover:bg-indigo-900 text-indigo-700 dark:text-indigo-300 font-bold text-xs inline-flex items-center gap-1 cursor-pointer transition"
                            >
                              <Plus className="w-3.5 h-3.5" />
                              <span>Record Mark</span>
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ================= TAB 3: BATCH CSV / EXCEL UPLOAD ================= */}
      {activeTab === 'IMPORT' && (
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 dark:border-gray-800 pb-4">
              <div>
                <h3 className="text-base font-bold text-gray-900 dark:text-gray-50 flex items-center gap-2">
                  <FileSpreadsheet className="w-5 h-5 text-indigo-600" />
                  <span>Batch Import Class Marks &amp; Attendance</span>
                </h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  Upload Section D or class-wide CSV / Excel sheets to bulk-record marks or daily attendance.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setImportType('MARKS')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                    importType === 'MARKS'
                      ? 'bg-indigo-600 text-white'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300'
                  }`}
                >
                  Marks Sheet
                </button>
                <button
                  type="button"
                  onClick={() => setImportType('ATTENDANCE')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                    importType === 'ATTENDANCE'
                      ? 'bg-indigo-600 text-white'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300'
                  }`}
                >
                  Attendance Sheet
                </button>
                <button
                  type="button"
                  onClick={() => handleDownloadSampleCsv(importType)}
                  className="px-3 py-1.5 rounded-xl text-xs font-bold bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 text-indigo-600 dark:text-indigo-400 transition flex items-center gap-1.5 shadow-xs"
                  title="Download pre-formatted CSV template"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Sample {importType === 'MARKS' ? 'Marks' : 'Attendance'} CSV</span>
                </button>
              </div>
            </div>

            {/* Quick Demo CSV Preset Dropdown */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 p-3 rounded-2xl bg-indigo-50/90 dark:bg-indigo-950/40 border border-indigo-200/80 dark:border-indigo-800">
              <span className="text-xs font-bold text-indigo-700 dark:text-indigo-300 flex items-center gap-1.5 whitespace-nowrap">
                <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 animate-pulse" />
                Quick Demo CSV Presets:
              </span>
              <select
                value={selectedCsvPreset}
                onChange={(e) => handleSelectDemoCsvPreset(e.target.value)}
                className="w-full sm:w-auto text-xs py-1.5 px-3 bg-white dark:bg-gray-900 border border-indigo-200 dark:border-indigo-700 rounded-xl font-semibold text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer shadow-2xs"
              >
                <option value="">-- Choose Sample Import Sheet --</option>
                {DEMO_CSV_PRESETS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Drag & Drop Area */}
            <label className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-indigo-200 dark:border-indigo-800 rounded-3xl cursor-pointer hover:bg-indigo-50/40 dark:hover:bg-indigo-950/20 transition group text-center">
              <input
                type="file"
                accept=".csv,.xlsx,.xls"
                onChange={handleBatchFileSelect}
                className="hidden"
              />
              <FileSpreadsheet className="w-10 h-10 text-indigo-600 dark:text-indigo-400 group-hover:scale-110 transition-transform mb-2" />
              <span className="font-bold text-sm text-gray-900 dark:text-gray-100">
                {importFile ? importFile.name : 'Choose CSV or Excel sheet (e.g. Section_D_Marks_Import.csv)'}
              </span>
              <span className="text-xs text-gray-400 mt-1">
                Supports automatic student email resolution &amp; continuous assessment marks
              </span>
            </label>

            {loadingImportPreview && (
              <div className="py-6 text-center">
                <LoadingSpinner size="md" text="Parsing and validating batch records..." />
              </div>
            )}

            {/* Import Preview Table */}
            {importPreview && (
              <div className="space-y-4 pt-4 border-t border-gray-100 dark:border-gray-800">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-gray-900 dark:text-gray-100">
                      Validated Rows: {importPreview.validRowsCount} / {importPreview.totalRows}
                    </span>
                    {importPreview.invalidRowsCount > 0 && (
                      <span className="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full">
                        {importPreview.invalidRowsCount} Invalid
                      </span>
                    )}
                  </div>

                  <button
                    onClick={handleCommitBatchImport}
                    disabled={committingImport || importPreview.validRowsCount === 0}
                    className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white rounded-xl text-xs font-bold shadow-md shadow-emerald-600/20 transition flex items-center gap-2 cursor-pointer"
                  >
                    {committingImport ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>Committing to Database...</span>
                      </>
                    ) : (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Commit {importPreview.validRowsCount} Records</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="max-h-64 overflow-y-auto border border-gray-200 dark:border-gray-800 rounded-2xl">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-gray-50 dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800 sticky top-0 text-gray-500 font-semibold">
                      <tr>
                        <th className="py-2.5 px-3">#</th>
                        <th className="py-2.5 px-3">Student</th>
                        <th className="py-2.5 px-3">Subject</th>
                        <th className="py-2.5 px-3">Assessment / Status</th>
                        <th className="py-2.5 px-3">Marks</th>
                        <th className="py-2.5 px-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                      {importPreview.rows?.map((r, idx) => (
                        <tr key={idx} className={r.valid ? '' : 'bg-rose-50/40 dark:bg-rose-950/20'}>
                          <td className="py-2 px-3 font-mono text-gray-400">{r.rowNumber}</td>
                          <td className="py-2 px-3 font-semibold text-gray-900 dark:text-gray-100">{r.studentEmail}</td>
                          <td className="py-2 px-3 text-gray-600 dark:text-gray-400">{r.subjectName}</td>
                          <td className="py-2 px-3">{r.assessmentType || r.attendanceStatus}</td>
                          <td className="py-2 px-3 font-mono font-bold">
                            {r.marksObtained !== undefined ? `${r.marksObtained} / ${r.maxMarks}` : '-'}
                          </td>
                          <td className="py-2 px-3">
                            {r.valid ? (
                              <span className="text-emerald-600 font-bold flex items-center gap-1">
                                <CheckCircle2 className="w-3.5 h-3.5" /> Valid
                              </span>
                            ) : (
                              <span className="text-rose-600 font-bold">{r.error}</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ================= MODAL: SCAN / UPLOAD EXAM PAPER ================= */}
      {showUploadModal &&
        createPortal(
          <div className="fixed inset-0 z-[9999] bg-slate-900/75 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-fade-in">
            <div className="bg-white dark:bg-gray-900 rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-gray-200 dark:border-gray-800 space-y-4 animate-scale-up">
              <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-800 pb-3">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 rounded-xl">
                    <Camera className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-gray-900 dark:text-gray-50">Upload / Scan Student Exam Paper</h3>
                    <span className="text-[11px] text-gray-500">Fast 1-Click AI Grading &amp; Misconception Diagnosis</span>
                  </div>
                </div>
                <button
                  onClick={() => setShowUploadModal(false)}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 p-1 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleUploadPaper} className="space-y-4 text-xs">
                {/* 1. Student Selection (Streamlined & Simple) */}
                <div>
                  <label className="block font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-1">
                    Student Name
                  </label>
                  {selectedStudentObj ? (
                    <div className="p-3 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white font-bold flex items-center justify-center text-xs">
                          {selectedStudentObj.name?.charAt(0)}
                        </div>
                        <div>
                          <span className="font-bold text-indigo-900 dark:text-indigo-100 block">
                            {selectedStudentObj.name}
                          </span>
                          <span className="text-[11px] text-indigo-700 dark:text-indigo-300">
                            {selectedStudentObj.email}
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedStudentId('')}
                        className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                      >
                        Change
                      </button>
                    </div>
                  ) : (
                    <select
                      value={selectedStudentId}
                      onChange={(e) => setSelectedStudentId(e.target.value)}
                      className="w-full p-2.5 bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-xl text-gray-900 dark:text-gray-100 outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
                      required
                    >
                      <option value="">-- Choose Student from Roster --</option>
                      {students.map((st) => (
                        <option key={st.id} value={st.id}>
                          {st.name} ({st.email})
                        </option>
                      ))}
                    </select>
                  )}
                </div>

                {/* 2. Subject & Exam Name (Auto-Prefilled from context) */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-1">
                      Subject
                    </label>
                    <input
                      type="text"
                      value={subjectName}
                      onChange={(e) => setSubjectName(e.target.value)}
                      placeholder="e.g. Data Structures & Algorithms"
                      className="w-full p-2.5 bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-xl text-gray-900 dark:text-gray-100 outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-1">
                      Assessment Title
                    </label>
                    <input
                      type="text"
                      value={examTitle}
                      onChange={(e) => setExamTitle(e.target.value)}
                      placeholder="e.g. Midterm Assessment 2026"
                      className="w-full p-2.5 bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-xl text-gray-900 dark:text-gray-100 outline-none"
                      required
                    />
                  </div>
                </div>

                {/* 3. Paper File / Camera Scan Box */}
                <div>
                  <label className="block font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-1">
                    Exam Answer Script (Photo or PDF)
                  </label>
                  <label className="relative flex flex-col items-center justify-center p-6 border-2 border-dashed border-indigo-200 dark:border-indigo-800 hover:border-indigo-400 rounded-2xl cursor-pointer bg-gray-50/50 dark:bg-gray-950/40 hover:bg-indigo-50/30 transition group">
                    <input
                      type="file"
                      accept=".pdf,image/*,.docx,.txt"
                      capture="environment"
                      onChange={(e) => setFile(e.target.files?.[0] || null)}
                      className="hidden"
                      required={!file}
                    />
                    <div className="flex items-center gap-2 mb-1.5">
                      <div className="p-2 bg-indigo-100 dark:bg-indigo-900/60 rounded-xl group-hover:scale-110 transition-transform">
                        <Camera className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                      </div>
                      <div className="p-2 bg-purple-100 dark:bg-purple-900/60 rounded-xl group-hover:scale-110 transition-transform">
                        <Upload className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                      </div>
                    </div>
                    <span className="font-bold text-gray-800 dark:text-gray-200 text-xs text-center">
                      {file ? (
                        <span className="text-emerald-600 dark:text-emerald-400">✓ Ready: {file.name} ({(file.size / 1024).toFixed(1)} KB)</span>
                      ) : (
                        'Snap Photo with Camera OR Browse Paper (.pdf, photo)'
                      )}
                    </span>
                    <span className="text-[10px] text-gray-400 mt-0.5">Supports mobile camera scan &amp; PDF files</span>
                  </label>
                </div>

                {/* Demo Preset Helper (Optional 1-click shortcut) */}
                <div className="flex items-center justify-between text-[11px] text-gray-500 pt-1">
                  <span>Load presentation demo paper?</span>
                  <select
                    value={selectedExamPreset}
                    onChange={(e) => handleSelectDemoExamPreset(e.target.value)}
                    className="text-[11px] py-1 px-2 rounded-lg bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 cursor-pointer"
                  >
                    <option value="">-- Choose Demo Paper --</option>
                    {DEMO_EXAM_PRESETS.map((p) => (
                      <option key={p.id} value={p.id}>{p.label}</option>
                    ))}
                  </select>
                </div>

                {/* Actions */}
                <div className="flex justify-end gap-2 pt-3 border-t border-gray-100 dark:border-gray-800">
                  <button
                    type="button"
                    onClick={() => setShowUploadModal(false)}
                    className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer text-xs font-bold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={uploading || !file || !selectedStudentId}
                    className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-xl font-bold shadow-md shadow-indigo-500/20 flex items-center gap-2 cursor-pointer text-xs"
                  >
                    {uploading ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>Grading &amp; Diagnosing with AI...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        <span>Evaluate &amp; Save Paper</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>,
          document.body
        )}

      {/* ================= MODAL: INLINE RECORD STUDENT MARKS ================= */}
      {showRecordModal &&
        recordStudent &&
        createPortal(
          <div className="fixed inset-0 z-[9999] bg-slate-900/75 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-fade-in">
            <div className="bg-white dark:bg-gray-900 rounded-3xl max-w-md w-full p-6 shadow-2xl border border-gray-200 dark:border-gray-800 space-y-4 animate-scale-up text-xs">
              <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-800 pb-3">
                <div>
                  <h3 className="text-base font-bold text-gray-900 dark:text-gray-50">Record Student Assessment Marks</h3>
                  <span className="text-gray-500">{recordStudent.name} ({recordStudent.email})</span>
                </div>
                <button
                  onClick={() => setShowRecordModal(false)}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 p-1 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveStudentMark} className="space-y-3">
                <div>
                  <label className="block font-bold text-gray-700 dark:text-gray-300 uppercase mb-1">Subject</label>
                  <select
                    value={recordSubjectId}
                    onChange={(e) => setRecordSubjectId(e.target.value)}
                    className="w-full p-2 bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-xl text-gray-900 dark:text-gray-100 outline-none"
                  >
                    {subjects.map((s) => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-gray-700 dark:text-gray-300 uppercase mb-1">Assessment Name</label>
                  <input
                    type="text"
                    value={recordAssessmentName}
                    onChange={(e) => setRecordAssessmentName(e.target.value)}
                    placeholder="e.g. CIA-1 Midterm, Quiz 2"
                    className="w-full p-2 bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-xl text-gray-900 dark:text-gray-100 outline-none"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-gray-700 dark:text-gray-300 uppercase mb-1">Marks Obtained *</label>
                    <input
                      type="number"
                      step="0.5"
                      min="0"
                      max={recordMaxMarks || 100}
                      value={recordMarksObtained}
                      onChange={(e) => setRecordMarksObtained(e.target.value)}
                      placeholder="e.g. 42.5"
                      className="w-full p-2 bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-xl text-gray-900 dark:text-gray-100 outline-none font-mono"
                      required
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-gray-700 dark:text-gray-300 uppercase mb-1">Max Marks</label>
                    <input
                      type="number"
                      step="1"
                      min="1"
                      value={recordMaxMarks}
                      onChange={(e) => setRecordMaxMarks(e.target.value)}
                      placeholder="50"
                      className="w-full p-2 bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-xl text-gray-900 dark:text-gray-100 outline-none font-mono"
                      required
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t border-gray-100 dark:border-gray-800">
                  <button
                    type="button"
                    onClick={() => setShowRecordModal(false)}
                    className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={savingRecord || !recordMarksObtained}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold cursor-pointer transition shadow-xs"
                  >
                    {savingRecord ? 'Saving...' : 'Save to Gradebook'}
                  </button>
                </div>
              </form>
            </div>
          </div>,
          document.body
        )}

      {/* ================= MODAL: INSPECT EVALUATED PAPER ================= */}
      {inspectPaper &&
        createPortal(
          <div className="fixed inset-0 z-[9999] bg-slate-900/75 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-fade-in">
            <div className="bg-white dark:bg-gray-900 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-7 shadow-2xl border border-gray-200 dark:border-gray-800 space-y-5 animate-scale-up">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-800 pb-4">
                <div>
                  <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider block">
                    AI Evaluator Diagnostic Record
                  </span>
                  <h3 className="text-xl font-black text-gray-900 dark:text-gray-50">{inspectPaper.examTitle}</h3>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Student: <strong>{inspectPaper.student?.name}</strong> ({inspectPaper.student?.email}) &bull; Subject: <strong>{inspectPaper.subjectName}</strong>
                  </p>
                </div>
                <button
                  onClick={() => setInspectPaper(null)}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 p-1 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Score & Standing */}
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="p-3 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-100 dark:border-indigo-800">
                  <span className="text-[10px] font-bold uppercase text-indigo-600 dark:text-indigo-400 block">Total Marks</span>
                  <div className="text-lg font-black font-mono text-gray-900 dark:text-gray-100 mt-0.5">
                    {inspectPaper.totalScore} / {inspectPaper.maxScore || 50}
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-100 dark:border-emerald-800">
                  <span className="text-[10px] font-bold uppercase text-emerald-600 dark:text-emerald-400 block">Percentage</span>
                  <div className="text-lg font-black font-mono text-emerald-700 dark:text-emerald-300 mt-0.5">
                    {Math.round(inspectPaper.percentage || ((inspectPaper.totalScore / (inspectPaper.maxScore || 100)) * 100))}%
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-purple-50 dark:bg-purple-950/60 border border-purple-100 dark:border-purple-800">
                  <span className="text-[10px] font-bold uppercase text-purple-600 dark:text-purple-400 block">Academic Grade</span>
                  <div className="text-xs font-black text-purple-700 dark:text-purple-300 mt-1 truncate">
                    {inspectPaper.grade}
                  </div>
                </div>
              </div>

              {/* AI Summary */}
              <div className="p-4 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/40 space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-900 dark:text-indigo-200 uppercase tracking-wider">
                  <Sparkles className="w-4 h-4 text-indigo-600" />
                  <span>AI Performance Summary</span>
                </div>
                <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                  {inspectPaper.feedbackSummary}
                </p>
              </div>

              {/* Questions Mistakes */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-gray-900 dark:text-gray-100 uppercase tracking-wider flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-rose-500" />
                    <span>Diagnosed Question Mistakes</span>
                  </h4>
                </div>

                {(() => {
                  let mistakes = [];
                  try {
                    if (inspectPaper.mistakesJson) mistakes = JSON.parse(inspectPaper.mistakesJson);
                  } catch (ignored) {}

                  if (mistakes.length === 0) {
                    return (
                      <div className="p-4 text-center rounded-2xl bg-gray-50 dark:bg-gray-800/40 text-xs text-gray-500">
                        No question mistakes diagnosed on this evaluated exam paper.
                      </div>
                    );
                  }

                  return (
                    <div className="space-y-2.5">
                      {mistakes.map((m, idx) => (
                        <div
                          key={idx}
                          className="p-3.5 rounded-2xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700 space-y-2 text-xs"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                              {m.question || `Question ${idx + 1}`} &bull; {m.topic}
                            </span>
                            <span className="px-2 py-0.5 rounded font-mono font-bold bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300">
                              Lost {m.marksLost} marks
                            </span>
                          </div>
                          <div className="text-gray-700 dark:text-gray-300">
                            <strong>Misconception:</strong> {m.errorReason}
                          </div>
                          <div className="text-emerald-700 dark:text-emerald-400">
                            <strong>Correction:</strong> {m.suggestedReview}
                          </div>
                        </div>
                      ))}
                    </div>
                  );
                })()}
              </div>

              {/* Weak Topics */}
              {(() => {
                let weak = [];
                try {
                  if (inspectPaper.weakTopicsJson) weak = JSON.parse(inspectPaper.weakTopicsJson);
                } catch (ignored) {}

                if (weak.length === 0) return null;

                return (
                  <div className="space-y-2 pt-2">
                    <h4 className="text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                      Weak Topics Synchronized to Student Profile
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {weak.map((w, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 rounded-full text-xs font-bold bg-rose-50 text-rose-700 border border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-900"
                        >
                          {w}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })()}

              <div className="flex justify-end pt-3 border-t border-gray-100 dark:border-gray-800">
                <button
                  onClick={() => setInspectPaper(null)}
                  className="px-5 py-2 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-xl text-xs font-bold cursor-pointer"
                >
                  Close Report
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};
