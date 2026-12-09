import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import React from "react";
import "./globals.css";
import Sidebar, { SidebarItem } from "../components/ui/sidebar";
import {
  LayoutDashboard,
  Users,
  Calendar,
  ScanLine,
  FileText,
} from "lucide-react";
import { AuthProvider } from "../contexts/AuthContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nexus Clinical | UK Practice Management",
  description: "UK Medical Clinic & Consultant Administration System",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased bg-slate-50 text-slate-900 flex h-screen overflow-hidden`}
      >
        <AuthProvider>
          <div className="flex w-full h-full">
            <Sidebar>
              <SidebarItem
                icon={<LayoutDashboard className="h-[18px] w-[18px]" />}
                text="Overview"
                href="/"
              />
              <SidebarItem
                icon={<Users className="h-[18px] w-[18px]" />}
                text="Patients"
                href="/patients"
              />
              <SidebarItem
                icon={<Calendar className="h-[18px] w-[18px]" />}
                text="Appointments"
                href="/appointments"
                alert
              />
              <SidebarItem
                icon={<FileText className="h-[18px] w-[18px]" />}
                text="Prescription"
                href="/prescription"
              />
              <SidebarItem
                icon={<ScanLine className="h-[18px] w-[18px]" />}
                text="Scan"
                href="/scan"
              />
            </Sidebar>

            <main className="flex-1 flex flex-col min-w-0 overflow-hidden pt-14 lg:pt-0">
              <div className="flex-1 overflow-auto">{children}</div>
            </main>
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}
