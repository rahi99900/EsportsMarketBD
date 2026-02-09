"use client";

import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import { motion } from "framer-motion";
import { useState } from "react";

export default function OnboardingPage() {
    const [currentStep, setCurrentStep] = useState(1);
    const [userType, setUserType] = useState<"player" | "team" | "coach">("player");
    const totalSteps = 5;

    const nextStep = () => {
        if (currentStep < totalSteps) setCurrentStep(currentStep + 1);
    };

    const prevStep = () => {
        if (currentStep > 1) setCurrentStep(currentStep - 1);
    };

    return (
        <div className="relative flex flex-col min-h-screen w-full bg-background-dark">
            <Header />

            <main className="flex-1 py-8 px-4 sm:px-6 max-w-4xl mx-auto w-full">
                {/* Progress Bar */}
                <div className="mb-8">
                    <div className="flex items-center justify-between mb-4">
                        <h1 className="text-white text-2xl sm:text-3xl font-bold">Complete Your Profile</h1>
                        <span className="text-gray-400 text-sm">Step {currentStep} of {totalSteps}</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                            className="h-full bg-primary"
                            initial={{ width: "20%" }}
                            animate={{ width: `${(currentStep / totalSteps) * 100}%` }}
                            transition={{ duration: 0.3 }}
                        />
                    </div>
                </div>

                {/* Step Content */}
                <motion.div
                    key={currentStep}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-2xl p-6 sm:p-8"
                >
                    {currentStep === 1 && <StepUserType userType={userType} setUserType={setUserType} />}
                    {currentStep === 2 && <StepBasicInfo userType={userType} />}
                    {currentStep === 3 && <StepProfilePictures />}
                    {currentStep === 4 && <StepGamingInfo userType={userType} />}
                    {currentStep === 5 && <StepReview userType={userType} />}
                </motion.div>

                {/* Navigation Buttons */}
                <div className="flex items-center justify-between mt-8">
                    <button
                        onClick={prevStep}
                        disabled={currentStep === 1}
                        className="px-6 py-3 bg-white/5 hover:bg-white/10 text-white rounded-xl font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Back
                    </button>
                    {currentStep < totalSteps ? (
                        <button
                            onClick={nextStep}
                            className="px-8 py-3 bg-primary hover:bg-green-400 text-background-dark rounded-xl font-bold transition-all"
                        >
                            Continue
                        </button>
                    ) : (
                        <button className="px-8 py-3 bg-primary hover:bg-green-400 text-background-dark rounded-xl font-bold transition-all">
                            Complete Profile
                        </button>
                    )}
                </div>
            </main>

            <Footer />
        </div>
    );
}

function StepUserType({ userType, setUserType }: any) {
    return (
        <div>
            <h2 className="text-white text-xl sm:text-2xl font-bold mb-4">Choose Your Profile Type</h2>
            <p className="text-gray-400 mb-8">Select the type that best describes you</p>

            <div className="grid sm:grid-cols-3 gap-4">
                <UserTypeCard
                    icon="sports_esports"
                    title="Player"
                    description="Looking for teams or opportunities"
                    active={userType === "player"}
                    onClick={() => setUserType("player")}
                />
                <UserTypeCard
                    icon="groups"
                    title="Team Leader"
                    description="Building and managing a team"
                    active={userType === "team"}
                    onClick={() => setUserType("team")}
                />
                <UserTypeCard
                    icon="psychology"
                    title="Coach"
                    description="Training and mentoring players"
                    active={userType === "coach"}
                    onClick={() => setUserType("coach")}
                />
            </div>
        </div>
    );
}

function UserTypeCard({ icon, title, description, active, onClick }: any) {
    return (
        <motion.button
            onClick={onClick}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`relative p-6 rounded-xl border-2 transition-all text-left ${active
                    ? "border-primary bg-primary/10"
                    : "border-white/20 bg-white/5 hover:border-white/40"
                }`}
        >
            <span className={`material-symbols-outlined text-4xl mb-3 block ${active ? "text-primary" : "text-gray-400"}`}>
                {icon}
            </span>
            <h3 className="text-white font-bold mb-1">{title}</h3>
            <p className="text-gray-400 text-sm">{description}</p>
            {active && (
                <div className="absolute top-3 right-3">
                    <span className="material-symbols-outlined text-primary">check_circle</span>
                </div>
            )}
        </motion.button>
    );
}

