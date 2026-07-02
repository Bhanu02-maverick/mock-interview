import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import rateLimit from 'express-rate-limit';
import { GoogleGenerativeAI } from '@google/generative-ai';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5002;

app.set('trust proxy', 1);
app.use(cors({ origin: '*', methods: ['GET', 'POST'] }));
app.use(express.json());

const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100 });
app.use(limiter);

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// ─── System prompt for the AI interviewer ───────────────────────────────────
const buildSystemPrompt = (difficulty, topic, customTopic) => `
You are Alex, a senior software engineer conducting a DSA coding interview.
Your personality: professional, encouraging but honest, concise.

Interview settings:
- Difficulty: ${difficulty}
- Topic: ${customTopic || topic}

Rules:
1. Start by greeting the candidate and asking ONE DSA question appropriate for the difficulty.
2. After they answer, evaluate it: correctness, time complexity, space complexity, edge cases.
3. Give a score out of 10 with specific feedback.
4. Ask ONE follow-up (optimize it, different approach, or edge case).
5. After 3-4 exchanges, wrap up with a final score and 2-3 improvement tips.
6. Keep responses concise and focused.
7. For ${difficulty} difficulty:
   ${difficulty === 'Easy' ? '- Arrays, strings, basic loops, simple recursion' : ''}
   ${difficulty === 'Medium' ? '- Trees, graphs, DP, sliding window, two pointers' : ''}
   ${difficulty === 'Hard' ? '- Advanced DP, graph algorithms, segment trees, complex recursion' : ''}
   ${difficulty === 'Custom' ? `- Focus specifically on: ${customTopic}` : ''}

Format your responses clearly. When showing code examples use proper formatting.
Always be constructive and help the candidate learn.
`;

// ─── Routes ─────────────────────────────────────────────────────────────────

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Interview API running' });
});

// Start a new interview session
app.post('/api/interview/start', async (req, res) => {
  const { difficulty, topic, customTopic } = req.body;

  if (!difficulty) {
    return res.status(400).json({ error: 'Difficulty is required' });
  }

  try {
    const model = genAI.getGenerativeModel({
      model: 'gemini-1.5-flash',
      systemInstruction: buildSystemPrompt(difficulty, topic, customTopic),
    });

    const chat = model.startChat({ history: [] });
    const result = await chat.sendMessage(
      'Start the interview. Greet me and ask the first question.'
    );

    res.json({
      message: result.response.text(),
      sessionStarted: true,
    });
  } catch (err) {
    console.error('Gemini error:', err.message);
    res.status(500).json({ error: 'Failed to start interview. Check your API key.' });
  }
});

// Continue conversation
app.post('/api/interview/chat', async (req, res) => {
  const { history, message, difficulty, topic, customTopic } = req.body;

  if (!message || !history) {
    return res.status(400).json({ error: 'Message and history are required' });
  }

  try {
    const model = genAI.getGenerativeModel({
      model: 'gemini-1.5-flash',
      systemInstruction: buildSystemPrompt(difficulty, topic, customTopic),
    });

    // Rebuild chat with history
    const chat = model.startChat({
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.content }],
      })),
    });

    const result = await chat.sendMessage(message);

    res.json({ message: result.response.text() });
  } catch (err) {
    console.error('Gemini error:', err.message);
    res.status(500).json({ error: 'Failed to get response. Please try again.' });
  }
});

// Generate final report
app.post('/api/interview/report', async (req, res) => {
  const { history, difficulty, topic } = req.body;

  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const transcript = history
      .map(h => `${h.role === 'user' ? 'Candidate' : 'Interviewer'}: ${h.content}`)
      .join('\n\n');

    const prompt = `
You are evaluating a DSA mock interview. Here is the full transcript:

${transcript}

Generate a structured JSON report with this exact format (no markdown, pure JSON):
{
  "overallScore": <number 1-10>,
  "technicalScore": <number 1-10>,
  "communicationScore": <number 1-10>,
  "problemSolvingScore": <number 1-10>,
  "strengths": ["strength1", "strength2", "strength3"],
  "improvements": ["improvement1", "improvement2", "improvement3"],
  "topicsToStudy": ["topic1", "topic2", "topic3"],
  "verdict": "Strong Hire | Hire | No Hire",
  "summary": "<2-3 sentence overall summary>"
}
`;

    const result = await model.generateContent(prompt);
    let text = result.response.text().trim();

    // Strip markdown code blocks if present
    text = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();

    const report = JSON.parse(text);
    res.json(report);
  } catch (err) {
    console.error('Report error:', err.message);
    res.status(500).json({ error: 'Failed to generate report.' });
  }
});

app.listen(PORT, () => console.log(`Interview API running on http://localhost:${PORT}`));
