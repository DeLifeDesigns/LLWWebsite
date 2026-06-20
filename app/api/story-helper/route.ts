import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";

const client = new Anthropic();

export async function POST(req: NextRequest) {
  try {
    const { guestName, relationship } = await req.json();

    const context = [
      guestName ? `Guest name: ${guestName}` : "",
      relationship ? `Relationship to Lyssa: ${relationship}` : "",
    ]
      .filter(Boolean)
      .join(". ");

    const response = await client.messages.create({
      model: "claude-opus-4-8",
      max_tokens: 512,
      messages: [
        {
          role: "user",
          content: `You are helping a guest write a heartfelt memory for Lyssa's 80th birthday memory book. The guest has uploaded a photo but hasn't written much about it yet.

${context ? `Context: ${context}.` : ""}

Generate 4 warm, specific questions that will help this guest recall and share the story behind their photo. Questions should feel personal and inviting — not clinical. Focus on: who was there, what was happening, how it felt, and why this moment matters.

Return ONLY a JSON array of 4 question strings, nothing else. Example format:
["Question 1?", "Question 2?", "Question 3?", "Question 4?"]`,
        },
      ],
    });

    const text =
      response.content[0].type === "text" ? response.content[0].text : "";

    let questions: string[] = [];
    try {
      questions = JSON.parse(text);
    } catch {
      // fallback: extract lines that look like questions
      questions = text
        .split("\n")
        .map((l) => l.replace(/^[\d\-\*\."\s]+/, "").replace(/[",]+$/, "").trim())
        .filter((l) => l.endsWith("?"))
        .slice(0, 4);
    }

    return NextResponse.json({ questions });
  } catch (error) {
    console.error("Story helper error:", error);
    return NextResponse.json(
      { error: "Could not generate questions. Please try again." },
      { status: 500 }
    );
  }
}
