"use client";

import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import { motion } from "framer-motion";
import { useState } from "react";

export default function NotificationsPage() {
    const [filter, setFilter] = useState("all");

    const notifications = [
        { id: 1, type: "message", title: "New message from Phantom Esports", description: "When can you join for practice?", time: "5m ago", unread: true },
        { id: 2, type: "invitation", title: "Team invitation", description: "Vortex Gaming invited you to join their roster", time: "1h ago", unread: true },
        { id: 3, type: "contract", title: "Contract expiring soon", description: "Your contract with Thunder Squad expires in 7 days", time: "3h ago", unread: false },
        { id: 4, type: "rating", title: "New review", description: "ShadowSlayer rated you 5 stars", time: "1d ago", unread: false },
        { id: 5, type: "opportunity", title: "New opportunity match", description: "3 new opportunities match your preferences", time: "2d ago", unread: false },
    ];

    const filteredNotifications = filter === "all"
        ? notifications
        : filter === "unread"
            ? notifications.filter(n => n.unread)
            : notifications.filter(n => n.type === filter);

    return (
        <div className="relative flex flex-col min-h-screen w-full bg-background-dark">
            <Header />

            <main className="flex-1 py-6 px-4 sm:px-6 max-w-4xl mx-auto w-full">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center gap-4">
                            <button
                                onClick={() => window.history.back()}
                                className="text-gray-400 hover:text-white transition-colors"
                            >
                                <span className="material-symbols-outlined text-3xl">arrow_back</span>
                            </button>
                            <div>
                                <h1 className="text-white text-3xl sm:text-4xl font-bold">Notifications</h1>
                            </div>
                        </div>
                        <button className="text-primary font-bold text-sm hover:underline">Mark all as read</button>
                    </div>

                    {/* Filters */}
                    <div className="flex gap-3 mb-6 overflow-x-auto no-scrollbar pb-2">
                        <FilterButton label="All" active={filter === "all"} onClick={() => setFilter("all")} />
                        <FilterButton label="Unread" active={filter === "unread"} onClick={() => setFilter("unread")} />
                        <FilterButton label="Messages" active={filter === "message"} onClick={() => setFilter("message")} />
                        <FilterButton label="Invitations" active={filter === "invitation"} onClick={() => setFilter("invitation")} />
                        <FilterButton label="Opportunities" active={filter === "opportunity"} onClick={() => setFilter("opportunity")} />
                    </div>

                    {/* Notifications List */}
                    <div className="space-y-3">
                        {filteredNotifications.map((notification, index) => (
                            <NotificationItem key={notification.id} notification={notification} index={index} />
                        ))}
                    </div>

                    {filteredNotifications.length === 0 && (
                        <div className="text-center py-16">
                            <span className="material-symbols-outlined text-gray-600 text-6xl mb-4 block">notifications_off</span>
                            <p className="text-gray-400">No notifications to show</p>
                        </div>
                    )}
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

function NotificationItem({ notification, index }: any) {
    const icons: any = {
        message: { icon: "mail", color: "text-blue-400 bg-blue-500/20" },
        invitation: { icon: "person_add", color: "text-purple-400 bg-purple-500/20" },
        contract: { icon: "description", color: "text-primary bg-primary/20" },
        rating: { icon: "star", color: "text-yellow-400 bg-yellow-500/20" },
        opportunity: { icon: "work", color: "text-teal-400 bg-teal-500/20" },
    };

    const iconData = icons[notification.type] || icons.message;

    return (
        <motion.div
            className={`bg-surface-glass backdrop-blur-xl border ${notification.unread ? "border-primary/30" : "border-white/20"
                } rounded-xl p-5 hover:border-primary/50 transition-all cursor-pointer`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ x: 4 }}
        >
            <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-full ${iconData.color} flex items-center justify-center flex-shrink-0`}>
                    <span className="material-symbols-outlined text-xl">{iconData.icon}</span>
                </div>
                <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                        <h3 className="text-white font-bold text-sm">{notification.title}</h3>
                        {notification.unread && (
                            <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0 mt-1"></div>
                        )}
                    </div>
                    <p className="text-gray-400 text-sm mb-2">{notification.description}</p>
                    <p className="text-gray-500 text-xs">{notification.time}</p>
                </div>
            </div>
        </motion.div>
    );
}
