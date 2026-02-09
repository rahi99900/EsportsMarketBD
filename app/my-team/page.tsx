"use client";

import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import { motion } from "framer-motion";
import { useState } from "react";
import Link from "next/link";

export default function MyTeamPage() {
    const [activeTab, setActiveTab] = useState("overview");

    // Mock team data - in real app, fetch user's team
    const team = {
        name: "Phantom Esports",
        game: "Valorant",
        logo: "",
        role: "Captain", // User's role
        members: 8,
        founded: "Jan 2024",
        rating: 4.9,
        achievements: ["Bangladesh Championship 2025 Winners"],
        upcomingMatches: [
            { opponent: "Vortex Gaming", date: "Feb 10, 2026", time: "8:00 PM", tournament: "Regional Qualifiers" },
            { opponent: "Thunder Squad", date: "Feb 15, 2026", time: "7:00 PM", tournament: "National League" }
        ],
        roster: [
            { username: "crimson", name: "Crimson", role: "Duelist", status: "online", isCaptain: true },
            { username: "nova", name: "Nova", role: "Controller", status: "online", isCaptain: false },
            { username: "blitz", name: "Blitz", role: "Sentinel", status: "offline", isCaptain: false },
            { username: "shadow", name: "Shadow", role: "Initiator", status: "away", isCaptain: false },
        ],
        recentActivity: [
            { type: "match", description: "Won against Fire Dragons", result: "13-8", date: "2 days ago" },
            { type: "practice", description: "Team practice session", duration: "3 hours", date: "3 days ago" },
            { type: "member", description: "Nova joined the team", date: "1 week ago" }
        ],
        stats: {
            matchesPlayed: "45",
            wins: "31",
            losses: "14",
            winRate: "69%"
        }
    };

    return (
        <div className="relative flex flex-col min-h-screen w-full bg-background-dark">
            <Header />

            <main className="flex-1 py-6 px-4 sm:px-6 max-w-7xl mx-auto w-full">
                {/* Header */}
                <motion.div
                    className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-2xl p-6 sm:p-8 mb-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                            <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-primary/30 to-teal-400/30"></div>
                            <div>
                                <h1 className="text-white text-2xl sm:text-3xl font-bold mb-1">{team.name}</h1>
                                <div className="flex items-center gap-3 text-sm text-gray-400">
                                    <span>{team.game}</span>
                                    <span>•</span>
                                    <span className="text-primary font-bold">Your Role: {team.role}</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex gap-3">
                            <Link href={`/team-details/phantom-esports`}>
                                <motion.button
                                    className="bg-white/5 border border-white/10 text-white font-bold px-6 py-3 rounded-xl hover:bg-white/10 transition-all"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    View Public Profile
                                </motion.button>
                            </Link>
                        </div>
                    </div>
                </motion.div>

                {/* Tabs */}
                <div className="mb-6">
                    <div className="flex gap-4 border-b border-white/10 overflow-x-auto no-scrollbar">
                        {["overview", "roster", "matches", "stats"].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`pb-3 px-4 font-bold text-sm capitalize whitespace-nowrap transition-colors ${activeTab === tab
                                        ? "text-primary border-b-2 border-primary"
                                        : "text-gray-400 hover:text-white"
                                    }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Content */}
                <div className="grid lg:grid-cols-3 gap-6">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-6">
                        {activeTab === "overview" && (
                            <>
                                {/* Upcoming Matches */}
                                <div className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-2xl p-6">
                                    <h2 className="text-white text-xl font-bold mb-4">Upcoming Matches</h2>
                                    <div className="space-y-4">
                                        {team.upcomingMatches.map((match, i) => (
                                            <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                                                <div className="flex-1">
                                                    <h3 className="text-white font-bold mb-1">vs {match.opponent}</h3>
                                                    <p className="text-gray-400 text-sm">{match.tournament}</p>
                                                </div>
                                                <div className="text-right">
                                                    <p className="text-white font-medium text-sm">{match.date}</p>
                                                    <p className="text-gray-400 text-xs">{match.time}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Recent Activity */}
                                <div className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-2xl p-6">
                                    <h2 className="text-white text-xl font-bold mb-4">Recent Activity</h2>
                                    <div className="space-y-3">
                                        {team.recentActivity.map((activity, i) => (
                                            <div key={i} className="flex items-start gap-3 p-3 bg-white/5 rounded-lg">
                                                <span className={`material-symbols-outlined ${activity.type === "match" ? "text-primary" :
                                                        activity.type === "practice" ? "text-blue-400" :
                                                            "text-purple-400"
                                                    }`}>
                                                    {activity.type === "match" ? "sports_esports" :
                                                        activity.type === "practice" ? "fitness_center" :
                                                            "person_add"}
                                                </span>
                                                <div className="flex-1">
                                                    <p className="text-white text-sm">{activity.description}</p>
                                                    <p className="text-gray-500 text-xs mt-1">{activity.date}</p>
                                                </div>
                                                {activity.result && (
                                                    <span className="text-green-400 text-sm font-bold">{activity.result}</span>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </>
                        )}

                        {activeTab === "roster" && (
                            <div className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-2xl p-6">
                                <div className="flex items-center justify-between mb-4">
                                    <h2 className="text-white text-xl font-bold">Team Roster</h2>
                                    <button className="bg-primary text-background-dark font-bold px-4 py-2 rounded-lg text-sm">
                                        Invite Player
                                    </button>
                                </div>
                                <div className="space-y-3">
                                    {team.roster.map((member, i) => (
                                        <Link key={i} href={`/player-details/${member.username}`}>
                                            <div className="flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 rounded-xl transition-all cursor-pointer">
                                                <div className="flex items-center gap-3">
                                                    <div className="relative">
                                                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/30 to-teal-400/30"></div>
                                                        <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-surface-dark ${member.status === "online" ? "bg-green-400" :
                                                                member.status === "away" ? "bg-yellow-400" :
                                                                    "bg-gray-600"
                                                            }`}></div>
                                                    </div>
                                                    <div>
                                                        <div className="flex items-center gap-2">
                                                            <h3 className="text-white font-bold">{member.name}</h3>
                                                            {member.isCaptain && (
                                                                <span className="bg-primary/20 text-primary text-xs font-bold px-2 py-0.5 rounded">
                                                                    Captain
                                                                </span>
                                                            )}
                                                        </div>
                                                        <p className="text-gray-400 text-sm">{member.role}</p>
                                                    </div>
                                                </div>
                                                <button className="text-gray-400 hover:text-white">
                                                    <span className="material-symbols-outlined">more_vert</span>
                                                </button>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        )}

                        {activeTab === "matches" && (
                            <div className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-2xl p-6">
                                <h2 className="text-white text-xl font-bold mb-4">Match History</h2>
                                <div className="text-center py-8 text-gray-400">
                                    <span className="material-symbols-outlined text-6xl mb-4 block">sports_esports</span>
                                    <p>Match history coming soon</p>
                                </div>
                            </div>
                        )}

                        {activeTab === "stats" && (
                            <div className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-2xl p-6">
                                <h2 className="text-white text-xl font-bold mb-6">Team Statistics</h2>
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <StatCard label="Matches Played" value={team.stats.matchesPlayed} icon="sports_esports" />
                                    <StatCard label="Wins" value={team.stats.wins} icon="emoji_events" color="text-green-400" />
                                    <StatCard label="Losses" value={team.stats.losses} icon="close" color="text-red-400" />
                                    <StatCard label="Win Rate" value={team.stats.winRate} icon="trending_up" color="text-primary" />
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Quick Stats */}
                        <motion.div
                            className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-2xl p-6"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                        >
                            <h3 className="text-white font-bold mb-4">Quick Stats</h3>
                            <div className="space-y-3">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-400">Members</span>
                                    <span className="text-white font-bold">{team.members}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-400">Founded</span>
                                    <span className="text-white font-bold">{team.founded}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-400">Rating</span>
                                    <span className="text-white font-bold flex items-center gap-1">
                                        <span className="material-symbols-outlined text-yellow-400 text-xs">star</span>
                                        {team.rating}
                                    </span>
                                </div>
                            </div>
                        </motion.div>

                        {/* Team Management */}
                        <motion.div
                            className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-2xl p-6"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 }}
                        >
                            <h3 className="text-white font-bold mb-4">Team Management</h3>
                            <div className="space-y-3">
                                <ActionButton icon="settings" label="Team Settings" />
                                <ActionButton icon="add_circle" label="Invite Members" />
                                <ActionButton icon="event" label="Schedule Practice" />
                                <ActionButton icon="description" label="Manage Contracts" />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}

function StatCard({ label, value, icon, color = "text-primary" }: any) {
    return (
        <div className="bg-white/5 p-4 rounded-xl">
            <div className="flex items-center gap-3 mb-2">
                <span className={`material-symbols-outlined ${color}`}>{icon}</span>
                <span className="text-gray-400 text-sm">{label}</span>
            </div>
            <p className="text-white text-2xl font-bold">{value}</p>
        </div>
    );
}

function ActionButton({ icon, label }: any) {
    return (
        <button className="w-full flex items-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg p-3 text-white transition-all">
            <span className="material-symbols-outlined text-primary">{icon}</span>
            <span className="text-sm font-medium">{label}</span>
        </button>
    );
}
