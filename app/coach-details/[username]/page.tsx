"use client";

import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import { motion } from "framer-motion";
import { useState, use } from "react";
import Link from "next/link";

export default function CoachDetailsPage({ params }: { params: Promise<{ username: string }> }) {
    const { username } = use(params);
    const [activeTab, setActiveTab] = useState("about");

    // Mock coach data
    const coach = {
        username: username,
        name: "Coach Mike",
        specialization: "Valorant & CS2",
        experience: "7 years",
        rating: 5.0,
        totalReviews: 56,
        students: 45,
        location: "Dhaka, Bangladesh",
        availability: "Available",
        verified: true,
        hourlyRate: "৳1,500/hour",
        languages: ["Bengali", "English"],
        bio: "Professional esports coach with 7+ years of experience in competitive FPS games. Specialized in improving aim, game sense, and team coordination. Have coached multiple championship-winning teams and individual players to Radiant/Global Elite ranks.",
        expertise: [
            "Aim Training & Mechanics",
            "Game Sense & Positioning",
            "Team Coordination",
            "Mental Game & Confidence",
            "VOD Review & Analysis"
        ],
        achievements: [
            "Coached 3 championship-winning teams",
            "15+ students reached Immortal/Radiant",
            "Professional player background (CS:GO)"
        ],
        packages: [
            { name: "Basic Training", sessions: "4 sessions", price: "৳5,000", features: ["1-on-1 coaching", "Aim training", "Basic VOD review"] },
            { name: "Advanced Package", sessions: "8 sessions", price: "৳9,000", features: ["Everything in Basic", "Advanced strategies", "Custom training plans", "Discord support"] },
            { name: "Pro Package", sessions: "16 sessions", price: "৳16,000", features: ["Everything in Advanced", "Team coaching", "Tournament prep", "24/7 support"] }
        ],
        schedule: [
            { day: "Mon-Fri", time: "6 PM - 10 PM" },
            { day: "Sat-Sun", time: "2 PM - 10 PM" }
        ],
        reviews: [
            { reviewer: "Crimson", rating: 5, comment: "Best coach I've ever had! Improved my rank from Diamond to Immortal in 2 months.", date: "1 week ago" },
            { reviewer: "Nova", rating: 5, comment: "Excellent coaching style, very patient and knowledgeable", date: "2 weeks ago" },
            { reviewer: "ShadowSlayer", rating: 5, comment: "Helped me understand the game at a deeper level", date: "1 month ago" }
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
                    <div className="h-40 sm:h-48 bg-gradient-to-r from-purple-500/20 via-pink-500/20 to-teal-500/20"></div>

                    {/* Profile Info */}
                    <div className="p-6 sm:p-8">
                        <div className="flex flex-col sm:flex-row gap-6 -mt-20 sm:-mt-16">
                            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-purple-500/30 to-pink-500/30 border-4 border-surface-dark flex-shrink-0"></div>

                            <div className="flex-1 sm:mt-12">
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                                    <div>
                                        <div className="flex items-center gap-2 mb-2">
                                            <h1 className="text-white text-2xl sm:text-3xl font-bold">{coach.name}</h1>
                                            {coach.verified && <span className="material-symbols-outlined text-primary text-2xl">verified</span>}
                                        </div>
                                        <p className="text-purple-400 text-sm font-bold">{coach.specialization} Coach</p>
                                    </div>

                                    <div className="flex gap-3">
                                        <motion.button
                                            className="bg-primary text-background-dark font-bold px-6 py-3 rounded-xl hover:bg-green-400 transition-all"
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.98 }}
                                        >
                                            Book Session
                                        </motion.button>
                                        <motion.button
                                            className="bg-white/5 border border-white/10 text-white font-bold px-6 py-3 rounded-xl hover:bg-white/10 transition-all"
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.98 }}
                                        >
                                            Message
                                        </motion.button>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-white/10">
                                    <Stat label="Rating" value={coach.rating} icon="star" color="text-yellow-400" />
                                    <Stat label="Reviews" value={coach.totalReviews} icon="rate_review" color="text-blue-400" />
                                    <Stat label="Students" value={`${coach.students}+`} icon="school" color="text-green-400" />
                                    <Stat label="Experience" value={coach.experience} icon="workspace_premium" color="text-purple-400" />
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
                                {["about", "old teams", "review"].map((tab) => (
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
                                            <h3 className="text-white font-bold mb-3">About Me</h3>
                                            <p className="text-gray-300 leading-relaxed">{coach.bio}</p>
                                        </div>

                                        <div>
                                            <h3 className="text-white font-bold mb-3">Expertise</h3>
                                            <div className="grid sm:grid-cols-2 gap-3">
                                                {coach.expertise.map((item, i) => (
                                                    <div key={i} className="flex items-start gap-2 text-gray-300 p-3 bg-white/5 rounded-lg">
                                                        <span className="material-symbols-outlined text-primary text-sm mt-0.5">check_circle</span>
                                                        {item}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        <div>
                                            <h3 className="text-white font-bold mb-3">Achievements</h3>
                                            <ul className="space-y-2">
                                                {coach.achievements.map((achievement, i) => (
                                                    <li key={i} className="flex items-start gap-2 text-gray-300">
                                                        <span className="material-symbols-outlined text-primary text-sm mt-0.5">emoji_events</span>
                                                        {achievement}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                )}

                                {activeTab === "packages" && (
                                    <div className="grid md:grid-cols-3 gap-4">
                                        {coach.packages.map((pkg, i) => (
                                            <motion.div
                                                key={i}
                                                className={`p-5 rounded-xl border-2 ${i === 1
                                                    ? "bg-primary/10 border-primary"
                                                    : "bg-white/5 border-white/10"
                                                    }`}
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: i * 0.1 }}
                                            >
                                                {i === 1 && (
                                                    <div className="text-center mb-4">
                                                        <span className="bg-primary text-background-dark text-xs font-bold px-3 py-1 rounded-full">
                                                            POPULAR
                                                        </span>
                                                    </div>
                                                )}
                                                <h4 className="text-white font-bold text-lg mb-2">{pkg.name}</h4>
                                                <p className="text-gray-400 text-sm mb-4">{pkg.sessions}</p>
                                                <p className="text-primary text-2xl font-bold mb-4">{pkg.price}</p>
                                                <ul className="space-y-2 mb-6">
                                                    {pkg.features.map((feature, j) => (
                                                        <li key={j} className="flex items-start gap-2 text-gray-300 text-sm">
                                                            <span className="material-symbols-outlined text-primary text-xs mt-0.5">check</span>
                                                            {feature}
                                                        </li>
                                                    ))}
                                                </ul>
                                                <motion.button
                                                    className={`w-full font-bold py-3 rounded-xl transition-all ${i === 1
                                                        ? "bg-primary text-background-dark hover:bg-green-400"
                                                        : "bg-white/5 border border-white/10 text-white hover:bg-white/10"
                                                        }`}
                                                    whileHover={{ scale: 1.05 }}
                                                    whileTap={{ scale: 0.98 }}
                                                >
                                                    Select Package
                                                </motion.button>
                                            </motion.div>
                                        ))}
                                    </div>
                                )}

                                {activeTab === "schedule" && (
                                    <div className="space-y-4">
                                        <h3 className="text-white font-bold mb-4">Availability</h3>
                                        {coach.schedule.map((slot, i) => (
                                            <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                                                <div className="flex items-center gap-3">
                                                    <span className="material-symbols-outlined text-primary">schedule</span>
                                                    <span className="text-white font-medium">{slot.day}</span>
                                                </div>
                                                <span className="text-gray-400">{slot.time}</span>
                                            </div>
                                        ))}
                                        <div className="mt-6 p-4 bg-primary/10 border border-primary/30 rounded-xl">
                                            <p className="text-primary text-sm">
                                                <span className="material-symbols-outlined text-sm mr-2">info</span>
                                                All times are in Bangladesh Standard Time (BST)
                                            </p>
                                        </div>
                                    </div>
                                )}

                                {activeTab === "reviews" && (
                                    <div className="space-y-4">
                                        {coach.reviews.map((review, i) => (
                                            <div key={i} className="p-4 bg-white/5 rounded-xl">
                                                <div className="flex items-center justify-between mb-2">
                                                    <div className="flex items-center gap-2">
                                                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary/30 to-teal-400/30"></div>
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
                        {/* Coach Info */}
                        <motion.div
                            className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-2xl p-6"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                        >
                            <h3 className="text-white font-bold mb-4">Coaching Info</h3>
                            <div className="space-y-3">
                                <InfoRow icon="payments" label="Hourly Rate" value={coach.hourlyRate} />
                                <InfoRow icon="location_on" label="Location" value={coach.location} />
                                <InfoRow icon="check_circle" label="Availability" value={coach.availability} />
                                <InfoRow icon="language" label="Languages" value={coach.languages.join(", ")} />
                            </div>
                        </motion.div>

                        {/* Quick Contact */}
                        <motion.div
                            className="bg-gradient-to-br from-primary/20 to-teal-400/20 border border-primary/30 rounded-2xl p-6"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 }}
                        >
                            <h3 className="text-white font-bold mb-4">Ready to improve?</h3>
                            <p className="text-gray-300 text-sm mb-4">Book a session now and start your journey to the top!</p>
                            <button className="w-full bg-primary text-background-dark font-bold py-3 rounded-xl hover:bg-green-400 transition-all">
                                Book Now
                            </button>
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

function InfoRow({ icon, label, value }: any) {
    return (
        <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-purple-400 text-xl">{icon}</span>
            <div className="flex-1">
                <p className="text-gray-400 text-xs">{label}</p>
                <p className="text-white font-medium text-sm">{value}</p>
            </div>
        </div>
    );
}
