"use client";

import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import { motion } from "framer-motion";
import { useState, use } from "react";
import Link from "next/link";

export default function TeamDetailsPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = use(params);
    const [activeTab, setActiveTab] = useState("about");

    // Mock team data
    const team = {
        slug: slug,
        name: "Phantom Esports",
        tagline: "Rise from the shadows",
        game: "Valorant",
        location: "Dhaka, Bangladesh",
        founded: "Jan 2024",
        rating: 4.9,
        totalReviews: 42,
        members: 8,
        openPositions: 2,
        verified: true,
        bio: "Premier Valorant competitive team based in Bangladesh. We're focused on dominating the South Asian esports scene and competing internationally. Looking for dedicated players who are ready to commit to a professional gaming career.",
        achievements: [
            "Bangladesh Valorant Championship 2025 - Champions",
            "South Asia Qualifiers 2024 - 2nd Place",
            "Multiple regional tournament wins"
        ],
        roster: [
            { username: "crimson", name: "Crimson", role: "Duelist", joinDate: "Jan 2024", captain: true },
            { username: "nova", name: "Nova", role: "Controller", joinDate: "Feb 2024", captain: false },
            { username: "blitz", name: "Blitz", role: "Sentinel", joinDate: "Mar 2024", captain: false },
            { username: "shadow", name: "Shadow", role: "Initiator", joinDate: "Jan 2024", captain: false },
        ],
        openRoles: [
            { role: "IGL/Controller", requirements: "Immortal+, 2+ years experience", type: "Permanent" },
            { role: "Flex Player", requirements: "Diamond 3+, Can play multiple agents", type: "Trial" }
        ],
        stats: {
            matchesPlayed: "150+",
            winRate: "68%",
            tournaments: "12",
            championships: "3"
        },
        reviews: [
            { reviewer: "ShadowSlayer", rating: 5, comment: "Professional organization, great teammates!", date: "1 week ago" },
            { reviewer: "Nova", rating: 5, comment: "Best team I've ever been part of", date: "2 weeks ago" }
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
                    <div className="h-40 sm:h-48 bg-gradient-to-r from-primary/20 via-teal-500/20 to-blue-500/20 relative">
                        <div className="absolute inset-0 flex items-center justify-center">
                            <h2 className="text-white/30 text-6xl font-bold">{team.name}</h2>
                        </div>
                    </div>

                    {/* Profile Info */}
                    <div className="p-6 sm:p-8">
                        <div className="flex flex-col sm:flex-row gap-6 -mt-20 sm:-mt-16">
                            <div className="w-32 h-32 rounded-xl bg-gradient-to-br from-primary/30 to-teal-400/30 border-4 border-surface-dark flex-shrink-0"></div>

                            <div className="flex-1 sm:mt-12">
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                                    <div>
                                        <div className="flex items-center gap-2 mb-2">
                                            <h1 className="text-white text-2xl sm:text-3xl font-bold">{team.name}</h1>
                                            {team.verified && <span className="material-symbols-outlined text-primary text-2xl">verified</span>}
                                        </div>
                                        <p className="text-gray-400 text-sm italic">{team.tagline}</p>
                                    </div>

                                    <div className="flex gap-3">
                                        <motion.button
                                            className="bg-primary text-background-dark font-bold px-6 py-3 rounded-xl hover:bg-green-400 transition-all"
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.98 }}
                                        >
                                            Apply to Join
                                        </motion.button>
                                        <motion.button
                                            className="bg-white/5 border border-white/10 text-white font-bold px-6 py-3 rounded-xl hover:bg-white/10 transition-all"
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.98 }}
                                        >
                                            Follow
                                        </motion.button>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-white/10">
                                    <Stat label="Rating" value={team.rating} icon="star" color="text-yellow-400" />
                                    <Stat label="Members" value={team.members} icon="groups" color="text-blue-400" />
                                    <Stat label="Open Spots" value={team.openPositions} icon="person_add" color="text-green-400" />
                                    <Stat label="Founded" value={team.founded} icon="calendar_today" color="text-purple-400" />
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
                            <div className="flex gap-2 border-b border-white/10 px-4 py-3 overflow-x-auto scrollbar-hide">
                                {["about", "roster", "review"].map((tab) => (
                                    <button
                                        key={tab}
                                        onClick={() => setActiveTab(tab)}
                                        className={`flex-shrink-0 px-4 py-2 font-bold text-sm capitalize whitespace-nowrap rounded-lg transition-all ${activeTab === tab
                                            ? "bg-primary text-background-dark"
                                            : "text-gray-400 hover:text-white hover:bg-white/5"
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
                                            <h3 className="text-white font-bold mb-3">About {team.name}</h3>
                                            <p className="text-gray-300 leading-relaxed">{team.bio}</p>
                                        </div>

                                        <div>
                                            <h3 className="text-white font-bold mb-3">Achievements</h3>
                                            <ul className="space-y-2">
                                                {team.achievements.map((achievement, i) => (
                                                    <li key={i} className="flex items-start gap-2 text-gray-300">
                                                        <span className="material-symbols-outlined text-primary text-sm mt-0.5">emoji_events</span>
                                                        {achievement}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                )}

                                {activeTab === "roster" && (
                                    <div className="space-y-3">
                                        {team.roster.map((member, i) => (
                                            <Link key={i} href={`/player-details/${member.username}`}>
                                                <motion.div
                                                    className="flex items-center gap-4 p-4 bg-white/5 hover:bg-white/10 rounded-xl cursor-pointer transition-all"
                                                    initial={{ opacity: 0, x: -20 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    transition={{ delay: i * 0.1 }}
                                                    whileHover={{ x: 4 }}
                                                >
                                                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/30 to-teal-400/30"></div>
                                                    <div className="flex-1">
                                                        <div className="flex items-center gap-2 mb-1">
                                                            <h4 className="text-white font-bold">{member.name}</h4>
                                                            {member.captain && <span className="text-xs bg-primary/20 text-primary px-2 py-0.5 rounded font-bold">Captain</span>}
                                                        </div>
                                                        <p className="text-sm text-gray-400">{member.role} • Joined {member.joinDate}</p>
                                                    </div>
                                                </motion.div>
                                            </Link>
                                        ))}
                                    </div>
                                )}

                                {activeTab === "openings" && (
                                    <div className="space-y-4">
                                        {team.openRoles.map((opening, i) => (
                                            <div key={i} className="p-5 bg-gradient-to-r from-primary/10 to-teal-500/10 border border-primary/20 rounded-xl">
                                                <div className="flex items-start justify-between mb-3">
                                                    <div>
                                                        <h4 className="text-white font-bold text-lg mb-1">{opening.role}</h4>
                                                        <p className="text-gray-400 text-sm">{opening.requirements}</p>
                                                    </div>
                                                    <span className="text-xs bg-primary/20 text-primary px-3 py-1 rounded-lg font-bold">{opening.type}</span>
                                                </div>
                                                <motion.button
                                                    className="w-full bg-primary text-background-dark font-bold py-3 rounded-xl hover:bg-green-400 transition-all"
                                                    whileHover={{ scale: 1.02 }}
                                                    whileTap={{ scale: 0.98 }}
                                                >
                                                    Apply Now
                                                </motion.button>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {activeTab === "stats" && (
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <StatCard label="Matches Played" value={team.stats.matchesPlayed} icon="sports_esports" />
                                        <StatCard label="Win Rate" value={team.stats.winRate} icon="trending_up" />
                                        <StatCard label="Tournaments" value={team.stats.tournaments} icon="emoji_events" />
                                        <StatCard label="Championships" value={team.stats.championships} icon="military_tech" />
                                    </div>
                                )}

                                {activeTab === "reviews" && (
                                    <div className="space-y-4">
                                        {team.reviews.map((review, i) => (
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
                        {/* Team Info */}
                        <motion.div
                            className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-2xl p-6"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                        >
                            <h3 className="text-white font-bold mb-4">Team Information</h3>
                            <div className="space-y-3">
                                <InfoRow icon="sports_esports" label="Primary Game" value={team.game} />
                                <InfoRow icon="location_on" label="Location" value={team.location} />
                                <InfoRow icon="people" label="Total Members" value={team.members.toString()} />
                                <InfoRow icon="person_add" label="Recruiting" value={team.openPositions > 0 ? "Yes" : "No"} />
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
                                <ActionButton icon="mail" label="Contact Team" />
                                <ActionButton icon="visibility" label="View Schedule" />
                                <ActionButton icon="flag" label="Report" color="text-red-400" />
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
