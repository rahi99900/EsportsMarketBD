"use client";

import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function HomePage() {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            setMousePosition({ x: e.clientX, y: e.clientY });
        };
        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    return (
        <div className="relative flex flex-col min-h-screen w-full bg-background-dark overflow-hidden">
            {/* Animated floating particles */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                {[...Array(20)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-primary rounded-full"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                        }}
                        animate={{
                            y: [0, Math.random() * 200 - 100, 0],
                            x: [0, Math.random() * 200 - 100, 0],
                            opacity: [0.2, 0.5, 0.2],
                        }}
                        transition={{
                            duration: Math.random() * 10 + 10,
                            repeat: Infinity,
                            ease: "linear"
                        }}
                    />
                ))}
            </div>

            {/* Cursor glow effect */}
            <motion.div
                className="fixed w-96 h-96 rounded-full pointer-events-none z-50"
                style={{
                    background: "radial-gradient(circle, rgba(13,242,89,0.15) 0%, transparent 70%)",
                    left: mousePosition.x - 192,
                    top: mousePosition.y - 192,
                }}
                animate={{
                    scale: [1, 1.2, 1],
                }}
                transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
            />

            <Header />

            <main className="flex-1 flex flex-col items-center w-full relative z-10">
                {/* Hero Section */}
                <section className="relative w-full min-h-[700px] flex items-center justify-center overflow-hidden">
                    {/* Background */}
                    <div className="absolute inset-0 z-0 bg-cover bg-center opacity-40" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDyfakxzZ2-tIeFByWRbyvYUj9eJeY_1rvPVzQ60kjnrctRoef01ueFJjRX_w6jn9n88SOwhhv75WcNFeZI6FSqbug_fxZQPvHU2IOvA7EdT_gpmmYDlC_alJOs_IsF0Du1sk1i7q21m3AaWl5cKvi6fgO7xi_VMSsHtg16CjBGtZN__jj3okZ1Bj5iYm8nPzVDht8yQyXEDvVeg8ovMwt7AsUJBXy1ssRmScOnrgxNAH_bod8H0xzhR9zhMBED-24baL--taAfQL8')" }}></div>
                    <div className="absolute inset-0 z-0 bg-gradient-to-b from-background-dark via-background-dark/60 to-background-dark"></div>

                    {/* Animated grid */}
                    <motion.div
                        className="absolute inset-0 z-0 opacity-20"
                        style={{
                            backgroundImage: 'linear-gradient(rgba(13, 242, 89, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(13, 242, 89, 0.1) 1px, transparent 1px)',
                            backgroundSize: '50px 50px'
                        }}
                        animate={{
                            backgroundPosition: ['0px 0px', '50px 50px'],
                        }}
                        transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "linear"
                        }}
                    />

                    {/* Glowing orbs */}
                    <motion.div
                        className="absolute top-20 left-20 w-64 h-64 bg-primary/20 rounded-full blur-3xl"
                        animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.3, 0.5, 0.3],
                        }}
                        transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    />
                    <motion.div
                        className="absolute bottom-20 right-20 w-96 h-96 bg-teal-400/20 rounded-full blur-3xl"
                        animate={{
                            scale: [1.2, 1, 1.2],
                            opacity: [0.5, 0.3, 0.5],
                        }}
                        transition={{
                            duration: 5,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    />

                    <div className="relative z-10 px-6 max-w-6xl mx-auto text-center flex flex-col items-center gap-8 py-24">
                        {/* Badge with animation */}
                        <motion.div
                            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 backdrop-blur-sm"
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <motion.span
                                className="w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_rgba(13,242,89,0.6)]"
                                animate={{
                                    scale: [1, 1.3, 1],
                                    opacity: [1, 0.7, 1],
                                }}
                                transition={{
                                    duration: 1.5,
                                    repeat: Infinity,
                                    ease: "easeInOut"
                                }}
                            />
                            <span className="text-primary text-xs font-bold uppercase tracking-widest">#1 Gaming Platform in Bangladesh</span>
                        </motion.div>

                        {/* Heading with stagger animation */}
                        <motion.div
                            className="space-y-6"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        >
                            <h1 className="text-white text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-[1.1] tracking-tight">
                                Dominate the <br />
                                <motion.span
                                    className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-green-400 to-teal-400"
                                    animate={{
                                        backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                                    }}
                                    transition={{
                                        duration: 5,
                                        repeat: Infinity,
                                        ease: "linear"
                                    }}
                                    style={{
                                        backgroundSize: '200% 200%',
                                    }}
                                >
                                    BD Esports Scene
                                </motion.span>
                            </h1>

                            <motion.p
                                className="text-gray-300 text-lg sm:text-xl md:text-2xl font-normal max-w-3xl mx-auto leading-relaxed"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.8, delay: 0.4 }}
                            >
                                Connect. Compete. Conquer. <br className="hidden md:block" />
                                The ultimate marketplace for professional players, teams, and coaches.
                            </motion.p>
                        </motion.div>

                        {/* CTA Buttons with hover animations */}
                        <motion.div
                            className="flex flex-col sm:flex-row gap-4 mt-4"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.6 }}
                        >
                            <Link href="/register">
                                <motion.button
                                    className="group relative overflow-hidden flex items-center justify-center gap-3 h-14 px-10 rounded-xl bg-primary text-background-dark text-base font-bold"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    <motion.div
                                        className="absolute inset-0 bg-gradient-to-r from-green-400 to-teal-400"
                                        initial={{ x: '-100%' }}
                                        whileHover={{ x: 0 }}
                                        transition={{ duration: 0.3 }}
                                    />
                                    <span className="relative z-10">Get Started Free</span>
                                    <motion.span
                                        className="material-symbols-outlined text-lg relative z-10"
                                        animate={{ x: [0, 5, 0] }}
                                        transition={{ duration: 1.5, repeat: Infinity }}
                                    >
                                        arrow_forward
                                    </motion.span>
                                </motion.button>
                            </Link>
                            <Link href="/players">
                                <motion.button
                                    className="group flex items-center justify-center gap-3 h-14 px-10 rounded-xl bg-white/5 backdrop-blur-md border-2 border-white/10 text-white text-base font-bold"
                                    whileHover={{ scale: 1.05, borderColor: "rgba(13, 242, 89, 0.5)" }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    <span className="material-symbols-outlined text-primary">search</span>
                                    <span>Explore Talent</span>
                                </motion.button>
                            </Link>
                        </motion.div>

                        {/* Stats with count-up animation */}
                        <motion.div
                            className="grid grid-cols-3 gap-8 sm:gap-12 md:gap-20 mt-16 pt-12 border-t border-white/10 w-full max-w-4xl"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.8 }}
                        >
                            <StatCard value="5K+" label="Active Players" delay={0} />
                            <StatCard value="200+" label="Teams" delay={0.1} />
                            <StatCard value="৳1M+" label="Prize Pool" delay={0.2} primary />
                        </motion.div>
                    </div>
                </section>



                {/* Supported Games */}
                <SupportedGamesSection />

                {/* Latest Opportunities */}
                <LatestOpportunitiesSection />

                {/* Featured Profiles */}
                <FeaturedProfilesSection />

                {/* How It Works */}
                <HowItWorksSection />


            </main>

            <Footer />
        </div>
    );
}

