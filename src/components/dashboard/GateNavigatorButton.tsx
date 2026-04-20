"use client";

import React from "react";
import { Navigation, MapPin } from "lucide-react";
import { motion } from "framer-motion";

export function GateNavigatorButton() {
  return (
    <div className="px-4 pb-8">
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full relative group overflow-hidden rounded-2xl bg-gradient-to-r from-neon-orange to-orange-600 p-[2px] glow-orange"
      >
        <div className="absolute inset-0 bg-white/20 group-hover:bg-transparent transition-colors duration-300 z-0"></div>
        <div className="relative z-10 bg-background-dark/80 backdrop-blur-sm px-6 py-4 rounded-2xl flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="bg-neon-orange/20 p-3 rounded-full text-neon-orange">
              <Navigation className="w-6 h-6" />
            </div>
            <div className="text-left">
              <h3 className="font-bold text-white tracking-wide">GATE NAVIGATOR</h3>
              <p className="text-xs text-gray-400 flex items-center gap-1 mt-1">
                <MapPin className="w-3 h-3" /> Find your quickest route
              </p>
            </div>
          </div>
          <div className="text-neon-orange font-bold">
            GO &rarr;
          </div>
        </div>
      </motion.button>
    </div>
  );
}
