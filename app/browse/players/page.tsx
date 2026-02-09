"use client";

import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Link from "next/link";

export default function BrowsePlayersPage() {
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
                    <h1 className="text-white text-3xl sm:text-4xl font-bold mb-2">Browse Players</h1>
                    <p className="text-gray-400">Find talented players for your team</p>
                </div>

                {/* Search and Filter Bar */}
                <div className="mb-6 flex flex-col sm:flex-row gap-4">
                    <div className="flex-1 relative">
                        <input
                            type="text"
                            placeholder="Search by name or username..."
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
                        <span className="bg-primary text-background-dark text-xs font-bold px-2 py-0.5 rounded-full">3</span>
                    </button>
                </div>

                <div className="flex gap-6">
                    {/* Filters Sidebar */}
                    <AnimatePresence>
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
                                    <div className="h-full lg:h-auto bg-surface-dark lg:bg-transparent p-4 lg:p-0">
                                        {/* Mobile close button */}
                                        <button
                                            onClick={() => setShowFilters(false)}
                                            className="lg:hidden absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
                                        >
                                            <span className="material-symbols-outlined">close</span>
                                        </button>

                                        <FilterSidebar />
                                    </div>
                                </motion.div>
                            </>
                        )}
                    </AnimatePresence>

                    {/* Results */}
                    <div className="flex-1">
                        <div className="flex items-center justify-between mb-6">
                            <p className="text-gray-400">Showing <span className="text-white font-bold">248</span> players</p>
                            <select className="px-4 py-2 bg-surface-glass backdrop-blur-xl border border-white/20 rounded-lg text-white custom-select">
                                <option value="rating">Sort by: Rating</option>
                                <option value="experience">Experience</option>
                                <option value="recent">Most Recent</option>
                                <option value="tournaments">Tournament Count</option>
                            </select>
                        </div>

                        {/* Player Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                            {[...Array(12)].map((_, i) => (
                                <div key={i} className="w-full max-w-sm sm:max-w-none">
                                    <PlayerCard index={i} />
                                </div>
                            ))}
                        </div>

                        {/* Pagination */}
                        <div className="mt-8 flex items-center justify-center gap-2">
                            <button className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/20 rounded-lg text-white transition-all">
                                Previous
                            </button>
                            {[1, 2, 3, 4, 5].map((page) => (
                                <button
                                    key={page}
                                    className={`px-4 py-2 rounded-lg transition-all ${page === 1
                                        ? "bg-primary text-background-dark font-bold"
                                        : "bg-white/5 hover:bg-white/10 border border-white/20 text-white"
                                        }`}
                                >
                                    {page}
                                </button>
                            ))}
                            <button className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/20 rounded-lg text-white transition-all">
                                Next
                            </button>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}

