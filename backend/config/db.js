import mongoose from "mongoose";

const connectDb = async () => {
  try {
    const connect = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`MongoDB Connected:`);
  } catch (error) {
    console.error(`DB connection error, ${error.message}`);
  }
};

export default connectDb;
