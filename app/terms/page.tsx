import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";

export default function TermsPage() {
    return (
        <div className="relative flex flex-col min-h-screen w-full bg-background-dark">
            <Header />

            <main className="flex-1 py-12 px-4 sm:px-6 max-w-4xl mx-auto w-full">
                <div className="mb-8">
                    <h1 className="text-white text-4xl sm:text-5xl font-bold mb-4">Terms of Service</h1>
                    <p className="text-gray-400">Last updated: February 9, 2026</p>
                </div>

                <div className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-2xl p-8 space-y-8 text-white">
                    <section>
                        <h2 className="text-2xl font-bold text-primary mb-4">1. Acceptance of Terms</h2>
                        <p className="text-gray-300 leading-relaxed">
                            By accessing and using Esports Market BD (the "Platform"), you accept and agree to be bound by the terms and
                            provision of this Terms of Service. If you do not agree to these Terms, please do not use our Platform.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-primary mb-4">2. User Eligibility</h2>
                        <div className="text-gray-300 leading-relaxed space-y-3">
                            <p>To use this Platform, you must:</p>
                            <ul className="list-disc list-inside space-y-2 ml-4">
                                <li>Be at least 13 years of age or have parental consent</li>
                                <li>Provide accurate and complete information during registration</li>
                                <li>Maintain the security and confidentiality of your account credentials</li>
                                <li>Not create multiple accounts for fraudulent purposes</li>
                            </ul>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-primary mb-4">3. User Accounts and Profiles</h2>
                        <div className="text-gray-300 leading-relaxed space-y-3">
                            <h3 className="font-bold text-lg text-white">3.1 Account Creation</h3>
                            <p>
                                Users may create profiles as players, teams, or coaches. You are responsible for all activity that occurs
                                under your account.
                            </p>
                            <h3 className="font-bold text-lg text-white mt-4">3.2 Profile Information</h3>
                            <p>
                                You agree to provide truthful, accurate, and up-to-date information in your profile. Misrepresentation of
                                your skills, achievements, or identity may result in account suspension or termination.
                            </p>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-primary mb-4">4. User Conduct</h2>
                        <div className="text-gray-300 leading-relaxed space-y-3">
                            <p>You agree not to:</p>
                            <ul className="list-disc list-inside space-y-2 ml-4">
                                <li>Post false, misleading, or fraudulent information</li>
                                <li>Harass, abuse, or harm other users</li>
                                <li>Violate any applicable laws or regulations</li>
                                <li>Engage in spamming or unsolicited advertising</li>
                                <li>Upload malicious code or attempt to compromise platform security</li>
                                <li>Impersonate other users or entities</li>
                            </ul>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-primary mb-4">5. Content Ownership</h2>
                        <div className="text-gray-300 leading-relaxed space-y-3">
                            <h3 className="font-bold text-lg text-white">5.1 User Content</h3>
                            <p>
                                You retain ownership of all content you post on the Platform. By posting content, you grant Esports Market BD
                                a non-exclusive, worldwide, royalty-free license to use, display, and distribute your content for the
                                purpose of operating the Platform.
                            </p>
                            <h3 className="font-bold text-lg text-white mt-4">5.2 Platform Content</h3>
                            <p>
                                All trademarks, logos, and branding elements of Esports Market BD are the property of the Platform and may
                                not be used without permission.
                            </p>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-primary mb-4">6. Contracts and Agreements</h2>
                        <div className="text-gray-300 leading-relaxed space-y-3">
                            <p>
                                The Platform facilitates the creation of digital contracts between users. However, Esports Market BD is not
                                a party to these contracts and bears no responsibility for their enforcement. All contracts are legally binding
                                agreements between the involved parties.
                            </p>
                            <p className="text-yellow-400 font-medium">
                                Users are encouraged to seek independent legal advice before entering into contracts.
                            </p>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-primary mb-4">7. Payment and Fees</h2>
                        <div className="text-gray-300 leading-relaxed space-y-3">
                            <p>
                                Currently, Esports Market BD is free to use. We reserve the right to introduce fees or premium features in
                                the future. Users will be notified 30 days in advance of any such changes.
                            </p>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-primary mb-4">8. Termination</h2>
                        <div className="text-gray-300 leading-relaxed space-y-3">
                            <p>
                                We reserve the right to suspend or terminate your account at any time for violations of these Terms or for
                                any other reason at our discretion. You may also delete your account at any time from your settings.
                            </p>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-primary mb-4">9. Disclaimer of Warranties</h2>
                        <div className="text-gray-300 leading-relaxed space-y-3">
                            <p>
                                The Platform is provided "as is" without warranties of any kind, either express or implied. We do not
                                guarantee that the Platform will be error-free, secure, or uninterrupted.
                            </p>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-primary mb-4">10. Limitation of Liability</h2>
                        <div className="text-gray-300 leading-relaxed space-y-3">
                            <p>
                                Esports Market BD shall not be liable for any indirect, incidental, special, or consequential damages arising
                                out of or in connection with your use of the Platform.
                            </p>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-primary mb-4">11. Changes to Terms</h2>
                        <div className="text-gray-300 leading-relaxed space-y-3">
                            <p>
                                We may modify these Terms at any time. Users will be notified of significant changes via email or platform
                                notification. Continued use of the Platform after changes constitutes acceptance of the new Terms.
                            </p>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-primary mb-4">12. Governing Law</h2>
                        <div className="text-gray-300 leading-relaxed space-y-3">
                            <p>
                                These Terms shall be governed by and construed in accordance with the laws of Bangladesh. Any disputes
                                arising from these Terms shall be subject to the exclusive jurisdiction of the courts of Bangladesh.
                            </p>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-primary mb-4">13. Contact Information</h2>
                        <div className="text-gray-300 leading-relaxed space-y-3">
                            <p>
                                If you have any questions about these Terms, please contact us at:
                            </p>
                            <p className="font-medium text-white">Email: legal@esportsmarketbd.com</p>
                        </div>
                    </section>

                    <div className="pt-8 border-t border-white/20">
                        <p className="text-gray-400 text-sm">
                            By using Esports Market BD, you acknowledge that you have read, understood, and agree to be bound by these Terms
                            of Service.
                        </p>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
