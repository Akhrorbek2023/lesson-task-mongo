import mongoose from 'mongoose';

const connectDb = async (mongoUri) => {
  if (!mongoUri) {
    throw new Error('MONGO_URI topilmadi. .env faylga yozing.');
  }

  await mongoose.connect(mongoUri);
  console.log('MongoDB ulandi');
};

export default connectDb;
