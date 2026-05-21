import mongoose from "mongoose";
import app from "./app.js";

const PORT = 5000;

async function start() {
  try {
    await mongoose.connect(
      process.env.DATABASE_URL || "mongodb://localhost:27017/",
    );
    app.listen(PORT, () => {
      console.log(`server started at port ${PORT}`);
    });
  } catch {
    throw new Error("Server Error");
  }
}

start();
