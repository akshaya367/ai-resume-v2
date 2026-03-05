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
    phone: string;
    location: string;
    linkedin?: string;
    github?: string;
    targetRole: string;
    experience: string;
    education: string;
    skills: string;
}): string {
    const skillList = data.skills
        .split(",")
        .map((s: string) => s.trim())
        .filter(Boolean);

    const contactLinks = [
        data.email,
        data.phone,
        data.location,
        data.linkedin && `[LinkedIn](${data.linkedin})`,
        data.github && `[GitHub](${data.github})`
    ].filter(Boolean).join(" | ");

    return `# ${data.fullName}
**${data.targetRole}**
${contactLinks}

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
        const { fullName, email, phone, location, linkedin, github, targetRole, experience, education, skills } = body;

        // Validation
        if (!fullName || !email || !phone || !location || !targetRole || !experience || !skills) {
            return NextResponse.json(
                { error: "All required fields must be provided (fullName, email, phone, location, targetRole, experience, skills)" },
                { status: 400 }
            );
        }

        let generatedResume = "";

        if (isAIConfigured()) {
            const prompt = `
You are a professional resume writer and ATS optimization expert.

Create a modern, highly concise, 1-page ATS-friendly professional resume using the details below.

Follow this strict structure EXACTLY using Markdown:

1. Header (Name as H1, Role as bold, then contact info on one line)
2. Professional Summary (MAX 2-3 strong lines)
3. Skills (1 concise comma-separated list or short bullet points)
4. Work Experience (Strictly bullet points with action verbs, keep it brief and impactful, MAX 3-4 bullets per job)
5. Projects (Optional, keep to 1-2 lines)
6. Education (formatted properly, 1 line if possible)

Rules:
- MUST keep the entire resume concise and easily fit on one page. Do NOT write too much data.
- Use powerful action verbs.
- Add quantified achievements if possible.
- Format cleanly using proper Markdown headings.
- No unnecessary explanation outside the resume content.

Candidate Details:
Name: ${fullName}
Role: ${targetRole}
Contact Info: Email: ${email} | Phone: ${phone} | Location: ${location} | LinkedIn: ${linkedin || 'N/A'} | GitHub: ${github || 'N/A'}
Education: ${education || "Not provided"}
Skills: ${skills}
Projects: ${body.projects || "Included in experience"}
Experience: ${experience}

Output ONLY the formatted resume in Markdown.
Tailor the resume specifically for the target job role: ${targetRole}.
Include relevant keywords for ATS optimization.
`;

            try {
                const completion = await openai.chat.completions.create({
                    model: "llama-3.1-8b-instant",
                    messages: [{ role: "user", content: prompt }],
                    temperature: 0.7,
                    max_tokens: 2000,
                });
                generatedResume = completion.choices[0]?.message?.content || "";
            } catch (err) {
                const aiError = err as Error;
                console.error("AI API Error:", aiError.message);
                // Fall back to template if AI fails
                generatedResume = generateFallbackResume({ fullName, email, phone, location, linkedin, github, targetRole, experience, education, skills });
            }
        } else {
            generatedResume = generateFallbackResume({ fullName, email, phone, location, linkedin, github, targetRole, experience, education, skills });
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
