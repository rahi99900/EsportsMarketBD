"use client";

import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import { motion } from "framer-motion";
import { useState } from "react";

export default function CreateContractPage() {
    const [currentStep, setCurrentStep] = useState(1);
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
                        <h1 className="text-white text-2xl sm:text-3xl font-bold">Create Contract</h1>
                        <span className="text-gray-400 text-sm">Step {currentStep} of {totalSteps}</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                            className="h-full bg-primary"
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
                    className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-2xl p-6 sm:p-8"
                >
                    {currentStep === 1 && <ContractTypeStep />}
                    {currentStep === 2 && <PartiesStep />}
                    {currentStep === 3 && <TermsStep />}
                    {currentStep === 4 && <ReviewStep />}
                    {currentStep === 5 && <ConfirmationStep />}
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
                            Send Contract
                        </button>
                    )}
                </div>
            </main>

            <Footer />
        </div>
    );
}

function ContractTypeStep() {
    return (
        <div>
            <h2 className="text-white text-xl sm:text-2xl font-bold mb-4">Contract Type</h2>
            <p className="text-gray-400 mb-8">Select the type of contract you want to create</p>

            <div className="grid sm:grid-cols-3 gap-4">
                <ContractTypeCard
                    icon="handshake"
                    title="Player-Team Contract"
                    description="Formal agreement between player and team"
                    active
                />
                <ContractTypeCard
                    icon="psychology"
                    title="Coach-Team Contract"
                    description="Agreement for coaching services"
                />
                <ContractTypeCard
                    icon="schedule"
                    title="Trial Period"
                    description="Temporary trial agreement"
                />
            </div>
        </div>
    );
}

function ContractTypeCard({ icon, title, description, active = false }: any) {
    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            className={`p-6 rounded-xl border-2 transition-all text-left ${active
                ? "border-primary bg-primary/10"
                : "border-white/20 bg-white/5 hover:border-white/40"
                }`}
        >
            <span className={`material-symbols-outlined text-3xl mb-3 block ${active ? "text-primary" : "text-gray-400"}`}>
                {icon}
            </span>
            <h3 className="text-white font-bold mb-1">{title}</h3>
            <p className="text-gray-400 text-sm">{description}</p>
        </motion.button>
    );
}

function PartiesStep() {
    return (
        <div>
            <h2 className="text-white text-xl sm:text-2xl font-bold mb-4">Contract Parties</h2>
            <p className="text-gray-400 mb-8">Specify who this contract is between</p>

            <div className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Party 1 (Your Team)</label>
                    <div className="p-4 bg-white/5 border border-white/20 rounded-xl flex items-center gap-3">
                        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/30 to-teal-400/30"></div>
                        <div>
                            <p className="text-white font-bold">Phantom Esports</p>
                            <p className="text-gray-400 text-sm">Team Leader</p>
                        </div>
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Party 2 (Player) *</label>
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Search for player by username..."
                            className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:border-primary focus:outline-none transition-colors"
                        />
                        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                            search
                        </span>
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Role/Position *</label>
                    <input
                        type="text"
                        placeholder="e.g., Duelist, Controller"
                        className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:border-primary focus:outline-none transition-colors"
                    />
                </div>
            </div>
        </div>
    );
}

function TermsStep() {
    return (
        <div>
            <h2 className="text-white text-xl sm:text-2xl font-bold mb-4">Contract Terms</h2>
            <p className="text-gray-400 mb-8">Define the terms and duration of the contract</p>

            <div className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Start Date *</label>
                        <input
                            type="date"
                            className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white focus:border-primary focus:outline-none transition-colors"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">End Date *</label>
                        <input
                            type="date"
                            className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white focus:border-primary focus:outline-none transition-colors"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Or Select Duration</label>
                    <select className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white focus:border-primary focus:outline-none transition-colors">
                        <option value="">Custom (use dates above)</option>
                        <option value="1">1 month</option>
                        <option value="3">3 months</option>
                        <option value="6">6 months</option>
                        <option value="12">1 year</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Responsibilities & Terms</label>
                    <textarea
                        rows={6}
                        placeholder="List the terms, responsibilities, and conditions of this contract..."
                        className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:border-primary focus:outline-none transition-colors resize-none"
                    ></textarea>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Termination Clause</label>
                    <textarea
                        rows={3}
                        placeholder="Conditions under which this contract can be terminated..."
                        defaultValue="Either party may terminate this contract with 30 days written notice."
                        className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:border-primary focus:outline-none transition-colors resize-none"
                    ></textarea>
                </div>
            </div>
        </div>
    );
}

function ReviewStep() {
    return (
        <div>
            <h2 className="text-white text-xl sm:text-2xl font-bold mb-4">Review Contract</h2>
            <p className="text-gray-400 mb-8">Review the contract details before sending for signature</p>

            <div className="space-y-6">
                <div className="p-6 bg-white/5 rounded-xl border border-white/20">
                    <h3 className="text-white font-bold mb-4">Contract Details</h3>
                    <div className="grid sm:grid-cols-2 gap-4 text-sm">
                        <div>
                            <p className="text-gray-500">Contract Type</p>
                            <p className="text-white font-medium">Player-Team Contract</p>
                        </div>
                        <div>
                            <p className="text-gray-500">Role</p>
                            <p className="text-white font-medium">Duelist</p>
                        </div>
                        <div>
                            <p className="text-gray-500">Start Date</p>
                            <p className="text-white font-medium">March 1, 2024</p>
                        </div>
                        <div>
                            <p className="text-gray-500">End Date</p>
                            <p className="text-white font-medium">September 1, 2024</p>
                        </div>
                    </div>
                </div>

                <div className="p-6 bg-white/5 rounded-xl border border-white/20">
                    <h3 className="text-white font-bold mb-4">Parties</h3>
                    <div className="space-y-3">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/30 to-teal-400/30"></div>
                            <div>
                                <p className="text-white font-medium">Phantom Esports</p>
                                <p className="text-gray-400 text-sm">Party 1 - Team</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500/30 to-purple-500/30"></div>
                            <div>
                                <p className="text-white font-medium">Crimson Warrior</p>
                                <p className="text-gray-400 text-sm">Party 2 - Player</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="p-4 bg-primary/10 border border-primary/30 rounded-xl">
                    <div className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-primary">info</span>
                        <div>
                            <p className="text-white text-sm font-medium mb-1">Digital Signature Required</p>
                            <p className="text-gray-400 text-sm">
                                Once you send this contract, the other party will need to review and digitally sign it for it to become active.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function ConfirmationStep() {
    return (
        <div className="text-center py-8">
            <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-6">
                <span className="material-symbols-outlined text-primary text-4xl">check_circle</span>
            </div>
            <h2 className="text-white text-2xl font-bold mb-2">Contract Created!</h2>
            <p className="text-gray-400 mb-8">The contract has been sent to Crimson Warrior for review and signature.</p>

            <div className="space-y-3">
                <button className="w-full py-3 bg-primary hover:bg-green-400 text-background-dark font-bold rounded-xl transition-colors">
                    View Contract
                </button>
                <button className="w-full py-3 bg-white/5 hover:bg-white/10 text-white font-medium rounded-xl transition-colors">
                    Go to Contracts
                </button>
            </div>
        </div>
    );
}
