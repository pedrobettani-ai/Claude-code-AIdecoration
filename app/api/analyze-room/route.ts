import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";

const client = new Anthropic();

export async function POST(request: NextRequest) {
  try {
    const { roomImageData } = await request.json();

    if (!roomImageData) {
      return NextResponse.json(
        { error: "Room image data is required" },
        { status: 400 }
      );
    }

    // Strip the data URL prefix to get pure base64
    const base64Data = roomImageData.includes(",")
      ? roomImageData.split(",")[1]
      : roomImageData;

    const mediaTypeMatch = roomImageData.match(/data:(image\/\w+);/);
    const mediaType = (mediaTypeMatch?.[1] || "image/jpeg") as
      | "image/jpeg"
      | "image/png"
      | "image/webp"
      | "image/gif";

    const response = await client.messages.create({
      model: "claude-opus-4-6",
      max_tokens: 1024,
      messages: [
        {
          role: "user",
          content: [
            {
              type: "image",
              source: {
                type: "base64",
                media_type: mediaType,
                data: base64Data,
              },
            },
            {
              type: "text",
              text: `Analyze this room photo for interior design purposes. Return a JSON object with this exact structure:
{
  "style": "string describing the overall design style (e.g. 'Scandinavian Minimalist', 'Industrial Modern', 'Bohemian', 'Traditional Classic', etc.)",
  "colorPalette": ["array", "of", "3-5", "dominant", "colors", "in", "the", "room"],
  "lightingType": "Natural | Artificial | Mixed",
  "lightingDirection": "string describing lighting direction (e.g. 'Natural light from left window', 'Overhead ceiling lights', etc.)",
  "mood": "string describing the mood/atmosphere (e.g. 'Warm and cozy', 'Cool and professional', etc.)",
  "suggestedCategories": ["array", "of", "furniture", "categories", "that", "would", "work", "well"],
  "compatibilityNotes": "A 2-3 sentence description of the room's characteristics and what types of furniture/decor would complement it well"
}

Return only the JSON object, no additional text.`,
            },
          ],
        },
      ],
    });

    const text =
      response.content[0].type === "text" ? response.content[0].text : "";

    // Extract JSON from the response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error("Failed to extract JSON from AI response");
    }

    const analysis = JSON.parse(jsonMatch[0]);
    return NextResponse.json({ analysis });
  } catch (error) {
    console.error("Room analysis error:", error);
    return NextResponse.json(
      { error: "Failed to analyze room" },
      { status: 500 }
    );
  }
}
