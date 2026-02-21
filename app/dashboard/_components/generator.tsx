"use client";

import { useEffect, useState } from "react";
import { Loader2, Wand2, Copy, Check } from "lucide-react";
import { generateLetter } from "@/actions/generate";
import { getLetter } from "@/actions/get-letter";
import ReactMarkdown from "react-markdown";

interface GeneratorProps {
    id?: number;
}

export function Generator({ id }: GeneratorProps) {
    const [resume, setResume] = useState("");
    const [jobDesc, setJobDesc] = useState("");
    const [output, setOutput] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [isCopying, setIsCopying] = useState(false);

    useEffect(() => {
        if (id) {
            const fetchLetter = async () => {
                setIsLoading(true);
                try {
                    const letter = await getLetter(id);
                    if (letter) {
                        setResume(letter.resumeContent || "");
                        setJobDesc(letter.jobDescription);
                        setOutput(letter.generatedText);
                    }
                } catch (error) {
                    console.error("Failed to fetch letter:", error);
                } finally {
                    setIsLoading(false);
                }
            };
            fetchLetter();
        }
    }, [id]);

    async function handleGenerate() {
        if (!resume || !jobDesc) return;
        setIsLoading(true);
        try {
            const result = await generateLetter(resume, jobDesc);
            setOutput(result);
        } catch (error) {
            console.error(error);
            alert("Something went wrong");
        } finally {
            setIsLoading(false);
        }
    }

    const copyToClipboard = () => {
        navigator.clipboard.writeText(output);
        setIsCopying(true);
        setTimeout(() => setIsCopying(false), 2000);
    };

    return (
        <div className="flex-1 flex flex-col md:flex-row h-full overflow-hidden">
            {/* Left Pane: Input */}
            <div className="w-full md:w-1/2 p-6 flex flex-col gap-4 border-r border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-y-auto">
                <div>
                    <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300 font-semibold uppercase tracking-wider text-xs">Your Resume</label>
                    <textarea
                        className="w-full h-48 p-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm focus:ring-2 focus:ring-blue-500 outline-none resize-none transition-all focus:bg-white dark:focus:bg-gray-950 shadow-sm"
                        placeholder="Paste your resume content here..."
                        value={resume}
                        onChange={(e) => setResume(e.target.value)}
                    />
                </div>
                <div className="flex-1 flex flex-col">
                    <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300 font-semibold uppercase tracking-wider text-xs">Job Description</label>
                    <textarea
                        className="w-full flex-1 p-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm focus:ring-2 focus:ring-blue-500 outline-none resize-none transition-all focus:bg-white dark:focus:bg-gray-950 shadow-sm"
                        placeholder="Paste the job description here..."
                        value={jobDesc}
                        onChange={(e) => setJobDesc(e.target.value)}
                    />
                </div>
                <button
                    onClick={handleGenerate}
                    disabled={isLoading || !resume || !jobDesc}
                    className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl font-bold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-blue-500/25 transform hover:-translate-y-0.5 active:translate-y-0"
                >
                    {isLoading ? (
                        <>
                            <Loader2 className="w-5 h-5 animate-spin" />
                            <span className="animate-pulse">Crafting Your Career...</span>
                        </>
                    ) : (
                        <>
                            <Wand2 className="w-5 h-5" />
                            Generate Magic Letter
                        </>
                    )}
                </button>
            </div>

            {/* Right Pane: Output */}
            <div className="w-full md:w-1/2 bg-gray-50 dark:bg-black overflow-y-auto relative p-0 border-l border-white/10">
                {output ? (
                    <div className="h-full flex flex-col">
                        <div className="sticky top-0 right-0 p-4 flex justify-end bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 z-10">
                            <button
                                onClick={copyToClipboard}
                                className="flex items-center gap-2 text-xs font-semibold px-4 py-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-full hover:bg-gray-50 dark:hover:bg-gray-800 transition-all shadow-sm active:scale-95"
                            >
                                {isCopying ? <Check className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5" />}
                                {isCopying ? "Copied!" : "Copy to Clipboard"}
                            </button>
                        </div>
                        <div className="p-8 md:p-12">
                            <div className="prose prose-blue dark:prose-invert max-w-none prose-headings:font-bold prose-p:leading-relaxed prose-p:text-gray-800 dark:prose-p:text-gray-200">
                                <ReactMarkdown>{output}</ReactMarkdown>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="h-full flex flex-col items-center justify-center text-gray-400 p-8 text-center">
                        <div className="w-20 h-20 rounded-3xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 flex items-center justify-center mb-6 animate-bounce transition-all duration-700">
                            <Wand2 className="w-10 h-10 text-blue-500 opacity-40" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Ready to shine?</h3>
                        <p className="max-w-xs text-sm">Fill in your details and click generate to see the magic happen.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
