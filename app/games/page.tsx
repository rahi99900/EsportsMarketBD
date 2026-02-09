"use client";

import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

const games = [
    { name: "Valorant", slug: "valorant", logo: "/assets/valorant-logo.png", players: "15K+", teams: "2.5K+" },
    { name: "Counter Strike 2", slug: "cs2", logo: "/assets/counter-strike2-logo.png", players: "12K+", teams: "2K+" },
    { name: "PUBG Mobile", slug: "pubg", logo: "/assets/pubg-logo.png", players: "25K+", teams: "4K+" },
    { name: "Free Fire", slug: "freefire", logo: "/assets/ff-logo.png", players: "30K+", teams: "5K+" },
    { name: "Mobile Legends", slug: "mobilelegends", logo: "/assets/pubg-logo.png", players: "18K+", teams: "3K+" },
    { name: "League of Legends", slug: "lol", logo: "/assets/LOL-logo.png", players: "8K+", teams: "1.5K+" },
    { name: "eFootball", slug: "efootball", logo: "/assets/efootball-logo.png", players: "10K+", teams: "1.8K+" },
    { name: "Honor of Kings", slug: "honorofkings", logo: "/assets/Honor_of_Kings_logo.png", players: "6K+", teams: "1K+" },
];

export default function GamesPage() {
    return (
        <div className="relative flex flex-col min-h-screen w-full bg-background-dark">
            <Header />

            <main className="flex-1 py-8 px-4 sm:px-6 max-w-7xl mx-auto w-full">
                {/* Header */}
                <div className="mb-10 text-center">
                    <motion.h1
                        className="text-white text-4xl sm:text-5xl font-bold mb-4"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        Browse by Game
                    </motion.h1>
                    <motion.p
                        className="text-gray-400 text-lg max-w-2xl mx-auto"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.1 }}
                    >
                        Select a game to find players, teams, and coaches specializing in that title
                    </motion.p>
                </div>

                {/* Games Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {games.map((game, index) => (
                        <motion.div
                            key={game.slug}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                        >
                            <Link href={`/games/${game.slug}`}>
                                <div className="group bg-surface-glass backdrop-blur-xl border border-white/20 rounded-xl p-4 hover:border-primary/50 transition-all cursor-pointer">
                                    {/* Game Logo */}
                                    <div className="flex items-center justify-center mb-3">
                                        <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-white/5 p-2 group-hover:scale-110 transition-transform">
                                            <Image
                                                src={game.logo}
                                                alt={game.name}
                                                fill
                                                className="object-contain"
                                            />
                                        </div>
                                    </div>

                                    {/* Game Name */}
                                    <h3 className="text-white font-medium text-sm text-center group-hover:text-primary transition-colors">
                                        {game.name}
                                    </h3>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom CTA */}
                <motion.div
                    className="mt-16 text-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                >
                    <p className="text-gray-400 mb-4">Don't see your game?</p>
                    <Link href="/contact">
                        <motion.button
                            className="bg-primary text-background-dark font-bold px-8 py-3 rounded-xl hover:bg-green-400 transition-colors"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            Request a Game
                        </motion.button>
                    </Link>
                </motion.div>
            </main>

            <Footer />
        </div>
    );
}
