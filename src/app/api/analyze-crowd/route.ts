import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

export async function POST(req: NextRequest) {
  try {
    const { image, mimeType } = await req.json();

    if (!image) {
      return NextResponse.json({ error: "No image provided" }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "Gemini API key is missing. Please set GEMINI_API_KEY in .env.local" }, { status: 500 });
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const prompt = "Analyze this image and accurately estimate the number of people in it. Look closely at the crowd density. Respond ONLY with a JSON object in this exact format: {\"count\": <number>}. Do not include any other text, reasoning, or markdown formatting.";

    const imageParts = [
      {
        inlineData: {
          data: image,
          mimeType: mimeType || "image/jpeg",
        },
      },
    ];

    const result = await model.generateContent([prompt, ...imageParts]);
    const response = await result.response;
    const text = response.text();
    
    let count = 0;
    try {
      const cleanText = text.replace(/```json/gi, "").replace(/```/gi, "").trim();
      const parsed = JSON.parse(cleanText);
      count = parsed.count || 0;
    } catch (e) {
      console.error("Failed to parse Gemini response:", text);
      const match = text.match(/\d+/);
      if (match) {
        count = parseInt(match[0], 10);
      }
    }

    return NextResponse.json({ count });
  } catch (error: any) {
    console.error("Error calling Gemini API:", error);
    return NextResponse.json({ error: error.message || "Failed to analyze image" }, { status: 500 });
  }
}
