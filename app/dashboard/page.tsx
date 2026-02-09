"use client";

import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import { motion } from "framer-motion";
import Link from "next/link";

export default function DashboardPage() {
    return (
        <div className="relative flex flex-col min-h-screen w-full bg-background-dark">
            <Header />

            <main className="flex-1 py-6 px-4 sm:px-6 max-w-7xl mx-auto w-full">
                <div className="mb-8">
                    <h1 className="text-white text-3xl sm:text-4xl font-bold mb-2">Dashboard</h1>
                    <p className="text-gray-400">Welcome back, Crimson!</p>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
                    <StatCard icon="visibility" label="Profile Views" value="1,234" change="+12%" />
                    <StatCard icon="chat" label="Messages" value="8" change="+3" />
                    <StatCard icon="work" label="Active Proposals" value="5" change="+2" />
                    <StatCard icon="trending_up" label="Rating" value="4.8" change="+0.2" />
                </div>

                <div className="grid lg:grid-cols-3 gap-6">
                    {/* Left Column */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Recent Opportunities */}
                        <motion.div
                            className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-2xl p-6"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-white text-xl font-bold">Recommended Opportunities</h2>
                                <Link href="/opportunities" className="text-primary text-sm font-bold hover:underline">
                                    View All
                                </Link>
                            </div>
                            <div className="space-y-4">
                                <OpportunityRow
                                    type="LFP"
                                    title="Phantom Esports"
                                    game="Valorant"
                                    role="Controller"
                                    posted="2h ago"
                                />
                                <OpportunityRow
                                    type="LFP"
                                    title="Vortex Gaming"
                                    game="CS2"
                                    role="IGL"
                                    posted="5h ago"
                                />
                                <OpportunityRow
                                    type="LFP"
                                    title="Thunder Squad"
                                    game="PUBG Mobile"
                                    role="Assaulter"
                                    posted="1d ago"
                                />
                            </div>
                        </motion.div>

                        {/* Recent Activity */}
                        <motion.div
                            className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-2xl p-6"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                        >
                            <h2 className="text-white text-xl font-bold mb-6">Recent Activity</h2>
                            <div className="space-y-4">
                                <ActivityRow
                                    icon="mail"
                                    text="New message from Phantom Esports"
                                    time="1h ago"
                                    type="message"
                                />
                                <ActivityRow
                                    icon="star"
                                    text="ShadowSlayer rated you 5 stars"
                                    time="3h ago"
                                    type="rating"
                                />
                                <ActivityRow
                                    icon="description"
                                    text="Contract proposal received"
                                    time="1d ago"
                                    type="contract"
                                />
                                <ActivityRow
                                    icon="visibility"
                                    text="15 new profile views"
                                    time="2d ago"
                                    type="view"
                                />
                            </div>
                        </motion.div>
                    </div>

                    {/* Right Column */}
                    <div className="space-y-6">
                        {/* Profile Completion */}
                        <motion.div
                            className="bg-gradient-to-br from-primary/20 to-teal-400/20 border border-primary/30 rounded-2xl p-6"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 }}
                        >
                            <h3 className="text-white font-bold mb-4">Profile Strength</h3>
                            <div className="mb-4">
                                <div className="flex justify-between text-sm mb-2">
                                    <span className="text-gray-300">85% Complete</span>
                                    <span className="text-primary font-bold">Almost there!</span>
                                </div>
                                <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                                    <div className="h-full bg-primary w-[85%]"></div>
                                </div>
                            </div>
                            <Link href="/profile/edit">
                                <button className="w-full bg-primary text-background-dark font-bold py-3 rounded-xl hover:bg-green-400 transition-colors">
                                    Complete Profile
                                </button>
                            </Link>
                        </motion.div>

                        {/* Notifications */}
                        <motion.div
                            className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-2xl p-6"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3 }}
                        >
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-white font-bold">Notifications</h3>
                                <span className="bg-primary text-background-dark text-xs font-bold px-2 py-1 rounded-full">3</span>
                            </div>
                            <div className="space-y-3">
                                <NotificationItem
                                    text="Team invitation from Phantom Esports"
                                    time="5m ago"
                                    unread
                                />
                                <NotificationItem
                                    text="Your contract expires in 7 days"
                                    time="2h ago"
                                    unread
                                />
                                <NotificationItem
                                    text="Tournament registration open"
                                    time="1d ago"
                                />
                            </div>
                            <Link href="/notifications">
                                <button className="w-full mt-4 text-primary text-sm font-bold hover:underline">
                                    View All Notifications
                                </button>
                            </Link>
                        </motion.div>

                        {/* Quick Actions */}
                        <motion.div
                            className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-2xl p-6"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.4 }}
                        >
                            <h3 className="text-white font-bold mb-4">Quick Actions</h3>
                            <div className="space-y-3">
                                <QuickActionButton icon="add" label="Post Opportunity" href="/opportunities/create" />
                                <QuickActionButton icon="search" label="Find Teams" href="/teams" />
                                <QuickActionButton icon="description" label="View Contracts" href="/contracts" />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}

