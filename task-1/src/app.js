import express from 'express';
import userRoutes from './routes/userRoutes.js';

const app = express();

app.use(express.json());
app.use('/api', userRoutes);

app.get('/', (_req, res) => {
  res.send('API ishlayapti');
});

export default app;
