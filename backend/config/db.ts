import chalk from "chalk";
import mongoose from "mongoose";

const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  throw new Error("MONGO_URI is missing in environment variables.");
}

export const connectDB = async (): Promise<void> => {
  try {
    if (mongoose.connection.readyState >= 1) {
      return;
    }

    await mongoose.connect(MONGO_URI);

    console.log(chalk.bgGreen.bold("MongoDB connected"));

  } catch (error) {
    console.error("MongoDB connection error:", error);
    throw error;
  }
};

connectDB()