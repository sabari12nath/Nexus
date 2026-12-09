"use client";

import {
  MoreVertical,
  PanelLeftClose,
  PanelLeftOpen,
  Menu,
  X,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useContext, createContext, useState } from "react";

interface SidebarContextType {
  expanded: boolean;
  closeMobile: () => void;
}

const SidebarContext = createContext<SidebarContextType | undefined>(undefined);

export default function Sidebar({ children }: { children: React.ReactNode }) {
  const [expanded, setExpanded] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      {/* Mobile top bar */}
      <div className="lg:hidden fixed top-0 inset-x-0 z-30 h-14 bg-slate-900 text-white px-4 flex items-center justify-between border-b border-slate-800">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-lg bg-[#005EB8] flex items-center justify-center shadow-sm">
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5 text-white"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
          </div>
          <div>
            <span className="font-semibold tracking-tight text-sm block leading-none">
              Nexus Clinical
            </span>
            <span className="text-[10px] text-slate-400 tracking-wide uppercase">
              UK Healthcare Suite
            </span>
          </div>
        </Link>
        <button
          onClick={() => setMobileOpen((prev) => !prev)}
          className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile backdrop */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-30 bg-slate-950/60 backdrop-blur-xs"
          onClick={closeMobile}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-40 h-screen shrink-0 transition-all duration-200 ease-out ${
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        } ${expanded ? "w-68" : "w-[76px]"}`}
      >
        <nav className="h-full flex flex-col bg-[#0F172A] text-slate-100 border-r border-slate-800/80 select-none">
          {/* Brand Header */}
          <div className="h-16 px-4 flex items-center justify-between border-b border-slate-800/80">
            <Link
              href="/"
              onClick={closeMobile}
              className={`flex items-center gap-3 overflow-hidden transition-all ${
                expanded ? "opacity-100" : "lg:w-0 lg:opacity-0"
              }`}
            >
              <div className="h-9 w-9 shrink-0 rounded-lg bg-[#005EB8] flex items-center justify-center ring-1 ring-white/15 shadow-sm">
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </div>
              <div className="min-w-0">
                <div className="font-semibold text-[15px] tracking-tight text-white truncate">
                  Nexus Clinical
                </div>
                <div className="text-[11px] text-sky-300/80 font-medium tracking-wide truncate">
                  Harley &amp; NHS Practice
                </div>
              </div>
            </Link>

            <button
              onClick={() => setExpanded((curr) => !curr)}
              className={`hidden lg:flex p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/80 transition-colors ${
                !expanded ? "mx-auto" : ""
              }`}
              aria-label={expanded ? "Collapse sidebar" : "Expand sidebar"}
              title={expanded ? "Collapse sidebar" : "Expand sidebar"}
            >
              {expanded ? (
                <PanelLeftClose className="h-4 w-4" />
              ) : (
                <PanelLeftOpen className="h-4 w-4" />
              )}
            </button>
          </div>

          {/* Section label */}
          {expanded && (
            <div className="px-5 pt-5 pb-2">
              <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-500">
                Clinical Workspace
              </span>
            </div>
          )}

          <SidebarContext.Provider value={{ expanded, closeMobile }}>
            <ul className="flex-1 px-3 py-2 flex flex-col gap-1 overflow-y-auto">
              {children}
            </ul>
          </SidebarContext.Provider>

          {/* Trust & GMC Status Badge */}
          {expanded && (
            <div className="mx-3 mb-3 px-3 py-2.5 rounded-lg bg-slate-800/60 border border-slate-700/60 flex items-center gap-2.5">
              <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-slate-200 truncate">
                  NHS Spine Connected
                </p>
                <p className="text-[10px] text-slate-400 truncate">
                  GMC Reg · CQC Compliant
                </p>
              </div>
            </div>
          )}

          {/* Clinician Footer */}
          <div className="border-t border-slate-800/80 p-3 flex items-center gap-3">
            <div className="h-9 w-9 shrink-0 rounded-full bg-gradient-to-br from-[#005EB8] to-teal-600 flex items-center justify-center text-xs font-semibold text-white ring-2 ring-slate-700">
              JR
            </div>
            <div
              className={`flex-1 min-w-0 flex items-center justify-between overflow-hidden transition-all ${
                expanded ? "opacity-100" : "lg:w-0 lg:opacity-0"
              }`}
            >
              <div className="min-w-0">
                <h4 className="font-medium text-sm text-white truncate">
                  Dr. James Reid
                </h4>
                <span className="text-[11px] text-slate-400 block truncate">
                  Consultant Cardiologist
                </span>
              </div>
              <MoreVertical className="h-4 w-4 text-slate-400 shrink-0" />
            </div>
          </div>
        </nav>
      </aside>
    </>
  );
}

export function SidebarItem({
  icon,
  text,
  active,
  alert,
  href,
}: {
  icon: React.ReactNode;
  text: string;
  active?: boolean;
  alert?: boolean;
  href?: string;
}) {
  const context = useContext(SidebarContext);
  if (!context) throw new Error("SidebarItem must be used within a Sidebar");
  const { expanded, closeMobile } = context;
  const pathname = usePathname();

  const linkHref = href || `/${text.toLowerCase()}`;
  const isActive =
    active ??
    (linkHref === "/" ? pathname === "/" : pathname.startsWith(linkHref));

  return (
    <li>
      <Link
        href={linkHref}
        onClick={closeMobile}
        className={`
          relative flex items-center py-2.5 px-3 rounded-lg
          text-sm font-medium cursor-pointer transition-all group
          ${
            isActive
              ? "bg-[#005EB8] text-white shadow-sm"
              : "text-slate-300 hover:bg-slate-800/75 hover:text-white"
          }
          ${!expanded ? "lg:justify-center" : ""}
        `}
      >
        <span className={`shrink-0 ${isActive ? "text-white" : "text-slate-400 group-hover:text-white"}`}>
          {icon}
        </span>
        <span
          className={`overflow-hidden whitespace-nowrap transition-all ${
            expanded ? "ml-3 flex-1" : "lg:w-0 lg:opacity-0"
          }`}
        >
          {text}
        </span>
        {alert && (
          <span
            className={`h-2 w-2 rounded-full bg-emerald-400 ${
              expanded ? "ml-2" : "lg:absolute lg:top-2 lg:right-2"
            }`}
          />
        )}

        {!expanded && (
          <div
            className="
              hidden lg:block absolute left-full rounded-md px-2.5 py-1.5 ml-4
              bg-slate-900 text-white text-xs font-medium border border-slate-700 shadow-lg
              invisible opacity-0 -translate-x-2 transition-all whitespace-nowrap z-50
              group-hover:visible group-hover:opacity-100 group-hover:translate-x-0
            "
          >
            {text}
          </div>
        )}
      </Link>
    </li>
  );
}
