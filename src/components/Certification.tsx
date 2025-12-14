import { BadgeCheck, ArrowRight } from 'lucide-react';

export default function Certification() {
    return (
        <section className="section bg-white overflow-hidden" id="certification">
            <div className="container">
                <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">

                    {/* Authentic Visual */}
                    <div className="flex-1 relative order-2 lg:order-1">
                        <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                            <img
                                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop"
                                alt="Student taking online exam"
                                className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-8">
                                <div className="flex items-center gap-3 text-white">
                                    <BadgeCheck className="text-[var(--color-cyan)]" size={32} />
                                    <div>
                                        <p className="font-bold text-lg">Official Exam Centre</p>
                                        <p className="text-white/80 text-sm">Authorized Pearson VUE Partner</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* Minimal Decor */}
                        <div className="absolute -z-10 top-10 -left-10 w-full h-full border border-gray-100 rounded-2xl"></div>
                    </div>

                    <div className="flex-1 order-1 lg:order-2">
                        <h2 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-6 tracking-tight">
                            Global Certification. <br />
                            <span className="text-gray-400">Local Preparation.</span>
                        </h2>
                        <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                            We focus on one thing: getting you ready for the industry. Our curriculum is strictly aligned with global standards from Microsoft, Cisco, and CompTIA.
                        </p>

                        <div className="space-y-6 mb-10">
                            {[
                                "Proctored Online Exam Environment",
                                "Official Industry-Recognized Certificates",
                                "Free Retake Preparation Support"
                            ].map((item, idx) => (
                                <div key={idx} className="flex items-center gap-4 group">
                                    <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-[var(--color-blue)] group-hover:bg-[var(--color-blue)] group-hover:text-white transition-colors">
                                        <BadgeCheck size={18} />
                                    </div>
                                    <span className="font-medium text-gray-800">{item}</span>
                                </div>
                            ))}
                        </div>

                        <a href="#register" className="inline-flex items-center text-lg font-medium text-[var(--primary)] hover:text-blue-700 transition-colors">
                            View Exam Schedule <ArrowRight className="ml-2 size-5" />
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
