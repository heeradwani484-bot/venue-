"use client";

import React, { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { LiveHeatmap } from "@/components/dashboard/LiveHeatmap";
import { QueueStatusSidebar } from "@/components/dashboard/QueueStatusSidebar";
import { GateNavigatorButton } from "@/components/dashboard/GateNavigatorButton";
import { CrowdAnalysis } from "@/components/dashboard/CrowdAnalysis";

export default function Home() {
  const [isProcessing, setIsProcessing] = useState(false);

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto pb-12">
        <div className="px-4 pt-6 pb-2">
          <h2 className="text-2xl font-black text-white uppercase tracking-widest flex flex-col">
            <span className="text-sm text-neon-orange glow-text font-mono">Matchday</span>
            Stadium Overview
          </h2>
        </div>

        <div className="flex flex-col lg:flex-row gap-2">
          {/* Main Visual: Heatmap & Analysis */}
          <div className="flex-1 flex flex-col">
            <LiveHeatmap isProcessing={isProcessing} />
            <CrowdAnalysis isProcessing={isProcessing} setIsProcessing={setIsProcessing} />
          </div>

          {/* Sidebar / Secondary Info */}
          <div className="lg:w-1/3 flex flex-col">
            <QueueStatusSidebar />
            <div className="mt-auto">
              <GateNavigatorButton />
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
