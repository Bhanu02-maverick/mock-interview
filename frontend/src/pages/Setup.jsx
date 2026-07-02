import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Terminal, ChevronRight, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const difficulties = [
  { id: 'Easy', label: 'Easy', color: '#00ff88', desc: 'Arrays, Strings, Basic Loops', time: '20-30 min', examples: 'Two Sum, Reverse String, FizzBuzz' },
  { id: 'Medium', label: 'Medium', color: '#4f9eff', desc: 'Trees, Graphs, DP, Sliding Window', time: '30-45 min', examples: 'LRU Cache, Word Break, Coin Change' },
  { id: 'Hard', label: 'Hard', color: '#ff4757', desc: 'Advanced DP, Complex Graphs, Segment Trees', time: '45-60 min', examples: 'Trapping Rain Water, Word Ladder II' },
  { id: 'Custom', label: 'Custom', color: '#ffd700', desc: 'You choose the exact topic', time: 'Flexible', examples: 'Type any topic below' },
];

const quickTopics = ['Binary Search', 'Dynamic Programming', 'Graph BFS/DFS', 'Two Pointers', 'Sliding Window', 'Recursion', 'Backtracking', 'Heap/Priority Queue'];

export default function Setup() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState('Medium');
  const [customTopic, setCustomTopic] = useState('');

  const handleStart = () => {
    if (selected === 'Custom' && !customTopic.trim()) return;
    navigate('/interview', {
      state: { difficulty: selected, customTopic: customTopic.trim() },
    });
  };

  return (
    <main className="min-h-screen max-w-3xl mx-auto px-6 py-10">
      {/* Nav */}
      <div className="flex items-center justify-between mb-12">
        <Link to="/" className="flex items-center gap-2 text-slate-500 hover:text-white transition-colors text-sm">
          <ArrowLeft size={16} /> Back
        </Link>
        <div className="flex items-center gap-2">
          <Terminal size={16} className="text-[#00ff88]" />
          <span className="font-display font-bold text-white">InterviewAI</span>
        </div>
      </div>

      <p className="font-mono text-[#00ff88] text-sm mb-2">// configure session</p>
      <h1 className="font-display font-bold text-3xl text-white mb-2">Set up your interview</h1>
      <p className="text-slate-500 mb-10">Choose difficulty and topic. Alex will tailor questions to your selection.</p>

      {/* Difficulty cards */}
      <div className="grid sm:grid-cols-2 gap-4 mb-8">
        {difficulties.map(d => (
          <button
            key={d.id}
            onClick={() => setSelected(d.id)}
            className={`terminal-card p-5 text-left transition-all duration-200 ${
              selected === d.id
                ? 'border-2'
                : 'border border-[#1e2333] hover:border-[#1e2333]/80'
            }`}
            style={selected === d.id ? { borderColor: d.color, background: `${d.color}08` } : {}}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="font-display font-bold text-white text-base">{d.label}</span>
              {selected === d.id && (
                <span className="w-5 h-5 rounded-full flex items-center justify-center text-xs"
                  style={{ background: d.color, color: '#0c0e14' }}>✓</span>
              )}
            </div>
            <p className="text-slate-500 text-xs mb-3 leading-relaxed">{d.desc}</p>
            <div className="flex flex-wrap gap-2">
              <span className="font-mono text-xs px-2 py-0.5 rounded-full border"
                style={{ color: d.color, borderColor: `${d.color}30`, background: `${d.color}10` }}>
                ⏱ {d.time}
              </span>
            </div>
            <p className="text-slate-600 text-xs mt-2 font-mono">{d.examples}</p>
          </button>
        ))}
      </div>

      {/* Custom topic input */}
      {selected === 'Custom' && (
        <div className="mb-6 animate-slide-up">
          <label className="block text-slate-400 text-sm mb-3 font-display font-medium">
            What topic do you want to focus on?
          </label>
          <input
            type="text"
            value={customTopic}
            onChange={e => setCustomTopic(e.target.value)}
            placeholder="e.g. Binary Search Trees, Dijkstra's Algorithm, Knapsack DP..."
            className="input-field"
          />
          <div className="flex flex-wrap gap-2 mt-3">
            {quickTopics.map(t => (
              <button key={t} onClick={() => setCustomTopic(t)}
                className="text-xs font-mono px-3 py-1 rounded-full border border-[#1e2333] text-slate-500
                           hover:border-[#ffd700]/40 hover:text-[#ffd700] transition-colors">
                {t}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Summary */}
      <div className="terminal-card p-4 mb-8 flex items-center gap-4">
        <div className="w-2 h-2 rounded-full bg-[#00ff88] animate-pulse" />
        <div className="flex-1">
          <p className="text-white text-sm font-display font-medium">
            {selected} interview
            {selected === 'Custom' && customTopic ? ` — ${customTopic}` : ''}
          </p>
          <p className="text-slate-500 text-xs">
            Alex will greet you and start with an appropriate question
          </p>
        </div>
      </div>

      <button
        onClick={handleStart}
        disabled={selected === 'Custom' && !customTopic.trim()}
        className="btn-green w-full justify-center py-4 text-base"
      >
        Start Interview <ChevronRight size={18} />
      </button>
    </main>
  );
}
