"use client";

import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import { motion } from "framer-motion";
import { useState } from "react";
import Link from "next/link";

export default function BrowsePage() {
    const [searchQuery, setSearchQuery] = useState("");
    const [searchType, setSearchType] = useState<"all" | "players" | "teams" | "coaches">("all");

    return (
        <div className="relative flex flex-col min-h-screen w-full bg-background-dark">
            <Header />

            <main className="flex-1 py-6 px-4 sm:px-6 max-w-7xl mx-auto w-full">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-white text-3xl sm:text-4xl font-bold mb-2">Browse Esports Talent</h1>
                    <p className="text-gray-400">Discover players, teams, and coaches across Bangladesh</p>
                </div>

                {/* Search Bar */}
                <div className="mb-8">
                    <div className="flex flex-col sm:flex-row gap-4">
                        <div className="flex-1 relative">
                            <input
                                type="text"
                                placeholder="Search for players, teams, or coaches..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-12 pr-4 py-3 bg-surface-glass backdrop-blur-xl border border-white/20 rounded-xl text-white placeholder-gray-500 focus:border-primary focus:outline-none transition-colors"
                            />
                            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                                search
                            </span>
                        </div>
                        <div className="flex gap-2">
                            <button
                                onClick={() => setSearchType("all")}
                                className={`px-4 py-3 rounded-xl font-medium transition-all ${searchType === "all"
                                    ? "bg-primary text-background-dark"
                                    : "bg-surface-glass border border-white/20 text-white hover:border-primary"
                                    }`}
                            >
                                All
                            </button>
                            <button
                                onClick={() => setSearchType("players")}
                                className={`px-4 py-3 rounded-xl font-medium transition-all ${searchType === "players"
                                    ? "bg-primary text-background-dark"
                                    : "bg-surface-glass border border-white/20 text-white hover:border-primary"
                                    }`}
                            >
                                Players
                            </button>
                            <button
                                onClick={() => setSearchType("teams")}
                                className={`px-4 py-3 rounded-xl font-medium transition-all ${searchType === "teams"
                                    ? "bg-primary text-background-dark"
                                    : "bg-surface-glass border border-white/20 text-white hover:border-primary"
                                    }`}
                            >
                                Teams
                            </button>
                            <button
                                onClick={() => setSearchType("coaches")}
                                className={`px-4 py-3 rounded-xl font-medium transition-all ${searchType === "coaches"
                                    ? "bg-primary text-background-dark"
                                    : "bg-surface-glass border border-white/20 text-white hover:border-primary"
                                    }`}
                            >
                                Coaches
                            </button>
                        </div>
                    </div>
                </div>

                {/* Players Section */}
                {(searchType === "all" || searchType === "players") && (
                    <section className="mb-12">
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h2 className="text-white text-2xl font-bold mb-1">Top Players</h2>
                                <p className="text-gray-400 text-sm">Featured talented players looking for teams</p>
                            </div>
                            <Link
                                href="/browse/players"
                                className="px-6 py-2 bg-primary/20 hover:bg-primary text-primary hover:text-background-dark rounded-lg font-medium transition-all flex items-center gap-2"
                            >
                                <span>See All Players</span>
                                <span className="material-symbols-outlined text-sm">arrow_forward</span>
                            </Link>
                        </div>

                        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            {[...Array(4)].map((_, i) => (
                                <PlayerCard key={i} index={i} />
                            ))}
                        </div>
                    </section>
                )}

                {/* Teams Section */}
                {(searchType === "all" || searchType === "teams") && (
                    <section className="mb-12">
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h2 className="text-white text-2xl font-bold mb-1">Active Teams</h2>
                                <p className="text-gray-400 text-sm">Professional and semi-pro teams recruiting</p>
                            </div>
                            <Link
                                href="/browse/teams"
                                className="px-6 py-2 bg-primary/20 hover:bg-primary text-primary hover:text-background-dark rounded-lg font-medium transition-all flex items-center gap-2"
                            >
                                <span>See All Teams</span>
                                <span className="material-symbols-outlined text-sm">arrow_forward</span>
                            </Link>
                        </div>

                        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            {[...Array(4)].map((_, i) => (
                                <TeamCard key={i} index={i} />
                            ))}
                        </div>
                    </section>
                )}

                {/* Coaches Section */}
                {(searchType === "all" || searchType === "coaches") && (
                    <section className="mb-12">
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h2 className="text-white text-2xl font-bold mb-1">Expert Coaches</h2>
                                <p className="text-gray-400 text-sm">Experienced coaches ready to level up your game</p>
                            </div>
                            <Link
                                href="/browse/coaches"
                                className="px-6 py-2 bg-primary/20 hover:bg-primary text-primary hover:text-background-dark rounded-lg font-medium transition-all flex items-center gap-2"
                            >
                                <span>See All Coaches</span>
                                <span className="material-symbols-outlined text-sm">arrow_forward</span>
                            </Link>
                        </div>

                        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            {[...Array(4)].map((_, i) => (
                                <CoachCard key={i} index={i} />
                            ))}
                        </div>
                    </section>
                )}

                {/* Quick Stats */}
                <section className="mt-12">
                    <div className="grid sm:grid-cols-3 gap-4">
                        <div className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-2xl p-6 text-center">
                            <div className="text-primary text-4xl font-bold mb-2">248</div>
                            <div className="text-gray-400">Active Players</div>
                        </div>
                        <div className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-2xl p-6 text-center">
                            <div className="text-primary text-4xl font-bold mb-2">86</div>
                            <div className="text-gray-400">Teams Recruiting</div>
                        </div>
                        <div className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-2xl p-6 text-center">
                            <div className="text-primary text-4xl font-bold mb-2">42</div>
                            <div className="text-gray-400">Expert Coaches</div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}

function PlayerCard({ index }: any) {
    const isAvailable = index % 2 === 0;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ y: -4 }}
            className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-xl p-4 hover:border-primary/50 transition-all cursor-pointer"
        >
            <Link href="/player-details/crimson">
                <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/30 to-teal-400/30"></div>
                    <div className="flex-1 min-w-0">
                        <h3 className="text-white font-bold truncate">Crimson</h3>
                        <p className="text-gray-400 text-xs">Diamond • Duelist</p>
                    </div>
                    {isAvailable && (
                        <span className="w-2 h-2 rounded-full bg-primary flex-shrink-0"></span>
                    )}
                </div>
                <div className="flex items-center gap-1 text-xs text-gray-400 mb-2">
                    <span className="material-symbols-outlined text-sm">location_on</span>
                    <span>Dhaka</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-yellow-400 text-sm">star</span>
                        <span className="text-white font-bold">4.8</span>
                    </div>
                    <span className="text-gray-400">3 yrs exp</span>
                </div>
            </Link>
        </motion.div>
    );
}

