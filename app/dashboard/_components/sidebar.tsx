import { db } from "@/db";
import { coverLetters } from "@/db/schema";
import { auth } from "@clerk/nextjs/server";
import { desc, eq } from "drizzle-orm";
import Link from "next/link";
import { FileText } from "lucide-react";

export async function Sidebar() {
    const { userId } = await auth();

    if (!userId) return null;

    const letters = await db.select()
        .from(coverLetters)
        .where(eq(coverLetters.userId, userId))
        .orderBy(desc(coverLetters.createdAt));

    return (
        <div className="p-3 space-y-2">
            {letters.length === 0 ? (
                <div className="flex flex-col items-center justify-center p-8 text-center bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-dashed border-gray-200 dark:border-gray-700">
                    <FileText className="w-8 h-8 text-gray-300 mb-2" />
                    <p className="text-xs text-gray-500 font-medium tracking-tight">Your history is empty.</p>
                </div>
            ) : (
                letters.map((letter) => (
                    <Link
                        key={letter.id}
                        href={`/dashboard?id=${letter.id}`}
                        className="group block p-4 rounded-xl border border-transparent hover:border-gray-200 dark:hover:border-gray-700 hover:bg-white dark:hover:bg-gray-800 transition-all hover:shadow-md active:scale-[0.98]"
                    >
                        <div className="flex items-start gap-3">
                            <div className="mt-1 bg-blue-50 dark:bg-blue-900/30 p-1.5 rounded-lg group-hover:bg-blue-600 transition-colors">
                                <FileText className="w-4 h-4 text-blue-600 dark:text-blue-400 group-hover:text-white" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-bold text-gray-900 dark:text-gray-100 truncate leading-none mb-1">
                                    {letter.jobDescription.substring(0, 25)}
                                </p>
                                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                                    {new Date(letter.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                                </span>
                            </div>
                        </div>
                    </Link>
                ))
            )}
        </div>
    );
}
