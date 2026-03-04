"use client";

import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import { Download, ChevronLeft, Sparkles } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function ResumePage() {
    const params = useParams();
    const id = params?.id as string;
    const [resumeData, setResumeData] = useState<Record<string, unknown> | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!id) return;

        const fetchResume = async () => {
            try {
                const res = await fetch(`/api/generate?id=${id}`);
                const data = await res.json();
                setResumeData(data);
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
        <div className="min-h-screen py-10 px-4 sm:px-12 md:px-24">
            <div className="max-w-4xl mx-auto">
                <div className="flex items-center justify-between mb-8 print:hidden">
                    <Link href="/builder" className="inline-flex items-center gap-2 text-neutral-400 hover:text-white transition-colors">
                        <ChevronLeft className="w-4 h-4" />
                        Back to Builder
                    </Link>
                    <button
                        onClick={() => window.print()}
                        className="inline-flex items-center gap-2 bg-gradient-to-r from-brand to-fuchsia-600 text-white px-5 py-2.5 rounded-xl hover:opacity-90 transition-opacity shadow-[0_0_20px_-5px_rgba(139,92,246,0.6)] cursor-pointer"
                    >
                        <Download className="w-4 h-4" />
                        Export PDF
                    </button>
                </div>

                <div className="bg-white text-black p-10 sm:p-16 rounded-3xl shadow-[0_0_50px_-15px_rgba(255,255,255,0.2)] print:shadow-none print:p-0">
                    <div className="prose prose-neutral max-w-none 
                          prose-headings:font-bold prose-headings:tracking-tight 
                          prose-h1:text-4xl prose-h1:mb-2 prose-h1:text-center
                          prose-h2:text-2xl prose-h2:mt-8 prose-h2:border-b-2 prose-h2:border-neutral-200 prose-h2:pb-2
                          prose-p:text-neutral-700 prose-p:leading-relaxed
                          prose-a:text-brand prose-a:no-underline hover:prose-a:underline
                          prose-ul:text-neutral-700 prose-li:marker:text-brand">
                        <ReactMarkdown>{resumeData.generated_resume as string}</ReactMarkdown>
                    </div>
                </div>
            </div>
        </div>
    );
}
