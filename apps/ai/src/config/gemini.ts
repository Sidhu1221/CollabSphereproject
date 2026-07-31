import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

export const hasApiKey = !!process.env.GEMINI_API_KEY;

export const ai = hasApiKey
  ? new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })
  : null;
