import { ArrowRight, Loader2, Lock, CheckCircle2 } from 'lucide-react';
import { useState, useEffect } from 'react';

interface RegistrationProps {
    initialMode?: 'register' | 'login';
}

export default function Registration({ initialMode = 'register' }: RegistrationProps) {
    const [authMode, setAuthMode] = useState<'register' | 'login'>(initialMode);
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    useEffect(() => {
        setAuthMode(initialMode);
    }, [initialMode]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            if (authMode === 'register') {
                setIsSuccess(true);
            }
        }, 2000);
    };

    if (isSuccess) {
        return (
            <section id="register" className="py-24 bg-gray-50 flex items-center justify-center min-h-[600px] animate-fade-in">
                <div className="bg-white p-12 rounded-3xl shadow-xl text-center max-w-md w-full">
                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle2 size={40} />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Account Created!</h2>
                    <p className="text-gray-500 mb-8">Your student profile has been set up successfully. You can now log in to the portal to complete your application.</p>
                    <button onClick={() => { setIsSuccess(false); setAuthMode('login'); }} className="w-full bg-black text-white font-bold h-12 rounded-xl hover:bg-gray-800 transition-all">
                        Proceed to Login
                    </button>
                </div>
            </section>
        );
    }

    return (
        <section className="py-24 bg-gray-50 flex items-center justify-center min-h-screen">
            <div className="container max-w-5xl">

                <div className="bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row min-h-[600px]">

                    {/* Left Panel: Context & Info */}
                    <div className="md:w-5/12 bg-gray-900 text-white p-12 flex flex-col justify-between relative overflow-hidden">
                        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-20"></div>
                        <div className="relative z-10">
                            <h3 className="text-3xl font-heading font-bold mb-4">
                                {authMode === 'register' ? 'Join the Innovators.' : 'Welcome Back.'}
                            </h3>
                            <p className="text-gray-400 leading-relaxed">
                                {authMode === 'register'
                                    ? 'Create your student account to access the application portal, schedule interviews, and track your admission status.'
                                    : 'Log in to continue your application or access student resources.'}
                            </p>
                        </div>
                        <div className="relative z-10">
                            <div className="flex items-center gap-3 text-sm text-gray-400">
                                <Lock size={16} />
                                <span>Secure SSL Encryption</span>
                            </div>
                        </div>
                    </div>

                    {/* Right Panel: Form */}
                    <div className="md:w-7/12 p-12 flex flex-col justify-center">

                        <div className="flex justify-end mb-8">
                            <div className="bg-gray-100 p-1 rounded-lg inline-flex">
                                <button
                                    onClick={() => setAuthMode('login')}
                                    className={`px-6 py-2 rounded-md text-sm font-bold transition-all ${authMode === 'login' ? 'bg-white shadow-sm text-black' : 'text-gray-500 hover:text-black'}`}
                                >
                                    Log In
                                </button>
                                <button
                                    onClick={() => setAuthMode('register')}
                                    className={`px-6 py-2 rounded-md text-sm font-bold transition-all ${authMode === 'register' ? 'bg-white shadow-sm text-black' : 'text-gray-500 hover:text-black'}`}
                                >
                                    Create Account
                                </button>
                            </div>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-5 max-w-md mx-auto w-full">

                            {authMode === 'register' && (
                                <div className="grid grid-cols-2 gap-4 animate-fade-in">
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold uppercase text-gray-500">First Name</label>
                                        <input required type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-black outline-none transition-all" placeholder="Jane" />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold uppercase text-gray-500">Last Name</label>
                                        <input required type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-black outline-none transition-all" placeholder="Doe" />
                                    </div>
                                </div>
                            )}

                            <div className="space-y-1">
                                <label className="text-xs font-bold uppercase text-gray-500">Email Address</label>
                                <input required type="email" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-black outline-none transition-all" placeholder="name@example.com" />
                            </div>

                            {authMode === 'register' && (
                                <div className="grid grid-cols-2 gap-4 animate-fade-in">
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold uppercase text-gray-500">Phone</label>
                                        <input required type="tel" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-black outline-none transition-all" placeholder="07..." />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold uppercase text-gray-500">National ID</label>
                                        <input required type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-black outline-none transition-all" placeholder="12345678" />
                                    </div>
                                </div>
                            )}

                            <div className="space-y-1">
                                <label className="text-xs font-bold uppercase text-gray-500">Password</label>
                                <input required type="password" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-black outline-none transition-all" placeholder="••••••••" />
                            </div>

                            <button disabled={isLoading} className="w-full bg-black text-white font-bold h-14 rounded-xl hover:bg-gray-800 active:scale-[0.98] transition-all flex items-center justify-center gap-2 group mt-4">
                                {isLoading ? <Loader2 className="animate-spin" /> : (
                                    <>
                                        {authMode === 'register' ? 'Create Student Account' : 'Access Portal'}
                                        <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                                    </>
                                )}
                            </button>

                        </form>

                    </div>

                </div>

            </div>
        </section>
    );
}
