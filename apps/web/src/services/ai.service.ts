import { apiClient } from "@/lib/api-client";

export interface ProjectMatch {
  projectId: string;
  matchScore: number;
  reasoning: string;
}

export interface EnhancedProject {
  enhancedDescription: string;
  tags: string[];
}

export interface RecommendationsResponse {
  success?: boolean;
  recommendations: ProjectMatch[];
}

export interface EnhanceResponse {
  success?: boolean;
  enhanced: EnhancedProject;
}

/**
 * Fetch project recommendations based on volunteer skills and active projects.
 * POST http://localhost:4001/api/ai/recommend
 */
export async function getRecommendations(
  skills: string[],
  projects: any[]
): Promise<ProjectMatch[]> {
  const response = await apiClient.post<RecommendationsResponse | ProjectMatch[]>(
    "/ai/recommend",
    { skills, projects },
    { service: "ai" }
  );

  if (Array.isArray(response)) {
    return response;
  }

  return response.recommendations || [];
}

/**
 * Enhance project title and description using the AI microservice.
 * POST http://localhost:4001/api/ai/enhance
 */
export async function enhanceDescription(
  title: string,
  description: string
): Promise<EnhancedProject> {
  const response = await apiClient.post<EnhanceResponse | EnhancedProject>(
    "/ai/enhance",
    { title, description },
    { service: "ai" }
  );

  if ("enhanced" in response && response.enhanced) {
    return response.enhanced;
  }

  return response as EnhancedProject;
}
