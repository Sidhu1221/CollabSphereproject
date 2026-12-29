import { Request, Response, NextFunction } from "express";
import { ProfileRepository } from "../repositories/profile.repository.js";

const profileRepository = new ProfileRepository();

export function requireRole(role: "organization" | "volunteer") {
  return async (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      console.warn(`[ROLE MIDDLEWARE] ❌ Authorization check failed: No authenticated user object present.`);
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    const userId = req.user.id;
    const userMetaRole = req.user.user_metadata?.role;

    try {
      const data = await profileRepository.getProfileById(userId);
      const effectiveRole = data?.role || userMetaRole;

      console.log(`[ROLE MIDDLEWARE] Evaluating Role — Required: '${role}' | User ID: '${userId}' | Profile Role: '${data?.role || "N/A"}' | Metadata Role: '${userMetaRole || "N/A"}'`);

      if (!data && !userMetaRole) {
        console.warn(`[ROLE MIDDLEWARE] ❌ Profile not found for User ID: '${userId}'`);
        return res.status(404).json({
          message: "Profile not found",
        });
      }

      if (effectiveRole !== role) {
        console.warn(`[ROLE MIDDLEWARE] ⛔ FORBIDDEN — Effective Role '${effectiveRole}' does not match required '${role}'`);
        return res.status(403).json({
          message: "Forbidden",
        });
      }

      console.log(`[ROLE MIDDLEWARE] ✓ ACCESS GRANTED — Role '${effectiveRole}' validated successfully for endpoint ${req.method} ${req.originalUrl}`);
      next();
    } catch (error) {
      console.error(`[ROLE MIDDLEWARE] Error during profile lookup for User ID '${userId}':`, error);
      return res.status(500).json({
        message: "Internal server error",
      });
    }
  };
}
