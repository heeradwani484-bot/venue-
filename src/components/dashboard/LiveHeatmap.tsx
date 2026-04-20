"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface LiveHeatmapProps {
  isProcessing?: boolean;
}

export function LiveHeatmap({ isProcessing = false }: LiveHeatmapProps) {
  const [zones, setZones] = useState([
    { id: 1, name: "Section A", density: 40, x: 20, y: 30 },
    { id: 2, name: "Section B", density: 85, x: 70, y: 40 },
    { id: 3, name: "Section C", density: 60, x: 40, y: 70 },
    { id: 4, name: "Section D", density: 95, x: 80, y: 80 },
  ]);

  // Simulate live updates
  useEffect(() => {
    const interval = setInterval(() => {
      setZones(prev => prev.map(zone => ({
        ...zone,
        density: Math.max(10, Math.min(100, zone.density + (Math.random() * 20 - 10)))
      })));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`bg-panel-bg rounded-2xl border border-border-dark p-4 mx-4 my-6 shadow-2xl relative overflow-hidden transition-all duration-500 ${isProcessing ? 'shadow-[0_0_30px_rgba(255,95,31,0.2)] border-neon-orange/50' : ''}`}>
      {isProcessing && (
        <div className="absolute inset-0 bg-neon-orange/5 animate-pulse z-0 pointer-events-none" />
      )}

      <div className="flex justify-between items-center mb-6 relative z-10">
        <h2 className="text-lg font-bold text-gray-100 flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full bg-neon-orange ${isProcessing ? 'animate-ping' : 'animate-pulse'}`}></span>
          Live Heatmap
        </h2>
        <span className={`text-xs ${isProcessing ? 'text-neon-orange font-bold animate-pulse' : 'text-gray-400'}`}>
          {isProcessing ? "PROCESSING DATA..." : "Updating..."}
        </span>
      </div>

      <div className={`relative w-full aspect-video bg-[#0d0d12] rounded-xl border border-white/5 overflow-hidden flex items-center justify-center transition-all duration-500 ${isProcessing ? 'opacity-70 scale-[0.98]' : 'opacity-100 scale-100'}`}>
        {/* Pitch representation */}
        <div className="absolute inset-4 border-2 border-white/10 rounded-full opacity-50" />
        <div className="absolute inset-y-0 left-1/2 w-px bg-white/10" />
        <div className="absolute top-1/2 left-1/2 w-16 h-16 -translate-x-1/2 -translate-y-1/2 border-2 border-white/10 rounded-full" />

        {/* Heatmap zones */}
        {zones.map((zone) => {
          const isHighDensity = zone.density > 75;
          return (
            <motion.div
              key={zone.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{
                opacity: isProcessing ? (zone.density / 100) * 0.5 + 0.5 : zone.density / 100,
                scale: isProcessing ? 1.2 : 1 + (zone.density / 200),
              }}
              transition={{ duration: isProcessing ? 0.5 : 2, ease: "easeInOut", repeat: isProcessing ? Infinity : 0, repeatType: "reverse" }}
              className={`absolute rounded-full mix-blend-screen blur-xl ${isHighDensity ? 'bg-neon-orange' : 'bg-[#ff9d76]'}`}
              style={{
                left: `${zone.x}%`,
                top: `${zone.y}%`,
                width: `${zone.density * 1.5}px`,
                height: `${zone.density * 1.5}px`,
                transform: 'translate(-50%, -50%)',
              }}
            />
          );
        })}

        {/* Zone Labels overlay */}
        {zones.map((zone) => (
          <div
            key={`label-${zone.id}`}
            className="absolute z-10 flex flex-col items-center pointer-events-none"
            style={{ left: `${zone.x}%`, top: `${zone.y}%`, transform: 'translate(-50%, -50%)' }}
          >
            <span className="text-[10px] font-bold text-white/80 uppercase tracking-wider">{zone.name}</span>
            <span className={`text-xs font-mono ${zone.density > 75 ? 'text-neon-orange glow-text' : 'text-white'}`}>
              {Math.round(zone.density)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