function StatCard({ icon, label, value, change }: any) {
    return (
        <motion.div
            className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-xl p-4 sm:p-6"
            whileHover={{ y: -4 }}
        >
            <div className="flex items-start justify-between mb-3">
                <span className="material-symbols-outlined text-primary text-2xl">{icon}</span>
                <span className="text-green-400 text-xs font-bold">{change}</span>
            </div>
            <p className="text-2xl sm:text-3xl font-bold text-white mb-1">{value}</p>
            <p className="text-xs sm:text-sm text-gray-400">{label}</p>
        </motion.div>
    );
}

function OpportunityRow({ type, title, game, role, posted }: any) {
    return (
        <div className="flex items-center gap-4 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all cursor-pointer">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/30 to-teal-400/30"></div>
            <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                    <h4 className="text-white font-bold text-sm truncate">{title}</h4>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded ${type === "LFP" ? "bg-primary/20 text-primary" : "bg-blue-500/20 text-blue-400"
                        }`}>
                        {type}
                    </span>
                </div>
                <p className="text-xs text-gray-400">{game} • {role} • {posted}</p>
            </div>
            <button className="bg-primary text-background-dark px-4 py-2 rounded-lg text-sm font-bold hover:bg-green-400 transition-colors">
                View
            </button>
        </div>
    );
}

function ActivityRow({ icon, text, time, type }: any) {
    const colors: any = {
        message: "text-blue-400 bg-blue-500/20",
        rating: "text-yellow-400 bg-yellow-500/20",
        contract: "text-primary bg-primary/20",
        view: "text-purple-400 bg-purple-500/20",
    };

    return (
        <div className="flex items-start gap-3">
            <div className={`w-10 h-10 rounded-full ${colors[type]} flex items-center justify-center flex-shrink-0`}>
                <span className="material-symbols-outlined text-lg">{icon}</span>
            </div>
            <div className="flex-1 min-w-0">
                <p className="text-white text-sm">{text}</p>
                <p className="text-gray-500 text-xs mt-0.5">{time}</p>
            </div>
        </div>
    );
}

function NotificationItem({ text, time, unread = false }: any) {
    return (
        <div className={`p-3 rounded-lg ${unread ? "bg-primary/10 border border-primary/20" : "bg-white/5"}`}>
            <p className="text-white text-sm mb-1">{text}</p>
            <p className="text-gray-500 text-xs">{time}</p>
        </div>
    );
}

function QuickActionButton({ icon, label, href }: any) {
    return (
        <Link href={href}>
            <motion.button
                className="w-full flex items-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg p-3 text-white transition-all"
                whileHover={{ x: 4 }}
            >
                <span className="material-symbols-outlined text-primary">{icon}</span>
                <span className="text-sm font-medium">{label}</span>
            </motion.button>
        </Link>
    );
}
