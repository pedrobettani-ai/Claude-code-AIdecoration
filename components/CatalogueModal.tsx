"use client";

import { useState, useMemo } from "react";
import { X, Search, ChevronRight, Star } from "lucide-react";
import { CatalogueItem } from "@/lib/types";
import { CATALOGUE, CATEGORIES, searchCatalogue } from "@/lib/catalogue";
import { formatPrice, cn } from "@/lib/utils";

interface CatalogueModalProps {
  onSelect: (item: CatalogueItem) => void;
  onClose: () => void;
}

export default function CatalogueModal({
  onSelect,
  onClose,
}: CatalogueModalProps) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedItem, setSelectedItem] = useState<CatalogueItem | null>(null);

  const displayItems = useMemo(() => {
    if (searchQuery.trim()) return searchCatalogue(searchQuery);
    if (activeCategory === "All") return CATALOGUE;
    return CATALOGUE.filter((item) => item.category === activeCategory);
  }, [activeCategory, searchQuery]);

  const handleSelect = (item: CatalogueItem) => {
    setSelectedItem(item);
  };

  const handleConfirm = () => {
    if (selectedItem) {
      onSelect(selectedItem);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-charcoal-900/60 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-5xl max-h-[90vh] flex flex-col mx-4 animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-sand-200">
          <div>
            <h2 className="text-xl font-bold text-charcoal-800">
              Browse Catalogue
            </h2>
            <p className="text-sm text-sand-500 mt-0.5">
              {displayItems.length} items available
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full hover:bg-sand-100 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5 text-sand-600" />
          </button>
        </div>

        {/* Search */}
        <div className="px-6 py-3 border-b border-sand-100">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-sand-400" />
            <input
              type="text"
              placeholder="Search sofas, chairs, tables..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-sand-50 border border-sand-200 rounded-xl text-sm text-charcoal-800 placeholder:text-sand-400 focus:outline-none focus:ring-2 focus:ring-sand-300 focus:border-transparent"
            />
          </div>
        </div>

        {/* Categories */}
        {!searchQuery && (
          <div className="px-6 py-3 border-b border-sand-100 flex gap-2 overflow-x-auto scrollbar-hide">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-medium transition-all",
                  activeCategory === cat
                    ? "bg-charcoal-800 text-white"
                    : "bg-sand-100 text-sand-700 hover:bg-sand-200"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {/* Content */}
        <div className="flex flex-1 min-h-0">
          {/* Grid */}
          <div className="flex-1 overflow-y-auto p-6">
            {displayItems.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-48 text-sand-400">
                <Search className="w-10 h-10 mb-3 opacity-50" />
                <p className="font-medium">No items found</p>
                <p className="text-sm mt-1">Try a different search term</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {displayItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleSelect(item)}
                    className={cn(
                      "group text-left rounded-xl overflow-hidden border-2 transition-all duration-200 hover:shadow-lg",
                      selectedItem?.id === item.id
                        ? "border-charcoal-800 shadow-lg scale-[1.02]"
                        : "border-transparent hover:border-sand-300"
                    )}
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-sand-50">
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src =
                            "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=300&fit=crop";
                        }}
                      />
                    </div>
                    <div className="p-3">
                      <p className="text-xs text-sand-500 font-medium uppercase tracking-wide">
                        {item.brand}
                      </p>
                      <p className="text-sm font-semibold text-charcoal-800 mt-0.5 leading-tight">
                        {item.name}
                      </p>
                      <p className="text-sm font-bold text-sand-700 mt-1">
                        {formatPrice(item.price)}
                      </p>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {item.style.slice(0, 2).map((s) => (
                          <span
                            key={s}
                            className="text-xs bg-sand-100 text-sand-600 px-2 py-0.5 rounded-full"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Item Detail Panel */}
          {selectedItem && (
            <div className="w-72 border-l border-sand-200 p-5 flex flex-col gap-4 overflow-y-auto animate-fade-in">
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-sand-50">
                <img
                  src={selectedItem.imageUrl}
                  alt={selectedItem.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=300&fit=crop";
                  }}
                />
              </div>

              <div>
                <p className="text-xs text-sand-500 font-medium uppercase tracking-widest">
                  {selectedItem.brand}
                </p>
                <h3 className="text-lg font-bold text-charcoal-800 mt-1">
                  {selectedItem.name}
                </h3>
                <p className="text-2xl font-bold text-sand-700 mt-1">
                  {formatPrice(selectedItem.price)}
                </p>
              </div>

              <p className="text-sm text-sand-600 leading-relaxed">
                {selectedItem.description}
              </p>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-sand-500">Material</span>
                  <span className="text-charcoal-800 font-medium text-right max-w-[60%]">
                    {selectedItem.material}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sand-500">Dimensions</span>
                  <span className="text-charcoal-800 font-medium">
                    {selectedItem.dimensions.widthCm} ×{" "}
                    {selectedItem.dimensions.depthCm} ×{" "}
                    {selectedItem.dimensions.heightCm} cm
                  </span>
                </div>
              </div>

              <div>
                <p className="text-xs text-sand-500 mb-2">Available colors</p>
                <div className="flex flex-wrap gap-1">
                  {selectedItem.colors.map((c) => (
                    <span
                      key={c}
                      className="text-xs bg-sand-100 text-sand-700 px-2 py-0.5 rounded-full"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              <button
                onClick={handleConfirm}
                className="w-full flex items-center justify-center gap-2 py-3 bg-charcoal-800 text-white rounded-xl font-semibold hover:bg-charcoal-900 transition-colors mt-auto"
              >
                Place in Room
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