// Stat Card Component
function StatCard({ value, label, delay, primary = false }: { value: string, label: string, delay: number, primary?: boolean }) {
    return (
        <motion.div
            className="flex flex-col items-center gap-2"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: delay + 0.8 }}
        >
            <motion.span
                className={`text-3xl sm:text-4xl md:text-5xl font-black ${primary ? "text-primary" : "text-white"}`}
                whileHover={{ scale: 1.1 }}
            >
                {value}
            </motion.span>
            <span className="text-xs md:text-sm text-gray-400 uppercase tracking-widest font-medium">{label}</span>
        </motion.div>
    );
}

// Tab Button Component
function TabButton({ icon, label, active = false }: { icon: string, label: string, active?: boolean }) {
    return (
        <motion.button
            className={`group relative flex items-center gap-2.5 pb-4 px-2 transition-all whitespace-nowrap ${active ? "text-white" : "text-gray-400 hover:text-white"
                }`}
            whileHover={{ y: -2 }}
        >
            <motion.span
                className={`material-symbols-outlined ${active ? "text-primary" : ""}`}
                whileHover={{ scale: 1.1, rotate: 5 }}
            >
                {icon}
            </motion.span>
            <span className="text-sm font-bold">{label}</span>
            {active && (
                <motion.div
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full"
                    layoutId="activeTab"
                />
            )}
        </motion.button>
    );
}

