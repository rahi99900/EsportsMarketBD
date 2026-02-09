import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";

export default function PrivacyPage() {
    return (
        <div className="relative flex flex-col min-h-screen w-full bg-background-dark">
            <Header />

            <main className="flex-1 py-12 px-4 sm:px-6 max-w-4xl mx-auto w-full">
                <div className="mb-8">
                    <h1 className="text-white text-4xl sm:text-5xl font-bold mb-4">Privacy Policy</h1>
                    <p className="text-gray-400">Last updated: February 9, 2026</p>
                </div>

                <div className="bg-surface-glass backdrop-blur-xl border border-white/20 rounded-2xl p-8 space-y-8 text-white">
                    <section>
                        <h2 className="text-2xl font-bold text-primary mb-4">1. Introduction</h2>
                        <p className="text-gray-300 leading-relaxed">
                            Esports Market BD ("we", "our", or "us") is committed to protecting your privacy. This Privacy Policy explains how
                            we collect, use, disclose, and safeguard your information when you use our Platform.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-primary mb-4">2. Information We Collect</h2>
                        <div className="text-gray-300 leading-relaxed space-y-4">
                            <div>
                                <h3 className="font-bold text-lg text-white mb-2">2.1 Information You Provide</h3>
                                <ul className="list-disc list-inside space-y-2 ml-4">
                                    <li>Account information (name, username, email address, password)</li>
                                    <li>Profile information (bio, location, gaming credentials, social media links)</li>
                                    <li>Contact information (phone number, Discord username)</li>
                                    <li>Content you post (opportunities, messages, media uploads)</li>
                                    <li>Contract and transaction information</li>
                                </ul>
                            </div>

                            <div>
                                <h3 className="font-bold text-lg text-white mb-2">2.2 Automatically Collected Information</h3>
                                <ul className="list-disc list-inside space-y-2 ml-4">
                                    <li>IP address and device information</li>
                                    <li>Browser type and version</li>
                                    <li>Usage data (pages viewed, time spent, clicks)</li>
                                    <li>Cookies and similar tracking technologies</li>
                                </ul>
                            </div>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-primary mb-4">3. How We Use Your Information</h2>
                        <div className="text-gray-300 leading-relaxed space-y-3">
                            <p>We use the collected information for:</p>
                            <ul className="list-disc list-inside space-y-2 ml-4">
                                <li>Creating and managing your account</li>
                                <li>Providing and improving our services</li>
                                <li>Facilitating connections between players, teams, and coaches</li>
                                <li>Processing and managing contracts</li>
                                <li>Sending notifications and updates</li>
                                <li>Analyzing usage patterns to improve user experience</li>
                                <li>Detecting and preventing fraud or abuse</li>
                                <li>Complying with legal obligations</li>
                            </ul>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-primary mb-4">4. Information Sharing and Disclosure</h2>
                        <div className="text-gray-300 leading-relaxed space-y-4">
                            <div>
                                <h3 className="font-bold text-lg text-white mb-2">4.1 Public Information</h3>
                                <p>
                                    Your profile information (username, bio, gaming credentials, achievements) is public by default and can
                                    be viewed by all users. You can control your privacy settings in your account preferences.
                                </p>
                            </div>

                            <div>
                                <h3 className="font-bold text-lg text-white mb-2">4.2 Service Providers</h3>
                                <p>
                                    We may share your information with third-party service providers who assist us in operating the Platform
                                    (e.g., hosting, analytics, email delivery). These providers are contractually obligated to protect your
                                    data.
                                </p>
                            </div>

                            <div>
                                <h3 className="font-bold text-lg text-white mb-2">4.3 Legal Requirements</h3>
                                <p>
                                    We may disclose your information if required by law, court order, or governmental request, or to protect
                                    our rights and safety.
                                </p>
                            </div>

                            <div>
                                <h3 className="font-bold text-lg text-white mb-2">4.4 With Your Consent</h3>
                                <p>
                                    We may share your information with other parties when you explicitly consent to such sharing.
                                </p>
                            </div>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-primary mb-4">5. Data Security</h2>
                        <div className="text-gray-300 leading-relaxed space-y-3">
                            <p>
                                We implement appropriate technical and organizational measures to protect your personal information against
                                unauthorized access, alteration, disclosure, or destruction. These measures include:
                            </p>
                            <ul className="list-disc list-inside space-y-2 ml-4">
                                <li>Encryption of data in transit (HTTPS)</li>
                                <li>Secure password storage with hashing</li>
                                <li>Regular security audits and updates</li>
                                <li>Access controls and authentication</li>
                            </ul>
                            <p className="text-yellow-400 font-medium mt-3">
                                However, no method of transmission over the internet is 100% secure. We cannot guarantee absolute security.
                            </p>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-primary mb-4">6. Data Retention</h2>
                        <div className="text-gray-300 leading-relaxed space-y-3">
                            <p>
                                We retain your personal information for as long as your account is active or as needed to provide you
                                services. If you delete your account, we will delete or anonymize your information within 90 days, except
                                where retention is required by law or for legitimate business purposes (e.g., contract records).
                            </p>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-primary mb-4">7. Your Rights</h2>
                        <div className="text-gray-300 leading-relaxed space-y-3">
                            <p>You have the right to:</p>
                            <ul className="list-disc list-inside space-y-2 ml-4">
                                <li>Access your personal information</li>
                                <li>Correct inaccurate or incomplete information</li>
                                <li>Delete your account and associated data</li>
                                <li>Export your data in a portable format</li>
                                <li>Object to certain processing of your data</li>
                                <li>Opt out of marketing communications</li>
                            </ul>
                            <p className="mt-3">
                                To exercise these rights, please contact us at <span className="text-primary font-medium">privacy@esportsmarketbd.com</span>
                            </p>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-primary mb-4">8. Cookies and Tracking Technologies</h2>
                        <div className="text-gray-300 leading-relaxed space-y-3">
                            <p>
                                We use cookies and similar technologies to enhance your experience, analyze usage, and deliver personalized
                                content. You can control cookies through your browser settings, but disabling them may affect Platform
                                functionality.
                            </p>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-primary mb-4">9. Children's Privacy</h2>
                        <div className="text-gray-300 leading-relaxed space-y-3">
                            <p>
                                Our Platform is intended for users aged 13 and above. Users under 18 should have parental consent before
                                using the Platform. We do not knowingly collect information from children under 13.
                            </p>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-primary mb-4">10. Third-Party Links</h2>
                        <div className="text-gray-300 leading-relaxed space-y-3">
                            <p>
                                Our Platform may contain links to third-party websites or services. We are not responsible for the privacy
                                practices of these external sites. Please review their privacy policies before providing them with your
                                information.
                            </p>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-primary mb-4">11. International Data Transfers</h2>
                        <div className="text-gray-300 leading-relaxed space-y-3">
                            <p>
                                Your information may be processed and stored in servers located in Bangladesh or other countries. By using
                                the Platform, you consent to the transfer of your information to these locations.
                            </p>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-primary mb-4">12. Changes to This Privacy Policy</h2>
                        <div className="text-gray-300 leading-relaxed space-y-3">
                            <p>
                                We may update this Privacy Policy from time to time. We will notify you of significant changes via email or
                                Platform notification. The "Last updated" date at the top indicates when the policy was last revised.
                            </p>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-primary mb-4">13. Contact Us</h2>
                        <div className="text-gray-300 leading-relaxed space-y-3">
                            <p>
                                If you have any questions or concerns about this Privacy Policy or our data practices, please contact us at:
                            </p>
                            <div className="space-y-1 font-medium text-white">
                                <p>Email: privacy@esportsmarketbd.com</p>
                                <p>Address: Esports Market BD, Dhaka, Bangladesh</p>
                            </div>
                        </div>
                    </section>

                    <div className="pt-8 border-t border-white/20">
                        <p className="text-gray-400 text-sm">
                            By using Esports Market BD, you acknowledge that you have read and understood this Privacy Policy.
                        </p>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
