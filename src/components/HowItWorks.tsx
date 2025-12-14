export default function HowItWorks() {
    const steps = [
        { num: '01', title: 'Create Account', desc: 'Sign up on our student portal.' },
        { num: '02', title: 'Choose Course', desc: 'Browse and select your track.' },
        { num: '03', title: 'Apply Online', desc: 'Submit your details.' },
        { num: '04', title: 'Start Training', desc: 'Join online or guided sessions.' },
    ];

    return (
        <section className="section bg-white" id="how-it-works">
            <div className="container">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Your Path to Success</h2>
                    <p className="text-[var(--text-muted)]">Simple steps to launch your tech career.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
                    {/* Connector Line (Desktop) */}
                    <div className="hidden lg:block absolute top-[2.5rem] left-[10%] right-[10%] h-0.5 bg-gray-100 -z-10"></div>

                    {steps.map((step, idx) => (
                        <div key={idx} className="relative bg-white pt-4 text-center group">
                            <div className="w-20 h-20 mx-auto bg-white border-4 border-gray-50 rounded-full flex items-center justify-center text-xl font-bold text-[var(--color-blue)] mb-6 shadow-sm group-hover:border-[var(--color-cyan)] group-hover:scale-110 transition-all duration-300">
                                {step.num}
                            </div>
                            <h3 className="text-lg font-bold mb-2">{step.title}</h3>
                            <p className="text-sm text-gray-500">{step.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
