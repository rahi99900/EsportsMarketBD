"use client";

import { useParams } from "next/navigation";
import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import Link from "next/link";
import { motion } from "framer-motion";

const gameDetails: Record<string, { name: string, tagline: string }> = {
    valorant: { name: "Valorant", tagline: "Tactical FPS" },
    cs2: { name: "Counter Strike 2", tagline: "Classic Team-Based Shooter" },
    pubg: { name: "PUBG Mobile", tagline: "Battle Royale" },
    freefire: { name: "Free Fire", tagline: "Fast-Paced BR" },
    mobilelegends: { name: "Mobile Legends", tagline: "MOBA" },
    lol: { name: "League of Legends", tagline: "Multiplayer Online Battle Arena" },
    efootball: { name: "eFootball", tagline: "Digital Soccer" },
    honorofkings: { name: "Honor of Kings", tagline: "Mobile MOBA" },
};

export default function GamePage() {
    const params = useParams();
    const slug = params?.slug as string;
    const game = gameDetails[slug] || { name: "Unknown Game", tagline: "Esports" };

    return (
        <div className="relative flex flex-col min-h-screen w-full bg-background-dark">
            <Header />

            <main className="flex-1 py-8 px-4 sm:px-6 max-w-7xl mx-auto w-full">
                {/* Back Button */}
                <Link href="/games" className="inline-flex items-center gap-2 text-gray-400 hover:text-primary transition-colors mb-4">
                    <span className="material-symbols-outlined">arrow_back</span>
                    <span className="text-sm font-medium">Back to Games</span>
                </Link>

                {/* Header */}
                <div className="mb-10 text-center">
                    <motion.h1
                        className="text-white text-4xl sm:text-5xl font-bold mb-2"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        {game.name}
                    </motion.h1>
                    <motion.p
                        className="text-gray-400 text-lg"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.1 }}
                    >
                        {game.tagline}
                    </motion.p>
                </div>

                {/* Browse Options */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
                    <Link href={`/browse/players?game=${slug}`}>
                        <motion.div
                            className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-2xl p-8 hover:border-primary/50 transition-all cursor-pointer text-center"
                            whileHover={{ y: -5, scale: 1.02 }}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                        >
                            <span className="material-symbols-outlined text-primary text-5xl mb-4 block">person</span>
                            <h3 className="text-white font-bold text-xl mb-2">Players</h3>
                            <p className="text-gray-400 text-sm">Browse {game.name} players</p>
                        </motion.div>
                    </Link>

                    <Link href={`/browse/teams?game=${slug}`}>
                        <motion.div
                            className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-2xl p-8 hover:border-primary/50 transition-all cursor-pointer text-center"
                            whileHover={{ y: -5, scale: 1.02 }}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                        >
                            <span className="material-symbols-outlined text-primary text-5xl mb-4 block">groups</span>
                            <h3 className="text-white font-bold text-xl mb-2">Teams</h3>
                            <p className="text-gray-400 text-sm">Browse {game.name} teams</p>
                        </motion.div>
                    </Link>

                    <Link href={`/browse/coaches?game=${slug}`}>
                        <motion.div
                            className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-2xl p-8 hover:border-primary/50 transition-all cursor-pointer text-center"
                            whileHover={{ y: -5, scale: 1.02 }}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                        >
                            <span className="material-symbols-outlined text-primary text-5xl mb-4 block">sports</span>
                            <h3 className="text-white font-bold text-xl mb-2">Coaches</h3>
                            <p className="text-gray-400 text-sm">Browse {game.name} coaches</p>
                        </motion.div>
                    </Link>
                </div>
            </main>

            <Footer />
        </div>
    );
}
