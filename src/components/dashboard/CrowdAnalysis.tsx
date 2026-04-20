"use client";

import React, { useState, useRef } from "react";
import { Upload, Users, Clock, MapPin, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface CrowdAnalysisProps {
  isProcessing: boolean;
  setIsProcessing: (val: boolean) => void;
}

export function CrowdAnalysis({ isProcessing, setIsProcessing }: CrowdAnalysisProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [result, setResult] = useState<{ count: number; waitTime: number; gate: string } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError(null);
    setIsProcessing(true);
    setResult(null);

    try {
      const base64Data = await convertFileToBase64(file);
      const mimeType = file.type;

      // Extract just the base64 string without the data URL prefix
      const base64Str = (base64Data as string).split(",")[1];

      const res = await fetch("/api/analyze-crowd", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ image: base64Str, mimeType }),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || "Failed to analyze image");
      }

      const data = await res.json();
      const count = data.count || 0;
      const waitTime = count * 2;
      
      // Determine fastest gate based on wait time / count
      let gate = "Gate A";
      if (waitTime > 60) gate = "Gate D (Express)";
      else if (waitTime > 30) gate = "Gate C";
      else if (waitTime > 15) gate = "Gate B";

      setResult({ count, waitTime, gate });
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An error occurred during analysis.");
    } finally {
      setIsProcessing(false);
      // reset input
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const convertFileToBase64 = (file: File) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
  };

  return (
    <div className="bg-panel-bg rounded-2xl border border-border-dark p-5 mx-4 my-6 shadow-xl relative overflow-hidden">
      {/* Decorative background glow when processing */}
      {isProcessing && (
        <div className="absolute inset-0 bg-neon-orange/5 animate-pulse z-0 pointer-events-none" />
      )}
      
      <div className="relative z-10">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold text-white tracking-wide uppercase flex items-center gap-2">
            AI Crowd Analysis
          </h2>
          {isProcessing && (
            <span className="text-xs text-neon-orange flex items-center gap-1 font-mono glow-text">
              <Loader2 className="w-3 h-3 animate-spin" /> Analyzing
            </span>
          )}
        </div>

        <p className="text-sm text-gray-400 mb-6">
          Upload a live feed image of the concourse. Venue-Sync AI will estimate the crowd size and calculate expected wait times.
        </p>

        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
        />

        <button
          onClick={handleUploadClick}
          disabled={isProcessing}
          className={cn(
            "w-full py-3 px-4 rounded-xl flex items-center justify-center gap-2 font-bold transition-all",
            isProcessing
              ? "bg-white/10 text-gray-400 cursor-not-allowed"
              : "bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-neon-orange/50"
          )}
        >
          {isProcessing ? <Loader2 className="w-5 h-5 animate-spin" /> : <Upload className="w-5 h-5 text-neon-orange" />}
          {isProcessing ? "Processing Feed..." : "Upload Concourse Image"}
        </button>

        {error && (
          <div className="mt-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm">
            {error}
          </div>
        )}

        {result && !isProcessing && (
          <div className="mt-6 space-y-3 animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-neon-orange/20 p-2 rounded-lg text-neon-orange">
                  <Users className="w-5 h-5" />
                </div>
                <span className="text-sm font-medium text-gray-200">Estimated Crowd</span>
              </div>
              <span className="font-mono text-lg font-bold text-white">{result.count}</span>
            </div>

            <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-red-500/20 p-2 rounded-lg text-red-400">
                  <Clock className="w-5 h-5" />
                </div>
                <span className="text-sm font-medium text-gray-200">Wait Time</span>
              </div>
              <span className="font-mono text-lg font-bold text-red-400">{result.waitTime}m</span>
            </div>

            <div className="p-3 rounded-xl bg-neon-orange/10 border border-neon-orange/30 flex items-center justify-between glow-orange">
              <div className="flex items-center gap-3">
                <div className="bg-neon-orange text-background-dark p-2 rounded-lg">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-sm font-bold text-neon-orange block">Fastest Gate</span>
                  <span className="text-xs text-gray-400">Recommendation</span>
                </div>
              </div>
              <span className="font-bold text-lg text-white">{result.gate}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
