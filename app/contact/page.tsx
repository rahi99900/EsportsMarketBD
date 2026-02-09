import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";

export default function ContactPage() {
    return (
        <div className="relative flex flex-col min-h-screen w-full">
            <Header />

            <main className="flex-1 py-16 px-4">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-12">
                        <h1 className="text-white text-5xl font-black mb-4">Get in Touch</h1>
                        <p className="text-gray-400 text-lg">
                            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-12">
                        {/* Contact Form */}
                        <div className="bg-surface-glass backdrop-blur-xl border border-white/10 rounded-2xl p-8">
                            <h2 className="text-white text-2xl font-bold mb-6">Send us a Message</h2>
                            <form className="space-y-5">
                                <div>
                                    <label className="text-white text-sm font-medium mb-2 block">Your Name</label>
                                    <input
                                        type="text"
                                        placeholder="John Doe"
                                        className="w-full bg-background-dark border border-border text-white rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                                    />
                                </div>

                                <div>
                                    <label className="text-white text-sm font-medium mb-2 block">Email Address</label>
                                    <input
                                        type="email"
                                        placeholder="you@example.com"
                                        className="w-full bg-background-dark border border-border text-white rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                                    />
                                </div>

                                <div>
                                    <label className="text-white text-sm font-medium mb-2 block">Subject</label>
                                    <input
                                        type="text"
                                        placeholder="How can we help?"
                                        className="w-full bg-background-dark border border-border text-white rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                                    />
                                </div>

                                <div>
                                    <label className="text-white text-sm font-medium mb-2 block">Message</label>
                                    <textarea
                                        rows={6}
                                        placeholder="Tell us what's on your mind..."
                                        className="w-full bg-background-dark border border-border text-white rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors resize-none"
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-primary text-background-dark font-bold py-3 rounded-lg hover:bg-opacity-90 transition-all transform hover:-translate-y-0.5"
                                >
                                    Send Message
                                </button>
                            </form>
                        </div>

                        {/* Contact Info */}
                        <div className="space-y-8">
                            <div className="bg-surface-dark border border-white/10 rounded-xl p-6">
                                <div className="flex items-start gap-4">
                                    <div className="min-w-[48px] w-12 h-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
                                        <span className="material-symbols-outlined text-primary text-2xl">mail</span>
                                    </div>
                                    <div>
                                        <h3 className="text-white font-bold text-lg mb-2">Email Us</h3>
                                        <p className="text-gray-400 mb-1">For general inquiries</p>
                                        <a href="mailto:support@esportsmarketbd.com" className="text-primary hover:underline">
                                            support@esportsmarketbd.com
                                        </a>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-surface-dark border border-white/10 rounded-xl p-6">
                                <div className="flex items-start gap-4">
                                    <div className="min-w-[48px] w-12 h-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
                                        <span className="material-symbols-outlined text-primary text-2xl">forum</span>
                                    </div>
                                    <div>
                                        <h3 className="text-white font-bold text-lg mb-2">Discord Community</h3>
                                        <p className="text-gray-400 mb-1">Join our community</p>
                                        <a href="#" className="text-primary hover:underline">
                                            discord.gg/esportsmarketbd
                                        </a>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-surface-dark border border-white/10 rounded-xl p-6">
                                <div className="flex items-start gap-4">
                                    <div className="min-w-[48px] w-12 h-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
                                        <span className="material-symbols-outlined text-primary text-2xl">schedule</span>
                                    </div>
                                    <div>
                                        <h3 className="text-white font-bold text-lg mb-2">Support Hours</h3>
                                        <p className="text-gray-400">Monday - Friday: 9:00 AM - 6:00 PM (BST)</p>
                                        <p className="text-gray-400">Saturday: 10:00 AM - 4:00 PM (BST)</p>
                                        <p className="text-gray-400">Sunday: Closed</p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-surface-dark border border-white/10 rounded-xl p-6">
                                <h3 className="text-white font-bold text-lg mb-4">Follow Us</h3>
                                <div className="flex gap-4">
                                    <a href="#" className="w-10 h-10 rounded-full bg-primary/10 hover:bg-primary/20 border border-primary/20 flex items-center justify-center transition-colors">
                                        <span className="text-primary text-sm font-bold">FB</span>
                                    </a>
                                    <a href="#" className="w-10 h-10 rounded-full bg-primary/ 10 hover:bg-primary/20 border border-primary/20 flex items-center justify-center transition-colors">
                                        <span className="text-primary text-sm font-bold">IG</span>
                                    </a>
                                    <a href="#" className="w-10 h-10 rounded-full bg-primary/10 hover:bg-primary/20 border border-primary/20 flex items-center justify-center transition-colors">
                                        <span className="text-primary text-sm font-bold">TW</span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
