import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import Link from "next/link";

export default function RegisterPage() {
    return (
        <div className="relative flex flex-col min-h-screen w-full">
            <Header />

            <main className="flex-1 flex items-center justify-center py-12 px-4">
                <div className="w-full max-w-6xl grid md:grid-cols-5 gap-8 items-center">
                    {/* Left Side - Branding */}
                    <div className="md:col-span-2 hidden md:block">
                        <div className="flex items-center gap-3 mb-8">
                            <div className="size-12 text-primary">
                                <svg className="w-full h-full" fill="none" viewBox="0 0 48 48">
                                    <path d="M24 45.8096C19.6865 45.8096 15.4698 44.5305 11.8832 42.134C8.29667 39.7376 5.50128 36.3314 3.85056 32.3462C2.19985 28.361 1.76794 23.9758 2.60947 19.7452C3.451 15.5145 5.52816 11.6284 8.57829 8.5783C11.6284 5.52817 15.5145 3.45101 19.7452 2.60948C23.9758 1.76795 28.361 2.19986 32.3462 3.85057C36.3314 5.50129 39.7376 8.29668 42.134 11.8833C44.5305 15.4698 45.8096 19.6865 45.8096 24L24 24L24 45.8096Z" fill="currentColor" />
                                </svg>
                            </div>
                            <h2 className="text-white text-2xl font-bold">Esports Market BD</h2>
                        </div>
                        <h3 className="text-white text-3xl font-bold mb-4">Join the Future of BD Esports</h3>
                        <p className="text-gray-400 mb-8">
                            Connect with teams, showcase your skills, and take your esports career to the next level.
                        </p>
                        <div className="grid grid-cols-3 gap-4 text-center">
                            <div>
                                <p className="text-2xl font-bold text-primary">5K+</p>
                                <p className="text-xs text-gray-500">Active Players</p>
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-primary">200+</p>
                                <p className="text-xs text-gray-500">Teams</p>
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-primary">৳1M+</p>
                                <p className="text-xs text-gray-500">Prize Pool</p>
                            </div>
                        </div>
                    </div>

                    {/* Right Side - Registration Form */}
                    <div className="md:col-span-3">
                        <div className="bg-surface-glass backdrop-blur-xl border border-white/10 rounded-2xl p-8 md:p-10">
                            <h1 className="text-white text-3xl font-bold mb-2">Create Account</h1>
                            <p className="text-gray-400 mb-6">Choose your account type to get started</p>

                            {/* User Type Selection */}
                            <div className="grid grid-cols-3 gap-4 mb-8">
                                <button className="group p-6 rounded-xl border-2 border-white/10 hover:border-primary transition-all bg-white/5 hover:bg-primary/5 flex flex-col items-center gap-3">
                                    <span className="material-symbols-outlined text-4xl text-gray-400 group-hover:text-primary transition-colors">sports_esports</span>
                                    <span className="text-white font-bold text-sm">Player</span>
                                </button>
                                <button className="group p-6 rounded-xl border-2 border-white/10 hover:border-primary transition-all bg-white/5 hover:bg-primary/5 flex flex-col items-center gap-3">
                                    <span className="material-symbols-outlined text-4xl text-gray-400 group-hover:text-primary transition-colors">groups</span>
                                    <span className="text-white font-bold text-sm">Team Leader</span>
                                </button>
                                <button className="group p-6 rounded-xl border-2 border-white/10 hover:border-primary transition-all bg-white/5 hover:bg-primary/5 flex flex-col items-center gap-3">
                                    <span className="material-symbols-outlined text-4xl text-gray-400 group-hover:text-primary transition-colors">school</span>
                                    <span className="text-white font-bold text-sm">Coach</span>
                                </button>
                            </div>

                            {/* Registration Form */}
                            <form className="space-y-4">
                                <div>
                                    <label className="text-white text-sm font-medium mb-2 block">Email Address</label>
                                    <input
                                        type="email"
                                        placeholder="you@example.com"
                                        className="w-full bg-background-dark border border-border text-white rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                                    />
                                </div>

                                <div>
                                    <label className="text-white text-sm font-medium mb-2 block">Password</label>
                                    <input
                                        type="password"
                                        placeholder="Create a strong password"
                                        className="w-full bg-background-dark border border-border text-white rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                                    />
                                    <p className="text-xs text-gray-500 mt-1">Must be at least 8 characters</p>
                                </div>

                                <div>
                                    <label className="text-white text-sm font-medium mb-2 block">Confirm Password</label>
                                    <input
                                        type="password"
                                        placeholder="Re-enter your password"
                                        className="w-full bg-background-dark border border-border text-white rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                                    />
                                </div>

                                <div className="relative py-4">
                                    <div className="absolute inset-0 flex items-center">
                                        <div className="w-full border-t border-white/10"></div>
                                    </div>
                                    <div className="relative flex justify-center text-sm">
                                        <span className="px-2 bg-surface-glass text-gray-400">Or continue with</span>
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    className="w-full bg-white text-background-dark font-bold py-3 rounded-lg hover:bg-gray-100 transition-colors flex items-center justify-center gap-2"
                                >
                                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                                        <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                        <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                        <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                                        <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                                    </svg>
                                    Continue with Google
                                </button>

                                <div className="flex items-start gap-2">
                                    <input type="checkbox" className="mt-1 w-4 h-4 rounded border-border" />
                                    <label className="text-sm text-gray-400">
                                        I agree to the <Link href="/terms" className="text-primary hover:underline">Terms of Service</Link> and <Link href="/privacy" className="text-primary hover:underline">Privacy Policy</Link>
                                    </label>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-primary text-background-dark font-bold py-3 rounded-lg hover:bg-opacity-90 transition-all transform hover:-translate-y-0.5"
                                >
                                    Create Account
                                </button>
                            </form>

                            <p className="text-center text-gray-400 text-sm mt-6">
                                Already have an account? <Link href="/login" className="text-primary hover:underline font-medium">Login</Link>
                            </p>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
