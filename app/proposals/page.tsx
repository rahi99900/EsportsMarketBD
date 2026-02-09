"use client";

import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import { motion } from "framer-motion";
import { useState } from "react";

export default function ProposalsPage() {
    const [activeTab, setActiveTab] = useState<"received" | "sent">("received");

    return (
        <div className="relative flex flex-col min-h-screen w-full bg-background-dark">
            <Header />

            <main className="flex-1 py-6 px-4 sm:px-6 max-w-5xl mx-auto w-full">
                <div className="mb-8">
                    <h1 className="text-white text-3xl sm:text-4xl font-bold mb-2">Proposals</h1>
                    <p className="text-gray-400">Manage formal job proposals and offers</p>
                </div>

                {/* Tabs */}
                <div className="flex gap-4 mb-6">
                    <button
                        onClick={() => setActiveTab("received")}
                        className={`flex-1 sm:flex-none px-6 py-3 rounded-xl font-medium transition-all ${activeTab === "received"
                            ? "bg-primary text-background-dark"
                            : "bg-surface-glass border border-white/20 text-white hover:border-primary"
                            }`}
                    >
                        Received <span className="ml-2 px-2 py-0.5 bg-background-dark/30 rounded-full text-xs">2</span>
                    </button>
                    <button
                        onClick={() => setActiveTab("sent")}
                        className={`flex-1 sm:flex-none px-6 py-3 rounded-xl font-medium transition-all ${activeTab === "sent"
                            ? "bg-primary text-background-dark"
                            : "bg-surface-glass border border-white/20 text-white hover:border-primary"
                            }`}
                    >
                        Sent <span className="ml-2">1</span>
                    </button>
                </div>

                {/* Content */}
                {activeTab === "received" ? <ReceivedProposals /> : <SentProposals />}
            </main>

            <Footer />
        </div>
    );
}

function ReceivedProposals() {
    return (
        <div className="space-y-4">
            {[...Array(2)].map((_, i) => (
                <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-2xl p-6"
                >
                    <div className="flex items-start justify-between mb-4">
                        <div className="flex items-start gap-4">
                            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/30 to-purple-500/30 flex-shrink-0"></div>
                            <div>
                                <div className="flex items-center gap-2 mb-1">
                                    <h3 className="text-white font-bold text-lg">Phantom Esports</h3>
                                    <span className="material-symbols-outlined text-primary text-sm">verified</span>
                                </div>
                                <p className="text-gray-400 text-sm">3 hours ago</p>
                            </div>
                        </div>
                        <span className="px-3 py-1 bg-primary/20 text-primary text-xs font-bold rounded-full">
                            Team → Player
                        </span>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4 mb-4">
                        <div className="p-4 bg-white/5 rounded-xl">
                            <p className="text-gray-500 text-xs mb-1">Role Offered</p>
                            <p className="text-white font-bold">Duelist</p>
                        </div>
                        <div className="p-4 bg-white/5 rounded-xl">
                            <p className="text-gray-500 text-xs mb-1">Contract Duration</p>
                            <p className="text-white font-bold">6 months</p>
                        </div>
                    </div>

                    <div className="mb-4">
                        <p className="text-gray-400 text-sm mb-2">Terms Overview:</p>
                        <div className="p-4 bg-white/5 rounded-xl">
                            <ul className="text-white text-sm space-y-2">
                                <li className="flex items-start gap-2">
                                    <span className="material-symbols-outlined text-primary text-lg flex-shrink-0">check_circle</span>
                                    <span>Full-time position with regular scrims and tournament participation</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="material-symbols-outlined text-primary text-lg flex-shrink-0">check_circle</span>
                                    <span>Performance-based bonuses</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="material-symbols-outlined text-primary text-lg flex-shrink-0">check_circle</span>
                                    <span>Monthly team practice sessions</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-3">
                        <button className="px-6 py-2 bg-primary hover:bg-green-400 text-background-dark font-bold rounded-lg transition-colors">
                            Accept Proposal
                        </button>
                        <button className="px-6 py-2 bg-white/5 hover:bg-white/10 text-white font-medium rounded-lg transition-colors">
                            Counter Propose
                        </button>
                        <button className="px-6 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 font-medium rounded-lg transition-colors">
                            Decline
                        </button>
                        <button className="px-6 py-2 bg-white/5 hover:bg-white/10 text-white font-medium rounded-lg transition-colors">
                            View Details
                        </button>
                    </div>
                </motion.div>
            ))}
        </div>
    );
}

function SentProposals() {
    return (
        <div className="space-y-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-2xl p-6"
            >
                <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start gap-4">
                        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500/30 to-purple-500/30 flex-shrink-0"></div>
                        <div>
                            <h3 className="text-white font-bold text-lg mb-1">Vortex Gaming</h3>
                            <p className="text-gray-400 text-sm">Sent 2 days ago</p>
                        </div>
                    </div>
                    <span className="px-3 py-1 bg-yellow-500/20 text-yellow-400 text-xs font-bold rounded-full">
                        Pending
                    </span>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                    <div className="p-4 bg-white/5 rounded-xl">
                        <p className="text-gray-500 text-xs mb-1">Role Requested</p>
                        <p className="text-white font-bold">Controller</p>
                    </div>
                    <div className="p-4 bg-white/5 rounded-xl">
                        <p className="text-gray-500 text-xs mb-1">Preferred Duration</p>
                        <p className="text-white font-bold">Trial - 1 month</p>
                    </div>
                </div>

                <div className="flex flex-wrap gap-3">
                    <button className="px-6 py-2 bg-white/5 hover:bg-white/10 text-white font-medium rounded-lg transition-colors">
                        Edit Proposal
                    </button>
                    <button className="px-6 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 font-medium rounded-lg transition-colors">
                        Withdraw
                    </button>
                </div>
            </motion.div>

            <div className="text-center py-8">
                <p className="text-gray-500 text-sm">No more sent proposals</p>
            </div>
        </div>
    );
}
