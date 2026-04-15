"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  BookOpen,
  PlusCircle,
  Sparkles,
  ChevronDown,
  Loader2,
  Download,
  Trash2,
} from "lucide-react";
import { CatalogueItem, PlacedItem, RoomAnalysis } from "@/lib/types";
import { generateId } from "@/lib/utils";
import RoomCanvas from "@/components/RoomCanvas";
import CatalogueModal from "@/components/CatalogueModal";
import ManualAddModal from "@/components/ManualAddModal";
import AIPanel from "@/components/AIPanel";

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

type ModalState = "none" | "catalogue" | "manual";

export default function DecoratePage() {
  const router = useRouter();
  const canvasContainerRef = useRef<HTMLDivElement>(null);

  const [roomImageData, setRoomImageData] = useState<string | null>(null);
  const [roomAnalysis, setRoomAnalysis] = useState<RoomAnalysis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [placedItems, setPlacedItems] = useState<PlacedItem[]>([]);
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [activeModal, setActiveModal] = useState<ModalState>("none");
  const [previewResult, setPreviewResult] = useState<PreviewResult | null>(null);
  const [isGeneratingPreview, setIsGeneratingPreview] = useState(false);
  const [mergedImageData, setMergedImageData] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Load data from sessionStorage on mount
  useEffect(() => {
    const stored = sessionStorage.getItem("roomImageData");
    const storedAnalysis = sessionStorage.getItem("roomAnalysis");

    if (!stored) {
      router.replace("/");
      return;
    }

    setRoomImageData(stored);

    if (storedAnalysis) {
      try {
        setRoomAnalysis(JSON.parse(storedAnalysis));
      } catch {
        // Analysis was invalid
      }
    }
  }, [router]);

  // Get canvas container dimensions for item placement
  const getCanvasDimensions = useCallback(() => {
    if (!canvasContainerRef.current) return { w: 800, h: 500 };
    const rect = canvasContainerRef.current.getBoundingClientRect();
    return { w: rect.width, h: rect.height };
  }, []);

  // Place a new item in the centre of the canvas
  const placeItem = useCallback(
    (imageUrl: string, source: "catalogue" | "manual", meta: Partial<PlacedItem>) => {
      const dims = getCanvasDimensions();
      const defaultWidth = Math.min(dims.w * 0.3, 240);
      const defaultHeight = defaultWidth * 0.75;

      const newItem: PlacedItem = {
        id: generateId(),
        source,
        imageUrl,
        x: dims.w / 2 - defaultWidth / 2,
        y: dims.h / 2 - defaultHeight / 2,
        width: defaultWidth,
        height: defaultHeight,
        rotation: 0,
        isSelected: true,
        ...meta,
      };

      setPlacedItems((prev) => [
        ...prev.map((i) => ({ ...i, isSelected: false })),
        newItem,
      ]);
      setSelectedItemId(newItem.id);
      setPreviewResult(null);
      setMergedImageData(null);
    },
    [getCanvasDimensions]
  );

  const handleCatalogueSelect = useCallback(
    (item: CatalogueItem) => {
      placeItem(item.imageUrl, "catalogue", { catalogueItem: item });
      setActiveModal("none");
    },
    [placeItem]
  );

  const handleManualAdd = useCallback(
    (imageData: string, name: string) => {
      placeItem(imageData, "manual", { customName: name });
      setActiveModal("none");
    },
    [placeItem]
  );

  const selectedItem = placedItems.find((i) => i.id === selectedItemId) ?? null;

  const handleGeneratePreview = useCallback(async () => {
    if (!selectedItem || !roomImageData) return;
    setIsGeneratingPreview(true);
    setPreviewResult(null);

    try {
      const placementInfo = {
        xPercent: Math.round(
          (selectedItem.x / (canvasContainerRef.current?.clientWidth || 800)) * 100
        ),
        yPercent: Math.round(
          (selectedItem.y / (canvasContainerRef.current?.clientHeight || 500)) * 100
        ),
        scalePercent: Math.round(
          (selectedItem.width / (canvasContainerRef.current?.clientWidth || 800)) * 100
        ),
      };

      const response = await fetch("/api/generate-preview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          roomImageData,
          itemImageData: selectedItem.imageUrl,
          itemName:
            selectedItem.customName || selectedItem.catalogueItem?.name || "furniture item",
          placementInfo,
        }),
      });

      if (response.ok) {
        const { preview } = await response.json();
        setPreviewResult(preview);
      }
    } catch (err) {
      console.error("Preview generation failed:", err);
    } finally {
      setIsGeneratingPreview(false);
    }
  }, [selectedItem, roomImageData]);

  const handleApplyPlacement = useCallback(
    (xPercent: number, yPercent: number, scalePercent: number) => {
      if (!selectedItemId || !canvasContainerRef.current) return;

      const containerW = canvasContainerRef.current.clientWidth;
      const containerH = canvasContainerRef.current.clientHeight;

      const newWidth = containerW * (scalePercent / 100);
      const newHeight = newWidth * 0.75;
      const newX = containerW * (xPercent / 100) - newWidth / 2;
      const newY = containerH * (yPercent / 100) - newHeight / 2;

      setPlacedItems((prev) =>
        prev.map((item) =>
          item.id === selectedItemId
            ? {
                ...item,
                x: Math.max(0, newX),
                y: Math.max(0, newY),
                width: newWidth,
                height: newHeight,
              }
            : item
        )
      );
    },
    [selectedItemId]
  );

  const handleRequestMerge = useCallback(
    (item: PlacedItem) => {
      setSelectedItemId(item.id);
      handleGeneratePreview();
    },
    [handleGeneratePreview]
  );

  const handleClearAll = () => {
    setPlacedItems([]);
    setSelectedItemId(null);
    setPreviewResult(null);
    setMergedImageData(null);
  };

  if (!roomImageData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-3 text-sand-500">
          <Loader2 className="w-8 h-8 animate-spin" />
          <p className="text-sm">Loading your room...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-sand-50">
      {/* Top bar */}
      <header className="px-4 py-3 bg-white border-b border-sand-200 flex items-center justify-between gap-4 sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push("/")}
            className="w-8 h-8 rounded-lg hover:bg-sand-100 flex items-center justify-center transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-sand-600" />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-charcoal-800 rounded-md flex items-center justify-center">
              <Sparkles className="w-3 h-3 text-sand-300" />
            </div>
            <span className="font-bold text-charcoal-800">DecorAI</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Primary action buttons */}
          <button
            onClick={() => setActiveModal("catalogue")}
            className="flex items-center gap-2 px-4 py-2 bg-charcoal-800 text-white rounded-xl text-sm font-semibold hover:bg-charcoal-900 transition-colors"
          >
            <BookOpen className="w-4 h-4" />
            <span className="hidden sm:inline">Browse Catalogue</span>
            <span className="sm:hidden">Catalogue</span>
          </button>

          <button
            onClick={() => setActiveModal("manual")}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-sand-300 text-sand-700 rounded-xl text-sm font-semibold hover:bg-sand-50 transition-colors"
          >
            <PlusCircle className="w-4 h-4" />
            <span className="hidden sm:inline">Add Item Manually</span>
            <span className="sm:hidden">Add Item</span>
          </button>

          {placedItems.length > 0 && (
            <button
              onClick={handleClearAll}
              title="Clear all items"
              className="w-9 h-9 rounded-xl hover:bg-red-50 border border-sand-200 flex items-center justify-center transition-colors"
            >
              <Trash2 className="w-4 h-4 text-red-400" />
            </button>
          )}
        </div>
      </header>

      {/* Main content */}
      <div className="flex flex-1 min-h-0">
        {/* Canvas area */}
        <div className="flex-1 flex flex-col p-4 gap-3 min-w-0">
          {/* Room canvas */}
          <div ref={canvasContainerRef} className="flex-1">
            <RoomCanvas
              roomImageData={roomImageData}
              placedItems={placedItems}
              selectedItemId={selectedItemId}
              onItemsChange={setPlacedItems}
              onSelectItem={setSelectedItemId}
              onRequestMerge={handleRequestMerge}
            />
          </div>

          {/* Placed items strip */}
          {placedItems.length > 0 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-1 scrollbar-hide">
              <span className="text-xs text-sand-400 font-medium uppercase tracking-wide whitespace-nowrap flex-shrink-0">
                In room
              </span>
              {placedItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() =>
                    setSelectedItemId(
                      selectedItemId === item.id ? null : item.id
                    )
                  }
                  className={`flex-shrink-0 flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-medium transition-all ${
                    selectedItemId === item.id
                      ? "bg-charcoal-800 text-white border-charcoal-800"
                      : "bg-white text-sand-700 border-sand-200 hover:border-sand-400"
                  }`}
                >
                  <img
                    src={item.imageUrl}
                    alt=""
                    className="w-6 h-6 object-cover rounded-md flex-shrink-0"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = "none";
                    }}
                  />
                  {item.customName || item.catalogueItem?.name || "Item"}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* AI Sidebar */}
        <aside
          className={`w-80 flex-shrink-0 border-l border-sand-200 bg-white flex flex-col transition-all duration-300 ${
            sidebarOpen ? "translate-x-0" : "translate-x-full"
          } hidden lg:flex`}
        >
          <div className="flex items-center justify-between px-4 py-3 border-b border-sand-200">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-sand-500" />
              <span className="font-semibold text-sm text-charcoal-800">
                AI Assistant
              </span>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4">
            <AIPanel
              roomAnalysis={roomAnalysis}
              isAnalyzing={isAnalyzing}
              selectedItem={selectedItem}
              previewResult={previewResult}
              isGeneratingPreview={isGeneratingPreview}
              onGeneratePreview={handleGeneratePreview}
              onApplyPlacement={handleApplyPlacement}
              mergedImageData={mergedImageData}
            />
          </div>
        </aside>
      </div>

      {/* Mobile AI Panel toggle */}
      <div className="lg:hidden fixed bottom-4 right-4 z-20">
        {selectedItem && (
          <button
            onClick={handleGeneratePreview}
            disabled={isGeneratingPreview}
            className="flex items-center gap-2 px-5 py-3 bg-charcoal-800 text-white rounded-2xl shadow-xl font-semibold text-sm hover:bg-charcoal-900 transition-colors disabled:opacity-70"
          >
            {isGeneratingPreview ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Sparkles className="w-4 h-4" />
            )}
            {isGeneratingPreview ? "Analyzing..." : "Analyze with AI"}
          </button>
        )}
      </div>

      {/* Modals */}
      {activeModal === "catalogue" && (
        <CatalogueModal
          onSelect={handleCatalogueSelect}
          onClose={() => setActiveModal("none")}
        />
      )}
      {activeModal === "manual" && (
        <ManualAddModal
          onAdd={handleManualAdd}
          onClose={() => setActiveModal("none")}
        />
      )}
    </div>
  );
}
