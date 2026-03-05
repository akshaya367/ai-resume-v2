"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Sparkles, Send, User, Mail, Briefcase, BookOpen, Code, GraduationCap, MapPin, Phone, Linkedin, Github, Palette } from "lucide-react";
import { motion } from "framer-motion";

const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
    }),
};

interface FormField {
    name: string;
    label: string;
    icon: React.ReactNode;
    placeholder: string;
    type: "input" | "textarea" | "email" | "select";
    options?: { label: string; value: string }[];
    rows?: number;
    half?: boolean;
    required?: boolean;
}

const fields: FormField[] = [
    { name: "fullName", label: "Full Name", icon: <User className="w-4 h-4" />, placeholder: "John Doe", type: "input", half: true, required: true },
    { name: "email", label: "Email Address", icon: <Mail className="w-4 h-4" />, placeholder: "john@example.com", type: "email", half: true, required: true },
    { name: "phone", label: "Phone Number", icon: <Phone className="w-4 h-4" />, placeholder: "+1 (555) 000-0000", type: "input", half: true, required: true },
    { name: "location", label: "Location", icon: <MapPin className="w-4 h-4" />, placeholder: "New York, NY", type: "input", half: true, required: true },
    { name: "linkedin", label: "LinkedIn URL (Optional)", icon: <Linkedin className="w-4 h-4" />, placeholder: "linkedin.com/in/johndoe", type: "input", half: true, required: false },
    { name: "github", label: "GitHub URL (Optional)", icon: <Github className="w-4 h-4" />, placeholder: "github.com/johndoe", type: "input", half: true, required: false },
    { name: "targetRole", label: "Target Role", icon: <Briefcase className="w-4 h-4" />, placeholder: "e.g. Senior Frontend Developer at Google", type: "input", required: true },
    { name: "experience", label: "Professional Experience & Projects", icon: <BookOpen className="w-4 h-4" />, placeholder: "Keep it concise (1-2 sentences max per job)", type: "textarea", rows: 4, required: true },
    { name: "education", label: "Education", icon: <GraduationCap className="w-4 h-4" />, placeholder: "e.g. B.Tech Computer Science, IIT Delhi (2020-2024)", type: "input", required: true },
    { name: "skills", label: "Skills", icon: <Code className="w-4 h-4" />, placeholder: "React, TypeScript, Node.js...", type: "input", required: true },
    {
        name: "template",
        label: "Select Resume Style",
        icon: <Palette className="w-4 h-4" />,
        placeholder: "",
        type: "select",
        required: true,
        options: [
            { label: "Minimal (Clean & Modern)", value: "minimal" },
            { label: "Creative (Gradient & Bold)", value: "creative" },
            { label: "Executive (Traditional & Formal)", value: "executive" },
        ]
    }
];

