import { programs } from '../data/programs';
import { BadgeCheck, Clock, Calendar } from 'lucide-react';

export default function Courses() {
    return (
        <section className="py-24 bg-gray-50" id="programs">
            <div className="container">

                <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-gray-200 pb-8">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-4 tracking-tight">Specialized Tracks</h2>
                        <p className="text-gray-500 max-w-xl">Intensive, project-based curriculums designed to build specific market-ready skills. Pick a lane and master it.</p>
                    </div>
                    <div className="mt-4 md:mt-0">
                        <span className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-full text-sm font-medium text-gray-600">
                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                            Enrollment Open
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

                                    <a href="/apply" className="btn bg-gray-900 text-white w-full justify-center rounded-lg hover:bg-black transition-colors">
                                        Apply for Program
                                    </a>
                                </div>

                                {/* Vertical Divider (Desktop) */}
                                <div className="hidden lg:block w-px bg-gray-100 self-stretch"></div>

                                {/* Modules & Tools - Combined Column */}
                                <div className="lg:w-2/3 flex flex-col justify-between">

                                    <div>
                                        {/* Premium Capstone Header */}
                                        <div className="mb-8 pb-8 border-b border-gray-100">
                                            <span className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-2 block">Capstone Project</span>
                                            <h4 className="text-xl md:text-2xl font-serif font-bold text-gray-900">{program.project}</h4>
                                        </div>

                                        <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wide mb-6">Core Curriculum</h4>
                                        <ul className="grid md:grid-cols-2 gap-x-8 gap-y-4 mb-10">
                                            {program.modules.map((mod, i) => (
                                                <li key={i} className="flex items-start gap-3 text-sm text-gray-600">
                                                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0"></span>
                                                    {mod}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className="flex flex-col md:flex-row justify-between items-end gap-8">
                                        {/* Career Roles (Integrated) */}
                                        <div>
                                            <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">Target Roles</h4>
                                            <div className="flex flex-wrap gap-2">
                                                {(program.roles || []).map((role, i) => (
                                                    <span key={i} className="text-xs font-medium text-gray-500 bg-gray-50 border border-gray-200 px-2.5 py-1 rounded-md">
                                                        {role}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Tech Stack */}
                                        <div>
                                            <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4 text-right">Tech Stack</h4>
                                            <div className="flex items-center -space-x-4 hover:space-x-1 transition-all duration-300">
                                                {program.tools.map((tool, i) => (
                                                    <div key={i} className="group/tool relative transition-all duration-300 hover:z-10 hover:scale-110">
                                                        <div className="w-10 h-10 rounded-full border-2 border-white bg-gray-50 flex items-center justify-center relative shadow-sm group-hover/tool:shadow-md hover:bg-white">
                                                            <img
                                                                src={tool.logo}
                                                                alt={tool.name}
                                                                className="w-5 h-5 object-contain grayscale opacity-70 group-hover/tool:grayscale-0 group-hover/tool:opacity-100 transition-all"
                                                            />
                                                        </div>
                                                        <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] bg-gray-900 text-white px-2 py-0.5 rounded opacity-0 group-hover/tool:opacity-100 transition-opacity whitespace-nowrap z-20 pointer-events-none">
                                                            {tool.name}
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                </div>

                            </div>
                            {/* No footer anymore */}
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
