import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Home from './pages/Home';
import Setup from './pages/Setup';
import Interview from './pages/Interview';
import Report from './pages/Report';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0c0e14] relative">
      <div className="scanline" />
      <div className="relative z-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/setup" element={<Setup />} />
          <Route path="/interview" element={<Interview />} />
          <Route path="/report" element={<Report />} />
        </Routes>
      </div>
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#13151f',
            color: '#e2e8f0',
            border: '1px solid #1e2333',
            fontFamily: 'Inter, sans-serif',
            fontSize: '13px',
          },
        }}
      />
    </div>
  );
}
