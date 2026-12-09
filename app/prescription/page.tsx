"use client";

import React, { useState } from "react";
import {
  ArrowLeft,
  Search,
  Plus,
  Pill,
  Check,
  X,
  Printer,
  ShieldCheck,
  Building2,
} from "lucide-react";

interface Prescription {
  id: string;
  patientName: string;
  nhsNumber: string;
  medication: string;
  dosage: string;
  frequency: string;
  duration: string;
  status: "Active" | "Completed" | "Expired";
  prescribedDate: string;
  expiryDate: string;
  instructions: string;
  prescribedBy: string;
  refills: number;
  refillsRemaining: number;
  pharmacy: string;
}

const initialPrescriptions: {
  current: Prescription[];
  past: Prescription[];
} = {
  current: [
    {
      id: "FP10-88412",
      patientName: "Vibha Jayarajan",
      nhsNumber: "943 476 5919",
      medication: "Amoxicillin 500mg Capsules",
      dosage: "500mg",
      frequency: "Three times daily",
      duration: "7 days",
      status: "Active",
      prescribedDate: "2025-03-18",
      expiryDate: "2025-06-18",
      instructions: "Complete the full 7-day course. May be taken with or after food.",
      prescribedBy: "Dr. Emma Chen",
      refills: 2,
      refillsRemaining: 2,
      pharmacy: "Boots Pharmacy, Kensington",
    },
    {
      id: "FP10-88409",
      patientName: "Abdul-Nishan",
      nhsNumber: "485 777 3456",
      medication: "Ramipril 10mg Capsules",
      dosage: "10mg",
      frequency: "Once daily",
      duration: "28 days",
      status: "Active",
      prescribedDate: "2025-03-15",
      expiryDate: "2026-03-15",
      instructions: "Take in the morning. Monitor blood pressure weekly.",
      prescribedBy: "Dr. James Reid",
      refills: 12,
      refillsRemaining: 11,
      pharmacy: "LloydsDirect EPS",
    },
    {
      id: "FP10-88394",
      patientName: "Abayomi Johnson",
      nhsNumber: "731 288 4021",
      medication: "Atorvastatin 20mg Tablets",
      dosage: "20mg",
      frequency: "Once daily at night",
      duration: "28 days",
      status: "Active",
      prescribedDate: "2025-03-05",
      expiryDate: "2026-03-05",
      instructions: "Take at night. Avoid excessive grapefruit juice.",
      prescribedBy: "Dr. James Reid",
      refills: 12,
      refillsRemaining: 11,
      pharmacy: "Day Lewis Pharmacy, Marylebone",
    },
  ],
  past: [
    {
      id: "FP10-87920",
      patientName: "Vibha Jayarajan",
      nhsNumber: "943 476 5919",
      medication: "Cetirizine 10mg Tablets",
      dosage: "10mg",
      frequency: "Once daily",
      duration: "14 days",
      status: "Completed",
      prescribedDate: "2025-02-10",
      expiryDate: "2025-05-10",
      instructions: "Take once daily for seasonal allergic rhinitis.",
      prescribedBy: "Dr. Emma Chen",
      refills: 0,
      refillsRemaining: 0,
      pharmacy: "Boots Pharmacy, Kensington",
    },
    {
      id: "FP10-87615",
      patientName: "Rebecca Gifts",
      nhsNumber: "529 143 8870",
      medication: "Sumatriptan 50mg Tablets",
      dosage: "50mg",
      frequency: "PRN at migraine onset",
      duration: "30 days",
      status: "Expired",
      prescribedDate: "2024-12-15",
      expiryDate: "2025-03-15",
      instructions:
        "Take one 50mg tablet at first sign of migraine. Do not exceed 200mg in 24 hours.",
      prescribedBy: "Dr. James Reid",
      refills: 2,
      refillsRemaining: 1,
      pharmacy: "Chelsea Pharmacy",
    },
  ],
};

