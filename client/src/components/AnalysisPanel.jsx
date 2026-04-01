import { useState } from 'react';

const TABS = ['Summary', 'Actions', 'Sentiment', 'Talk time'];

function ProgressBar({ value, color }) {
  return (
    <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
      <div
        className="h-full rounded-full transition-all duration-700"
        style={{ width: `${Math.min(100, Math.max(0, value))}%`, background: color }}
      />
    </div>
  );
}

const SENTIMENT_COLORS = { positive: '#1D9E75', neutral: '#888780', concern: '#D85A30' };
const TALK_COLORS = ['#7F77DD', '#1D9E75', '#EF9F27', '#D85A30', '#185FA5', '#3B6D11'];

const MEETING_TYPE_LABELS = {
  standup: '🔄 Standup', planning: '📋 Planning', retrospective: '🔍 Retro',
  review: '👁 Review', brainstorm: '💡 Brainstorm', general: '💬 General'
};

export default function AnalysisPanel({ analysis }) {
  const [tab, setTab] = useState('Summary');

  if (!analysis) return null;

  return (
    <div className="flex flex-col h-full">
      {/* Top stats strip */}
      <div className="grid grid-cols-3 border-b border-gray-200">
        <div className="px-5 py-3 border-r border-gray-200">
          <div className="text-xs text-gray-400 mb-0.5">Meeting type</div>
          <div className="text-sm font-medium text-gray-800">
            {MEETING_TYPE_LABELS[analysis.meetingType] || '💬 General'}
          </div>
        </div>
        <div className="px-5 py-3 border-r border-gray-200">
          <div className="text-xs text-gray-400 mb-0.5">Productivity score</div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-gray-800">{analysis.productivityScore}/100</span>
            <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${analysis.productivityScore}%`,
                  background: analysis.productivityScore > 70 ? '#1D9E75' : analysis.productivityScore > 40 ? '#EF9F27' : '#D85A30'
                }}
              />
            </div>
          </div>
        </div>
        <div className="px-5 py-3">
          <div className="text-xs text-gray-400 mb-0.5">Action items</div>
          <div className="text-sm font-medium text-gray-800">
            {analysis.actionItems?.length || 0} tasks assigned
          </div>
        </div>
      </div>

      {/* Tab bar */}
      <div className="flex border-b border-gray-200 bg-gray-50">
        {TABS.map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-5 py-2.5 text-xs font-medium transition-colors border-b-2 -mb-px ${
              tab === t
                ? 'border-brand-500 text-brand-600 bg-white'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            {t}
            {t === 'Actions' && analysis.actionItems?.length > 0 && (
              <span className="ml-1.5 bg-brand-100 text-brand-600 text-xs px-1.5 py-0.5 rounded-full">
                {analysis.actionItems.length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="flex-1 overflow-y-auto p-5">

        {/* SUMMARY TAB */}
        {tab === 'Summary' && (
          <div className="space-y-5">
            <div>
              <div className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Overview</div>
              <p className="text-sm text-gray-700 leading-relaxed">{analysis.summary}</p>
            </div>
            {analysis.keyDecisions?.length > 0 && (
              <div>
                <div className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Key decisions</div>
                <ul className="space-y-2">
                  {analysis.keyDecisions.map((d, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                      <span className="text-brand-400 mt-0.5 flex-shrink-0">◆</span>
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {analysis.productivityReason && (
              <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                <div className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">AI productivity note</div>
                <p className="text-sm text-gray-600">{analysis.productivityReason}</p>
              </div>
            )}
          </div>
        )}

        {/* ACTIONS TAB */}
        {tab === 'Actions' && (
          <div>
            {analysis.actionItems?.length === 0 ? (
              <p className="text-sm text-gray-400 text-center py-8">No action items detected in this meeting.</p>
            ) : (
              <div className="space-y-3">
                {analysis.actionItems.map((item, i) => (
                  <ActionItem key={i} item={item} />
                ))}
              </div>
            )}
          </div>
        )}

        {/* SENTIMENT TAB */}
        {tab === 'Sentiment' && (
          <div className="space-y-5">
            <div>
              <div className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">Tone breakdown</div>
              <div className="space-y-3">
                {['positive', 'neutral', 'concern'].map(key => (
                  <div key={key} className="flex items-center gap-3">
                    <div className="text-xs text-gray-500 w-16 capitalize">{key}</div>
                    <ProgressBar value={analysis.sentiment[key] || 0} color={SENTIMENT_COLORS[key]} />
                    <div className="text-xs text-gray-500 w-8 text-right tabular">
                      {analysis.sentiment[key] || 0}%
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
              <div className="text-xs font-semibold text-amber-700 uppercase tracking-wide mb-1">AI insight</div>
              <p className="text-sm text-amber-800">{analysis.sentiment.insight}</p>
            </div>
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-200">
              <div className="text-2xl">
                {analysis.sentiment.overall === 'positive' ? '😊' :
                 analysis.sentiment.overall === 'negative' ? '😟' :
                 analysis.sentiment.overall === 'mixed' ? '😐' : '🙂'}
              </div>
              <div>
                <div className="text-xs text-gray-400 mb-0.5">Overall mood</div>
                <div className="text-sm font-medium text-gray-700 capitalize">{analysis.sentiment.overall}</div>
              </div>
            </div>
          </div>
        )}

        {/* TALK TIME TAB */}
        {tab === 'Talk time' && (
          <div>
            {(!analysis.talkTime || analysis.talkTime.length === 0) ? (
              <p className="text-sm text-gray-400 text-center py-8">Not enough speaker data to calculate talk time.</p>
            ) : (
              <div className="space-y-3">
                <div className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">Speaking distribution</div>
                {analysis.talkTime.map((person, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="text-xs text-gray-600 w-24 truncate">{person.name}</div>
                    <ProgressBar value={person.percentage} color={TALK_COLORS[i % TALK_COLORS.length]} />
                    <div className="text-xs text-gray-500 w-8 text-right tabular">{person.percentage}%</div>
                  </div>
                ))}
                <p className="text-xs text-gray-400 pt-2">
                  Tip: balanced talk time (20–30% each in a 4-person meeting) usually indicates better engagement.
                </p>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}

function ActionItem({ item }) {
  const [done, setDone] = useState(false);
  return (
    <div className={`flex items-start gap-3 p-3 rounded-xl border transition-all ${done ? 'bg-gray-50 border-gray-100 opacity-60' : 'bg-white border-gray-200'}`}>
      <button
        onClick={() => setDone(d => !d)}
        className={`w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors ${
          done ? 'bg-brand-500 border-brand-500 text-white' : 'border-gray-300 hover:border-brand-400'
        }`}
      >
        {done && <span className="text-xs">✓</span>}
      </button>
      <div className="flex-1">
        <p className={`text-sm font-medium ${done ? 'line-through text-gray-400' : 'text-gray-800'}`}>{item.task}</p>
        <div className="flex items-center gap-3 mt-1">
          <span className="text-xs text-brand-500 font-medium">{item.owner}</span>
          <span className="text-xs text-gray-400">{item.dueHint}</span>
        </div>
      </div>
    </div>
  );
}
