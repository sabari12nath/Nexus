"use client";

import React, { useState } from "react";
import {
  Search,
  Filter,
  Plus,
  User,
  Phone,
  Mail,
  Calendar,
  Clock,
  FileText,
  Activity,
  Heart,
  ArrowLeft,
  Pill,
  AlertCircle,
  X,
  Download,
  ShieldAlert,
  CheckCircle2,
  MapPin,
} from "lucide-react";

interface Patient {
  id: number;
  nhsNumber: string;
  name: string;
  age: number;
  gender: string;
  phone: string;
  email: string;
  address: string;
  gpPractice: string;
  lastVisit: string;
  nextAppointment: string;
  bloodType: string;
  status: string;
  conditions: string[];
  allergies: string[];
  medications: { name: string; dosage: string; prescribed: string }[];
  visits: { date: string; reason: string; doctor: string }[];
  vitals: {
    height: string;
    weight: string;
    bmi: string;
    bp: string;
    heartRate: string;
    temperature: string;
  };
  notes: { date: string; content: string; author: string }[];
  documents: {
    id: number;
    name: string;
    date: string;
    type: string;
    size: string;
  }[];
}

const initialPatients: Patient[] = [
  {
    id: 1,
    nhsNumber: "943 476 5919",
    name: "Vibha Jayarajan",
    age: 34,
    gender: "Female",
    phone: "+44 7700 900142",
    email: "vibha.jayarajan@nhs.net",
    address: "42 Kensington Park Road, London W11 3BU",
    gpPractice: "Notting Hill Medical Centre",
    lastVisit: "21 March 2025",
    nextAppointment: "15 April 2025",
    bloodType: "O+",
    status: "Active",
    conditions: ["Mild Asthma"],
    allergies: ["Penicillin", "Shellfish"],
    medications: [
      {
        name: "Salbutamol 100mcg Inhaler",
        dosage: "2 puffs PRN for wheeze",
        prescribed: "10 Jan 2025",
      },
      {
        name: "Loratadine 10mg Tablets",
        dosage: "10mg once daily (hay fever)",
        prescribed: "10 Dec 2024",
      },
    ],
    visits: [
      {
        date: "21 March 2025",
        reason: "Annual respiratory review",
        doctor: "Dr. James Reid",
      },
      {
        date: "15 February 2025",
        reason: "Peak flow & asthma check",
        doctor: "Dr. Emma Chen",
      },
      {
        date: "10 December 2024",
        reason: "Seasonal influenza",
        doctor: "Dr. James Wilson",
      },
    ],
    vitals: {
      height: "168 cm",
      weight: "65 kg",
      bmi: "23.0",
      bp: "120/80 mmHg",
      heartRate: "72 bpm",
      temperature: "36.6 °C",
    },
    notes: [
      {
        date: "21 March 2025",
        content:
          "Patient reports mild wheezing during morning exercise. Advised to use Salbutamol 15 minutes prior to exertion. Spacer technique reviewed.",
        author: "Dr. James Reid",
      },
      {
        date: "15 February 2025",
        content:
          "Spirometry within normal limits (FEV1 94% predicted). Continue current maintenance plan.",
        author: "Dr. Emma Chen",
      },
    ],
    documents: [
      {
        id: 1,
        name: "FBC & IgE Pathology Report",
        date: "15 March 2025",
        type: "Lab Report",
        size: "2.4 MB",
      },
      {
        id: 2,
        name: "Chest Radiograph (PA)",
        date: "15 February 2025",
        type: "Imaging",
        size: "8.7 MB",
      },
      {
        id: 3,
        name: "NHS Summary Care Record",
        date: "20 January 2025",
        type: "Document",
        size: "1.2 MB",
      },
    ],
  },
  {
    id: 2,
    nhsNumber: "485 777 3456",
    name: "Abdul-Nishan",
    age: 45,
    gender: "Male",
    phone: "+44 7700 900389",
    email: "abdul.nishan@example.co.uk",
    address: "78 Bishopsgate Avenue, London EC2N 4AH",
    gpPractice: "City & Hackney Surgery",
    lastVisit: "12 March 2025",
    nextAppointment: "26 March 2025",
    bloodType: "A+",
    status: "Active",
    conditions: ["Hypertension", "Type 2 Diabetes"],
    allergies: ["Sulfonamides"],
    medications: [
      {
        name: "Metformin 500mg Tablets",
        dosage: "500mg twice daily with meals",
        prescribed: "15 Feb 2025",
      },
      {
        name: "Ramipril 10mg Capsules",
        dosage: "10mg once daily",
        prescribed: "15 Feb 2025",
      },
    ],
    visits: [
      {
        date: "12 March 2025",
        reason: "Diabetes & HbA1c review",
        doctor: "Dr. James Reid",
      },
      {
        date: "15 February 2025",
        reason: "Antihypertensive titration",
        doctor: "Dr. James Reid",
      },
      {
        date: "20 January 2025",
        reason: "Annual NHS health check",
        doctor: "Dr. Emma Chen",
      },
    ],
    vitals: {
      height: "175 cm",
      weight: "82 kg",
      bmi: "26.8",
      bp: "135/85 mmHg",
      heartRate: "78 bpm",
      temperature: "36.5 °C",
    },
    notes: [
      {
        date: "12 March 2025",
        content:
          "HbA1c improved to 51 mmol/mol. Home BP readings averaging 132/82 mmHg. Continue Ramipril and Metformin.",
        author: "Dr. James Reid",
      },
    ],
    documents: [
      {
        id: 1,
        name: "NICE Diabetes Care Plan",
        date: "12 March 2025",
        type: "Document",
        size: "1.8 MB",
      },
      {
        id: 2,
        name: "HbA1c & Renal Profile",
        date: "12 March 2025",
        type: "Lab Report",
        size: "1.1 MB",
      },
      {
        id: 3,
        name: "12-Lead ECG Tracing",
        date: "20 January 2025",
        type: "Imaging",
        size: "3.5 MB",
      },
    ],
  },
  {
    id: 3,
    nhsNumber: "612 904 1182",
    name: "Adamu Bello",
    age: 29,
    gender: "Male",
    phone: "+44 7700 900712",
    email: "adamu.bello@example.co.uk",
    address: "15 Thameside Walk, Richmond TW9 1PX",
    gpPractice: "Richmond Green Practice",
    lastVisit: "18 March 2025",
    nextAppointment: "02 April 2025",
    bloodType: "B-",
    status: "Active",
    conditions: ["Generalised Anxiety"],
    allergies: ["Latex"],
    medications: [
      {
        name: "Sertraline 50mg Tablets",
        dosage: "50mg once daily in the morning",
        prescribed: "18 Mar 2025",
      },
    ],
    visits: [
      {
        date: "18 March 2025",
        reason: "SSRI follow-up & GAD-7",
        doctor: "Dr. James Reid",
      },
      {
        date: "25 February 2025",
        reason: "Initial mental health consultation",
        doctor: "Dr. Sarah Johnson",
      },
    ],
    vitals: {
      height: "180 cm",
      weight: "75 kg",
      bmi: "23.1",
      bp: "118/75 mmHg",
      heartRate: "68 bpm",
      temperature: "36.7 °C",
    },
    notes: [
      {
        date: "18 March 2025",
        content:
          "Patient reports improved sleep and GAD-7 score reduced from 14 to 8. Tolerating Sertraline well without GI side effects.",
        author: "Dr. James Reid",
      },
    ],
    documents: [
      {
        id: 1,
        name: "Talking Therapies Referral",
        date: "25 February 2025",
        type: "Document",
        size: "1.6 MB",
      },
    ],
  },
  {
    id: 4,
    nhsNumber: "731 288 4021",
    name: "Abayomi Johnson",
    age: 52,
    gender: "Male",
    phone: "+44 7700 900523",
    email: "a.johnson@example.co.uk",
    address: "203 Marylebone High Street, London W1U 4QU",
    gpPractice: "Marylebone Health Clinic",
    lastVisit: "05 March 2025",
    nextAppointment: "22 March 2025",
    bloodType: "AB+",
    status: "Active",
    conditions: ["Osteoarthritis", "Hypercholesterolaemia"],
    allergies: ["Aspirin"],
    medications: [
      {
        name: "Atorvastatin 20mg Tablets",
        dosage: "20mg once daily at night",
        prescribed: "05 Mar 2025",
      },
      {
        name: "Ibuprofen 400mg Gel / Tablets",
        dosage: "400mg PRN with food",
        prescribed: "05 Mar 2025",
      },
    ],
    visits: [
      {
        date: "05 March 2025",
        reason: "Bilateral knee pain",
        doctor: "Dr. James Reid",
      },
      {
        date: "15 January 2025",
        reason: "Lipid profile & QRISK3",
        doctor: "Dr. James Wilson",
      },
    ],
    vitals: {
      height: "178 cm",
      weight: "88 kg",
      bmi: "27.8",
      bp: "132/82 mmHg",
      heartRate: "74 bpm",
      temperature: "36.4 °C",
    },
    notes: [
      {
        date: "05 March 2025",
        content:
          "Increasing medial knee stiffness. Referred to NHS musculoskeletal physiotherapy and advised weight-bearing strengthening.",
        author: "Dr. James Reid",
      },
    ],
    documents: [
      {
        id: 1,
        name: "Fasting Lipid Panel",
        date: "15 January 2025",
        type: "Lab Report",
        size: "1.5 MB",
      },
      {
        id: 2,
        name: "Right & Left Knee Radiograph",
        date: "05 March 2025",
        type: "Imaging",
        size: "7.2 MB",
      },
    ],
  },
  {
    id: 5,
    nhsNumber: "529 143 8870",
    name: "Rebecca Gifts",
    age: 38,
    gender: "Female",
    phone: "+44 7700 900891",
    email: "rebecca.gifts@example.co.uk",
    address: "55 Sloane Square, Chelsea, London SW1W 8AX",
    gpPractice: "Chelsea & Belgravia Surgery",
    lastVisit: "15 March 2025",
    nextAppointment: "29 March 2025",
    bloodType: "O-",
    status: "Active",
    conditions: ["Chronic Migraine"],
    allergies: [],
    medications: [
      {
        name: "Sumatriptan 50mg Tablets",
        dosage: "50mg at migraine onset (max 200mg/24h)",
        prescribed: "15 Mar 2025",
      },
    ],
    visits: [
      {
        date: "15 March 2025",
        reason: "Migraine prophylaxis review",
        doctor: "Dr. James Reid",
      },
      {
        date: "02 February 2025",
        reason: "Neurology assessment",
        doctor: "Dr. James Reid",
      },
    ],
    vitals: {
      height: "165 cm",
      weight: "62 kg",
      bmi: "22.8",
      bp: "110/70 mmHg",
      heartRate: "65 bpm",
      temperature: "36.5 °C",
    },
    notes: [
      {
        date: "15 March 2025",
        content:
          "Migraine frequency reduced from 6 to 2 episodes per month. Continue Sumatriptan and headache diary.",
        author: "Dr. James Reid",
      },
    ],
    documents: [
      {
        id: 1,
        name: "Neurology Clinic Letter",
        date: "02 February 2025",
        type: "Document",
        size: "2.1 MB",
      },
      {
        id: 2,
        name: "Headache Symptom Diary",
        date: "15 March 2025",
        type: "Document",
        size: "0.8 MB",
      },
    ],
  },
  {
    id: 6,
    nhsNumber: "814 602 9344",
    name: "Michael Chen",
    age: 41,
    gender: "Male",
    phone: "+44 7700 900655",
    email: "michael.chen@example.co.uk",
    address: "112 Deansgate, Manchester M3 2BQ",
    gpPractice: "Deansgate Medical Practice",
    lastVisit: "10 March 2025",
    nextAppointment: "10 April 2025",
    bloodType: "A-",
    status: "Active",
    conditions: ["Lumbar Sciatica", "Insomnia"],
    allergies: ["Peanuts"],
    medications: [
      {
        name: "Naproxen 250mg Tablets",
        dosage: "250mg twice daily with food",
        prescribed: "10 Mar 2025",
      },
      {
        name: "Melatonin 2mg MR Tablets",
        dosage: "2mg 1-2 hours before bedtime",
        prescribed: "10 Mar 2025",
      },
    ],
    visits: [
      {
        date: "10 March 2025",
        reason: "Sleep & lumbar MRI follow-up",
        doctor: "Dr. James Reid",
      },
      {
        date: "25 January 2025",
        reason: "Lumbar spine assessment",
        doctor: "Dr. Emma Chen",
      },
    ],
    vitals: {
      height: "175 cm",
      weight: "70 kg",
      bmi: "22.9",
      bp: "125/78 mmHg",
      heartRate: "70 bpm",
      temperature: "36.6 °C",
    },
    notes: [
      {
        date: "10 March 2025",
        content:
          "Sleep onset improved with modified-release Melatonin. Lumbar radicular pain easing with core physiotherapy.",
        author: "Dr. James Reid",
      },
    ],
    documents: [
      {
        id: 1,
        name: "Lumbar Spine MRI Report",
        date: "25 January 2025",
        type: "Imaging",
        size: "12.6 MB",
      },
      {
        id: 2,
        name: "Sleep Clinic Evaluation",
        date: "10 March 2025",
        type: "Document",
        size: "1.4 MB",
      },
    ],
  },
];

