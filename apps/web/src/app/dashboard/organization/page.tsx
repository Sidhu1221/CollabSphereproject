"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useProjects } from "@/hooks/useProjects";
import { useUpdateApplicationStatus } from "@/hooks/useApplications";

export interface OrgApplicantItem {
  id: string;
  projectId: string;
  projectTitle: string;
  volunteerName: string;
  volunteerEmail: string;
  skills: string[];
  matchScore: number;
  status: "pending" | "approved" | "rejected";
}

const INITIAL_ORGANIZATION_APPLICANTS: OrgApplicantItem[] = [
  {
    id: "app-201",
    projectId: "proj-1",
    projectTitle: "Global Clean Water Distribution Network",
    volunteerName: "Alex Rivera",
    volunteerEmail: "alex.rivera@example.com",
    skills: ["React", "TypeScript", "Node.js"],
    matchScore: 96,
    status: "pending",
  },
  {
    id: "app-202",
    projectId: "proj-1",
    projectTitle: "Global Clean Water Distribution Network",
    volunteerName: "Sarah Chen",
    volunteerEmail: "sarah.chen@example.com",
    skills: ["UI Design", "Tailwind CSS", "Figma"],
    matchScore: 88,
    status: "approved",
  },
  {
    id: "app-203",
    projectId: "proj-2",
    projectTitle: "Community Education Portal & LMS",
    volunteerName: "Marcus Vance",
    volunteerEmail: "marcus.vance@example.com",
    skills: ["Python", "Django", "PostgreSQL"],
    matchScore: 92,
    status: "pending",
  },
];

