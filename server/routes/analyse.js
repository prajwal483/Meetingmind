const express = require('express');
const Groq = require('groq-sdk');

const router = express.Router();
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

// POST /api/analyse
// Body: { transcript: string, attendees: [{name, role, ratePerHour}] }
router.post('/', async (req, res) => {
  const { transcript, attendees = [] } = req.body;

  if (!transcript || transcript.trim().length < 20) {
    return res.status(400).json({ error: 'Transcript is too short to analyse.' });
  }

  const attendeeContext = attendees.length
    ? `Attendees: ${attendees.map(a => `${a.name} (${a.role})`).join(', ')}.`
    : 'Attendee names are not specified.';

  const prompt = `You are MeetingMind, an AI assistant that analyses meeting transcripts.

${attendeeContext}

Meeting transcript:
"""
${transcript.slice(0, 8000)}
"""

Analyse this meeting and respond with ONLY valid JSON in this exact structure — no markdown, no preamble:

{
  "summary": "2-3 sentence plain-english summary of what was discussed and decided",
  "keyDecisions": ["decision 1", "decision 2"],
  "actionItems": [
    {
      "task": "clear description of the task",
      "owner": "name or 'Unassigned'",
      "dueHint": "by [day/timeframe] or 'No deadline mentioned'"
    }
  ],
  "sentiment": {
    "overall": "positive|neutral|negative|mixed",
    "positive": 60,
    "neutral": 30,
    "concern": 10,
    "insight": "one sentence about the emotional tone or key tension in the meeting"
  },
  "talkTime": [
    { "name": "person name", "percentage": 40 }
  ],
  "meetingType": "standup|planning|retrospective|review|brainstorm|general",
  "productivityScore": 72,
  "productivityReason": "one sentence explaining the score"
}

Rules:
- talkTime percentages must sum to 100
- sentiment percentages (positive + neutral + concern) must sum to 100
- productivityScore is 0-100 based on how focused and outcome-driven the meeting was
- Extract real action items — if none exist, return an empty array
- Keep summary concise and factual`;

  try {
    const completion = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile', // Best quality model on Groq free tier
      max_tokens: 1024,
      temperature: 0.3, // Lower temp = more consistent JSON output
      messages: [
        {
          role: 'system',
          content: 'You are a meeting analysis assistant. Always respond with valid JSON only. No markdown, no explanation, no preamble.'
        },
        { role: 'user', content: prompt }
      ]
    });

    const raw = completion.choices[0]?.message?.content?.trim();
    if (!raw) return res.status(502).json({ error: 'AI returned an empty response. Try again.' });

    // Strip any accidental markdown fences
    const cleaned = raw
      .replace(/^```json\s*/i, '')
      .replace(/^```\s*/i, '')
      .replace(/```\s*$/i, '')
      .trim();

    let analysis;
    try {
      analysis = JSON.parse(cleaned);
    } catch {
      console.error('Failed to parse Groq response:', cleaned.slice(0, 300));
      return res.status(502).json({ error: 'AI returned unparseable data. Try again.' });
    }

    res.json({ analysis });
  } catch (err) {
    console.error('Groq API error:', err);
    if (err.status === 401) return res.status(401).json({ error: 'Invalid Groq API key. Check your .env file.' });
    if (err.status === 429) return res.status(429).json({ error: 'Groq rate limit hit. Wait a moment and try again.' });
    return res.status(500).json({ error: 'AI analysis failed: ' + (err.message || 'Unknown error') });
  }
});

module.exports = router;
