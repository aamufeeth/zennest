import Link from "next/link";
import {Suspense} from "react";
import {notFound} from "next/navigation";
import Navbar from "@/components/Navbar";
import ReadingProgress from "@/components/ReadingProgress";
import {ArticleContent} from "./ariticleContent";

export default async function ArticlePage({params}: {params: Promise<{slug: string}>}) {
    return (
        <div className="min-h-screen bg-white text-[#1E293B]">
            <ReadingProgress />
            <Navbar />
            <article className="mx-auto max-w-[680px] px-4 py-8 sm:px-6 sm:py-14">
                <Suspense  fallback={<div className="min-h-screen bg-white p-8">Loading article...</div>}>
                    <ArticleContent params={params}  />
                </Suspense>
                {/* Mobile-Friendly Share Bar */}
                <footer className="mt-12 border-t border-slate-200 pt-6">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Share this edition</p>
                    <div className="mt-3 flex flex-wrap gap-2.5">
                        <button className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:border-[#23787B] hover:text-[#23787B]">
                            Share on WhatsApp
                        </button>
                        <button className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:border-[#23787B] hover:text-[#23787B]">
                            Share on LinkedIn
                        </button>
                        <button className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:border-[#23787B] hover:text-[#23787B]">
                            Copy Link
                        </button>
                    </div>
                </footer>
            </article>
        </div>
    );
}