export default function BuilderPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [formData, setFormData] = useState<Record<string, string>>({
        fullName: "",
        email: "",
        phone: "",
        location: "",
        linkedin: "",
        github: "",
        targetRole: "",
        experience: "",
        education: "",
        skills: "",
        template: "minimal"
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (error) setError("");
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const res = await fetch("/api/generate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || "Failed to generate resume");
            }

            if (data.id) {
                // Pass the template choice to the resume page via URL parameters or save in DB
                router.push(`/resume/${data.id}?template=${formData.template}`);
            } else {
                throw new Error("No resume ID returned");
            }
        } catch (error) {
            const err = error as Error;
            console.error(err);
            setError(err.message || "Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen py-12 px-4 sm:px-8 relative">
            {/* Ambient orbs */}
            <div className="glow-orb w-[400px] h-[400px] bg-brand/12 top-20 right-0" />
            <div className="glow-orb w-[300px] h-[300px] bg-fuchsia-600/8 bottom-20 left-0" />

            <div className="max-w-3xl mx-auto relative z-10">
                <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    animate="visible"
                    custom={0}
                    className="glass-card rounded-3xl p-8 sm:p-12"
                >
                    {/* Header */}
                    <div className="mb-10 text-center">
                        <motion.div
                            variants={fadeUp}
                            initial="hidden"
                            animate="visible"
                            custom={1}
                            className="inline-flex items-center justify-center p-3 glass-card rounded-2xl mb-5"
                        >
                            <Sparkles className="w-8 h-8 text-brand-light" />
                        </motion.div>
                        <motion.h1
                            variants={fadeUp}
                            initial="hidden"
                            animate="visible"
                            custom={2}
                            className="text-3xl sm:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70"
                        >
                            Tell us about yourself
                        </motion.h1>
                        <motion.p
                            variants={fadeUp}
                            initial="hidden"
                            animate="visible"
                            custom={3}
                            className="text-neutral-400 mt-3 text-sm sm:text-base"
                        >
                            Fill in the details below and let our AI craft your perfect resume.
                        </motion.p>
                    </div>

                    {/* Error toast */}
                    {error && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-300 text-sm"
                        >
                            {error}
                        </motion.div>
                    )}

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            {fields.map((field, i) => {
                                const isHalf = field.half;
                                const wrapper = (
                                    <motion.div
                                        key={field.name}
                                        variants={fadeUp}
                                        initial="hidden"
                                        animate="visible"
                                        custom={4 + i}
                                        className={`space-y-2 ${!isHalf ? "sm:col-span-2" : ""}`}
                                    >
                                        <label className="flex items-center gap-2 text-sm font-medium text-neutral-300">
                                            {field.icon}
                                            {field.label}
                                        </label>
                                        {field.type === "textarea" ? (
                                            <textarea
                                                required={field.required}
                                                name={field.name}
                                                value={formData[field.name]}
                                                onChange={handleChange}
                                                placeholder={field.placeholder}
                                                rows={field.rows || 4}
                                                className="w-full glass-input rounded-xl px-4 py-3 text-white placeholder-neutral-600 resize-none"
                                            />
                                        ) : field.type === "select" ? (
                                            <select
                                                required={field.required}
                                                name={field.name}
                                                value={formData[field.name]}
                                                onChange={handleChange}
                                                className="w-full glass-input rounded-xl px-4 py-3 text-white placeholder-neutral-600 appearance-none outline-none focus:ring-2 focus:ring-brand/50 bg-black/50"
                                            >
                                                {field.options?.map(opt => (
                                                    <option key={opt.value} value={opt.value} className="bg-neutral-900">{opt.label}</option>
                                                ))}
                                            </select>
                                        ) : (
                                            <input
                                                required={field.required}
                                                type={field.type === "email" ? "email" : "text"}
                                                name={field.name}
                                                value={formData[field.name]}
                                                onChange={handleChange}
                                                placeholder={field.placeholder}
                                                className="w-full glass-input rounded-xl px-4 py-3 text-white placeholder-neutral-600"
                                            />
                                        )}
                                    </motion.div>
                                );
                                return wrapper;
                            })}
                        </div>

                        {/* Submit */}
                        <motion.div
                            variants={fadeUp}
                            initial="hidden"
                            animate="visible"
                            custom={11}
                        >
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full mt-4 flex items-center justify-center gap-3 btn-brand text-white font-semibold py-4 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer text-sm sm:text-base"
                            >
                                {loading ? (
                                    <>
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                        AI is crafting your resume...
                                    </>
                                ) : (
                                    <>
                                        Generate My Resume
                                        <Send className="w-5 h-5" />
                                    </>
                                )}
                            </button>
                        </motion.div>
                    </form>

                    {/* Footer note */}
                    <motion.p
                        variants={fadeUp}
                        initial="hidden"
                        animate="visible"
                        custom={12}
                        className="text-center text-xs text-neutral-500 mt-6"
                    >
                        Your data is used only for resume generation and is stored securely.
                    </motion.p>
                </motion.div>
            </div>
        </div>
    );
}
