"use client";

import {
  Loader2,
  Sparkles,
  Palette,
  Sun,
  Layout,
  CheckCircle,
  AlertCircle,
  Star,
  ChevronDown,
  ChevronUp,
  Download,
} from "lucide-react";
import { RoomAnalysis, PlacedItem } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useState } from "react";

interface PreviewResult {
  compatibilityScore: number;
  compatibilityRating: string;
  styleMatch: string;
  colorHarmony: string;
  recommendedPlacement: {
    zone: string;
    xPercent: number;
    yPercent: number;
    scalePercent: number;
  };
  lightingAdjustment: string;
  designTips: string[];
  overallAssessment: string;
}

interface AIPanelProps {
  roomAnalysis: RoomAnalysis | null;
  isAnalyzing: boolean;
  selectedItem: PlacedItem | null;
  previewResult: PreviewResult | null;
  isGeneratingPreview: boolean;
  onGeneratePreview: () => void;
  onApplyPlacement: (
    xPercent: number,
    yPercent: number,
    scalePercent: number
  ) => void;
  mergedImageData: string | null;
}

export default function AIPanel({
  roomAnalysis,
  isAnalyzing,
  selectedItem,
  previewResult,
  isGeneratingPreview,
  onGeneratePreview,
  onApplyPlacement,
  mergedImageData,
}: AIPanelProps) {
  const [analysisExpanded, setAnalysisExpanded] = useState(true);

  const scoreColor = (score: number) => {
    if (score >= 8) return "text-emerald-600";
    if (score >= 6) return "text-sand-600";
    if (score >= 4) return "text-amber-600";
    return "text-red-500";
  };

  const scoreBg = (score: number) => {
    if (score >= 8) return "bg-emerald-50 border-emerald-200";
    if (score >= 6) return "bg-sand-50 border-sand-200";
    if (score >= 4) return "bg-amber-50 border-amber-200";
    return "bg-red-50 border-red-200";
  };

  const handleDownload = () => {
    if (!mergedImageData) return;
    const a = document.createElement("a");
    a.href = mergedImageData;
    a.download = "room-decoration-preview.png";
    a.click();
  };

  return (
    <div className="flex flex-col gap-4 h-full overflow-y-auto">
      {/* Room Analysis */}
      <div className="bg-white rounded-2xl border border-sand-200 overflow-hidden">
        <button
          onClick={() => setAnalysisExpanded(!analysisExpanded)}
          className="w-full flex items-center justify-between px-4 py-3.5 hover:bg-sand-50 transition-colors"
        >
          <div className="flex items-center gap-2">
            <Layout className="w-4 h-4 text-sand-500" />
            <span className="font-semibold text-charcoal-800 text-sm">
              Room Analysis
            </span>
          </div>
          {analysisExpanded ? (
            <ChevronUp className="w-4 h-4 text-sand-400" />
          ) : (
            <ChevronDown className="w-4 h-4 text-sand-400" />
          )}
        </button>

        {analysisExpanded && (
          <div className="px-4 pb-4 border-t border-sand-100">
            {isAnalyzing ? (
              <div className="flex items-center gap-2 py-4 text-sand-500">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span className="text-sm">Analyzing room...</span>
              </div>
            ) : roomAnalysis ? (
              <div className="space-y-3 pt-3">
                <div className="flex items-start gap-2">
                  <Sparkles className="w-4 h-4 text-sand-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-sand-400 uppercase tracking-wide font-medium">
                      Style
                    </p>
                    <p className="text-sm font-semibold text-charcoal-800 mt-0.5">
                      {roomAnalysis.style}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <Sun className="w-4 h-4 text-sand-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-sand-400 uppercase tracking-wide font-medium">
                      Lighting
                    </p>
                    <p className="text-sm text-charcoal-800 mt-0.5">
                      {roomAnalysis.lightingDirection}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <Palette className="w-4 h-4 text-sand-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-sand-400 uppercase tracking-wide font-medium mb-1.5">
                      Color Palette
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {roomAnalysis.colorPalette.map((color) => (
                        <span
                          key={color}
                          className="text-xs bg-sand-100 text-sand-700 px-2 py-0.5 rounded-full"
                        >
                          {color}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="bg-sand-50 rounded-xl p-3 mt-2">
                  <p className="text-xs text-sand-600 leading-relaxed">
                    {roomAnalysis.compatibilityNotes}
                  </p>
                </div>

                {roomAnalysis.suggestedCategories.length > 0 && (
                  <div>
                    <p className="text-xs text-sand-400 uppercase tracking-wide font-medium mb-2">
                      Suggested for this room
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {roomAnalysis.suggestedCategories
                        .slice(0, 4)
                        .map((cat) => (
                          <span
                            key={cat}
                            className="text-xs bg-charcoal-800 text-white px-2 py-0.5 rounded-full"
                          >
                            {cat}
                          </span>
                        ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <p className="text-sm text-sand-400 pt-3">
                Upload a room photo to get started
              </p>
            )}
          </div>
        )}
      </div>

      {/* AI Preview Generator */}
      {selectedItem && (
        <div className="bg-white rounded-2xl border border-sand-200 overflow-hidden animate-fade-in">
          <div className="px-4 py-3.5 border-b border-sand-100">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-sand-500" />
              <span className="font-semibold text-charcoal-800 text-sm">
                AI Compatibility Check
              </span>
            </div>
            <p className="text-xs text-sand-400 mt-0.5">
              For:{" "}
              <span className="font-medium text-sand-600">
                {selectedItem.customName || selectedItem.catalogueItem?.name}
              </span>
            </p>
          </div>

          <div className="p-4">
            {!previewResult && !isGeneratingPreview && (
              <div className="text-center space-y-3">
                <div className="w-16 h-16 mx-auto rounded-full bg-sand-50 flex items-center justify-center">
                  <Sparkles className="w-7 h-7 text-sand-400" />
                </div>
                <p className="text-sm text-sand-600">
                  Let Claude analyze how this item fits your room — style,
                  color, placement, and more.
                </p>
                <button
                  onClick={onGeneratePreview}
                  className="w-full py-2.5 bg-charcoal-800 text-white rounded-xl font-semibold text-sm hover:bg-charcoal-900 transition-colors flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  Analyze Fit
                </button>
              </div>
            )}

            {isGeneratingPreview && (
              <div className="flex flex-col items-center gap-3 py-4 text-sand-500">
                <Loader2 className="w-8 h-8 animate-spin" />
                <p className="text-sm font-medium">Claude is analyzing...</p>
                <p className="text-xs text-center text-sand-400">
                  Comparing style, color, and placement compatibility
                </p>
              </div>
            )}

            {previewResult && !isGeneratingPreview && (
              <div className="space-y-4 animate-fade-in">
                {/* Score */}
                <div
                  className={cn(
                    "flex items-center justify-between p-3 rounded-xl border",
                    scoreBg(previewResult.compatibilityScore)
                  )}
                >
                  <div>
                    <p className="text-xs text-sand-500 uppercase tracking-wide font-medium">
                      Compatibility
                    </p>
                    <p
                      className={cn(
                        "text-lg font-bold mt-0.5",
                        scoreColor(previewResult.compatibilityScore)
                      )}
                    >
                      {previewResult.compatibilityRating}
                    </p>
                  </div>
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 10 }).map((_, i) => (
                      <div
                        key={i}
                        className={cn(
                          "w-2 h-2 rounded-full",
                          i < previewResult.compatibilityScore
                            ? scoreColor(previewResult.compatibilityScore).replace(
                                "text-",
                                "bg-"
                              )
                            : "bg-sand-200"
                        )}
                      />
                    ))}
                    <span
                      className={cn(
                        "ml-2 font-bold text-sm",
                        scoreColor(previewResult.compatibilityScore)
                      )}
                    >
                      {previewResult.compatibilityScore}/10
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-2">
                  <FactRow
                    icon={<Sparkles className="w-3.5 h-3.5" />}
                    label="Style match"
                    value={previewResult.styleMatch}
                  />
                  <FactRow
                    icon={<Palette className="w-3.5 h-3.5" />}
                    label="Color harmony"
                    value={previewResult.colorHarmony}
                  />
                  <FactRow
                    icon={<Sun className="w-3.5 h-3.5" />}
                    label="Lighting"
                    value={previewResult.lightingAdjustment}
                  />
                </div>

                <div className="bg-sand-50 rounded-xl p-3">
                  <p className="text-xs text-sand-600 leading-relaxed">
                    {previewResult.overallAssessment}
                  </p>
                </div>

                {previewResult.designTips.length > 0 && (
                  <div>
                    <p className="text-xs text-sand-400 uppercase tracking-wide font-medium mb-2">
                      Design tips
                    </p>
                    <ul className="space-y-1.5">
                      {previewResult.designTips.map((tip, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-sm text-sand-700"
                        >
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-500 mt-0.5 flex-shrink-0" />
                          {tip}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Apply recommended placement */}
                <button
                  onClick={() =>
                    onApplyPlacement(
                      previewResult.recommendedPlacement.xPercent,
                      previewResult.recommendedPlacement.yPercent,
                      previewResult.recommendedPlacement.scalePercent
                    )
                  }
                  className="w-full py-2.5 bg-sand-100 text-sand-800 rounded-xl font-medium text-sm hover:bg-sand-200 transition-colors flex items-center justify-center gap-2"
                >
                  <Layout className="w-4 h-4" />
                  Apply Recommended Placement
                </button>

                <button
                  onClick={onGeneratePreview}
                  className="w-full py-2 text-sand-500 text-xs hover:text-sand-700 transition-colors flex items-center justify-center gap-1"
                >
                  <RefreshIcon />
                  Re-analyze
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Download */}
      {mergedImageData && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 animate-fade-in">
          <div className="flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="font-semibold text-emerald-800 text-sm">
                Preview ready!
              </p>
              <p className="text-xs text-emerald-600 mt-0.5">
                Your room decoration preview has been generated.
              </p>
              <button
                onClick={handleDownload}
                className="mt-3 w-full flex items-center justify-center gap-2 py-2 bg-emerald-600 text-white rounded-xl text-sm font-semibold hover:bg-emerald-700 transition-colors"
              >
                <Download className="w-4 h-4" />
                Download Image
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Empty state */}
      {!selectedItem && !isAnalyzing && roomAnalysis && (
        <div className="bg-sand-50 rounded-2xl border border-sand-200 p-4 text-center">
          <AlertCircle className="w-8 h-8 text-sand-300 mx-auto mb-2" />
          <p className="text-sm text-sand-500 font-medium">No item selected</p>
          <p className="text-xs text-sand-400 mt-1">
            Select an item in the room to analyze it with AI
          </p>
        </div>
      )}
    </div>
  );
}

function FactRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-2 text-xs">
      <span className="text-sand-400 mt-0.5">{icon}</span>
      <span className="text-sand-500 flex-shrink-0 w-24">{label}</span>
      <span className="text-charcoal-800 font-medium leading-tight">{value}</span>
    </div>
  );
}

function RefreshIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
      <path d="M21 3v5h-5" />
      <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
      <path d="M8 16H3v5" />
    </svg>
  );
}
