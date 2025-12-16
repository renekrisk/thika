import { Marquee } from "../ui/marquee"

const logos = [
    { name: "Google", src: "/logos/google.png" },
    { name: "Microsoft Teams", src: "/logos/teams.png" },
    { name: "Moodle", src: "/logos/moodle.png" },
    { name: "Zeraki", src: "/logos/zeraki.png" },
    { name: "MKU", src: "/logos/mku.png" },
    { name: "Vodafone", src: "/logos/voda.png" },
    { name: "Ink", src: "/logos/ink.png" },
];

export function TechMarquee() {
    return (
        <div className="py-10 bg-white border-b border-gray-100">
            <div className="container text-center mb-8">
                <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Our Partners</p>
            </div>
            <Marquee speed={100}>
                {logos.map((logo, index) => (
                    <div
                        key={index}
                        className="relative h-16 w-32 mx-8 flex items-center justify-center grayscale hover:grayscale-0 opacity-70 hover:opacity-100 transition-all duration-300 cursor-pointer"
                    >
                        <img src={logo.src} alt={logo.name} className="max-h-full max-w-full object-contain" />
                    </div>
                ))}
                {/* Duplicate for seamless loop */}
                {logos.map((logo, index) => (
                    <div
                        key={`dup-${index}`}
                        className="relative h-16 w-32 mx-8 flex items-center justify-center grayscale hover:grayscale-0 opacity-70 hover:opacity-100 transition-all duration-300 cursor-pointer"
                    >
                        <img src={logo.src} alt={logo.name} className="max-h-full max-w-full object-contain" />
                    </div>
                ))}
            </Marquee>
        </div>
    )
}
