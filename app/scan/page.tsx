"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  QrCode,
  Camera,
  ArrowLeft,
  X,
  Upload,
  Loader2,
  FileText,
  Download,
  ScanLine,
  ShieldCheck,
} from "lucide-react";

interface ScanResult {
  id: string;
  date: string;
  type: string;
  bodyPart: string;
  patient: string;
  nhsNumber: string;
  code: string;
  status: string;
  doctor: string;
  facility: string;
  notes: string;
}

const ScanPage = () => {
  const [scanMode, setScanMode] = useState<
    "initial" | "qrcode" | "manual" | "results"
  >("initial");
  const [codeValues, setCodeValues] = useState(["", "", "", "", "", ""]);
  const [isLoading, setIsLoading] = useState(false);
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [error, setError] = useState("");
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    inputRefs.current = inputRefs.current.slice(0, 6);
  }, []);

  const handleCodeChange = (index: number, value: string) => {
    if (error) setError("");
    if (!/^\d*$/.test(value)) return;
    const digit = value.slice(0, 1);

    const next = [...codeValues];
    next[index] = digit;
    setCodeValues(next);

    if (digit && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (
    e: React.ClipboardEvent<HTMLInputElement>,
    index: number
  ) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").trim();
    if (/^\d{6}$/.test(pastedData)) {
      setCodeValues(pastedData.split(""));
      const nextIndex = Math.min(index + 1, 5);
      inputRefs.current[nextIndex]?.focus();
    }
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Backspace" && !codeValues[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowRight" && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleSubmitCode = () => {
    const code = codeValues.join("");
    if (code.length !== 6) {
      setError("Please enter all 6 digits of the IEP / PACS token");
      return;
    }

    setIsLoading(true);
    setError("");

    setTimeout(() => {
      setIsLoading(false);
      setScanResult({
        id: "PACS-" + Math.floor(1000 + Math.random() * 9000),
        date: new Date().toLocaleDateString("en-GB", {
          day: "numeric",
          month: "short",
          year: "numeric",
        }),
        type: "Chest Radiograph (PA)",
        bodyPart: "Thorax",
        patient: "Vibha Jayarajan",
        nhsNumber: "943 476 5919",
        code,
        status: "Consultant Verified",
        doctor: "Dr. James Wilson, FRCR",
        facility: "St. Thomas' Imaging Centre, London",
        notes:
          "PA chest radiograph demonstrates clear lung fields with no focal consolidation, pleural effusion, or pneumothorax. Cardiothoracic ratio is within normal limits. Costophrenic angles are sharp and bony thorax is intact.",
      });
      setScanMode("results");
    }, 600);
  };

  const handleQRCodeScan = () => {
    setIsLoading(true);
    setError("");
    setTimeout(() => {
      const randomCode = Array.from({ length: 6 }, () =>
        Math.floor(Math.random() * 10)
      ).join("");
      setCodeValues(randomCode.split(""));
      setIsLoading(false);
      setScanMode("manual");
    }, 700);
  };

  const handleReset = () => {
    setCodeValues(["", "", "", "", "", ""]);
    setScanMode("initial");
    setScanResult(null);
    setError("");
  };

  useEffect(() => {
    if (scanMode === "manual") {
      inputRefs.current[0]?.focus();
    }
  }, [scanMode]);

  const isCodeComplete = codeValues.every((val) => val !== "");

  const handleUploadScan = (fileName?: string) => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      const randomCode = Array.from({ length: 6 }, () =>
        Math.floor(Math.random() * 10)
      ).join("");
      setScanResult({
        id: "PACS-" + Math.floor(1000 + Math.random() * 9000),
        date: new Date().toLocaleDateString("en-GB", {
          day: "numeric",
          month: "short",
          year: "numeric",
        }),
        type: fileName ? `DICOM Upload (${fileName})` : "Lumbar Spine MRI",
        bodyPart: "Lumbar Spine",
        patient: "Michael Chen",
        nhsNumber: "814 602 9344",
        code: randomCode,
        status: "Consultant Verified",
        doctor: "Dr. Emma Chen, FRCR",
        facility: "Harley Street Diagnostic Imaging",
        notes:
          "Sagittal T1/T2 MRI of the lumbar spine shows preserved vertebral body heights and alignment. No critical neural compression or cauda equina compromise. Conus medullaris terminates normally at L1.",
      });
      setScanMode("results");
    }, 700);
  };

  return (
    <div className="flex flex-col min-h-full bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200/80 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {scanMode !== "initial" && (
              <button
                onClick={handleReset}
                className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            )}
            <div>
              <h1 className="text-xl font-semibold tracking-tight text-slate-900">
                PACS &amp; Diagnostic Imaging
              </h1>
              <p className="text-xs text-slate-500 mt-0.5">
                NHS Image Exchange Portal (IEP) &amp; Radiology Viewer
              </p>
            </div>
          </div>

          <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-[#005EB8] bg-sky-50 border border-sky-200 px-3 py-1.5 rounded-full">
            <ShieldCheck className="h-3.5 w-3.5" />
            DICOM Encrypted
          </span>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex items-start justify-center p-6">
        <div className="w-full max-w-2xl">
          {scanMode === "initial" && (
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs p-8 text-center space-y-6">
              <div>
                <div className="mx-auto h-12 w-12 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center text-[#005EB8] mb-3">
                  <ScanLine className="h-6 w-6" />
                </div>
                <h2 className="text-lg font-semibold text-slate-900">
                  Retrieve Diagnostic Study
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  Access radiology studies via patient QR token, 6-digit IEP code, or DICOM upload
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  onClick={() => setScanMode("qrcode")}
                  className="flex flex-col items-center p-6 border border-slate-200 rounded-xl hover:bg-sky-50/70 hover:border-sky-300 transition-all group"
                >
                  <QrCode className="h-10 w-10 text-[#005EB8] mb-3" />
                  <span className="font-semibold text-sm text-slate-900">
                    Scan Patient QR Token
                  </span>
                  <span className="text-xs text-slate-500 mt-1">
                    Use clinic camera scanner
                  </span>
                </button>

                <button
                  onClick={() => setScanMode("manual")}
                  className="flex flex-col items-center p-6 border border-slate-200 rounded-xl hover:bg-sky-50/70 hover:border-sky-300 transition-all group"
                >
                  <span className="text-lg font-mono font-bold text-[#005EB8] mb-3 h-10 flex items-center tracking-widest">
                    123456
                  </span>
                  <span className="font-semibold text-sm text-slate-900">
                    Enter 6-Digit IEP Code
                  </span>
                  <span className="text-xs text-slate-500 mt-1">
                    From radiology transfer slip
                  </span>
                </button>
              </div>

              <div className="border-t border-slate-100 pt-5 flex flex-col sm:flex-row gap-3">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".dcm,.png,.jpg,.jpeg,.pdf"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleUploadScan(file.name);
                  }}
                />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isLoading}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  <Upload className="h-4 w-4 text-[#005EB8]" />
                  Upload Local DICOM / Scan
                </button>
                <button
                  onClick={() => handleUploadScan()}
                  disabled={isLoading}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 bg-[#005EB8] text-white rounded-lg text-sm font-medium hover:bg-[#004b93]"
                >
                  {isLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <ScanLine className="h-4 w-4" />
                  )}
                  Load Sample Lumbar MRI
                </button>
              </div>
            </div>
          )}

          {scanMode === "qrcode" && (
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs p-8 space-y-6 text-center">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  Scan Patient QR Token
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Align the NHS Imaging Exchange QR code inside the viewfinder
                </p>
              </div>

              <div className="relative mx-auto w-full max-w-xs aspect-square border-2 border-dashed border-slate-300 rounded-2xl flex items-center justify-center bg-slate-950 overflow-hidden">
                {isLoading ? (
                  <div className="flex flex-col items-center text-white">
                    <Loader2 className="h-10 w-10 text-sky-400 animate-spin mb-3" />
                    <p className="text-xs">Decoding token...</p>
                  </div>
                ) : (
                  <>
                    <div className="absolute inset-5 border-2 border-sky-400/70 rounded-xl" />
                    <Camera className="h-14 w-14 text-slate-500" />
                    <button
                      onClick={handleQRCodeScan}
                      className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-[#005EB8] text-white text-xs font-medium px-5 py-2 rounded-full shadow-lg hover:bg-[#004b93]"
                    >
                      Capture QR
                    </button>
                  </>
                )}
              </div>

              <div className="flex justify-between pt-2">
                <button
                  onClick={handleReset}
                  className="px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  onClick={() => setScanMode("manual")}
                  className="px-4 py-2 text-sm font-medium text-[#005EB8] hover:underline"
                >
                  Enter code manually →
                </button>
              </div>
            </div>
          )}

          {scanMode === "manual" && (
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs p-8 space-y-6 text-center">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  Enter 6-Digit IEP Access Code
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Enter any 6 digits to retrieve the verified radiology study
                </p>
              </div>

              <div className="flex justify-center gap-2.5">
                {codeValues.map((value, index) => (
                  <input
                    key={index}
                    ref={(el: HTMLInputElement | null): void => {
                      inputRefs.current[index] = el;
                    }}
                    type="text"
                    inputMode="numeric"
                    pattern="\d*"
                    value={value}
                    onChange={(e) => handleCodeChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    onPaste={(e) => handlePaste(e, index)}
                    className="w-11 h-14 text-center text-xl font-mono font-bold border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#005EB8]/30 focus:border-[#005EB8]"
                    maxLength={1}
                    aria-label={`Code digit ${index + 1}`}
                  />
                ))}
              </div>

              {error && (
                <div className="text-rose-600 text-xs font-medium flex items-center justify-center gap-1">
                  <X className="h-4 w-4" />
                  {error}
                </div>
              )}

              <button
                onClick={handleSubmitCode}
                disabled={!isCodeComplete || isLoading}
                className={`w-full max-w-xs mx-auto py-2.5 rounded-lg text-sm font-medium flex items-center justify-center gap-2 ${
                  isCodeComplete && !isLoading
                    ? "bg-[#005EB8] hover:bg-[#004b93] text-white"
                    : "bg-slate-100 text-slate-400 cursor-not-allowed"
                }`}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Retrieving Study...
                  </>
                ) : (
                  "Open Radiology Study"
                )}
              </button>
            </div>
          )}

          {scanMode === "results" && scanResult && (
            <div className="space-y-5">
              <div className="bg-white rounded-xl border border-slate-200/80 shadow-2xs p-6 space-y-5">
                <div className="flex items-start justify-between border-b border-slate-100 pb-4">
                  <div>
                    <span className="text-xs font-mono text-[#005EB8] font-semibold">
                      {scanResult.id} · Token {scanResult.code}
                    </span>
                    <h2 className="text-lg font-semibold text-slate-900 mt-0.5">
                      {scanResult.type}
                    </h2>
                  </div>
                  <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full text-xs font-medium">
                    {scanResult.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-xs text-slate-500">Patient</p>
                    <p className="font-semibold text-slate-900">{scanResult.patient}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">NHS Number</p>
                    <p className="font-mono font-medium text-slate-800">
                      {scanResult.nhsNumber}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Study Date</p>
                    <p className="font-medium text-slate-800">{scanResult.date}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Anatomical Region</p>
                    <p className="font-medium text-slate-800">{scanResult.bodyPart}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-xs text-slate-500">Reporting Centre</p>
                    <p className="font-medium text-slate-800">{scanResult.facility}</p>
                  </div>
                </div>

                {/* Dark-mode PACS Viewport */}
                <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-950 text-slate-300">
                  <div className="px-4 py-2.5 bg-slate-900 border-b border-slate-800 flex justify-between items-center text-xs">
                    <span className="font-mono text-sky-400">
                      DICOM SERIES 01 · WL 400 / WW 1500
                    </span>
                    <button className="text-sky-400 hover:text-sky-300 inline-flex items-center gap-1">
                      <Download className="h-3.5 w-3.5" />
                      Export DICOM
                    </button>
                  </div>
                  <div className="h-56 flex flex-col items-center justify-center p-4">
                    <ScanLine className="h-14 w-14 text-sky-500/50 mb-2" />
                    <p className="text-xs font-mono text-slate-400">
                      {scanResult.type} · {scanResult.bodyPart}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-slate-200/80 shadow-2xs p-6 space-y-4">
                <h3 className="text-sm font-semibold text-slate-900">
                  Consultant Radiologist Report
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {scanResult.notes}
                </p>
                <div className="flex flex-wrap justify-between items-center gap-3 pt-4 border-t border-slate-100 text-xs text-slate-500">
                  <span>
                    Reported by <strong className="text-slate-700">{scanResult.doctor}</strong> ·{" "}
                    {scanResult.date}
                  </span>
                  <button
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 text-[#005EB8] font-medium hover:underline"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    Print Radiology Report
                  </button>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleReset}
                  className="flex-1 py-2.5 px-4 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Retrieve Another Study
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ScanPage;
