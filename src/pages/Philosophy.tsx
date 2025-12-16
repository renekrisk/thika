
import { FadeIn } from "../components/ui/fade-in";

import Footer from "../components/Footer";

export default function Philosophy() {
    return (
        <main>
            {/* Hero Section */}
            <section className="pt-40 pb-20 lg:pt-56 lg:pb-32 bg-gray-900 text-white min-h-[60vh] relative overflow-hidden flex items-end">
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2072&auto=format&fit=crop"
                        className="w-full h-full object-cover opacity-40"
                        alt="Philosophy Background"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent"></div>
                </div>

                <div className="container relative z-10">
                    <FadeIn>
                        <h1 className="text-5xl lg:text-7xl font-heading font-bold mb-6 text-white">
                            We don't do "classrooms".
                        </h1>
                        <p className="text-xl text-gray-300 max-w-2xl leading-relaxed">
                            Technology is a trade, not just a subject. We believe the only way to master it is through immersion, repetition, and real responsibility.
                        </p>
                    </FadeIn>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="container">
                    <div className="max-w-3xl mx-auto prose prose-lg">
                        <FadeIn>
                            <h2 className="text-3xl font-heading font-bold mb-6 text-gray-900">Junior Developers, Not Students.</h2>
                            <p className="text-gray-600 mb-8">
                                In a traditional school, you are a student listening to a lecture. At Thika IT Centre, you are a <strong className="text-blue-600">Junior Developer</strong> working on a product.
                                We don't grade tests; we review Pull Requests.
                            </p>

                            <h3 className="text-2xl font-heading font-bold mb-4 text-gray-900">The Thika Standard</h3>
                            <ul className="space-y-4 mb-12 list-none pl-0">
                                <li className="flex gap-4">
                                    <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm shrink-0">1</span>
                                    <span className="text-gray-700"><strong>Ownership:</strong> You don't just write code; you own features from conception to deployment.</span>
                                </li>
                                <li className="flex gap-4">
                                    <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm shrink-0">2</span>
                                    <span className="text-gray-700"><strong>Collaboration:</strong> You will never code in isolation. Teamwork is mandatory.</span>
                                </li>
                                <li className="flex gap-4">
                                    <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm shrink-0">3</span>
                                    <span className="text-gray-700"><strong>Impact:</strong> We build software that solves actual problems, not just "Hello World" scripts.</span>
                                </li>
                            </ul>
                        </FadeIn>
                    </div>
                </div>
            </section>

            {/* Application Gap Section */}
            <section className="py-20 bg-gray-50 border-t border-gray-200">
                <div className="container">
                    <FadeIn>
                        <div className="max-w-4xl mx-auto">
                            <h2 className="text-3xl font-heading font-bold mb-12 text-center text-gray-900">The Reality Gap</h2>
                            <div className="grid md:grid-cols-2 gap-8">
                                <div className="bg-white p-8 rounded-3xl shadow-sm border border-red-100">
                                    <h3 className="text-red-600 font-bold mb-4 uppercase tracking-wider text-sm">Typical Bootcamper</h3>
                                    <ul className="space-y-3 text-gray-600">
                                        <li className="flex items-start gap-2">❌ Copies code from tutorials</li>
                                        <li className="flex items-start gap-2">❌ Confused by merge conflicts</li>
                                        <li className="flex items-start gap-2">❌ "It works on my machine"</li>
                                        <li className="flex items-start gap-2">❌ Builds only to pass exams</li>
                                    </ul>
                                </div>
                                <div className="bg-white p-8 rounded-3xl shadow-xl border-t-4 border-blue-600 relative overflow-hidden">
                                    <div className="absolute top-0 right-0 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">THIKA DEV</div>
                                    <h3 className="text-blue-600 font-bold mb-4 uppercase tracking-wider text-sm">Thika IT Builder</h3>
                                    <ul className="space-y-3 text-gray-800 font-medium">
                                        <li className="flex items-start gap-2">✅ Writes original documentation</li>
                                        <li className="flex items-start gap-2">✅ Resolve conflicts in Git</li>
                                        <li className="flex items-start gap-2">✅ Deploys to live environments</li>
                                        <li className="flex items-start gap-2">✅ Builds users love</li>
                                    </ul>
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
