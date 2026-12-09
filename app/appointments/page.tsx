"use client";

import React, { useState } from "react";
import {
  Calendar,
  Clock,
  Search,
  Filter,
  ChevronLeft,
  ChevronRight,
  Plus,
  X,
  Check,
  AlertCircle,
  Video,
  Stethoscope,
} from "lucide-react";

interface Appointment {
  id: number;
  patientName: string;
  nhsNumber: string;
  dayOffset: number; // 0 = today, 1 = tomorrow, etc. relative to clinic baseline
  time: string;
  endTime: string;
  type: string;
  status: "confirmed" | "pending" | "rescheduled" | "cancelled";
  purpose: string;
  notes: string;
  contactNumber: string;
  funding: string;
}

const initialAppointments: Appointment[] = [
  {
    id: 1,
    patientName: "Abdul-Nishan",
    nhsNumber: "485 777 3456",
    dayOffset: 0,
    time: "08:00",
    endTime: "08:30",
    type: "Consultation",
    status: "confirmed",
    purpose: "Annual NHS health check",
    notes: "Review HbA1c and dietary targets",
    contactNumber: "+44 7700 900389",
    funding: "NHS England",
  },
  {
    id: 2,
    patientName: "Adamu Bello",
    nhsNumber: "612 904 1182",
    dayOffset: 0,
    time: "08:20",
    endTime: "08:50",
    type: "Follow-up",
    status: "confirmed",
    purpose: "SSRI & blood pressure review",
    notes: "Check home BP diary readings",
    contactNumber: "+44 7700 900712",
    funding: "NHS England",
  },
  {
    id: 3,
    patientName: "Vibha Jayarajan",
    nhsNumber: "943 476 5919",
    dayOffset: 0,
    time: "08:30",
    endTime: "09:00",
    type: "Consultation",
    status: "confirmed",
    purpose: "Respiratory & spirometry review",
    notes: "Assess inhaler technique",
    contactNumber: "+44 7700 900142",
    funding: "Bupa UK",
  },
  {
    id: 4,
    patientName: "Abayomi Johnson",
    nhsNumber: "731 288 4021",
    dayOffset: 0,
    time: "09:00",
    endTime: "09:30",
    type: "Consultation",
    status: "confirmed",
    purpose: "Knee osteoarthritis review",
    notes: "Discuss MRI findings & physiotherapy",
    contactNumber: "+44 7700 900523",
    funding: "AXA Health",
  },
  {
    id: 5,
    patientName: "Rebecca Gifts",
    nhsNumber: "529 143 8870",
    dayOffset: 0,
    time: "09:30",
    endTime: "10:00",
    type: "Follow-up",
    status: "confirmed",
    purpose: "Post-op wound check",
    notes: "Two weeks post minor excision; suture removal",
    contactNumber: "+44 7700 900891",
    funding: "VitalityHealth",
  },
  {
    id: 6,
    patientName: "Clinical Governance MDT",
    nhsNumber: "Internal",
    dayOffset: 0,
    time: "10:00",
    endTime: "10:30",
    type: "Administrative",
    status: "confirmed",
    purpose: "CQC Quality & Audit Review",
    notes: "Quarterly cardiology governance meeting",
    contactNumber: "",
    funding: "Internal",
  },
  {
    id: 7,
    patientName: "Michael Chen",
    nhsNumber: "814 602 9344",
    dayOffset: 0,
    time: "13:30",
    endTime: "14:00",
    type: "Consultation",
    status: "confirmed",
    purpose: "Lumbar sciatica management",
    notes: "Review analgesia response & sleep log",
    contactNumber: "+44 7700 900655",
    funding: "NHS England",
  },
  {
    id: 8,
    patientName: "Sarah Williams",
    nhsNumber: "309 551 7820",
    dayOffset: 1,
    time: "14:00",
    endTime: "14:30",
    type: "Consultation",
    status: "rescheduled",
    purpose: "Seasonal immunisation",
    notes: "Annual flu & COVID booster",
    contactNumber: "+44 7700 900412",
    funding: "NHS England",
  },
  {
    id: 9,
    patientName: "David Thompson",
    nhsNumber: "918 224 6105",
    dayOffset: 0,
    time: "15:00",
    endTime: "15:30",
    type: "Urgent Care",
    status: "confirmed",
    purpose: "Acute onset migraine",
    notes: "Same-day triage slot via 111 referral",
    contactNumber: "+44 7700 900778",
    funding: "NHS England",
  },
  {
    id: 10,
    patientName: "Elena Petrova",
    nhsNumber: "650 318 9942",
    dayOffset: 2,
    time: "16:00",
    endTime: "16:30",
    type: "Virtual Consultation",
    status: "confirmed",
    purpose: "Pathology results review",
    notes: "NHS Attend Anywhere video clinic",
    contactNumber: "+44 7700 900290",
    funding: "Aviva Health",
  },
];

