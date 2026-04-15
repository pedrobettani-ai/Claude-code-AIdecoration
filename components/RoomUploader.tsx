"use client";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, ImageIcon, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface RoomUploaderProps {
  onUpload: (imageData: string) => void;
  isAnalyzing: boolean;
}

export default function RoomUploader({
  onUpload,
  isAnalyzing,
}: RoomUploaderProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const [isDragActive, setIsDragActive] = useState(false);

  const processFile = useCallback(
    (file: File) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const dataUrl = reader.result as string;
        setPreview(dataUrl);
        onUpload(dataUrl);
      };
      reader.readAsDataURL(file);
    },
    [onUpload]
  );

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        processFile(acceptedFiles[0]);
      }
    },
    [processFile]
  );

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: { "image/*": [".jpg", ".jpeg", ".png", ".webp", ".heic"] },
    maxFiles: 1,
    onDragEnter: () => setIsDragActive(true),
    onDragLeave: () => setIsDragActive(false),
  });

  if (preview) {
    return (
      <div className="relative w-full max-w-2xl mx-auto animate-fade-in">
        <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-sand-200">
          <img
            src={preview}
            alt="Your room"
            className="w-full object-cover max-h-[60vh]"
          />
          {isAnalyzing && (
            <div className="absolute inset-0 bg-charcoal-900/70 backdrop-blur-sm flex flex-col items-center justify-center gap-3">
              <Loader2 className="w-10 h-10 text-sand-300 animate-spin" />
              <p className="text-sand-100 font-medium text-lg">
                Analyzing your room...
              </p>
              <p className="text-sand-400 text-sm">
                Claude is reading your space
              </p>
            </div>
          )}
        </div>
        {!isAnalyzing && (
          <button
            {...getRootProps()}
            className="mt-4 text-sm text-sand-600 hover:text-sand-800 underline underline-offset-2 transition-colors block mx-auto"
          >
            <input {...getInputProps()} />
            Upload a different room
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div
        {...getRootProps()}
        className={cn(
          "relative border-2 border-dashed rounded-2xl p-16 text-center cursor-pointer transition-all duration-300",
          isDragActive
            ? "border-sand-500 bg-sand-50 scale-[1.02]"
            : "border-sand-300 bg-white hover:border-sand-400 hover:bg-sand-50/50"
        )}
      >
        <input {...getInputProps()} />

        <div className="flex flex-col items-center gap-4">
          <div
            className={cn(
              "w-20 h-20 rounded-full flex items-center justify-center transition-colors",
              isDragActive ? "bg-sand-200" : "bg-sand-100"
            )}
          >
            {isDragActive ? (
              <ImageIcon className="w-9 h-9 text-sand-600" />
            ) : (
              <Upload className="w-9 h-9 text-sand-500" />
            )}
          </div>

          <div>
            <p className="text-xl font-semibold text-charcoal-800">
              {isDragActive ? "Drop your room photo" : "Upload a room photo"}
            </p>
            <p className="mt-2 text-sand-600 text-sm">
              Drag & drop or click to browse
            </p>
            <p className="mt-1 text-sand-400 text-xs">
              JPG, PNG, WEBP — up to 20 MB
            </p>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <p className="text-center text-xs text-sand-400 mb-4 uppercase tracking-widest font-medium">
          Or try with a sample room
        </p>
        <div className="grid grid-cols-3 gap-3">
          {SAMPLE_ROOMS.map((room) => (
            <button
              key={room.label}
              onClick={() => {
                // Fetch and convert to data URL
                fetch(room.url)
                  .then((r) => r.blob())
                  .then((blob) => {
                    const reader = new FileReader();
                    reader.onloadend = () => {
                      const dataUrl = reader.result as string;
                      setPreview(dataUrl);
                      onUpload(dataUrl);
                    };
                    reader.readAsDataURL(blob);
                  })
                  .catch(() => {
                    // If fetch fails (CORS etc), use the URL directly as a fallback
                    setPreview(room.url);
                    onUpload(room.url);
                  });
              }}
              className="group relative rounded-xl overflow-hidden aspect-[4/3] shadow-sm hover:shadow-md transition-all duration-200"
            >
              <img
                src={room.url}
                alt={room.label}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="absolute bottom-2 left-0 right-0 text-center text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                {room.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

const SAMPLE_ROOMS = [
  {
    label: "Living Room",
    url: "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=800&h=600&fit=crop&auto=format",
  },
  {
    label: "Bedroom",
    url: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&h=600&fit=crop&auto=format",
  },
  {
    label: "Dining Room",
    url: "https://images.unsplash.com/photo-1617098900591-3f90928e8c54?w=800&h=600&fit=crop&auto=format",
  },
];
