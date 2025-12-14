import { ArrowDownRight } from 'lucide-react';

export default function Hero() {
    return (
        <section className="relative pt-40 pb-20 lg:pt-56 lg:pb-32 bg-white overflow-hidden">
            <div className="container">
                <div className="flex flex-col lg:flex-row gap-16 lg:items-end border-b border-gray-200 pb-20">

                    <div className="flex-1">
                        {/* Semantic Tagline */}
                        <div className="inline-block mb-6">
                            <span className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500">
                                Est. Thika, Kenya
                            </span>
                        </div>

                        <h1 className="text-6xl lg:text-8xl font-heading font-extrabold tracking-tighter text-gray-900 leading-[0.9]">
                            The Institute <br />
                            of <span className="text-[var(--primary)]">Technology.</span>
                        </h1>
                    </div>

                    <div className="lg:w-[400px] flex flex-col gap-8">
                        <p className="text-lg text-gray-600 leading-relaxed font-light">
                            We don't sell courses. We build careers.
                            Join Kenya's premier training center for rigorous, industry-aligned technical education.
                        </p>

                        <div className="flex gap-4">
                            <a href="#programs" className="group flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-gray-900 border-b border-gray-900 pb-1 hover:text-[var(--primary)] hover:border-[var(--primary)] transition-all">
                                View 2026 Curriculum
                                <ArrowDownRight size={16} className="group-hover:translate-x-1 group-hover:translate-y-1 transition-transform" />
                            </a>
                        </div>
                    </div>

                </div>

                {/* Stats Grid - minimalist */}
                <div className="grid grid-cols-2 md:grid-cols-4 pt-12 gap-8">
                    <div>
                        <span className="block text-3xl font-bold text-gray-900">94%</span>
                        <span className="text-sm text-gray-500 mt-1">Exam Pass Rate</span>
                    </div>
                    <div>
                        <span className="block text-3xl font-bold text-gray-900">300+</span>
                        <span className="text-sm text-gray-500 mt-1">Graduates Placed</span>
                    </div>
                    <div>
                        <span className="block text-3xl font-bold text-gray-900">1:1</span>
                        <span className="text-sm text-gray-500 mt-1">Career Mentorship</span>
                    </div>
                    <div>
                        <span className="block text-3xl font-bold text-gray-900">Global</span>
                        <span className="text-sm text-gray-500 mt-1">Certifications</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