// Supported Games Section
function SupportedGamesSection() {
    const games = [
        { name: "Valorant", image: "/assets/valorant-logo.png" },
        { name: "Counter Strike 2", image: "/assets/counter-strike2-logo.png" },
        { name: "PUBG Mobile", image: "/assets/pubg-logo.png" },
        { name: "Free Fire", image: "/assets/ff-logo.png" },
        { name: "Mobile Legends", image: "/assets/pubg-logo.png" },
        { name: "League of Legends", image: "/assets/LOL-logo.png" },
        { name: "eFootball", image: "/assets/efootball-logo.png" },
        { name: "Honor of Kings", image: "/assets/Honor_of_Kings_logo.png" },
    ];

    return (
        <motion.section
            className="w-full max-w-6xl px-4 sm:px-6 py-10 sm:py-12"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
        >
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-10 gap-4">
                <div>
                    <h2 className="text-white text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight mb-2">Supported Games</h2>
                    <p className="text-gray-400 text-sm">Discover opportunities across all major esports titles</p>
                </div>
                <Link href="/games" className="hidden md:flex items-center gap-2 text-primary text-sm font-bold hover:gap-3 transition-all group">
                    <span>View All</span>
                    <span className="material-symbols-outlined text-base">arrow_forward</span>
                </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4 sm:gap-6">
                {games.map((game, index) => (
                    <motion.div
                        key={game.name}
                        className="group relative aspect-square overflow-hidden rounded-2xl bg-surface-dark border-2 border-white/5 hover:border-primary/50 transition-all duration-300 cursor-pointer"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ y: -5, scale: 1.02 }}
                    >
                        <Image
                            src={game.image}
                            alt={game.name}
                            fill
                            className="object-cover opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent flex flex-col justify-end p-4 sm:p-5">
                            <motion.p
                                className="text-white font-bold text-center text-sm md:text-base"
                                initial={{ y: 10, opacity: 0 }}
                                whileInView={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.2 }}
                            >
                                {game.name}
                            </motion.p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </motion.section>
    );
}

// Latest Opportunities Section
function LatestOpportunitiesSection() {
    return (
        <motion.section
            className="w-full bg-gradient-to-b from-background-dark to-[#0a0f0c] py-10 sm:py-12 border-y border-white/5"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
        >
            <div className="w-full max-w-6xl mx-auto px-4 sm:px-6">
                <div className="flex items-center justify-between mb-10">
                    <div>
                        <h2 className="text-white text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight mb-2">Latest Opportunities</h2>
                        <p className="text-gray-400 text-sm">Teams looking for players (LFP) & Players looking for teams (LFT)</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <OpportunityCard type="LFP" title="Phantom Esports" game="Valorant • Ascendant+" description="Looking for a dedicated Controller main for upcoming national qualifiers. Must be vocal and 18+." tags={["Controller", "Dhaka"]} index={0} />
                    <OpportunityCard type="LFT" title="ShadowSlayer" game="PUBG Mobile • 4 Finger" description="Ex-T1 player looking for a competitive roster. Main assaulter. Available for scrims daily 6PM-12AM." tags={["Fragger", "KD 5.2"]} verified index={1} />
                    <OpportunityCard type="LFP" title="Vortex Gaming" game="CS2 • Faceit Lvl 8+" description="Rebuilding roster for next season. Need an IGL with experience in strat calling and map control." tags={["IGL", "Remote"]} index={2} />
                </div>

                <motion.div
                    className="mt-10 text-center"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                >
                    <Link href="/posts">
                        <motion.button
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border-2 border-primary/30 text-primary font-bold hover:bg-primary/10 transition-all"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <span>View All Opportunities</span>
                            <span className="material-symbols-outlined text-base">arrow_forward</span>
                        </motion.button>
                    </Link>
                </motion.div>
            </div>
        </motion.section>
    );
}

