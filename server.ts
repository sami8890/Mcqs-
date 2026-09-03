import express, { Request, Response } from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { EXAM_QUESTIONS, getClientQuestions, getQuestionsForTrack } from './src/data/questions';
import { evaluateExam } from './src/utils/scoring';
import { OptionKey, ExamTrack } from './src/types';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '1mb' }));

  // API Route: Health check
  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      status: 'ok',
      service: 'SAMI GABOL — FINAL SKILLS ASSESSMENT API',
      timestamp: new Date().toISOString(),
    });
  });

  // API Route: Get sanitized exam questions (No correct answers sent)
  app.get('/api/questions', (req: Request, res: Response) => {
    try {
      const trackParam = (req.query.track as string) || 'standard';
      const track: ExamTrack = trackParam === 'advanced' ? 'advanced' : 'standard';
      const sanitized = getClientQuestions(track);
      res.json({
        success: true,
        track,
        total: sanitized.length,
        questions: sanitized,
      });
    } catch (error) {
      console.error('Failed to fetch questions:', error);
      res.status(500).json({ error: 'Failed to fetch exam questions' });
    }
  });

  // API Route: Verify Exam Access Key Passcode
  app.post('/api/verify-access-key', (req: Request, res: Response): any => {
    try {
      const { accessKey } = req.body;
      if (!accessKey || typeof accessKey !== 'string') {
        return res.status(400).json({
          valid: false,
          error: 'Access Key is required.',
        });
      }

      const cleaned = accessKey.trim().toLowerCase();
      const isValid = cleaned === 'samigabolbaloch123sami';

      if (!isValid) {
        return res.status(401).json({
          valid: false,
          error: 'Ghalat Access Key! Sirf authorized key (samigabolbaloch123sami) se access mumkin hai.',
        });
      }

      return res.json({
        valid: true,
        message: 'Access Key verified successfully.',
      });
    } catch (err) {
      console.error('Error verifying access key:', err);
      return res.status(500).json({ valid: false, error: 'Internal verification error.' });
    }
  });

  // API Route: Submit and evaluate exam with strict server-side validation
  app.post('/api/submit-exam', (req: Request, res: Response): any => {
    try {
      const { studentName, answers, track: rawTrack } = req.body;
      const track: ExamTrack = rawTrack === 'advanced' ? 'advanced' : 'standard';

      // Validate student name
      if (!studentName || typeof studentName !== 'string' || studentName.trim().length === 0) {
        return res.status(400).json({
          error: 'Student Name is required and must not be empty.',
        });
      }

      if (studentName.trim().length > 100) {
        return res.status(400).json({
          error: 'Student Name must be within 100 characters.',
        });
      }

      // Validate answers structure
      if (!answers || typeof answers !== 'object') {
        return res.status(400).json({
          error: 'Answers must be a valid mapping of question IDs to options.',
        });
      }

      const validAnswers: Record<number, OptionKey> = {};
      const validOptions = new Set<string>(['A', 'B', 'C', 'D']);
      const questionBank = getQuestionsForTrack(track);
      const questionIdSet = new Set(questionBank.map(q => q.id));

      for (const [key, val] of Object.entries(answers)) {
        const qId = Number(key);
        if (!questionIdSet.has(qId)) {
          return res.status(400).json({
            error: `Invalid question ID: ${key}`,
          });
        }
        if (typeof val === 'string' && validOptions.has(val.toUpperCase())) {
          validAnswers[qId] = val.toUpperCase() as OptionKey;
        }
      }

      // Authoritative server-side evaluation
      const result = evaluateExam(studentName.trim(), validAnswers, track);

      return res.json({
        success: true,
        result,
      });
    } catch (error) {
      console.error('Error processing exam submission:', error);
      return res.status(500).json({
        error: 'An unexpected error occurred during exam evaluation. Please try again.',
      });
    }
  });

  // Vite middleware in dev mode / static files in production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        host: '0.0.0.0',
        port: PORT,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Exam Assessment Server running on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Fatal server startup error:', err);
  process.exit(1);
});
