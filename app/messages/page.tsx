"use client";

import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function MessagesPage() {
    const [selectedChat, setSelectedChat] = useState<number | null>(null);
    const [searchQuery, setSearchQuery] = useState("");

    const chats = [
        { id: 0, name: "Phantom Esports", lastMessage: "When can you join for practice?", time: "2m ago", unread: 2, avatar: "PHN", online: true },
        { id: 1, name: "ShadowSlayer", lastMessage: "Thanks for the opportunity!", time: "1h ago", unread: 0, avatar: "SS", online: true },
        { id: 2, name: "Vortex Gaming", lastMessage: "We'd like to discuss the contract", time: "3h ago", unread: 1, avatar: "VTX", online: false },
        { id: 3, name: "Nova", lastMessage: "Great match yesterday!", time: "1d ago", unread: 0, avatar: "NV", online: false },
        { id: 4, name: "Thunder Squad", lastMessage: "Practice session at 8 PM", time: "2d ago", unread: 0, avatar: "TS", online: false },
        { id: 5, name: "Coach Mike", lastMessage: "Let's review the VODs", time: "3d ago", unread: 0, avatar: "CM", online: true },
    ];

    const messages = selectedChat !== null ? [
        { id: 1, sender: "them", text: "Hey! We saw your profile and we're interested", time: "10:30 AM" },
        { id: 2, sender: "me", text: "Thanks! I'd love to hear more about the team", time: "10:32 AM" },
        { id: 3, sender: "them", text: "We're looking for a Duelist main for our Valorant roster", time: "10:33 AM" },
        { id: 4, sender: "them", text: "When can you join for practice?", time: "10:35 AM" },
    ] : [];

    const filteredChats = chats.filter(chat =>
        chat.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="relative flex flex-col min-h-screen w-full bg-background-dark">
            <Header />

            <main className="flex-1 py-6 px-4 sm:px-6 max-w-7xl mx-auto w-full">
                <div className="mb-6">
                    <h1 className="text-white text-3xl sm:text-4xl font-bold mb-2">Messages</h1>
                    <p className="text-gray-400">Chat with teams, players, and coaches</p>
                </div>

                {/* Mobile: Show either list or chat */}
                <div className="md:hidden">
                    <AnimatePresence mode="wait">
                        {selectedChat === null ? (
                            <motion.div
                                key="chatlist"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-2xl overflow-hidden"
                            >
                                <div className="p-4 border-b border-white/10">
                                    <div className="relative">
                                        <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-gray-400 text-xl">
                                            search
                                        </span>
                                        <input
                                            type="text"
                                            placeholder="Search messages..."
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                            className="w-full bg-background-dark border border-border rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                                        />
                                    </div>
                                </div>

                                <div className="overflow-y-auto" style={{ height: 'calc(100vh - 280px)' }}>
                                    {filteredChats.map((chat) => (
                                        <motion.div
                                            key={chat.id}
                                            onClick={() => setSelectedChat(chat.id)}
                                            className="p-4 border-b border-white/5 cursor-pointer hover:bg-white/5 active:bg-white/10 transition-all"
                                            whileTap={{ scale: 0.98 }}
                                        >
                                            <div className="flex items-center gap-3">
                                                <div className="relative">
                                                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/30 to-teal-400/30 flex items-center justify-center font-bold text-white text-sm">
                                                        {chat.avatar}
                                                    </div>
                                                    {chat.online && (
                                                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 rounded-full border-2 border-surface-dark"></div>
                                                    )}
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex items-center justify-between mb-1">
                                                        <h4 className="text-white font-bold text-sm truncate">{chat.name}</h4>
                                                        <span className="text-xs text-gray-500 flex-shrink-0 ml-2">{chat.time}</span>
                                                    </div>
                                                    <p className="text-sm text-gray-400 truncate">{chat.lastMessage}</p>
                                                </div>
                                                {chat.unread > 0 && (
                                                    <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                                                        <span className="text-xs font-bold text-background-dark">{chat.unread}</span>
                                                    </div>
                                                )}
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="chatwindow"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-2xl flex flex-col h-[calc(100vh-220px)]"
                            >
                                {/* Chat Header */}
                                <div className="p-4 border-b border-white/10 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <button
                                            onClick={() => setSelectedChat(null)}
                                            className="text-gray-400 hover:text-white"
                                        >
                                            <span className="material-symbols-outlined">arrow_back</span>
                                        </button>
                                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/30 to-teal-400/30 flex items-center justify-center font-bold text-white text-sm">
                                            {chats[selectedChat].avatar}
                                        </div>
                                        <div>
                                            <h3 className="text-white font-bold">{chats[selectedChat].name}</h3>
                                            <p className="text-xs text-gray-400">
                                                {chats[selectedChat].online ? "Online" : "Offline"}
                                            </p>
                                        </div>
                                    </div>
                                    <button className="text-gray-400 hover:text-white">
                                        <span className="material-symbols-outlined">more_vert</span>
                                    </button>
                                </div>

                                {/* Messages */}
                                <div className="flex-1 p-4 overflow-y-auto space-y-4">
                                    {messages.map((message) => (
                                        <motion.div
                                            key={message.id}
                                            className={`flex ${message.sender === "me" ? "justify-end" : "justify-start"}`}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                        >
                                            <div className={`max-w-[80%]`}>
                                                <div
                                                    className={`rounded-2xl px-4 py-3 ${message.sender === "me"
                                                        ? "bg-primary text-background-dark"
                                                        : "bg-white/5 text-white"
                                                        }`}
                                                >
                                                    <p className="text-sm">{message.text}</p>
                                                </div>
                                                <p className={`text-xs text-gray-500 mt-1 ${message.sender === "me" ? "text-right" : "text-left"}`}>
                                                    {message.time}
                                                </p>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>

                                {/* Input */}
                                <div className="p-4 border-t border-white/10">
                                    <div className="flex gap-2">
                                        <input
                                            type="text"
                                            placeholder="Type a message..."
                                            className="flex-1 bg-background-dark border border-border rounded-xl px-4 py-3 text-sm text-white focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                                        />
                                        <motion.button
                                            className="bg-primary text-background-dark p-3 rounded-xl"
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                        >
                                            <span className="material-symbols-outlined">send</span>
                                        </motion.button>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Desktop: Show both list and chat */}
                <div className="hidden md:grid grid-cols-3 gap-6" style={{ height: 'calc(100vh - 200px)' }}>
                    {/* Chat List */}
                    <div className="col-span-1 bg-surface-glass backdrop-blur-xl border border-white/20 rounded-2xl overflow-hidden flex flex-col">
                        <div className="p-4 border-b border-white/10">
                            <div className="relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-gray-400 text-xl">
                                    search
                                </span>
                                <input
                                    type="text"
                                    placeholder="Search messages..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full bg-background-dark border border-border rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                                />
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto">
                            {filteredChats.map((chat) => (
                                <motion.div
                                    key={chat.id}
                                    onClick={() => setSelectedChat(chat.id)}
                                    className={`p-5 border-b border-white/5 cursor-pointer transition-all ${selectedChat === chat.id ? "bg-primary/10" : "hover:bg-white/5"
                                        }`}
                                    whileHover={{ x: 4 }}
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="relative">
                                            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary/30 to-teal-400/30 flex items-center justify-center font-bold text-white text-base">
                                                {chat.avatar}
                                            </div>
                                            {chat.online && (
                                                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 rounded-full border-2 border-surface-dark"></div>
                                            )}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center justify-between mb-1">
                                                <h4 className="text-white font-bold text-base truncate">{chat.name}</h4>
                                                <span className="text-xs text-gray-500">{chat.time}</span>
                                            </div>
                                            <p className="text-sm text-gray-400 truncate">{chat.lastMessage}</p>
                                        </div>
                                        {chat.unread > 0 && (
                                            <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                                                <span className="text-xs font-bold text-background-dark">{chat.unread}</span>
                                            </div>
                                        )}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Chat Window */}
                    <div className="col-span-2 bg-surface-glass backdrop-blur-xl border border-white/20 rounded-2xl flex flex-col">
                        {selectedChat !== null ? (
                            <>
                                {/* Chat Header */}
                                <div className="p-4 border-b border-white/10 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/30 to-teal-400/30 flex items-center justify-center font-bold text-white text-sm">
                                            {chats[selectedChat].avatar}
                                        </div>
                                        <div>
                                            <h3 className="text-white font-bold">{chats[selectedChat].name}</h3>
                                            <p className="text-xs text-gray-400">
                                                {chats[selectedChat].online ? "Online" : "Offline"}
                                            </p>
                                        </div>
                                    </div>
                                    <button className="text-gray-400 hover:text-white">
                                        <span className="material-symbols-outlined">more_vert</span>
                                    </button>
                                </div>

                                {/* Messages */}
                                <div className="flex-1 p-4 overflow-y-auto space-y-4">
                                    {messages.map((message) => (
                                        <motion.div
                                            key={message.id}
                                            className={`flex ${message.sender === "me" ? "justify-end" : "justify-start"}`}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                        >
                                            <div className={`max-w-[70%]`}>
                                                <div
                                                    className={`rounded-2xl px-4 py-3 ${message.sender === "me"
                                                        ? "bg-primary text-background-dark"
                                                        : "bg-white/5 text-white"
                                                        }`}
                                                >
                                                    <p className="text-sm">{message.text}</p>
                                                </div>
                                                <p className={`text-xs text-gray-500 mt-1 ${message.sender === "me" ? "text-right" : "text-left"}`}>
                                                    {message.time}
                                                </p>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>

                                {/* Input */}
                                <div className="p-4 border-t border-white/10">
                                    <div className="flex gap-3">
                                        <input
                                            type="text"
                                            placeholder="Type a message..."
                                            className="flex-1 bg-background-dark border border-border rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                                        />
                                        <motion.button
                                            className="bg-primary text-background-dark p-3 rounded-xl"
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.98 }}
                                        >
                                            <span className="material-symbols-outlined">send</span>
                                        </motion.button>
                                    </div>
                                </div>
                            </>
                        ) : (
                            <div className="flex-1 flex items-center justify-center text-gray-400">
                                <div className="text-center">
                                    <span className="material-symbols-outlined text-6xl mb-4 block">chat</span>
                                    <p>Select a chat to start messaging</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
