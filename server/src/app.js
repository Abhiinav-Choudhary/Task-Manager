import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import morgan from "morgan";

const app = express();

// ================================
// Security Middleware
// ================================
app.use(helmet());

// ================================
// CORS Configuration
// ================================
app.use(
    cors({
        origin: process.env.CLIENT_URL || "http://localhost:5173",
        credentials: true,
    })
);

// ================================
// Body Parsers
// ================================
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// ================================
// Cookie Parser
// ================================
app.use(cookieParser());

// ================================
// Logger
// ================================
app.use(morgan("dev"));

// ================================
// Health Check Route
// ================================
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "🚀 Task Manager Backend API is running successfully.",
    });
});

// ================================
// API Routes
// ================================

// import authRoutes from "./routes/auth.routes.js";
// import taskRoutes from "./routes/task.routes.js";

// app.use("/api/auth", authRoutes);
// app.use("/api/tasks", taskRoutes);

// ================================
// 404 Handler
// ================================
app.use("*", (req, res) => {
    res.status(404).json({
        success: false,
        message: "Route Not Found",
    });
});

// ================================
// Global Error Handler
// ================================
app.use((err, req, res, next) => {
    console.error(err.stack);

    res.status(err.statusCode || 500).json({
        success: false,
        message: err.message || "Internal Server Error",
    });
});

export default app;