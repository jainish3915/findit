import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { connectDB } from './config/db.js';
import itemRoutes from './routes/itemRoutes.js';
import { errorHandler, notFound } from './middleware/errorMiddleware.js';

const app = express();
const allowedOrigins = new Set([
  process.env.CLIENT_URL,
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:4173',
  'http://127.0.0.1:4173'
].filter(Boolean));
app.use(cors({ origin: (origin, callback) => {
  if (!origin || allowedOrigins.has(origin)) return callback(null, true);
  return callback(new Error('Origin is not allowed by CORS.'));
} }));
app.use(express.json({ limit: '25kb' }));
app.get('/api/health', (req, res) => res.json({ success: true, message: 'FindIt API is running.' }));
app.use('/api/items', itemRoutes);
app.use(notFound);
app.use(errorHandler);

const port = process.env.PORT || 5000;
if (process.env.NODE_ENV !== 'test') {
  connectDB().then(() => app.listen(port, () => console.log(`FindIt API listening on port ${port}`)))
    .catch((error) => { console.error(`Database connection failed: ${error.message}`); process.exit(1); });
}
export default app;