function FilterSidebar() {
    return (
        <div className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-2xl p-6 sticky top-24">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-white font-bold">Filters</h3>
                <button className="text-primary text-sm font-medium hover:underline">Reset All</button>
            </div>

            <div className="space-y-6">
                {/* Game Filter */}
                <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Game</label>
                    <select className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white custom-select">
                        <option value="">All Games</option>
                        <option value="valorant">Valorant</option>
                        <option value="cs2">CS2</option>
                        <option value="pubg">PUBG Mobile</option>
                        <option value="freefire">Free Fire</option>
                        <option value="mobilelegends">Mobile Legends</option>
                        <option value="lol">League of Legends</option>
                        <option value="efootball">eFootball</option>
                        <option value="honorofkings">Honor of Kings</option>
                    </select>
                </div>

                {/* Role Filter */}
                <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Role</label>
                    <div className="space-y-2">
                        {["Duelist", "Controller", "Sentinel", "Initiator"].map((role) => (
                            <label key={role} className="flex items-center gap-2 cursor-pointer">
                                <input type="checkbox" className="custom-checkbox" />
                                <span className="text-white text-sm">{role}</span>
                            </label>
                        ))}
                    </div>
                </div>

                {/* Rank Filter */}
                <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Minimum Rank</label>
                    <select className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white custom-select">
                        <option value="">Any Rank</option>
                        <option value="iron">Iron</option>
                        <option value="bronze">Bronze</option>
                        <option value="silver">Silver</option>
                        <option value="gold">Gold</option>
                        <option value="platinum">Platinum</option>
                        <option value="diamond">Diamond</option>
                    </select>
                </div>

                {/* Experience Filter */}
                <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Experience</label>
                    <input
                        type="range"
                        min="0"
                        max="10"
                        defaultValue="0"
                        className="w-full accent-primary"
                    />
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                        <span>0 years</span>
                        <span>10+ years</span>
                    </div>
                </div>

                {/* Location Filter */}
                <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Location</label>
                    <select className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white custom-select">
                        <option value="">All Locations</option>
                        <option value="dhaka">Dhaka</option>
                        <option value="chittagong">Chittagong</option>
                        <option value="sylhet">Sylhet</option>
                        <option value="rajshahi">Rajshahi</option>
                    </select>
                </div>

                {/* Availability Filter */}
                <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Availability</label>
                    <div className="space-y-2">
                        {["Available", "In Team", "Not Looking"].map((status) => (
                            <label key={status} className="flex items-center gap-2 cursor-pointer">
                                <input type="checkbox" className="custom-checkbox" />
                                <span className="text-white text-sm">{status}</span>
                            </label>
                        ))}
                    </div>
                </div>

                {/* Verified Only */}
                <div>
                    <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" className="custom-checkbox" />
                        <span className="text-white text-sm">Verified Players Only</span>
                        <span className="material-symbols-outlined text-primary text-sm">verified</span>
                    </label>
                </div>

                <button className="w-full py-3 bg-primary hover:bg-green-400 text-background-dark font-bold rounded-xl transition-colors">
                    Apply Filters
                </button>
            </div >
        </div >
    );
}

function PlayerCard({ index }: any) {
    const isAvailable = index % 3 === 0;
    const isVerified = index % 4 === 0;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ y: -2 }}
            className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-lg p-3 hover:border-primary/50 transition-all cursor-pointer group"
        >
            <Link href="/player-details/crimson">
                <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/30 to-teal-400/30 flex-shrink-0"></div>
                        <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                                <h3 className="text-white font-bold text-sm group-hover:text-primary transition-colors truncate">{"Crimson"}</h3>
                                {isVerified && (
                                    <span className="material-symbols-outlined text-primary text-sm" title="Verified">
                                        verified
                                    </span>
                                )}
                            </div>
                            <p className="text-gray-400 text-xs truncate">@crimson_gamer</p>
                        </div>
                    </div>
                    {isAvailable && (
                        <span className="px-2 py-0.5 bg-primary/20 text-primary text-xs font-bold rounded-full flex-shrink-0">
                            Available
                        </span>
                    )}
                </div>

                <div className="flex items-center gap-1 mb-2">
                    <span className="material-symbols-outlined text-gray-500 text-sm">location_on</span>
                    <span className="text-gray-400 text-xs">Dhaka, Bangladesh</span>
                </div>

                <div className="flex flex-wrap gap-1 mb-2">
                    <span className="px-2 py-0.5 bg-blue-500/20 text-blue-400 text-xs font-medium rounded-full">
                        Valorant
                    </span>
                    <span className="px-2 py-0.5 bg-purple-500/20 text-purple-400 text-xs font-medium rounded-full">
                        Duelist
                    </span>
                    <span className="px-2 py-0.5 bg-yellow-500/20 text-yellow-400 text-xs font-medium rounded-full">
                        Diamond
                    </span>
                </div>

                <div className="grid grid-cols-3 gap-1.5 mb-2 p-1.5 bg-white/5 rounded">
                    <div>
                        <p className="text-gray-500 text-[10px] uppercase">Experience</p>
                        <p className="text-white font-bold text-xs">3 yrs</p>
                    </div>
                    <div>
                        <p className="text-gray-500 text-[10px] uppercase">Tournaments</p>
                        <p className="text-white font-bold text-xs">12</p>
                    </div>
                    <div>
                        <p className="text-gray-500 text-[10px] uppercase">Rating</p>
                        <div className="flex items-center gap-0.5">
                            <span className="material-symbols-outlined text-yellow-400 text-xs">star</span>
                            <p className="text-white font-bold text-xs">4.8</p>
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