const PatientsPage = () => {
  const [patients, setPatients] = useState<Patient[]>(initialPatients);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);
  const [genderFilter, setGenderFilter] = useState<string>("All");
  const [conditionFilter, setConditionFilter] = useState<string>("All");
  const [docCategoryFilter, setDocCategoryFilter] = useState<string>("All");
  const [activeTab, setActiveTab] = useState("overview");

  const [showAddPatientModal, setShowAddPatientModal] = useState(false);
  const [showAddNoteModal, setShowAddNoteModal] = useState(false);
  const [showAddMedicationModal, setShowAddMedicationModal] = useState(false);
  const [showScheduleModal, setShowScheduleModal] = useState(false);

  const [newNoteText, setNewNoteText] = useState("");
  const [newMedicationName, setNewMedicationName] = useState("");
  const [newMedicationDosage, setNewMedicationDosage] = useState("");
  const [scheduleDate, setScheduleDate] = useState("2025-04-08");
  const [scheduleTime, setScheduleTime] = useState("10:00 AM");
  const [schedulePurpose, setSchedulePurpose] = useState("Follow-up Consultation");

  const [newPatientForm, setNewPatientForm] = useState({
    name: "",
    nhsNumber: "",
    age: "",
    gender: "Female",
    phone: "",
    email: "",
    address: "",
    bloodType: "O+",
    condition: "",
    allergy: "",
  });

  const filteredPatients = patients.filter((patient) => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      patient.name.toLowerCase().includes(q) ||
      patient.email.toLowerCase().includes(q) ||
      patient.nhsNumber.toLowerCase().includes(q) ||
      patient.conditions.some((c) => c.toLowerCase().includes(q));

    const matchesGender =
      genderFilter === "All" || patient.gender === genderFilter;
    const matchesCondition =
      conditionFilter === "All" ||
      patient.conditions.some((c) =>
        c.toLowerCase().includes(conditionFilter.toLowerCase())
      );

    return matchesSearch && matchesGender && matchesCondition;
  });

  const handlePatientSelect = (patient: Patient) => {
    setSelectedPatient(patient);
    setActiveTab("overview");
    setDocCategoryFilter("All");
  };

  const handleBackToList = () => {
    setSelectedPatient(null);
  };

  const updatePatientRecord = (updated: Patient) => {
    setPatients((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
    setSelectedPatient(updated);
  };

  const handleAddNote = (noteText: string) => {
    if (selectedPatient && noteText.trim()) {
      const newNote = {
        date: new Date().toLocaleDateString("en-GB", {
          day: "numeric",
          month: "long",
          year: "numeric",
        }),
        content: noteText.trim(),
        author: "Dr. James Reid",
      };
      updatePatientRecord({
        ...selectedPatient,
        notes: [newNote, ...selectedPatient.notes],
      });
      setNewNoteText("");
      setShowAddNoteModal(false);
    }
  };

  const handleAddMedication = (medication: { name: string; dosage: string }) => {
    if (selectedPatient && medication.name.trim() && medication.dosage.trim()) {
      const newMedication = {
        name: medication.name.trim(),
        dosage: medication.dosage.trim(),
        prescribed: new Date().toLocaleDateString("en-GB", {
          day: "numeric",
          month: "short",
          year: "numeric",
        }),
      };
      updatePatientRecord({
        ...selectedPatient,
        medications: [newMedication, ...selectedPatient.medications],
      });
      setNewMedicationName("");
      setNewMedicationDosage("");
      setShowAddMedicationModal(false);
    }
  };

  const handleDiscontinueMedication = (index: number) => {
    if (!selectedPatient) return;
    updatePatientRecord({
      ...selectedPatient,
      medications: selectedPatient.medications.filter((_, i) => i !== index),
    });
  };

  const handleScheduleAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPatient) return;
    const formatted = new Date(scheduleDate).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
    updatePatientRecord({
      ...selectedPatient,
      nextAppointment: `${formatted} at ${scheduleTime} (${schedulePurpose})`,
    });
    setShowScheduleModal(false);
  };

  const handleCreatePatient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPatientForm.name.trim()) return;
    const created: Patient = {
      id: Date.now(),
      nhsNumber: newPatientForm.nhsNumber.trim() || "490 312 7741",
      name: newPatientForm.name.trim(),
      age: Number(newPatientForm.age) || 35,
      gender: newPatientForm.gender,
      phone: newPatientForm.phone.trim() || "+44 7700 900000",
      email: newPatientForm.email.trim() || "patient@example.co.uk",
      address: newPatientForm.address.trim() || "London, United Kingdom",
      gpPractice: "Harley Street & NHS Practice",
      lastVisit: "Today",
      nextAppointment: "To be scheduled",
      bloodType: newPatientForm.bloodType,
      status: "Active",
      conditions: newPatientForm.condition.trim()
        ? [newPatientForm.condition.trim()]
        : ["General Review"],
      allergies: newPatientForm.allergy.trim()
        ? [newPatientForm.allergy.trim()]
        : [],
      medications: [],
      visits: [],
      vitals: {
        height: "—",
        weight: "—",
        bmi: "—",
        bp: "—",
        heartRate: "—",
        temperature: "—",
      },
      notes: [],
      documents: [],
    };
    setPatients((prev) => [created, ...prev]);
    setNewPatientForm({
      name: "",
      nhsNumber: "",
      age: "",
      gender: "Female",
      phone: "",
      email: "",
      address: "",
      bloodType: "O+",
      condition: "",
      allergy: "",
    });
    setShowAddPatientModal(false);
    handlePatientSelect(created);
  };

  return (
    <div className="flex flex-col min-h-full bg-slate-50">
      {!selectedPatient ? (
        <>
          {/* Patient List Header */}
          <header className="bg-white border-b border-slate-200/80 sticky top-0 z-20">
            <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="text-xl font-semibold tracking-tight text-slate-900">
                  Patient Register
                </h1>
                <p className="text-xs text-slate-500 mt-0.5">
                  {filteredPatients.length} active NHS &amp; private patient records
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <div className="relative flex-1 sm:w-72">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search name, NHS no., condition..."
                    className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#005EB8]/20 focus:border-[#005EB8]"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <button
                  onClick={() => setFilterOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium border border-slate-200 bg-white text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  <Filter className="h-4 w-4 text-slate-500" />
                  Filter
                  {(genderFilter !== "All" || conditionFilter !== "All") && (
                    <span className="h-2 w-2 rounded-full bg-[#005EB8]" />
                  )}
                </button>
                <button
                  onClick={() => setShowAddPatientModal(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium bg-[#005EB8] text-white rounded-lg hover:bg-[#004b93] shadow-xs transition-colors"
                >
                  <Plus className="h-4 w-4" />
                  Register Patient
                </button>
              </div>
            </div>
          </header>

          {/* Patient Table */}
          <div className="flex-1">
            <div className="max-w-7xl mx-auto p-6">
              <div className="bg-white rounded-xl border border-slate-200/80 shadow-2xs overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-slate-200">
                    <thead className="bg-slate-50/80">
                      <tr>
                        <th className="px-6 py-3.5 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                          Patient &amp; NHS Number
                        </th>
                        <th className="px-6 py-3.5 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                          Contact
                        </th>
                        <th className="px-6 py-3.5 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                          Last Attendance
                        </th>
                        <th className="px-6 py-3.5 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                          Clinical Summary
                        </th>
                        <th className="px-6 py-3.5 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-3.5 text-right text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                          Record
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-slate-100">
                      {filteredPatients.length > 0 ? (
                        filteredPatients.map((patient) => (
                          <tr
                            key={patient.id}
                            className="hover:bg-sky-50/50 cursor-pointer transition-colors"
                            onClick={() => handlePatientSelect(patient)}
                          >
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center gap-3.5">
                                <div className="h-10 w-10 rounded-full bg-sky-50 border border-sky-200 flex items-center justify-center text-[#005EB8] font-semibold text-xs shrink-0">
                                  {patient.name
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")}
                                </div>
                                <div>
                                  <div className="text-sm font-semibold text-slate-900">
                                    {patient.name}
                                  </div>
                                  <div className="text-xs text-slate-500 flex items-center gap-2 mt-0.5">
                                    <span>
                                      {patient.age} yrs · {patient.gender}
                                    </span>
                                    <span className="font-mono text-[11px] bg-slate-100 px-1.5 py-0.5 rounded text-slate-600">
                                      NHS {patient.nhsNumber}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm text-slate-800">{patient.phone}</div>
                              <div className="text-xs text-slate-500">{patient.email}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm font-medium text-slate-800">
                                {patient.lastVisit}
                              </div>
                              <div className="text-xs text-slate-500">
                                {patient.visits[0]?.reason ?? "Initial Registration"}
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex flex-wrap gap-1.5">
                                {patient.conditions.map((condition, idx) => (
                                  <span
                                    key={idx}
                                    className="inline-flex px-2.5 py-0.5 text-xs font-medium rounded-full bg-sky-50 text-[#005EB8] border border-sky-200/80"
                                  >
                                    {condition}
                                  </span>
                                ))}
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-medium rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                                {patient.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                              <button
                                className="px-3 py-1.5 rounded-lg text-xs font-medium text-[#005EB8] bg-sky-50 hover:bg-sky-100 transition-colors"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handlePatientSelect(patient);
                                }}
                              >
                                Open Care Record
                              </button>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td
                            colSpan={6}
                            className="px-6 py-12 text-center text-sm text-slate-500"
                          >
                            No patients found matching &quot;{searchQuery}&quot;. Try adjusting your filters or search query.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
          {/* Full Page Patient Detail View */}
          <header className="bg-white border-b border-slate-200/80 sticky top-0 z-20">
            <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col lg:flex-row lg:items-center gap-4">
              <div className="flex items-center gap-3.5">
                <button
                  onClick={handleBackToList}
                  className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600 transition-colors"
                  aria-label="Back to patient register"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <div className="w-11 h-11 bg-[#005EB8] rounded-full flex items-center justify-center text-white font-semibold text-sm shrink-0">
                  {selectedPatient.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="text-lg font-semibold text-slate-900">
                      {selectedPatient.name}
                    </h1>
                    <span className="font-mono text-xs bg-slate-100 border border-slate-200 px-2 py-0.5 rounded text-slate-700">
                      NHS No: {selectedPatient.nhsNumber}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {selectedPatient.age} years · {selectedPatient.gender} · Blood Group{" "}
                    <span className="font-semibold text-slate-700">
                      {selectedPatient.bloodType}
                    </span>{" "}
                    · GP: {selectedPatient.gpPractice}
                  </p>
                </div>
              </div>

              <div className="lg:ml-auto flex flex-wrap items-center gap-2.5">
                <button
                  className="px-3.5 py-2 border border-slate-200 bg-white rounded-lg flex items-center gap-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors"
                  onClick={() => setShowAddMedicationModal(true)}
                >
                  <Pill className="h-3.5 w-3.5 text-[#005EB8]" />
                  Prescribe
                </button>
                <button
                  className="px-3.5 py-2 border border-slate-200 bg-white rounded-lg flex items-center gap-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors"
                  onClick={() => setShowAddNoteModal(true)}
                >
                  <FileText className="h-3.5 w-3.5 text-[#005EB8]" />
                  Add Clinical Note
                </button>
                <button
                  className="px-3.5 py-2 bg-[#005EB8] text-white rounded-lg flex items-center gap-1.5 text-xs font-medium hover:bg-[#004b93] shadow-xs transition-colors"
                  onClick={() => setShowScheduleModal(true)}
                >
                  <Calendar className="h-3.5 w-3.5" />
                  Book Appointment
                </button>
              </div>
            </div>

            {/* Tabs Navigation */}
            <div className="max-w-7xl mx-auto px-6">
              <nav className="flex gap-6 -mb-px overflow-x-auto">
                {[
                  { id: "overview", label: "Clinical Summary" },
                  { id: "appointments", label: "Appointments" },
                  { id: "medications", label: "Medications" },
                  { id: "records", label: "Documents & Labs" },
                  { id: "notes", label: "Clinical Notes" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`py-3 border-b-2 font-medium text-xs uppercase tracking-wider whitespace-nowrap transition-colors ${
                      activeTab === tab.id
                        ? "border-[#005EB8] text-[#005EB8]"
                        : "border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </nav>
            </div>
          </header>

          {/* Tab Content */}
          <div className="flex-1">
            <div className="max-w-7xl mx-auto p-6">
              {activeTab === "overview" && (
                <div className="space-y-6">
                  {/* Allergy Alert Banner if allergies exist */}
                  {selectedPatient.allergies.length > 0 && (
                    <div className="bg-rose-50 border border-rose-200 rounded-xl p-4 flex items-center gap-3">
                      <ShieldAlert className="h-5 w-5 text-rose-600 shrink-0" />
                      <div className="text-xs text-rose-900">
                        <span className="font-semibold">Recorded Allergies / Adverse Reactions: </span>
                        {selectedPatient.allergies.join(", ")}
                      </div>
                    </div>
                  )}

                  {/* Upcoming appointment banner */}
                  <div className="bg-sky-50 border border-sky-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center gap-3">
                    <div className="flex items-center gap-3">
                      <AlertCircle className="h-5 w-5 text-[#005EB8] shrink-0" />
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#005EB8]">
                          Next Scheduled Clinic Attendance
                        </p>
                        <p className="text-sm font-medium text-slate-900 mt-0.5">
                          {selectedPatient.nextAppointment}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => setActiveTab("appointments")}
                      className="sm:ml-auto bg-[#005EB8] text-white px-3.5 py-1.5 rounded-lg hover:bg-[#004b93] text-xs font-medium transition-colors"
                    >
                      Manage Booking
                    </button>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Left Column */}
                    <div className="space-y-6">
                      <div className="bg-white rounded-xl border border-slate-200/80 shadow-2xs p-5">
                        <h3 className="text-sm font-semibold text-slate-900 mb-4">
                          Patient Demographics
                        </h3>
                        <div className="space-y-3.5 text-sm">
                          <div className="flex items-start gap-3">
                            <Phone className="h-4 w-4 text-slate-400 mt-0.5 shrink-0" />
                            <div>
                              <p className="text-xs text-slate-500">Telephone</p>
                              <p className="font-medium text-slate-800">
                                {selectedPatient.phone}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <Mail className="h-4 w-4 text-slate-400 mt-0.5 shrink-0" />
                            <div>
                              <p className="text-xs text-slate-500">Email</p>
                              <p className="font-medium text-slate-800 break-all">
                                {selectedPatient.email}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <MapPin className="h-4 w-4 text-slate-400 mt-0.5 shrink-0" />
                            <div>
                              <p className="text-xs text-slate-500">Home Address</p>
                              <p className="font-medium text-slate-800">
                                {selectedPatient.address}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="bg-white rounded-xl border border-slate-200/80 shadow-2xs p-5">
                        <h3 className="text-sm font-semibold text-slate-900 mb-4">
                          Problem List &amp; Summary
                        </h3>
                        <div className="grid grid-cols-2 gap-3 mb-4">
                          <div className="bg-slate-50 border border-slate-200/70 p-3 rounded-lg">
                            <p className="text-[11px] text-slate-500 uppercase">Blood Group</p>
                            <p className="font-semibold text-slate-900 mt-0.5">
                              {selectedPatient.bloodType}
                            </p>
                          </div>
                          <div className="bg-slate-50 border border-slate-200/70 p-3 rounded-lg">
                            <p className="text-[11px] text-slate-500 uppercase">Last Visit</p>
                            <p className="font-semibold text-slate-900 mt-0.5 text-xs">
                              {selectedPatient.lastVisit}
                            </p>
                          </div>
                        </div>

                        <h4 className="text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">
                          Active Conditions
                        </h4>
                        <div className="flex flex-wrap gap-1.5 mb-4">
                          {selectedPatient.conditions.map((condition, idx) => (
                            <span
                              key={idx}
                              className="px-2.5 py-1 rounded-full bg-sky-50 text-[#005EB8] border border-sky-200 text-xs font-medium"
                            >
                              {condition}
                            </span>
                          ))}
                        </div>

                        <h4 className="text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">
                          Allergies
                        </h4>
                        <div className="flex flex-wrap gap-1.5">
                          {selectedPatient.allergies.length > 0 ? (
                            selectedPatient.allergies.map((allergy, idx) => (
                              <span
                                key={idx}
                                className="px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 border border-rose-200 text-xs font-medium"
                              >
                                {allergy}
                              </span>
                            ))
                          ) : (
                            <span className="text-xs text-slate-500">
                              No known drug allergies (NKDA)
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Right 2 Columns */}
                    <div className="lg:col-span-2 space-y-6">
                      {/* Observations / Vitals */}
                      <div className="bg-white rounded-xl border border-slate-200/80 shadow-2xs p-5">
                        <div className="flex justify-between items-center mb-4">
                          <h3 className="text-sm font-semibold text-slate-900">
                            Clinical Observations (NEWS2 Baseline)
                          </h3>
                          <span className="text-xs text-slate-500">
                            Recorded: {selectedPatient.lastVisit}
                          </span>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                          {[
                            {
                              label: "Pulse Rate",
                              value: selectedPatient.vitals.heartRate,
                              icon: <Heart className="h-4 w-4 text-rose-500" />,
                            },
                            {
                              label: "Blood Pressure",
                              value: selectedPatient.vitals.bp,
                              icon: <Activity className="h-4 w-4 text-[#005EB8]" />,
                            },
                            {
                              label: "Temperature",
                              value: selectedPatient.vitals.temperature,
                              icon: <Activity className="h-4 w-4 text-emerald-600" />,
                            },
                            {
                              label: "Height",
                              value: selectedPatient.vitals.height,
                              icon: <User className="h-4 w-4 text-indigo-600" />,
                            },
                            {
                              label: "Weight",
                              value: selectedPatient.vitals.weight,
                              icon: <User className="h-4 w-4 text-indigo-600" />,
                            },
                            {
                              label: "BMI",
                              value: selectedPatient.vitals.bmi,
                              icon: <Activity className="h-4 w-4 text-teal-600" />,
                            },
                          ].map((v) => (
                            <div
                              key={v.label}
                              className="flex items-center gap-3 p-3 bg-slate-50/70 border border-slate-200/70 rounded-lg"
                            >
                              {v.icon}
                              <div>
                                <p className="text-[11px] text-slate-500">{v.label}</p>
                                <p className="text-sm font-semibold text-slate-900">
                                  {v.value}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Current Medications */}
                      <div className="bg-white rounded-xl border border-slate-200/80 shadow-2xs p-5">
                        <div className="flex justify-between items-center mb-4">
                          <h3 className="text-sm font-semibold text-slate-900">
                            Current Repeat &amp; Acute Medication
                          </h3>
                          <button
                            className="text-xs text-[#005EB8] font-medium hover:underline"
                            onClick={() => setShowAddMedicationModal(true)}
                          >
                            + Add Medication
                          </button>
                        </div>
                        <div className="space-y-3">
                          {selectedPatient.medications.map((medication, idx) => (
                            <div
                              key={idx}
                              className="flex items-start gap-3 p-3.5 border border-slate-200 rounded-lg"
                            >
                              <Pill className="h-4 w-4 text-[#005EB8] mt-1 shrink-0" />
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-semibold text-slate-900">
                                  {medication.name}
                                </p>
                                <p className="text-xs text-slate-600 mt-0.5">
                                  {medication.dosage}
                                </p>
                                <p className="text-[11px] text-slate-400 mt-1">
                                  Issued: {medication.prescribed}
                                </p>
                              </div>
                              <button
                                onClick={() => handleDiscontinueMedication(idx)}
                                className="text-xs font-medium text-rose-600 hover:text-rose-800 px-2 py-1 rounded hover:bg-rose-50 transition-colors"
                              >
                                Discontinue
                              </button>
                            </div>
                          ))}
                          {selectedPatient.medications.length === 0 && (
                            <div className="p-4 text-center text-xs text-slate-500 border border-dashed border-slate-200 rounded-lg">
                              No medications currently prescribed.
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Recent Clinical Notes */}
                      <div className="bg-white rounded-xl border border-slate-200/80 shadow-2xs p-5">
                        <div className="flex justify-between items-center mb-4">
                          <h3 className="text-sm font-semibold text-slate-900">
                            Recent Clinical Notes
                          </h3>
                          <button
                            className="text-xs text-[#005EB8] font-medium hover:underline"
                            onClick={() => setShowAddNoteModal(true)}
                          >
                            + Add Note
                          </button>
                        </div>
                        <div className="space-y-3">
                          {selectedPatient.notes.slice(0, 2).map((note, idx) => (
                            <div
                              key={idx}
                              className="p-4 border border-slate-200 rounded-lg bg-slate-50/50"
                            >
                              <div className="flex justify-between items-center mb-1.5 text-xs text-slate-500">
                                <span className="font-medium text-slate-700">
                                  {note.author}
                                </span>
                                <span>{note.date}</span>
                              </div>
                              <p className="text-sm text-slate-700 leading-relaxed">
                                {note.content}
                              </p>
                            </div>
                          ))}
                          {selectedPatient.notes.length === 0 && (
                            <div className="p-4 text-center text-xs text-slate-500 border border-dashed border-slate-200 rounded-lg">
                              No clinical notes recorded yet.
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "appointments" && (
                <div className="bg-white rounded-xl border border-slate-200/80 shadow-2xs p-6 space-y-6">
                  <div className="flex justify-between items-center">
                    <h3 className="text-base font-semibold text-slate-900">
                      Clinic Attendance History
                    </h3>
                    <button
                      className="px-3.5 py-2 bg-[#005EB8] text-white rounded-lg text-xs font-medium hover:bg-[#004b93]"
                      onClick={() => setShowScheduleModal(true)}
                    >
                      Book New Appointment
                    </button>
                  </div>

                  <div className="p-4 border border-sky-200 rounded-xl bg-sky-50/70">
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#005EB8]">
                        Upcoming Booking
                      </span>
                      <span className="text-xs bg-sky-100 text-[#005EB8] px-2.5 py-0.5 rounded-full font-medium">
                        Confirmed
                      </span>
                    </div>
                    <p className="font-semibold text-slate-900">
                      {selectedPatient.nextAppointment}
                    </p>
                    <p className="text-xs text-slate-600 mt-1 flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" />
                      Dr. James Reid · Suite 1
                    </p>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-slate-200">
                      <thead className="bg-slate-50">
                        <tr>
                          <th className="px-5 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase">
                            Date
                          </th>
                          <th className="px-5 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase">
                            Attendance Reason
                          </th>
                          <th className="px-5 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase">
                            Clinician
                          </th>
                          <th className="px-5 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase">
                            Outcome
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {selectedPatient.visits.map((visit, idx) => (
                          <tr key={idx}>
                            <td className="px-5 py-3.5 text-sm font-medium text-slate-900">
                              {visit.date}
                            </td>
                            <td className="px-5 py-3.5 text-sm text-slate-600">
                              {visit.reason}
                            </td>
                            <td className="px-5 py-3.5 text-sm text-slate-600">
                              {visit.doctor}
                            </td>
                            <td className="px-5 py-3.5">
                              <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                                <CheckCircle2 className="h-3 w-3" />
                                Completed
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeTab === "medications" && (
                <div className="bg-white rounded-xl border border-slate-200/80 shadow-2xs p-6">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-base font-semibold text-slate-900">
                      Prescribed Medications (BNF)
                    </h3>
                    <button
                      className="px-3.5 py-2 bg-[#005EB8] text-white rounded-lg text-xs font-medium hover:bg-[#004b93]"
                      onClick={() => setShowAddMedicationModal(true)}
                    >
                      Add Medication
                    </button>
                  </div>
                  {selectedPatient.medications.length > 0 ? (
                    <div className="overflow-x-auto">
                      <table className="min-w-full divide-y divide-slate-200">
                        <thead className="bg-slate-50">
                          <tr>
                            <th className="px-5 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase">
                              Medication
                            </th>
                            <th className="px-5 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase">
                              Dosage Regimen
                            </th>
                            <th className="px-5 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase">
                              Issued Date
                            </th>
                            <th className="px-5 py-3 text-right text-[11px] font-semibold text-slate-500 uppercase">
                              Actions
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {selectedPatient.medications.map((medication, idx) => (
                            <tr key={idx}>
                              <td className="px-5 py-3.5 text-sm font-medium text-slate-900">
                                {medication.name}
                              </td>
                              <td className="px-5 py-3.5 text-sm text-slate-600">
                                {medication.dosage}
                              </td>
                              <td className="px-5 py-3.5 text-sm text-slate-600">
                                {medication.prescribed}
                              </td>
                              <td className="px-5 py-3.5 text-right text-xs font-medium">
                                <button
                                  onClick={() => handleDiscontinueMedication(idx)}
                                  className="text-rose-600 hover:text-rose-800"
                                >
                                  Discontinue
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div className="p-8 text-center text-sm text-slate-500 border border-dashed border-slate-200 rounded-lg">
                      No active medications prescribed.
                    </div>
                  )}
                </div>
              )}

              {activeTab === "records" && (
                <div className="bg-white rounded-xl border border-slate-200/80 shadow-2xs p-6 space-y-6">
                  <div className="flex flex-wrap justify-between items-center gap-3">
                    <h3 className="text-base font-semibold text-slate-900">
                      Pathology, Imaging &amp; Correspondence
                    </h3>
                    <div className="flex gap-2">
                      {["All", "Lab Report", "Imaging", "Document"].map((cat) => (
                        <button
                          key={cat}
                          onClick={() => setDocCategoryFilter(cat)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                            docCategoryFilter === cat
                              ? "bg-[#005EB8] text-white"
                              : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    {selectedPatient.documents
                      .filter(
                        (d) =>
                          docCategoryFilter === "All" || d.type === docCategoryFilter
                      )
                      .map((doc) => (
                        <div
                          key={doc.id}
                          className="p-4 border border-slate-200 rounded-xl flex items-center gap-4 hover:bg-slate-50/70 transition-colors"
                        >
                          <div className="p-2.5 rounded-lg bg-sky-50 text-[#005EB8]">
                            <FileText className="h-5 w-5" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="text-sm font-semibold text-slate-900">
                              {doc.name}
                            </h4>
                            <p className="text-xs text-slate-500 mt-0.5">
                              {doc.type} · {doc.date} · {doc.size}
                            </p>
                          </div>
                          <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-white">
                            <Download className="h-3.5 w-3.5" />
                            Download
                          </button>
                        </div>
                      ))}
                  </div>
                </div>
              )}

              {activeTab === "notes" && (
                <div className="bg-white rounded-xl border border-slate-200/80 shadow-2xs p-6 space-y-5">
                  <div className="flex justify-between items-center">
                    <h3 className="text-base font-semibold text-slate-900">
                      Clinical Consultation Notes
                    </h3>
                    <button
                      className="px-3.5 py-2 bg-[#005EB8] text-white rounded-lg text-xs font-medium hover:bg-[#004b93]"
                      onClick={() => setShowAddNoteModal(true)}
                    >
                      Add Clinical Note
                    </button>
                  </div>
                  <div className="space-y-4">
                    {selectedPatient.notes.length > 0 ? (
                      selectedPatient.notes.map((note, idx) => (
                        <div
                          key={idx}
                          className="border border-slate-200 rounded-xl p-4 bg-slate-50/40"
                        >
                          <div className="flex justify-between items-center mb-2 text-xs text-slate-500">
                            <span className="font-semibold text-slate-800">
                              {note.author}
                            </span>
                            <span>{note.date}</span>
                          </div>
                          <p className="text-sm text-slate-700 whitespace-pre-line leading-relaxed">
                            {note.content}
                          </p>
                        </div>
                      ))
                    ) : (
                      <div className="p-8 text-center text-sm text-slate-500 border border-dashed border-slate-200 rounded-xl">
                        No clinical notes recorded for this patient.
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </>
      )}

      {/* Filter Drawer */}
      {filterOpen && (
        <div className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs z-40 flex justify-end">
          <div className="bg-white w-80 shadow-2xl h-full animate-slide-in flex flex-col">
            <div className="p-4 border-b border-slate-200 flex justify-between items-center">
              <h3 className="font-semibold text-slate-900">Filter Register</h3>
              <button
                onClick={() => setFilterOpen(false)}
                className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="p-5 space-y-5 flex-1 overflow-y-auto">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                  Gender
                </label>
                <div className="space-y-2">
                  {["All", "Female", "Male"].map((g) => (
                    <label key={g} className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                      <input
                        type="radio"
                        name="genderFilter"
                        checked={genderFilter === g}
                        onChange={() => setGenderFilter(g)}
                        className="text-[#005EB8]"
                      />
                      {g}
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                  Condition
                </label>
                <select
                  value={conditionFilter}
                  onChange={(e) => setConditionFilter(e.target.value)}
                  className="w-full border border-slate-200 rounded-lg p-2 text-sm"
                >
                  <option value="All">All Conditions</option>
                  <option value="Asthma">Asthma</option>
                  <option value="Diabetes">Type 2 Diabetes</option>
                  <option value="Hypertension">Hypertension</option>
                  <option value="Anxiety">Anxiety</option>
                  <option value="Osteoarthritis">Osteoarthritis</option>
                  <option value="Migraine">Migraine</option>
                </select>
              </div>
            </div>
            <div className="p-4 border-t border-slate-200 flex gap-2">
              <button
                onClick={() => {
                  setGenderFilter("All");
                  setConditionFilter("All");
                }}
                className="flex-1 bg-slate-100 text-slate-700 py-2 rounded-lg text-sm font-medium hover:bg-slate-200"
              >
                Reset
              </button>
              <button
                onClick={() => setFilterOpen(false)}
                className="flex-1 bg-[#005EB8] text-white py-2 rounded-lg text-sm font-medium hover:bg-[#004b93]"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Register New Patient Modal */}
      {showAddPatientModal && (
        <div className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs z-40 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg animate-fade-in overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center">
              <h3 className="font-semibold text-slate-900">Register New Patient</h3>
              <button
                onClick={() => setShowAddPatientModal(false)}
                className="p-1 rounded-lg hover:bg-slate-100 text-slate-500"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleCreatePatient} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Full Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={newPatientForm.name}
                    onChange={(e) =>
                      setNewPatientForm({ ...newPatientForm, name: e.target.value })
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
                    value={newPatientForm.nhsNumber}
                    onChange={(e) =>
                      setNewPatientForm({ ...newPatientForm, nhsNumber: e.target.value })
                    }
                    placeholder="e.g., 485 777 3456"
                    className="w-full border border-slate-200 rounded-lg p-2 text-sm font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Age
                  </label>
                  <input
                    type="number"
                    value={newPatientForm.age}
                    onChange={(e) =>
                      setNewPatientForm({ ...newPatientForm, age: e.target.value })
                    }
                    placeholder="35"
                    className="w-full border border-slate-200 rounded-lg p-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Gender
                  </label>
                  <select
                    value={newPatientForm.gender}
                    onChange={(e) =>
                      setNewPatientForm({ ...newPatientForm, gender: e.target.value })
                    }
                    className="w-full border border-slate-200 rounded-lg p-2 text-sm"
                  >
                    <option>Female</option>
                    <option>Male</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Telephone
                  </label>
                  <input
                    type="text"
                    value={newPatientForm.phone}
                    onChange={(e) =>
                      setNewPatientForm({ ...newPatientForm, phone: e.target.value })
                    }
                    placeholder="+44 7700 900123"
                    className="w-full border border-slate-200 rounded-lg p-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Blood Group
                  </label>
                  <select
                    value={newPatientForm.bloodType}
                    onChange={(e) =>
                      setNewPatientForm({ ...newPatientForm, bloodType: e.target.value })
                    }
                    className="w-full border border-slate-200 rounded-lg p-2 text-sm"
                  >
                    {["O+", "O-", "A+", "A-", "B+", "B-", "AB+", "AB-"].map((b) => (
                      <option key={b}>{b}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Primary Condition
                </label>
                <input
                  type="text"
                  value={newPatientForm.condition}
                  onChange={(e) =>
                    setNewPatientForm({ ...newPatientForm, condition: e.target.value })
                  }
                  placeholder="e.g., Hypertension"
                  className="w-full border border-slate-200 rounded-lg p-2 text-sm"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddPatientModal(false)}
                  className="px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#005EB8] text-white rounded-lg text-sm font-medium hover:bg-[#004b93]"
                >
                  Create Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Note Modal */}
      {showAddNoteModal && selectedPatient && (
        <div className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs z-40 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg animate-fade-in">
            <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center">
              <h3 className="font-semibold text-slate-900">Add Clinical Note</h3>
              <button
                onClick={() => setShowAddNoteModal(false)}
                className="p-1 rounded-lg hover:bg-slate-100 text-slate-500"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="p-3 border border-slate-200 rounded-lg bg-slate-50 text-sm">
                <span className="font-semibold text-slate-900">
                  {selectedPatient.name}
                </span>{" "}
                <span className="text-slate-500 font-mono text-xs ml-2">
                  NHS {selectedPatient.nhsNumber}
                </span>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Clinical Entry
                </label>
                <textarea
                  rows={6}
                  value={newNoteText}
                  onChange={(e) => setNewNoteText(e.target.value)}
                  className="w-full border border-slate-200 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#005EB8]/20 focus:border-[#005EB8]"
                  placeholder="Enter consultation findings, examination, and management plan..."
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  onClick={() => setShowAddNoteModal(false)}
                  className="px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleAddNote(newNoteText)}
                  className="px-4 py-2 bg-[#005EB8] text-white rounded-lg text-sm font-medium hover:bg-[#004b93]"
                >
                  Save Note
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Medication Modal */}
      {showAddMedicationModal && selectedPatient && (
        <div className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs z-40 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg animate-fade-in">
            <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center">
              <h3 className="font-semibold text-slate-900">Prescribe Medication</h3>
              <button
                onClick={() => setShowAddMedicationModal(false)}
                className="p-1 rounded-lg hover:bg-slate-100 text-slate-500"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Drug Name &amp; Strength (BNF)
                </label>
                <input
                  type="text"
                  value={newMedicationName}
                  onChange={(e) => setNewMedicationName(e.target.value)}
                  className="w-full border border-slate-200 rounded-lg p-2.5 text-sm"
                  placeholder="e.g., Amoxicillin 500mg Capsules"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Dosage Directions
                </label>
                <input
                  type="text"
                  value={newMedicationDosage}
                  onChange={(e) => setNewMedicationDosage(e.target.value)}
                  className="w-full border border-slate-200 rounded-lg p-2.5 text-sm"
                  placeholder="e.g., One capsule three times daily for 7 days"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  onClick={() => setShowAddMedicationModal(false)}
                  className="px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  onClick={() =>
                    handleAddMedication({
                      name: newMedicationName,
                      dosage: newMedicationDosage,
                    })
                  }
                  className="px-4 py-2 bg-[#005EB8] text-white rounded-lg text-sm font-medium hover:bg-[#004b93]"
                >
                  Issue Prescription
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Schedule Modal */}
      {showScheduleModal && selectedPatient && (
        <div className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs z-40 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg animate-fade-in">
            <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center">
              <h3 className="font-semibold text-slate-900">Book Clinic Appointment</h3>
              <button
                onClick={() => setShowScheduleModal(false)}
                className="p-1 rounded-lg hover:bg-slate-100 text-slate-500"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleScheduleAppointment} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Date
                  </label>
                  <input
                    type="date"
                    value={scheduleDate}
                    onChange={(e) => setScheduleDate(e.target.value)}
                    className="w-full border border-slate-200 rounded-lg p-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Time
                  </label>
                  <select
                    value={scheduleTime}
                    onChange={(e) => setScheduleTime(e.target.value)}
                    className="w-full border border-slate-200 rounded-lg p-2 text-sm"
                  >
                    <option>09:00 AM</option>
                    <option>09:30 AM</option>
                    <option>10:00 AM</option>
                    <option>10:30 AM</option>
                    <option>11:00 AM</option>
                    <option>02:00 PM</option>
                    <option>03:30 PM</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Consultation Type
                </label>
                <select
                  value={schedulePurpose}
                  onChange={(e) => setSchedulePurpose(e.target.value)}
                  className="w-full border border-slate-200 rounded-lg p-2 text-sm"
                >
                  <option>Follow-up Consultation</option>
                  <option>General Assessment</option>
                  <option>Urgent Same-Day Slot</option>
                  <option>Medication Review</option>
                  <option>Pathology Results Review</option>
                </select>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowScheduleModal(false)}
                  className="px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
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
    </div>
  );
};

export default PatientsPage;
