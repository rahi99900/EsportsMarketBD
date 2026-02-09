import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";

export default function AboutPage() {
    return (
        <div className="relative flex flex-col min-h-screen w-full">
            <Header />

            <main className="flex-1 py-16 px-4">
                {/* Hero Section */}
                <section className="max-w-4xl mx-auto text-center mb-20">
                    <h1 className="text-white text-5xl md:text-6xl font-black mb-6">
                        About <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-teal-400">Esports Market BD</span>
                    </h1>
                    <p className="text-gray-300 text-xl leading-relaxed">
                        Bangladesh's first dedicated platform connecting esports players, teams, and coaches to build the future of competitive gaming.
                    </p>
                </section>

                {/* Mission Section */}
                <section className="max-w-5xl mx-auto mb-20">
                    <div className="bg-surface-glass backdrop-blur-xl border border-white/10 rounded-2xl p-8 md:p-12">
                        <h2 className="text-white text-3xl font-bold mb-6 flex items-center gap-3">
                            <span className="material-symbols-outlined text-primary text-4xl">flag</span>
                            Our Mission
                        </h2>
                        <p className="text-gray-300 text-lg leading-relaxed mb-4">
                            Esports Market BD was created to solve a fundamental problem in the Bangladesh esports scene: the lack of a centralized, trustworthy platform for talent discovery and team formation.
                        </p>
                        <p className="text-gray-300 text-lg leading-relaxed">
                            We believe every talented gamer deserves a fair chance to compete professionally. Our platform provides the infrastructure needed to turn gaming passion into a sustainable career.
                        </p>
                    </div>
                </section>

                {/* Why Choose Us */}
                <section className="max-w-6xl mx-auto mb-20">
                    <h2 className="text-white text-4xl font-bold mb-12 text-center">Why Esports Market BD?</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="bg-surface-dark border border-white/10 rounded-xl p-8 hover:border-primary/50 transition-all">
                            <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6">
                                <span className="material-symbols-outlined text-primary text-3xl">verified_user</span>
                            </div>
                            <h3 className="text-white text-xl font-bold mb-3">Trust & Safety</h3>
                            <p className="text-gray-400 leading-relaxed">
                                Verified profiles, digital contracts, and review systems ensure every interaction is safe and professional.
                            </p>
                        </div>

                        <div className="bg-surface-dark border border-white/10 rounded-xl p-8 hover:border-primary/50 transition-all">
                            <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6">
                                <span className="material-symbols-outlined text-primary text-3xl">insights</span>
                            </div>
                            <h3 className="text-white text-xl font-bold mb-3">Data-Driven Insights</h3>
                            <p className="text-gray-400 leading-relaxed">
                                Market analytics help you understand trends, demand, and opportunities in the BD esports ecosystem.
                            </p>
                        </div>

                        <div className="bg-surface-dark border border-white/10 rounded-xl p-8 hover:border-primary/50 transition-all">
                            <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6">
                                <span className="material-symbols-outlined text-primary text-3xl">handshake</span>
                            </div>
                            <h3 className="text-white text-xl font-bold mb-3">Professional Contracts</h3>
                            <p className="text-gray-400 leading-relaxed">
                                Formalize agreements with digital contracts that protect both players and teams.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Stats Section */}
                <section className="max-w-5xl mx-auto mb-20">
                    <div className="bg-gradient-to-r from-primary to-green-600 rounded-2xl p-12 text-center">
                        <h2 className="text-background-dark text-3xl font-black mb-8">Our Impact</h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                            <div>
                                <p className="text-background-dark text-5xl font-black mb-2">5K+</p>
                                <p className="text-background-dark/80 font-bold">Active Players</p>
                            </div>
                            <div>
                                <p className="text-background-dark text-5xl font-black mb-2">200+</p>
                                <p className="text-background-dark/80 font-bold">Teams</p>
                            </div>
                            <div>
                                <p className="text-background-dark text-5xl font-black mb-2">500+</p>
                                <p className="text-background-dark/80 font-bold">Contracts Signed</p>
                            </div>
                            <div>
                                <p className="text-background-dark text-5xl font-black mb-2">৳1M+</p>
                                <p className="text-background-dark/80 font-bold">Prize Pool</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Values */}
                <section className="max-w-4xl mx-auto mb-20">
                    <h2 className="text-white text-4xl font-bold mb-12 text-center">Our Values</h2>
                    <div className="space-y-6">
                        <div className="flex items-start gap-4">
                            <div className="min-w-[48px] w-12 h-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
                                <span className="material-symbols-outlined text-primary text-xl">shield</span>
                            </div>
                            <div>
                                <h3 className="text-white text-xl font-bold mb-2">Transparency</h3>
                                <p className="text-gray-400">Open communication, clear terms, and honest feedback systems.</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="min-w-[48px] w-12 h-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
                                <span className="material-symbols-outlined text-primary text-xl">diversity_3</span>
                            </div>
                            <div>
                                <h3 className="text-white text-xl font-bold mb-2">Inclusivity</h3>
                                <p className="text-gray-400">Welcoming players of all backgrounds, skill levels, and locations.</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="min-w-[48px] w-12 h-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
                                <span className="material-symbols-outlined text-primary text-xl">trending_up</span>
                            </div>
                            <div>
                                <h3 className="text-white text-xl font-bold mb-2">Growth</h3>
                                <p className="text-gray-400">Continuously improving our platform based on community feedback.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="max-w-3xl mx-auto text-center">
                    <div className="bg-surface-glass backdrop-blur-xl border border-white/10 rounded-2xl p-12">
                        <h2 className="text-white text-3xl font-bold mb-4">Ready to Join Us?</h2>
                        <p className="text-gray-400 text-lg mb-8">
                            Be part of the movement building Bangladesh's esports future.
                        </p>
                        <a href="/register">
                            <button className="bg-primary text-background-dark font-bold px-8 py-4 rounded-lg hover:bg-opacity-90 transition-all transform hover:-translate-y-0.5">
                                Create Your Account
                            </button>
                        </a>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