function OpportunityCard({ type, title, game, description, tags, verified = false, index }: any) {
    return (
        <motion.div
            className="group bg-surface-dark rounded-xl p-4 border border-white/10 hover:border-primary/30 transition-all duration-300 relative overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -3 }}
        >
            <div className="absolute top-3 right-3 z-10">
                <span className={`${type === "LFP" ? "bg-primary/20 text-primary" : "bg-blue-500/20 text-blue-400"} text-xs font-bold px-2 py-0.5 rounded`}>
                    {type}
                </span>
            </div>

            <div className="flex items-center gap-3 mb-3 mt-1 relative z-10">
                <div className={`${type === "LFP" ? "w-10 h-10 rounded-lg" : "w-10 h-10 rounded-full"} bg-gradient-to-br from-primary/20 to-teal-400/20 flex-shrink-0`}></div>
                <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1">
                        <h3 className="text-white font-bold text-sm truncate">{title}</h3>
                        {verified && <span className="material-symbols-outlined text-primary text-sm">verified</span>}
                    </div>
                    <p className="text-gray-400 text-xs truncate">{game}</p>
                </div>
            </div>

            <p className="text-gray-300 text-xs mb-3 leading-relaxed line-clamp-2 relative z-10">{description}</p>

            <div className="flex flex-wrap gap-1.5 mb-3 relative z-10">
                {tags.slice(0, 2).map((tag: string) => (
                    <span key={tag} className="px-2 py-0.5 bg-white/5 rounded text-xs text-gray-400">{tag}</span>
                ))}
            </div>

            <motion.button
                className="w-full py-2 bg-primary/20 hover:bg-primary text-primary hover:text-background-dark text-xs font-bold rounded-lg transition-all relative z-10"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
            >
                View Details
            </motion.button>
        </motion.div>
    );
}

// Featured Profiles Section
function FeaturedProfilesSection() {
    return (
        <motion.section
            className="w-full max-w-6xl px-4 sm:px-6 py-16 sm:py-20"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
        >
            <div className="flex items-center justify-between mb-10">
                <div>
                    <h2 className="text-white text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight mb-2">Featured Talent</h2>
                    <p className="text-gray-400 text-sm">Top-rated players and coaches in the ecosystem</p>
                </div>
            </div>

            <div className="flex overflow-x-auto gap-6 pb-6 no-scrollbar snap-x">
                <ProfileCard name="Crimson" role="Valorant • Duelist" rank="Immortal 3" stat="1.42 K/D" topRated index={0} />
                <ProfileCard name="Nova" role="Free Fire • Sniper" rank="Grandmaster" stat="65% HS" index={1} />
                <ProfileCard name="StratGod" role="CS2 • Coach" rank="5 Years" stat="20+ Students" coach index={2} />
                <ProfileCard name="Blitz" role="FIFA • Pro" rank="Elite" stat="2.3K MMR" index={3} />
            </div>
        </motion.section>
    );
}

function ProfileCard({ name, role, rank, stat, topRated = false, coach = false, index }: any) {
    return (
        <motion.div
            className="snap-start min-w-[220px] bg-gradient-to-b from-surface-dark to-background-dark rounded-xl p-1 border border-white/10 hover:border-primary/30 transition-all duration-300 group"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -4 }}
        >
            {topRated && (
                <div className="absolute top-2 left-2 z-10">
                    <span className="bg-black/70 backdrop-blur text-primary text-[9px] font-bold px-2 py-1 rounded border border-primary/30 uppercase tracking-wider">
                        Top Rated
                    </span>
                </div>
            )}

            <div className="h-24 w-full rounded-t-lg bg-gradient-to-r from-primary/20 via-green-400/20 to-teal-400/20 relative"></div>
            <div className="-mt-10 mx-auto w-16 h-16 rounded-full border-2 border-surface-dark overflow-hidden relative z-10 bg-gradient-to-br from-primary/30 to-teal-400/30"></div>

            <div className="text-center px-3 pb-3 pt-1">
                <div className="flex items-center justify-center gap-1 mb-0.5">
                    <h3 className="text-white font-bold text-sm truncate">{name}</h3>
                    <span className={`material-symbols-outlined ${coach ? "text-gray-500" : "text-primary"} text-sm`}>verified</span>
                </div>
                <p className="text-primary text-xs font-bold uppercase tracking-wide mb-3 truncate">{role}</p>

                <div className="grid grid-cols-2 gap-2 mb-3 p-2 bg-white/5 rounded-lg">
                    <div>
                        <p className="text-white font-bold text-sm">{rank}</p>
                        <p className="text-[10px] text-gray-500 uppercase">Rank</p>
                    </div>
                    <div>
                        <p className="text-white font-bold text-sm">{stat.split(' ')[0]}</p>
                        <p className="text-[10px] text-gray-500 uppercase truncate">{stat.split(' ').slice(1).join(' ')}</p>
                    </div>
                </div>

                <motion.button
                    className="w-full py-2 rounded-lg bg-primary text-background-dark text-xs font-bold transition-all"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    {coach ? "View Profile" : "Scout Player"}
                </motion.button>
            </div>
        </motion.div>
    );
}

