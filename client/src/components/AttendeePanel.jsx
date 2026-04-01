import { useState } from 'react';

const AVATAR_COLORS = [
  { bg: '#EEEDFE', text: '#534AB7' },
  { bg: '#E1F5EE', text: '#0F6E56' },
  { bg: '#FAEEDA', text: '#854F0B' },
  { bg: '#FAECE7', text: '#993C1D' },
  { bg: '#E6F1FB', text: '#185FA5' },
  { bg: '#EAF3DE', text: '#3B6D11' },
];

const PRESET_ROLES = [
  { role: 'CEO / CTO', rate: 200 },
  { role: 'Engineering Lead', rate: 120 },
  { role: 'Product Manager', rate: 100 },
  { role: 'Senior Developer', rate: 90 },
  { role: 'Developer', rate: 70 },
  { role: 'Designer', rate: 75 },
  { role: 'Data Analyst', rate: 65 },
  { role: 'Intern', rate: 20 },
];

function initials(name) {
  return name.trim().split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() || '?';
}

export default function AttendeePanel({ attendees, setAttendees, totalCost, ratePerMinute, duration, timerRunning, setTimerRunning }) {
  const [form, setForm] = useState({ name: '', role: '', ratePerHour: '' });
  const [showForm, setShowForm] = useState(false);

  const addAttendee = () => {
    if (!form.name.trim()) return;
    setAttendees(prev => [...prev, {
      id: Date.now(),
      name: form.name.trim(),
      role: form.role || 'Team member',
      ratePerHour: Number(form.ratePerHour) || 60,
    }]);
    setForm({ name: '', role: '', ratePerHour: '' });
    setShowForm(false);
  };

  const removeAttendee = (id) => setAttendees(prev => prev.filter(a => a.id !== id));

  const applyPreset = (preset) => setForm(f => ({ ...f, role: preset.role, ratePerHour: String(preset.rate) }));

  return (
    <div className="flex flex-col h-full">
      {/* Cost ticker */}
      <div className="bg-brand-500 text-white p-5 rounded-t-none">
        <div className="text-xs font-medium opacity-70 uppercase tracking-widest mb-1">Meeting cost</div>
        <div className="text-4xl font-semibold tabular mb-1">
          ${totalCost.toFixed(2)}
        </div>
        <div className="flex items-center gap-3 text-xs opacity-70">
          <span className="tabular">{duration}</span>
          <span>·</span>
          <span>${ratePerMinute.toFixed(2)}/min</span>
        </div>
        <button
          onClick={() => setTimerRunning(r => !r)}
          className="mt-3 text-xs bg-white/20 hover:bg-white/30 transition-colors px-3 py-1.5 rounded-lg font-medium"
        >
          {timerRunning ? '⏸ Pause timer' : '▶ Resume timer'}
        </button>
      </div>

      {/* Attendees list */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            Attendees ({attendees.length})
          </span>
          <button
            onClick={() => setShowForm(s => !s)}
            className="text-xs text-brand-500 hover:text-brand-600 font-medium transition-colors"
          >
            {showForm ? 'Cancel' : '+ Add'}
          </button>
        </div>

        {/* Add attendee form */}
        {showForm && (
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-3 mb-3 space-y-2">
            <input
              value={form.name}
              onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
              placeholder="Name"
              className="w-full text-sm border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-brand-400"
            />
            <input
              value={form.role}
              onChange={e => setForm(f => ({ ...f, role: e.target.value }))}
              placeholder="Role"
              className="w-full text-sm border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-brand-400"
            />
            <div className="flex gap-2">
              <input
                type="number"
                value={form.ratePerHour}
                onChange={e => setForm(f => ({ ...f, ratePerHour: e.target.value }))}
                placeholder="$/hr"
                className="w-full text-sm border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-brand-400"
              />
              <button
                onClick={addAttendee}
                className="bg-brand-500 text-white text-sm px-3 py-1.5 rounded-lg hover:bg-brand-600 transition-colors whitespace-nowrap"
              >
                Add
              </button>
            </div>
            {/* Role presets */}
            <div className="pt-1">
              <div className="text-xs text-gray-400 mb-1.5">Quick presets:</div>
              <div className="flex flex-wrap gap-1">
                {PRESET_ROLES.map(p => (
                  <button
                    key={p.role}
                    onClick={() => applyPreset(p)}
                    className="text-xs bg-white border border-gray-200 px-2 py-0.5 rounded-full hover:border-brand-400 hover:text-brand-600 transition-colors"
                  >
                    {p.role}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Attendee rows */}
        <div className="space-y-1">
          {attendees.map((a, i) => {
            const color = AVATAR_COLORS[i % AVATAR_COLORS.length];
            return (
              <div key={a.id} className="flex items-center gap-3 py-2 border-b border-gray-100 last:border-0 group">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0"
                  style={{ background: color.bg, color: color.text }}
                >
                  {initials(a.name)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-gray-800 truncate">{a.name}</div>
                  <div className="text-xs text-gray-400 truncate">{a.role}</div>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="text-xs text-gray-500 tabular">${a.ratePerHour}/hr</div>
                  <button
                    onClick={() => removeAttendee(a.id)}
                    className="text-xs text-gray-300 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100"
                  >
                    remove
                  </button>
                </div>
              </div>
            );
          })}
          {attendees.length === 0 && (
            <p className="text-xs text-gray-400 text-center py-4">Add attendees to track cost</p>
          )}
        </div>
      </div>
    </div>
  );
}
