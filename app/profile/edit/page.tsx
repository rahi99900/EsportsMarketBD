"use client";

import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import { motion } from "framer-motion";
import { useState } from "react";

export default function EditProfilePage() {
    const [activeTab, setActiveTab] = useState("basic");

    const tabs = [
        { id: "basic", label: "Basic Info", icon: "person" },
        { id: "pictures", label: "Pictures", icon: "image" },
        { id: "gaming", label: "Gaming Info", icon: "sports_esports" },
        { id: "bio", label: "About & Bio", icon: "description" },
        { id: "tournaments", label: "Tournaments", icon: "emoji_events" },
        { id: "media", label: "Gallery", icon: "photo_library" },
        { id: "privacy", label: "Privacy", icon: "lock" },
    ];

    return (
        <div className="relative flex flex-col min-h-screen w-full bg-background-dark">
            <Header />

            <main className="flex-1 py-6 px-4 sm:px-6 max-w-7xl mx-auto w-full">
                <div className="mb-8">
                    <h1 className="text-white text-3xl sm:text-4xl font-bold mb-2">Edit Profile</h1>
                    <p className="text-gray-400">Update your profile information</p>
                </div>

                <div className="flex gap-6">
                    {/* Sidebar */}
                    <div className="w-64 flex-shrink-0 hidden lg:block">
                        <div className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-2xl p-4 sticky top-24">
                            <div className="space-y-2">
                                {tabs.map((tab) => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-left ${activeTab === tab.id
                                            ? "bg-primary text-background-dark font-medium"
                                            : "text-gray-400 hover:bg-white/5 hover:text-white"
                                            }`}
                                    >
                                        <span className="material-symbols-outlined text-xl">{tab.icon}</span>
                                        <span className="text-sm">{tab.label}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-2xl p-6 sm:p-8"
                        >
                            {activeTab === "basic" && <BasicInfoSection />}
                            {activeTab === "pictures" && <PicturesSection />}
                            {activeTab === "gaming" && <GamingInfoSection />}
                            {activeTab === "bio" && <BioSection />}
                            {activeTab === "tournaments" && <TournamentsSection />}
                            {activeTab === "media" && <MediaSection />}
                            {activeTab === "privacy" && <PrivacySection />}
                        </motion.div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}

function BasicInfoSection() {
    return (
        <div>
            <h2 className="text-white text-2xl font-bold mb-6">Basic Information</h2>

            <div className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Full Name *</label>
                        <input
                            type="text"
                            defaultValue="Crimson Warrior"
                            className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white focus:border-primary focus:outline-none transition-colors"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Username *</label>
                        <input
                            type="text"
                            defaultValue="crimson_gamer"
                            className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white focus:border-primary focus:outline-none transition-colors"
                        />
                    </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Phone Number</label>
                        <input
                            type="tel"
                            placeholder="+880 XXX-XXXXXXX"
                            className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:border-primary focus:outline-none transition-colors"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Discord Username</label>
                        <input
                            type="text"
                            defaultValue="crimson#1234"
                            className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white focus:border-primary focus:outline-none transition-colors"
                        />
                    </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">City</label>
                        <select className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white focus:border-primary focus:outline-none transition-colors">
                            <option value="dhaka">Dhaka</option>
                            <option value="chittagong">Chittagong</option>
                            <option value="sylhet">Sylhet</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Division</label>
                        <select className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white focus:border-primary focus:outline-none transition-colors">
                            <option value="dhaka">Dhaka</option>
                            <option value="chittagong">Chittagong</option>
                        </select>
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Facebook Profile URL</label>
                    <input
                        type="url"
                        placeholder="https://facebook.com/username"
                        className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:border-primary focus:outline-none transition-colors"
                    />
                </div>

                <div className="flex items-center gap-4 pt-4">
                    <button className="px-8 py-3 bg-primary hover:bg-green-400 text-background-dark font-bold rounded-xl transition-colors">
                        Save Changes
                    </button>
                    <button className="px-6 py-3 bg-white/5 hover:bg-white/10 text-white rounded-xl transition-colors">
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    );
}

function PicturesSection() {
    return (
        <div>
            <h2 className="text-white text-2xl font-bold mb-6">Profile Pictures</h2>

            <div className="space-y-8">
                <div>
                    <label className="block text-sm font-medium text-gray-300 mb-3">Avatar</label>
                    <div className="flex items-center gap-6">
                        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary/30 to-teal-400/30"></div>
                        <div>
                            <button className="px-6 py-2 bg-primary hover:bg-green-400 text-background-dark rounded-lg font-medium transition-colors mb-2">
                                Upload New
                            </button>
                            <p className="text-xs text-gray-500">Recommended: 500x500px, Max 2MB</p>
                        </div>
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-300 mb-3">Banner</label>
                    <div className="w-full h-40 rounded-xl bg-gradient-to-r from-primary/30 to-purple-500/30 flex items-center justify-center cursor-pointer border-2 border-dashed border-white/30 hover:border-primary transition-colors">
                        <div className="text-center">
                            <span className="material-symbols-outlined text-4xl text-white block mb-2">image</span>
                            <p className="text-white text-sm">Click to upload banner</p>
                        </div>
                    </div>
                    <p className="text-xs text-gray-500 mt-2">Recommended: 1920x400px, Max 5MB</p>
                </div>

                <div className="flex items-center gap-4 pt-4">
                    <button className="px-8 py-3 bg-primary hover:bg-green-400 text-background-dark font-bold rounded-xl transition-colors">
                        Save Changes
                    </button>
                </div>
            </div>
        </div>
    );
}

function GamingInfoSection() {
    return (
        <div>
            <h2 className="text-white text-2xl font-bold mb-6">Gaming Information</h2>

            <div className="space-y-6">
                <div>
                    <div className="flex items-center justify-between mb-3">
                        <label className="block text-sm font-medium text-gray-300">Games & Roles</label>
                        <button className="text-primary text-sm font-medium hover:underline">+ Add Game</button>
                    </div>

                    <div className="space-y-4">
                        <div className="p-4 bg-white/5 rounded-xl border border-white/20">
                            <div className="grid sm:grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-xs text-gray-500 mb-1">Game</label>
                                    <select className="w-full px-3 py-2 bg-white/5 border border-white/20 rounded-lg text-white text-sm">
                                        <option value="valorant">Valorant</option>
                                        <option value="cs2">CS2</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs text-gray-500 mb-1">Primary Role</label>
                                    <select className="w-full px-3 py-2 bg-white/5 border border-white/20 rounded-lg text-white text-sm">
                                        <option value="duelist">Duelist</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs text-gray-500 mb-1">Rank</label>
                                    <select className="w-full px-3 py-2 bg-white/5 border border-white/20 rounded-lg text-white text-sm">
                                        <option value="diamond">Diamond</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Years of Experience</label>
                    <input
                        type="number"
                        defaultValue="3"
                        className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white focus:border-primary focus:outline-none transition-colors"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Availability Status</label>
                    <div className="grid sm:grid-cols-3 gap-3">
                        {["Available", "In Team", "Not Looking"].map((status) => (
                            <button
                                key={status}
                                className="px-4 py-3 bg-primary/20 border-2 border-primary rounded-xl text-white text-sm font-medium"
                            >
                                {status}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="flex items-center gap-4 pt-4">
                    <button className="px-8 py-3 bg-primary hover:bg-green-400 text-background-dark font-bold rounded-xl transition-colors">
                        Save Changes
                    </button>
                </div>
            </div>
        </div>
    );
}

function BioSection() {
    return (
        <div>
            <h2 className="text-white text-2xl font-bold mb-6">About & Bio</h2>

            <div className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Bio</label>
                    <textarea
                        rows={8}
                        placeholder="Tell others about yourself..."
                        defaultValue="Competitive Valorant player with 3+ years of experience. Looking for a semi-pro team to compete in local tournaments."
                        className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:border-primary focus:outline-none transition-colors resize-none"
                    ></textarea>
                    <p className="text-xs text-gray-500 mt-1">124 / 500 characters</p>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Languages</label>
                    <input
                        type="text"
                        defaultValue="English, Bengali"
                        placeholder="e.g., English, Bengali"
                        className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:border-primary focus:outline-none transition-colors"
                    />
                </div>

                <div className="flex items-center gap-4 pt-4">
                    <button className="px-8 py-3 bg-primary hover:bg-green-400 text-background-dark font-bold rounded-xl transition-colors">
                        Save Changes
                    </button>
                </div>
            </div>
        </div>
    );
}

function TournamentsSection() {
    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-white text-2xl font-bold">Tournament History</h2>
                <button className="px-4 py-2 bg-primary hover:bg-green-400 text-background-dark font-medium rounded-lg transition-colors">
                    + Add Tournament
                </button>
            </div>

            <div className="space-y-4">
                <div className="p-4 bg-white/5 rounded-xl border border-white/20">
                    <div className="flex items-start justify-between">
                        <div className="flex-1">
                            <h4 className="text-white font-bold mb-1">Bangladesh Valorant Championship 2024</h4>
                            <p className="text-gray-400 text-sm mb-2">January 2024 • Valorant</p>
                            <div className="flex items-center gap-2">
                                <span className="px-3 py-1 bg-yellow-500/20 text-yellow-400 text-xs font-bold rounded-full">
                                    1st Place
                                </span>
                                <span className="text-gray-400 text-sm">Prize: ৳50,000</span>
                            </div>
                        </div>
                        <button className="text-gray-400 hover:text-white transition-colors">
                            <span className="material-symbols-outlined">edit</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

function MediaSection() {
    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-white text-2xl font-bold">Media Gallery</h2>
                <button className="px-4 py-2 bg-primary hover:bg-green-400 text-background-dark font-medium rounded-lg transition-colors">
                    + Upload Media
                </button>
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
                {[...Array(6)].map((_, i) => (
                    <div key={i} className="aspect-video bg-white/10 rounded-xl flex items-center justify-center cursor-pointer hover:bg-white/20 transition-colors">
                        <span className="material-symbols-outlined text-3xl text-gray-500">play_circle</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

function PrivacySection() {
    return (
        <div>
            <h2 className="text-white text-2xl font-bold mb-6">Privacy Settings</h2>

            <div className="space-y-6">
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                    <div>
                        <h4 className="text-white font-medium mb-1">Profile Visibility</h4>
                        <p className="text-gray-400 text-sm">Make your profile visible to everyone</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" defaultChecked />
                        <div className="w-11 h-6 bg-white/20 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                </div>

                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                    <div>
                        <h4 className="text-white font-medium mb-1">Show Contact Information</h4>
                        <p className="text-gray-400 text-sm">Display phone and email on profile</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" />
                        <div className="w-11 h-6 bg-white/20 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                </div>

                <div className="flex items-center gap-4 pt-4">
                    <button className="px-8 py-3 bg-primary hover:bg-green-400 text-background-dark font-bold rounded-xl transition-colors">
                        Save Changes
                    </button>
                </div>
            </div>
        </div>
    );
}
