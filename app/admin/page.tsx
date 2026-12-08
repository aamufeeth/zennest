"use client";

import {useState} from "react";
import Link from "next/link";
import {INITIAL_ARTICLES, Article} from "@/lib/mockData";

const FALLBACK_IMAGE = "https://unsplash.com";

export default function ControlPanelPage() {
    const [articles, setArticles] = useState<Article[]>(INITIAL_ARTICLES);
    const [view, setView] = useState<"list" | "editor">("list");

    // Editor State
    const [title, setTitle] = useState("");
    const [summary, setSummary] = useState("");
    const [coverImage, setCoverImage] = useState("");
    const [topic, setTopic] = useState("Tech Culture");
    const [status, setStatus] = useState<"Draft" | "Scheduled" | "Published">("Draft");
    const [publishDate, setPublishDate] = useState("2027-01-15");
    const [takeawayText, setTakeawayText] = useState("");
    const [content, setContent] = useState("");

    const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;
    const estimatedReadTime = `${Math.max(1, Math.ceil(wordCount / 200))} min read`;

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim()) return;

        const newArticle: Article = {
            id: Date.now().toString(),
            slug: title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/(^-|-$)/g, ""),
            title,
            summary,
            coverImage: coverImage.trim() || FALLBACK_IMAGE,
            topic,
            readTime: estimatedReadTime,
            publishedAt: publishDate,
            status,
            takeaways: takeawayText
            .split("\n")
            .map((t) => t.trim())
            .filter(Boolean),
            content,
        };

        setArticles([newArticle, ...articles]);
        setTitle("");
        setSummary("");
        setCoverImage("");
        setTakeawayText("");
        setContent("");
        setView("list");
    };

    return (
        <div className="min-h-screen bg-[#FAFAFA] text-[#1E293B]">
            {/* Studio Top Bar */}
            <header className="border-b border-slate-200 bg-white">
                <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
                    <div className="flex items-center gap-3">
                        <span className="text-lg font-extrabold text-[#23787B]">
                            ZENNEST <span className="font-medium text-slate-400">/ Studio</span>
                        </span>
                    </div>

                    <div className="flex items-center gap-3">
                        <Link
                            href="/"
                            className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:text-[#23787B]"
                        >
                            View Live Site ↗
                        </Link>
                        {view === "list" ? (
                            <button
                                onClick={() => setView("editor")}
                                className="rounded-lg bg-[#23787B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1b5e61] transition"
                            >
                                + New Article
                            </button>
                        ) : (
                            <button
                                onClick={() => setView("list")}
                                className="rounded-lg border border-slate-300 px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                            >
                                ← Back to Pipeline
                            </button>
                        )}
                    </div>
                </div>
            </header>

            <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
                {view === "list" ? (
                    <>
                        {/* Quick Stats Strip */}
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                            <div className="rounded-xl border border-slate-200 bg-white p-5">
                                <p className="text-xs font-medium text-slate-500">Total Issues</p>
                                <p className="mt-1 text-2xl font-bold text-slate-900">{articles.length}</p>
                            </div>
                            <div className="rounded-xl border border-slate-200 bg-white p-5">
                                <p className="text-xs font-medium text-slate-500">Published</p>
                                <p className="mt-1 text-2xl font-bold text-[#23787B]">
                                    {articles.filter((a) => a.status === "Published").length}
                                </p>
                            </div>
                            <div className="rounded-xl border border-slate-200 bg-white p-5">
                                <p className="text-xs font-medium text-slate-500">Scheduled / Drafts</p>
                                <p className="mt-1 text-2xl font-bold text-[#7CB342]">
                                    {articles.filter((a) => a.status !== "Published").length}
                                </p>
                            </div>
                        </div>

                        {/* Content Pipeline Table */}
                        <div className="mt-8 overflow-hidden rounded-xl border border-slate-200 bg-white">
                            <div className="border-b border-slate-200 px-6 py-4">
                                <h2 className="text-base font-bold text-slate-900">Editorial Pipeline</h2>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-sm">
                                    <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                                        <tr>
                                            <th className="px-6 py-3">Story</th>
                                            <th className="px-6 py-3">Topic</th>
                                            <th className="px-6 py-3">Status</th>
                                            <th className="px-6 py-3">Date</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100">
                                        {articles.map((item) => (
                                            <tr key={item.id} className="hover:bg-slate-50/80">
                                                <td className="flex items-center gap-3 px-6 py-4 font-semibold text-slate-900">
                                                    <img
                                                        src={item.coverImage}
                                                        alt=""
                                                        className="h-10 w-14 shrink-0 rounded object-cover border border-slate-200"
                                                    />
                                                    <span>{item.title}</span>
                                                </td>
                                                <td className="px-6 py-4 text-slate-600">{item.topic}</td>
                                                <td className="px-6 py-4">
                                                    <span
                                                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                                                            item.status === "Published"
                                                                ? "bg-[#23787B]/10 text-[#23787B]"
                                                                : item.status === "Scheduled"
                                                                ? "bg-[#7CB342]/15 text-[#558B2F]"
                                                                : "bg-slate-100 text-slate-600"
                                                        }`}
                                                    >
                                                        {item.status}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 text-slate-500">{item.publishedAt}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </>
                ) : (
                    /* Distraction-Free Split Editor */
                    <form onSubmit={handleSave} className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                        {/* Left Writing Canvas (8 cols) */}
                        <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-8">
                            <div>
                                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                                    Headline
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    placeholder="Enter a crisp, clear headline..."
                                    className="mt-1.5 w-full border-b border-slate-200 pb-2 text-2xl font-bold text-slate-900 placeholder:text-slate-300 focus:border-[#23787B] focus:outline-none"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                                    2-Sentence Summary
                                </label>
                                <textarea
                                    rows={2}
                                    required
                                    value={summary}
                                    onChange={(e) => setSummary(e.target.value)}
                                    placeholder="What is the core takeaway for busy readers?"
                                    className="mt-1.5 w-full rounded-xl border border-slate-200 p-3 text-sm text-slate-700 focus:border-[#23787B] focus:outline-none"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                                    Key Takeaways (One bullet per line)
                                </label>
                                <textarea
                                    rows={3}
                                    value={takeawayText}
                                    onChange={(e) => setTakeawayText(e.target.value)}
                                    placeholder={"First key insight\nSecond key insight"}
                                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F3F7F6]/60 p-3 text-sm text-slate-700 focus:border-[#23787B] focus:outline-none"
                                />
                            </div>

                            <div>
                                <div className="flex items-center justify-between">
                                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                                        Article Body (Markdown / Plain Text)
                                    </label>
                                    <span className="text-xs text-slate-400">
                                        {wordCount} words • {estimatedReadTime}
                                    </span>
                                </div>
                                <textarea
                                    rows={12}
                                    required
                                    value={content}
                                    onChange={(e) => setContent(e.target.value)}
                                    placeholder="Write with clarity and calm precision..."
                                    className="mt-1.5 w-full rounded-xl border border-slate-200 p-4 text-base leading-relaxed text-slate-800 focus:border-[#23787B] focus:outline-none"
                                />
                            </div>
                        </div>

                        {/* Right Publishing Sidebar (4 cols) */}
                        <aside className="space-y-6 lg:col-span-4">
                            <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6">
                                <h3 className="text-sm font-bold text-slate-900">Publishing Settings</h3>

                                <div>
                                    <label className="block text-xs font-medium text-slate-600">Cover Image URL</label>
                                    <input
                                        type="url"
                                        value={coverImage}
                                        onChange={(e) => setCoverImage(e.target.value)}
                                        placeholder="https://unsplash.com..."
                                        className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#23787B] focus:outline-none"
                                    />
                                    <p className="mt-1 text-[11px] text-slate-400">
                                        Recommended: 16:9 landscape photo. Uses default cover if empty.
                                    </p>
                                </div>

                                <div>
                                    <label className="block text-xs font-medium text-slate-600">Status</label>
                                    <select
                                        value={status}
                                        onChange={(e) =>
                                            setStatus(e.target.value as "Draft" | "Scheduled" | "Published")
                                        }
                                        className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-[#23787B] focus:outline-none"
                                    >
                                        <option value="Draft">Draft</option>
                                        <option value="Scheduled">Scheduled (Friday Drop)</option>
                                        <option value="Published">Publish Immediately</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-xs font-medium text-slate-600">Release Date</label>
                                    <input
                                        type="date"
                                        value={publishDate}
                                        onChange={(e) => setPublishDate(e.target.value)}
                                        className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#23787B] focus:outline-none"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-medium text-slate-600">Topic Tag</label>
                                    <select
                                        value={topic}
                                        onChange={(e) => setTopic(e.target.value)}
                                        className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-[#23787B] focus:outline-none"
                                    >
                                        <option value="Tech Culture">Tech Culture</option>
                                        <option value="Wellness & Focus">Wellness &amp; Focus</option>
                                        <option value="Career & AI Era">Career &amp; AI Era</option>
                                        <option value="Urban Shifts">Urban Shifts</option>
                                    </select>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full rounded-xl bg-[#23787B] py-2.5 text-sm font-semibold text-white hover:bg-[#1b5e61] transition"
                                >
                                    Save &amp; Update Pipeline
                                </button>
                            </div>

                            {/* Live Social & Cover Preview */}
                            <div className="rounded-2xl border border-slate-200 bg-[#F3F7F6] p-5">
                                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                                    Social &amp; Cover Preview
                                </p>
                                <div className="mt-3 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xs">
                                    <div className="aspect-[16/9] w-full bg-slate-100">
                                        <img
                                            src={coverImage.trim() || FALLBACK_IMAGE}
                                            alt="Cover preview"
                                            className="h-full w-full object-cover"
                                        />
                                    </div>
                                    <div className="p-4">
                                        <p className="text-[11px] font-semibold text-[#7CB342]">zennest.in • {topic}</p>
                                        <p className="mt-1 line-clamp-2 text-sm font-bold text-slate-900">
                                            {title || "Your article headline will appear here"}
                                        </p>
                                        <p className="mt-1 line-clamp-2 text-xs text-slate-500">
                                            {summary ||
                                                "Your 2-sentence summary preview for WhatsApp and LinkedIn shares."}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </aside>
                    </form>
                )}
            </main>
        </div>
    );
}
