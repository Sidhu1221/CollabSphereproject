import { AiRepository } from "../repositories/ai.repository.js";

export interface ProjectMatch {
  projectId: string;
  matchScore: number;
  reasoning: string;
}

export interface EnhancedProject {
  enhancedDescription: string;
  tags: string[];
}

const aiRepository = new AiRepository();

export async function getVolunteerRecommendations(
  skills: string[],
  projects: Array<{ id: string; title: string; description: string; category?: string; required_skills?: string[] }>
): Promise<ProjectMatch[]> {
  if (!projects || projects.length === 0) {
    return [];
  }

  console.log(`[AI TELEMETRY] 📥 Prompt Processing Recommendation Request — Inputs:`, {
    volunteerSkills: skills,
    projectsCount: projects.length,
    projectTitles: projects.map((p) => p.title),
  });

  const systemInstruction =
    "You are an expert AI matching assistant for CollabSphere. Analyze the volunteer's skills and compare them against the provided list of non-profit projects. Evaluate match quality and return a JSON array of objects, each containing: projectId (string), matchScore (number between 0 and 100), and reasoning (concise 1-2 sentence explanation). Output ONLY valid JSON.";

  const prompt = JSON.stringify({
    volunteerSkills: skills,
    projects: projects.map((p) => ({
      id: p.id,
      title: p.title,
      description: p.description,
      category: p.category,
      required_skills: p.required_skills,
    })),
  });

  const responseText = await aiRepository.generateStructuredResponse(
    systemInstruction,
    prompt
  );

  console.log(`[AI TELEMETRY] 📄 Raw Gemini JSON Output (Recommendations):`, responseText ?? "NULL / FALLBACK");

  if (responseText) {
    try {
      const parsed = JSON.parse(responseText);
      if (Array.isArray(parsed)) {
        console.log(`[AI TELEMETRY] ✓ Parsed ${parsed.length} recommendation match scores from Gemini.`);
        return parsed as ProjectMatch[];
      }
    } catch (e) {
      console.error("[AI TELEMETRY] ❌ Failed to parse Gemini JSON output for recommendations:", e);
    }
  }

  console.warn(`[AI TELEMETRY] ⚠️ Using deterministic fallback AI match reasoning for ${projects.length} projects.`);
  // Fallback Mock data if Gemini API key is missing or call fails
  return projects.map((p, index) => ({
    projectId: p.id,
    matchScore: Math.min(96, 82 + (index % 3) * 7),
    reasoning: `High alignment matching your skills in ${skills.slice(0, 3).join(", ") || "Community Support"} for ${p.title}.`,
  }));
}

export async function enhanceProjectDescription(
  title: string,
  description: string
): Promise<EnhancedProject> {
  console.log(`[AI TELEMETRY] 📥 Prompt Processing Enhance Request — Inputs:`, { title, rawDescriptionLength: description.length });

  const systemInstruction =
    "You are a professional non-profit copywriter and communications specialist. Enhance the provided project title and raw description to make it engaging, inspiring, and clear for volunteers. Return a JSON object with keys: 'enhancedDescription' (string, markdown supported) and 'tags' (array of string tags relevant to skills/category). Output ONLY valid JSON.";

  const prompt = JSON.stringify({ title, description });

  const responseText = await aiRepository.generateStructuredResponse(
    systemInstruction,
    prompt
  );

  console.log(`[AI TELEMETRY] 📄 Raw Gemini JSON Output (Enhancement):`, responseText ?? "NULL / FALLBACK");

  if (responseText) {
    try {
      const parsed = JSON.parse(responseText);
      if (parsed && typeof parsed.enhancedDescription === "string" && Array.isArray(parsed.tags)) {
        console.log(`[AI TELEMETRY] ✓ Successfully generated enhanced description and ${parsed.tags.length} metadata tags.`);
        return parsed as EnhancedProject;
      }
    } catch (e) {
      console.error("[AI TELEMETRY] ❌ Failed to parse Gemini JSON output for enhancement:", e);
    }
  }

  console.warn(`[AI TELEMETRY] ⚠️ Using rich offline fallback copywriting enhancement.`);
  // Fallback Mock data if Gemini API key is missing or call fails
  return {
    enhancedDescription: `🌟 **${title}**\n\n${description}\n\nJoin our dedicated team to make a direct impact! We are seeking passionate volunteers to help drive meaningful change in our community.`,
    tags: ["Community Service", "Volunteer", "Social Impact"],
  };
}
