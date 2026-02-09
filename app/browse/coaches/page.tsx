"use client";

import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import { motion } from "framer-motion";
import { useState } from "react";
import Link from "next/link";

export default function BrowseCoachesPage() {
    const [showFilters, setShowFilters] = useState(false);

    return (
        <div className="relative flex flex-col min-h-screen w-full bg-background-dark">
            <Header />

            <main className="flex-1 py-6 px-4 sm:px-6 max-w-7xl mx-auto w-full">
                {/* Back Button */}
                <Link href="/browse" className="inline-flex items-center gap-2 text-gray-400 hover:text-primary transition-colors mb-4">
                    <span className="material-symbols-outlined">arrow_back</span>
                    <span className="text-sm font-medium">Back to Browse</span>
                </Link>

                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-white text-3xl sm:text-4xl font-bold mb-2">Browse Coaches</h1>
                    <p className="text-gray-400">Find experienced coaches to level up your game</p>
                </div>

                {/* Search and Filter Bar */}
                <div className="mb-6 flex flex-col sm:flex-row gap-4">
                    <div className="flex-1 relative">
                        <input
                            type="text"
                            placeholder="Search coaches by name..."
                            className="w-full pl-12 pr-4 py-3 bg-surface-glass backdrop-blur-xl border border-white/20 rounded-xl text-white placeholder-gray-500 focus:border-primary focus:outline-none transition-colors"
                        />
                        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                            search
                        </span>
                    </div>
                    <button
                        onClick={() => setShowFilters(!showFilters)}
                        className="px-6 py-3 bg-surface-glass backdrop-blur-xl border border-white/20 rounded-xl text-white hover:border-primary transition-colors flex items-center gap-2"
                    >
                        <span className="material-symbols-outlined">tune</span>
                        <span>Filters</span>
                    </button>
                </div>

                <div className="flex gap-6">
                    {/* Filters Sidebar */}
                    {showFilters && (
                        <>
                            {/* Overlay for mobile */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="lg:hidden fixed inset-0 bg-black/70 backdrop-blur-sm z-40"
                                onClick={() => setShowFilters(false)}
                            />

                            {/* Filter Sidebar */}
                            <motion.div
                                initial={{ opacity: 0, x: -280 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -280 }}
                                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                                className="w-72 flex-shrink-0 lg:block fixed lg:relative top-0 left-0 h-full lg:h-auto z-50 lg:z-auto"
                            >
                                <div className="h-full lg:h-auto bg-surface-dark lg:bg-transparent p-4 lg:p-0 overflow-y-auto">
                                    {/* Mobile close button */}
                                    <button
                                        onClick={() => setShowFilters(false)}
                                        className="lg:hidden absolute top-4 right-4 text-gray-400 hover:text-white transition-colors z-10"
                                    >
                                        <span className="material-symbols-outlined">close</span>
                                    </button>

                                    <div className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-2xl p-6 lg:mt-0 mt-12 lg:sticky lg:top-24">
                                        <div className="flex items-center justify-between mb-6">
                                            <h3 className="text-white font-bold">Filters</h3>
                                            <button className="text-primary text-sm font-medium hover:underline">Reset All</button>
                                        </div>

                                        <div className="space-y-6">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-300 mb-2">Game Expertise</label>
                                                <div className="space-y-2">
                                                    {["Valorant", "Counter Strike 2", "PUBG Mobile", "Free Fire", "Mobile Legends", "League of Legends", "eFootball", "Honor of Kings"].map((game) => (
                                                        <label key={game} className="flex items-center gap-2 cursor-pointer">
                                                            <input type="checkbox" className="w-4 h-4 rounded border-white/20 bg-white/5 text-primary focus:ring-primary" />
                                                            <span className="text-white text-sm">{game}</span>
                                                        </label>
                                                    ))}
                                                </div>
                                            </div>

                                            <div>
                                                <label className="block text-sm font-medium text-gray-300 mb-2">Specialization</label>
                                                <div className="space-y-2">
                                                    {["Strategy", "Aim Training", "Mental Coach", "Team Coordination"].map((spec) => (
                                                        <label key={spec} className="flex items-center gap-2 cursor-pointer">
                                                            <input type="checkbox" className="custom-checkbox" />
                                                            <span className="text-white text-sm">{spec}</span>
                                                        </label>
                                                    ))}
                                                </div>
                                            </div>

                                            <div>
                                                <label className="block text-sm font-medium text-gray-300 mb-2">Availability</label>
                                                <div className="space-y-2">
                                                    {["Full-time", "Part-time", "Freelance"].map((avail) => (
                                                        <label key={avail} className="flex items-center gap-2 cursor-pointer">
                                                            <input type="checkbox" className="custom-checkbox" />
                                                            <span className="text-white text-sm">{avail}</span>
                                                        </label>
                                                    ))}
                                                </div>
                                            </div>

                                            <div>
                                                <label className="block text-sm font-medium text-gray-300 mb-2">Experience</label>
                                                <input
                                                    type="range"
                                                    min="0"
                                                    max="15"
                                                    defaultValue="0"
                                                    className="w-full accent-primary"
                                                />
                                                <div className="flex justify-between text-xs text-gray-500 mt-1">
                                                    <span>0 years</span>
                                                    <span>15+ years</span>
                                                </div>
                                            </div>

                                            <div>
                                                <label className="flex items-center gap-2 cursor-pointer">
                                                    <input type="checkbox" className="custom-checkbox" />
                                                    <span className="text-white text-sm">Available for Hire</span>
                                                </label>
                                            </div>

                                            <button className="w-full py-3 bg-primary hover:bg-green-400 text-background-dark font-bold rounded-xl transition-colors">
                                                Apply Filters
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </>
                    )}

                    {/* Results */}
                    <div className="flex-1">
                        <div className="flex items-center justify-between mb-6">
                            <p className="text-gray-400">Showing <span className="text-white font-bold">42</span> coaches</p>
                            <select className="px-4 py-2 bg-surface-glass backdrop-blur-xl border border-white/20 rounded-lg text-white custom-select">
                                <option value="rating">Sort by: Rating</option>
                                <option value="experience">Experience</option>
                                <option value="recent">Recent Activity</option>
                            </select>
                        </div>

                        {/* Coach Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                            {[...Array(9)].map((_, i) => (
                                <div key={i} className="w-full max-w-sm sm:max-w-none">
                                    <CoachCard index={i} />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}

function CoachCard({ index }: any) {
    const isAvailable = index % 2 === 0;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ y: -2 }}
            className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-lg p-3 hover:border-primary/50 transition-all cursor-pointer group"
        >
            <Link href="/coach-details/mentor-pro">
                <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500/30 to-blue-500/30 flex-shrink-0"></div>
                        <div className="min-w-0">
                            <h3 className="text-white font-bold text-sm group-hover:text-primary transition-colors truncate">Coach Mentor</h3>
                            <p className="text-gray-400 text-xs truncate">@mentor_pro</p>
                        </div>
                    </div>
                    {isAvailable && (
                        <span className="px-2 py-0.5 bg-primary/20 text-primary text-xs font-bold rounded-full flex-shrink-0">
                            Available
                        </span>
                    )}
                </div>

                <div className="flex flex-wrap gap-1 mb-2">
                    <span className="px-2 py-0.5 bg-blue-500/20 text-blue-400 text-xs font-medium rounded-full">
                        Strategy
                    </span>
                    <span className="px-2 py-0.5 bg-purple-500/20 text-purple-400 text-xs font-medium rounded-full">
                        Mental Coach
                    </span>
                </div>

                <div className="space-y-1 mb-2">
                    <div className="flex items-center gap-1.5 text-xs">
                        <span className="material-symbols-outlined text-gray-500 text-sm">sports_esports</span>
                        <span className="text-gray-400 truncate">Valorant, CS2</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs">
                        <span className="material-symbols-outlined text-gray-500 text-sm">work</span>
                        <span className="text-gray-400">Part-time</span>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-1.5 mb-2 p-1.5 bg-white/5 rounded">
                    <div>
                        <p className="text-gray-500 text-[10px] uppercase">Experience</p>
                        <p className="text-white font-bold text-xs">8 yrs</p>
                    </div>
                    <div>
                        <p className="text-gray-500 text-[10px] uppercase">Rating</p>
                        <div className="flex items-center gap-0.5">
                            <span className="material-symbols-outlined text-yellow-400 text-xs">star</span>
                            <p className="text-white font-bold text-xs">4.9</p>
                        </div>
                    </div>
                </div>

                <button className="w-full py-2 bg-primary/20 hover:bg-primary text-primary hover:text-background-dark text-xs font-medium rounded-lg transition-all group-hover:bg-primary group-hover:text-background-dark">
                    View Profile
                </button>
            </Link>
        </motion.div>
    );
}
