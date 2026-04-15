"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Sparkles, ArrowRight, Eye, Palette, Layers } from "lucide-react";
import RoomUploader from "@/components/RoomUploader";

export default function HomePage() {
  const router = useRouter();
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleRoomUpload = async (imageData: string) => {
    // Store the room image in sessionStorage to pass to the decorate page
    try {
      sessionStorage.setItem("roomImageData", imageData);
    } catch {
      // If sessionStorage quota exceeded (very large images), store a compressed version
      console.warn("Could not store full image, will use URL");
    }

    setIsAnalyzing(true);

    // Trigger room analysis before navigating
    try {
      const response = await fetch("/api/analyze-room", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ roomImageData: imageData }),
      });

      if (response.ok) {
        const { analysis } = await response.json();
        sessionStorage.setItem("roomAnalysis", JSON.stringify(analysis));
      }
    } catch {
      // Analysis failed, that's OK - user can still decorate
      console.warn("Room analysis failed, continuing without it");
    }

    setIsAnalyzing(false);
    router.push("/decorate");
  };

  return (
    <main className="min-h-screen flex flex-col">
      {/* Nav */}
      <nav className="px-6 py-4 flex items-center justify-between border-b border-sand-200/80 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-charcoal-800 rounded-lg flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-sand-300" />
          </div>
          <span className="font-bold text-charcoal-800 text-lg tracking-tight">
            DecorAI
          </span>
        </div>
        <a
          href="https://github.com"
          className="text-sm text-sand-500 hover:text-sand-700 transition-colors"
        >
          GitHub
        </a>
      </nav>

      {/* Hero */}
      <section className="px-6 pt-16 pb-10 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-sand-100 border border-sand-200 rounded-full px-4 py-1.5 text-sm text-sand-700 font-medium mb-6">
          <Sparkles className="w-3.5 h-3.5 text-sand-500" />
          Powered by Claude AI
        </div>

        <h1 className="text-5xl font-bold text-charcoal-800 leading-tight tracking-tight">
          See it in your room{" "}
          <span className="relative inline-block">
            <span className="text-sand-600">before you buy</span>
            <svg
              className="absolute -bottom-2 left-0 w-full"
              viewBox="0 0 200 12"
              fill="none"
            >
              <path
                d="M2 8 C40 2, 100 10, 198 4"
                stroke="rgb(176 141 96)"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h1>

        <p className="mt-6 text-lg text-sand-600 leading-relaxed max-w-xl mx-auto">
          Upload a photo of your room, pick furniture from our catalogue or add
          your own items — then let AI show you exactly how it would look.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-6 text-sm text-sand-500">
          <Feature icon={<Eye className="w-4 h-4" />} text="Realistic preview" />
          <span className="hidden sm:block text-sand-300">·</span>
          <Feature
            icon={<Palette className="w-4 h-4" />}
            text="AI style matching"
          />
          <span className="hidden sm:block text-sand-300">·</span>
          <Feature
            icon={<Layers className="w-4 h-4" />}
            text="Any furniture item"
          />
        </div>
      </section>

      {/* Upload */}
      <section className="px-6 pb-16 flex-1">
        <RoomUploader onUpload={handleRoomUpload} isAnalyzing={isAnalyzing} />
      </section>

      {/* How it works */}
      <section className="bg-white border-t border-sand-200 px-6 py-14">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-charcoal-800 text-center mb-10">
            How it works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {STEPS.map((step, i) => (
              <div key={i} className="flex flex-col items-center text-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-sand-100 flex items-center justify-center text-2xl">
                  {step.emoji}
                </div>
                <div className="w-6 h-6 rounded-full bg-charcoal-800 text-white text-xs font-bold flex items-center justify-center -mt-8 self-end mr-6">
                  {i + 1}
                </div>
                <h3 className="font-semibold text-charcoal-800">{step.title}</h3>
                <p className="text-sm text-sand-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-6 border-t border-sand-200 text-center">
        <p className="text-sm text-sand-400">
          DecorAI — AI-powered interior design visualization
        </p>
      </footer>
    </main>
  );
}

function Feature({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <span className="flex items-center gap-1.5">
      <span className="text-sand-400">{icon}</span>
      {text}
    </span>
  );
}

const STEPS = [
  {
    emoji: "📷",
    title: "Upload your room",
    description:
      "Take a photo of any room in your home. The clearer the photo, the better the visualization.",
  },
  {
    emoji: "🛋️",
    title: "Choose your furniture",
    description:
      "Browse our curated catalogue or add your own item — take a photo or pick from your gallery.",
  },
  {
    emoji: "✨",
    title: "See it with AI",
    description:
      "Position the item, then let Claude analyze style compatibility and show you how it fits.",
  },
];
