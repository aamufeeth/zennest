import {Suspense} from "react";
import {notFound} from "next/navigation";
import Link from "next/link";
import {INITIAL_ARTICLES} from "@/lib/mockData";

export async function ArticleContent({params}: {params: Promise<{slug: string}>}) {
    const {slug} = await params;
    const article = INITIAL_ARTICLES.find((a) => a.slug === slug);

    if (!article) return notFound();

    return (
        <>
            <Link href="/" className="inline-flex items-center text-xs font-semibold text-[#23787B] hover:underline">
                ← Back to All Issues
            </Link>
            {/* Header */}
            <header className="mt-5">
                <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold">
                    <span className="rounded-md bg-[#7CB342]/15 px-2.5 py-1 text-[#558B2F]">{article?.topic}</span>
                    <span className="text-slate-500">{article?.publishedAt}</span>
                    <span className="text-slate-300">•</span>
                    <span className="text-slate-500">{article?.readTime}</span>
                </div>

                <h1 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">
                    {article?.title}
                </h1>

                <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">{article.summary}</p>
            </header>

            {/* Key Takeaways Box */}
            <aside className="my-8 rounded-xl border-l-4 border-[#7CB342] bg-[#F3F7F6] p-5 sm:p-6">
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#23787B]">
                    Quick Clarity • Key Takeaways
                </h2>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-700">
                    {article?.takeaways.map((point, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7CB342]" />
                            <span>{point}</span>
                        </li>
                    ))}
                </ul>
            </aside>

            {/* Body Copy */}
            <div className="space-y-5 text-[17px] leading-[1.75] text-slate-800 sm:text-[18px]">
                {article?.content.split("\n\n").map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                ))}
            </div>
        </>
    );
}
