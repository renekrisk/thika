import { MapPin, Phone, Mail, Instagram, Facebook, Twitter, Linkedin } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-white border-t border-gray-200 pt-20 pb-10" id="contact">
            <div className="container">

                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">

                    {/* Identity */}
                    <div className="md:col-span-5">
                        <a href="#" className="block mb-8">
                            <span className="font-heading font-extrabold text-4xl tracking-tighter text-gray-900">
                                THIKA<span className="text-[var(--primary)]">.</span>
                            </span>
                        </a>
                        <p className="text-xl text-gray-500 font-light leading-relaxed max-w-sm mb-8">
                            Empowering the next generation of African technology leaders through rigorous, industry-aligned education.
                        </p>
                        <div className="flex gap-4">
                            {[Instagram, Facebook, Twitter, Linkedin].map((Icon, i) => (
                                <a key={i} href="#" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-900 hover:bg-black hover:text-white transition-all">
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="md:col-span-3">
                        <h4 className="font-bold text-gray-900 uppercase tracking-wider mb-6">Institute</h4>
                        <ul className="space-y-4">
                            {['About Us', 'Academic Programs', 'Admissions', 'Student Portal', 'Alumni Network', 'Careers'].map((item) => (
                                <li key={item}>
                                    <a href="#" className="text-gray-500 hover:text-black transition-colors">{item}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact - The "Admissions Office" Feel */}
                    <div className="md:col-span-4">
                        <h4 className="font-bold text-gray-900 uppercase tracking-wider mb-6">Admissions Office</h4>
                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <MapPin className="text-[var(--primary)] mt-1" size={24} />
                                <div>
                                    <p className="font-bold text-gray-900">Main Campus</p>
                                    <p className="text-gray-500">Thika Town, Kenyatta Highway<br />Next to Naivas, 2nd Floor</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <Phone className="text-[var(--primary)] mt-1" size={24} />
                                <div>
                                    <p className="font-bold text-gray-900">Call Us</p>
                                    <p className="text-gray-500">0721-346176 (Admissions)</p>
                                    <p className="text-gray-500">0700-123456 (General)</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <Mail className="text-[var(--primary)] mt-1" size={24} />
                                <div>
                                    <p className="font-bold text-gray-900">Email</p>
                                    <p className="text-gray-500">admissions@thikatech.ac.ke</p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
                    <p>© 2026 Thika Institute of Technology. All rights reserved.</p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-gray-900">Privacy Policy</a>
                        <a href="#" className="hover:text-gray-900">Terms of Service</a>
                        <a href="#" className="hover:text-gray-900">Sitemap</a>
                    </div>
                </div>

            </div>
        </footer>
    );
}
