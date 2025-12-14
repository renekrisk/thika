import { ArrowRight, CheckCircle2, User, BookOpen, Calendar, Bell, Loader2 } from 'lucide-react';
import { useState } from 'react';

export default function Registration() {
    const [activeTab, setActiveTab] = useState<'login' | 'apply'>('apply');
    const [isLogged, setIsLogged] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    // Simulation of login
    const handleAuth = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        // Fake network delay
        setTimeout(() => {
            setIsLoading(false);
            setIsLogged(true);
        }, 1500);
    };

    return (
        <section id="register" className="min-h-screen flex bg-white">

            {/* Left Feature Panel - Immersive */}
            <div className="hidden lg:flex w-1/2 bg-black relative flex-col justify-between p-16 overflow-hidden">
                <div className="absolute inset-0 opacity-40">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                </div>

                <div className="relative z-10">
                    <h2 className="text-white font-heading font-bold text-3xl mb-2">Thika Institute.</h2>
                    <p className="text-gray-400 text-sm tracking-wide uppercase">Excellence in Technology</p>
                </div>

                <div className="relative z-10 max-w-md">
                    <h3 className="text-5xl font-heading font-bold text-white mb-6 leading-tight">
                        Join the next generation of <span className="text-[var(--primary)]">innovators.</span>
                    </h3>
                    <ul className="space-y-4 mb-12">
                        {[
                            "Access to World-Class Labs",
                            "Industry Certified Instructors",
                            "Direct Corporate Placements"
                        ].map((item, i) => (
                            <li key={i} className="flex items-center gap-3 text-gray-300">
                                <CheckCircle2 className="text-[var(--primary)]" size={20} />
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="relative z-10 text-xs text-gray-500">
                    © 2026 Thika Institute of Technology. All rights reserved.
                </div>
            </div>

            {/* Right Panel: Interactive Logic */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-16 bg-gray-50">

                {!isLogged ? (
                    /* AUTH FORM STATE */
                    <div className="w-full max-w-md animate-fade-in">

                        {/* Tabs */}
                        <div className="flex bg-gray-200 p-1 rounded-xl mb-8">
                            <button
                                onClick={() => setActiveTab('apply')}
                                className={`flex-1 py-3 text-sm font-semibold rounded-lg transition-all ${activeTab === 'apply' ? 'bg-white shadow-sm text-black' : 'text-gray-500 hover:text-gray-700'}`}
                            >
                                New Application
                            </button>
                            <button
                                onClick={() => setActiveTab('login')}
                                className={`flex-1 py-3 text-sm font-semibold rounded-lg transition-all ${activeTab === 'login' ? 'bg-white shadow-sm text-black' : 'text-gray-500 hover:text-gray-700'}`}
                            >
                                Student Portal
                            </button>
                        </div>

                        {/* Dynamic Header */}
                        <div className="mb-8">
                            <h1 className="text-3xl font-heading font-bold text-gray-900 mb-2">
                                {activeTab === 'apply' ? 'Start your journey.' : 'Welcome back.'}
                            </h1>
                            <p className="text-gray-500">
                                {activeTab === 'apply' ? 'Create your applicant profile to view courses and schedule exams.' : 'Please enter your student credentials.'}
                            </p>
                        </div>

                        {/* Form */}
                        <form className="space-y-5" onSubmit={handleAuth}>
                            {activeTab === 'apply' && (
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold uppercase text-gray-600">First Name</label>
                                        <input required type="text" className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all" placeholder="Jane" />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold uppercase text-gray-600">Last Name</label>
                                        <input required type="text" className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all" placeholder="Doe" />
                                    </div>
                                </div>
                            )}

                            <div className="space-y-1">
                                <label className="text-xs font-bold uppercase text-gray-600">Email Address</label>
                                <input required type="email" className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all" placeholder="name@example.com" />
                            </div>

                            <div className="space-y-1">
                                <label className="text-xs font-bold uppercase text-gray-600">Password</label>
                                <input required type="password" className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all" placeholder="••••••••" />
                            </div>

                            <button disabled={isLoading} className="w-full bg-black text-white font-bold py-4 rounded-xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group shadow-xl shadow-black/10 disabled:opacity-70 disabled:cursor-not-allowed">
                                {isLoading ? (
                                    <>
                                        <Loader2 className="animate-spin" size={18} /> Processing...
                                    </>
                                ) : (
                                    <>
                                        {activeTab === 'apply' ? 'Create Account' : 'Sign In'}
                                        <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                                    </>
                                )}
                            </button>
                        </form>

                    </div>
                ) : (
                    /* DASHBOARD PREVIEW STATE */
                    <div className="w-full max-w-md animate-fade-in space-y-6">

                        {/* Header */}
                        <div className="flex items-center justify-between mb-8">
                            <div>
                                <h2 className="text-2xl font-bold text-gray-900">Student Portal</h2>
                                <p className="text-sm text-gray-500">Dashboard Overview</p>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
                                <User size={20} className="text-gray-600" />
                            </div>
                        </div>

                        {/* Status Card */}
                        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse"></div>
                                <span className="text-sm font-bold uppercase text-gray-400 tracking-wider">Application Status</span>
                            </div>
                            <div className="text-xl font-bold text-gray-900 mb-2">Pending Review</div>
                            <p className="text-sm text-gray-500 mb-4">Your application for <span className="font-semibold text-black">Full Stack Development</span> has been received. Our admissions team will review it within 24 hours.</p>
                            <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                                <div className="h-full w-[60%] bg-[var(--primary)] rounded-full"></div>
                            </div>
                            <div className="text-xs text-right mt-2 text-gray-400">Step 2 of 3 Completed</div>
                        </div>

                        {/* Quick Actions */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 bg-gray-50 rounded-xl border border-gray-100 hover:border-gray-300 transition-colors cursor-pointer group">
                                <BookOpen size={20} className="text-gray-500 mb-3 group-hover:text-black transition-colors" />
                                <div className="font-bold text-sm text-gray-900">Course Catalog</div>
                            </div>
                            <div className="p-4 bg-gray-50 rounded-xl border border-gray-100 hover:border-gray-300 transition-colors cursor-pointer group">
                                <Calendar size={20} className="text-gray-500 mb-3 group-hover:text-black transition-colors" />
                                <div className="font-bold text-sm text-gray-900">Book Interview</div>
                            </div>
                        </div>

                        {/* Notifications */}
                        <div className="flex items-start gap-4 p-4 bg-blue-50 text-blue-800 rounded-xl text-sm">
                            <Bell size={18} className="mt-0.5 shrink-0" />
                            <div>
                                <span className="font-bold block mb-1">Admission Interview</span>
                                Please check your email to schedule your technical assessment interview.
                            </div>
                        </div>

                        <button onClick={() => setIsLogged(false)} className="text-sm text-gray-400 hover:text-gray-900 underline w-full text-center">
                            Sign Out
                        </button>

                    </div>
                )}

            </div>

        </section>
    );
}
