import dotenv from "dotenv";
import app from "./src/app.js";
import connectDB from "./src/config/db.js";

dotenv.config();

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        // Connect MongoDB
        await connectDB();

        // Start Express Server
        app.listen(PORT, () => {
            console.log(`
=========================================
🚀 Server running successfully
🌐 URL  : http://localhost:${PORT}
📦 Environment : ${process.env.NODE_ENV || "development"}
=========================================
`);
        });
    } catch (error) {
        console.error("❌ Failed to start server");
        console.error(error.message);
        process.exit(1);
    }
};

startServer();