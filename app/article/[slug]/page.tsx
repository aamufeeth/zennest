import Link from "next/link";
import {notFound} from "next/navigation";
import Navbar from "@/components/Navbar";
import ReadingProgress from "@/components/ReadingProgress";
import {INITIAL_ARTICLES} from "@/lib/mockData";

export default async function ArticlePage({params}: {params: Promise<{slug: string}>}) {
    const {slug} = await params;
    const article = INITIAL_ARTICLES.find((a) => a.slug === slug);

    if (!article) return notFound();

    return (
        <div className="min-h-screen bg-white text-[#1E293B]">
            <ReadingProgress />
            <Navbar />

            <article className="mx-auto max-w-[680px] px-4 py-8 sm:px-6 sm:py-14">
                <Link
                    href="/"
                    className="inline-flex items-center text-xs font-semibold text-[#23787B] hover:underline"
                >
                    ← Back to All Issues
                </Link>

                {/* Header */}
                <header className="mt-5">
                    <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold">
                        <span className="rounded-md bg-[#7CB342]/15 px-2.5 py-1 text-[#558B2F]">{article.topic}</span>
                        <span className="text-slate-500">{article.publishedAt}</span>
                        <span className="text-slate-300">•</span>
                        <span className="text-slate-500">{article.readTime}</span>
                    </div>

                    <h1 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">
                        {article.title}
                    </h1>

                    <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">{article.summary}</p>
                </header>

                {/* Key Takeaways Box */}
                <aside className="my-8 rounded-xl border-l-4 border-[#7CB342] bg-[#F3F7F6] p-5 sm:p-6">
                    <h2 className="text-xs font-bold uppercase tracking-wider text-[#23787B]">
                        Quick Clarity • Key Takeaways
                    </h2>
                    <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-700">
                        {article.takeaways.map((point, idx) => (
                            <li key={idx} className="flex items-start gap-2.5">
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7CB342]" />
                                <span>{point}</span>
                            </li>
                        ))}
                    </ul>
                </aside>

                {/* Body Copy */}
                <div className="space-y-5 text-[17px] leading-[1.75] text-slate-800 sm:text-[18px]">
                    {article.content.split("\n\n").map((paragraph, index) => (
                        <p key={index}>{paragraph}</p>
                    ))}
                </div>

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
