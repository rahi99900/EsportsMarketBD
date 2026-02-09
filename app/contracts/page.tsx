"use client";

import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import { motion } from "framer-motion";
import { useState } from "react";

export default function ContractsPage() {
    const [activeTab, setActiveTab] = useState("active");

    const contracts = {
        active: [
            { id: 1, team: "Phantom Esports", role: "Duelist", game: "Valorant", startDate: "Jan 1, 2026", endDate: "Jun 30, 2026", salary: "৳15,000/mo", status: "active" },
        ],
        past: [
            { id: 2, team: "Thunder Squad", role: "Entry Fragger", game: "PUBG Mobile", startDate: "Jul 1, 2025", endDate: "Dec 31, 2025", salary: "৳12,000/mo", status: "completed" },
        ],
        pending: [
            { id: 3, team: "Vortex Gaming", role: "Support", game: "CS2", startDate: "Mar 1, 2026", endDate: "Aug 31, 2026", salary: "৳18,000/mo", status: "pending" },
        ],
    };

    const currentContracts = contracts[activeTab as keyof typeof contracts];

    return (
        <div className="relative flex flex-col min-h-screen w-full bg-background-dark">
            <Header />

            <main className="flex-1 py-6 px-4 sm:px-6 max-w-6xl mx-auto w-full">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h1 className="text-white text-3xl sm:text-4xl font-bold mb-2">My Contracts</h1>
                    <p className="text-gray-400 mb-8">manage your team contracts and agreements</p>

                    {/* Tabs */}
                    <div className="flex gap-4 border-b border-white/10 mb-8 overflow-x-auto no-scrollbar">
                        <TabButton label="Active" count={contracts.active.length} active={activeTab === "active"} onClick={() => setActiveTab("active")} />
                        <TabButton label="Pending" count={contracts.pending.length} active={activeTab === "pending"} onClick={() => setActiveTab("pending")} />
                        <TabButton label="Past" count={contracts.past.length} active={activeTab === "past"} onClick={() => setActiveTab("past")} />
                    </div>

                    {/* Contracts List */}
                    <div className="space-y-4">
                        {currentContracts.map((contract, index) => (
                            <ContractCard key={contract.id} contract={contract} index={index} />
                        ))}
                    </div>

                    {currentContracts.length === 0 && (
                        <div className="text-center py-16">
                            <span className="material-symbols-outlined text-gray-600 text-6xl mb-4 block">description</span>
                            <p className="text-gray-400">No {activeTab} contracts</p>
                        </div>
                    )}
                </motion.div>
            </main>

            <Footer />
        </div>
    );
}

function TabButton({ label, count, active, onClick }: any) {
    return (
        <button
            onClick={onClick}
            className={`pb-3 px-4 font-bold text-sm whitespace-nowrap transition-colors ${active
                    ? "text-primary border-b-2 border-primary"
                    : "text-gray-400 hover:text-white"
                }`}
        >
            {label} ({count})
        </button>
    );
}

function ContractCard({ contract, index }: any) {
    const statusColors: any = {
        active: "bg-green-500/20 text-green-400 border-green-500/30",
        pending: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
        completed: "bg-gray-500/20 text-gray-400 border-gray-500/30",
    };

    return (
        <motion.div
            className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-2xl p-6 hover:border-primary/50 transition-all"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
        >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="flex items-start gap-4 flex-1">
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary/30 to-teal-400/30 flex-shrink-0"></div>
                    <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2">
                            <h3 className="text-white font-bold text-lg">{contract.team}</h3>
                            <span className={`text-xs font-bold px-3 py-1 rounded-lg border ${statusColors[contract.status]}`}>
                                {contract.status}
                            </span>
                        </div>
                        <p className="text-gray-400 text-sm mb-3">{contract.role} • {contract.game}</p>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                            <InfoItem icon="calendar_today" label="Start" value={contract.startDate} />
                            <InfoItem icon="event" label="End" value={contract.endDate} />
                            <InfoItem icon="payments" label="Salary" value={contract.salary} />
                        </div>
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                    <motion.button
                        className="bg-white/5 border border-white/10 text-white font-bold px-6 py-3 rounded-xl hover:bg-white/10 transition-all"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        View Details
                    </motion.button>
                    {contract.status === "active" && (
                        <motion.button
                            className="bg-red-500/20 border border-red-500/30 text-red-400 font-bold px-6 py-3 rounded-xl hover:bg-red-500/30 transition-all"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            Terminate
                        </motion.button>
                    )}
                    {contract.status === "pending" && (
                        <>
                            <motion.button
                                className="bg-primary text-background-dark font-bold px-6 py-3 rounded-xl hover:bg-green-400 transition-all"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                Accept
                            </motion.button>
                            <motion.button
                                className="bg-red-500/20 border border-red-500/30 text-red-400 font-bold px-6 py-3 rounded-xl hover:bg-red-500/30 transition-all"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                Decline
                            </motion.button>
                        </>
                    )}
                </div>
            </div>
        </motion.div>
    );
}

function InfoItem({ icon, label, value }: any) {
    return (
        <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-sm">{icon}</span>
            <div>
                <p className="text-xs text-gray-500">{label}</p>
                <p className="text-white text-sm font-medium">{value}</p>
            </div>
        </div>
    );
}
