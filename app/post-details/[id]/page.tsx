"use client";

import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import { motion } from "framer-motion";
import Link from "next/link";
import { use } from "react";

export default function OpportunityDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    // Mock opportunity data
    const opportunity = {
        id: id,
        type: "LFP", // or "LFT"
        title: "Phantom Esports - Looking for Duelist",
        team: "Phantom Esports",
        teamSlug: "phantom-esports",
        game: "Valorant",
        role: "Duelist",
        rank: "Immortal+",
        location: "Dhaka, Bangladesh",
        contractType: "Full-time",
        salary: "৳15,000 - ৳20,000/month",
        postedDate: "2 days ago",
        applicants: 24,
        verified: true,
        description: "We are looking for an experienced Duelist player to join our competitive Valorant roster. The ideal candidate should have excellent aim, game sense, and the ability to entry frag. We're aiming for regional and international tournaments.",
        requirements: [
            "Immortal 3+ rank in Valorant",
            "2+ years of competitive experience",
            "Available for daily practice (6 PM - 10 PM)",
            "Good communication skills",
            "Team player mentality",
            "18+ years old"
        ],
        responsibilities: [
            "Entry fragging and opening up sites",
            "Participating in daily scrims",
            "VOD review sessions",
            "Tournament participation",
            "Content creation (optional)"
        ],
        benefits: [
            "Competitive monthly salary",
            "Tournament prize money share",
            "Professional coaching",
            "Gaming equipment provided",
            "Team house accommodation (optional)"
        ],
        teamInfo: {
            founded: "2024",
            members: 8,
            achievements: ["Bangladesh Championship 2025 Winners"],
            rating: 4.9
        }
    };

    return (
        <div className="relative flex flex-col min-h-screen w-full bg-background-dark">
            <Header />

            <main className="flex-1 py-6 px-4 sm:px-6 max-w-5xl mx-auto w-full">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    {/* Back Button */}
                    <button
                        onClick={() => window.history.back()}
                        className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-6"
                    >
                        <span className="material-symbols-outlined">arrow_back</span>
                        <span className="font-medium">Back</span>
                    </button>

                    {/* Header */}
                    <div className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-xl p-4 sm:p-6 mb-4 sm:mb-6">
                        <div className="flex items-start gap-3 mb-4 sm:mb-6">
                            <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-lg sm:rounded-xl bg-gradient-to-br from-primary/30 to-teal-400/30 flex-shrink-0"></div>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-start justify-between gap-4 mb-3">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-1.5 sm:mb-2 flex-wrap">
                                            <h1 className="text-white text-lg sm:text-2xl md:text-3xl font-bold">{opportunity.title}</h1>
                                            {opportunity.verified && <span className="material-symbols-outlined text-primary text-xl">verified</span>}
                                        </div>
                                        <Link href={`/team-details/${opportunity.teamSlug}`}>
                                            <p className="text-primary hover:underline font-bold">{opportunity.team}</p>
                                        </Link>
                                    </div>
                                    <span className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg font-bold text-xs sm:text-sm whitespace-nowrap ${opportunity.type === "LFP"
                                        ? "bg-primary/20 text-primary border border-primary/30"
                                        : "bg-blue-500/20 text-blue-400 border border-blue-500/30"
                                        }`}>
                                        {opportunity.type}
                                    </span>
                                </div>

                                <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                                    <div className="flex items-center gap-1">
                                        <span className="material-symbols-outlined text-xs">sports_esports</span>
                                        {opportunity.game}
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <span className="material-symbols-outlined text-xs">location_on</span>
                                        {opportunity.location}
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <span className="material-symbols-outlined text-xs">schedule</span>
                                        Posted {opportunity.postedDate}
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <span className="material-symbols-outlined text-xs">people</span>
                                        {opportunity.applicants} applicants
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                            <motion.button
                                className="flex-1 bg-primary text-background-dark font-bold py-3 sm:py-4 text-sm sm:text-base rounded-lg sm:rounded-xl hover:bg-green-400 transition-all"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                Apply Now
                            </motion.button>
                            <motion.button
                                className="bg-white/5 border border-white/10 text-white font-bold px-4 sm:px-6 py-3 sm:py-4 rounded-lg sm:rounded-xl hover:bg-white/10 transition-all"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                <span className="material-symbols-outlined">bookmark</span>
                            </motion.button>
                            <motion.button
                                className="bg-white/5 border border-white/10 text-white font-bold px-4 sm:px-6 py-3 sm:py-4 rounded-lg sm:rounded-xl hover:bg-white/10 transition-all"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                <span className="material-symbols-outlined">share</span>
                            </motion.button>
                        </div>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-6">
                        {/* Main Content */}
                        <div className="lg:col-span-2 space-y-6">
                            {/* Description */}
                            <div className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-xl p-4 sm:p-6">
                                <h2 className="text-white text-base sm:text-xl font-bold mb-3 sm:mb-4">Description</h2>
                                <p className="text-gray-300 text-sm sm:text-base leading-relaxed">{opportunity.description}</p>
                            </div>

                            {/* Requirements */}
                            <div className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-xl p-4 sm:p-6">
                                <h2 className="text-white text-base sm:text-xl font-bold mb-3 sm:mb-4">Requirements</h2>
                                <ul className="space-y-2 sm:space-y-3">
                                    {opportunity.requirements.map((req, i) => (
                                        <li key={i} className="flex items-start gap-2 sm:gap-3 text-gray-300 text-sm sm:text-base">
                                            <span className="material-symbols-outlined text-primary text-sm mt-0.5">check_circle</span>
                                            {req}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Responsibilities */}
                            <div className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-xl p-4 sm:p-6">
                                <h2 className="text-white text-base sm:text-xl font-bold mb-3 sm:mb-4">Responsibilities</h2>
                                <ul className="space-y-2 sm:space-y-3">
                                    {opportunity.responsibilities.map((resp, i) => (
                                        <li key={i} className="flex items-start gap-2 sm:gap-3 text-gray-300 text-sm sm:text-base">
                                            <span className="material-symbols-outlined text-primary text-sm mt-0.5">arrow_right</span>
                                            {resp}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Benefits */}
                            <div className="bg-gradient-to-r from-primary/10 to-teal-500/10 border border-primary/20 rounded-xl p-4 sm:p-6">
                                <h2 className="text-white text-base sm:text-xl font-bold mb-3 sm:mb-4 flex items-center gap-2">
                                    <span className="material-symbols-outlined text-primary">star</span>
                                    What We Offer
                                </h2>
                                <ul className="space-y-2 sm:space-y-3">
                                    {opportunity.benefits.map((benefit, i) => (
                                        <li key={i} className="flex items-start gap-2 sm:gap-3 text-gray-300 text-sm sm:text-base">
                                            <span className="material-symbols-outlined text-primary text-sm mt-0.5">verified</span>
                                            {benefit}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div className="space-y-6">
                            {/* Quick Info */}
                            <motion.div
                                className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-xl p-4 sm:p-6"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                            >
                                <h3 className="text-white text-sm sm:text-base font-bold mb-3 sm:mb-4">Opportunity Details</h3>
                                <div className="space-y-4">
                                    <InfoRow icon="sports_esports" label="Game" value={opportunity.game} />
                                    <InfoRow icon="emoji_events" label="Role" value={opportunity.role} />
                                    <InfoRow icon="military_tech" label="Rank Required" value={opportunity.rank} />
                                    <InfoRow icon="work" label="Contract Type" value={opportunity.contractType} />
                                    <InfoRow icon="payments" label="Salary Range" value={opportunity.salary} />
                                    <InfoRow icon="location_on" label="Location" value={opportunity.location} />
                                </div>
                            </motion.div>

                            {/* Team Info */}
                            <motion.div
                                className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-xl p-4 sm:p-6"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.1 }}
                            >
                                <h3 className="text-white font-bold mb-4">About the Team</h3>
                                <div className="space-y-3 mb-4">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-400">Founded</span>
                                        <span className="text-white font-medium">{opportunity.teamInfo.founded}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-400">Members</span>
                                        <span className="text-white font-medium">{opportunity.teamInfo.members}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-400">Rating</span>
                                        <span className="text-white font-medium flex items-center gap-1">
                                            <span className="material-symbols-outlined text-yellow-400 text-xs">star</span>
                                            {opportunity.teamInfo.rating}
                                        </span>
                                    </div>
                                </div>
                                <Link href={`/team-details/${opportunity.teamSlug}`}>
                                    <button className="w-full bg-white/5 border border-white/10 text-white font-bold py-3 rounded-xl hover:bg-white/10 transition-all">
                                        View Team Profile
                                    </button>
                                </Link>
                            </motion.div>

                            {/* Warning */}
                            <motion.div
                                className="bg-yellow-500/10 border border-yellow-500/30 rounded-2xl p-6"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.2 }}
                            >
                                <div className="flex items-start gap-3">
                                    <span className="material-symbols-outlined text-yellow-400">warning</span>
                                    <div>
                                        <h4 className="text-yellow-400 font-bold text-sm mb-2">Stay Safe</h4>
                                        <p className="text-gray-300 text-xs leading-relaxed">
                                            Always verify team credentials before sharing personal information or attending meetups.
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </motion.div>
            </main>

            <Footer />
        </div>
    );
}

function InfoRow({ icon, label, value }: any) {
    return (
        <div className="flex items-start gap-3">
            <span className="material-symbols-outlined text-primary text-xl flex-shrink-0">{icon}</span>
            <div className="flex-1 min-w-0">
                <p className="text-gray-400 text-xs mb-1">{label}</p>
                <p className="text-white font-medium text-sm">{value}</p>
            </div>
        </div>
    );
}
