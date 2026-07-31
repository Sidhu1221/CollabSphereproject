"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { signOut } from "@/services/auth.service";

export function Navbar() {
  const pathname = usePathname();
  const { user, session } = useAuth();

  const userRole = user?.user_metadata?.role || "volunteer";

  const handleSignOut = async () => {
    await signOut();
    window.location.href = "/";
  };

  const navLinks = [
    { label: "PROJECTS", href: "/projects" },
    { label: "DASHBOARD", href: "/dashboard" },
    ...(userRole === "organization" ? [{ label: "POST A PROJECT", href: "/projects/new" }] : []),
  ];

  return (
    <header className="w-full bg-white border-b border-black sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center space-x-3 group">
          <div className="w-8 h-8 bg-slate-900 border border-black flex items-center justify-center text-white font-mono text-xs font-bold tracking-wider group-hover:bg-slate-800 transition-colors">
            CS
          </div>
          <span className="font-mono font-black text-lg tracking-widest text-slate-900 uppercase">
            COLLAB<span className="text-slate-500">SPHERE</span>
          </span>
        </Link>

        {/* Center Nav Links */}
        <nav className="hidden md:flex items-center space-x-8 font-mono text-xs font-bold tracking-widest">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`py-1 transition-colors uppercase ${
                  isActive
                    ? "text-slate-900 border-b-2 border-slate-900"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Auth CTA Actions */}
        <div className="flex items-center space-x-4 font-mono text-xs">
          {session ? (
            <div className="flex items-center space-x-3">
              <span className="hidden sm:inline-block px-2 py-0.5 border border-black bg-slate-100 font-bold uppercase text-[10px] tracking-wider text-slate-700">
                {userRole}
              </span>
              <span className="hidden lg:inline-block text-slate-700 font-medium truncate max-w-[140px]">
                {user?.email}
              </span>
              <button
                onClick={handleSignOut}
                className="px-3 py-1.5 border border-black bg-white hover:bg-slate-100 text-slate-900 font-bold tracking-wider transition-colors uppercase"
              >
                LOGOUT
              </button>
            </div>
          ) : (
            <>
              <Link
                href="/auth/login"
                className="px-3 py-1.5 text-slate-900 hover:underline font-bold tracking-wider uppercase"
              >
                LOGIN
              </Link>
              <Link
                href="/auth/register"
                className="px-4 py-2 border border-black bg-slate-900 text-white font-bold tracking-wider hover:bg-slate-800 transition-colors uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
              >
                GET STARTED
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
