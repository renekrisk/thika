import Hero from "../components/Hero";
import { TechMarquee } from "../components/blocks/tech-marquee";
import About from "../components/About";
import Courses from "../components/Courses";
import { Gallery4 } from "../components/blocks/gallery4";
import Footer from "../components/Footer";
import { FadeIn } from "../components/ui/fade-in";

export default function Home() {
    return (
        <main>
            <Hero />
            <TechMarquee />
            <div id="about">
                <FadeIn>
                    <About />
                </FadeIn>
            </div>
            <div id="programs">
                <FadeIn>
                    <Courses />
                </FadeIn>
            </div>
            <div id="careers">
                <FadeIn>
                    <Gallery4 />
                </FadeIn>
            </div>

            {/* Landing Page CTA Seque to Admissions */}
            <section className="relative py-28 text-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop"
                        alt="Tech Collaboration"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gray-900/90"></div>
                </div>

                <FadeIn>
                    <div className="container relative z-10">
                        <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-6">Stop Learning. Start Building.</h2>
                        <p className="text-gray-300 mb-10 max-w-2xl mx-auto text-lg leading-relaxed">
                            Join a community of builders, not just students. Secure your spot in the next cohort.
                        </p>
                        <a href="/apply" className="inline-block bg-white text-gray-900 font-bold py-4 px-10 rounded-full hover:scale-105 hover:shadow-xl transition-all duration-300">
                            Secure Your Spot
                        </a>
                    </div>
                </FadeIn>
            </section>

            <Footer />
        </main>
    )
}
