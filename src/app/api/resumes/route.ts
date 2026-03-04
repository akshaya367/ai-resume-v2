import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

function isSupabaseConfigured(): boolean {
    return (
        !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
        process.env.NEXT_PUBLIC_SUPABASE_URL !== "https://your-project.supabase.co"
    );
}

// ── GET: List all resumes ────────────────────────────
export async function GET() {
    try {
        if (!isSupabaseConfigured()) {
            return NextResponse.json({
                resumes: [],
                message: "Supabase not configured. Resumes are stored in memory only during this session.",
            });
        }

        const { data, error } = await supabase
            .from("resumes")
            .select("id, name, input_data, created_at")
            .order("created_at", { ascending: false });

        if (error) {
            console.error("Supabase list error:", error);
            throw new Error(error.message);
        }

        return NextResponse.json({ resumes: data || [] });
    } catch (err) {
        const error = err as Error;
        console.error("GET /api/resumes error:", error);
        return NextResponse.json(
            { error: error.message || "Internal server error" },
            { status: 500 }
        );
    }
}

// ── DELETE: Delete a resume by ID ────────────────────
export async function DELETE(req: Request) {
    try {
        const { searchParams } = new URL(req.url);
        const id = searchParams.get("id");

        if (!id) {
            return NextResponse.json({ error: "Missing 'id' parameter" }, { status: 400 });
        }

        if (!isSupabaseConfigured()) {
            return NextResponse.json({ error: "Supabase not configured" }, { status: 400 });
        }

        const { error } = await supabase.from("resumes").delete().eq("id", id);

        if (error) {
            console.error("Supabase delete error:", error);
            throw new Error(error.message);
        }

        return NextResponse.json({ success: true });
    } catch (err) {
        const error = err as Error;
        console.error("DELETE /api/resumes error:", error);
        return NextResponse.json(
            { error: error.message || "Internal server error" },
            { status: 500 }
        );
    }
}
