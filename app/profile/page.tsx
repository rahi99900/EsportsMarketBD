"use client";

import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import { motion } from "framer-motion";
import Link from "next/link";

export default function ProfilePage() {
    return (
        <div className="relative flex flex-col min-h-screen w-full bg-background-dark">
            <Header />

            <main className="flex-1 py-6 px-4 sm:px-6 max-w-5xl mx-auto w-full">
                {/* Profile Header */}
                <motion.div
                    className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-2xl overflow-hidden mb-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    {/* Cover */}
                    <div className="h-32 sm:h-48 bg-gradient-to-r from-primary/30 via-green-400/30 to-teal-400/30 relative">
                        <button className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2">
                            <span className="material-symbols-outlined text-base">photo_camera</span>
                            <span className="hidden sm:inline">Change Cover</span>
                        </button>
                    </div>

                    {/* Profile Info */}
                    <div className="px-6 pb-6">
                        <div className="flex flex-col sm:flex-row items-start sm:items-end gap-4 -mt-16 sm:-mt-20">
                            <div className="relative">
                                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full border-4 border-surface-dark bg-gradient-to-br from-primary/40 to-teal-400/40"></div>
                                <button className="absolute bottom-0 right-0 bg-primary text-background-dark w-8 h-8 rounded-full flex items-center justify-center">
                                    <span className="material-symbols-outlined text-lg">edit</span>
                                </button>
                            </div>

                            <div className="flex-1">
                                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                                    <div>
                                        <div className="flex items-center gap-2 mb-1">
                                            <h1 className="text-white text-2xl sm:text-3xl font-bold">Crimson</h1>
                                            <span className="material-symbols-outlined text-primary text-xl">verified</span>
                                        </div>
                                        <p className="text-primary font-bold text-sm mb-2">@crimson_bd</p>
                                        <p className="text-gray-400 text-sm">Professional Valorant Player • Immortal 3 • Dhaka, Bangladesh</p>
                                    </div>

                                    <Link href="/profile/edit">
                                        <motion.button
                                            className="bg-white/5 border border-white/10 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-white/10 transition-all"
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.98 }}
                                        >
                                            Edit Profile
                                        </motion.button>
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-white/10">
                            <div className="text-center">
                                <p className="text-2xl font-bold text-white">4.8</p>
                                <p className="text-xs text-gray-400">Rating</p>
                            </div>
                            <div className="text-center">
                                <p className="text-2xl font-bold text-white">24</p>
                                <p className="text-xs text-gray-400">Reviews</p>
                            </div>
                            <div className="text-center">
                                <p className="text-2xl font-bold text-white">5</p>
                                <p className="text-xs text-gray-400">Contracts</p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Quick Actions */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                    <QuickAction icon="settings" label="Settings" href="/settings" />
                    <QuickAction icon="description" label="My Contracts" href="/contracts" />
                    <QuickAction icon="groups" label="My Team" href="/my-team" />
                    <QuickAction icon="mail" label="Proposals" href="/proposals" />
                </div>

                {/* Profile Sections */}
                <div className="grid md:grid-cols-2 gap-6">
                    {/* About */}
                    <motion.div
                        className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-2xl p-6"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                    >
                        <h3 className="text-white font-bold text-lg mb-4">About</h3>
                        <p className="text-gray-300 text-sm leading-relaxed mb-4">
                            Professional Valorant player with 3+ years of competitive experience. Specialized in Duelist role with focus on entry fragging and map control.
                        </p>
                        <div className="space-y-2">
                            <InfoItem icon="sports_esports" label="Main Game" value="Valorant" />
                            <InfoItem icon="military_tech" label="Role" value="Duelist" />
                            <InfoItem icon="emoji_events" label="Rank" value="Immortal 3" />
                            <InfoItem icon="location_on" label="Location" value="Dhaka, Bangladesh" />
                        </div>
                    </motion.div>

                    {/* Availability */}
                    <motion.div
                        className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-2xl p-6"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <h3 className="text-white font-bold text-lg mb-4">Availability</h3>
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                            <span className="text-green-400 font-bold">Available for Teams</span>
                        </div>
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-gray-400 text-sm">Practice Hours</span>
                                <span className="text-white font-medium">6PM - 12AM</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-gray-400 text-sm">Days Available</span>
                                <span className="text-white font-medium">Mon - Fri</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-gray-400 text-sm">Contract Type</span>
                                <span className="text-white font-medium">Full-time</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Recent Activity */}
                    <motion.div
                        className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-2xl p-6"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                    >
                        <h3 className="text-white font-bold text-lg mb-4">Recent Activity</h3>
                        <div className="space-y-4">
                            <ActivityItem
                                icon="description"
                                text="Signed contract with Phantom Esports"
                                time="2 days ago"
                            />
                            <ActivityItem
                                icon="star"
                                text="Received 5-star review from Vortex Gaming"
                                time="1 week ago"
                            />
                            <ActivityItem
                                icon="emoji_events"
                                text="Won National Valorant Tournament"
                                time="2 weeks ago"
                            />
                        </div>
                    </motion.div>

                    {/* Skills */}
                    <motion.div
                        className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-2xl p-6"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                    >
                        <h3 className="text-white font-bold text-lg mb-4">Skills & Stats</h3>
                        <div className="space-y-4">
                            <SkillBar label="Aim" value={92} />
                            <SkillBar label="Game Sense" value={88} />
                            <SkillBar label="Communication" value={95} />
                            <SkillBar label="Team Play" value={90} />
                        </div>
                    </motion.div>
                </div>
            </main>

            <Footer />
        </div>
    );
}

function QuickAction({ icon, label, href }: { icon: string, label: string, href: string }) {
    return (
        <Link href={href}>
            <motion.div
                className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-xl p-4 text-center cursor-pointer hover:border-primary/50 transition-all"
                whileHover={{ y: -4, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
            >
                <span className="material-symbols-outlined text-primary text-3xl mb-2 block">{icon}</span>
                <p className="text-white text-sm font-medium">{label}</p>
            </motion.div>
        </Link>
    );
}

function InfoItem({ icon, label, value }: { icon: string, label: string, value: string }) {
    return (
        <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-primary text-xl">{icon}</span>
            <div className="flex-1">
                <p className="text-xs text-gray-500">{label}</p>
                <p className="text-white text-sm font-medium">{value}</p>
            </div>
        </div>
    );
}

function ActivityItem({ icon, text, time }: { icon: string, text: string, time: string }) {
    return (
        <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                <span className="material-symbols-outlined text-primary text-lg">{icon}</span>
            </div>
            <div className="flex-1">
                <p className="text-white text-sm">{text}</p>
                <p className="text-gray-500 text-xs mt-0.5">{time}</p>
            </div>
        </div>
    );
}

function SkillBar({ label, value }: { label: string, value: number }) {
    return (
        <div>
            <div className="flex justify-between mb-2">
                <span className="text-white text-sm font-medium">{label}</span>
                <span className="text-primary text-sm font-bold">{value}%</span>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                    className="h-full bg-gradient-to-r from-primary to-green-400"
                    initial={{ width: 0 }}
                    animate={{ width: `${value}%` }}
                    transition={{ duration: 1, delay: 0.2 }}
                />
            </div>
        </div>
    );
}
