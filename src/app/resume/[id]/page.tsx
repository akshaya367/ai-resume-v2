"use client";

import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import { Download, ChevronLeft, Sparkles } from "lucide-react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import ResumeChatAssistant from "@/components/ResumeChatAssistant";
import { Pencil, FileText, Palette } from "lucide-react";

const TEMPLATES = {
    minimal: `
        prose-headings:font-bold prose-headings:tracking-tight 
        prose-h1:text-4xl prose-h1:mb-2 prose-h1:text-center prose-h1:text-black
        prose-h2:text-xl prose-h2:mt-6 prose-h2:border-b prose-h2:border-black prose-h2:pb-2 prose-h2:uppercase tracking-wider
        prose-p:text-neutral-800 prose-p:leading-relaxed
        prose-a:text-black prose-a:underline
        prose-ul:text-neutral-800 prose-li:marker:text-black prose-li:my-0.5
    `,
    creative: `
        prose-headings:font-extrabold prose-headings:tracking-tighter
        prose-h1:text-5xl prose-h1:mb-2 prose-h1:text-left prose-h1:text-transparent prose-h1:bg-clip-text prose-h1:bg-gradient-to-r prose-h1:from-brand prose-h1:to-fuchsia-600
        prose-h2:text-2xl prose-h2:mt-6 prose-h2:text-brand prose-h2:border-b-2 prose-h2:border-brand/20 prose-h2:pb-2
        prose-p:text-neutral-700 prose-p:leading-relaxed font-sans
        prose-a:text-brand prose-a:no-underline hover:prose-a:underline
        prose-ul:text-neutral-700 prose-li:marker:text-fuchsia-500 prose-li:my-1
    `,
    executive: `
        prose-headings:font-serif prose-headings:font-bold 
        prose-h1:text-4xl prose-h1:mb-1 prose-h1:text-center prose-h1:text-slate-900
        prose-h2:text-xl prose-h2:mt-5 prose-h2:border-b-[3px] prose-h2:border-slate-800 prose-h2:pb-1 prose-h2:text-slate-800 prose-h2:uppercase
        prose-p:text-slate-800 prose-p:leading-relaxed font-serif
        prose-a:text-slate-600 prose-a:underline
        prose-ul:text-slate-800 prose-li:marker:text-slate-800 prose-li:my-0 font-serif
    `
};

export default function ResumePage() {
    const params = useParams();
    const searchParams = useSearchParams();
    const id = params?.id as string;
    const initialTemplate = (searchParams?.get("template") as keyof typeof TEMPLATES) || 'minimal';

    const [resumeData, setResumeData] = useState<Record<string, unknown> | null>(null);
    const [loading, setLoading] = useState(true);
    const [isEditing, setIsEditing] = useState(false);
    const [editableContent, setEditableContent] = useState("");
    const [template, setTemplate] = useState<keyof typeof TEMPLATES>(initialTemplate);

    useEffect(() => {
        if (!id) return;

        const fetchResume = async () => {
            try {
                const res = await fetch(`/api/generate?id=${id}`);
                const data = await res.json();
                setResumeData(data);
                if (data?.generated_resume) {
                    setEditableContent(data.generated_resume);
                }
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchResume();
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center text-white space-y-4">
                <Sparkles className="w-10 h-10 animate-bounce text-brand" />
                <p className="text-xl font-medium tracking-wide">Polishing your resume...</p>
            </div>
        );
    }

    if (!resumeData || resumeData.error) {
        return (
            <div className="min-h-screen flex items-center justify-center text-red-400">
                <div className="glass p-8 rounded-3xl text-center shadow-xl">
                    <p className="text-xl font-semibold mb-4 text-white">Oops! Resume not found.</p>
                    <Link href="/builder" className="inline-block text-white bg-brand px-6 py-3 rounded-full hover:bg-brand-light transition-colors">
                        Start Over
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen py-6 px-4 sm:px-8 md:px-12 flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between mb-6 print:hidden">
                <Link href="/builder" className="inline-flex items-center gap-2 text-neutral-400 hover:text-white transition-colors">
                    <ChevronLeft className="w-4 h-4" />
                    Back to Builder
                </Link>
                <div className="flex items-center gap-4">
                    <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Palette className="w-4 h-4 text-brand" />
                        </div>
                        <select
                            value={template}
                            onChange={(e) => setTemplate(e.target.value as keyof typeof TEMPLATES)}
                            className="bg-white/5 border border-white/10 text-white text-sm rounded-xl pl-10 pr-4 py-2.5 outline-none focus:ring-2 focus:ring-brand/50 appearance-none cursor-pointer hover:bg-white/10 transition-colors shadow-lg"
                        >
                            <option value="minimal" className="bg-neutral-900">Minimal Template</option>
                            <option value="creative" className="bg-neutral-900">Creative Template</option>
                            <option value="executive" className="bg-neutral-900">Executive Template</option>
                        </select>
                    </div>
                    <button
                        onClick={() => setIsEditing(!isEditing)}
                        className="inline-flex items-center gap-2 bg-white/5 border border-white/10 text-white px-5 py-2.5 rounded-xl hover:bg-white/10 transition-colors shadow-lg"
                    >
                        {isEditing ? (
                            <>
                                <FileText className="w-4 h-4" />
                                Preview Resume
                            </>
                        ) : (
                            <>
                                <Pencil className="w-4 h-4" />
                                Edit Manually
                            </>
                        )}
                    </button>
                    <button
                        onClick={() => window.print()}
                        className="inline-flex items-center gap-2 bg-gradient-to-r from-brand to-fuchsia-600 text-white px-5 py-2.5 rounded-xl hover:opacity-90 transition-opacity shadow-[0_0_20px_-5px_rgba(139,92,246,0.6)] cursor-pointer"
                    >
                        <Download className="w-4 h-4" />
                        Export PDF
                    </button>
                </div>
            </div>

            {/* Split View Layout */}
            <div className="flex flex-col lg:flex-row gap-8 flex-1">
                {/* Left Side: Resume View or Editor */}
                <div className="flex-1 lg:w-2/3 max-w-4xl mx-auto w-full flex flex-col">
                    <div className="flex-1 bg-white text-black p-8 sm:p-12 rounded-3xl shadow-[0_0_50px_-15px_rgba(255,255,255,0.2)] print:shadow-none print:p-0 relative group min-h-[700px]">
                        {isEditing ? (
                            <textarea
                                value={editableContent}
                                onChange={(e) => setEditableContent(e.target.value)}
                                className="w-full h-full min-h-[700px] p-6 text-sm font-mono bg-neutral-100 text-neutral-900 border-2 border-brand/50 rounded-2xl focus:outline-none focus:ring-4 focus:ring-brand/20 resize-none selection:bg-brand/30"
                            />
                        ) : (
                            <div className={`prose prose-neutral max-w-none ${TEMPLATES[template]}`}>
                                <ReactMarkdown>{editableContent || (resumeData?.generated_resume as string)}</ReactMarkdown>
                            </div>
                        )}
                    </div>
                </div>

                {/* Right Side: AI Assistant Sidebar */}
                <div className="lg:w-1/3 flex flex-col print:hidden h-[700px] lg:h-auto lg:sticky lg:top-8">
                    <ResumeChatAssistant />
                </div>
            </div>
        </div>
    );
}
