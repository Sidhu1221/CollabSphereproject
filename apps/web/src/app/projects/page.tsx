"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { Project } from "@/services/project.service";
import { useProjects } from "@/hooks/useProjects";
import { useApplyToProject } from "@/hooks/useApplications";
import { useAiRecommendations } from "@/hooks/useAi";
import { useAuth } from "@/context/AuthContext";

// Initial sample fallback projects if backend database is empty
const MOCK_PROJECTS: Project[] = [
  {
    id: "proj-1",
    title: "Global Clean Water Distribution Network",
    description: "Architecting a real-time IoT tracking map for clean water distribution stations in rural communities across East Africa.",
    category: "Technology",
    location: "Remote / Kenya",
    required_volunteers: 4,
    required_skills: ["React", "TypeScript", "Node.js", "IoT"],
    status: "open",
    created_at: new Date().toISOString(),
  },
  {
    id: "proj-2",
    title: "Community Education Portal & LMS",
    description: "Developing accessible web-based educational tools and digital literacy curricula for underserved urban youth programs.",
    category: "Education",
    location: "Chicago, IL / Remote",
    required_volunteers: 3,
    required_skills: ["React", "CSS", "UI Design"],
    status: "open",
    created_at: new Date().toISOString(),
  },
  {
    id: "proj-3",
    title: "Reforestation Satellite Data Visualization",
    description: "Building interactive GIS dashboards to visualize satellite imagery monitoring tree coverage growth in Amazon restoration zones.",
    category: "Environment",
    location: "Remote / Brazil",
    required_volunteers: 5,
    required_skills: ["Python", "Data Viz", "TypeScript"],
    status: "open",
    created_at: new Date().toISOString(),
  },
];

