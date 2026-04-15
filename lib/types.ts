export interface CatalogueItem {
  id: string;
  name: string;
  brand: string;
  category: string;
  subcategory?: string;
  description: string;
  price: number;
  imageUrl: string;
  dimensions: {
    widthCm: number;
    heightCm: number;
    depthCm: number;
  };
  colors: string[];
  style: string[];
  material: string;
}

export interface RoomAnalysis {
  style: string;
  colorPalette: string[];
  lightingType: string;
  lightingDirection: string;
  mood: string;
  suggestedCategories: string[];
  compatibilityNotes: string;
}

export interface PlacementSuggestion {
  recommendedZone: string;
  xPercent: number;
  yPercent: number;
  scalePercent: number;
  reasoning: string;
  compatibilityScore: number;
  compatibilityNotes: string;
}

export interface PlacedItem {
  id: string;
  source: "catalogue" | "manual";
  catalogueItem?: CatalogueItem;
  customName?: string;
  imageUrl: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  isSelected: boolean;
}

export interface DecorationState {
  roomImageData: string | null;
  roomAnalysis: RoomAnalysis | null;
  placedItems: PlacedItem[];
  selectedItemId: string | null;
  isAnalyzing: boolean;
  isMerging: boolean;
  mergedImageData: string | null;
}

export type AppStep = "upload" | "choose" | "decorate";