const AppointmentPage = () => {
  const [appointments, setAppointments] =
    useState<Appointment[]>(initialAppointments);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [viewMode, setViewMode] = useState<"day" | "week" | "month">("day");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);
  const [typeFilter, setTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [newAppointmentOpen, setNewAppointmentOpen] = useState(false);
  const [selectedAppointment, setSelectedAppointment] =
    useState<Appointment | null>(null);

  const [newForm, setNewForm] = useState({
    patientName: "",
    nhsNumber: "",
    time: "11:00",
    type: "Consultation",
    purpose: "",
    notes: "",
    funding: "NHS England",
  });

  const generateTimeSlots = () => {
    const slots: string[] = [];
    for (let hour = 8; hour < 17; hour++) {
      const paddedHour = String(hour).padStart(2, "0");
      slots.push(`${paddedHour}:00`);
      slots.push(`${paddedHour}:30`);
    }
    return slots;
  };

  const timeSlots = generateTimeSlots();

  const filteredAppointments = appointments.filter((apt) => {
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      apt.patientName.toLowerCase().includes(q) ||
      apt.purpose.toLowerCase().includes(q) ||
      apt.nhsNumber.toLowerCase().includes(q);
    const matchesType = typeFilter === "All" || apt.type === typeFilter;
    const matchesStatus = statusFilter === "All" || apt.status === statusFilter;
    return matchesSearch && matchesType && matchesStatus;
  });

  const getAppointmentsForTimeSlot = (timeSlot: string) => {
    const [slotHour, slotMinute] = timeSlot.split(":").map(Number);
    const slotStart = slotHour * 60 + slotMinute;
    const slotEnd = slotStart + 30;
    return filteredAppointments.filter((apt) => {
      const [aptHour, aptMinute] = apt.time.split(":").map(Number);
      const aptStart = aptHour * 60 + aptMinute;
      return aptStart >= slotStart && aptStart < slotEnd;
    });
  };

  const formatDate = (date: Date) =>
    date.toLocaleDateString("en-GB", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  const navigateDate = (direction: number) => {
    const newDate = new Date(selectedDate);
    if (viewMode === "day") {
      newDate.setDate(selectedDate.getDate() + direction);
    } else if (viewMode === "week") {
      newDate.setDate(selectedDate.getDate() + direction * 7);
    } else {
      newDate.setMonth(selectedDate.getMonth() + direction);
    }
    setSelectedDate(newDate);
  };

  const handleStatusChange = (
    id: number,
    status: Appointment["status"]
  ) => {
    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status } : a))
    );
    setSelectedAppointment((prev) =>
      prev && prev.id === id ? { ...prev, status } : prev
    );
  };

  const handleCreateAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newForm.patientName.trim()) return;
    const [h, m] = newForm.time.split(":").map(Number);
    const endMinutes = h * 60 + m + 30;
    const endH = String(Math.floor(endMinutes / 60)).padStart(2, "0");
    const endM = String(endMinutes % 60).padStart(2, "0");

    const created: Appointment = {
      id: Date.now(),
      patientName: newForm.patientName.trim(),
      nhsNumber: newForm.nhsNumber.trim() || "490 312 8821",
      dayOffset: 0,
      time: newForm.time,
      endTime: `${endH}:${endM}`,
      type: newForm.type,
      status: "confirmed",
      purpose: newForm.purpose.trim() || "Clinical consultation",
      notes: newForm.notes.trim(),
      contactNumber: "+44 7700 900000",
      funding: newForm.funding,
    };
    setAppointments((prev) => [...prev, created]);
    setNewForm({
      patientName: "",
      nhsNumber: "",
      time: "11:00",
      type: "Consultation",
      purpose: "",
      notes: "",
      funding: "NHS England",
    });
    setNewAppointmentOpen(false);
  };

  const statusBadge = (status: Appointment["status"]) => {
    switch (status) {
      case "confirmed":
        return (
          <span className="text-[11px] bg-emerald-50 text-emerald-700 border border-emerald-200 py-0.5 px-2 rounded-full font-medium">
            Confirmed
          </span>
        );
      case "pending":
        return (
          <span className="text-[11px] bg-amber-50 text-amber-700 border border-amber-200 py-0.5 px-2 rounded-full font-medium">
            Pending
          </span>
        );
      case "rescheduled":
        return (
          <span className="text-[11px] bg-orange-50 text-orange-700 border border-orange-200 py-0.5 px-2 rounded-full font-medium">
            Rescheduled
          </span>
        );
      default:
        return (
          <span className="text-[11px] bg-rose-50 text-rose-700 border border-rose-200 py-0.5 px-2 rounded-full font-medium">
            Cancelled
          </span>
        );
    }
  };

  const typeBorder = (type: string) => {
    if (type === "Urgent Care") return "bg-rose-50/70 border-l-4 border-rose-500";
    if (type === "Administrative")
      return "bg-indigo-50/70 border-l-4 border-indigo-500";
    if (type === "Virtual Consultation")
      return "bg-teal-50/70 border-l-4 border-teal-500";
    return "bg-sky-50/70 border-l-4 border-[#005EB8]";
  };

  // Week days helper (Mon - Fri)
  const weekDays = Array.from({ length: 5 }, (_, idx) => {
    const d = new Date(selectedDate);
    const day = d.getDay();
    const diffToMon = (day === 0 ? -6 : 1) - day;
    d.setDate(d.getDate() + diffToMon + idx);
    return d;
  });

  // Month grid helper
  const year = selectedDate.getFullYear();
  const month = selectedDate.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayWeekday = (new Date(year, month, 1).getDay() + 6) % 7; // Monday = 0

  return (
    <div className="flex flex-col min-h-full bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200/80 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-xl font-semibold tracking-tight text-slate-900">
              Clinic Diary &amp; Appointments
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              {filteredAppointments.length} scheduled sessions · Suite 1 &amp; Virtual Clinic
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search diary..."
                className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#005EB8]/20 focus:border-[#005EB8]"
              />
            </div>
            <button
              onClick={() => setFilterOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium border border-slate-200 bg-white text-slate-700 rounded-lg hover:bg-slate-50"
            >
              <Filter className="h-4 w-4 text-slate-500" />
              Filter
            </button>
            <button
              onClick={() => setNewAppointmentOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium bg-[#005EB8] text-white rounded-lg hover:bg-[#004b93] shadow-xs"
            >
              <Plus className="h-4 w-4" />
              Book Slot
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1">
        <div className="max-w-7xl mx-auto p-6 space-y-5">
          {/* Calendar Toolbar */}
          <div className="bg-white px-5 py-3.5 rounded-xl border border-slate-200/80 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                onClick={() => navigateDate(-1)}
                className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600"
                aria-label="Previous"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                onClick={() => setSelectedDate(new Date())}
                className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50"
              >
                Today
              </button>
              <button
                onClick={() => navigateDate(1)}
                className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600"
                aria-label="Next"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              <h2 className="text-sm sm:text-base font-semibold text-slate-900 ml-2">
                {formatDate(selectedDate)}
              </h2>
            </div>

            <div className="inline-flex p-1 bg-slate-100 rounded-lg border border-slate-200/70">
              {(["day", "week", "month"] as const).map((mode) => (
                <button
                  key={mode}
                  onClick={() => setViewMode(mode)}
                  className={`px-3.5 py-1.5 rounded-md text-xs font-medium capitalize transition-all ${
                    viewMode === mode
                      ? "bg-white text-[#005EB8] shadow-2xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          {/* Day View */}
          {viewMode === "day" && (
            <div className="bg-white rounded-xl border border-slate-200/80 shadow-2xs overflow-hidden">
              <div className="border-b border-slate-200 px-5 py-3.5 flex items-center justify-between bg-slate-50/60">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-[#005EB8]" />
                  <h3 className="text-sm font-semibold text-slate-900">
                    Daily Clinic Schedule —{" "}
                    {selectedDate.toLocaleDateString("en-GB", { weekday: "long" })}
                  </h3>
                </div>
                <span className="text-xs text-slate-500">08:00 – 17:00 GMT</span>
              </div>

              <div className="divide-y divide-slate-100">
                {timeSlots.map((timeSlot) => {
                  const aptsForSlot = getAppointmentsForTimeSlot(timeSlot);
                  return (
                    <div key={timeSlot} className="flex min-h-[68px]">
                      <div className="w-24 shrink-0 border-r border-slate-100 px-3 py-4 text-center bg-slate-50/40">
                        <span className="text-xs font-mono font-semibold text-slate-600">
                          {timeSlot}
                        </span>
                      </div>
                      <div className="flex-1 p-2.5">
                        {aptsForSlot.length > 0 ? (
                          <div className="flex flex-col gap-2">
                            {aptsForSlot.map((apt) => (
                              <div
                                key={apt.id}
                                onClick={() => setSelectedAppointment(apt)}
                                className={`p-3 rounded-lg cursor-pointer flex items-center justify-between gap-3 hover:shadow-xs transition-all ${typeBorder(
                                  apt.type
                                )}`}
                              >
                                <div className="min-w-0">
                                  <div className="flex items-center gap-2">
                                    <span className="font-semibold text-sm text-slate-900 truncate">
                                      {apt.patientName}
                                    </span>
                                    <span className="text-[11px] font-mono text-slate-500 hidden sm:inline">
                                      {apt.nhsNumber}
                                    </span>
                                  </div>
                                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 mt-0.5">
                                    <span className="inline-flex items-center gap-1">
                                      <Clock className="h-3 w-3" />
                                      {apt.time} – {apt.endTime}
                                    </span>
                                    <span>·</span>
                                    <span className="inline-flex items-center gap-1">
                                      {apt.type === "Virtual Consultation" ? (
                                        <Video className="h-3 w-3 text-teal-600" />
                                      ) : (
                                        <Stethoscope className="h-3 w-3 text-[#005EB8]" />
                                      )}
                                      {apt.type}
                                    </span>
                                    <span className="hidden md:inline text-slate-400">
                                      · {apt.purpose}
                                    </span>
                                  </div>
                                </div>
                                <div className="shrink-0">{statusBadge(apt.status)}</div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="h-full min-h-[44px] flex items-center px-3 text-xs text-slate-400">
                            Available clinic slot
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Week View */}
          {viewMode === "week" && (
            <div className="bg-white rounded-xl border border-slate-200/80 shadow-2xs overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-5 divide-y md:divide-y-0 md:divide-x divide-slate-200">
                {weekDays.map((day, idx) => {
                  const dayAppointments = filteredAppointments.filter(
                    (a) => a.dayOffset === idx % 3
                  );
                  return (
                    <div key={idx} className="min-h-[380px] flex flex-col">
                      <div className="p-3.5 border-b border-slate-200 bg-slate-50/70">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                          {day.toLocaleDateString("en-GB", { weekday: "short" })}
                        </p>
                        <p className="text-sm font-semibold text-slate-900">
                          {day.toLocaleDateString("en-GB", {
                            day: "numeric",
                            month: "short",
                          })}
                        </p>
                      </div>
                      <div className="p-2.5 space-y-2 flex-1">
                        {dayAppointments.map((apt) => (
                          <button
                            key={`${idx}-${apt.id}`}
                            onClick={() => setSelectedAppointment(apt)}
                            className={`w-full text-left p-2.5 rounded-lg text-xs transition-all hover:shadow-xs ${typeBorder(
                              apt.type
                            )}`}
                          >
                            <p className="font-mono font-semibold text-slate-700">
                              {apt.time}
                            </p>
                            <p className="font-semibold text-slate-900 truncate mt-0.5">
                              {apt.patientName}
                            </p>
                            <p className="text-[11px] text-slate-500 truncate">
                              {apt.purpose}
                            </p>
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Month View */}
          {viewMode === "month" && (
            <div className="bg-white rounded-xl border border-slate-200/80 shadow-2xs overflow-hidden">
              <div className="grid grid-cols-7 border-b border-slate-200 bg-slate-50">
                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
                  <div
                    key={d}
                    className="py-2.5 text-center text-[11px] font-semibold uppercase tracking-wider text-slate-500"
                  >
                    {d}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-7 divide-x divide-y divide-slate-100">
                {Array.from({ length: firstDayWeekday }).map((_, i) => (
                  <div key={`empty-${i}`} className="min-h-[96px] bg-slate-50/40" />
                ))}
                {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((dayNum) => {
                  const isSelected = dayNum === selectedDate.getDate();
                  const isWeekend = (firstDayWeekday + dayNum - 1) % 7 >= 5;
                  const sampleCount = isWeekend
                    ? 0
                    : dayNum === selectedDate.getDate()
                      ? filteredAppointments.length
                      : ((dayNum % 4) + 2);

                  return (
                    <button
                      key={dayNum}
                      type="button"
                      onClick={() => {
                        const next = new Date(year, month, dayNum);
                        setSelectedDate(next);
                        setViewMode("day");
                      }}
                      className={`min-h-[96px] p-2.5 text-left flex flex-col justify-between hover:bg-sky-50/50 transition-colors ${
                        isSelected ? "bg-sky-50/80 ring-1 ring-inset ring-[#005EB8]" : ""
                      }`}
                    >
                      <span
                        className={`text-xs font-semibold w-6 h-6 rounded-full flex items-center justify-center ${
                          isSelected
                            ? "bg-[#005EB8] text-white"
                            : "text-slate-700"
                        }`}
                      >
                        {dayNum}
                      </span>
                      {sampleCount > 0 && (
                        <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-sky-50 text-[#005EB8] border border-sky-200 w-fit">
                          {sampleCount} clinics
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Filter Drawer */}
      {filterOpen && (
        <div className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs z-40 flex justify-end">
          <div className="bg-white w-80 shadow-2xl h-full animate-slide-in flex flex-col">
            <div className="p-4 border-b border-slate-200 flex justify-between items-center">
              <h3 className="font-semibold text-slate-900">Filter Diary</h3>
              <button
                onClick={() => setFilterOpen(false)}
                className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="p-5 space-y-5 flex-1">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                  Session Type
                </label>
                <select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className="w-full border border-slate-200 rounded-lg p-2 text-sm"
                >
                  <option value="All">All Types</option>
                  <option value="Consultation">Consultation</option>
                  <option value="Follow-up">Follow-up</option>
                  <option value="Urgent Care">Urgent Care</option>
                  <option value="Virtual Consultation">Virtual Consultation</option>
                  <option value="Administrative">Administrative</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                  Status
                </label>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full border border-slate-200 rounded-lg p-2 text-sm"
                >
                  <option value="All">All Statuses</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="pending">Pending</option>
                  <option value="rescheduled">Rescheduled</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
            </div>
            <div className="p-4 border-t border-slate-200 flex gap-2">
              <button
                onClick={() => {
                  setTypeFilter("All");
                  setStatusFilter("All");
                }}
                className="flex-1 bg-slate-100 text-slate-700 py-2 rounded-lg text-sm font-medium"
              >
                Reset
              </button>
              <button
                onClick={() => setFilterOpen(false)}
                className="flex-1 bg-[#005EB8] text-white py-2 rounded-lg text-sm font-medium"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New Appointment Modal */}
      {newAppointmentOpen && (
        <div className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs z-40 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg animate-fade-in">
            <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center">
              <h3 className="font-semibold text-slate-900">Book Clinic Slot</h3>
              <button
                onClick={() => setNewAppointmentOpen(false)}
                className="p-1 rounded-lg hover:bg-slate-100 text-slate-500"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleCreateAppointment} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Patient Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={newForm.patientName}
                    onChange={(e) =>
                      setNewForm({ ...newForm, patientName: e.target.value })
                    }
                    placeholder="e.g., Oliver Bennett"
                    className="w-full border border-slate-200 rounded-lg p-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    NHS Number
                  </label>
                  <input
                    type="text"
                    value={newForm.nhsNumber}
                    onChange={(e) =>
                      setNewForm({ ...newForm, nhsNumber: e.target.value })
                    }
                    placeholder="485 777 3456"
                    className="w-full border border-slate-200 rounded-lg p-2 text-sm font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Time Slot
                  </label>
                  <select
                    value={newForm.time}
                    onChange={(e) => setNewForm({ ...newForm, time: e.target.value })}
                    className="w-full border border-slate-200 rounded-lg p-2 text-sm"
                  >
                    {timeSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Session Type
                  </label>
                  <select
                    value={newForm.type}
                    onChange={(e) => setNewForm({ ...newForm, type: e.target.value })}
                    className="w-full border border-slate-200 rounded-lg p-2 text-sm"
                  >
                    <option>Consultation</option>
                    <option>Follow-up</option>
                    <option>Urgent Care</option>
                    <option>Virtual Consultation</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Clinical Reason
                </label>
                <input
                  type="text"
                  value={newForm.purpose}
                  onChange={(e) =>
                    setNewForm({ ...newForm, purpose: e.target.value })
                  }
                  placeholder="e.g., Chest pain & ECG review"
                  className="w-full border border-slate-200 rounded-lg p-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Notes
                </label>
                <textarea
                  rows={2}
                  value={newForm.notes}
                  onChange={(e) => setNewForm({ ...newForm, notes: e.target.value })}
                  placeholder="Preparation or triage notes..."
                  className="w-full border border-slate-200 rounded-lg p-2 text-sm"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setNewAppointmentOpen(false)}
                  className="px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#005EB8] text-white rounded-lg text-sm font-medium hover:bg-[#004b93]"
                >
                  Confirm Booking
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Appointment Details Modal */}
      {selectedAppointment && (
        <div className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs z-40 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg animate-fade-in overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center">
              <h3 className="font-semibold text-slate-900">Appointment Summary</h3>
              <button
                onClick={() => setSelectedAppointment(null)}
                className="p-1 rounded-lg hover:bg-slate-100 text-slate-500"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="p-6 space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 bg-sky-50 border border-sky-200 rounded-full flex items-center justify-center text-[#005EB8] font-semibold text-sm">
                  {selectedAppointment.patientName.charAt(0)}
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-slate-900">
                    {selectedAppointment.patientName}
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {selectedAppointment.time} – {selectedAppointment.endTime} ·{" "}
                    {selectedAppointment.type} · NHS {selectedAppointment.nhsNumber}
                  </p>
                </div>
                {statusBadge(selectedAppointment.status)}
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm bg-slate-50 p-4 rounded-xl border border-slate-200/70">
                <div>
                  <p className="text-xs text-slate-500">Clinical Purpose</p>
                  <p className="font-medium text-slate-900 mt-0.5">
                    {selectedAppointment.purpose}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Funding / Scheme</p>
                  <p className="font-medium text-slate-900 mt-0.5">
                    {selectedAppointment.funding}
                  </p>
                </div>
                <div className="col-span-2">
                  <p className="text-xs text-slate-500">Triage Notes</p>
                  <p className="text-slate-700 mt-0.5">
                    {selectedAppointment.notes || "No additional notes"}
                  </p>
                </div>
              </div>

              {selectedAppointment.status === "confirmed" && (
                <div className="bg-sky-50 border border-sky-200 p-3.5 rounded-xl flex items-start gap-2.5 text-xs">
                  <AlertCircle className="h-4 w-4 text-[#005EB8] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#005EB8]">Ready for Consultation</p>
                    <p className="text-slate-600 mt-0.5">
                      Patient checked in at reception desk.
                    </p>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => handleStatusChange(selectedAppointment.id, "confirmed")}
                  className="col-span-2 py-2.5 bg-[#005EB8] text-white rounded-lg hover:bg-[#004b93] text-sm font-medium flex items-center justify-center gap-1.5"
                >
                  <Check className="h-4 w-4" />
                  Confirm / Begin Consultation
                </button>
                <button
                  onClick={() =>
                    handleStatusChange(selectedAppointment.id, "rescheduled")
                  }
                  className="py-2 border border-slate-200 rounded-lg text-xs font-medium text-slate-700 hover:bg-slate-50"
                >
                  Mark Rescheduled
                </button>
                <button
                  onClick={() => handleStatusChange(selectedAppointment.id, "cancelled")}
                  className="py-2 border border-rose-200 rounded-lg text-xs font-medium text-rose-600 hover:bg-rose-50"
                >
                  Cancel Slot
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AppointmentPage;
