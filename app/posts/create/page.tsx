"use client";

import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import { motion } from "framer-motion";
import { useState } from "react";

export default function CreateOpportunityPage() {
    const [postType, setPostType] = useState<"LFP" | "LFT">("LFP");

    return (
        <div className="relative flex flex-col min-h-screen w-full bg-background-dark">
            <Header />

            <main className="flex-1 py-6 px-4 sm:px-6 max-w-3xl mx-auto w-full">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h1 className="text-white text-3xl sm:text-4xl font-bold mb-2">Post Opportunity</h1>
                    <p className="text-gray-400 mb-8">Find players or teams to join your roster</p>

                    <div className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-2xl p-8">
                        {/* Post Type Selection */}
                        <div className="mb-8">
                            <label className="text-white font-bold mb-4 block">I am:</label>
                            <div className="grid grid-cols-2 gap-4">
                                <PostTypeCard
                                    type="LFP"
                                    icon="groups"
                                    title="Looking for Players"
                                    description="I have a team and need players"
                                    selected={postType === "LFP"}
                                    onClick={() => setPostType("LFP")}
                                />
                                <PostTypeCard
                                    type="LFT"
                                    icon="person_search"
                                    title="Looking for Team"
                                    description="I'm a player seeking a team"
                                    selected={postType === "LFT"}
                                    onClick={() => setPostType("LFT")}
                                />
                            </div>
                        </div>

                        {/* Form Fields */}
                        <form className="space-y-6">
                            <FormField
                                label={postType === "LFP" ? "Team Name" : "Player Name"}
                                placeholder={postType === "LFP" ? "Enter your team name" : "Enter your IGN"}
                                required
                            />

                            <FormField
                                label="Game"
                                type="select"
                                options={["Valorant", "PUBG Mobile", "CS2", "Free Fire", "LoL", "FIFA"]}
                                required
                            />

                            <FormField
                                label="Role/Position"
                                placeholder={postType === "LFP" ? "e.g., Duelist, Controller" : "e.g., Entry Fragger, IGL"}
                                required
                            />

                            <FormField
                                label="Rank Requirement"
                                placeholder="e.g., Immortal+, Conqueror"
                                required
                            />

                            <FormField
                                label="Location"
                                type="select"
                                options={["Dhaka", "Chittagong", "Sylhet", "Rajshahi", "Remote"]}
                            />

                            <div>
                                <label className="text-white font-bold mb-3 block">Description *</label>
                                <textarea
                                    className="w-full bg-background-dark border-2 border-border text-white rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary focus:border-primary transition-all resize-none"
                                    placeholder="Describe what you're looking for..."
                                    rows={6}
                                    required
                                />
                            </div>

                            <div className="grid sm:grid-cols-2 gap-6">
                                <FormField
                                    label="Availability"
                                    type="select"
                                    options={["Available Now", "In 1 Week", "In 1 Month", "Flexible"]}
                                />

                                <FormField
                                    label="Contract Type"
                                    type="select"
                                    options={["Full-time", "Part-time", "Tournament Only", "Trials"]}
                                />
                            </div>

                            <div>
                                <label className="text-white font-bold mb-3 block">Tags</label>
                                <input
                                    type="text"
                                    className="w-full bg-background-dark border-2 border-border text-white rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                                    placeholder="Add tags (e.g., Competitive, Scrims, 18+)"
                                />
                            </div>

                            {/* Buttons */}
                            <div className="flex flex-col sm:flex-row gap-4 pt-6">
                                <motion.button
                                    type="submit"
                                    className="flex-1 bg-primary text-background-dark font-bold py-4 rounded-xl hover:bg-green-400 transition-all"
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    Post Opportunity
                                </motion.button>
                                <motion.button
                                    type="button"
                                    className="flex-1 bg-white/5 border border-white/10 text-white font-bold py-4 rounded-xl hover:bg-white/10 transition-all"
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    Save as Draft
                                </motion.button>
                            </div>
                        </form>
                    </div>
                </motion.div>
            </main>

            <Footer />
        </div>
    );
}

function PostTypeCard({ type, icon, title, description, selected, onClick }: any) {
    return (
        <motion.div
            onClick={onClick}
            className={`p-6 rounded-xl cursor-pointer transition-all border-2 ${selected
                    ? "bg-primary/10 border-primary/50"
                    : "bg-white/5 border-white/10 hover:border-white/20"
                }`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
        >
            <span className={`material-symbols-outlined text-3xl mb-3 block ${selected ? "text-primary" : "text-gray-400"}`}>
                {icon}
            </span>
            <h3 className="text-white font-bold mb-1">{title}</h3>
            <p className="text-gray-400 text-sm">{description}</p>
        </motion.div>
    );
}

function FormField({ label, type = "text", placeholder, options, required = false }: any) {
    return (
        <div>
            <label className="text-white font-bold mb-3 block">
                {label} {required && <span className="text-red-400">*</span>}
            </label>
            {type === "select" ? (
                <select
                    className="w-full bg-background-dark border-2 border-border text-white rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                    required={required}
                >
                    <option value="">Select {label}</option>
                    {options.map((option: string) => (
                        <option key={option} value={option}>{option}</option>
                    ))}
                </select>
            ) : (
                <input
                    type={type}
                    className="w-full bg-background-dark border-2 border-border text-white rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                    placeholder={placeholder}
                    required={required}
                />
            )}
        </div>
    );
}
