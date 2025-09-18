const mongoose = require('mongoose');

async function connectDB() {
  const conn = process.env.MONGO_CONN;
  if (!conn) {
    console.error('❌ MONGO_CONN not set. Set it in environment variables.');
    return;
  }
  try {
    await mongoose.connect(conn, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ MongoDB Connected');
  } catch (err) {
    console.error('❌ DB Connection Failed:', err.message);
    process.exit(1);
  }
}

module.exports = connectDB;
