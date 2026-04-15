import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";

const client = new Anthropic();

export async function POST(request: NextRequest) {
  try {
    const { roomImageData, itemImageData, itemName, placementInfo } =
      await request.json();

    if (!roomImageData || !itemImageData) {
      return NextResponse.json(
        { error: "Both room and item images are required" },
        { status: 400 }
      );
    }

    const roomBase64 = roomImageData.includes(",")
      ? roomImageData.split(",")[1]
      : roomImageData;
    const itemBase64 = itemImageData.includes(",")
      ? itemImageData.split(",")[1]
      : itemImageData;

    const roomMediaType = (
      roomImageData.match(/data:(image\/\w+);/)?.[1] || "image/jpeg"
    ) as "image/jpeg" | "image/png" | "image/webp" | "image/gif";
    const itemMediaType = (
      itemImageData.match(/data:(image\/\w+);/)?.[1] || "image/jpeg"
    ) as "image/jpeg" | "image/png" | "image/webp" | "image/gif";

    const placementContext = placementInfo
      ? `The user has tentatively placed the item at approximately ${placementInfo.xPercent}% from the left and ${placementInfo.yPercent}% from the top of the room image, at ${placementInfo.scalePercent}% scale.`
      : "";

    const response = await client.messages.create({
      model: "claude-opus-4-6",
      max_tokens: 1500,
      messages: [
        {
          role: "user",
          content: [
            {
              type: "text",
              text: `I'm designing a room and want to see how this furniture piece would look in my room. Here is the room photo first, followed by the furniture item photo.`,
            },
            {
              type: "image",
              source: {
                type: "base64",
                media_type: roomMediaType,
                data: roomBase64,
              },
            },
            {
              type: "image",
              source: {
                type: "base64",
                media_type: itemMediaType,
                data: itemBase64,
              },
            },
            {
              type: "text",
              text: `The furniture item is: ${itemName || "a furniture piece"}. ${placementContext}

Please analyze both images and return a JSON object with this exact structure:
{
  "compatibilityScore": number between 1-10,
  "compatibilityRating": "Poor | Fair | Good | Excellent",
  "styleMatch": "short string describing style compatibility",
  "colorHarmony": "short string describing color compatibility",
  "recommendedPlacement": {
    "zone": "string describing best placement zone (e.g. 'Against the north wall', 'In the corner near the window', etc.)",
    "xPercent": number 0-100 (horizontal position as % of room width from left),
    "yPercent": number 0-100 (vertical position as % of room height from top, higher = further from viewer),
    "scalePercent": number 10-100 (recommended scale as % of room width the item should occupy)
  },
  "lightingAdjustment": "string describing how the item's lighting should be adjusted to match room",
  "designTips": ["array", "of", "2-3", "specific", "design", "tips"],
  "overallAssessment": "2-3 sentence narrative assessment of how this item would look in this specific room"
}

Return only the JSON object, no additional text.`,
            },
          ],
        },
      ],
    });

    const text =
      response.content[0].type === "text" ? response.content[0].text : "";

    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error("Failed to extract JSON from AI response");
    }

    const preview = JSON.parse(jsonMatch[0]);
    return NextResponse.json({ preview });
  } catch (error) {
    console.error("Preview generation error:", error);
    return NextResponse.json(
      { error: "Failed to generate preview" },
      { status: 500 }
    );
  }
}
