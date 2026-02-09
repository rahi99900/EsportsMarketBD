import Link from "next/link";

export default function Footer() {
    return (
        <footer className="w-full bg-[#0a0f0c] border-t border-white/5 py-12 px-10">
            <div className="max-w-[960px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="md:col-span-1">
                    <div className="flex items-center gap-2 mb-4">
                        <div className="size-6 text-primary">
                            <svg className="w-full h-full" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                                <path d="M24 45.8096C19.6865 45.8096 15.4698 44.5305 11.8832 42.134C8.29667 39.7376 5.50128 36.3314 3.85056 32.3462C2.19985 28.361 1.76794 23.9758 2.60947 19.7452C3.451 15.5145 5.52816 11.6284 8.57829 8.5783C11.6284 5.52817 15.5145 3.45101 19.7452 2.60948C23.9758 1.76795 28.361 2.19986 32.3462 3.85057C36.3314 5.50129 39.7376 8.29668 42.134 11.8833C44.5305 15.4698 45.8096 19.6865 45.8096 24L24 24L24 45.8096Z" fill="currentColor" />
                            </svg>
                        </div>
                        <h3 className="text-white text-lg font-bold">Esports Market BD</h3>
                    </div>
                    <p className="text-gray-500 text-sm mb-4">Connecting the future stars of Bangladesh esports.</p>
                    <div className="flex gap-4 text-gray-400 text-xs">
                        <span>FB</span>
                        <span>IG</span>
                        <span>DC</span>
                    </div>
                </div>

                <div>
                    <h4 className="text-white font-bold mb-4">Platform</h4>
                    <ul className="flex flex-col gap-2 text-sm text-gray-400">
                        <li><Link className="hover:text-primary transition-colors" href="/players">Find Players</Link></li>
                        <li><Link className="hover:text-primary transition-colors" href="/teams">Find Teams</Link></li>
                        <li><Link className="hover:text-primary transition-colors" href="/coaches">Find Coaches</Link></li>
                        <li><Link className="hover:text-primary transition-colors" href="/opportunities">Opportunities</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-white font-bold mb-4">Support</h4>
                    <ul className="flex flex-col gap-2 text-sm text-gray-400">
                        <li><Link className="hover:text-primary transition-colors" href="/about">About Us</Link></li>
                        <li><Link className="hover:text-primary transition-colors" href="/contact">Contact</Link></li>
                        <li><Link className="hover:text-primary transition-colors" href="/terms">Terms of Service</Link></li>
                        <li><Link className="hover:text-primary transition-colors" href="/privacy">Privacy Policy</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-white font-bold mb-4">Stay Updated</h4>
                    <form className="flex flex-col gap-2">
                        <input
                            className="bg-surface-dark border border-white/10 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-primary"
                            placeholder="Enter email"
                            type="email"
                        />
                        <button
                            className="bg-white text-black font-bold text-sm py-2 rounded hover:bg-gray-200 transition-colors"
                            type="button"
                        >
                            Subscribe
                        </button>
                    </form>
                </div>
            </div>

            <div className="max-w-[960px] mx-auto mt-12 pt-8 border-t border-white/5 text-center text-gray-600 text-xs">
                © 2024 Esports Market BD. All rights reserved.
            </div>
        </footer>
    );
}
