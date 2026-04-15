"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Rnd } from "react-rnd";
import {
  Move,
  RotateCcw,
  Trash2,
  RefreshCw,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { PlacedItem } from "@/lib/types";
import { cn, generateId } from "@/lib/utils";

interface RoomCanvasProps {
  roomImageData: string;
  placedItems: PlacedItem[];
  selectedItemId: string | null;
  onItemsChange: (items: PlacedItem[]) => void;
  onSelectItem: (id: string | null) => void;
  onRequestMerge: (item: PlacedItem) => void;
}

export default function RoomCanvas({
  roomImageData,
  placedItems,
  selectedItemId,
  onItemsChange,
  onSelectItem,
  onRequestMerge,
}: RoomCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerSize, setContainerSize] = useState({ w: 800, h: 500 });

  useEffect(() => {
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setContainerSize({
          w: entry.contentRect.width,
          h: entry.contentRect.height,
        });
      }
    });
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  const updateItem = useCallback(
    (id: string, updates: Partial<PlacedItem>) => {
      onItemsChange(
        placedItems.map((item) =>
          item.id === id ? { ...item, ...updates } : item
        )
      );
    },
    [placedItems, onItemsChange]
  );

  const removeItem = useCallback(
    (id: string) => {
      onItemsChange(placedItems.filter((item) => item.id !== id));
      if (selectedItemId === id) onSelectItem(null);
    },
    [placedItems, onItemsChange, selectedItemId, onSelectItem]
  );

  const rotateItem = useCallback(
    (id: string, delta: number) => {
      const item = placedItems.find((i) => i.id === id);
      if (item) updateItem(id, { rotation: (item.rotation + delta) % 360 });
    },
    [placedItems, updateItem]
  );

  const scaleItem = useCallback(
    (id: string, factor: number) => {
      const item = placedItems.find((i) => i.id === id);
      if (!item) return;
      const newW = Math.max(60, Math.min(containerSize.w * 0.8, item.width * factor));
      const newH = Math.max(60, Math.min(containerSize.h * 0.8, item.height * factor));
      updateItem(id, { width: newW, height: newH });
    },
    [placedItems, updateItem, containerSize]
  );

  return (
    <div
      ref={containerRef}
      className="relative w-full rounded-2xl overflow-hidden bg-charcoal-900 shadow-2xl"
      style={{ minHeight: 400, maxHeight: "65vh", aspectRatio: "auto" }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onSelectItem(null);
      }}
    >
      {/* Room background */}
      <img
        src={roomImageData}
        alt="Your room"
        className="w-full h-full object-contain select-none pointer-events-none"
        style={{ display: "block", maxHeight: "65vh" }}
        draggable={false}
      />

      {/* Placed furniture items */}
      {placedItems.map((item) => (
        <FurnitureOverlay
          key={item.id}
          item={item}
          isSelected={selectedItemId === item.id}
          containerSize={containerSize}
          onSelect={() => onSelectItem(item.id)}
          onMove={(x, y) => updateItem(item.id, { x, y })}
          onResize={(w, h, x, y) => updateItem(item.id, { width: w, height: h, x, y })}
          onRotate={(delta) => rotateItem(item.id, delta)}
          onScale={(factor) => scaleItem(item.id, factor)}
          onRemove={() => removeItem(item.id)}
          onRequestMerge={() => onRequestMerge(item)}
        />
      ))}

      {/* Empty state overlay */}
      {placedItems.length === 0 && (
        <div className="absolute inset-0 flex items-end justify-center pb-8 pointer-events-none">
          <div className="bg-charcoal-900/50 backdrop-blur-sm rounded-xl px-5 py-3 text-center">
            <p className="text-white/80 text-sm font-medium">
              Select a furniture item to place it in the room
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

interface FurnitureOverlayProps {
  item: PlacedItem;
  isSelected: boolean;
  containerSize: { w: number; h: number };
  onSelect: () => void;
  onMove: (x: number, y: number) => void;
  onResize: (w: number, h: number, x: number, y: number) => void;
  onRotate: (delta: number) => void;
  onScale: (factor: number) => void;
  onRemove: () => void;
  onRequestMerge: () => void;
}

function FurnitureOverlay({
  item,
  isSelected,
  containerSize,
  onSelect,
  onMove,
  onResize,
  onRotate,
  onScale,
  onRemove,
  onRequestMerge,
}: FurnitureOverlayProps) {
  return (
    <Rnd
      size={{ width: item.width, height: item.height }}
      position={{ x: item.x, y: item.y }}
      onDragStop={(_, d) => onMove(d.x, d.y)}
      onResizeStop={(_, __, ref, ___, pos) => {
        onResize(
          parseInt(ref.style.width),
          parseInt(ref.style.height),
          pos.x,
          pos.y
        );
      }}
      bounds="parent"
      className={cn(
        "group",
        isSelected ? "z-20" : "z-10"
      )}
      onClick={(e: React.MouseEvent) => {
        e.stopPropagation();
        onSelect();
      }}
    >
      {/* Shadow layer */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2"
        style={{
          width: "90%",
          height: "15%",
          background:
            "radial-gradient(ellipse, rgba(0,0,0,0.4) 0%, transparent 70%)",
          filter: "blur(8px)",
          transform: "translateX(-50%) scaleY(0.6)",
          transformOrigin: "center bottom",
          bottom: "-8%",
        }}
      />

      {/* Item image */}
      <div
        className="w-full h-full relative"
        style={{ transform: `rotate(${item.rotation}deg)` }}
      >
        <img
          src={item.imageUrl}
          alt={item.customName || item.catalogueItem?.name || "Furniture"}
          className={cn(
            "w-full h-full object-contain pointer-events-none select-none transition-all duration-150",
            isSelected
              ? "drop-shadow-[0_0_12px_rgba(255,255,255,0.5)]"
              : "drop-shadow-[0_4px_12px_rgba(0,0,0,0.4)]"
          )}
          draggable={false}
        />

        {/* Selection border */}
        {isSelected && (
          <div className="absolute inset-0 border-2 border-white/70 rounded-sm pointer-events-none" />
        )}
      </div>

      {/* Controls - shown when selected */}
      {isSelected && (
        <div
          className="absolute -top-10 left-1/2 -translate-x-1/2 flex items-center gap-1 bg-charcoal-900/90 backdrop-blur-sm rounded-xl px-2 py-1.5 shadow-xl animate-fade-in"
          onClick={(e) => e.stopPropagation()}
        >
          <ToolButton
            title="Rotate left"
            onClick={() => onRotate(-15)}
            icon={<RotateCcw className="w-3.5 h-3.5" />}
          />
          <ToolButton
            title="Rotate right"
            onClick={() => onRotate(15)}
            icon={
              <RotateCcw className="w-3.5 h-3.5 scale-x-[-1]" />
            }
          />
          <div className="w-px h-4 bg-white/20 mx-0.5" />
          <ToolButton
            title="Scale up"
            onClick={() => onScale(1.1)}
            icon={<ZoomIn className="w-3.5 h-3.5" />}
          />
          <ToolButton
            title="Scale down"
            onClick={() => onScale(0.9)}
            icon={<ZoomOut className="w-3.5 h-3.5" />}
          />
          <div className="w-px h-4 bg-white/20 mx-0.5" />
          <ToolButton
            title="AI Preview"
            onClick={onRequestMerge}
            icon={<RefreshCw className="w-3.5 h-3.5 text-sand-300" />}
            highlight
          />
          <div className="w-px h-4 bg-white/20 mx-0.5" />
          <ToolButton
            title="Remove"
            onClick={onRemove}
            icon={<Trash2 className="w-3.5 h-3.5 text-red-400" />}
            danger
          />
        </div>
      )}

      {/* Move cursor hint */}
      {isSelected && (
        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-1 text-white/60 text-xs pointer-events-none">
          <Move className="w-3 h-3" />
          <span>Drag to move • Handles to resize</span>
        </div>
      )}

      {/* Name tag (when not selected) */}
      {!isSelected && (
        <div className="absolute -bottom-0 left-0 right-0 text-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          <span className="inline-block bg-charcoal-900/80 text-white text-xs px-2 py-0.5 rounded-full">
            {item.customName || item.catalogueItem?.name}
          </span>
        </div>
      )}
    </Rnd>
  );
}

function ToolButton({
  title,
  onClick,
  icon,
  highlight = false,
  danger = false,
}: {
  title: string;
  onClick: () => void;
  icon: React.ReactNode;
  highlight?: boolean;
  danger?: boolean;
}) {
  return (
    <button
      title={title}
      onClick={onClick}
      className={cn(
        "w-7 h-7 rounded-lg flex items-center justify-center transition-colors",
        danger
          ? "hover:bg-red-500/20"
          : highlight
          ? "hover:bg-sand-500/20"
          : "hover:bg-white/20"
      )}
    >
      {icon}
    </button>
  );
}