function StepBasicInfo({ userType }: any) {
    return (
        <div>
            <h2 className="text-white text-xl sm:text-2xl font-bold mb-4">Basic Information</h2>
            <p className="text-gray-400 mb-8">Tell us about yourself</p>

            <div className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                        {userType === "team" ? "Team Name" : "Full Name"} *
                    </label>
                    <input
                        type="text"
                        placeholder={userType === "team" ? "Enter team name" : "Enter your full name"}
                        className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:border-primary focus:outline-none transition-colors"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                        Username *
                    </label>
                    <input
                        type="text"
                        placeholder="Choose a unique username"
                        className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:border-primary focus:outline-none transition-colors"
                    />
                    <p className="text-xs text-gray-500 mt-1">This will be your profile URL</p>
                </div>

                {userType !== "team" && (
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                            Date of Birth *
                        </label>
                        <input
                            type="date"
                            className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white focus:border-primary focus:outline-none transition-colors"
                        />
                    </div>
                )}

                <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                            City *
                        </label>
                        <select className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white focus:border-primary focus:outline-none transition-colors">
                            <option value="">Select city</option>
                            <option value="dhaka">Dhaka</option>
                            <option value="chittagong">Chittagong</option>
                            <option value="sylhet">Sylhet</option>
                            <option value="rajshahi">Rajshahi</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                            Division *
                        </label>
                        <select className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white focus:border-primary focus:outline-none transition-colors">
                            <option value="">Select division</option>
                            <option value="dhaka">Dhaka</option>
                            <option value="chittagong">Chittagong</option>
                            <option value="sylhet">Sylhet</option>
                            <option value="rajshahi">Rajshahi</option>
                        </select>
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                        Discord Username
                    </label>
                    <input
                        type="text"
                        placeholder="username#1234"
                        className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:border-primary focus:outline-none transition-colors"
                    />
                </div>
            </div>
        </div>
    );
}