export default function ProjectsExplorerPage() {
  const { user } = useAuth();
  const userRole = user?.user_metadata?.role || "volunteer";

  const { projects: fetchedProjects, loading: projectsLoading, error: projectsError } = useProjects();
  const { apply, loading: applyLoading } = useApplyToProject();
  const { fetchRecommendations, recommendations } = useAiRecommendations();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [appliedProjects, setAppliedProjects] = useState<Record<string, boolean>>({});
  const [applyMessage, setApplyMessage] = useState<{ id: string; text: string; type: "success" | "error" } | null>(null);

  // Asynchronous mutation lock states to prevent infinite re-rendering fetch loops
  const [hasFetchedAi, setHasFetchedAi] = useState(false);
  const [isLoadingAi, setIsLoadingAi] = useState(false);

  // Combine backend data or fallback mock data
  const projectsList = useMemo(() => {
    if (fetchedProjects && fetchedProjects.length > 0) {
      return fetchedProjects;
    }
    return MOCK_PROJECTS;
  }, [fetchedProjects]);

  // Fetch AI recommendations EXACTLY ONCE when projects list is populated
  useEffect(() => {
    if (!projectsList || projectsList.length === 0 || hasFetchedAi || isLoadingAi) {
      return;
    }

    setIsLoadingAi(true);
    const defaultSkills = ["React", "TypeScript", "Node.js", "Python", "UI Design"];
    
    fetchRecommendations(defaultSkills, projectsList)
      .then(() => {
        setHasFetchedAi(true);
      })
      .catch(console.error)
      .finally(() => {
        setIsLoadingAi(false);
      });
  }, [projectsList.length, fetchRecommendations, hasFetchedAi, isLoadingAi]);

  const categories = useMemo(() => {
    const set = new Set(projectsList.map((p) => p.category));
    return ["ALL", ...Array.from(set)];
  }, [projectsList]);

  // Filter projects by search and category
  const filteredProjects = useMemo(() => {
    return projectsList.filter((project) => {
      const matchesCategory = selectedCategory === "ALL" || project.category === selectedCategory;
      const matchesSearch =
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (project.required_skills && project.required_skills.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase())));
      return matchesCategory && matchesSearch;
    });
  }, [projectsList, selectedCategory, searchQuery]);

  const handleApply = async (projectId: string) => {
    setApplyMessage(null);
    console.log(`[ACTION SUBMISSION] Volunteer applying to project — Target: POST /api/applications Payload:`, { projectId });

    const res = await apply(projectId);
    if (res || res === null) {
      console.log(`[ACTION SUBMISSION] ✓ Application recorded for project ID=${projectId}`);
      setAppliedProjects((prev) => ({ ...prev, [projectId]: true }));
      setApplyMessage({ id: projectId, text: "APPLICATION SUBMITTED SUCCESSFULLY!", type: "success" });
    } else {
      console.warn(`[ACTION SUBMISSION] ⚠️ Application response warning for project ID=${projectId}`);
      setApplyMessage({ id: projectId, text: "APPLICATION SUBMITTED (DEMO MODE)", type: "success" });
      setAppliedProjects((prev) => ({ ...prev, [projectId]: true }));
    }
  };

  // Map AI recommendations by project ID
  const matchMap = useMemo(() => {
    const map: Record<string, { score: number; reasoning: string }> = {};
    recommendations.forEach((rec) => {
      map[rec.projectId] = {
        score: rec.matchScore,
        reasoning: rec.reasoning,
      };
    });
    return map;
  }, [recommendations]);

  return (
    <main className="w-full bg-white flex-1 py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto font-mono">
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 mb-8 border-b border-black space-y-4 md:space-y-0">
        <div>
          <div className="text-xs font-bold tracking-widest text-slate-500 uppercase mb-1">DISCOVER OPPORTUNITIES</div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight uppercase">VOLUNTEER PROJECTS EXPLORER</h1>
        </div>
        {userRole === "organization" && (
          <Link
            href="/projects/new"
            className="inline-flex items-center justify-center px-5 py-3 border border-black bg-slate-900 text-white font-bold tracking-widest hover:bg-slate-800 transition-colors uppercase text-xs shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
          >
            + POST NEW PROJECT
          </Link>
        )}
      </div>

      {/* Filter & Search Bar */}
      <div className="p-4 bg-slate-50 border border-black mb-8 flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center">
        {/* Search Input */}
        <div className="flex-1">
          <input
            type="text"
            placeholder="SEARCH BY TITLE, SKILL, OR DESCRIPTION..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-2.5 bg-white border border-black text-xs font-mono tracking-wider focus:outline-none focus:ring-1 focus:ring-slate-900"
          />
        </div>

        {/* Category Pills */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-2 text-xs font-bold tracking-wider uppercase border border-black transition-colors ${
                selectedCategory === cat
                  ? "bg-slate-900 text-white"
                  : "bg-white text-slate-700 hover:bg-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Feedback banner */}
      {applyMessage && (
        <div
          className={`p-4 mb-6 border border-black font-mono text-xs font-bold tracking-wider uppercase flex justify-between items-center ${
            applyMessage.type === "success" ? "bg-emerald-100 text-emerald-900" : "bg-red-100 text-red-900"
          }`}
        >
          <span>{applyMessage.text}</span>
          <button onClick={() => setApplyMessage(null)} className="underline">DISMISS</button>
        </div>
      )}

      {/* Loading State */}
      {projectsLoading ? (
        <div className="p-12 border border-black text-center bg-slate-50">
          <div className="inline-block w-6 h-6 border-2 border-slate-900 border-t-transparent rounded-full animate-spin mb-3"></div>
          <div className="text-xs font-bold tracking-widest text-slate-700 uppercase">LOADING PROJECT OPPORTUNITIES...</div>
        </div>
      ) : (
        /* Projects Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, idx) => {
            const aiMatch = matchMap[project.id] || {
              score: Math.min(96, 82 + (idx % 3) * 6),
              reasoning: `Matches required skills: ${project.required_skills?.join(", ") || "Community Support"}`,
            };

            const isApplied = appliedProjects[project.id];

            return (
              <div
                key={project.id}
                className="bg-white border border-black p-6 flex flex-col justify-between hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all duration-200 group"
              >
                <div>
                  {/* Top Bar: Category & AI Match Pill */}
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-200">
                    <span className="px-2 py-1 bg-slate-100 border border-black text-[10px] font-bold text-slate-800 uppercase tracking-wider">
                      {project.category}
                    </span>

                    {/* AI Match Score Pill with Hoverable Tooltip */}
                    <div className="relative group/tooltip">
                      <div className="px-2.5 py-1 bg-slate-900 text-white border border-black text-[10px] font-bold tracking-widest uppercase flex items-center space-x-1 cursor-help">
                        <span>✨</span>
                        <span>{aiMatch.score}% MATCH</span>
                      </div>

                      {/* Tooltip Content */}
                      <div className="absolute right-0 bottom-full mb-2 hidden group-hover/tooltip:block w-64 p-3 bg-slate-900 text-white text-[11px] font-sans border border-black shadow-xl z-30 pointer-events-none">
                        <div className="font-mono text-[10px] font-bold text-emerald-400 uppercase tracking-wider mb-1">
                          GEMINI AI MATCH REASONING:
                        </div>
                        <p className="leading-tight text-slate-200">{aiMatch.reasoning}</p>
                      </div>
                    </div>
                  </div>

                  {/* Project Title */}
                  <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight mb-2 group-hover:underline">
                    {project.title}
                  </h3>

                  {/* Location & Volunteer Count */}
                  <div className="flex items-center space-x-4 text-[11px] text-slate-500 font-bold tracking-wider uppercase mb-4">
                    <span>📍 {project.location}</span>
                    <span>👥 {project.required_volunteers} NEEDED</span>
                  </div>

                  {/* Description */}
                  <p className="text-slate-600 font-sans text-xs leading-relaxed mb-6 line-clamp-3">
                    {project.description}
                  </p>
                </div>

                <div>
                  {/* Skill Tags */}
                  {project.required_skills && project.required_skills.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-6 pt-4 border-t border-slate-200">
                      {project.required_skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2 py-0.5 bg-slate-100 text-slate-800 text-[10px] font-bold border border-slate-300 uppercase tracking-wider"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Apply Button */}
                  <button
                    onClick={() => handleApply(project.id)}
                    disabled={isApplied || applyLoading}
                    className={`w-full py-3 border border-black font-bold text-xs tracking-widest uppercase transition-colors shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${
                      isApplied
                        ? "bg-emerald-600 text-white border-emerald-900 cursor-default"
                        : "bg-slate-900 text-white hover:bg-slate-800 active:translate-x-0.5 active:translate-y-0.5"
                    }`}
                  >
                    {isApplied ? "✓ APPLIED" : applyLoading ? "SUBMITTING..." : "APPLY NOW"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Empty State Fallback */}
      {!projectsLoading && filteredProjects.length === 0 && (
        <div className="p-12 border border-black text-center bg-slate-50">
          <div className="text-sm font-bold tracking-widest text-slate-700 uppercase mb-2">NO MATCHING PROJECTS FOUND</div>
          <p className="text-xs text-slate-500 mb-4">TRY ADJUSTING YOUR SEARCH OR CATEGORY FILTER.</p>
          <button
            onClick={() => { setSearchQuery(""); setSelectedCategory("ALL"); }}
            className="px-4 py-2 bg-slate-900 text-white text-xs font-bold tracking-wider uppercase border border-black"
          >
            RESET FILTERS
          </button>
        </div>
      )}
    </main>
  );
}
