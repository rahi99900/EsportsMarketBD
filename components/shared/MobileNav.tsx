"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

export default function MobileNav() {
    const pathname = usePathname();

    const navItems = [
        { href: "/", icon: "home", label: "Home" },
        { href: "/browse", icon: "explore", label: "Browse" },
        { href: "/messages", icon: "chat", label: "Messages" },
        { href: "/posts", icon: "article", label: "Posts" },
        { href: "/profile", icon: "person", label: "Profile" },
    ];

    return (
        <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50">
            <div className="mx-2 mb-2 bg-surface-dark/80 backdrop-blur-2xl rounded-2xl border border-white/10 shadow-2xl">
                <div className="flex items-center justify-around px-1 py-2">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href || pathname.startsWith(item.href + "/");

                        return (
                            <Link key={item.href} href={item.href} className="relative flex flex-col items-center gap-0.5 px-2 py-1">
                                <motion.div
                                    className="relative flex items-center justify-center"
                                    whileTap={{ scale: 0.85 }}
                                >
                                    {isActive && (
                                        <motion.div
                                            layoutId="activeNavIndicator"
                                            className="absolute w-11 h-11 bg-primary rounded-full"
                                            transition={{ type: "spring", stiffness: 400, damping: 30 }}
                                        />
                                    )}
                                    <span
                                        className={`material-symbols-outlined text-xl relative z-10 transition-colors ${isActive ? "text-background-dark font-bold" : "text-gray-400"
                                            }`}
                                    >
                                        {item.icon}
                                    </span>
                                </motion.div>
                                {!isActive && (
                                    <span className="text-[9px] font-medium text-gray-500">
                                        {item.label}
                                    </span>
                                )}
                            </Link>
                        );
                    })}
                </div>
            </div>
        </nav>
    );
}