const PrescriptionPage = () => {
  const [prescriptions, setPrescriptions] = useState(initialPrescriptions);
  const [activeTab, setActiveTab] = useState<"current" | "past">("current");
  const [selectedPrescription, setSelectedPrescription] =
    useState<Prescription | null>(null);
  const [showNewPrescription, setShowNewPrescription] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const [newForm, setNewForm] = useState({
    patientName: "",
    nhsNumber: "",
    medication: "",
    dosage: "",
    frequency: "Once daily",
    durationValue: "28",
    durationUnit: "days",
    startDate: "2025-03-21",
    refills: "3",
    pharmacy: "Boots Pharmacy, Kensington",
    instructions: "",
  });

  const formatDate = (dateString: string) =>
    new Date(dateString).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  const filteredPrescriptions = {
    current: prescriptions.current.filter(
      (p) =>
        p.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.medication.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.nhsNumber.includes(searchQuery)
    ),
    past: prescriptions.past.filter(
      (p) =>
        p.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.medication.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.nhsNumber.includes(searchQuery)
    ),
  };

  const handleSavePrescription = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newForm.patientName.trim() || !newForm.medication.trim()) return;

    const start = new Date(newForm.startDate || "2025-03-21");
    const expiry = new Date(start);
    expiry.setMonth(expiry.getMonth() + 6);

    const created: Prescription = {
      id: `FP10-${Math.floor(10000 + Math.random() * 90000)}`,
      patientName: newForm.patientName.trim(),
      nhsNumber: newForm.nhsNumber.trim() || "490 312 7741",
      medication: newForm.medication.trim(),
      dosage: newForm.dosage.trim() || "As directed",
      frequency: newForm.frequency,
      duration: `${newForm.durationValue} ${newForm.durationUnit}`,
      status: "Active",
      prescribedDate: start.toISOString().slice(0, 10),
      expiryDate: expiry.toISOString().slice(0, 10),
      instructions:
        newForm.instructions.trim() || "Take as directed by clinician.",
      prescribedBy: "Dr. James Reid",
      refills: Number(newForm.refills) || 0,
      refillsRemaining: Number(newForm.refills) || 0,
      pharmacy: newForm.pharmacy,
    };

    setPrescriptions((prev) => ({
      ...prev,
      current: [created, ...prev.current],
    }));
    setShowNewPrescription(false);
    setActiveTab("current");
    setSelectedPrescription(created);
  };

  const handleRenew = (rx: Prescription) => {
    const updated: Prescription = {
      ...rx,
      refills: rx.refills + 1,
      refillsRemaining: rx.refillsRemaining + 1,
      prescribedDate: new Date().toISOString().slice(0, 10),
    };
    setPrescriptions((prev) => ({
      ...prev,
      current: prev.current.map((p) => (p.id === rx.id ? updated : p)),
    }));
    setSelectedPrescription(updated);
  };

  const handleCancelRx = (rx: Prescription) => {
    const cancelled: Prescription = { ...rx, status: "Expired" };
    setPrescriptions((prev) => ({
      current: prev.current.filter((p) => p.id !== rx.id),
      past: [cancelled, ...prev.past],
    }));
    setSelectedPrescription(cancelled);
  };

  const statusPill = (status: Prescription["status"]) => {
    if (status === "Active") {
      return (
        <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
          Active EPS
        </span>
      );
    }
    if (status === "Expired") {
      return (
        <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-rose-50 text-rose-700 border border-rose-200">
          Expired
        </span>
      );
    }
    return (
      <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200">
        Completed
      </span>
    );
  };

  return (
    <div className="flex flex-col min-h-full bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200/80 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {(selectedPrescription || showNewPrescription) && (
              <button
                onClick={() => {
                  setSelectedPrescription(null);
                  setShowNewPrescription(false);
                }}
                className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            )}
            <div>
              <h1 className="text-xl font-semibold tracking-tight text-slate-900">
                Electronic Prescribing (EPS / FP10)
              </h1>
              <p className="text-xs text-slate-500 mt-0.5">
                NHS Electronic Prescription Service &amp; Private Prescribing
              </p>
            </div>
          </div>

          <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-full">
            <ShieldCheck className="h-3.5 w-3.5" />
            Smartcard Authenticated
          </span>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1">
        <div className="max-w-7xl mx-auto p-6">
          {selectedPrescription ? (
            <div className="space-y-6">
              <div className="bg-white rounded-xl border border-slate-200/80 shadow-2xs p-6 space-y-6">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-5">
                  <div>
                    <span className="text-xs font-mono text-[#005EB8] font-semibold">
                      {selectedPrescription.id}
                    </span>
                    <h2 className="text-xl font-semibold text-slate-900 mt-1">
                      {selectedPrescription.medication}
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Prescribed by {selectedPrescription.prescribedBy}
                    </p>
                  </div>
                  {statusPill(selectedPrescription.status)}
                </div>

                {/* Patient Strip */}
                <div className="flex items-center gap-4 p-4 bg-slate-50 border border-slate-200/70 rounded-xl">
                  <div className="h-11 w-11 rounded-full bg-sky-50 border border-sky-200 flex items-center justify-center text-[#005EB8] font-semibold text-sm shrink-0">
                    {selectedPrescription.patientName
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900">
                      {selectedPrescription.patientName}
                    </h3>
                    <p className="text-xs text-slate-500 font-mono mt-0.5">
                      NHS No: {selectedPrescription.nhsNumber}
                    </p>
                  </div>
                  <div className="ml-auto hidden sm:flex items-center gap-1.5 text-xs text-slate-600">
                    <Building2 className="h-4 w-4 text-slate-400" />
                    {selectedPrescription.pharmacy}
                  </div>
                </div>

                {/* Medication Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      BNF Regimen
                    </h3>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div className="p-3 bg-slate-50 rounded-lg border border-slate-200/60">
                        <p className="text-xs text-slate-500">Dose</p>
                        <p className="font-semibold text-slate-900 mt-0.5">
                          {selectedPrescription.dosage}
                        </p>
                      </div>
                      <div className="p-3 bg-slate-50 rounded-lg border border-slate-200/60">
                        <p className="text-xs text-slate-500">Frequency</p>
                        <p className="font-semibold text-slate-900 mt-0.5">
                          {selectedPrescription.frequency}
                        </p>
                      </div>
                      <div className="p-3 bg-slate-50 rounded-lg border border-slate-200/60">
                        <p className="text-xs text-slate-500">Supply Duration</p>
                        <p className="font-semibold text-slate-900 mt-0.5">
                          {selectedPrescription.duration}
                        </p>
                      </div>
                      <div className="p-3 bg-slate-50 rounded-lg border border-slate-200/60">
                        <p className="text-xs text-slate-500">Repeats Remaining</p>
                        <p className="font-semibold text-slate-900 mt-0.5">
                          {selectedPrescription.refillsRemaining} /{" "}
                          {selectedPrescription.refills}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Dispensing Dates &amp; Pharmacy
                    </h3>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div className="p-3 bg-slate-50 rounded-lg border border-slate-200/60">
                        <p className="text-xs text-slate-500">Issue Date</p>
                        <p className="font-semibold text-slate-900 mt-0.5">
                          {formatDate(selectedPrescription.prescribedDate)}
                        </p>
                      </div>
                      <div className="p-3 bg-slate-50 rounded-lg border border-slate-200/60">
                        <p className="text-xs text-slate-500">Valid Until</p>
                        <p className="font-semibold text-slate-900 mt-0.5">
                          {formatDate(selectedPrescription.expiryDate)}
                        </p>
                      </div>
                      <div className="col-span-2 p-3 bg-slate-50 rounded-lg border border-slate-200/60">
                        <p className="text-xs text-slate-500">Nominated Pharmacy</p>
                        <p className="font-semibold text-slate-900 mt-0.5">
                          {selectedPrescription.pharmacy}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Instructions */}
                <div className="p-4 bg-amber-50/70 border border-amber-200 rounded-xl">
                  <p className="text-xs font-semibold uppercase tracking-wider text-amber-800 mb-1">
                    Patient Counselling &amp; Label Instructions
                  </p>
                  <p className="text-sm text-amber-950">
                    {selectedPrescription.instructions}
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="bg-white rounded-xl border border-slate-200/80 shadow-2xs p-5 flex flex-wrap gap-3">
                <button
                  onClick={() => handleRenew(selectedPrescription)}
                  disabled={selectedPrescription.status !== "Active"}
                  className="flex-1 min-w-[160px] px-4 py-2.5 bg-[#005EB8] text-white rounded-lg hover:bg-[#004b93] disabled:opacity-40 text-sm font-medium flex items-center justify-center gap-2"
                >
                  <Pill className="h-4 w-4" />
                  Issue Repeat (+1)
                </button>
                <button
                  onClick={() => window.print()}
                  className="flex-1 min-w-[160px] px-4 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 text-sm font-medium flex items-center justify-center gap-2"
                >
                  <Printer className="h-4 w-4" />
                  Print FP10 Token
                </button>
                <button
                  onClick={() => handleCancelRx(selectedPrescription)}
                  disabled={selectedPrescription.status !== "Active"}
                  className="flex-1 min-w-[160px] px-4 py-2.5 bg-white border border-rose-200 text-rose-600 rounded-lg hover:bg-rose-50 disabled:opacity-40 text-sm font-medium flex items-center justify-center gap-2"
                >
                  <X className="h-4 w-4" />
                  Cancel EPS Token
                </button>
              </div>
            </div>
          ) : showNewPrescription ? (
            <form
              onSubmit={handleSavePrescription}
              className="bg-white rounded-xl border border-slate-200/80 shadow-2xs p-6 space-y-6"
            >
              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  Issue New FP10 Prescription
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Transmits electronically to the patient&apos;s nominated UK pharmacy
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Patient Full Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={newForm.patientName}
                    onChange={(e) =>
                      setNewForm({ ...newForm, patientName: e.target.value })
                    }
                    placeholder="e.g., Vibha Jayarajan"
                    className="w-full border border-slate-200 rounded-lg p-2.5 text-sm"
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
                    placeholder="e.g., 943 476 5919"
                    className="w-full border border-slate-200 rounded-lg p-2.5 text-sm font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Medication &amp; Formulation *
                  </label>
                  <input
                    required
                    type="text"
                    value={newForm.medication}
                    onChange={(e) =>
                      setNewForm({ ...newForm, medication: e.target.value })
                    }
                    placeholder="e.g., Omeprazole 20mg Gastro-resistant Capsules"
                    className="w-full border border-slate-200 rounded-lg p-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Dosage
                  </label>
                  <input
                    type="text"
                    value={newForm.dosage}
                    onChange={(e) =>
                      setNewForm({ ...newForm, dosage: e.target.value })
                    }
                    placeholder="e.g., 20mg"
                    className="w-full border border-slate-200 rounded-lg p-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Frequency
                  </label>
                  <select
                    value={newForm.frequency}
                    onChange={(e) =>
                      setNewForm({ ...newForm, frequency: e.target.value })
                    }
                    className="w-full border border-slate-200 rounded-lg p-2.5 text-sm"
                  >
                    <option>Once daily</option>
                    <option>Twice daily</option>
                    <option>Three times daily</option>
                    <option>Four times daily</option>
                    <option>PRN (as required)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Supply Duration
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={newForm.durationValue}
                      onChange={(e) =>
                        setNewForm({ ...newForm, durationValue: e.target.value })
                      }
                      className="w-1/3 border border-slate-200 rounded-lg p-2.5 text-sm"
                    />
                    <select
                      value={newForm.durationUnit}
                      onChange={(e) =>
                        setNewForm({ ...newForm, durationUnit: e.target.value })
                      }
                      className="w-2/3 border border-slate-200 rounded-lg p-2.5 text-sm"
                    >
                      <option value="days">Days</option>
                      <option value="weeks">Weeks</option>
                      <option value="months">Months</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Repeat Issues Authorised
                  </label>
                  <input
                    type="number"
                    value={newForm.refills}
                    onChange={(e) =>
                      setNewForm({ ...newForm, refills: e.target.value })
                    }
                    className="w-full border border-slate-200 rounded-lg p-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Nominated Pharmacy
                  </label>
                  <select
                    value={newForm.pharmacy}
                    onChange={(e) =>
                      setNewForm({ ...newForm, pharmacy: e.target.value })
                    }
                    className="w-full border border-slate-200 rounded-lg p-2.5 text-sm"
                  >
                    <option>Boots Pharmacy, Kensington</option>
                    <option>LloydsDirect EPS</option>
                    <option>Day Lewis Pharmacy, Marylebone</option>
                    <option>Superdrug Pharmacy, Oxford Street</option>
                    <option>Other (patient&apos;s nominated dispenser)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Clinical Instructions
                </label>
                <textarea
                  rows={3}
                  value={newForm.instructions}
                  onChange={(e) =>
                    setNewForm({ ...newForm, instructions: e.target.value })
                  }
                  placeholder="Enter label directions and patient counselling notes..."
                  className="w-full border border-slate-200 rounded-lg p-3 text-sm"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowNewPrescription(false)}
                  className="px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#005EB8] text-white rounded-lg text-sm font-medium hover:bg-[#004b93] flex items-center gap-2"
                >
                  <Check className="h-4 w-4" />
                  Sign &amp; Transmit EPS
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-5">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="inline-flex p-1 bg-slate-200/70 rounded-lg">
                  <button
                    onClick={() => setActiveTab("current")}
                    className={`px-4 py-1.5 rounded-md text-xs font-medium transition-all ${
                      activeTab === "current"
                        ? "bg-white text-[#005EB8] shadow-2xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    Active Prescriptions ({prescriptions.current.length})
                  </button>
                  <button
                    onClick={() => setActiveTab("past")}
                    className={`px-4 py-1.5 rounded-md text-xs font-medium transition-all ${
                      activeTab === "past"
                        ? "bg-white text-[#005EB8] shadow-2xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    Past &amp; Expired ({prescriptions.past.length})
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="relative flex-1 sm:w-64">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Search patient, drug, NHS no..."
                      className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#005EB8]/20 focus:border-[#005EB8]"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <button
                    onClick={() => setShowNewPrescription(true)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#005EB8] text-white text-sm font-medium rounded-lg hover:bg-[#004b93] shadow-xs"
                  >
                    <Plus className="h-4 w-4" />
                    New Prescription
                  </button>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-slate-200/80 shadow-2xs overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-slate-200">
                    <thead className="bg-slate-50/80">
                      <tr>
                        <th className="px-6 py-3.5 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                          Patient
                        </th>
                        <th className="px-6 py-3.5 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                          Medication &amp; Regimen
                        </th>
                        <th className="px-6 py-3.5 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                          Issued
                        </th>
                        <th className="px-6 py-3.5 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-3.5 text-right text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                          EPS Token
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 bg-white">
                      {filteredPrescriptions[activeTab].length > 0 ? (
                        filteredPrescriptions[activeTab].map((prescription) => (
                          <tr
                            key={prescription.id}
                            className="hover:bg-sky-50/50 cursor-pointer transition-colors"
                            onClick={() => setSelectedPrescription(prescription)}
                          >
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center gap-3">
                                <div className="h-9 w-9 rounded-full bg-sky-50 border border-sky-200 flex items-center justify-center text-[#005EB8] font-semibold text-xs">
                                  {prescription.patientName
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")}
                                </div>
                                <div>
                                  <div className="text-sm font-semibold text-slate-900">
                                    {prescription.patientName}
                                  </div>
                                  <div className="text-xs font-mono text-slate-500">
                                    NHS {prescription.nhsNumber}
                                  </div>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm font-medium text-slate-900">
                                {prescription.medication}
                              </div>
                              <div className="text-xs text-slate-500">
                                {prescription.dosage} · {prescription.frequency}
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm text-slate-800">
                                {formatDate(prescription.prescribedDate)}
                              </div>
                              <div className="text-xs text-slate-500">
                                {prescription.prescribedBy}
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              {statusPill(prescription.status)}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-right">
                              <button
                                className="px-3 py-1.5 rounded-lg text-xs font-medium text-[#005EB8] bg-sky-50 hover:bg-sky-100"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedPrescription(prescription);
                                }}
                              >
                                Inspect
                              </button>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td
                            colSpan={5}
                            className="px-6 py-12 text-center text-sm text-slate-500"
                          >
                            {searchQuery
                              ? `No prescriptions matching "${searchQuery}"`
                              : `No ${activeTab} prescriptions found`}
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PrescriptionPage;
