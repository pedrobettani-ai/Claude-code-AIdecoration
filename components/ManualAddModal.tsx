"use client";

import { useRef, useState } from "react";
import { X, Camera, ImageIcon, Upload, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface ManualAddModalProps {
  onAdd: (imageData: string, name: string) => void;
  onClose: () => void;
}

type ManualStep = "choose" | "name";

export default function ManualAddModal({ onAdd, onClose }: ManualAddModalProps) {
  const [step, setStep] = useState<ManualStep>("choose");
  const [previewData, setPreviewData] = useState<string | null>(null);
  const [itemName, setItemName] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const galleryInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelected = (file: File) => {
    setIsLoading(true);
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreviewData(reader.result as string);
      setIsLoading(false);
      setStep("name");
    };
    reader.readAsDataURL(file);
  };

  const handleGalleryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFileSelected(file);
  };

  const handleCameraChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFileSelected(file);
  };

  const handleConfirm = () => {
    if (previewData && itemName.trim()) {
      onAdd(previewData, itemName.trim());
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-charcoal-900/60 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 animate-slide-up overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-sand-200">
          <div>
            <h2 className="text-xl font-bold text-charcoal-800">
              Add Your Own Item
            </h2>
            <p className="text-sm text-sand-500 mt-0.5">
              {step === "choose"
                ? "Choose how to add your item"
                : "Almost there — give it a name"}
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full hover:bg-sand-100 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5 text-sand-600" />
          </button>
        </div>

        <div className="p-6">
          {/* Step: Choose source */}
          {step === "choose" && (
            <div className="space-y-4 animate-fade-in">
              <p className="text-sm text-sand-600 text-center mb-6">
                Take or upload a photo of any furniture item — a piece you own,
                something you saw in a store, or an item from another catalog.
              </p>

              {/* Camera option */}
              <button
                onClick={() => cameraInputRef.current?.click()}
                className="w-full flex items-center gap-4 p-5 rounded-2xl border-2 border-sand-200 hover:border-sand-400 hover:bg-sand-50 transition-all group"
              >
                <div className="w-14 h-14 rounded-xl bg-sand-100 group-hover:bg-sand-200 flex items-center justify-center transition-colors flex-shrink-0">
                  <Camera className="w-7 h-7 text-sand-600" />
                </div>
                <div className="text-left">
                  <p className="font-semibold text-charcoal-800">
                    Take a Photo
                  </p>
                  <p className="text-sm text-sand-500 mt-0.5">
                    Open your camera to photograph a furniture item
                  </p>
                </div>
              </button>
              <input
                ref={cameraInputRef}
                type="file"
                accept="image/*"
                capture="environment"
                className="hidden"
                onChange={handleCameraChange}
              />

              {/* Gallery option */}
              <button
                onClick={() => galleryInputRef.current?.click()}
                className="w-full flex items-center gap-4 p-5 rounded-2xl border-2 border-sand-200 hover:border-sand-400 hover:bg-sand-50 transition-all group"
              >
                <div className="w-14 h-14 rounded-xl bg-sand-100 group-hover:bg-sand-200 flex items-center justify-center transition-colors flex-shrink-0">
                  <ImageIcon className="w-7 h-7 text-sand-600" />
                </div>
                <div className="text-left">
                  <p className="font-semibold text-charcoal-800">
                    Pick from Library
                  </p>
                  <p className="text-sm text-sand-500 mt-0.5">
                    Choose an existing photo from your device
                  </p>
                </div>
              </button>
              <input
                ref={galleryInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleGalleryChange}
              />

              {isLoading && (
                <div className="flex items-center justify-center gap-2 text-sand-500 mt-4">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span className="text-sm">Processing image...</span>
                </div>
              )}

              <div className="relative py-4">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-sand-200" />
                </div>
                <div className="relative flex justify-center">
                  <span className="bg-white px-3 text-xs text-sand-400 uppercase tracking-widest">
                    tip
                  </span>
                </div>
              </div>

              <div className="bg-sand-50 rounded-xl p-4">
                <div className="flex gap-3">
                  <Upload className="w-5 h-5 text-sand-500 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-sand-600 leading-relaxed">
                    For the best AI preview result, photograph the item against a
                    plain background, or use a product photo from the
                    manufacturer&apos;s website.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Step: Name the item */}
          {step === "name" && previewData && (
            <div className="space-y-5 animate-fade-in">
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-sand-50 border border-sand-200">
                <img
                  src={previewData}
                  alt="Your item"
                  className="w-full h-full object-contain"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-charcoal-800 mb-2">
                  What is this item?
                </label>
                <input
                  type="text"
                  value={itemName}
                  onChange={(e) => setItemName(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleConfirm()}
                  placeholder="e.g. My grandmother's armchair, IKEA Kallax shelf..."
                  autoFocus
                  className="w-full px-4 py-3 bg-sand-50 border border-sand-200 rounded-xl text-sm text-charcoal-800 placeholder:text-sand-400 focus:outline-none focus:ring-2 focus:ring-sand-300 focus:border-transparent"
                />
                <p className="text-xs text-sand-400 mt-2">
                  This helps the AI understand and analyze the item better
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setStep("choose");
                    setPreviewData(null);
                    setItemName("");
                  }}
                  className="flex-1 py-3 border border-sand-300 text-sand-700 rounded-xl font-medium hover:bg-sand-50 transition-colors"
                >
                  Retake
                </button>
                <button
                  onClick={handleConfirm}
                  disabled={!itemName.trim()}
                  className={cn(
                    "flex-1 py-3 rounded-xl font-semibold transition-colors",
                    itemName.trim()
                      ? "bg-charcoal-800 text-white hover:bg-charcoal-900"
                      : "bg-sand-200 text-sand-400 cursor-not-allowed"
                  )}
                >
                  Place in Room
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
