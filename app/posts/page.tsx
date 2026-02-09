"use client";

import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import Link from "next/link";
import { useState } from "react";

export default function PostsPage() {
    const [searchQuery, setSearchQuery] = useState("");
    const [activeTab, setActiveTab] = useState("all");
    const [selectedGame, setSelectedGame] = useState("");
    const [sortBy, setSortBy] = useState("recent");

    const allPosts = [
        {
            id: "1",
            type: "LFP",
            title: "Phantom Esports Looking for Controller",
            game: "Valorant",
            author: "Phantom Esports",
            authorType: "Team",
            location: "Dhaka",
            description: "Looking for a dedicated Controller main for upcoming national qualifiers. Must be vocal and 18+.",
            tags: ["Controller", "Ascendant+", "18+"],
            postedTime: "2 hours ago",
            expires: "14 days",
        },
        {
            id: "2",
            type: "LFT",
            title: "Ex-T1 Assaulter Looking for Competitive Team",
            game: "PUBG Mobile",
            author: "ShadowSlayer",
            authorType: "Player",
            location: "Chittagong",
            description: "Ex-T1 player looking for a competitive roster. Main assaulter. Available for scrims daily 6PM-12AM.",
            tags: ["Fragger", "KD 5.2", "Conqueror"],
            postedTime: "5 hours ago",
            expires: "7 days",
            verified: true,
        },
        {
            id: "3",
            type: "LFP",
            title: "Vortex Gaming Needs IGL",
            game: "CS2",
            author: "Vortex Gaming",
            authorType: "Team",
            location: "Remote",
            description: "Rebuilding roster for next season. Need an IGL with experience in strat calling and map control.",
            tags: ["IGL", "Faceit Lvl 8+", "Competitive"],
            postedTime: "1 day ago",
            expires: "21 days",
        },
        {
            id: "4",
            type: "Coaching",
            title: "Professional Coach Available for Valorant Teams",
            game: "Valorant",
            author: "Coach Mentor",
            authorType: "Coach",
            location: "Dhaka",
            description: "10+ years experience in tactical shooters. Specialized in strategy development and team coordination.",
            tags: ["Strategy", "Team Building", "Competitive"],
            postedTime: "3 hours ago",
            expires: "30 days",
            verified: true,
        },
    ];

    // Filter posts based on search, tab, and game
    const filteredPosts = allPosts.filter((post) => {
        const matchesSearch = searchQuery === "" ||
            post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            post.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
            post.author.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesTab = activeTab === "all" ||
            (activeTab === "lft" && post.type === "LFT") ||
            (activeTab === "lfp" && post.type === "LFP") ||
            (activeTab === "coaching" && post.type === "Coaching");

        const matchesGame = selectedGame === "" || post.game === selectedGame;

        return matchesSearch && matchesTab && matchesGame;
    });

    return (
        <div className="relative flex flex-col min-h-screen w-full">
            <Header />

            <main className="flex-1 py-8 px-4 max-w-[1200px] mx-auto w-full">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
                    <div>
                        <h1 className="text-white text-3xl font-bold mb-1">Posts</h1>
                        <p className="text-gray-400 text-sm">Browse recruitment posts and opportunities</p>
                    </div>
                    <Link href="/posts/create">
                        <button className="bg-primary text-background-dark font-bold px-5 py-2.5 rounded-lg hover:bg-opacity-90 transition-all flex items-center gap-2">
                            <span className="material-symbols-outlined text-sm">add</span>
                            Create Post
                        </button>
                    </Link>
                </div>

                {/* Search Bar */}
                <div className="mb-6">
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Search posts by title, description, or author..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-11 pr-4 py-2.5 bg-surface-glass backdrop-blur-xl border border-white/20 rounded-xl text-white placeholder-gray-500 focus:border-primary focus:outline-none transition-colors"
                        />
                        <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 text-xl">
                            search
                        </span>
                    </div>
                </div>

                {/* Filter Tabs */}
                <div className="flex gap-3 mb-6 overflow-x-auto no-scrollbar border-b border-white/10">
                    <button
                        onClick={() => setActiveTab("all")}
                        className={`pb-2.5 px-3 border-b-2 transition-colors whitespace-nowrap text-sm font-medium ${activeTab === "all"
                            ? "border-primary text-primary"
                            : "border-transparent text-gray-400 hover:text-white"
                            }`}
                    >
                        All Posts
                    </button>
                    <button
                        onClick={() => setActiveTab("lft")}
                        className={`pb-2.5 px-3 border-b-2 transition-colors whitespace-nowrap text-sm font-medium ${activeTab === "lft"
                            ? "border-primary text-primary"
                            : "border-transparent text-gray-400 hover:text-white"
                            }`}
                    >
                        Looking for Team (LFT)
                    </button>
                    <button
                        onClick={() => setActiveTab("lfp")}
                        className={`pb-2.5 px-3 border-b-2 transition-colors whitespace-nowrap text-sm font-medium ${activeTab === "lfp"
                            ? "border-primary text-primary"
                            : "border-transparent text-gray-400 hover:text-white"
                            }`}
                    >
                        Looking for Players (LFP)
                    </button>
                    <button
                        onClick={() => setActiveTab("coaching")}
                        className={`pb-2.5 px-3 border-b-2 transition-colors whitespace-nowrap text-sm font-medium ${activeTab === "coaching"
                            ? "border-primary text-primary"
                            : "border-transparent text-gray-400 hover:text-white"
                            }`}
                    >
                        Coaching
                    </button>
                </div>

                {/* Additional Filters */}
                <div className="flex flex-wrap gap-3 mb-6">
                    <select
                        value={selectedGame}
                        onChange={(e) => setSelectedGame(e.target.value)}
                        className="bg-surface-glass border border-white/20 text-white text-sm rounded-lg px-3 py-2 focus:border-primary focus:outline-none"
                    >
                        <option value="">All Games</option>
                        <option value="Valorant">Valorant</option>
                        <option value="PUBG Mobile">PUBG Mobile</option>
                        <option value="CS2">CS2</option>
                        <option value="Free Fire">Free Fire</option>
                    </select>
                    <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="bg-surface-glass border border-white/20 text-white text-sm rounded-lg px-3 py-2 focus:border-primary focus:outline-none"
                    >
                        <option value="recent">Sort by: Recent</option>
                        <option value="viewed">Sort by: Most Viewed</option>
                        <option value="closing">Sort by: Closing Soon</option>
                    </select>
                    <div className="flex items-center gap-2 text-sm text-gray-400 ml-auto">
                        <span className="font-medium text-white">{filteredPosts.length}</span>
                        {filteredPosts.length === 1 ? 'post' : 'posts'} found
                    </div>
                </div>

                {/* Posts List */}
                <div className="space-y-4">
                    {filteredPosts.length > 0 ? (
                        filteredPosts.map((post) => (
                            <PostCard key={post.id} post={post} />
                        ))
                    ) : (
                        <div className="text-center py-12">
                            <span className="material-symbols-outlined text-gray-600 text-6xl mb-4">search_off</span>
                            <p className="text-gray-400 text-lg">No posts found matching your filters</p>
                            <p className="text-gray-500 text-sm mt-2">Try adjusting your search or filters</p>
                        </div>
                    )}
                </div>
            </main>

            <Footer />
        </div>
    );
}

