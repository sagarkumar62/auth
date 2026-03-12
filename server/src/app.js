import express from "express";
import cors from "cors";

import authRoutes from "./routes/auth.route.js";
import userRoutes from "./routes/user.route.js";

const app = express();

// ✅ CORS should come before routes
app.use(
  cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
  })
);

app.use(express.json());

// log incoming requests
app.use((req, res, next) => {
  console.log("Incoming Request:", req.method, req.url);
  next();
});

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);

export default app;