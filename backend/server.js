import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDb from "./config/db.js";
import taskRoute from "./routes/taskRoute.js";
dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
connectDb();
app.use("/api/tasks", taskRoute);

app.use((req, res, next) => {
  res.status(404).json({ message: "Route not found" });
});

app.get("/", (req, res) => {
  res.send("API is running");
});

const PORT = process.env.PORT || 8081;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