export default function OrganizationDashboardPage() {
  const { user } = useAuth();
  const { projects } = useProjects();

  const [orgApplicants, setOrgApplicants] = useState<OrgApplicantItem[]>(INITIAL_ORGANIZATION_APPLICANTS);
  const { updateStatus: triggerUpdateStatus, loading: statusUpdateLoading } = useUpdateApplicationStatus();

  const handleUpdateStatus = async (appId: string, newStatus: "approved" | "rejected") => {
    console.log(`[ACTION SUBMISSION] Organization updating applicant status — Target: PUT /api/applications/${appId}/status Payload:`, {
      appId,
      newStatus,
    });

    await triggerUpdateStatus(appId, newStatus);

    setOrgApplicants((prev) =>
      prev.map((applicant) =>
        applicant.id === appId ? { ...applicant, status: newStatus } : applicant
      )
    );
  };

  const pendingCount = orgApplicants.filter((a) => a.status === "pending").length;
  const approvedCount = orgApplicants.filter((a) => a.status === "approved").length;

  return (
    <main className="w-full bg-white flex-1 py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto font-mono">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 mb-8 border-b border-black space-y-4 md:space-y-0">
        <div>
          <div className="flex items-center space-x-2 mb-1">
            <span className="px-2 py-0.5 bg-slate-900 text-white text-[10px] font-bold uppercase tracking-widest">
              ORGANIZATION PORTAL
            </span>
            <span className="text-xs text-slate-500 font-bold uppercase">{user?.email}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight uppercase">
            PROJECT MANAGEMENT DASHBOARD
          </h1>
        </div>

        {/* Exclusive Organization Action CTA */}
        <Link
          href="/projects/new"
          className="inline-flex items-center justify-center px-6 py-3.5 border border-black bg-slate-900 text-white font-bold text-xs tracking-widest uppercase hover:bg-slate-800 transition-colors shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] text-center"
        >
          + POST NEW PROJECT LISTING
        </Link>
      </div>

      {/* Organization Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="p-6 bg-slate-50 border border-black">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">ACTIVE PROJECT LISTINGS</div>
          <div className="text-3xl font-black text-slate-900">{projects?.length || 3}</div>
        </div>
        <div className="p-6 bg-amber-50 border border-black">
          <div className="text-xs font-bold text-amber-900 uppercase tracking-widest mb-1">APPLICANTS PENDING REVIEW</div>
          <div className="text-3xl font-black text-amber-950">{pendingCount}</div>
        </div>
        <div className="p-6 bg-emerald-50 border border-black">
          <div className="text-xs font-bold text-emerald-900 uppercase tracking-widest mb-1">APPROVED VOLUNTEERS</div>
          <div className="text-3xl font-black text-emerald-950">{approvedCount}</div>
        </div>
      </div>

      <div className="space-y-10">
        {/* Section: Applicant Review Table */}
        <div>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-black text-slate-900 uppercase tracking-wide">
              INCOMING APPLICANTS REVIEW MATRIX
            </h2>
            <span className="text-xs text-slate-500 font-bold uppercase">
              {pendingCount} PENDING ACTION
            </span>
          </div>

          <div className="border border-black overflow-hidden bg-white">
            <div className="grid grid-cols-12 bg-slate-900 text-white text-xs font-bold tracking-widest uppercase p-4 border-b border-black">
              <div className="col-span-3">VOLUNTEER APPLICANT</div>
              <div className="col-span-4">TARGET PROJECT</div>
              <div className="col-span-2">AI MATCH</div>
              <div className="col-span-3 text-right">ACTION CONTROLS</div>
            </div>

            {orgApplicants.map((applicant) => (
              <div
                key={applicant.id}
                className="grid grid-cols-12 text-xs font-mono p-4 border-b border-slate-200 items-center hover:bg-slate-50"
              >
                {/* Applicant Details */}
                <div className="col-span-3">
                  <div className="font-bold text-slate-900 uppercase">{applicant.volunteerName}</div>
                  <div className="text-[10px] text-slate-500">{applicant.volunteerEmail}</div>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {applicant.skills.map((s) => (
                      <span key={s} className="px-1.5 py-0.5 bg-slate-100 text-[9px] border border-slate-300 uppercase">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Target Project */}
                <div className="col-span-4 font-bold text-slate-800 uppercase">
                  {applicant.projectTitle}
                </div>

                {/* AI Match Score Pill */}
                <div className="col-span-2">
                  <span className="px-2 py-1 bg-slate-100 border border-black text-[10px] font-bold text-slate-900 uppercase">
                    ✨ {applicant.matchScore}% MATCH
                  </span>
                </div>

                {/* Approve / Reject Actions */}
                <div className="col-span-3 text-right flex items-center justify-end space-x-2">
                  {applicant.status === "pending" ? (
                    <>
                      <button
                        onClick={() => handleUpdateStatus(applicant.id, "approved")}
                        disabled={statusUpdateLoading}
                        className="px-3 py-1.5 bg-emerald-700 text-white font-bold text-[10px] tracking-wider uppercase border border-black hover:bg-emerald-800 transition-colors shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                      >
                        APPROVE
                      </button>
                      <button
                        onClick={() => handleUpdateStatus(applicant.id, "rejected")}
                        disabled={statusUpdateLoading}
                        className="px-3 py-1.5 bg-red-700 text-white font-bold text-[10px] tracking-wider uppercase border border-black hover:bg-red-800 transition-colors shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                      >
                        REJECT
                      </button>
                    </>
                  ) : (
                    <span
                      className={`px-3 py-1 text-[10px] font-bold uppercase tracking-wider border border-black ${
                        applicant.status === "approved"
                          ? "bg-emerald-100 text-emerald-900"
                          : "bg-red-100 text-red-900"
                      }`}
                    >
                      {applicant.status}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section: Active Projects Grid Matrix */}
        <div>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-black text-slate-900 uppercase tracking-wide">
              ORGANIZATION ACTIVE LISTINGS
            </h2>
            <Link href="/projects" className="text-xs font-bold text-slate-900 hover:underline uppercase">
              VIEW ALL PUBLIC PROJECTS ➔
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects && projects.length > 0 ? (
              projects.map((proj) => (
                <div key={proj.id} className="p-6 bg-white border border-black flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="px-2 py-0.5 bg-slate-100 border border-black text-[10px] font-bold uppercase">
                        {proj.category}
                      </span>
                      <span className="text-[10px] font-bold text-emerald-800 uppercase px-2 py-0.5 bg-emerald-50 border border-emerald-300">
                        {proj.status}
                      </span>
                    </div>
                    <h3 className="font-black text-slate-900 uppercase text-base">{proj.title}</h3>
                    <p className="text-slate-600 font-sans text-xs line-clamp-2 mt-2">{proj.description}</p>
                  </div>
                  <div className="pt-3 border-t border-slate-200 text-[11px] font-bold text-slate-500 uppercase flex justify-between">
                    <span>📍 {proj.location}</span>
                    <span>👥 {proj.required_volunteers} VOLUNTEERS</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-8 border border-black bg-slate-50 text-center col-span-3">
                <div className="text-xs font-bold text-slate-700 uppercase mb-2">NO ACTIVE PROJECTS LISTED</div>
                <Link
                  href="/projects/new"
                  className="inline-block px-4 py-2 bg-slate-900 text-white text-xs font-bold uppercase border border-black"
                >
                  CREATE YOUR FIRST PROJECT
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}