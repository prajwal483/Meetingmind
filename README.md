# MeetingMind AI

> AI-powered meeting intelligence — extract action items, analyse sentiment, and track the real cost of your meetings in real time.

**Live demo:** [meetingmind.vercel.app](https://meetingmind.vercel.app) ← add your URL after deploying

**GitHub:** [prajwal483](https://github.com/prajwal483)

---

## The problem it solves

People waste hours in unfocused meetings, lose action items in messy notes, and have no idea how much those meetings actually cost. MeetingMind fixes this: paste any transcript and get AI-powered insights in seconds — plus a live cost ticker so teams feel the urgency.

## Features

| Feature | What it does |
|---|---|
| **Live cost ticker** | Calculates cost per second based on each attendee's hourly rate |
| **AI summary** | 2–3 sentence plain-English overview of what was decided |
| **Action item extraction** | Pulls out tasks, owners, and deadlines with checkboxes |
| **Sentiment analysis** | Positive / neutral / concern breakdown with AI insight |
| **Talk time breakdown** | Who dominated the conversation |
| **Productivity score** | 0–100 AI score with explanation |
| **Meeting type detection** | Standup, planning, retro, brainstorm, etc. |

## Tech stack

| Layer | Tech |
|---|---|
| Frontend | React 18, Tailwind CSS, Vite |
| Backend | Node.js, Express |
| AI | Anthropic Claude API (claude-haiku-4-5) |
| Deployment | Vercel (frontend) + Railway (backend) |

## Project structure

```
meetingmind/
├── client/               # React frontend
│   └── src/
│       ├── api/          # Axios API calls
│       ├── components/   # AttendeePanel, AnalysisPanel, TranscriptInput
│       ├── hooks/        # useCostTimer — live cost calculation
│       └── App.jsx       # Main layout
└── server/               # Express backend
    ├── routes/
    │   └── analyse.js    # Claude API integration
    └── index.js          # Server entry with rate limiting
```

## Quick start

### 1. Clone & install

```bash
git clone https://github.com/prajwal483/meetingmind
cd meetingmind

cd server && npm install
cd ../client && npm install
```

### 2. Add environment variables

**`server/.env`**
```env
PORT=5000
ANTHROPIC_API_KEY=sk-ant-api03-your-key-here
CLIENT_URL=http://localhost:5173
```

**`client/.env`**
```env
VITE_API_URL=http://localhost:5000/api
```

Get a free Anthropic API key at [console.anthropic.com](https://console.anthropic.com)

### 3. Run

```bash
# Terminal 1
cd server && npm run dev

# Terminal 2
cd client && npm run dev
```

Open [http://localhost:5173](http://localhost:5173) — click "Load sample" to try it instantly.

## Deploy in 10 minutes

### Backend → Railway
1. Push to GitHub
2. New project on [railway.app](https://railway.app)
3. Add environment variables in Railway dashboard
4. Deploy — auto-detects Node.js

### Frontend → Vercel
1. Import repo on [vercel.com](https://vercel.com)
2. Set root to `client/`
3. Add `VITE_API_URL` pointing to your Railway URL
4. Deploy

## Resume bullet points (copy these)

- Built **MeetingMind AI**, a full-stack productivity app using **React, Node.js, and the Anthropic Claude API** that analyses meeting transcripts to extract action items, sentiment, and productivity scores
- Implemented a **real-time meeting cost calculator** that tracks cost-per-second based on attendee hourly rates
- Designed a **structured AI prompt** to extract JSON-formatted insights (summary, action items, sentiment, talk time) from unstructured meeting text
- Deployed frontend on **Vercel** and backend on **Railway** with API rate limiting and CORS configuration

## What to add next (for extra impressiveness)

- **Export to Notion / Jira** — post action items directly to your team's tools
- **Audio upload** — accept `.mp3` / `.mp4` and transcribe with Whisper API
- **Meeting history** — store past analyses in localStorage or a DB
- **Email digest** — send action items to attendees via Resend or SendGrid
