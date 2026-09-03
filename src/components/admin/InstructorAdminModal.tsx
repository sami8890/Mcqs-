import React, { useState, useEffect } from 'react';
import {
  ShieldAlert,
  Search,
  Download,
  CheckCircle2,
  XCircle,
  Clock,
  X,
  RefreshCw,
  Award,
  Users,
  BarChart3,
  ExternalLink,
  BookOpen,
  Sparkles,
} from 'lucide-react';
import { getAllGlobalExamAttempts } from '../../services/examService';
import { SavedExamAttempt } from '../../types';

interface InstructorAdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUserEmail?: string;
}

export const InstructorAdminModal: React.FC<InstructorAdminModalProps> = ({
  isOpen,
  onClose,
  currentUserEmail,
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [passcodeError, setPasscodeError] = useState('');
  const [loading, setLoading] = useState(false);
  const [records, setRecords] = useState<(SavedExamAttempt & { userEmail?: string; hasPassed?: boolean })[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [trackFilter, setTrackFilter] = useState<'all' | 'standard' | 'advanced'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'passed' | 'failed'>('all');
  const [selectedAttempt, setSelectedAttempt] = useState<(SavedExamAttempt & { userEmail?: string; hasPassed?: boolean }) | null>(null);

  // Auto-authenticate if email is samigabol12@gmail.com
  useEffect(() => {
    if (currentUserEmail === 'samigabol12@gmail.com') {
      setIsAuthenticated(true);
    }
  }, [currentUserEmail]);

  useEffect(() => {
    if (isOpen && isAuthenticated) {
      loadRecords();
    }
  }, [isOpen, isAuthenticated]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode.trim() === 'SAMI2026' || passcode.trim() === 'samigabolbaloch123sami' || passcode.trim() === 'SAMI_ADMIN_2026') {
      setIsAuthenticated(true);
      setPasscodeError('');
    } else {
      setPasscodeError('Invalid Admin Passcode! Sirf Sir Sami Gabol access kar sakte hain.');
    }
  };

  const loadRecords = async () => {
    setLoading(true);
    try {
      const data = await getAllGlobalExamAttempts();
      setRecords(data);
    } catch (err) {
      console.error('Failed to load admin records:', err);
    } finally {
      setLoading(false);
    }
  };

  const exportToCSV = () => {
    if (records.length === 0) return;

    const headers = [
      'Attempt ID',
      'Student Name',
      'Email',
      'Track',
      'Total Score (/60)',
      'Percentage (%)',
      'HTML Score',
      'CSS Score',
      'Excel Score',
      'Result Status',
      'Submission Date (UTC)',
    ];

    const rows = records.map((r) => [
      `"${r.attemptId}"`,
      `"${r.studentName}"`,
      `"${r.userEmail || 'N/A'}"`,
      `"${r.track === 'advanced' ? 'Advanced Master Track' : 'Standard Foundation Track'}"`,
      r.totalScore,
      `${r.percentage}%`,
      r.subjectBreakdown?.HTML ? `${r.subjectBreakdown.HTML.score}/${r.subjectBreakdown.HTML.total}` : 'N/A',
      r.subjectBreakdown?.CSS ? `${r.subjectBreakdown.CSS.score}/${r.subjectBreakdown.CSS.total}` : 'N/A',
      r.subjectBreakdown?.Excel ? `${r.subjectBreakdown.Excel.score}/${r.subjectBreakdown.Excel.total}` : 'N/A',
      r.percentage >= 60 ? 'PASSED (CERTIFIED)' : 'FAILED (NEEDS RETAKE)',
      `"${new Date(r.submittedAt).toLocaleString()}"`,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Sami_Gabol_Students_Master_Gradesheet_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!isOpen) return null;

  const filtered = records.filter((r) => {
    const matchesSearch =
      r.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (r.userEmail && r.userEmail.toLowerCase().includes(searchTerm.toLowerCase())) ||
      r.attemptId.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesTrack =
      trackFilter === 'all' ||
      (trackFilter === 'advanced' ? r.track === 'advanced' : r.track !== 'advanced');

    const isPassed = r.percentage >= 60;
    const matchesStatus =
      statusFilter === 'all' ||
      (statusFilter === 'passed' && isPassed) ||
      (statusFilter === 'failed' && !isPassed);

    return matchesSearch && matchesTrack && matchesStatus;
  });

  const totalPassed = records.filter((r) => r.percentage >= 60).length;
  const passRate = records.length > 0 ? Math.round((totalPassed / records.length) * 100) : 0;
  const avgScore =
    records.length > 0
      ? Math.round(records.reduce((acc, curr) => acc + curr.totalScore, 0) / records.length)
      : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative flex flex-col w-full max-w-5xl max-h-[90vh] rounded-2xl bg-[#090E0B] border border-emerald-500/30 shadow-2xl shadow-emerald-950/50 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-emerald-900/40 bg-emerald-950/30">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
              <ShieldAlert className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-white tracking-wide flex items-center gap-2">
                Instructor Student Data Explorer
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-mono">
                  Sir Sami Gabol Panel
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                Live Cloud Database records (`all_exam_attempts` & `users` on Firebase Firestore)
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {!isAuthenticated ? (
            /* Passcode Verification Screen */
            <div className="max-w-md mx-auto my-8 p-6 rounded-2xl bg-[#0E1511] border border-emerald-500/20 text-center space-y-4">
              <div className="mx-auto w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <ShieldAlert className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-white">Instructor Authorization Required</h3>
              <p className="text-xs text-slate-400">
                Yeh panel sirf Sir Sami Gabol ke liye hai taake students ka tamam cloud data aur gradesheet access ki ja sake.
              </p>
              <form onSubmit={handleLogin} className="space-y-3 pt-2">
                <input
                  type="password"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder="Enter Passcode (e.g. SAMI2026)"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#070B09] border border-emerald-900/60 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-emerald-500 text-center font-mono tracking-widest"
                />
                {passcodeError && (
                  <p className="text-xs text-rose-400 font-medium">{passcodeError}</p>
                )}
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm shadow-lg shadow-emerald-900/40 transition-all"
                >
                  Unlock Student Database
                </button>
              </form>
            </div>
          ) : (
            /* Full Admin Dashboard */
            <div className="space-y-5">
              {/* Analytics Metric Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-4 rounded-xl bg-[#0E1511] border border-[#1B2920]">
                  <div className="flex items-center justify-between text-slate-400 mb-1">
                    <span className="text-xs">Total Attempts</span>
                    <Users className="h-4 w-4 text-emerald-400" />
                  </div>
                  <p className="text-xl font-bold text-white">{records.length}</p>
                  <p className="text-[10px] text-slate-500">Cloud Synced Records</p>
                </div>

                <div className="p-4 rounded-xl bg-[#0E1511] border border-[#1B2920]">
                  <div className="flex items-center justify-between text-slate-400 mb-1">
                    <span className="text-xs">Pass Rate</span>
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  </div>
                  <p className="text-xl font-bold text-emerald-400">{passRate}%</p>
                  <p className="text-[10px] text-slate-500">{totalPassed} Candidates passed</p>
                </div>

                <div className="p-4 rounded-xl bg-[#0E1511] border border-[#1B2920]">
                  <div className="flex items-center justify-between text-slate-400 mb-1">
                    <span className="text-xs">Avg Score</span>
                    <BarChart3 className="h-4 w-4 text-amber-400" />
                  </div>
                  <p className="text-xl font-bold text-white">{avgScore} / 60</p>
                  <p className="text-[10px] text-slate-500">
                    {records.length > 0 ? Math.round((avgScore / 60) * 100) : 0}% class mean
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#0E1511] border border-[#1B2920]">
                  <div className="flex items-center justify-between text-slate-400 mb-1">
                    <span className="text-xs">Advanced Attempts</span>
                    <Sparkles className="h-4 w-4 text-sky-400" />
                  </div>
                  <p className="text-xl font-bold text-sky-400">
                    {records.filter((r) => r.track === 'advanced').length}
                  </p>
                  <p className="text-[10px] text-slate-500">Advanced Master Track</p>
                </div>
              </div>

              {/* Action Toolbar */}
              <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 pt-2">
                <div className="flex flex-1 items-center gap-2">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      placeholder="Search by student name, email, or attempt ID..."
                      className="w-full pl-9 pr-4 py-2 rounded-xl bg-[#070B09] border border-emerald-950 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-emerald-500"
                    />
                  </div>

                  <select
                    value={trackFilter}
                    onChange={(e) => setTrackFilter(e.target.value as any)}
                    className="px-3 py-2 rounded-xl bg-[#070B09] border border-emerald-950 text-xs text-slate-300 focus:outline-none focus:border-emerald-500"
                  >
                    <option value="all">All Tracks</option>
                    <option value="standard">Standard Track</option>
                    <option value="advanced">Advanced Track</option>
                  </select>

                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value as any)}
                    className="px-3 py-2 rounded-xl bg-[#070B09] border border-emerald-950 text-xs text-slate-300 focus:outline-none focus:border-emerald-500"
                  >
                    <option value="all">All Results</option>
                    <option value="passed">Passed (60%+)</option>
                    <option value="failed">Failed (&lt;60%)</option>
                  </select>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={loadRecords}
                    disabled={loading}
                    className="px-3 py-2 rounded-xl bg-[#0E1511] hover:bg-[#15201A] border border-emerald-900/40 text-slate-300 text-xs font-medium flex items-center gap-1.5 transition-colors disabled:opacity-50"
                  >
                    <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
                    Refresh
                  </button>

                  <button
                    onClick={exportToCSV}
                    disabled={records.length === 0}
                    className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center gap-1.5 shadow-md transition-colors disabled:opacity-50"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Export to Excel (CSV)
                  </button>
                </div>
              </div>

              {/* Data Table */}
              <div className="rounded-xl border border-[#16221B] bg-[#070B09] overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-300">
                    <thead className="bg-[#0C120E] text-slate-400 uppercase tracking-wider font-semibold border-b border-[#16221B]">
                      <tr>
                        <th className="px-4 py-3">Student Name</th>
                        <th className="px-4 py-3">Email / Auth</th>
                        <th className="px-4 py-3">Track</th>
                        <th className="px-4 py-3">Score</th>
                        <th className="px-4 py-3">Percentage</th>
                        <th className="px-4 py-3">Breakdown (H/C/E)</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-4 py-3">Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#131D17]">
                      {loading ? (
                        <tr>
                          <td colSpan={8} className="px-4 py-8 text-center text-slate-500">
                            <RefreshCw className="h-5 w-5 animate-spin mx-auto mb-2 text-emerald-400" />
                            Fetching live Firestore records...
                          </td>
                        </tr>
                      ) : filtered.length === 0 ? (
                        <tr>
                          <td colSpan={8} className="px-4 py-8 text-center text-slate-500">
                            Koi exam attempt nahi mila. Jaise hi koi student test submit karega, yahan live record show hoga.
                          </td>
                        </tr>
                      ) : (
                        filtered.map((item) => {
                          const isPassed = item.percentage >= 60;
                          return (
                            <tr
                              key={item.attemptId}
                              onClick={() => setSelectedAttempt(item)}
                              className="hover:bg-emerald-950/20 cursor-pointer transition-colors"
                            >
                              <td className="px-4 py-3 font-semibold text-white">
                                {item.studentName}
                                <div className="text-[10px] font-mono text-slate-500">{item.attemptId}</div>
                              </td>
                              <td className="px-4 py-3 text-slate-400 font-mono text-[11px]">
                                {item.userEmail || 'Signed Candidate'}
                              </td>
                              <td className="px-4 py-3">
                                <span
                                  className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                                    item.track === 'advanced'
                                      ? 'bg-sky-500/20 text-sky-300 border border-sky-500/30'
                                      : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                                  }`}
                                >
                                  {item.track === 'advanced' ? 'Advanced' : 'Standard'}
                                </span>
                              </td>
                              <td className="px-4 py-3 font-bold text-white">
                                {item.totalScore} <span className="text-slate-500 font-normal">/ {item.maxScore || 60}</span>
                              </td>
                              <td className="px-4 py-3 font-bold">
                                <span className={isPassed ? 'text-emerald-400' : 'text-rose-400'}>
                                  {item.percentage}%
                                </span>
                              </td>
                              <td className="px-4 py-3 text-[11px] font-mono text-slate-400">
                                {item.subjectBreakdown ? (
                                  <span>
                                    {item.subjectBreakdown.HTML?.score || 0}/20 •{' '}
                                    {item.subjectBreakdown.CSS?.score || 0}/20 •{' '}
                                    {item.subjectBreakdown.Excel?.score || 0}/20
                                  </span>
                                ) : (
                                  'N/A'
                                )}
                              </td>
                              <td className="px-4 py-3">
                                <span
                                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold ${
                                    isPassed
                                      ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-500/30'
                                      : 'bg-rose-950/80 text-rose-300 border border-rose-500/30'
                                  }`}
                                >
                                  {isPassed ? (
                                    <>
                                      <CheckCircle2 className="h-3 w-3 text-emerald-400" /> PASSED
                                    </>
                                  ) : (
                                    <>
                                      <XCircle className="h-3 w-3 text-rose-400" /> RETAKE
                                    </>
                                  )}
                                </span>
                              </td>
                              <td className="px-4 py-3 text-slate-500 text-[11px] whitespace-nowrap">
                                {new Date(item.submittedAt).toLocaleDateString()}
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Firestore Storage Info Box */}
              <div className="p-4 rounded-xl bg-[#0A100C] border border-emerald-900/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-400">
                <div className="space-y-1">
                  <p className="font-semibold text-slate-200 flex items-center gap-1.5">
                    <BookOpen className="h-4 w-4 text-emerald-400" />
                    Student Data Storage Information
                  </p>
                  <p className="text-[11px] text-slate-400">
                    Tamam students ka data Firebase Firestore Database (`ai-studio-samigabolfinalsk...`) me do jagah store hota hai:
                    1. <code className="text-emerald-300">users/{'{userId}'}/exam_attempts</code> aur 2. <code className="text-emerald-300">all_exam_attempts</code>.
                  </p>
                </div>
                <a
                  href="https://console.firebase.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-emerald-950/60 border border-emerald-500/30 hover:bg-emerald-900/60 text-emerald-300 font-medium flex items-center gap-1 text-[11px] whitespace-nowrap"
                >
                  Firebase Web Console <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
