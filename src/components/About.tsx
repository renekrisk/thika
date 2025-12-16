import { ArrowUpRight, ArrowRight, Users } from 'lucide-react';

export default function About() {
    return (
        <section className="section bg-white" id="about">
            <div className="container">

                {/* Header */}
                <div className="max-w-xl mb-12">
                    <h2 className="text-sm font-bold uppercase tracking-widest text-blue-600 mb-4">The Thika Approach</h2>
                    <h3 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 leading-[1.1]">
                        Bridging the gap between<br />theory and practice.
                    </h3>
                </div>

                {/* Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-6 md:grid-rows-2 gap-4 h-auto md:h-[600px]">

                    {/* Box 1: The Mission */}
                    <a href="/methodology" className="md:col-span-3 md:row-span-2 relative rounded-3xl overflow-hidden group block">
                        {/* Background Image */}
                        <div className="absolute inset-0">
                            <img
                                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2072&auto=format&fit=crop"
                                alt="Coding Environment"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gray-900/80 group-hover:bg-gray-900/70 transition-colors"></div>
                        </div>

                        <div className="relative z-10 flex flex-col justify-between h-full p-10">
                            <div>
                                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center mb-8 bg-white/5 backdrop-blur-sm group-hover:bg-white/10 transition-colors">
                                    <ArrowUpRight className="text-white" />
                                </div>
                                <h4 className="text-3xl font-heading font-bold mb-6 text-white">The Hub Model.</h4>
                                <p className="text-gray-300 text-lg leading-relaxed max-w-md">
                                    We believe in the power of physical collaboration. Learn online at your pace, then join us at the Thika hub for peer reviews, sprints, and mentorship.
                                </p>
                            </div>
                            <div>
                                <div className="flex items-center gap-4 mb-2">
                                    <div className="text-5xl font-heading font-bold text-white">100%</div>
                                    <div className="h-12 w-[1px] bg-white/20"></div>
                                    <div className="text-sm text-gray-300 uppercase tracking-widest leading-tight">Simulation<br />Based<br />Learning</div>
                                </div>
                            </div>
                        </div>
                    </a>

                    {/* Box 2: Visual (Image) */}
                    <a href="/admissions" className="md:col-span-3 md:row-span-1 relative rounded-3xl overflow-hidden group block">
                        <img src="https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Students collaborating" />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
                        <div className="absolute bottom-6 left-6">
                            <div className="bg-white/90 backdrop-blur-md px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wide">
                                Join the Hub
                            </div>
                        </div>
                    </a>

                    {/* Box 3: Mentorship */}
                    <a href="/mentorship" className="md:col-span-1 md:row-span-1 p-6 rounded-3xl flex flex-col justify-center items-center text-center group cursor-pointer relative overflow-hidden">
                        <div className="absolute inset-0">
                            <img
                                src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=2070&auto=format&fit=crop"
                                alt="Mentorship"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-blue-900/85 mix-blend-multiply transition-colors"></div>
                        </div>

                        <div className="relative z-10 flex flex-col items-center">
                            <div className="absolute top-[-10px] right-[-10px] opacity-0 group-hover:opacity-100 transition-opacity">
                                <ArrowUpRight className="text-white w-4 h-4" />
                            </div>
                            <Users className="text-white/80 mb-3" size={32} />
                            <span className="text-4xl font-heading font-bold mb-1 text-white">1:1</span>
                            <span className="text-xs uppercase tracking-widest text-blue-100">Senior Mentors</span>
                        </div>
                    </a>

                    {/* Box 4: Global Connections */}
                    <a href="/placements" className="md:col-span-1 md:row-span-1 bg-gray-50 border border-gray-100 p-6 rounded-3xl flex flex-col justify-center items-center text-center hover:shadow-lg transition-all relative group cursor-pointer block">
                        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <ArrowRight size={16} className="text-gray-400" />
                        </div>
                        <span className="text-4xl font-heading font-bold mb-2 text-gray-900">Career</span>
                        <span className="text-xs uppercase tracking-widest text-gray-500">Pathways<br />Focus</span>
                    </a>

                    {/* Box 5: Philosophy */}
                    <a href="/philosophy" className="md:col-span-1 md:row-span-1 block bg-gray-900 rounded-3xl relative overflow-hidden group cursor-pointer">
                        <img src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity" alt="Philosophy" />
                        <div className="relative z-10 p-6 h-full flex flex-col justify-between">
                            <div className="flex justify-end">
                                <div className="bg-white/20 p-2 rounded-full backdrop-blur-md group-hover:bg-white/30 transition-colors">
                                    <ArrowUpRight className="text-white w-4 h-4" />
                                </div>
                            </div>
                            <span className="font-bold text-white text-lg leading-tight">Builder<br />Mindset</span>
                        </div>
                    </a>

                </div>

            </div>
        </section>
    );
}
