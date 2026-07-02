import { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Send, StopCircle, Terminal, Clock, Loader2, ChevronRight } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import toast from 'react-hot-toast';

const API = import.meta.env.VITE_API_URL || '';

export default function Interview() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { difficulty = 'Medium', customTopic = '' } = state || {};

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [starting, setStarting] = useState(true);
  const [elapsed, setElapsed] = useState(0);
  const [exchangeCount, setExchangeCount] = useState(0);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);
  const timerRef = useRef(null);

  const diffColor = {
    Easy: '#00ff88', Medium: '#4f9eff', Hard: '#ff4757', Custom: '#ffd700',
  }[difficulty] || '#00ff88';

  // Start timer
  useEffect(() => {
    timerRef.current = setInterval(() => setElapsed(e => e + 1), 1000);
    return () => clearInterval(timerRef.current);
  }, []);

  const formatTime = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  // Start interview on mount
  useEffect(() => {
    if (!state) { navigate('/setup'); return; }
    startInterview();
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const startInterview = async () => {
    setStarting(true);
    try {
      const res = await fetch(`${API}/api/interview/start`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ difficulty, customTopic }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setMessages([{ role: 'model', content: data.message }]);
    } catch (err) {
      toast.error(err.message || 'Failed to start. Check your API key.');
    } finally {
      setStarting(false);
      inputRef.current?.focus();
    }
  };

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const userMsg = input.trim();
    setInput('');

    const newMessages = [...messages, { role: 'user', content: userMsg }];
    setMessages(newMessages);
    setLoading(true);
    setExchangeCount(c => c + 1);

    try {
      const res = await fetch(`${API}/api/interview/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          history: messages,
          message: userMsg,
          difficulty,
          customTopic,
        }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setMessages([...newMessages, { role: 'model', content: data.message }]);
    } catch (err) {
      toast.error(err.message || 'Failed to get response.');
      setMessages(newMessages);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  const endInterview = async () => {
    clearInterval(timerRef.current);
    navigate('/report', {
      state: { history: messages, difficulty, customTopic, elapsed },
    });
  };

  const handleKey = e => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="h-screen flex flex-col bg-[#0c0e14]">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-3 border-b border-[#1e2333] shrink-0">
        <div className="flex items-center gap-3">
          <Terminal size={18} className="text-[#00ff88]" />
          <span className="font-display font-bold text-white">InterviewAI</span>
          <span className="w-px h-4 bg-[#1e2333]" />
          <span className="font-mono text-xs px-2 py-0.5 rounded-full border"
            style={{ color: diffColor, borderColor: `${diffColor}30`, background: `${diffColor}10` }}>
            {difficulty}{customTopic ? ` · ${customTopic}` : ''}
          </span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 font-mono text-xs text-slate-500">
            <Clock size={13} />
            <span>{formatTime(elapsed)}</span>
          </div>
          <span className="font-mono text-xs text-slate-600">{exchangeCount} exchanges</span>
          <button onClick={endInterview}
            className="flex items-center gap-2 px-4 py-2 bg-[#ff4757]/10 border border-[#ff4757]/30
                       text-[#ff4757] rounded-lg text-xs font-display font-semibold
                       hover:bg-[#ff4757]/20 transition-colors">
            <StopCircle size={13} /> End & Get Report
          </button>
        </div>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-5">
        {starting ? (
          <div className="flex flex-col items-center justify-center h-full gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#00ff88]/10 border border-[#00ff88]/20 flex items-center justify-center">
              <Loader2 size={22} className="text-[#00ff88] animate-spin" />
            </div>
            <p className="font-mono text-sm text-slate-500">Alex is preparing your interview...</p>
          </div>
        ) : (
          messages.map((msg, i) => (
            <div key={i} className={`flex gap-3 animate-slide-up ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
              {/* Avatar */}
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-xs font-display font-bold
                ${msg.role === 'model'
                  ? 'bg-[#00ff88]/15 border border-[#00ff88]/30 text-[#00ff88]'
                  : 'bg-[#4f9eff]/15 border border-[#4f9eff]/30 text-[#4f9eff]'
                }`}>
                {msg.role === 'model' ? 'AI' : 'You'}
              </div>

              {/* Bubble */}
              <div className={`max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-relaxed
                ${msg.role === 'model'
                  ? 'bg-[#13151f] border border-[#1e2333] text-slate-300'
                  : 'bg-[#4f9eff]/10 border border-[#4f9eff]/20 text-slate-200'
                }`}>
                <div className="chat-content">
                  <ReactMarkdown>{msg.content}</ReactMarkdown>
                </div>
              </div>
            </div>
          ))
        )}

        {loading && (
          <div className="flex gap-3 animate-fade-in">
            <div className="w-8 h-8 rounded-xl bg-[#00ff88]/15 border border-[#00ff88]/30 flex items-center justify-center text-xs font-display font-bold text-[#00ff88] shrink-0">
              AI
            </div>
            <div className="bg-[#13151f] border border-[#1e2333] rounded-2xl px-4 py-3">
              <div className="flex gap-1 items-center h-5">
                <span className="w-1.5 h-1.5 bg-[#00ff88] rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-1.5 h-1.5 bg-[#00ff88] rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-1.5 h-1.5 bg-[#00ff88] rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="px-6 py-4 border-t border-[#1e2333] shrink-0">
        {exchangeCount >= 4 && (
          <div className="mb-3 flex items-center gap-2 text-xs font-mono text-slate-500">
            <span>Ready to wrap up?</span>
            <button onClick={endInterview}
              className="text-[#00ff88] hover:underline flex items-center gap-1">
              Get your report <ChevronRight size={12} />
            </button>
          </div>
        )}
        <div className="flex gap-3">
          <textarea
            ref={inputRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKey}
            rows={2}
            disabled={loading || starting}
            placeholder="Type your answer... (Enter to send, Shift+Enter for new line)"
            className="input-field flex-1 resize-none"
          />
          <button onClick={sendMessage} disabled={loading || starting || !input.trim()}
            className="btn-green px-4 self-end py-3">
            {loading ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
          </button>
        </div>
        <p className="text-slate-700 text-xs font-mono mt-2 text-center">
          Press Enter to send · Shift+Enter for new line
        </p>
      </div>
    </div>
  );
}
