import Navbar from "../components/Navbar";
import { ArrowLeft, Loader2 } from "lucide-react";
import { useState } from "react";

export default function Portal() {
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setTimeout(() => setIsLoading(false), 2000);
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Navbar />

            <div className="flex-1 flex flex-col items-center justify-center py-24 px-4">

                <div className="w-full max-w-[420px]">

                    {/* Header */}
                    <div className="mb-8 text-center">
                        <h1 className="text-3xl font-heading font-bold text-gray-900 mb-2">Student portal login</h1>
                        <p className="text-gray-500">Access your dashboard and resources.</p>
                    </div>

                    {/* Card */}
                    <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100">
                        <form onSubmit={handleSubmit} className="space-y-5">

                            <div className="space-y-1.5">
                                <label className="text-sm font-bold text-gray-700">Email Address</label>
                                <input required type="email" className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all placeholder:text-gray-300" placeholder="name@example.com" />
                            </div>

                            <div className="space-y-1.5">
                                <div className="flex justify-between items-center">
                                    <label className="text-sm font-bold text-gray-700">Password</label>
                                    <a href="#" className="text-xs font-semibold text-blue-600 hover:text-blue-700">Forgot password?</a>
                                </div>
                                <input required type="password" className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all placeholder:text-gray-300" placeholder="••••••••" />
                            </div>

                            <button disabled={isLoading} className="w-full bg-black text-white font-bold h-12 rounded-xl hover:bg-gray-800 active:scale-[0.98] transition-all flex items-center justify-center gap-2 mt-4">
                                {isLoading ? <Loader2 className="animate-spin" size={20} /> : "Log In"}
                            </button>

                        </form>

                        <div className="mt-8 pt-6 border-t border-gray-50 text-center">
                            <p className="text-sm text-gray-500">
                                New student? <a href="/apply" className="text-black font-bold hover:underline">Apply now</a>
                            </p>
                        </div>
                    </div>

                    <div className="mt-8 text-center">
                        <a href="/" className="text-sm text-gray-400 hover:text-gray-600 flex items-center justify-center gap-2">
                            <ArrowLeft size={14} /> Back to Home
                        </a>
                    </div>

                </div>

            </div>
        </div>
    );
}
