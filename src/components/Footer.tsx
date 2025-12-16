import { MapPin, Phone, Mail, Instagram, Facebook, Twitter, Linkedin, ArrowRight } from 'lucide-react';


export default function Footer() {
    return (
        <footer className="bg-black border-t border-gray-900 pt-20 pb-10 text-white" id="contact">
            <div className="container">

                {/* Newsletter */}
                <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-20 border-b border-gray-900 pb-20">
                    <div className="max-w-xl">
                        <h3 className="text-3xl font-heading font-bold mb-4">Join our community.</h3>
                        <p className="text-gray-400">Get the latest updates on technology trends, upcoming cohorts, and free workshops delivered to your inbox.</p>
                    </div>
                    <div className="w-full md:w-auto">
                        <form className="flex w-full md:w-96">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="bg-gray-900 border border-gray-800 text-white px-4 py-3 rounded-l-lg w-full focus:outline-none focus:border-gray-700 transition-colors placeholder:text-gray-600"
                            />
                            <button className="bg-white text-black font-bold px-6 py-3 rounded-r-lg hover:bg-gray-200 transition-colors">
                                <ArrowRight size={20} />
                            </button>
                        </form>
                    </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-5 gap-8 lg:gap-12 mb-20">

                    {/* Identity */}
                    <div className="col-span-2 md:col-span-1">
                        <a href="#" className="flex items-center gap-2 mb-6">
                            <span className="font-heading font-extrabold text-xl tracking-tighter text-white">
                                THIKA IT CENTRE<span className="text-[var(--primary)]">.</span>
                            </span>
                        </a>
                        <p className="text-xs text-gray-500 leading-relaxed mb-6 max-w-[200px]">
                            We engineer the next generation of African technology leaders through practical, project-based learning.
                        </p>
                        <div className="flex gap-3">
                            {[Instagram, Facebook, Twitter, Linkedin].map((Icon, i) => (
                                <a key={i} href="#" className="w-8 h-8 rounded-full bg-gray-900 flex items-center justify-center text-gray-400 hover:bg-white hover:text-black transition-all">
                                    <Icon size={14} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Schools */}
                    <div>
                        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">Schools</h4>
                        <ul className="space-y-3">
                            {['Software Engineering', 'Data Science & AI', 'Cyber Security', 'Cloud Computing', 'Network Engineering', 'Mobile Development'].map((item) => (
                                <li key={item}>
                                    <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">{item}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Institution */}
                    <div>
                        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">Institution</h4>
                        <ul className="space-y-3">
                            {['About Us', 'Our Philosophy', 'The Methodology', 'Admissions', 'Placement Report', 'Careers at Thika'].map((item) => (
                                <li key={item}>
                                    <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">{item}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Resources */}
                    <div>
                        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">Resources</h4>
                        <ul className="space-y-3">
                            {['Student Portal', 'Alumni Network', 'Events Calendar', 'Tech Blog', 'FAQs', 'Support'].map((item) => (
                                <li key={item}>
                                    <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">{item}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">Connect</h4>
                        <ul className="space-y-4">
                            <li>
                                <div className="flex items-start gap-3">
                                    <MapPin className="text-gray-600 mt-0.5" size={16} />
                                    <div className="text-sm text-gray-400">
                                        <p className="text-white font-medium mb-1">Thika Campus</p>
                                        <p>Kenyatta Highway, Next to Naivas. 2nd Floor.</p>
                                    </div>
                                </div>
                            </li>
                            <li>
                                <div className="flex items-center gap-3">
                                    <Phone className="text-gray-600" size={16} />
                                    <span className="text-sm text-gray-400">0721-346176</span>
                                </div>
                            </li>
                            <li>
                                <div className="flex items-center gap-3">
                                    <Mail className="text-gray-600" size={16} />
                                    <span className="text-sm text-gray-400">info@thikaitcentre.co.ke</span>
                                </div>
                            </li>
                        </ul>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="border-t border-gray-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-600">
                    <p>© 2026 Thika IT Centre. All rights reserved.</p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-gray-400">Privacy Policy</a>
                        <a href="#" className="hover:text-gray-400">Terms of Service</a>
                        <a href="#" className="hover:text-gray-400">Cookie Settings</a>
                    </div>
                </div>

            </div>
        </footer>
    );
}
