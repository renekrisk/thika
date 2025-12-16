import { FadeIn } from "../components/ui/fade-in";
import Footer from "../components/Footer";
import { CheckCircle, Globe } from 'lucide-react';

export default function Placements() {
    return (
        <main>
            <section className="pt-40 pb-20 lg:pt-56 lg:pb-32 bg-gray-900 text-white min-h-[60vh] relative overflow-hidden flex items-end">
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop"
                        className="w-full h-full object-cover opacity-30"
                        alt="Global Connections Background"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent"></div>
                </div>

                <div className="container relative z-10">
                    <FadeIn>
                        <div className="flex items-center gap-3 mb-4">
                            <Globe className="text-blue-400" />
                            <span className="text-blue-400 font-bold uppercase tracking-widest text-sm">Future Ready</span>
                        </div>
                        <h1 className="text-5xl lg:text-7xl font-heading font-bold mb-6 text-white">
                            Career Engineering.
                        </h1>
                        <p className="text-xl text-gray-300 max-w-2xl leading-relaxed">
                            Getting hired is a process, not luck. We reverse-engineer the hiring pipeline of top tech companies to give you a competitive advantage.
                        </p>
                    </FadeIn>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="container">
                    <div className="max-w-4xl mx-auto">
                        <FadeIn>
                            <h2 className="text-3xl font-heading font-bold mb-8 text-gray-900 text-center">Industry Sectors</h2>
                            <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
                                We prepare you to build software for the fastest-growing sectors in the African digital economy.
                            </p>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 opacity-90 transition-all duration-500">
                                {/* Industry Sectors */}
                                {[
                                    "Fintech", "HealthTech", "AgriTech", "E-Commerce",
                                    "Logistics", "GovTech", "Remote Work", "Agency"
                                ].map((sector, i) => (
                                    <div key={i} className="h-24 bg-gray-50 rounded-xl flex items-center justify-center font-bold text-gray-600 text-lg border border-gray-200 shadow-sm hover:shadow-md hover:scale-105 transition-all cursor-default">
                                        {sector}
                                    </div>
                                ))}
                            </div>
                        </FadeIn>

                        <div className="mt-20 grid md:grid-cols-2 gap-8">
                            <FadeIn delay={0.2}>
                                <div className="bg-blue-50 p-8 rounded-3xl border border-blue-100">
                                    <h3 className="text-xl font-bold mb-4 text-blue-900">The Toolkit</h3>
                                    <ul className="space-y-3">
                                        {[
                                            "ATS-Ready Resume Building",
                                            "GitHub Profile Optimization",
                                            "System Design Interviews",
                                            "Behavioral Interview Prep"
                                        ].map((item, i) => (
                                            <li key={i} className="flex items-center gap-3">
                                                <CheckCircle className="text-blue-600 w-5 h-5 shrink-0" />
                                                <span className="text-gray-700">{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </FadeIn>
                            <FadeIn delay={0.4}>
                                <div className="bg-gray-900 text-white p-8 rounded-3xl">
                                    <h3 className="text-xl font-bold mb-4">The Output</h3>
                                    <div className="space-y-6">
                                        <div>
                                            <div className="text-xl font-bold text-blue-400 mb-1">Live Applications</div>
                                            <div className="text-gray-400 text-sm">You graduate with deployed, working apps. No "coming soon" placeholders.</div>
                                        </div>
                                        <div>
                                            <div className="text-xl font-bold text-blue-400 mb-1">Open Source</div>
                                            <div className="text-gray-400 text-sm">Experience contributing to real codebases, demonstrating your ability to collaborate.</div>
                                        </div>
                                    </div>
                                </div>
                            </FadeIn>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
