const mongoose = require('mongoose');
const logger = require('./logger');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000,
    });
    logger.info(`MongoDB қосылды: ${conn.connection.host}`);
  } catch (error) {
    logger.error(`MongoDB қосылу қатесі: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
