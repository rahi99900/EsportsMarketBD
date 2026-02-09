"use client";

import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import { motion } from "framer-motion";
import { useState } from "react";

export default function SettingsPage() {
    const [notifications, setNotifications] = useState({
        email: true,
        push: true,
        messages: true,
        opportunities: false,
    });

    return (
        <div className="relative flex flex-col min-h-screen w-full bg-background-dark">
            <Header />

            <main className="flex-1 py-6 px-4 sm:px-6 max-w-5xl mx-auto w-full">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <div className="flex items-center gap-4 mb-6">
                        <button
                            onClick={() => window.history.back()}
                            className="text-gray-400 hover:text-white transition-colors"
                        >
                            <span className="material-symbols-outlined text-3xl">arrow_back</span>
                        </button>
                        <div>
                            <h1 className="text-white text-3xl sm:text-4xl font-bold">Settings</h1>
                        </div>
                    </div>
                    <p className="text-gray-400 mb-8">Manage your account and preferences</p>

                    {/* Settings Sections */}
                    <div className="space-y-6">
                        {/* Profile Settings */}
                        <SettingsSection title="Profile Settings" icon="person">
                            <SettingRow label="Username" value="@crimson_bd" action="Edit" />
                            <SettingRow label="Email" value="crimson@example.com" action="Edit" />
                            <SettingRow label="Phone" value="+880 1XXX XXXXXX" action="Edit" />
                            <SettingRow label="Location" value="Dhaka, Bangladesh" action="Edit" />
                        </SettingsSection>

                        {/* Account Settings */}
                        <SettingsSection title="Account Settings" icon="settings">
                            <SettingRow label="Password" value="••••••••" action="Change" />
                            <SettingRow label="Two-Factor Authentication" value="Disabled" action="Enable" />
                            <SettingRow label="Account Type" value="Player" action="Change" />
                        </SettingsSection>

                        {/* Notification Settings */}
                        <SettingsSection title="Notifications" icon="notifications">
                            <div className="space-y-4">
                                <ToggleSetting
                                    label="Email Notifications"
                                    description="Receive updates via email"
                                    checked={notifications.email}
                                    onChange={(checked: boolean) => setNotifications({ ...notifications, email: checked })}
                                />
                                <ToggleSetting
                                    label="Push Notifications"
                                    description="Receive browser notifications"
                                    checked={notifications.push}
                                    onChange={(checked: boolean) => setNotifications({ ...notifications, push: checked })}
                                />
                                <ToggleSetting
                                    label="Message Alerts"
                                    description="Get notified for new messages"
                                    checked={notifications.messages}
                                    onChange={(checked: boolean) => setNotifications({ ...notifications, messages: checked })}
                                />
                                <ToggleSetting
                                    label="Opportunity Alerts"
                                    description="Notify me about new opportunities"
                                    checked={notifications.opportunities}
                                    onChange={(checked: boolean) => setNotifications({ ...notifications, opportunities: checked })}
                                />
                            </div>
                        </SettingsSection>

                        {/* Privacy Settings */}
                        <SettingsSection title="Privacy & Safety" icon="lock">
                            <SettingRow label="Profile Visibility" value="Public" action="Change" />
                            <SettingRow label="Show Online Status" value="Enabled" action="Disable" />
                            <SettingRow label="Blocked Users" value="0 users" action="Manage" />
                        </SettingsSection>

                        {/* Danger Zone */}
                        <motion.div
                            className="bg-red-500/10 border-2 border-red-500/30 rounded-2xl p-6"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                        >
                            <div className="flex items-center gap-3 mb-4">
                                <span className="material-symbols-outlined text-red-400 text-2xl">warning</span>
                                <h3 className="text-white font-bold text-lg">Danger Zone</h3>
                            </div>
                            <div className="space-y-3">
                                <button className="w-full sm:w-auto bg-red-500/20 hover:bg-red-500/30 border border-red-500/50 text-red-400 font-bold px-6 py-3 rounded-xl transition-all">
                                    Deactivate Account
                                </button>
                                <button className="w-full sm:w-auto bg-red-500/20 hover:bg-red-500/30 border border-red-500/50 text-red-400 font-bold px-6 py-3 rounded-xl transition-all ml-0 sm:ml-3">
                                    Delete Account
                                </button>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </main>

            <Footer />
        </div>
    );
}

function SettingsSection({ title, icon, children }: any) {
    return (
        <motion.div
            className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-2xl overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
        >
            <div className="p-6 border-b border-white/10">
                <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary text-2xl">{icon}</span>
                    <h2 className="text-white text-xl font-bold">{title}</h2>
                </div>
            </div>
            <div className="p-6">
                {children}
            </div>
        </motion.div>
    );
}

function SettingRow({ label, value, action }: any) {
    return (
        <div className="flex items-center justify-between py-4 border-b border-white/5 last:border-b-0">
            <div>
                <p className="text-white font-medium">{label}</p>
                <p className="text-gray-400 text-sm mt-1">{value}</p>
            </div>
            <motion.button
                className="text-primary font-bold text-sm hover:underline"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
            >
                {action}
            </motion.button>
        </div>
    );
}

function ToggleSetting({ label, description, checked, onChange }: any) {
    return (
        <div className="flex items-center justify-between py-2">
            <div className="flex-1">
                <p className="text-white font-medium">{label}</p>
                <p className="text-gray-400 text-sm mt-1">{description}</p>
            </div>
            <button
                onClick={() => onChange(!checked)}
                className={`relative w-12 h-6 rounded-full transition-colors ${checked ? "bg-primary" : "bg-gray-600"
                    }`}
            >
                <motion.div
                    className="absolute top-1 w-4 h-4 bg-white rounded-full"
                    animate={{ left: checked ? "28px" : "4px" }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
            </button>
        </div>
    );
}
