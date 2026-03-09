import app from './app.js';
import connectDb from './utils/connectDb.js';
import { PORT, MONGO_URI } from './config/env.js';

const start = async () => {
  try {
    await connectDb(MONGO_URI);
    app.listen(PORT, () => {
      console.log(`Server ${PORT}-portda ishga tushdi`);
    });
  } catch (error) {
    console.error('Serverni ishga tushirishda xatolik:', error.message);
    process.exit(1);
  }
};

start();
