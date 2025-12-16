
import { ArrowLeft, Loader2, CheckCircle2, Star } from "lucide-react";
import { useState } from "react";
import { FadeIn } from "../components/ui/fade-in";

export default function Apply() {
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setTimeout(() => setIsLoading(false), 2000);
    };

    return (
        <div className="min-h-screen bg-white flex flex-col md:flex-row">

            {/* Left Panel: Immersive Visual */}
            <div className="hidden md:flex md:w-1/2 lg:w-5/12 bg-gray-900 relative overflow-hidden flex-col justify-between p-12 text-white">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1555099962-4199c345e5dd?q=80&w=2070&auto=format&fit=crop"
                        alt="Coding setup"
                        className="w-full h-full object-cover opacity-40 mix-blend-overlay"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent"></div>
                </div>

                <div className="relative z-10">
                    <div className="font-bold text-xl tracking-tighter flex items-center gap-2">
                        Thika IT Centre.
                    </div>
                </div>

                <div className="relative z-10 space-y-8">
                    <div>
                        <div className="flex gap-1 mb-4 text-yellow-400">
                            {[1, 2, 3, 4, 5].map(i => <Star key={i} size={16} fill="currentColor" />)}
                        </div>
                        <blockquote className="text-2xl font-medium leading-relaxed mb-4">
                            "I stopped treating code like a subject and started treating it like a job. That mindset shift changed everything for me."
                        </blockquote>
                        <div>
                            <div className="font-bold">Mary W.</div>
                            <div className="text-gray-400 text-sm">Alumni, Class of 2024</div>
                        </div>
                    </div>

                    <div className="pt-8 border-t border-gray-800">
                        <div className="flex items-center gap-4 text-sm font-medium text-gray-300">
                            <span className="flex items-center gap-2"><CheckCircle2 className="text-blue-500" size={16} /> Practical Skills</span>
                            <span className="flex items-center gap-2"><CheckCircle2 className="text-blue-500" size={16} /> Career Focused</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Panel: Form */}
            <div className="flex-1 flex flex-col items-center justify-center p-6 md:p-12 relative">
                <div className="w-full max-w-[440px]">
                    <FadeIn delay={0.1}>
                        <div className="mb-10">
                            <a href="/" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 transition-colors mb-8 group">
                                <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Home
                            </a>
                            <h1 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mb-3 tracking-tight">Start Your Application</h1>
                            <p className="text-gray-500 text-lg">Take the first step towards a career in engineering.</p>
                        </div>
                    </FadeIn>

                    <FadeIn delay={0.2}>
                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div className="grid grid-cols-2 gap-5">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase text-gray-500 tracking-wider">First Name</label>
                                    <input required type="text" className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-black/5 focus:border-black outline-none transition-all placeholder:text-gray-400 font-medium" placeholder="Jane" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase text-gray-500 tracking-wider">Last Name</label>
                                    <input required type="text" className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-black/5 focus:border-black outline-none transition-all placeholder:text-gray-400 font-medium" placeholder="Doe" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase text-gray-500 tracking-wider">Email Address</label>
                                <input required type="email" className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-black/5 focus:border-black outline-none transition-all placeholder:text-gray-400 font-medium" placeholder="jane@example.com" />
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase text-gray-500 tracking-wider">Select Program</label>
                                <select className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-black/5 focus:border-black outline-none transition-all text-gray-900 font-medium appearance-none">
                                    <option>Full Stack Engineering</option>
                                    <option>Data Science & AI</option>
                                    <option>Cybersecurity Operations</option>
                                    <option>Cloud Architecture</option>
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase text-gray-500 tracking-wider">Password</label>
                                <input required type="password" className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-black/5 focus:border-black outline-none transition-all placeholder:text-gray-400 font-medium" placeholder="••••••••" />
                            </div>

                            <button disabled={isLoading} className="w-full bg-black text-white font-bold h-14 rounded-xl hover:bg-gray-800 hover:scale-[1.01] active:scale-[0.98] transition-all flex items-center justify-center gap-2 mt-4 shadow-xl shadow-black/10">
                                {isLoading ? <Loader2 className="animate-spin" size={20} /> : "Create Application Account"}
                            </button>
                        </form>
                    </FadeIn>

                    <FadeIn delay={0.3}>
                        <div className="mt-8 text-center">
                            <p className="text-sm text-gray-500">
                                Already have an account? <a href="/portal" className="text-black font-bold hover:underline decoration-2 underline-offset-4">Log in</a>
                            </p>
                        </div>
                    </FadeIn>
                </div>
            </div>
        </div>
    );
}
