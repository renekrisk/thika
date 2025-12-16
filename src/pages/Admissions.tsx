import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { CheckCircle2, ArrowRight } from "lucide-react";

export default function Admissions() {
    return (
        <main className="bg-gray-50 min-h-screen">
            <Navbar />

            {/* Hero Section */}
            <section className="pt-32 pb-20 bg-white">
                <div className="container max-w-4xl text-center">
                    <h1 className="text-4xl md:text-6xl font-heading font-bold text-gray-900 mb-6">
                        Join the Next Cohort.
                    </h1>
                    <p className="text-xl text-gray-500 leading-relaxed max-w-2xl mx-auto mb-10">
                        We don't filter for grades; we filter for grit. We are looking for individuals with the resilience to master a difficult craft.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a href="/apply" className="bg-black text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-800 transition-all flex items-center justify-center gap-2">
                            Start Application <ArrowRight size={20} />
                        </a>
                        <a href="/portal" className="px-8 py-4 rounded-full font-bold text-lg text-gray-600 hover:text-black border border-gray-200 hover:border-black transition-all">
                            Student Portal
                        </a>
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="py-20 border-t border-gray-100 bg-white">
                <div className="container max-w-5xl">
                    <h2 className="text-2xl font-bold mb-12 text-center">Selection Process</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Step 1 */}
                        <div className="p-8 rounded-3xl bg-gray-50 border border-gray-100">
                            <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center font-bold mb-6">1</div>
                            <h3 className="text-xl font-bold mb-3">Apply Online</h3>
                            <p className="text-gray-500">Submit your details. Tell us honestly why you want to become a software engineer.</p>
                        </div>
                        {/* Step 2 */}
                        <div className="p-8 rounded-3xl bg-gray-50 border border-gray-100 opacity-60">
                            <div className="w-10 h-10 rounded-full bg-gray-200 text-gray-500 flex items-center justify-center font-bold mb-6">2</div>
                            <h3 className="text-xl font-bold mb-3">Interview</h3>
                            <p className="text-gray-500">A brief conversation to assess your commitment, logic, and readiness for the intensity of the program.</p>
                        </div>
                        {/* Step 3 */}
                        <div className="p-8 rounded-3xl bg-gray-50 border border-gray-100 opacity-60">
                            <div className="w-10 h-10 rounded-full bg-gray-200 text-gray-500 flex items-center justify-center font-bold mb-6">3</div>
                            <h3 className="text-xl font-bold mb-3">Admission</h3>
                            <p className="text-gray-500">If selected, you'll receive an offer letter and instructions to join the next cohort.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Requirements */}
            <section className="py-20 bg-gray-50">
                <div className="container max-w-3xl">
                    <h2 className="text-2xl font-bold mb-8">Prerequisites</h2>
                    <ul className="space-y-4">
                        {[
                            "Must be at least 18 years of age",
                            "High School Diploma (KCSE C- or equivalent)",
                            "Basic computer literacy",
                            "Personal laptop (Minimum: Core i5, 8GB RAM)",
                            "Passion for technology and problem solving"
                        ].map((req, i) => (
                            <li key={i} className="flex items-center gap-3 bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                                <CheckCircle2 className="text-green-500 shrink-0" size={20} />
                                <span className="text-gray-700 font-medium">{req}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <Footer />
        </main>
    );
}
