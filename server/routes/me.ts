// filepath: d:\100_days_of_AI\roadmap_1\server\routes\me.ts
import { RequestHandler, Request } from "express";
import { MeResponse } from "@shared/api";

// Extend Express Request type to include 'user'
interface AuthenticatedRequest extends Request {
  user?: {
    name?: string;
    // Add other user properties if needed
  };
}

export const handleMe: RequestHandler = (req, res) => {
  const authReq = req as AuthenticatedRequest;
  // Assuming authReq.user is set by your auth middleware (e.g., Passport Google strategy)
  // authReq.user should contain the authenticated user's data, including name from Google
  if (authReq.user && authReq.user.name) {
    const response: MeResponse = {
      name: authReq.user.name,  // e.g., "John Doe" from Google profile
    };
    res.json(response);
  } else {
    // If not authenticated or name missing, return 401 or fallback
    res.status(401).json({ error: "Not authenticated" });
  }
};