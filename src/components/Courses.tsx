import { programs } from '../data/programs';
import { BadgeCheck, Clock, Calendar } from 'lucide-react';

export default function Courses() {
    return (
        <section className="py-24 bg-gray-50" id="programs">
            <div className="container">

                <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-gray-200 pb-8">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-4 tracking-tight">Academic Programs</h2>
                        <p className="text-gray-500 max-w-xl">Intensive, skill-based tracks designed for immediate industry application.</p>
                    </div>
                    <div className="mt-4 md:mt-0">
                        <span className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-full text-sm font-medium text-gray-600">
                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                            Next Intake: Jan 12th, 2026
                        </span>
                    </div>
                </div>

                <div className="grid gap-8">
                    {programs.map((program) => (
                        <div key={program.id} className="group bg-white border border-gray-200 hover:border-gray-300 transition-all p-8 md:p-10 shadow-sm hover:shadow-md rounded-xl">
                            <div className="flex flex-col lg:flex-row gap-10">

                                {/* Header Info */}
                                <div className="lg:w-1/3">
                                    <div className="text-xs font-bold text-[var(--primary)] uppercase tracking-wider mb-3">{program.category}</div>
                                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">{program.title}</h3>
                                    <p className="text-gray-600 mb-6 leading-relaxed text-sm">
                                        {program.description}
                                    </p>

                                    <div className="space-y-3 mb-8">
                                        <div className="flex items-center gap-3 text-sm text-gray-700">
                                            <Clock size={16} className="text-gray-400" />
                                            <span className="font-semibold">{program.duration}</span>
                                        </div>
                                        <div className="flex items-center gap-3 text-sm text-gray-700">
                                            <Calendar size={16} className="text-gray-400" />
                                            <span>{program.schedule}</span>
                                        </div>
                                        <div className="flex items-center gap-3 text-sm text-gray-700">
                                            <BadgeCheck size={16} className="text-gray-400" />
                                            <span className="italic">{program.certification}</span>
                                        </div>
                                    </div>

                                    <div className="text-lg font-bold text-gray-900 mb-6">{program.price}</div>

                                    <a href="#register" className="btn bg-gray-900 text-white w-full justify-center rounded-lg hover:bg-black transition-colors">
                                        Apply for Program
                                    </a>
                                </div>

                                {/* Vertical Divider (Desktop) */}
                                <div className="hidden lg:block w-px bg-gray-100 self-stretch"></div>

                                {/* Modules & Tools */}
                                <div className="lg:w-2/3 flex flex-col md:flex-row gap-10">

                                    {/* Curriculum List */}
                                    <div className="flex-1">
                                        <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wide mb-6">Core Modules</h4>
                                        <ul className="space-y-4">
                                            {program.modules.map((mod, i) => (
                                                <li key={i} className="flex items-start gap-3 text-sm text-gray-600">
                                                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-300 group-hover:bg-[var(--primary)] transition-colors"></span>
                                                    {mod}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    {/* Tools Stack */}
                                    <div className="flex-1">
                                        <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wide mb-6">Technologies & Tools</h4>
                                        <div className="grid grid-cols-2 gap-4">
                                            {program.tools.map((tool, i) => (
                                                <div key={i} className="flex items-center gap-3 p-3 border border-gray-100 rounded-lg bg-gray-50/50">
                                                    <img src={tool.logo} alt={tool.name} className="w-8 h-8 object-contain" />
                                                    <span className="text-sm font-medium text-gray-700">{tool.name}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                </div>

                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
