import { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { Trophy, Target, MessageSquare, Brain, ArrowRight, RotateCcw, Terminal, Loader2, CheckCircle, XCircle, BookOpen } from 'lucide-react';

const API = import.meta.env.VITE_API_URL || '';

function ScoreRing({ score, color, size = 80 }) {
  const r = 30;
  const circ = 2 * Math.PI * r;
  const offset = circ - (score / 10) * circ;
  return (
    <svg width={size} height={size} viewBox="0 0 80 80">
      <circle cx="40" cy="40" r={r} fill="none" stroke="#1e2333" strokeWidth="6" />
      <circle cx="40" cy="40" r={r} fill="none" stroke={color} strokeWidth="6"
        strokeDasharray={circ} strokeDashoffset={offset}
        strokeLinecap="round" transform="rotate(-90 40 40)"
        style={{ transition: 'stroke-dashoffset 1.5s ease' }} />
      <text x="40" y="44" textAnchor="middle" fill="white"
        fontSize="14" fontFamily="Space Grotesk" fontWeight="700">{score}/10</text>
    </svg>
  );
}

export default function Report() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!state?.history) { navigate('/'); return; }
    generateReport();
  }, []);

  const generateReport = async () => {
    try {
      const res = await fetch(`${API}/api/interview/report`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          history: state.history,
          difficulty: state.difficulty,
          customTopic: state.customTopic,
        }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setReport(data);
    } catch (err) {
      setError(err.message || 'Failed to generate report.');
    } finally {
      setLoading(false);
    }
  };

  const verdictColor = {
    'Strong Hire': '#00ff88',
    'Hire': '#4f9eff',
    'No Hire': '#ff4757',
  };

  const formatTime = s => s
    ? `${Math.floor(s / 60)}m ${s % 60}s`
    : 'N/A';

  if (loading) return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4">
      <div className="w-14 h-14 rounded-2xl bg-[#00ff88]/10 border border-[#00ff88]/20 flex items-center justify-center">
        <Loader2 size={26} className="text-[#00ff88] animate-spin" />
      </div>
      <p className="font-mono text-slate-500 text-sm">Generating your report...</p>
      <p className="font-mono text-slate-600 text-xs">Alex is evaluating your performance</p>
    </div>
  );

  if (error) return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 px-6 text-center">
      <XCircle size={40} className="text-[#ff4757]" />
      <h2 className="font-display font-bold text-white text-xl">Failed to generate report</h2>
      <p className="text-slate-500 text-sm">{error}</p>
      <Link to="/" className="btn-outline mt-4">Back to Home</Link>
    </div>
  );

  return (
    <main className="min-h-screen max-w-3xl mx-auto px-6 py-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-10">
        <div className="flex items-center gap-2">
          <Terminal size={18} className="text-[#00ff88]" />
          <span className="font-display font-bold text-white">InterviewAI</span>
        </div>
        <span className="font-mono text-xs text-slate-500">
          {state.difficulty}{state.customTopic ? ` · ${state.customTopic}` : ''} · {formatTime(state.elapsed)}
        </span>
      </div>

      <p className="font-mono text-[#00ff88] text-sm mb-2">// interview complete</p>
      <h1 className="font-display font-bold text-3xl text-white mb-2">Your Report</h1>
      <p className="text-slate-500 mb-10">Here's how you performed in today's mock interview.</p>

      {/* Verdict banner */}
      <div className="terminal-card p-6 mb-6 flex items-center justify-between"
        style={{ borderColor: `${verdictColor[report.verdict] || '#1e2333'}40`, background: `${verdictColor[report.verdict] || '#1e2333'}08` }}>
        <div>
          <p className="font-mono text-xs text-slate-500 mb-1">Overall verdict</p>
          <p className="font-display font-bold text-2xl" style={{ color: verdictColor[report.verdict] || '#fff' }}>
            {report.verdict}
          </p>
        </div>
        <Trophy size={36} style={{ color: verdictColor[report.verdict] || '#fff', opacity: 0.6 }} />
      </div>

      {/* Summary */}
      <div className="terminal-card p-5 mb-6">
        <p className="font-mono text-[#00ff88] text-xs mb-3">// summary</p>
        <p className="text-slate-300 text-sm leading-relaxed">{report.summary}</p>
      </div>

      {/* Score cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Overall', score: report.overallScore, color: '#00ff88', icon: Trophy },
          { label: 'Technical', score: report.technicalScore, color: '#4f9eff', icon: Brain },
          { label: 'Problem Solving', score: report.problemSolvingScore, color: '#ffd700', icon: Target },
          { label: 'Communication', score: report.communicationScore, color: '#9d4edd', icon: MessageSquare },
        ].map((s, i) => (
          <div key={i} className="terminal-card p-4 text-center">
            <ScoreRing score={s.score} color={s.color} />
            <p className="font-display font-semibold text-white text-xs mt-2">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Strengths & Improvements */}
      <div className="grid sm:grid-cols-2 gap-4 mb-6">
        <div className="terminal-card p-5">
          <div className="flex items-center gap-2 mb-4">
            <CheckCircle size={16} className="text-[#00ff88]" />
            <p className="font-display font-semibold text-white text-sm">Strengths</p>
          </div>
          <ul className="space-y-2">
            {report.strengths?.map((s, i) => (
              <li key={i} className="flex gap-2 text-slate-400 text-xs leading-relaxed">
                <span className="text-[#00ff88] mt-0.5 shrink-0">→</span>
                {s}
              </li>
            ))}
          </ul>
        </div>
        <div className="terminal-card p-5">
          <div className="flex items-center gap-2 mb-4">
            <XCircle size={16} className="text-[#ff4757]" />
            <p className="font-display font-semibold text-white text-sm">Areas to Improve</p>
          </div>
          <ul className="space-y-2">
            {report.improvements?.map((s, i) => (
              <li key={i} className="flex gap-2 text-slate-400 text-xs leading-relaxed">
                <span className="text-[#ff4757] mt-0.5 shrink-0">→</span>
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Topics to study */}
      <div className="terminal-card p-5 mb-8">
        <div className="flex items-center gap-2 mb-4">
          <BookOpen size={16} className="text-[#4f9eff]" />
          <p className="font-display font-semibold text-white text-sm">Topics to Study Next</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {report.topicsToStudy?.map((t, i) => (
            <span key={i} className="tag-blue text-xs">{t}</span>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-3">
        <Link to="/setup" className="btn-green flex-1 justify-center py-3.5">
          <RotateCcw size={16} /> Practice Again
        </Link>
        <Link to="/" className="btn-outline flex-1 justify-center py-3.5">
          Home <ArrowRight size={16} />
        </Link>
      </div>
    </main>
  );
}
