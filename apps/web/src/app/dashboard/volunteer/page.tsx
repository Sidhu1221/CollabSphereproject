"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

export interface VolunteerApplicationItem {
  id: string;
  projectTitle: string;
  organization: string;
  appliedDate: string;
  status: "pending" | "approved" | "rejected";
}

const INITIAL_VOLUNTEER_APPLICATIONS: VolunteerApplicationItem[] = [
  {
    id: "app-101",
    projectTitle: "Global Clean Water Distribution Network",
    organization: "CleanWater Global",
    appliedDate: "2026-07-28",
    status: "approved",
  },
  {
    id: "app-102",
    projectTitle: "Community Education Portal & LMS",
    organization: "Urban Tech Initiative",
    appliedDate: "2026-07-30",
    status: "pending",
  },
  {
    id: "app-103",
    projectTitle: "Reforestation Satellite Data Visualization",
    organization: "Amazon Canopy Project",
    appliedDate: "2026-07-25",
    status: "rejected",
  },
];

export default function VolunteerDashboardPage() {
  const { user } = useAuth();
  const [volunteerApps] = useState<VolunteerApplicationItem[]>(INITIAL_VOLUNTEER_APPLICATIONS);

  const approvedCount = volunteerApps.filter((a) => a.status === "approved").length;
  const pendingCount = volunteerApps.filter((a) => a.status === "pending").length;

  return (
    <main className="w-full bg-white flex-1 py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto font-mono">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 mb-8 border-b border-black space-y-4 md:space-y-0">
        <div>
          <div className="flex items-center space-x-2 mb-1">
            <span className="px-2 py-0.5 bg-slate-900 text-white text-[10px] font-bold uppercase tracking-widest">
              VOLUNTEER PORTAL
            </span>
            <span className="text-xs text-slate-500 font-bold uppercase">{user?.email}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight uppercase">
            VOLUNTEER WORKSPACE & APPLICATION HISTORY
          </h1>
        </div>

        <Link
          href="/projects"
          className="inline-flex items-center justify-center px-6 py-3.5 border border-black bg-slate-900 text-white font-bold text-xs tracking-widest uppercase hover:bg-slate-800 transition-colors shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] text-center"
        >
          EXPLORE OPEN PROJECTS ➔
        </Link>
      </div>

      {/* Volunteer Status Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="p-6 bg-slate-50 border border-black">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">TOTAL SUBMITTED APPLICATIONS</div>
          <div className="text-3xl font-black text-slate-900">{volunteerApps.length}</div>
        </div>
        <div className="p-6 bg-emerald-50 border border-black">
          <div className="text-xs font-bold text-emerald-900 uppercase tracking-widest mb-1">ACCEPTED & APPROVED</div>
          <div className="text-3xl font-black text-emerald-950">{approvedCount}</div>
        </div>
        <div className="p-6 bg-amber-50 border border-black">
          <div className="text-xs font-bold text-amber-900 uppercase tracking-widest mb-1">PENDING ORGANIZATION REVIEW</div>
          <div className="text-3xl font-black text-amber-950">{pendingCount}</div>
        </div>
      </div>

      <div className="space-y-10">
        {/* Section: Application Tracking History Grid */}
        <div>
          <div className="mb-4">
            <h2 className="text-xl font-black text-slate-900 uppercase tracking-wide">
              APPLICATION TRACKING HISTORY GRID
            </h2>
          </div>

          <div className="border border-black overflow-hidden bg-white">
            <div className="grid grid-cols-12 bg-slate-900 text-white text-xs font-bold tracking-widest uppercase p-4 border-b border-black">
              <div className="col-span-5">PROJECT TITLE</div>
              <div className="col-span-3">HOST ORGANIZATION</div>
              <div className="col-span-2">APPLIED DATE</div>
              <div className="col-span-2 text-right">APPLICATION STATUS</div>
            </div>

            {volunteerApps.map((app) => (
              <div
                key={app.id}
                className="grid grid-cols-12 text-xs font-mono p-4 border-b border-slate-200 items-center hover:bg-slate-50"
              >
                <div className="col-span-5 font-bold text-slate-900 uppercase">{app.projectTitle}</div>
                <div className="col-span-3 text-slate-600">{app.organization}</div>
                <div className="col-span-2 text-slate-500">{app.appliedDate}</div>
                <div className="col-span-2 text-right">
                  <span
                    className={`inline-block px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider border border-black ${
                      app.status === "approved"
                        ? "bg-emerald-100 text-emerald-900"
                        : app.status === "pending"
                        ? "bg-amber-100 text-amber-900"
                        : "bg-red-100 text-red-900"
                    }`}
                  >
                    {app.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section: AI Recommended Matches Block */}
        <div className="p-6 bg-slate-50 border border-black">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-200">
            <div className="flex items-center space-x-2">
              <span className="text-lg">✨</span>
              <h3 className="text-lg font-black text-slate-900 uppercase">AI RECOMMENDED OPPORTUNITIES FOR YOU</h3>
            </div>
            <Link href="/projects" className="text-xs font-bold text-slate-900 hover:underline uppercase">
              VIEW ALL PROJECTS ➔
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono">
            <div className="p-4 bg-white border border-black">
              <div className="flex items-center justify-between mb-2">
                <span className="px-2 py-0.5 bg-slate-900 text-white text-[10px] font-bold uppercase">
                  96% GEMINI AI MATCH
                </span>
                <span className="text-[10px] text-slate-500 uppercase font-bold">REMOTE</span>
              </div>
              <h4 className="font-bold text-slate-900 uppercase text-sm mb-1">
                Global Clean Water Distribution Network
              </h4>
              <p className="text-slate-600 text-xs font-sans mb-3 line-clamp-2">
                Matches your React & TypeScript skills for real-time IoT visualization.
              </p>
              <Link
                href="/projects"
                className="inline-block px-3 py-1.5 bg-slate-900 text-white text-[10px] font-bold uppercase tracking-wider border border-black"
              >
                VIEW & APPLY NOW
              </Link>
            </div>

            <div className="p-4 bg-white border border-black">
              <div className="flex items-center justify-between mb-2">
                <span className="px-2 py-0.5 bg-slate-900 text-white text-[10px] font-bold uppercase">
                  92% GEMINI AI MATCH
                </span>
                <span className="text-[10px] text-slate-500 uppercase font-bold">CHICAGO, IL</span>
              </div>
              <h4 className="font-bold text-slate-900 uppercase text-sm mb-1">
                Community Education Portal & LMS
              </h4>
              <p className="text-slate-600 text-xs font-sans mb-3 line-clamp-2">
                High alignment with frontend UI engineering and accessible design.
              </p>
              <Link
                href="/projects"
                className="inline-block px-3 py-1.5 bg-slate-900 text-white text-[10px] font-bold uppercase tracking-wider border border-black"
              >
                VIEW & APPLY NOW
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}