import React from "react";
import { Menu, Bell } from "lucide-react";

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background-dark text-white flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 bg-background-dark/80 backdrop-blur-md border-b border-border-dark">
        <div className="flex items-center gap-3">
          <Menu className="w-6 h-6 text-neon-orange cursor-pointer hover:opacity-80 transition-opacity" />
          <h1 className="text-xl font-bold tracking-wider">
            VENUE<span className="text-neon-orange">SYNC</span>
          </h1>
        </div>
        <button className="relative p-2 rounded-full hover:bg-white/5 transition-colors">
          <Bell className="w-5 h-5 text-gray-300" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-neon-orange rounded-full animate-pulse" />
        </button>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-x-hidden">
        {children}
      </main>
    </div>
  );
}
