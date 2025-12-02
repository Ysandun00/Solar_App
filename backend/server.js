import express from "express";
import mongoose from "mongoose";
import cors from "cors";

import customerRoutes from "./routes/customerRoutes.js";

const app = express();

// MIDDLEWARE
app.use(cors());
app.use(express.json());

// ROUTES
app.use("/customers", customerRoutes);

// MONGODB CONNECTION
const MONGO_URL = "mongodb+srv://admin:admin234@cluster0.qd5ud.mongodb.net/researchV3?retryWrites=true&w=majority&appName=Cluster0"; // change DB name if needed

mongoose
  .connect(MONGO_URL)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Error:", err));

// DEFAULT ROUTE
app.get("/", (req, res) => {
  res.send("Solar Customer Service API Running...");
});

// START SERVER
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
