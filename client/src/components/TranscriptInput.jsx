import { useState } from 'react';

const SAMPLE_TRANSCRIPT = `Sarah: Alright everyone, let's get started. Today we need to finalise the Q3 roadmap and decide what to do about the mobile feature delay.

Mike: I've been thinking about this a lot. The API performance issues are blocking three other teams right now. I think we need to prioritise that over mobile.

Priya: I agree with Mike. I've got the wireframes almost done for mobile, but if the API isn't stable it won't matter anyway.

Sarah: That makes sense. Alex, how long do you think the API work will take?

Alex: Realistically, if we focus on it properly, about two weeks. But we'll need to set up a staging environment for load testing first.

Sarah: Okay, let's make that call. Mobile gets pushed to Q4. Alex, can you set up the staging environment by Thursday?

Alex: Yes, I can do that.

Mike: I'll update the roadmap doc to reflect the new priorities. I'll have it done by Wednesday.

Sarah: Great. Priya, let's still get the wireframes finished by Friday so we're ready to go in Q4.

Priya: No problem, I'll send them over by end of day Friday.

Sarah: Perfect. And I'll take ownership of the API benchmarks — I'll have results by Thursday. Any concerns?

Alex: I'm a bit worried about the timeline risk if we hit unexpected issues in the migration.

Sarah: Fair point. Let's keep it on the risk register. Anything else? Okay, we're good. Thanks everyone.`;

export default function TranscriptInput({ onAnalyse, loading }) {
  const [transcript, setTranscript] = useState('');

  const handleSample = () => setTranscript(SAMPLE_TRANSCRIPT);

  const handleSubmit = () => {
    if (transcript.trim().length < 20) return;
    onAnalyse(transcript);
  };

  const wordCount = transcript.trim().split(/\s+/).filter(Boolean).length;

  return (
    <div className="flex flex-col h-full p-5 gap-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-semibold text-gray-700">Meeting transcript</h2>
          <p className="text-xs text-gray-400 mt-0.5">Paste your notes, transcript, or meeting summary</p>
        </div>
        <button
          onClick={handleSample}
          className="text-xs text-brand-500 hover:text-brand-600 font-medium transition-colors border border-brand-200 px-3 py-1.5 rounded-lg hover:bg-brand-50"
        >
          Load sample
        </button>
      </div>

      <textarea
        value={transcript}
        onChange={e => setTranscript(e.target.value)}
        placeholder="Paste your meeting transcript here…&#10;&#10;Tip: Include speaker names (e.g. 'Sarah: Let's discuss...') for better talk-time analysis and action item attribution."
        className="flex-1 w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 leading-relaxed resize-none focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-transparent placeholder-gray-300"
      />

      <div className="flex items-center justify-between">
        <span className="text-xs text-gray-400 tabular">
          {wordCount > 0 ? `${wordCount} words` : 'Start typing or paste a transcript'}
        </span>
        <button
          onClick={handleSubmit}
          disabled={loading || transcript.trim().length < 20}
          className="flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-colors disabled:opacity-40 disabled:cursor-not-allowed shadow-sm"
        >
          {loading ? (
            <>
              <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Analysing…
            </>
          ) : (
            <>✦ Analyse meeting</>
          )}
        </button>
      </div>
    </div>
  );
}
