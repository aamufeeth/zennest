"use client";

import {useState} from "react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import {INITIAL_ARTICLES, TOPICS} from "@/lib/mockData";

export default function HomePage() {
    const [selectedTopic, setSelectedTopic] = useState("All");

    const leadStory = INITIAL_ARTICLES[0];
    const briefStories = INITIAL_ARTICLES.slice(1, 4);
    const filteredArticles = INITIAL_ARTICLES.filter((article) =>
        selectedTopic === "All" ? true : article.topic === selectedTopic
    );

    return (
        <div className="min-h-screen bg-[#FFFFFF] text-[#18181B]">
            <Navbar />

            {/* EDITION DATELINE STRIP */}
            <div className="border-b border-slate-200 bg-[#FAFAFA]">
                <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-[11px] font-medium uppercase tracking-wider text-slate-500 sm:px-6">
                    <span>Issue No. 01 • Friday Dispatch</span>
                    <span className="hidden font-semibold text-[#23787B] sm:inline">
                        Ground-Level Clarity on Work, Tech &amp; Everyday Shifts
                    </span>
                    <span>Bengaluru • Hyderabad • Chennai • Noida</span>
                </div>
            </div>

            {/* 1. DIGITAL MEDIA FRONT PAGE (ASYMMETRIC COVER LAYOUT) */}
            <section className="mx-auto max-w-6xl px-4 pt-8 pb-12 sm:px-6 sm:pt-10">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
                    {/* LEFT 7 COLUMNS: COVER STORY */}
                    <article className="group lg:col-span-7 lg:border-r lg:border-slate-200 lg:pr-10">
                        <Link href={`/article/${leadStory.slug}`} className="block">
                            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-slate-200/80 bg-slate-100">
                                <img
                                    src={leadStory.coverImage}
                                    alt={leadStory.title}
                                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]"
                                />
                                <span className="absolute top-3 left-3 rounded bg-[#23787B] px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-white">
                                    Cover Story
                                </span>
                            </div>
                        </Link>

                        <div className="mt-5 flex items-center gap-3 text-xs font-bold uppercase tracking-wider">
                            <span className="text-[#7CB342]">{leadStory.topic}</span>
                            <span className="text-slate-300">•</span>
                            <span className="text-slate-500">{leadStory.readTime}</span>
                        </div>

                        <h2 className="mt-2.5 text-xl font-extrabold leading-[1.18] tracking-tight text-slate-900 transition group-hover:text-[#23787B] text-slate-900">
                            <Link href={`/article/${leadStory.slug}`}>{leadStory.title}</Link>
                        </h2>

                        <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">{leadStory.summary}</p>

                        {/* Editorial Key Point Highlight */}
                        {leadStory.takeaways?.[0] && (
                            <div className="mt-5 border-l-2 border-[#23787B] pl-4 text-sm italic text-slate-600">
                                “{leadStory.takeaways[0]}”
                            </div>
                        )}

                        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">
                            <span>
                                By <strong className="text-slate-800">Zennest Desk</strong> • {leadStory.publishedAt}
                            </span>
                            <Link
                                href={`/article/${leadStory.slug}`}
                                className="font-bold text-[#23787B] hover:underline"
                            >
                                Read Full Story →
                            </Link>
                        </div>
                    </article>

                    {/* RIGHT 5 COLUMNS: LATEST DISPATCHES RAIL */}
                    <aside className="flex flex-col justify-between lg:col-span-5">
                        <div>
                            <div className="flex items-center justify-between border-b-2 border-slate-900 pb-2">
                                <h2 className="text-xs font-extrabold uppercase tracking-widest text-slate-900">
                                    Latest Dispatches
                                </h2>
                                <span className="text-[11px] font-semibold text-[#7CB342]">Weekly Pulse</span>
                            </div>

                            <div className="divide-y divide-slate-200">
                                {briefStories.map((story, idx) => (
                                    <article key={story.id} className="group py-5 first:pt-4">
                                        <div className="flex items-start gap-4">
                                            <span className="text-xl font-black text-slate-200 transition group-hover:text-[#23787B]">
                                                0{idx + 1}
                                            </span>
                                            <div>
                                                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider">
                                                    <span className="text-[#23787B]">{story.topic}</span>
                                                    <span className="text-slate-300">•</span>
                                                    <span className="text-slate-400">{story.readTime}</span>
                                                </div>
                                                <h3 className="mt-1 text-base font-bold leading-snug text-slate-900 transition group-hover:text-[#23787B]">
                                                    <Link href={`/article/${story.slug}`}>{story.title}</Link>
                                                </h3>
                                                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600">
                                                    {story.summary}
                                                </p>
                                            </div>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        </div>

                        {/* Compact Editorial Briefing Box */}
                        <div className="mt-4 rounded-xl border border-[#23787B]/20 bg-[#F3F7F6] p-5">
                            <p className="text-[11px] font-bold uppercase tracking-wider text-[#23787B]">
                                The Friday Brief
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-slate-700">
                                Get our weekly digest on work culture and calm focus straight in your inbox.
                            </p>
                            <form onSubmit={(e) => e.preventDefault()} className="mt-3 flex gap-2">
                                <input
                                    type="email"
                                    required
                                    placeholder="Email address"
                                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs focus:border-[#23787B] focus:outline-none"
                                />
                                <button
                                    type="submit"
                                    className="shrink-0 rounded-lg bg-[#23787B] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#1b5e61]"
                                >
                                    Join
                                </button>
                            </form>
                        </div>
                    </aside>
                </div>
            </section>

            {/* 2. SECTION DIVIDER + TOPIC ARCHIVE */}
            <main id="topics" className="border-t border-slate-200 bg-[#FAFAFA] py-12 sm:py-16">
                <div className="mx-auto max-w-6xl px-4 sm:px-6">
                    <div className="flex flex-col justify-between gap-4 border-b border-slate-300 pb-4 sm:flex-row sm:items-center">
                        <h2 className="text-xl font-extrabold uppercase tracking-tight text-slate-900">
                            All Stories &amp; Columns
                        </h2>

                        <div className="flex flex-wrap gap-2">
                            {TOPICS.map((topic) => {
                                const active = selectedTopic === topic;
                                return (
                                    <button
                                        key={topic}
                                        onClick={() => setSelectedTopic(topic)}
                                        className={`rounded-md px-3 py-1.5 text-xs font-bold transition ${
                                            active
                                                ? "bg-[#23787B] text-white"
                                                : "border border-slate-200 bg-white text-slate-600 hover:border-[#23787B]"
                                        }`}
                                    >
                                        {topic}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* 3-Column Editorial Grid */}
                    <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                        {filteredArticles.map((article) => (
                            <article
                                key={article.id}
                                className="group flex flex-col justify-between border-b border-slate-200 pb-6"
                            >
                                <div>
                                    <Link href={`/article/${article.slug}`} className="block">
                                        <div className="mb-3 aspect-[16/9] w-full overflow-hidden rounded-lg border border-slate-200/80 bg-slate-100">
                                            <img
                                                src={article.coverImage}
                                                alt={article.title}
                                                className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                                            />
                                        </div>
                                    </Link>

                                    <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider">
                                        <span className="text-[#7CB342]">{article.topic}</span>
                                        <span className="text-slate-400">{article.readTime}</span>
                                    </div>

                                    <h3 className="mt-2 text-lg font-bold leading-snug text-slate-900 transition group-hover:text-[#23787B]">
                                        <Link href={`/article/${article.slug}`}>{article.title}</Link>
                                    </h3>

                                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">
                                        {article.summary}
                                    </p>
                                </div>

                                <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
                                    <span>{article.publishedAt}</span>
                                    <Link
                                        href={`/article/${article.slug}`}
                                        className="font-bold text-[#23787B] hover:underline"
                                    >
                                        Read →
                                    </Link>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </main>

            {/* 3. PUBLICATION FOOTER */}
            <footer id="subscribe" className="border-t border-slate-200 bg-white py-10 text-xs text-slate-500">
                <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
                    <div>
                        <Image
                            src="/images/top-logo.jpg"
                            alt="Zennest - Wings to Wisdom & Wellness"
                            width={100}
                            height={40}
                            priority
                            className="h-15 w-auto object-contain"
                        />
                    </div>
                    <p>© 2027 Zennest Digital Publication. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
}
