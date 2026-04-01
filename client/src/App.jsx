import { useState } from 'react';
import AttendeePanel from './components/AttendeePanel';
import AnalysisPanel from './components/AnalysisPanel';
import TranscriptInput from './components/TranscriptInput';
import { useCostTimer } from './hooks/useCostTimer';
import { analyseMeeting } from './api';

const DEFAULT_ATTENDEES = [
  { id: 1, name: 'You', role: 'Host', ratePerHour: 80 },
];

export default function App() {
  const [attendees, setAttendees] = useState(DEFAULT_ATTENDEES);
  const [timerRunning, setTimerRunning] = useState(true);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [view, setView] = useState('input'); // 'input' | 'results'

  const { totalCost, ratePerMinute, duration, reset } = useCostTimer(attendees, timerRunning);

  const handleAnalyse = async (transcript) => {
    setLoading(true);
    setError('');
    try {
      const { data } = await analyseMeeting(transcript, attendees);
      setAnalysis(data.analysis);
      setView('results');
    } catch (err) {
      setError(err.response?.data?.error || 'Analysis failed. Check your API key and try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setAnalysis(null);
    setView('input');
    setError('');
    reset();
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Top nav */}
      <header className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-2">
          <span className="text-lg font-semibold text-gray-900">MeetingMind</span>
          <span className="text-xs font-medium bg-brand-100 text-brand-600 px-2 py-0.5 rounded-full">AI</span>
        </div>
        <div className="flex items-center gap-4">
          {view === 'results' && (
            <button
              onClick={handleReset}
              className="text-sm text-gray-500 hover:text-gray-800 transition-colors border border-gray-200 px-3 py-1.5 rounded-lg"
            >
              ← New meeting
            </button>
          )}
          <a
            href="https://github.com/prajwal483"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-gray-400 hover:text-gray-600 transition-colors"
          >
            GitHub ↗
          </a>
        </div>
      </header>

      {/* Main layout */}
      <div className="flex flex-1 overflow-hidden" style={{ height: 'calc(100vh - 53px)' }}>

        {/* Left sidebar — always visible */}
        <aside className="w-64 bg-white border-r border-gray-200 flex flex-col flex-shrink-0 overflow-hidden">
          <AttendeePanel
            attendees={attendees}
            setAttendees={setAttendees}
            totalCost={totalCost}
            ratePerMinute={ratePerMinute}
            duration={duration}
            timerRunning={timerRunning}
            setTimerRunning={setTimerRunning}
          />
        </aside>

        {/* Main content area */}
        <main className="flex-1 flex flex-col overflow-hidden">
          {error && (
            <div className="mx-6 mt-4 p-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl flex items-center justify-between">
              <span>{error}</span>
              <button onClick={() => setError('')} className="text-red-400 hover:text-red-600 ml-4">✕</button>
            </div>
          )}

          {view === 'input' ? (
            <div className="flex-1 flex flex-col max-w-3xl mx-auto w-full px-6 py-6">
              {/* Hero */}
              <div className="mb-6">
                <h1 className="text-2xl font-semibold text-gray-900 mb-1">Analyse your meeting</h1>
                <p className="text-sm text-gray-500">
                  Paste any meeting transcript or notes — get AI-extracted action items, sentiment analysis, and productivity insights instantly.
                </p>
              </div>

              {/* Feature pills */}
              <div className="flex flex-wrap gap-2 mb-6">
                {['✦ AI summary', '✓ Action items', '◉ Sentiment', '◷ Talk time', '$ Cost tracking'].map(f => (
                  <span key={f} className="text-xs bg-brand-50 text-brand-600 border border-brand-100 px-3 py-1 rounded-full font-medium">
                    {f}
                  </span>
                ))}
              </div>

              {/* Transcript input */}
              <div className="flex-1 bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm min-h-0">
                <TranscriptInput onAnalyse={handleAnalyse} loading={loading} />
              </div>
            </div>
          ) : (
            <div className="flex-1 overflow-hidden bg-white border-l border-gray-100">
              <AnalysisPanel analysis={analysis} />
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
