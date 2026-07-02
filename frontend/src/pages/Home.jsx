import { Link } from 'react-router-dom';
import { Brain, Code2, Trophy, Zap, ChevronRight, Terminal } from 'lucide-react';

const features = [
  { icon: Brain, title: 'AI Interviewer', desc: 'Powered by Google Gemini — asks real DSA questions, evaluates your logic, and gives expert feedback.' },
  { icon: Code2, title: 'All Difficulty Levels', desc: 'Easy warm-ups to Hard FAANG-level questions. Custom topics so you practice exactly what you need.' },
  { icon: Trophy, title: 'Detailed Report', desc: 'Get scored on technical accuracy, problem solving, and communication. Know exactly where to improve.' },
  { icon: Zap, title: 'Instant Feedback', desc: 'Real-time evaluation of time/space complexity, edge cases, and alternative approaches.' },
];

const topics = ['Arrays', 'Strings', 'Trees', 'Graphs', 'Dynamic Programming', 'Sorting', 'Binary Search', 'Recursion', 'Linked Lists', 'Stacks & Queues'];

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Nav */}
      <nav className="flex items-center justify-between px-8 py-5 border-b border-[#1e2333]">
        <div className="flex items-center gap-2">
          <Terminal size={20} className="text-[#00ff88]" />
          <span className="font-display font-bold text-white text-lg">InterviewAI</span>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
          <span className="w-2 h-2 rounded-full bg-[#00ff88] animate-pulse" />
          Powered by Gemini
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-8 pt-20 pb-16 text-center">
        <div className="inline-flex items-center gap-2 tag-green mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00ff88]" />
          Free · No signup required · Powered by Google Gemini
        </div>

        <h1 className="font-display font-bold text-5xl md:text-6xl lg:text-7xl text-white leading-tight mb-6">
          Ace your next<br />
          <span style={{ color: '#00ff88' }}>DSA Interview</span>
        </h1>

        <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Practice with an AI interviewer that asks real questions, evaluates your solutions, and gives detailed feedback — just like a real technical interview.
        </p>

        <div className="flex flex-wrap gap-4 justify-center">
          <Link to="/setup" className="btn-green text-base px-8 py-4">
            Start Interview <ChevronRight size={18} />
          </Link>
          <a href="#how-it-works" className="btn-outline text-base px-8 py-4">
            How it works
          </a>
        </div>

        {/* Topic pills */}
        <div className="flex flex-wrap gap-2 justify-center mt-12">
          {topics.map(t => (
            <span key={t} className="tag-blue text-xs">{t}</span>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="how-it-works" className="max-w-5xl mx-auto px-8 py-16">
        <div className="text-center mb-12">
          <p className="font-mono text-[#00ff88] text-sm mb-2">// how it works</p>
          <h2 className="font-display font-bold text-3xl text-white">Built for serious practice</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-5">
          {features.map((f, i) => (
            <div key={i} className="terminal-card p-6 group">
              <div className="w-10 h-10 rounded-xl bg-[#00ff88]/10 border border-[#00ff88]/20 flex items-center justify-center mb-4">
                <f.icon size={20} className="text-[#00ff88]" />
              </div>
              <h3 className="font-display font-semibold text-white text-base mb-2">{f.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Steps */}
      <section className="max-w-5xl mx-auto px-8 py-16">
        <div className="text-center mb-12">
          <p className="font-mono text-[#00ff88] text-sm mb-2">// process</p>
          <h2 className="font-display font-bold text-3xl text-white">3 steps to better interviews</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { step: '01', title: 'Configure', desc: 'Choose your difficulty — Easy, Medium, Hard, or Custom topic. Takes 10 seconds.' },
            { step: '02', title: 'Interview', desc: 'Chat with Alex, your AI interviewer. Answer questions, discuss approaches, get evaluated in real-time.' },
            { step: '03', title: 'Review', desc: 'Get a detailed scorecard with strengths, areas to improve, and topics to study next.' },
          ].map((s, i) => (
            <div key={i} className="terminal-card p-6 text-center">
              <div className="font-mono text-4xl font-bold text-[#00ff88]/20 mb-3">{s.step}</div>
              <h3 className="font-display font-semibold text-white text-base mb-2">{s.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-5xl mx-auto px-8 py-16">
        <div className="terminal-card p-12 text-center border-[#00ff88]/20">
          <h2 className="font-display font-bold text-3xl text-white mb-4">Ready to practice?</h2>
          <p className="text-slate-400 mb-8">Your next interview could be tomorrow. Start practicing today.</p>
          <Link to="/setup" className="btn-green text-base px-10 py-4">
            Start Interview <ChevronRight size={18} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#1e2333] py-6 px-8 text-center">
        <p className="text-slate-600 text-xs font-mono">
          InterviewAI · Built with React + Node.js + Google Gemini · Made by M Bhanu Teja
        </p>
      </footer>
    </main>
  );
}
