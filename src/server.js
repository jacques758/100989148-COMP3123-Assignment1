import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import helmet from 'helmet';
import dotenv from 'dotenv';
import { connectDB } from './utils/db.js';
import routes from './routes/index.js';

dotenv.config();

const app = express();


app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));


app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'comp3123-assignment1' });
});


app.use('/api/v1', routes);

const PORT = process.env.PORT || 3000;


connectDB()
  .then(() => {
    app.listen(PORT, () => console.log(`✅ Server on http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error('DB connection failed:', err);
    process.exit(1);
  });
