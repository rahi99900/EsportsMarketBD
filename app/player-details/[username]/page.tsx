"use client";

import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import { motion } from "framer-motion";
import { useState, use } from "react";
import Link from "next/link";

export default function PlayerDetailsPage({ params }: { params: Promise<{ username: string }> }) {
    const { username } = use(params);
    const [activeTab, setActiveTab] = useState("about");

    // Mock player data - in real app, fetch based on params.username
    const player = {
        username: username,
        name: "Crimson",
        game: "Valorant",
        role: "Duelist",
        rank: "Immortal 3",
        rating: 4.8,
        totalReviews: 24,
        location: "Dhaka, Bangladesh",
        availability: "Available Now",
        verified: true,
        memberSince: "Jan 2024",
        stats: {
            kdRatio: "1.45",
            winRate: "67%",
            avgScore: "245",
            hoursPlayed: "2,500+"
        },
        bio: "Professional Valorant player with over 2 years of competitive experience. Specializing in entry fragging and aggressive playstyles. Looking for serious competitive teams only.",
        achievements: [
            "Bangladesh Valorant Championship 2025 - 1st Place",
            "South Asia Finals 2024 - Top 4",
            "Multiple tournament MVPs"
        ],
        skills: [
            { name: "Aim", level: 95 },
            { name: "Game Sense", level: 90 },
            { name: "Communication", level: 85 },
            { name: "Leadership", level: 75 }
        ],
        history: [
            { team: "Phantom Esports", role: "Duelist", period: "Jan 2024 - Present", active: true },
            { team: "Thunder Squad", role: "Entry Fragger", period: "Jun 2023 - Dec 2023", active: false }
        ],
        reviews: [
            { reviewer: "Nova", rating: 5, comment: "Excellent player, great communication!", date: "1 week ago" },
            { reviewer: "ShadowSlayer", rating: 5, comment: "Carried us to victory multiple times", date: "2 weeks ago" },
            { reviewer: "Blitz", rating: 4, comment: "Skilled but can improve on teamwork", date: "1 month ago" }
        ]
    };

    return (
        <div className="relative flex flex-col min-h-screen w-full bg-background-dark">
            <Header />

            <main className="flex-1 py-6 px-4 sm:px-6 max-w-7xl mx-auto w-full">
                {/* Back Button */}
                <button
                    onClick={() => window.history.back()}
                    className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-6"
                >
                    <span className="material-symbols-outlined">arrow_back</span>
                    <span className="font-medium">Back</span>
                </button>

                {/* Cover & Profile */}
                <motion.div
                    className="relative bg-surface-glass backdrop-blur-xl border border-white/20 rounded-2xl overflow-hidden mb-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    {/* Cover Image */}
                    <div className="h-40 sm:h-48 bg-gradient-to-r from-primary/20 via-teal-500/20 to-purple-500/20"></div>

                    {/* Profile Info */}
                    <div className="p-6 sm:p-8">
                        <div className="flex flex-col sm:flex-row gap-6 -mt-20 sm:-mt-16">
                            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary/30 to-teal-400/30 border-4 border-surface-dark flex-shrink-0"></div>

                            <div className="flex-1 sm:mt-12">
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                                    <div>
                                        <div className="flex items-center gap-2 mb-2">
                                            <h1 className="text-white text-2xl sm:text-3xl font-bold">{player.name}</h1>
                                            {player.verified && <span className="material-symbols-outlined text-primary text-2xl">verified</span>}
                                        </div>
                                        <p className="text-primary text-sm font-bold">@{player.username}</p>
                                    </div>

                                    <div className="flex gap-3">
                                        <motion.button
                                            className="bg-primary text-background-dark font-bold px-6 py-3 rounded-xl hover:bg-green-400 transition-all"
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.98 }}
                                        >
                                            Message
                                        </motion.button>
                                        <motion.button
                                            className="bg-white/5 border border-white/10 text-white font-bold px-6 py-3 rounded-xl hover:bg-white/10 transition-all"
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.98 }}
                                        >
                                            Share
                                        </motion.button>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-white/10">
                                    <Stat label="Rating" value={player.rating} icon="star" color="text-yellow-400" />
                                    <Stat label="Reviews" value={player.totalReviews} icon="rate_review" color="text-blue-400" />
                                    <Stat label="Member Since" value={player.memberSince} icon="calendar_today" color="text-purple-400" />
                                    <Stat label="Status" value={player.availability} icon="check_circle" color="text-green-400" />
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                <div className="grid lg:grid-cols-3 gap-6">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Tabs */}
                        <div className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-2xl overflow-hidden">
                            <div className="flex gap-4 border-b border-white/10 p-4 overflow-x-auto no-scrollbar">
                                {["about", "stats", "history", "reviews"].map((tab) => (
                                    <button
                                        key={tab}
                                        onClick={() => setActiveTab(tab)}
                                        className={`pb-2 px-4 font-bold text-sm capitalize whitespace-nowrap transition-colors ${activeTab === tab
                                            ? "text-primary border-b-2 border-primary"
                                            : "text-gray-400 hover:text-white"
                                            }`}
                                    >
                                        {tab}
                                    </button>
                                ))}
                            </div>

                            <div className="p-6">
                                {activeTab === "about" && (
                                    <div className="space-y-6">
                                        <div>
                                            <h3 className="text-white font-bold mb-3">About</h3>
                                            <p className="text-gray-300 leading-relaxed">{player.bio}</p>
                                        </div>

                                        <div>
                                            <h3 className="text-white font-bold mb-3">Achievements</h3>
                                            <ul className="space-y-2">
                                                {player.achievements.map((achievement, i) => (
                                                    <li key={i} className="flex items-start gap-2 text-gray-300">
                                                        <span className="material-symbols-outlined text-primary text-sm mt-0.5">emoji_events</span>
                                                        {achievement}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        <div>
                                            <h3 className="text-white font-bold mb-4">Skills</h3>
                                            <div className="space-y-4">
                                                {player.skills.map((skill, i) => (
                                                    <div key={i}>
                                                        <div className="flex justify-between mb-2">
                                                            <span className="text-white text-sm">{skill.name}</span>
                                                            <span className="text-primary text-sm font-bold">{skill.level}%</span>
                                                        </div>
                                                        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                                                            <motion.div
                                                                className="h-full bg-primary"
                                                                initial={{ width: 0 }}
                                                                animate={{ width: `${skill.level}%` }}
                                                                transition={{ duration: 1, delay: i * 0.1 }}
                                                            />
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {activeTab === "stats" && (
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <StatCard label="K/D Ratio" value={player.stats.kdRatio} icon="target" />
                                        <StatCard label="Win Rate" value={player.stats.winRate} icon="trending_up" />
                                        <StatCard label="Avg Score" value={player.stats.avgScore} icon="analytics" />
                                        <StatCard label="Hours Played" value={player.stats.hoursPlayed} icon="schedule" />
                                    </div>
                                )}

                                {activeTab === "history" && (
                                    <div className="space-y-3">
                                        {player.history.map((entry, i) => (
                                            <div key={i} className="flex items-center gap-4 p-4 bg-white/5 rounded-xl">
                                                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/30 to-teal-400/30"></div>
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-2 mb-1">
                                                        <h4 className="text-white font-bold">{entry.team}</h4>
                                                        {entry.active && <span className="text-xs bg-primary/20 text-primary px-2 py-0.5 rounded font-bold">Active</span>}
                                                    </div>
                                                    <p className="text-sm text-gray-400">{entry.role} • {entry.period}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {activeTab === "reviews" && (
                                    <div className="space-y-4">
                                        {player.reviews.map((review, i) => (
                                            <div key={i} className="p-4 bg-white/5 rounded-xl">
                                                <div className="flex items-center justify-between mb-2">
                                                    <div className="flex items-center gap-2">
                                                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500/30 to-pink-500/30"></div>
                                                        <span className="text-white font-bold text-sm">{review.reviewer}</span>
                                                    </div>
                                                    <div className="flex items-center gap-1">
                                                        {[...Array(review.rating)].map((_, j) => (
                                                            <span key={j} className="material-symbols-outlined text-yellow-400 text-sm">star</span>
                                                        ))}
                                                    </div>
                                                </div>
                                                <p className="text-gray-300 text-sm mb-2">{review.comment}</p>
                                                <p className="text-gray-500 text-xs">{review.date}</p>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Game Info */}
                        <motion.div
                            className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-2xl p-6"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                        >
                            <h3 className="text-white font-bold mb-4">Game Information</h3>
                            <div className="space-y-3">
                                <InfoRow icon="sports_esports" label="Primary Game" value={player.game} />
                                <InfoRow icon="emoji_events" label="Main Role" value={player.role} />
                                <InfoRow icon="military_tech" label="Current Rank" value={player.rank} />
                                <InfoRow icon="location_on" label="Location" value={player.location} />
                            </div>
                        </motion.div>

                        {/* Quick Actions */}
                        <motion.div
                            className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-2xl p-6"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 }}
                        >
                            <h3 className="text-white font-bold mb-4">Quick Actions</h3>
                            <div className="space-y-3">
                                <ActionButton icon="mail" label="Send Message" />
                                <ActionButton icon="person_add" label="Add to Roster" />
                                <ActionButton icon="flag" label="Report Profile" color="text-red-400" />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}

function Stat({ label, value, icon, color }: any) {
    return (
        <div className="text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
                <span className={`material-symbols-outlined text-sm ${color}`}>{icon}</span>
                <p className="text-white font-bold">{value}</p>
            </div>
            <p className="text-gray-400 text-xs">{label}</p>
        </div>
    );
}

function StatCard({ label, value, icon }: any) {
    return (
        <div className="bg-white/5 p-4 rounded-xl">
            <div className="flex items-center gap-3 mb-2">
                <span className="material-symbols-outlined text-primary">{icon}</span>
                <span className="text-gray-400 text-sm">{label}</span>
            </div>
            <p className="text-white text-2xl font-bold">{value}</p>
        </div>
    );
}

function InfoRow({ icon, label, value }: any) {
    return (
        <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-primary text-xl">{icon}</span>
            <div className="flex-1">
                <p className="text-gray-400 text-xs">{label}</p>
                <p className="text-white font-medium text-sm">{value}</p>
            </div>
        </div>
    );
}

function ActionButton({ icon, label, color = "text-primary" }: any) {
    return (
        <button className="w-full flex items-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg p-3 text-white transition-all">
            <span className={`material-symbols-outlined ${color}`}>{icon}</span>
            <span className="text-sm font-medium">{label}</span>
        </button>
    );
}
