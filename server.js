// Load Environment Variables
require("dotenv").config();

const express = require("express");
const http = require("http");
const path = require("path");

const { Server } = require("socket.io");

const { connectDB } = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const noteRoutes = require("./routes/noteRoutes");

const setupChat = require("./sockets/chatSocket");

const errorHandler = require("./middleware/errorHandler");


// Initialize Express
const app = express();


// Create HTTP Server
const server = http.createServer(app);


// Initialize Socket.IO
const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});


// Middleware
app.use(express.json());

app.use(express.urlencoded({ extended: true }));


// Serve Static Files
app.use(express.static(path.join(__dirname, "public")));


// Home Route
app.get("/", (req, res) => {

    res.status(200).json({
        success: true,
        message: "Secure Connect Communication Platform is running"
    });

});


// Authentication Routes
app.use("/api/auth", authRoutes);


// Notes Routes
app.use("/api/notes", noteRoutes);


// Setup Real-Time Chat
setupChat(io);


// 404 Route
app.use((req, res) => {

    res.status(404).json({
        success: false,
        message: "Route not found"
    });

});


// Centralized Error Handler
app.use(errorHandler);


// Server Configuration
const PORT = process.env.PORT || 5000;


// Start Server
const startServer = async () => {

    try {

        // Connect MongoDB
        await connectDB();

        // Start HTTP Server
        server.listen(PORT, () => {

            console.log("--------------------------------");

            console.log("MongoDB Connected Successfully");

            console.log(`Server running on http://localhost:${PORT}`);

            console.log("Socket.IO server is ready");

            console.log("--------------------------------");

        });

    } catch (error) {

        console.error("Server Startup Error:", error.message);

        process.exit(1);

    }

};


// Run Application
startServer();