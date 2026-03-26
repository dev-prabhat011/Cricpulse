import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const httpServer = createServer(app);
  const io = new Server(httpServer, {
    cors: {
      origin: "*",
    },
  });

  const PORT = 3000;

  // Mock match data for real-time updates
  let currentMatch = {
    id: "ipl-2026-01",
    teams: ["CSK", "RCB"],
    score: "145/4 (16.2)",
    lastBall: "4",
    predictionWindow: true,
    clutchMoment: "Death Overs",
    xpMultiplier: 2.5,
    context: {
      batsmanStats: "Kohli: 7,263 runs (IPL 2008-2025) · Avg: 37.2 · SR: 130.0",
      bowlerStats: "Pathirana: 34 wickets (2 seasons) · Yorker Accuracy: 85% · Death Over Econ: 7.8",
      last6Balls: ["1", "4", "0", "6", "1", "W"],
      pitchType: "Dry & Cracked · Historically favors spin in 2nd innings (2008-2025 data)",
    },
    aiPrediction: "1",
  };

  // Real-time Socket.io logic
  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);
    
    // Send initial match state
    socket.emit("match_update", currentMatch);

    socket.on("place_prediction", (data) => {
      console.log("Prediction received:", data);
      const isCorrect = data.value === currentMatch.aiPrediction; // Mock AI comparison
      socket.emit("prediction_confirmed", { 
        status: "success", 
        points: isCorrect ? 25 * currentMatch.xpMultiplier : 5,
        streakBonus: isCorrect ? 2 : 0
      });
    });

    socket.on("send_chat", (msg) => {
      io.emit("new_chat", {
        id: Math.random().toString(36).substr(2, 9),
        userId: socket.id,
        userName: "Fan_" + socket.id.substr(0, 4),
        text: msg,
        timestamp: Date.now()
      });
    });

    socket.on("disconnect", () => {
      console.log("User disconnected");
    });
  });

  // Simulate live match updates every 10 seconds
  setInterval(() => {
    const runs = ["0", "1", "2", "3", "4", "6", "W", "Wd", "Nb"];
    const clutchMoments = ["Powerplay", "Death Overs", "Wicket Fall", null];
    
    currentMatch.lastBall = runs[Math.floor(Math.random() * runs.length)];
    currentMatch.clutchMoment = clutchMoments[Math.floor(Math.random() * clutchMoments.length)] as any;
    currentMatch.xpMultiplier = currentMatch.clutchMoment ? 3.0 : 1.0;
    currentMatch.aiPrediction = runs[Math.floor(Math.random() * 6)]; // Simplified AI prediction
    
    io.emit("match_update", currentMatch);
  }, 10000);

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", service: "CricPulse Backend" });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`CricPulse Server running on http://localhost:${PORT}`);
  });
}

startServer();
