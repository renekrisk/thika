import { FadeIn } from "../components/ui/fade-in";
import Footer from "../components/Footer";
import { Clock, GitPullRequest, MessageSquare, Trello } from 'lucide-react';

export default function Methodology() {
    return (
        <main>
            <section className="pt-40 pb-20 lg:pt-56 lg:pb-32 bg-gray-900 text-white min-h-[70vh] relative overflow-hidden flex items-end">
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2032&auto=format&fit=crop"
                        className="w-full h-full object-cover opacity-30"
                        alt="Agile Workspace"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/60 to-transparent"></div>
                </div>

                <div className="container relative z-10">
                    <FadeIn>
                        <div className="flex items-center gap-3 mb-4">
                            <Clock className="text-green-400" />
                            <span className="text-green-400 font-bold uppercase tracking-widest text-sm">Professional Workflow</span>
                        </div>
                        <h1 className="text-5xl lg:text-7xl font-heading font-bold mb-6 text-white">
                            Simulated Work Environment.
                        </h1>
                        <p className="text-xl text-gray-300 max-w-2xl leading-relaxed">
                            We don't just teach you how to write code; we teach you how to work.
                            Standups, tickets, merge conflicts, and deadlines—welcome to the industry.
                        </p>
                    </FadeIn>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="container">
                    <FadeIn>
                        <div className="max-w-4xl mx-auto text-center mb-16">
                            <h2 className="text-3xl font-heading font-bold mb-6 text-gray-900">The Daily Grind</h2>
                            <p className="text-gray-600 text-lg">
                                We mirror the rhythm of a tech startup. You'll use industry-standard tools (Jira, GitHub, Slack) to manage your work and collaborate.
                            </p>
                        </div>
                    </FadeIn>

                    <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
                        <FadeIn delay={0.2}>
                            <div className="bg-gray-50 border-l-4 border-blue-600 p-8 rounded-r-2xl">
                                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                                    <MessageSquare className="w-5 h-5 text-blue-600" />
                                    Async Deep Work
                                </h3>
                                <p className="text-gray-600 mb-4">
                                    Focus blocks are critical. Use our platform for structured learning, but spend most of your time in your editor solving real engineering problems.
                                </p>
                            </div>
                        </FadeIn>

                        <FadeIn delay={0.3}>
                            <div className="bg-gray-50 border-l-4 border-purple-600 p-8 rounded-r-2xl">
                                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                                    <Trello className="w-5 h-5 text-purple-600" />
                                    The Thika Hub
                                </h3>
                                <p className="text-gray-600 mb-4">
                                    The Hub is your office. Attend daily standups, participate in sprint planning, and pair program with peers to unblock complex tasks.
                                </p>
                            </div>
                        </FadeIn>

                        <FadeIn delay={0.4}>
                            <div className="bg-gray-50 border-l-4 border-orange-600 p-8 rounded-r-2xl">
                                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                                    <GitPullRequest className="w-5 h-5 text-orange-600" />
                                    Merge Requests
                                </h3>
                                <p className="text-gray-600 mb-4">
                                    You can't ship broken code. Your work is reviewed by mentors and peers. You'll learn to give and receive constructive feedback.
                                </p>
                            </div>
                        </FadeIn>

                        <FadeIn delay={0.5}>
                            <div className="bg-gray-50 border-l-4 border-green-600 p-8 rounded-r-2xl">
                                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                                    <Clock className="w-5 h-5 text-green-600" />
                                    Professional Branding
                                </h3>
                                <p className="text-gray-600 mb-4">
                                    Your GitHub profile is your CV. By the end of the program, you'll have a contribution graph that proves you show up and ship code.
                                </p>
                            </div>
                        </FadeIn>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-gray-900 text-white border-t border-gray-800">
                <div className="container text-center">
                    <FadeIn>
                        <h2 className="text-3xl font-heading font-bold mb-8">The Competency Ladder</h2>
                        <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-0">
                            <div className="w-48 h-48 rounded-full border-4 border-gray-700 flex flex-col items-center justify-center p-4 bg-gray-800 relative z-10">
                                <div className="text-2xl font-bold text-gray-400">Junior</div>
                                <div className="text-xs text-gray-500 mt-2">Executes defined tickets</div>
                            </div>
                            <div className="hidden md:block w-24 h-2 bg-gray-700"></div>
                            <div className="w-48 h-48 rounded-full border-4 border-blue-600 flex flex-col items-center justify-center p-4 bg-gray-800 relative z-10 shadow-[0_0_30px_rgba(37,99,235,0.3)] scale-110">
                                <div className="text-2xl font-bold text-white">Mid-Level</div>
                                <div className="text-xs text-blue-200 mt-2">Solves ambiguous problems</div>
                            </div>
                            <div className="hidden md:block w-24 h-2 bg-gray-700"></div>
                            <div className="w-48 h-48 rounded-full border-4 border-gray-700 flex flex-col items-center justify-center p-4 bg-gray-800 relative z-10">
                                <div className="text-2xl font-bold text-gray-400">Senior</div>
                                <div className="text-xs text-gray-500 mt-2">Architects scalable systems</div>
                            </div>
                        </div>
                        <p className="mt-12 text-gray-400 max-w-2xl mx-auto">
                            Our goal is to push you towards <strong>Mid-Level</strong> autonomy. Employers hire problem solvers, not just typists.
                        </p>
                    </FadeIn>
                </div>
            </section>

            <Footer />
        </main>
    );
}
