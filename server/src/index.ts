import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import templateRoutes from './routes/templates.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables
const envPath = path.resolve(__dirname, '../../.env');
dotenv.config({ path: envPath });

console.log('Environment check:');
console.log('- ENV file path:', envPath);
console.log('- AI Provider: Selected in UI');
console.log('- OpenAI API key:', process.env.OPENAI_API_KEY && !process.env.OPENAI_API_KEY.includes('your_') ? '✓ Loaded' : '✗ Not set');
console.log('- Grok API key:', process.env.GROK_API_KEY && !process.env.GROK_API_KEY.includes('your_') ? '✓ Loaded' : '✗ Not set');
console.log('- Gemini API key:', process.env.GEMINI_API_KEY && !process.env.GEMINI_API_KEY.includes('your_') ? '✓ Loaded' : '✗ Not set');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Routes
app.use('/api', templateRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.get('/', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📧 Newsletter API ready`);
});
