
import { FadeIn } from "../components/ui/fade-in";

import Footer from "../components/Footer";
import { Users, CheckCircle } from 'lucide-react';

export default function Mentorship() {
    return (
        <main>
            <section className="pt-40 pb-20 lg:pt-56 lg:pb-32 bg-slate-950 text-white min-h-[60vh] relative overflow-hidden flex items-end">
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=2070&auto=format&fit=crop"
                        className="w-full h-full object-cover opacity-20 grayscale"
                        alt="Mentorship Background"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent"></div>
                </div>

                <div className="container relative z-10">
                    <FadeIn>
                        <div className="flex items-center gap-3 mb-4">
                            <Users className="text-white/80" />
                            <span className="text-white/80 font-bold uppercase tracking-widest text-sm">Expert Support</span>
                        </div>
                        <h1 className="text-5xl lg:text-7xl font-heading font-bold mb-6 text-white">
                            Senior Engineering Mentorship.
                        </h1>
                        <p className="text-xl text-gray-400 max-w-2xl leading-relaxed">
                            Code review is the fastest way to grow. We pair you with working professionals who review your code line-by-line, explaining the "why" behind every "how".
                        </p>
                    </FadeIn>
                </div>
            </section>

            <section className="py-20 bg-gray-50">
                <div className="container">
                    <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
                        <FadeIn>
                            <h2 className="text-3xl font-heading font-bold mb-6 text-gray-900">The Feedback Loop</h2>
                            <p className="text-gray-600 mb-6 leading-relaxed">
                                Tutorials can teach you syntax, but only a senior engineer can teach you <strong>trade-offs, architecture, and maintainability</strong>.
                                You will receive feedback on every single significant line of code you write.
                            </p>
                            <div className="space-y-4">
                                {[
                                    "Weekly architectural reviews",
                                    "Line-by-line PR feedback",
                                    "Production incident simulation",
                                    "System design whiteboard sessions"
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        <CheckCircle className="text-green-500 w-5 h-5 shrink-0" />
                                        <span className="text-gray-700 font-medium">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </FadeIn>

                        <FadeIn delay={0.2}>
                            <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
                                <h3 className="text-xl font-bold mb-2">Lead Mentor</h3>
                                <div className="flex items-center gap-4 mb-6 mt-4">
                                    <img
                                        src="https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&h=100&q=80"
                                        className="w-16 h-16 rounded-full object-cover"
                                        alt="Mentor"
                                    />
                                    <div>
                                        <div className="font-bold text-gray-900">David M.</div>
                                        <div className="text-sm text-gray-500">Senior Frontend Eng @ Microsoft</div>
                                    </div>
                                </div>
                                <p className="text-gray-600 italic">"I don't just correct syntax errors. I challenge my mentees to defend their design decisions. That makes them engineers, not just coders."</p>
                            </div>
                        </FadeIn>
                    </div>

                    {/* Timeline Section */}
                    <FadeIn>
                        <div className="bg-white rounded-[2.5rem] p-8 md:p-12 border border-blue-100">
                            <h2 className="text-3xl font-heading font-bold mb-12 text-center text-gray-900">The Mentorship Arc</h2>
                            <div className="grid md:grid-cols-4 gap-8 relative">
                                {/* Connector Line (Desktop) */}
                                <div className="hidden md:block absolute top-6 left-0 w-full h-1 bg-blue-100 -z-10"></div>

                                <div className="relative pt-4">
                                    <div className="w-6 h-6 bg-blue-600 rounded-full border-4 border-white shadow-sm mb-4 mx-auto md:mx-0"></div>
                                    <h3 className="font-bold text-lg mb-2">Weeks 1-2</h3>
                                    <p className="text-sm text-gray-600">Code Quality. Learning to write clean, readable functions and components.</p>
                                </div>
                                <div className="relative pt-4">
                                    <div className="w-6 h-6 bg-blue-400 rounded-full border-4 border-white shadow-sm mb-4 mx-auto md:mx-0"></div>
                                    <h3 className="font-bold text-lg mb-2">Weeks 3-4</h3>
                                    <p className="text-sm text-gray-600">State & Data. Managing complex application state and API side-effects.</p>
                                </div>
                                <div className="relative pt-4">
                                    <div className="w-6 h-6 bg-blue-300 rounded-full border-4 border-white shadow-sm mb-4 mx-auto md:mx-0"></div>
                                    <h3 className="font-bold text-lg mb-2">Weeks 5-6</h3>
                                    <p className="text-sm text-gray-600">Production Polish. Performance optimization, accessibility, and testing.</p>
                                </div>
                                <div className="relative pt-4">
                                    <div className="w-6 h-6 bg-green-500 rounded-full border-4 border-white shadow-sm mb-4 mx-auto md:mx-0"></div>
                                    <h3 className="font-bold text-lg mb-2">Completion</h3>
                                    <p className="text-sm text-gray-600">Technical Interviews. Whiteboard challenges and system design mocks.</p>
                                </div>
                            </div>
                        </div>
                    </FadeIn>
                </div>
            </section>

            <Footer />
        </main>
    );
}
