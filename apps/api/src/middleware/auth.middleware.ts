import { Request, Response, NextFunction } from "express";
import supabase from "../lib/supabase.js";

export async function authenticateUser(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    console.warn(`[AUTH MIDDLEWARE] Missing or invalid Authorization header on ${req.method} ${req.originalUrl}`);
    return res.status(401).json({
      message: "Unauthorized",
    });
  }

  const token = authHeader.split(" ")[1];

  if (!token) {
    console.warn(`[AUTH MIDDLEWARE] Empty Bearer token received on ${req.method} ${req.originalUrl}`);
    return res.status(401).json({
      message: "Unauthorized",
    });
  }

  const { data, error } = await supabase.auth.getUser(token);

  if (error || !data.user) {
    console.warn(`[AUTH MIDDLEWARE] Supabase token verification failed for ${req.method} ${req.originalUrl}:`, error?.message);
    return res.status(401).json({
      message: "Unauthorized",
    });
  }

  req.user = data.user;
  console.log(`[AUTH MIDDLEWARE] ✓ User authenticated: ID=${data.user.id} Email=${data.user.email} Target=${req.method} ${req.originalUrl}`);

  next();
}