function TeamCard({ index }: any) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ y: -4 }}
            className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-xl overflow-hidden hover:border-primary/50 transition-all cursor-pointer"
        >
            <Link href="/team-details/phantom">
                <div className="h-16 bg-gradient-to-br from-primary/30 to-purple-500/30"></div>
                <div className="p-4 -mt-6">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/40 to-teal-400/40 border-2 border-background-dark mb-2"></div>
                    <h3 className="text-white font-bold mb-1 truncate">Phantom Esports</h3>
                    <p className="text-gray-400 text-xs mb-2">Valorant • Professional</p>
                    <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-1">
                            <span className="material-symbols-outlined text-yellow-400 text-sm">star</span>
                            <span className="text-white font-bold">4.9</span>
                        </div>
                        <span className="text-gray-400">12 members</span>
                    </div>
                </div>
            </Link>
        </motion.div>
    );
}

function CoachCard({ index }: any) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ y: -4 }}
            className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-xl p-4 hover:border-primary/50 transition-all cursor-pointer"
        >
            <Link href="/coach-details/mentor">
                <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500/30 to-blue-500/30"></div>
                    <div className="flex-1 min-w-0">
                        <h3 className="text-white font-bold truncate">Coach Mentor</h3>
                        <p className="text-gray-400 text-xs">Strategy Expert</p>
                    </div>
                </div>
                <div className="flex flex-wrap gap-1 mb-2">
                    <span className="px-2 py-0.5 bg-blue-500/20 text-blue-400 text-xs rounded-full">Valorant</span>
                    <span className="px-2 py-0.5 bg-purple-500/20 text-purple-400 text-xs rounded-full">CS2</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-yellow-400 text-sm">star</span>
                        <span className="text-white font-bold">4.9</span>
                    </div>
                    <span className="text-gray-400">8 yrs exp</span>
                </div>
            </Link>
        </motion.div>
    );
}
