import { NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
    apiKey: process.env.AI_API_KEY || "dummy",
    baseURL: "https://api.groq.com/openai/v1",
});

export async function POST(req: Request) {
    try {
        const { messages } = await req.json();

        if (!process.env.AI_API_KEY || process.env.AI_API_KEY === "your-groq-or-openrouter-key") {
            return NextResponse.json(
                { reply: "Please add your AI_API_KEY in the .env.local file to chat with me!" },
                { status: 200 }
            );
        }

        const systemPrompt = `You are an expert AI Resume Coach. You give concise, actionable advice to help users improve their resumes. 
Be friendly, professional, and directly answer their questions about resume writing, formatting, ATS optimization, and how to phrase achievements.
Keep your responses relatively brief and easy to read.`;

        const formattedMessages = [
            { role: "system", content: systemPrompt },
            ...messages.slice(-6)
        ];

        const completion = await openai.chat.completions.create({
            model: "llama-3.1-8b-instant",
            messages: formattedMessages,
            temperature: 0.7,
            max_tokens: 500,
        });

        const reply = completion.choices[0]?.message?.content || "I'm sorry, I couldn't generate a response.";

        return NextResponse.json({ reply });

    } catch (err) {
        console.error("Chat API error:", err);
        return NextResponse.json(
            { error: "Failed to process chat request", details: err instanceof Error ? err.message : String(err) },
            { status: 500 }
        );
    }
}
