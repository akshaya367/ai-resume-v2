import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import OpenAI from "openai";

// Initialize AI client — works with Groq, OpenRouter, or any OpenAI-compatible API
const openai = new OpenAI({
    apiKey: process.env.AI_API_KEY || "dummy",
    baseURL: "https://api.groq.com/openai/v1",
});

// In-memory fallback when Supabase is not configured
const mockDB = new Map<string, Record<string, unknown>>();

function isSupabaseConfigured(): boolean {
    return (
        !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
        process.env.NEXT_PUBLIC_SUPABASE_URL !== "https://your-project.supabase.co"
    );
}

function isAIConfigured(): boolean {
    return (
        !!process.env.AI_API_KEY &&
        process.env.AI_API_KEY !== "your-groq-or-openrouter-key"
    );
}

function generateFallbackResume(data: {
    fullName: string;
    email: string;
    targetRole: string;
    experience: string;
    education: string;
    skills: string;
}): string {
    const skillList = data.skills
        .split(",")
        .map((s: string) => s.trim())
        .filter(Boolean);

    return `# ${data.fullName}
**${data.email}** | **${data.targetRole}**

---

## Professional Summary
Results-driven ${data.targetRole} with a strong background in modern technologies and a passion for building scalable, high-quality solutions. Committed to continuous learning and delivering measurable business impact.

---

## Experience
${data.experience}

---

## Education
${data.education || "Not specified"}

---

## Skills
${skillList.map((s) => `• ${s}`).join("\n")}

---

> ⚡ *This is a preview resume. Add a valid \`AI_API_KEY\` in your \`.env.local\` to unlock full AI-powered resume generation with Groq!*
`;
}

// ── POST: Generate a new resume ──────────────────────
export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { fullName, email, targetRole, experience, education, skills } = body;

        // Validation
        if (!fullName || !email || !targetRole || !experience || !skills) {
            return NextResponse.json(
                { error: "All fields are required (fullName, email, targetRole, experience, skills)" },
                { status: 400 }
            );
        }

        let generatedResume = "";

        if (isAIConfigured()) {
            const prompt = `
You are a professional resume writer and ATS optimization expert.

Create a modern, ATS-friendly professional resume using the details below.

Follow this strict structure:

1. Professional Summary (3-4 strong lines)
2. Skills (bullet points)
3. Education (formatted properly)
4. Projects (with impact and measurable results)
5. Work Experience (bullet points with action verbs and achievements)

Rules:
- Use powerful action verbs
- Make it concise and professional
- Add quantified achievements if possible
- Format cleanly using proper headings
- No unnecessary explanation outside resume

Candidate Details:
Name: ${fullName}
Email: ${email}
Target Job Role: ${targetRole}
Education: ${education || "Not provided"}
Skills: ${skills}
Projects: ${body.projects || "Included in experience"}
Experience: ${experience}

Output only the formatted resume.
Tailor the resume specifically for the target job role: ${targetRole}.
Include relevant keywords for ATS optimization.
`;

            try {
                const completion = await openai.chat.completions.create({
                    model: "llama3-8b-8192",
                    messages: [{ role: "user", content: prompt }],
                    temperature: 0.7,
                    max_tokens: 2000,
                });
                generatedResume = completion.choices[0]?.message?.content || "";
            } catch (err) {
                const aiError = err as Error;
                console.error("AI API Error:", aiError.message);
                // Fall back to template if AI fails
                generatedResume = generateFallbackResume({ fullName, email, targetRole, experience, education, skills });
            }
        } else {
            generatedResume = generateFallbackResume({ fullName, email, targetRole, experience, education, skills });
        }

        const id = crypto.randomUUID();
        const record = {
            id,
            name: fullName,
            input_data: body,
            generated_resume: generatedResume,
            created_at: new Date().toISOString(),
        };

        if (isSupabaseConfigured()) {
            const { data, error } = await supabase
                .from("resumes")
                .insert([record])
                .select()
                .single();

            if (error) {
                console.error("Supabase insert error:", error);
                throw new Error("Database error: " + error.message);
            }

            return NextResponse.json({ id: data.id });
        } else {
            // In-memory fallback
            mockDB.set(id, record);
            return NextResponse.json({ id });
        }
    } catch (err) {
        const error = err as Error;
        console.error("POST /api/generate error:", error);
        return NextResponse.json(
            { error: error.message || "Internal server error" },
            { status: 500 }
        );
    }
}

// ── GET: Retrieve a resume by ID ─────────────────────
export async function GET(req: Request) {
    try {
        const { searchParams } = new URL(req.url);
        const id = searchParams.get("id");

        if (!id) {
            return NextResponse.json({ error: "Missing 'id' parameter" }, { status: 400 });
        }

        if (isSupabaseConfigured()) {
            const { data, error } = await supabase
                .from("resumes")
                .select("*")
                .eq("id", id)
                .single();

            if (error || !data) {
                return NextResponse.json({ error: "Resume not found" }, { status: 404 });
            }

            return NextResponse.json(data);
        } else {
            const resume = mockDB.get(id);
            if (resume) return NextResponse.json(resume);
            return NextResponse.json({ error: "Resume not found in local storage" }, { status: 404 });
        }
    } catch (err) {
        const error = err as Error;
        console.error("GET /api/generate error:", error);
        return NextResponse.json(
            { error: error.message || "Internal server error" },
            { status: 500 }
        );
    }
}
