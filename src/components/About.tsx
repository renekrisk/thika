import { useState } from 'react';
import { Target, Users, Award, ChevronDown } from 'lucide-react';

export default function About() {
    const [expanded, setExpanded] = useState(false);

    return (
        <section className="section bg-white" id="about">
            <div className="container">

                <div className="flex flex-col lg:flex-row gap-16 items-start">

                    <div className="lg:w-1/2 relative">
                        <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-gray-200">
                            <img src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=1000&auto=format&fit=crop" alt="Thika Institute Campus" className="w-full h-full object-cover" />
                        </div>
                        <div className="absolute -bottom-8 -right-8 w-64 p-8 bg-black text-white rounded-xl shadow-2xl hidden md:block">
                            <div className="text-4xl font-bold font-heading mb-1">10+</div>
                            <div className="text-sm text-gray-400 uppercase tracking-wider">Years of Excellence</div>
                        </div>
                    </div>

                    <div className="lg:w-1/2 pt-8">
                        <div className="inline-block px-3 py-1 bg-gray-100 rounded-full text-xs font-bold uppercase tracking-wide text-gray-600 mb-6">About Our Institution</div>
                        <h2 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-6 leading-tight">
                            Bridging the gap between <span className="text-[var(--primary)]">potential</span> and professional mastery.
                        </h2>

                        <div className="space-y-6 text-lg text-gray-600 leading-relaxed mb-8">
                            <p>
                                Founded with a singular mission: to democratize access to world-class technical education in Kenya. Thika Institute of Technology isn't just a training center; it's a career foundry.
                            </p>
                            <p>
                                We reject the "theory-first" model. Our curriculum is reverse-engineered from the demands of top employers in Nairobi and beyond.
                            </p>

                            {/* Collapsible Content */}
                            <div className={`overflow-hidden transition-all duration-700 ease-in-out ${expanded ? 'max-h-[800px] opacity-100' : 'max-h-0 opacity-0'}`}>
                                <div className="pt-4 border-t border-gray-100 mt-4">
                                    <p className="mb-6">
                                        From our humble beginnings as a small coding club, we have grown into a fully accredited institution partnering with global giants like Microsoft and Cisco. Our labs are open 24/7, our instructors are industry practitioners, and our alumni network spans 3 continents.
                                    </p>
                                    <h4 className="font-bold text-gray-900 mb-4">Why we are different:</h4>
                                    <ul className="grid grid-cols-1 gap-4">
                                        <li className="flex items-start gap-3">
                                            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg shrink-0"><Target size={20} /></div>
                                            <div>
                                                <div className="font-bold text-gray-900">Competency Based Learning</div>
                                                <div className="text-sm">You don't move forward until you master the concept. No student left behind.</div>
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <div className="p-2 bg-orange-50 text-orange-600 rounded-lg shrink-0"><Users size={20} /></div>
                                            <div>
                                                <div className="font-bold text-gray-900">1:1 Industry Mentorship</div>
                                                <div className="text-sm">Weekly code reviews and career guidance from senior engineers.</div>
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <div className="p-2 bg-green-50 text-green-600 rounded-lg shrink-0"><Award size={20} /></div>
                                            <div>
                                                <div className="font-bold text-gray-900">Global Accreditation</div>
                                                <div className="text-sm">Prepare for exams recognized in the US, UK, and across Africa.</div>
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <button
                                onClick={() => setExpanded(!expanded)}
                                className="btn bg-[var(--primary)] text-white hover:bg-blue-700 flex items-center gap-2 group"
                            >
                                {expanded ? 'Read Less' : 'Read Our Story'}
                                <ChevronDown className={`transition-transform duration-300 ${expanded ? 'rotate-180' : 'group-hover:translate-y-1'}`} size={18} />
                            </button>
                            <a href="#contact" className="btn btn-secondary">
                                Visit Campus
                            </a>
                        </div>

                    </div>

                </div>

            </div>
        </section>
    );
}
