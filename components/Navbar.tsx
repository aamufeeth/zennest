"use client";

import {useState} from "react";
import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    return (
        <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur">
            <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5 sm:px-6">
                <Link href="/" className="flex items-center gap-1">
                    <Image
                        src="/images/top-logo.jpg"
                        alt="Zennest - Wings to Wisdom & Wellness"
                        width={160}
                        height={44}
                        priority
                        className="h-19 w-auto object-contain"
                    />
                </Link>
                <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
                    <Link
                        href="/"
                        onClick={() => setMobileMenuOpen(false)}
                        className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-[#F3F7F6]"
                    >
                        About Us
                    </Link>
                    <Link
                        href="/"
                        onClick={() => setMobileMenuOpen(false)}
                        className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-[#F3F7F6]"
                    >
                        Policy
                    </Link>
                    <Link href="/#topics" className="hover:text-[#23787B] transition">
                        Topics
                    </Link>
                    <Link
                        href="/admin"
                        className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#23787B] hover:text-[#23787B] transition"
                    >
                        Studio Panel
                    </Link>
                    <a
                        href="#subscribe"
                        className="rounded-lg bg-[#23787B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1b5e61] transition"
                    >
                        Subscribe
                    </a>
                </nav>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
                    aria-label="Toggle Menu"
                >
                    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        {mobileMenuOpen ? (
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M6 18L18 6M6 6l12 12"
                            />
                        ) : (
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M4 6h16M4 12h16M4 18h16"
                            />
                        )}
                    </svg>
                </button>
            </div>

            {/* Mobile Dropdown Drawer */}
            {mobileMenuOpen && (
                <div className="border-t border-slate-100 bg-white px-4 py-4 space-y-3 md:hidden">
                    <Link
                        href="/"
                        onClick={() => setMobileMenuOpen(false)}
                        className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-[#F3F7F6]"
                    >
                        About Us
                    </Link>
                    <Link
                        href="/"
                        onClick={() => setMobileMenuOpen(false)}
                        className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-[#F3F7F6]"
                    >
                        Policy
                    </Link>
                    <Link
                        href="/#topics"
                        onClick={() => setMobileMenuOpen(false)}
                        className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-[#F3F7F6]"
                    >
                        Topics
                    </Link>
                    <Link
                        href="/admin"
                        onClick={() => setMobileMenuOpen(false)}
                        className="block rounded-lg px-3 py-2 text-sm font-medium text-[#23787B] hover:bg-[#F3F7F6]"
                    >
                        Control Panel (Admin)
                    </Link>
                    <a
                        href="#subscribe"
                        onClick={() => setMobileMenuOpen(false)}
                        className="block w-full rounded-lg bg-[#23787B] py-2.5 text-center text-sm font-semibold text-white"
                    >
                        Subscribe to Friday Drop
                    </a>
                </div>
            )}
        </header>
    );
}
