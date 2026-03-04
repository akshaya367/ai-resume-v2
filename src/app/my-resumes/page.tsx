"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, Trash2, ExternalLink, Plus, Clock, Loader2, Inbox } from "lucide-react";

interface Resume {
    id: string;
    name: string;
    input_data: {
        targetRole?: string;
        skills?: string;
    };
    created_at: string;
}

const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
    }),
    exit: { opacity: 0, scale: 0.95, transition: { duration: 0.2 } },
};

export default function MyResumesPage() {
    const [resumes, setResumes] = useState<Resume[]>([]);
    const [loading, setLoading] = useState(true);
    const [deleting, setDeleting] = useState<string | null>(null);

    useEffect(() => {
        fetchResumes();
    }, []);

    const fetchResumes = async () => {
        try {
            const res = await fetch("/api/resumes");
            const data = await res.json();
            setResumes(data.resumes || []);
        } catch (err) {
            console.error("Failed to fetch resumes:", err);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this resume?")) return;
        setDeleting(id);
        try {
            await fetch(`/api/resumes?id=${id}`, { method: "DELETE" });
            setResumes((prev) => prev.filter((r) => r.id !== id));
        } catch (err) {
            console.error("Failed to delete:", err);
        } finally {
            setDeleting(null);
        }
    };

    const formatDate = (dateStr: string) => {
        return new Date(dateStr).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
        });
    };

    return (
        <div className="min-h-screen py-12 px-4 sm:px-8 relative">
            <div className="glow-orb w-[400px] h-[400px] bg-brand/10 top-10 left-[10%]" />
            <div className="glow-orb w-[300px] h-[300px] bg-fuchsia-600/6 bottom-10 right-[10%]" />

            <div className="max-w-5xl mx-auto relative z-10">
                {/* Header */}
                <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    animate="visible"
                    custom={0}
                    className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10"
                >
                    <div>
                        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
                            My <span className="text-brand-light">Resumes</span>
                        </h1>
                        <p className="text-neutral-400 mt-2 text-sm">
                            All your AI-generated resumes in one place.
                        </p>
                    </div>
                    <Link
                        href="/builder"
                        className="inline-flex items-center gap-2 px-6 py-3 btn-brand text-white text-sm font-semibold rounded-xl cursor-pointer"
                    >
                        <Plus className="w-4 h-4" />
                        Create New
                    </Link>
                </motion.div>

                {/* Content */}
                {loading ? (
                    <div className="flex flex-col items-center justify-center py-32 gap-4">
                        <Loader2 className="w-8 h-8 animate-spin text-brand" />
                        <p className="text-neutral-400">Loading your resumes...</p>
                    </div>
                ) : resumes.length === 0 ? (
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        animate="visible"
                        custom={1}
                        className="flex flex-col items-center justify-center py-32 gap-6"
                    >
                        <div className="p-6 rounded-full glass-card">
                            <Inbox className="w-12 h-12 text-neutral-500" />
                        </div>
                        <div className="text-center">
                            <h3 className="text-xl font-semibold text-white mb-2">No resumes yet</h3>
                            <p className="text-neutral-400 text-sm mb-6">
                                Create your first AI-powered resume in seconds.
                            </p>
                            <Link
                                href="/builder"
                                className="inline-flex items-center gap-2 px-8 py-3 btn-brand text-white text-sm font-semibold rounded-xl cursor-pointer"
                            >
                                <Plus className="w-4 h-4" />
                                Create Your First Resume
                            </Link>
                        </div>
                    </motion.div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                        <AnimatePresence>
                            {resumes.map((resume, i) => (
                                <motion.div
                                    key={resume.id}
                                    variants={fadeUp}
                                    initial="hidden"
                                    animate="visible"
                                    exit="exit"
                                    custom={i}
                                    layout
                                    className="glass-card glass-card-hover rounded-2xl p-6 flex flex-col gap-4 transition-all duration-300"
                                >
                                    {/* Icon and role */}
                                    <div className="flex items-start justify-between">
                                        <div className="p-2.5 bg-brand/10 rounded-xl border border-brand/20">
                                            <FileText className="w-5 h-5 text-brand-light" />
                                        </div>
                                        <div className="flex items-center gap-1 text-xs text-neutral-500">
                                            <Clock className="w-3 h-3" />
                                            {formatDate(resume.created_at)}
                                        </div>
                                    </div>

                                    {/* Details */}
                                    <div className="flex-1">
                                        <h3 className="text-lg font-semibold text-white truncate">
                                            {resume.name}
                                        </h3>
                                        {resume.input_data?.targetRole && (
                                            <p className="text-sm text-neutral-400 mt-1 truncate">
                                                {resume.input_data.targetRole}
                                            </p>
                                        )}
                                        {resume.input_data?.skills && (
                                            <div className="flex flex-wrap gap-1.5 mt-3">
                                                {resume.input_data.skills
                                                    .split(",")
                                                    .slice(0, 3)
                                                    .map((skill, j) => (
                                                        <span
                                                            key={j}
                                                            className="px-2 py-0.5 text-xs rounded-md bg-white/5 border border-white/10 text-neutral-400"
                                                        >
                                                            {skill.trim()}
                                                        </span>
                                                    ))}
                                                {resume.input_data.skills.split(",").length > 3 && (
                                                    <span className="px-2 py-0.5 text-xs rounded-md bg-white/5 text-neutral-500">
                                                        +{resume.input_data.skills.split(",").length - 3}
                                                    </span>
                                                )}
                                            </div>
                                        )}
                                    </div>

                                    {/* Actions */}
                                    <div className="flex items-center gap-2 pt-3 border-t border-white/5">
                                        <Link
                                            href={`/resume/${resume.id}`}
                                            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-white bg-brand/15 hover:bg-brand/25 border border-brand/20 rounded-xl transition-colors cursor-pointer"
                                        >
                                            <ExternalLink className="w-3.5 h-3.5" />
                                            View
                                        </Link>
                                        <button
                                            onClick={() => handleDelete(resume.id)}
                                            disabled={deleting === resume.id}
                                            className="inline-flex items-center justify-center p-2 text-neutral-500 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-colors disabled:opacity-50 cursor-pointer"
                                            title="Delete resume"
                                        >
                                            {deleting === resume.id ? (
                                                <Loader2 className="w-4 h-4 animate-spin" />
                                            ) : (
                                                <Trash2 className="w-4 h-4" />
                                            )}
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                )}
            </div>
        </div>
    );
}
