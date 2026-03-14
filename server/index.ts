import "dotenv/config";
import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";
import { handleMe } from "./routes/me";

// Extend Express Request type to include 'user'
declare global {
  namespace Express {
    interface Request {
      user?: any;
    }
  }
}

// Simple auth middleware for demonstration
const requireAuth = (req: express.Request, res: express.Response, next: express.NextFunction) => {
  // Replace this logic with your real authentication check
  if (!req.user) return res.status(401).json({ error: "Not authenticated" });
  next();
};

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);
  app.get("/api/me", requireAuth, handleMe);

  return app;
}
