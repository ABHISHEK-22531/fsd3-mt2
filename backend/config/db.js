const mongoose = require('mongoose');

const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    throw new Error('MONGO_URI is not defined in environment variables.');
  }

  const dbName = process.env.DB_NAME || 'CampusLostFoundDB';

  const conn = await mongoose.connect(mongoUri, {
    dbName,
  });

  console.log(`MongoDB connected: ${conn.connection.host}/${conn.connection.name}`);
};

module.exports = connectDB;
