"use client";

import React from "react";
import { Coffee, Pizza, Droplets, ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";

const queues = [
  { id: 1, name: "Gate 4 Restrooms", type: "restroom", waitTime: 2, icon: Droplets, trend: "down" },
  { id: 2, name: "Section 102 Concessions", type: "food", waitTime: 15, icon: Pizza, trend: "up" },
  { id: 3, name: "Main Merch Tent", type: "merch", waitTime: 25, icon: ShoppingBag, trend: "up" },
  { id: 4, name: "Express Coffee", type: "food", waitTime: 5, icon: Coffee, trend: "stable" },
];

export function QueueStatusSidebar() {
  return (
    <div className="bg-panel-bg rounded-2xl border border-border-dark p-5 mx-4 my-6 shadow-xl">
      <h2 className="text-lg font-bold text-gray-100 mb-4 tracking-wide uppercase">Queue Status</h2>
      <div className="space-y-4">
        {queues.map((q) => {
          const isHighWait = q.waitTime > 15;
          const Icon = q.icon;
          
          return (
            <div key={q.id} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
              <div className="flex items-center gap-3">
                <div className={cn(
                  "p-2 rounded-lg flex items-center justify-center",
                  isHighWait ? "bg-red-500/20 text-red-400" : "bg-white/10 text-gray-300"
                )}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-200">{q.name}</p>
                  <p className="text-xs text-gray-500 capitalize">{q.type}</p>
                </div>
              </div>
              <div className="text-right flex flex-col items-end">
                <span className={cn(
                  "text-lg font-bold font-mono",
                  isHighWait ? "text-red-400" : "text-neon-orange glow-text"
                )}>
                  {q.waitTime}m
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
