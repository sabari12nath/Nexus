"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Calendar,
  ChevronDown,
  Search,
  Bell,
  Users,
  Activity,
  PlusCircle,
  PoundSterling,
  FileText,
  ScanLine,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  MapPin,
  Stethoscope,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const consultationData = [
  { day: "Mon", nhs: 14, private: 6 },
  { day: "Tue", nhs: 18, private: 8 },
  { day: "Wed", nhs: 15, private: 9 },
  { day: "Thu", nhs: 21, private: 7 },
  { day: "Fri", nhs: 17, private: 8 },
  { day: "Sat", nhs: 6, private: 5 },
];

const DoctorDashboard = () => {
  const [expandedAppointment, setExpandedAppointment] = useState("vibha");
  const [searchQuery, setSearchQuery] = useState("");
  const [completedTasks, setCompletedTasks] = useState<number[]>([]);

  const appointments = [
    {
      id: "abdul",
      time: "08:00",
      name: "Abdul-Nishan",
      nhsNumber: "485 777 3456",
      type: "NHS Consultation",
      room: "Suite 2",
      purpose: "Hypertension & HbA1c review",
      status: "completed",
    },
    {
      id: "adamu",
      time: "08:20",
      name: "Adamu Bello",
      nhsNumber: "612 904 1182",
      type: "Medication Review",
      room: "Suite 2",
      purpose: "BP diary & SSRI titration check",
      status: "completed",
    },
    {
      id: "vibha",
      time: "08:30",
      name: "Vibha Jayarajan",
      nhsNumber: "943 476 5919",
      type: "Consultant Review",
      room: "Suite 1",
      purpose: "Respiratory & spirometry follow-up",
      status: "next",
    },
    {
      id: "abayomi",
      time: "09:00",
      name: "Abayomi Johnson",
      nhsNumber: "731 288 4021",
      type: "Orthopaedic Follow-up",
      room: "Suite 1",
      purpose: "Knee osteoarthritis & lipid review",
      status: "scheduled",
    },
    {
      id: "rebecca",
      time: "09:30",
      name: "Rebecca Gifts",
      nhsNumber: "529 143 8870",
      type: "Post-Op Assessment",
      room: "Treatment Room A",
      purpose: "Suture removal & neurology review",
      status: "scheduled",
    },
    {
      id: "erc",
      time: "10:00",
      name: "Clinical Governance MDT",
      nhsNumber: "Internal",
      type: "MDT Meeting",
      room: "Boardroom 3",
      purpose: "Quarterly CQC audit & cardiology triage",
      status: "scheduled",
    },
  ];

  const stats = [
    {
      title: "Today's Clinic List",
      count: "25",
      subtitle: "17 NHS · 8 Private",
      change: "+4.2%",
      icon: <Calendar className="h-5 w-5 text-[#005EB8]" />,
      accent: "bg-sky-50 border-sky-100",
    },
    {
      title: "Active Patient Panel",
      count: "148",
      subtitle: "12 new referrals",
      change: "+1.8%",
      icon: <Users className="h-5 w-5 text-teal-700" />,
      accent: "bg-teal-50 border-teal-100",
    },
    {
      title: "Practice Revenue",
      count: "£5,240",
      subtitle: "Private & insured billing",
      change: "+6.5%",
      icon: <PoundSterling className="h-5 w-5 text-indigo-700" />,
      accent: "bg-indigo-50 border-indigo-100",
    },
    {
      title: "Friends & Family Score",
      count: "98%",
      subtitle: "NHS patient feedback",
      change: "+0.8%",
      icon: <Activity className="h-5 w-5 text-emerald-700" />,
      accent: "bg-emerald-50 border-emerald-100",
    },
  ];

  const recentPatients = [
    {
      name: "Emma Wilson",
      age: 42,
      nhsNumber: "481 229 3310",
      condition: "Hypertension",
      lastVisit: "2 days ago",
    },
    {
      name: "Daniel Lee",
      age: 35,
      nhsNumber: "704 192 8451",
      condition: "Type 2 Diabetes",
      lastVisit: "1 week ago",
    },
    {
      name: "Sofia Martinez",
      age: 28,
      nhsNumber: "319 884 2093",
      condition: "Antenatal Care (T2)",
      lastVisit: "3 days ago",
    },
    {
      name: "James Taylor",
      age: 67,
      nhsNumber: "892 411 6732",
      condition: "Post-CABG Recovery",
      lastVisit: "Yesterday",
    },
  ];

  const tasks = [
    {
      id: 1,
      task: "Review pathology & lipid results for Emma Wilson",
      priority: "Urgent",
      due: "Today, 12:30",
    },
    {
      id: 2,
      task: "Complete Bupa specialist referral letter for Daniel Lee",
      priority: "Routine",
      due: "Today, 16:00",
    },
    {
      id: 3,
      task: "Sign off FP10 repeat prescription batch (6 items)",
      priority: "Urgent",
      due: "Today, 17:00",
    },
    {
      id: 4,
      task: "Dictate clinic discharge summary for James Taylor",
      priority: "Routine",
      due: "Tomorrow",
    },
  ];

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredAppointments = appointments.filter(
    (a) =>
      !normalizedQuery ||
      a.name.toLowerCase().includes(normalizedQuery) ||
      a.purpose.toLowerCase().includes(normalizedQuery) ||
      a.nhsNumber.includes(normalizedQuery)
  );

  const filteredRecentPatients = recentPatients.filter(
    (p) =>
      !normalizedQuery ||
      p.name.toLowerCase().includes(normalizedQuery) ||
      p.condition.toLowerCase().includes(normalizedQuery) ||
      p.nhsNumber.includes(normalizedQuery)
  );

  const toggleTask = (id: number) => {
    setCompletedTasks((prev) =>
      prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]
    );
  };

  const pendingTaskCount = tasks.length - completedTasks.length;

  return (
    <div className="min-h-full bg-slate-50">
      {/* Top Clinical Header */}
      <header className="bg-white border-b border-slate-200/80 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-xl font-semibold tracking-tight text-slate-900">
                Good morning, Dr. James Reid
              </h1>
              <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-sky-50 text-[#005EB8] border border-sky-200">
                Morning Surgery
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-2">
              <span>Friday, 21 March 2025</span>
              <span>·</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3 w-3 text-slate-400" />
                Harley Street Wing &amp; St. Thomas&apos; Clinic
              </span>
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative flex-1 sm:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search patient, NHS no., or clinic..."
                className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#005EB8]/20 focus:border-[#005EB8] transition-all"
              />
            </div>
            <button
              className="p-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 relative transition-colors"
              aria-label="Clinical alerts"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-rose-500 rounded-full ring-2 ring-white" />
            </button>
            <Link
              href="/appointments"
              className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#005EB8] hover:bg-[#004b93] text-white text-sm font-medium shadow-xs transition-colors"
            >
              <Stethoscope className="h-4 w-4" />
              Start Clinic
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-6 space-y-6">
        {/* KPI Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div
              key={stat.title}
              className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-2xs hover:shadow-sm transition-shadow"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                    {stat.title}
                  </p>
                  <div className="flex items-baseline gap-2 mt-2">
                    <h3 className="text-2xl font-semibold tracking-tight text-slate-900">
                      {stat.count}
                    </h3>
                    <span className="inline-flex items-center text-xs font-medium text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
                      {stat.change}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">{stat.subtitle}</p>
                </div>
                <div className={`p-2.5 rounded-lg border ${stat.accent}`}>
                  {stat.icon}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Two-column Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left 8 columns */}
          <div className="lg:col-span-8 space-y-6">
            {/* Weekly Consultation Activity Chart */}
            <div className="bg-white rounded-xl border border-slate-200/80 shadow-2xs p-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-5">
                <div>
                  <h2 className="text-base font-semibold text-slate-900">
                    Weekly Consultation Throughput
                  </h2>
                  <p className="text-xs text-slate-500">
                    NHS clinic appointments vs. private consultations
                  </p>
                </div>
                <div className="flex items-center gap-4 text-xs font-medium">
                  <span className="flex items-center gap-1.5 text-slate-600">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#005EB8]" />
                    NHS Clinic
                  </span>
                  <span className="flex items-center gap-1.5 text-slate-600">
                    <span className="h-2.5 w-2.5 rounded-full bg-teal-500" />
                    Private
                  </span>
                </div>
              </div>
              <div className="h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={consultationData}
                    margin={{ top: 5, right: 10, left: -20, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient id="nhsGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#005EB8" stopOpacity={0.18} />
                        <stop offset="95%" stopColor="#005EB8" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="privGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#0D9488" stopOpacity={0.18} />
                        <stop offset="95%" stopColor="#0D9488" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                    <XAxis
                      dataKey="day"
                      tick={{ fill: "#64748b", fontSize: 12 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fill: "#64748b", fontSize: 12 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#0f172a",
                        border: "none",
                        borderRadius: "8px",
                        color: "#f8fafc",
                        fontSize: "12px",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="nhs"
                      name="NHS Clinic"
                      stroke="#005EB8"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#nhsGrad)"
                    />
                    <Area
                      type="monotone"
                      dataKey="private"
                      name="Private"
                      stroke="#0D9488"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#privGrad)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Clinic Schedule Card */}
            <div className="bg-white rounded-xl border border-slate-200/80 shadow-2xs overflow-hidden">
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
                <div>
                  <h2 className="text-base font-semibold text-slate-900">
                    Today&apos;s Clinic List
                  </h2>
                  <p className="text-xs text-slate-500">
                    Click a slot to inspect NHS number and consultation notes
                  </p>
                </div>
                <Link
                  href="/appointments"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#005EB8] hover:text-[#004b93]"
                >
                  Full Diary
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="divide-y divide-slate-100">
                {filteredAppointments.map((appointment) => {
                  const isExpanded = expandedAppointment === appointment.id;
                  const isNext = appointment.status === "next";
                  const isCompleted = appointment.status === "completed";

                  return (
                    <div
                      key={appointment.id}
                      className={`transition-colors ${
                        isNext ? "bg-sky-50/60" : "hover:bg-slate-50/80"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedAppointment(isExpanded ? "" : appointment.id)
                        }
                        className="w-full text-left px-6 py-4 flex items-center gap-4"
                      >
                        <div
                          className={`px-2.5 py-1.5 rounded-lg text-xs font-mono font-semibold shrink-0 ${
                            isNext
                              ? "bg-[#005EB8] text-white"
                              : isCompleted
                                ? "bg-slate-100 text-slate-500"
                                : "bg-slate-100 text-slate-800"
                          }`}
                        >
                          {appointment.time}
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <p className="font-medium text-sm text-slate-900 truncate">
                              {appointment.name}
                            </p>
                            {isNext && (
                              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-emerald-100 text-emerald-800">
                                Up Next
                              </span>
                            )}
                            {isCompleted && (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-slate-100 text-slate-600">
                                <CheckCircle2 className="h-3 w-3" />
                                Seen
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-500 mt-0.5 truncate">
                            {appointment.type} · {appointment.room}
                          </p>
                        </div>

                        <ChevronDown
                          className={`h-4 w-4 text-slate-400 shrink-0 transition-transform ${
                            isExpanded ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {isExpanded && (
                        <div className="px-6 pb-4 pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-slate-100/80 bg-slate-50/70">
                          <div className="text-xs text-slate-600 space-y-1 pt-2">
                            <p>
                              <span className="font-medium text-slate-700">Reason:</span>{" "}
                              {appointment.purpose}
                            </p>
                            <p className="font-mono text-[11px] text-slate-500">
                              NHS No: {appointment.nhsNumber}
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Link
                              href="/patients"
                              className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors"
                            >
                              Open Record
                            </Link>
                            <Link
                              href="/appointments"
                              className="px-3 py-1.5 rounded-lg bg-[#005EB8] text-white text-xs font-medium hover:bg-[#004b93] transition-colors"
                            >
                              Consult
                            </Link>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right 4 columns */}
          <div className="lg:col-span-4 space-y-6">
            {/* Quick Actions */}
            <div className="bg-white rounded-xl border border-slate-200/80 shadow-2xs p-5">
              <h2 className="text-base font-semibold text-slate-900 mb-3">
                Quick Actions
              </h2>
              <div className="grid grid-cols-2 gap-3">
                <Link
                  href="/patients"
                  className="flex flex-col items-start p-3.5 rounded-xl border border-slate-200 bg-slate-50/60 hover:bg-sky-50/70 hover:border-sky-200 transition-all group"
                >
                  <Users className="h-5 w-5 text-[#005EB8] mb-2" />
                  <span className="text-xs font-semibold text-slate-800 group-hover:text-[#005EB8]">
                    Patient Records
                  </span>
                  <span className="text-[11px] text-slate-500">NHS &amp; private</span>
                </Link>
                <Link
                  href="/appointments"
                  className="flex flex-col items-start p-3.5 rounded-xl border border-slate-200 bg-slate-50/60 hover:bg-sky-50/70 hover:border-sky-200 transition-all group"
                >
                  <Calendar className="h-5 w-5 text-teal-600 mb-2" />
                  <span className="text-xs font-semibold text-slate-800 group-hover:text-teal-700">
                    Book Clinic Slot
                  </span>
                  <span className="text-[11px] text-slate-500">Manage diary</span>
                </Link>
                <Link
                  href="/prescription"
                  className="flex flex-col items-start p-3.5 rounded-xl border border-slate-200 bg-slate-50/60 hover:bg-sky-50/70 hover:border-sky-200 transition-all group"
                >
                  <FileText className="h-5 w-5 text-indigo-600 mb-2" />
                  <span className="text-xs font-semibold text-slate-800 group-hover:text-indigo-700">
                    Issue FP10 Rx
                  </span>
                  <span className="text-[11px] text-slate-500">EPS prescribing</span>
                </Link>
                <Link
                  href="/scan"
                  className="flex flex-col items-start p-3.5 rounded-xl border border-slate-200 bg-slate-50/60 hover:bg-sky-50/70 hover:border-sky-200 transition-all group"
                >
                  <ScanLine className="h-5 w-5 text-emerald-600 mb-2" />
                  <span className="text-xs font-semibold text-slate-800 group-hover:text-emerald-700">
                    PACS Imaging
                  </span>
                  <span className="text-[11px] text-slate-500">View radiology</span>
                </Link>
              </div>
            </div>

            {/* Clinical Tasks */}
            <div className="bg-white rounded-xl border border-slate-200/80 shadow-2xs overflow-hidden">
              <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
                <h2 className="text-base font-semibold text-slate-900">
                  Clinical Tasks
                </h2>
                <span className="text-xs font-medium bg-sky-50 text-[#005EB8] border border-sky-200 px-2.5 py-0.5 rounded-full">
                  {pendingTaskCount} Pending
                </span>
              </div>
              <div className="p-3 divide-y divide-slate-100">
                {tasks.map((task) => {
                  const done = completedTasks.includes(task.id);
                  return (
                    <label
                      key={task.id}
                      className="flex items-start gap-3 p-2.5 rounded-lg hover:bg-slate-50 cursor-pointer transition-colors"
                    >
                      <input
                        type="checkbox"
                        checked={done}
                        onChange={() => toggleTask(task.id)}
                        className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#005EB8] focus:ring-[#005EB8]"
                      />
                      <div className="flex-1 min-w-0">
                        <p
                          className={`text-xs font-medium leading-snug ${
                            done ? "line-through text-slate-400" : "text-slate-800"
                          }`}
                        >
                          {task.task}
                        </p>
                        <div className="flex items-center gap-2 mt-1.5">
                          <span
                            className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                              task.priority === "Urgent"
                                ? "bg-rose-50 text-rose-700 border border-rose-200"
                                : "bg-amber-50 text-amber-700 border border-amber-200"
                            }`}
                          >
                            {task.priority}
                          </span>
                          <span className="text-[11px] text-slate-400 inline-flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {task.due}
                          </span>
                        </div>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Recent Patients */}
            <div className="bg-white rounded-xl border border-slate-200/80 shadow-2xs overflow-hidden">
              <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
                <h2 className="text-base font-semibold text-slate-900">
                  Recent Patients
                </h2>
                <Link
                  href="/patients"
                  className="text-xs font-medium text-[#005EB8] hover:text-[#004b93]"
                >
                  View All
                </Link>
              </div>
              <div className="p-3 space-y-1">
                {filteredRecentPatients.map((patient) => (
                  <Link
                    key={patient.nhsNumber}
                    href="/patients"
                    className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    <div className="h-9 w-9 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-xs font-semibold text-slate-700 shrink-0">
                      {patient.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-900 truncate">
                        {patient.name}
                      </p>
                      <p className="text-xs text-slate-500 truncate">
                        {patient.condition} · {patient.age} yrs
                      </p>
                    </div>
                    <span className="text-[11px] text-slate-400 shrink-0">
                      {patient.lastVisit}
                    </span>
                  </Link>
                ))}
                <Link
                  href="/patients"
                  className="w-full mt-2 text-xs font-medium text-[#005EB8] hover:text-[#004b93] py-2.5 border-t border-slate-100 flex items-center justify-center gap-1.5"
                >
                  <PlusCircle className="h-3.5 w-3.5" />
                  Register New Patient
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;