// How It Works Section
function HowItWorksSection() {
    const steps = [
        { icon: "person_add", title: "Create Profile", description: "Build your gaming CV with stats, clips, and achievements to showcase your skills." },
        { icon: "search", title: "Get Scouted", description: "Apply for teams or let organizations find you through our advanced filters." },
        { icon: "emoji_events", title: "Compete & Earn", description: "Sign contracts, join tournaments, and start your professional career." },
    ];

    return (
        <motion.section
            className="w-full bg-gradient-to-b from-[#0a0f0c] to-background-dark py-20 sm:py-24 border-y border-white/5"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
        >
            <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
                <motion.h2
                    className="text-white text-3xl md:text-4xl font-bold mb-4"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    Start Your Journey
                </motion.h2>
                <motion.p
                    className="text-gray-400 text-base sm:text-lg mb-16 max-w-2xl mx-auto"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                >
                    From rookie to pro, we provide the platform you need to succeed in the Bangladeshi esports ecosystem.
                </motion.p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {steps.map((step, index) => (
                        <motion.div
                            key={step.title}
                            className="relative flex flex-col items-center"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                        >
                            <motion.div
                                className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 border-2 border-primary/30 flex items-center justify-center mb-6"
                                whileHover={{ scale: 1.1, rotate: 5 }}
                                transition={{ type: "spring", stiffness: 300 }}
                            >
                                <span className="material-symbols-outlined text-primary text-4xl">{step.icon}</span>
                            </motion.div>
                            <h3 className="text-white text-xl sm:text-2xl font-bold mb-3">{step.title}</h3>
                            <p className="text-gray-400 leading-relaxed px-4">{step.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </motion.section>
    );
}

// CTA Section
function CTASection() {
    return (
        <motion.section
            className="w-full max-w-6xl px-4 sm:px-6 py-16 sm:py-20"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
        >
            <motion.div
                className="bg-gradient-to-r from-primary via-green-500 to-teal-400 rounded-3xl p-8 sm:p-12 md:p-16 relative overflow-hidden"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
            >
                {/* Animated decorative elements */}
                <motion.div
                    className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"
                    animate={{ scale: [1, 1.2, 1], x: [0, 20, 0], y: [0, -20, 0] }}
                    transition={{ duration: 8, repeat: Infinity }}
                />
                <motion.div
                    className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full blur-3xl"
                    animate={{ scale: [1.2, 1, 1.2], x: [0, -20, 0], y: [0, 20, 0] }}
                    transition={{ duration: 8, repeat: Infinity }}
                />

                <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 sm:gap-10">
                    <div className="text-center md:text-left md:max-w-lg">
                        <h2 className="text-background-dark text-3xl sm:text-4xl md:text-5xl font-black mb-4 leading-tight">Ready to Go Pro?</h2>
                        <p className="text-background-dark/90 text-base sm:text-lg font-medium">Join 5,000+ players in Bangladesh taking their game to the next level.</p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <Link href="/register">
                            <motion.button
                                className="bg-background-dark text-white font-bold px-8 py-4 rounded-xl hover:bg-black transition-all shadow-2xl"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                Get Astat
                            </motion.button>
                        </Link>
                        <Link href="/about">
                            <motion.button
                                className="bg-white/20 backdrop-blur-sm text-background-dark font-bold px-8 py-4 rounded-xl hover:bg-white/30 transition-all border-2 border-background-dark/20"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                Learn More
                            </motion.button>
                        </Link>
                    </div>
                </div>
            </motion.div>
        </motion.section>
    );
}
