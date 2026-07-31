"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useCreateProject } from "@/hooks/useProjects";
import { useEnhanceDescription } from "@/hooks/useAi";

export default function NewProjectPage() {
  const router = useRouter();
  const { user } = useAuth();
  const userRole = user?.user_metadata?.role || "volunteer";

  const { create: submitCreateProject, loading: createLoading } = useCreateProject();
  const { enhance, loading: enhanceLoading } = useEnhanceDescription();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Technology");
  const [location, setLocation] = useState("Remote");
  const [volunteers, setVolunteers] = useState(3);
  const [skills, setSkills] = useState("React, TypeScript, Node.js");
  const [description, setDescription] = useState("");
  const [generatedTags, setGeneratedTags] = useState<string[]>([]);

  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // Role Guard: Redirect volunteers away from project creation
  useEffect(() => {
    if (userRole === "volunteer") {
      console.warn("[ROLE GUARD] ⛔ Volunteer user attempted to access /projects/new. Redirecting to volunteer dashboard.");
      router.replace("/dashboard/volunteer");
    }
  }, [userRole, router]);

  const handleAiEnhance = async () => {
    if (!title.trim() && !description.trim()) {
      setErrorMessage("PLEASE ENTER A PROJECT TITLE OR INITIAL DRAFT BEFORE ENHANCING WITH AI.");
      return;
    }

    setErrorMessage("");
    console.log("[AI ACTION] Triggering project description enhancement — Target: POST /api/ai/enhance Payload:", {
      title,
      descriptionLength: description.length,
    });

    const result = await enhance(
      title || "Community Tech Project",
      description || "We are looking for volunteers to assist with web application development and community outreach."
    );

    if (result) {
      console.log("[AI ACTION] ✓ Description enhanced successfully. Received tags:", result.tags);
      setDescription(result.enhancedDescription);
      if (result.tags && result.tags.length > 0) {
        setGeneratedTags(result.tags);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    if (!title.trim() || !description.trim()) {
      setErrorMessage("PLEASE COMPLETE ALL REQUIRED FIELDS (TITLE AND DESCRIPTION).");
      return;
    }

    const skillsArray = skills
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const payload = {
      title,
      category,
      location,
      required_volunteers: Number(volunteers),
      required_skills: skillsArray,
      description,
      status: "open" as const,
    };

    console.log("[FORM SUBMISSION] Publishing project listing payload — Target: POST /api/projects Data:", payload);

    const created = await submitCreateProject(payload);

    if (created || created === null) {
      console.log("[FORM SUBMISSION] ✓ Project creation complete. Redirecting to projects list...");
      setSuccessMessage("PROJECT LISTING CREATED SUCCESSFULLY! REDIRECTING...");
      setTimeout(() => {
        router.push("/projects");
      }, 1500);
    } else {
      setErrorMessage("FAILED TO CREATE PROJECT LISTING. PLEASE TRY AGAIN.");
    }
  };

  return (
    <main className="w-full bg-white flex-1 py-10 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto font-mono">
      {/* Back Link & Header */}
      <div className="mb-8 pb-6 border-b border-black">
        <Link
          href="/projects"
          className="text-xs font-bold tracking-widest text-slate-500 hover:text-slate-900 uppercase inline-block mb-3"
        >
          ← BACK TO PROJECTS
        </Link>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight uppercase">
          CREATE NEW PROJECT LISTING
        </h1>
        <p className="text-slate-600 font-sans text-sm mt-1">
          Post an open opportunity for volunteers with AI-assisted description polishing.
        </p>
      </div>

      {/* Error & Success Messages */}
      {errorMessage && (
        <div className="p-4 mb-6 bg-red-50 border border-black text-red-900 text-xs font-bold tracking-wider uppercase">
          ⚠️ {errorMessage}
        </div>
      )}

      {successMessage && (
        <div className="p-4 mb-6 bg-emerald-50 border border-black text-emerald-900 text-xs font-bold tracking-wider uppercase">
          ✓ {successMessage}
        </div>
      )}

      {/* Main Form */}
      <form onSubmit={handleSubmit} className="p-8 bg-slate-50 border border-black space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Title Input */}
          <div className="md:col-span-2">
            <label className="block text-xs font-bold tracking-widest text-slate-900 uppercase mb-2">
              PROJECT TITLE *
            </label>
            <input
              type="text"
              required
              placeholder="E.G., COMMUNITY CLEAN WATER TRACKING DASHBOARD"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-3 bg-white border border-black text-sm font-mono tracking-wider focus:outline-none focus:ring-1 focus:ring-slate-900"
            />
          </div>

          {/* Category Dropdown */}
          <div>
            <label className="block text-xs font-bold tracking-widest text-slate-900 uppercase mb-2">
              CATEGORY *
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-3 bg-white border border-black text-xs font-mono tracking-wider focus:outline-none focus:ring-1 focus:ring-slate-900"
            >
              <option value="Technology">TECHNOLOGY</option>
              <option value="Education">EDUCATION</option>
              <option value="Environment">ENVIRONMENT</option>
              <option value="Healthcare">HEALTHCARE</option>
              <option value="Community">COMMUNITY</option>
            </select>
          </div>

          {/* Location */}
          <div>
            <label className="block text-xs font-bold tracking-widest text-slate-900 uppercase mb-2">
              LOCATION / SCOPE *
            </label>
            <input
              type="text"
              required
              placeholder="E.G., REMOTE / CHICAGO, IL"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full px-4 py-3 bg-white border border-black text-sm font-mono tracking-wider focus:outline-none focus:ring-1 focus:ring-slate-900"
            />
          </div>

          {/* Volunteers Needed */}
          <div>
            <label className="block text-xs font-bold tracking-widest text-slate-900 uppercase mb-2">
              REQUIRED VOLUNTEERS *
            </label>
            <input
              type="number"
              min={1}
              max={50}
              required
              value={volunteers}
              onChange={(e) => setVolunteers(Number(e.target.value))}
              className="w-full px-4 py-3 bg-white border border-black text-sm font-mono tracking-wider focus:outline-none focus:ring-1 focus:ring-slate-900"
            />
          </div>

          {/* Required Skills */}
          <div>
            <label className="block text-xs font-bold tracking-widest text-slate-900 uppercase mb-2">
              REQUIRED SKILLS (COMMA SEPARATED)
            </label>
            <input
              type="text"
              placeholder="React, TypeScript, Node.js"
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
              className="w-full px-4 py-3 bg-white border border-black text-sm font-mono tracking-wider focus:outline-none focus:ring-1 focus:ring-slate-900"
            />
          </div>
        </div>

        {/* Description & AI Enhance Action Button */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-bold tracking-widest text-slate-900 uppercase">
              PROJECT DESCRIPTION *
            </label>

            {/* 1-Click AI Enhance Accent Button */}
            <button
              type="button"
              onClick={handleAiEnhance}
              disabled={enhanceLoading}
              className="px-3 py-1.5 bg-slate-900 text-white border border-black text-[11px] font-bold tracking-widest uppercase hover:bg-slate-800 transition-colors shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5 flex items-center space-x-1.5"
            >
              <span>{enhanceLoading ? "⏳ ENHANCING..." : "✨ AI ENHANCE DESCRIPTION"}</span>
            </button>
          </div>

          <textarea
            required
            rows={7}
            placeholder="PROVIDE DETAILS ABOUT THE PROJECT GOALS, RESPONSIBILITIES, AND EXPECTED DELIVERABLES..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full p-4 bg-white border border-black text-xs font-mono tracking-wider focus:outline-none focus:ring-1 focus:ring-slate-900 leading-relaxed"
          />

          {/* AI Generated Tags Metadata Banner */}
          {generatedTags.length > 0 && (
            <div className="mt-3 p-3 bg-white border border-black flex items-center space-x-2">
              <span className="text-[10px] font-bold text-slate-500 tracking-wider uppercase">AI GENERATED METADATA TAGS:</span>
              <div className="flex flex-wrap gap-1.5">
                {generatedTags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 bg-slate-100 border border-black text-[10px] font-bold text-slate-800 uppercase tracking-wider"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Submit Actions */}
        <div className="pt-4 border-t border-black flex justify-end space-x-4">
          <Link
            href="/projects"
            className="px-6 py-3 border border-black bg-white text-slate-900 font-bold text-xs tracking-widest uppercase hover:bg-slate-100 transition-colors"
          >
            CANCEL
          </Link>
          <button
            type="submit"
            disabled={createLoading}
            className="px-8 py-3 border border-black bg-slate-900 text-white font-bold text-xs tracking-widest uppercase hover:bg-slate-800 transition-colors shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5"
          >
            {createLoading ? "CREATING..." : "PUBLISH PROJECT LISTING"}
          </button>
        </div>
      </form>
    </main>
  );
}
