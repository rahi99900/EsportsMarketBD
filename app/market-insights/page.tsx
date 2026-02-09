"use client";

import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import { motion } from "framer-motion";
import { useState } from "react";

export default function MarketInsightsPage() {
    const [activeCategory, setActiveCategory] = useState("all");

    const insights = [
        {
            id: 1,
            category: "trends",
            title: "Rise of Valorant in Bangladesh: A 2025 Analysis",
            excerpt: "Valorant continues to dominate the Bangladesh esports scene with a 45% increase in competitive players...",
            author: "Market Research Team",
            date: "Feb 5, 2026",
            readTime: "5 min read",
            image: "",
            stats: { views: "2.4K", likes: 156 }
        },
        {
            id: 2,
            category: "salary",
            title: "Average Esports Salaries in Bangladesh 2026",
            excerpt: "A comprehensive breakdown of player, coach, and team manager salaries across different games and skill levels...",
            author: "Data Analytics",
            date: "Feb 3, 2026",
            readTime: "8 min read",
            image: "",
            stats: { views: "3.1K", likes: 203 }
        },
        {
            id: 3,
            category: "reports",
            title: "Q1 2026 Recruitment Report",
            excerpt: "Teams are actively recruiting with PUBG Mobile and Valorant leading in open positions...",
            author: "Industry Report",
            date: "Jan 30, 2026",
            readTime: "6 min read",
            image: "",
            stats: { views: "1.8K", likes: 98 }
        },
        {
            id: 4,
            category: "trends",
            title: "Mobile Gaming vs PC Gaming: What Teams Prefer",
            excerpt: "An analysis of team preferences shows interesting trends in platform selection...",
            author: "Market Research Team",
            date: "Jan 28, 2026",
            readTime: "4 min read",
            image: "",
            stats: { views: "2.7K", likes: 187 }
        }
    ];

    const topGames = [
        { name: "Valorant", growth: "+45%", color: "text-red-400", players: "15K+" },
        { name: "PUBG Mobile", growth: "+32%", color: "text-yellow-400", players: "28K+" },
        { name: "CS2", growth: "+28%", color: "text-blue-400", players: "8K+" },
        { name: "Free Fire", growth: "+15%", color: "text-orange-400", players: "22K+" }
    ];

    const marketStats = [
        { label: "Active Players", value: "75K+", change: "+18%", icon: "sports_esports" },
        { label: "Professional Teams", value: "250+", change: "+25%", icon: "groups" },
        { label: "Monthly Tournaments", value: "48", change: "+12%", icon: "emoji_events" },
        { label: "Avg. Team Salary", value: "৳18K", change: "+8%", icon: "payments" }
    ];

    const filteredInsights = activeCategory === "all"
        ? insights
        : insights.filter(i => i.category === activeCategory);

    return (
        <div className="relative flex flex-col min-h-screen w-full bg-background-dark">
            <Header />

            <main className="flex-1 py-6 px-4 sm:px-6 max-w-7xl mx-auto w-full">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <div className="mb-8">
                        <h1 className="text-white text-3xl sm:text-4xl font-bold mb-2">Market Insights</h1>
                        <p className="text-gray-400">Data-driven insights into Bangladesh's esports industry</p>
                    </div>

                    {/* Market Stats */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
                        {marketStats.map((stat, i) => (
                            <motion.div
                                key={i}
                                className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-2xl p-5"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                whileHover={{ y: -4 }}
                            >
                                <div className="flex items-center gap-2 mb-3">
                                    <span className="material-symbols-outlined text-primary">{stat.icon}</span>
                                    <span className="text-green-400 text-xs font-bold">{stat.change}</span>
                                </div>
                                <p className="text-2xl sm:text-3xl font-bold text-white mb-1">{stat.value}</p>
                                <p className="text-xs sm:text-sm text-gray-400">{stat.label}</p>
                            </motion.div>
                        ))}
                    </div>

                    <div className="grid lg:grid-cols-3 gap-6">
                        {/* Main Content */}
                        <div className="lg:col-span-2">
                            {/* Filters */}
                            <div className="flex gap-3 mb-6 overflow-x-auto no-scrollbar pb-2">
                                <FilterButton label="All" active={activeCategory === "all"} onClick={() => setActiveCategory("all")} />
                                <FilterButton label="Trends" active={activeCategory === "trends"} onClick={() => setActiveCategory("trends")} />
                                <FilterButton label="Salary Reports" active={activeCategory === "salary"} onClick={() => setActiveCategory("salary")} />
                                <FilterButton label="Industry Reports" active={activeCategory === "reports"} onClick={() => setActiveCategory("reports")} />
                            </div>

                            {/* Insights Grid */}
                            <div className="space-y-6">
                                {filteredInsights.map((insight, i) => (
                                    <InsightCard key={insight.id} insight={insight} index={i} />
                                ))}
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div className="space-y-6">
                            {/* Top Growing Games */}
                            <motion.div
                                className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-2xl p-6"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                            >
                                <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                                    <span className="material-symbols-outlined text-primary">trending_up</span>
                                    Top Growing Games
                                </h3>
                                <div className="space-y-4">
                                    {topGames.map((game, i) => (
                                        <div key={i} className="flex items-center justify-between">
                                            <div>
                                                <p className="text-white font-bold text-sm">{game.name}</p>
                                                <p className="text-gray-400 text-xs">{game.players} players</p>
                                            </div>
                                            <span className={`${game.color} font-bold text-sm`}>{game.growth}</span>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>

                            {/* Quick Stats */}
                            <motion.div
                                className="bg-gradient-to-br from-primary/20 to-teal-400/20 border border-primary/30 rounded-2xl p-6"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.1 }}
                            >
                                <h3 className="text-white font-bold mb-4">Did You Know?</h3>
                                <div className="space-y-4 text-gray-300 text-sm">
                                    <div className="flex items-start gap-2">
                                        <span className="material-symbols-outlined text-primary text-sm mt-0.5">info</span>
                                        <p>Bangladesh has seen a 40% increase in esports viewership in 2025</p>
                                    </div>
                                    <div className="flex items-start gap-2">
                                        <span className="material-symbols-outlined text-primary text-sm mt-0.5">info</span>
                                        <p>Dhaka hosts 60% of all professional esports teams</p>
                                    </div>
                                    <div className="flex items-start gap-2">
                                        <span className="material-symbols-outlined text-primary text-sm mt-0.5">info</span>
                                        <p>Average player age is 18-24 years old</p>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Newsletter */}
                            <motion.div
                                className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-2xl p-6"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.2 }}
                            >
                                <h3 className="text-white font-bold mb-2">Get Weekly Insights</h3>
                                <p className="text-gray-400 text-sm mb-4">Subscribe to receive market updates</p>
                                <input
                                    type="email"
                                    placeholder="Your email"
                                    className="w-full bg-background-dark border border-border rounded-lg px-3 py-2.5 text-sm text-white mb-3 focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                                />
                                <button className="w-full bg-primary text-background-dark font-bold py-3 rounded-xl hover:bg-green-400 transition-all">
                                    Subscribe
                                </button>
                            </motion.div>
                        </div>
                    </div>
                </motion.div>
            </main>

            <Footer />
        </div>
    );
}

function FilterButton({ label, active, onClick }: any) {
    return (
        <motion.button
            onClick={onClick}
            className={`px-4 py-2 rounded-xl font-bold text-sm whitespace-nowrap transition-all ${active
                    ? "bg-primary text-background-dark"
                    : "bg-white/5 text-gray-400 hover:bg-white/10"
                }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
        >
            {label}
        </motion.button>
    );
}

function InsightCard({ insight, index }: any) {
    return (
        <motion.div
            className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-2xl overflow-hidden hover:border-primary/50 transition-all cursor-pointer"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -4 }}
        >
            {/* Image Placeholder */}
            <div className="h-48 bg-gradient-to-r from-primary/20 to-teal-500/20 relative">
                <div className="absolute top-4 left-4">
                    <span className="bg-primary text-background-dark text-xs font-bold px-3 py-1 rounded-lg capitalize">
                        {insight.category}
                    </span>
                </div>
            </div>

            <div className="p-6">
                <h3 className="text-white font-bold text-xl mb-3 hover:text-primary transition-colors">
                    {insight.title}
                </h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">{insight.excerpt}</p>

                <div className="flex items-center justify-between text-sm border-t border-white/10 pt-4">
                    <div className="flex items-center gap-4 text-gray-500">
                        <span>{insight.date}</span>
                        <span>•</span>
                        <span>{insight.readTime}</span>
                    </div>
                    <div className="flex items-center gap-4 text-gray-500">
                        <div className="flex items-center gap-1">
                            <span className="material-symbols-outlined text-xs">visibility</span>
                            <span className="text-xs">{insight.stats.views}</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <span className="material-symbols-outlined text-xs">favorite</span>
                            <span className="text-xs">{insight.stats.likes}</span>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