function StepProfilePictures() {
    return (
        <div>
            <h2 className="text-white text-xl sm:text-2xl font-bold mb-4">Profile Pictures</h2>
            <p className="text-gray-400 mb-8">Upload your avatar and banner</p>

            <div className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-300 mb-3">
                        Avatar *
                    </label>
                    <div className="flex items-center gap-6">
                        <div className="w-24 h-24 rounded-full bg-white/10 border-2 border-dashed border-white/30 flex items-center justify-center">
                            <span className="material-symbols-outlined text-3xl text-gray-500">person</span>
                        </div>
                        <div>
                            <button className="px-6 py-2 bg-primary hover:bg-green-400 text-background-dark rounded-lg font-medium transition-colors">
                                Upload Image
                            </button>
                            <p className="text-xs text-gray-500 mt-2">Recommended: 500x500px, Max 2MB</p>
                        </div>
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-300 mb-3">
                        Banner (Optional)
                    </label>
                    <div className="w-full h-32 rounded-xl bg-white/10 border-2 border-dashed border-white/30 flex items-center justify-center cursor-pointer hover:border-primary transition-colors">
                        <div className="text-center">
                            <span className="material-symbols-outlined text-4xl text-gray-500 block mb-2">image</span>
                            <p className="text-gray-400 text-sm">Click to upload banner</p>
                            <p className="text-xs text-gray-600 mt-1">Recommended: 1920x400px, Max 5MB</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function StepGamingInfo({ userType }: any) {
    return (
        <div>
            <h2 className="text-white text-xl sm:text-2xl font-bold mb-4">Gaming Information</h2>
            <p className="text-gray-400 mb-8">
                {userType === "team" ? "Select games your team competes in" : "Tell us about your gaming experience"}
            </p>

            <div className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                        Primary Games *
                    </label>
                    <select className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white focus:border-primary focus:outline-none transition-colors">
                        <option value="">Select game</option>
                        <option value="valorant">Valorant</option>
                        <option value="cs2">CS2</option>
                        <option value="pubg">PUBG Mobile</option>
                        <option value="freefire">Free Fire</option>
                        <option value="mlbb">Mobile Legends</option>
                    </select>
                </div>

                {userType === "player" && (
                    <>
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                                Primary Role
                            </label>
                            <select className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white focus:border-primary focus:outline-none transition-colors">
                                <option value="">Select role</option>
                                <option value="duelist">Duelist</option>
                                <option value="controller">Controller</option>
                                <option value="sentinel">Sentinel</option>
                                <option value="initiator">Initiator</option>
                            </select>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">
                                    Current Rank
                                </label>
                                <select className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white focus:border-primary focus:outline-none transition-colors">
                                    <option value="">Select rank</option>
                                    <option value="iron">Iron</option>
                                    <option value="bronze">Bronze</option>
                                    <option value="silver">Silver</option>
                                    <option value="gold">Gold</option>
                                    <option value="platinum">Platinum</option>
                                    <option value="diamond">Diamond</option>
                                    <option value="immortal">Immortal</option>
                                    <option value="radiant">Radiant</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">
                                    Years of Experience
                                </label>
                                <input
                                    type="number"
                                    placeholder="0"
                                    min="0"
                                    className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:border-primary focus:outline-none transition-colors"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                                Availability Status
                            </label>
                            <div className="grid sm:grid-cols-3 gap-3">
                                {["Available", "In Team", "Not Looking"].map((status) => (
                                    <button
                                        key={status}
                                        className="px-4 py-3 bg-white/5 hover:bg-white/10 border border-white/20 hover:border-primary rounded-xl text-white text-sm transition-all"
                                    >
                                        {status}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </>
                )}

                <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                        Bio
                    </label>
                    <textarea
                        rows={5}
                        placeholder={userType === "team" ? "Describe your team..." : "Tell others about yourself..."}
                        className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:border-primary focus:outline-none transition-colors resize-none"
                    ></textarea>
                    <p className="text-xs text-gray-500 mt-1">0 / 500 characters</p>
                </div>
            </div>
        </div>
    );
}

function StepReview({ userType }: any) {
    return (
        <div>
            <h2 className="text-white text-xl sm:text-2xl font-bold mb-4">Review & Finish</h2>
            <p className="text-gray-400 mb-8">Check your information before completing</p>

            <div className="space-y-6">
                <div className="p-6 bg-white/5 rounded-xl border border-white/20">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center">
                            <span className="material-symbols-outlined text-2xl text-gray-500">person</span>
                        </div>
                        <div>
                            <h3 className="text-white font-bold text-lg">John Doe</h3>
                            <p className="text-gray-400">@johndoe</p>
                        </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4 text-sm">
                        <div>
                            <p className="text-gray-500">Location</p>
                            <p className="text-white">Dhaka, Bangladesh</p>
                        </div>
                        <div>
                            <p className="text-gray-500">Primary Game</p>
                            <p className="text-white">Valorant</p>
                        </div>
                        {userType === "player" && (
                            <>
                                <div>
                                    <p className="text-gray-500">Role</p>
                                    <p className="text-white">Duelist</p>
                                </div>
                                <div>
                                    <p className="text-gray-500">Rank</p>
                                    <p className="text-white">Diamond</p>
                                </div>
                            </>
                        )}
                    </div>
                </div>

                <div className="p-4 bg-primary/10 border border-primary/30 rounded-xl">
                    <div className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-primary">info</span>
                        <div>
                            <p className="text-white text-sm font-medium mb-1">Profile Completion</p>
                            <p className="text-gray-400 text-sm">
                                Your profile is 85% complete. You can add tournament history, upload gameplay videos, and more from your profile page.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <input
                        type="checkbox"
                        id="terms"
                        className="w-4 h-4 rounded border-white/20 bg-white/5 text-primary focus:ring-primary"
                    />
                    <label htmlFor="terms" className="text-sm text-gray-300">
                        I agree to the <a href="/terms" className="text-primary hover:underline">Terms of Service</a> and <a href="/privacy" className="text-primary hover:underline">Privacy Policy</a>
                    </label>
                </div>
            </div>
        </div>
    );
}
