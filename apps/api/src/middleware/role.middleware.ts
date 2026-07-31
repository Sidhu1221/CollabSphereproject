import { Request, Response, NextFunction } from "express";
import supabase from "../lib/supabase";

export function requireRole(role: "organization" | "volunteer") {
  return async (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    const userId = req.user.id;

    const { data, error } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", userId)
      .maybeSingle();

    if (error) {
      return res.status(500).json({
        message: "Internal server error",
      });
    }

    if (!data) {
      return res.status(404).json({
        message: "Profile not found",
      });
    }

    if (data.role !== role) {
      return res.status(403).json({
        message: "Forbidden",
      });
    }

    next();
  };
}