function PostCard({ post }: any) {
    return (
        <div className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-lg p-3 hover:border-primary/30 transition-all group">
            <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 min-w-0">
                    <div className="flex items-start gap-2 mb-2">
                        <div className={`w-9 h-9 flex-shrink-0 ${post.authorType === "Team" ? "rounded-lg" : "rounded-full"} bg-gradient-to-br from-primary/20 to-teal-400/20`}></div>
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-1.5 mb-0.5 flex-wrap">
                                <h3 className="text-white font-bold text-base hover:text-primary transition-colors truncate">{post.title}</h3>
                                <span className={`${post.type === "LFP" ? "bg-primary/20 text-primary" : post.type === "LFT" ? "bg-blue-500/20 text-blue-400" : "bg-purple-500/20 text-purple-400"
                                    } text-xs font-bold px-2 py-0.5 rounded flex-shrink-0`}>
                                    {post.type}
                                </span>
                            </div>
                            <div className="flex items-center gap-3 text-xs text-gray-400 flex-wrap">
                                <div className="flex items-center gap-1">
                                    {post.verified && <span className="material-symbols-outlined text-primary text-sm">verified</span>}
                                    <span className="truncate">{post.author}</span>
                                </div>
                                <span>•</span>
                                <span className="flex items-center gap-1">
                                    <span className="material-symbols-outlined text-xs">schedule</span>
                                    {post.postedTime}
                                </span>
                            </div>
                        </div>
                    </div>

                    <p className="text-gray-300 text-xs mb-2 line-clamp-2">{post.description}</p>

                    <div className="flex flex-wrap gap-1 mb-2">
                        <span className="px-2.5 py-0.5 bg-primary/10 border border-primary/20 text-primary text-xs font-medium rounded-full">
                            {post.game}
                        </span>
                        {post.tags.slice(0, 2).map((tag: string, idx: number) => (
                            <span key={idx} className="px-2.5 py-0.5 bg-white/5 text-gray-300 text-xs rounded-full">
                                {tag}
                            </span>
                        ))}
                        <span className="px-2.5 py-0.5 bg-white/5 text-gray-400 text-xs rounded-full flex items-center gap-1">
                            <span className="material-symbols-outlined text-xs">location_on</span>
                            {post.location}
                        </span>
                    </div>

                    <div className="flex items-center gap-3 text-xs text-gray-500">
                        <span className="flex items-center gap-1">
                            <span className="material-symbols-outlined text-sm">visibility</span>
                            234 views
                        </span>
                        <span>•</span>
                        <span className="text-yellow-500">Expires in {post.expires}</span>
                    </div>
                </div>

                <div className="flex sm:flex-col gap-2 sm:min-w-[100px]">
                    <Link href={`/post-details/${post.id}`} className="flex-1">
                        <button className="w-full px-4 py-2 bg-primary text-background-dark font-bold text-sm rounded-lg hover:bg-opacity-90 transition-all whitespace-nowrap">
                            View Details
                        </button>
                    </Link>
                    <button className="px-3 py-2 bg-white/5 hover:bg-white/10 text-white rounded-lg border border-white/10 transition-colors">
                        <span className="material-symbols-outlined text-lg">bookmark</span>
                    </button>
                </div>
            </div>
        </div>
    );
}
