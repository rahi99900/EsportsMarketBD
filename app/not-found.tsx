import { Metadata } from "next";

export const metadata: Metadata = {
    title: "404 - Page Not Found | Esports Market BD",
    description: "The page you're looking for doesn't exist.",
};

export default function NotFound() {
    return (
        <div className="min-h-screen flex items-center justify-center px-4 bg-background-dark">
            <div className="text-center max-w-2xl">
                {/* 404 with glitch effect */}
                <div className="relative mb-8">
                    <h1 className="text-[150px] md:text-[200px] font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-teal-400 leading-none">
                        404
                    </h1>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-[150px] md:text-[200px] font-black text-primary/20 blur-sm">
                            404
                        </span>
                    </div>
                </div>

                <div className="relative z-10">
                    <h2 className="text-white text-3xl md:text-4xl font-bold mb-4">
                        Oops! Page Not Found
                    </h2>
                    <p className="text-gray-400 text-lg mb-8">
                        The page you're looking for doesn't exist or has been moved.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a href="/">
                            <button className="w-full sm:w-auto bg-primary text-background-dark font-bold px-8 py-3 rounded-lg hover:bg-opacity-90 transition-all transform hover:-translate-y-0.5">
                                Go to Homepage
                            </button>
                        </a>
                        <a href="/browse/players">
                            <button className="w-full sm:w-auto bg-white/5 backdrop-blur-sm border border-white/10 text-white font-bold px-8 py-3 rounded-lg hover:bg-white/10 transition-all">
                                Browse Players
                            </button>
                        </a>
                    </div>
                </div>

                {/* Decorative elements */}
                <div className="mt-16 grid grid-cols-3 gap-4 opacity-50">
                    <div className="aspect-square rounded-xl bg-primary/10 border border-primary/20"></div>
                    <div className="aspect-square rounded-xl bg-primary/5 border border-primary/10"></div>
                    <div className="aspect-square rounded-xl bg-primary/10 border border-primary/20"></div>
                </div>
            </div>
        </div>
    );
}
