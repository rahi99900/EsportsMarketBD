"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
    return (
        <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-b-white/10 bg-background-dark/70 backdrop-blur-2xl px-6 lg:px-10 py-3 shadow-lg">
            <div className="flex items-center gap-4 text-white">
                <Link href="/" className="flex items-center gap-4">
                    <div className="size-8 text-primary">
                        <svg className="w-full h-full" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                            <path d="M24 45.8096C19.6865 45.8096 15.4698 44.5305 11.8832 42.134C8.29667 39.7376 5.50128 36.3314 3.85056 32.3462C2.19985 28.361 1.76794 23.9758 2.60947 19.7452C3.451 15.5145 5.52816 11.6284 8.57829 8.5783C11.6284 5.52817 15.5145 3.45101 19.7452 2.60948C23.9758 1.76795 28.361 2.19986 32.3462 3.85057C36.3314 5.50129 39.7376 8.29668 42.134 11.8833C44.5305 15.4698 45.8096 19.6865 45.8096 24L24 24L24 45.8096Z" fill="currentColor" />
                        </svg>
                    </div>
                    <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] hidden sm:block">Esports Market BD</h2>
                </Link>
            </div>


            <div className="hidden lg:flex flex-1 justify-center">
                <nav className="flex items-center gap-5">
                    <Link className="text-white text-sm font-medium leading-normal hover:text-primary transition-colors" href="/">Home</Link>
                    <Link className="text-white text-sm font-medium leading-normal hover:text-primary transition-colors" href="/browse">Browse</Link>
                    <Link className="text-white text-sm font-medium leading-normal hover:text-primary transition-colors" href="/posts">Posts</Link>
                    <Link className="text-white text-sm font-medium leading-normal hover:text-primary transition-colors" href="/messages">Messages</Link>
                    <Link className="text-white text-sm font-medium leading-normal hover:text-primary transition-colors" href="/proposals">Proposals</Link>
                    <Link className="text-white text-sm font-medium leading-normal hover:text-primary transition-colors" href="/my-team">My Team</Link>
                </nav>
            </div>

            <div className="hidden lg:flex items-center gap-3">
                <Link href="/notifications">
                    <button className="relative p-2 hover:bg-white/10 rounded-lg transition-all">
                        <span className="material-symbols-outlined text-white">notifications</span>
                        <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full"></span>
                    </button>
                </Link>
                <Link href="/register">
                    <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-background-dark text-sm font-bold leading-normal tracking-[0.015em] hover:bg-opacity-90 transition-all">
                        <span className="truncate">Sign Up</span>
                    </button>
                </Link>
                <Link href="/login">
                    <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-border text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-[#344a3c] transition-all">
                        <span className="truncate">Login</span>
                    </button>
                </Link>
            </div>


            {/* Mobile - Show notification icon and auth buttons */}
            <div className="lg:hidden flex items-center gap-2">
                <Link href="/notifications">
                    <button className="relative p-2 hover:bg-white/10 rounded-lg transition-all">
                        <span className="material-symbols-outlined text-white text-2xl">notifications</span>
                        <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full"></span>
                    </button>
                </Link>
                <Link href="/login">
                    <button className="bg-border text-white text-sm font-bold px-4 py-2 rounded-lg">
                        Login
                    </button>
                </Link>
            </div>
        </header>
    );
}
