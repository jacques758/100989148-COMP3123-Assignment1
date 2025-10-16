import mongoose from 'mongoose';

export async function connectDB() {
  const mongoUrl = process.env.MONGO_URL;
  if (!mongoUrl) throw new Error('MONGO_URL is missing');
  mongoose.set('strictQuery', true);
  await mongoose.connect(mongoUrl, { dbName: 'comp3123_assigment1' });
  console.log('✅ MongoDB connected');
}
