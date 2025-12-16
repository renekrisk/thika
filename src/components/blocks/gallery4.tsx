"use client";

import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "../ui/button";
import {
    Carousel,
    CarouselApi,
    CarouselContent,
    CarouselItem,
} from "../ui/carousel";

export interface Gallery4Item {
    id: string;
    title: string;
    description: string;
    href: string;
    image: string;
    details: {
        salary: string;
        growth: string;
        skills: string[];
        dayInLife: string;
    };
}

const data: Gallery4Item[] = [
    {
        id: "role-1",
        title: "Full Stack Developer",
        description:
            "Build the future of the web. Master both frontend and backend technologies to create complete digital solutions.",
        href: "#",
        image:
            "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2072&auto=format&fit=crop",
        details: {
            salary: "KES 120,000 - 350,000 / month",
            growth: "High (22% annual growth)",
            skills: ["React/Next.js", "Node.js", "PostgreSQL", "System Architecture"],
            dayInLife: "Design user-facing features, optimize database queries, and deploy scalable applications to the cloud.",
        }
    },
    {
        id: "role-2",
        title: "Cyber Security Analyst",
        description:
            "Protect critical infrastructure. Learn to detect threats, mitigate attacks, and secure enterprise networks.",
        href: "#",
        image:
            "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop",
        details: {
            salary: "KES 150,000 - 450,000 / month",
            growth: "Very High (32% annual growth)",
            skills: ["Network Security", "Ethical Hacking", "Incident Response", "Compliance"],
            dayInLife: "Monitor network traffic for anomalies, perform penetration testing to find vulnerabilities, and lead security audits.",
        }
    },
    {
        id: "role-3",
        title: "Data Scientist",
        description:
            "Turn data into insight. Use Python, SQL, and Machine Learning to drive business decisions.",
        href: "#",
        image:
            "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
        details: {
            salary: "KES 180,000 - 500,000 / month",
            growth: "Explosive (AI Driven)",
            skills: ["Python", "Machine Learning", "Data Visualization", "Statistical Analysis"],
            dayInLife: "Build predictive models, clean complex datasets, and present data-driven strategic recommendations to stakeholders.",
        }
    },
    {
        id: "role-4",
        title: "Network Engineer",
        description:
            "Connect the world. Design, implement, and manage complex network systems with Cisco certification.",
        href: "#",
        image:
            "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop",
        details: {
            salary: "KES 100,000 - 250,000 / month",
            growth: "Stable",
            skills: ["CCNA/CCNP", "Network Topology", "Hardware Configuration", "Troubleshooting"],
            dayInLife: "Configure routers and switches, monitor network performance, and ensure 99.9% uptime for critical business systems.",
        }
    },
    {
        id: "role-5",
        title: "Cloud Architect",
        description:
            "Design scalable infrastructure on AWS and Azure. The most in-demand skill in the modern tech ecosystem.",
        href: "#",
        image:
            "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop",
        details: {
            salary: "KES 200,000 - 600,000 / month",
            growth: "High",
            skills: ["AWS/Azure", "Docker/Kubernetes", "DevOps", "Cost Optimization"],
            dayInLife: "Design cloud-native architectures, automate deployment pipelines, and migrate legacy systems to the cloud.",
        }
    },
];

const Gallery4 = ({
    title = "Explore Career Paths",
    description = "Our curriculum is designed to launch you directly into these high-growth roles.",
    items = data,
}: { title?: string, description?: string, items?: Gallery4Item[] }) => {
    const [carouselApi, setCarouselApi] = useState<CarouselApi>();
    const [canScrollPrev, setCanScrollPrev] = useState(false);
    const [canScrollNext, setCanScrollNext] = useState(false);
    const [currentSlide, setCurrentSlide] = useState(0);
    const [selectedRole, setSelectedRole] = useState<Gallery4Item | null>(null);

    useEffect(() => {
        if (!carouselApi) {
            return;
        }
        const updateSelection = () => {
            setCanScrollPrev(carouselApi.canScrollPrev());
            setCanScrollNext(carouselApi.canScrollNext());
            setCurrentSlide(carouselApi.selectedScrollSnap());
        };
        updateSelection();
        carouselApi.on("select", updateSelection);
        return () => {
            carouselApi.off("select", updateSelection);
        };
    }, [carouselApi]);

    return (
        <section className="py-32 bg-gray-50 relative" id="careers">
            <div className="container mx-auto px-6">
                <div className="mb-8 flex items-end justify-between md:mb-14 lg:mb-16">
                    <div className="flex flex-col gap-4">
                        <h2 className="text-3xl font-heading font-medium md:text-5xl text-gray-900">
                            {title}
                        </h2>
                        <p className="max-w-lg text-gray-500">{description}</p>
                    </div>
                    <div className="hidden shrink-0 gap-2 md:flex">
                        <Button
                            size="icon"
                            variant="ghost"
                            onClick={() => {
                                carouselApi?.scrollPrev();
                            }}
                            disabled={!canScrollPrev}
                            className="disabled:pointer-events-auto hover:bg-gray-100"
                        >
                            <ArrowLeft className="size-5" />
                        </Button>
                        <Button
                            size="icon"
                            variant="ghost"
                            onClick={() => {
                                carouselApi?.scrollNext();
                            }}
                            disabled={!canScrollNext}
                            className="disabled:pointer-events-auto hover:bg-gray-100"
                        >
                            <ArrowRight className="size-5" />
                        </Button>
                    </div>
                </div>
            </div>

            <div className="w-full">
                <Carousel
                    setApi={setCarouselApi}
                    opts={{
                        breakpoints: {
                            "(max-width: 768px)": {
                                dragFree: true,
                            },
                        },
                    }}
                >
                    <CarouselContent className="ml-0 2xl:ml-[max(8rem,calc(50vw-700px))] 2xl:mr-[max(0rem,calc(50vw-700px))]">
                        {items.map((item) => (
                            <CarouselItem
                                key={item.id}
                                className="max-w-[320px] pl-[20px] lg:max-w-[360px]"
                            >
                                <div
                                    className="group rounded-xl cursor-pointer"
                                    onClick={() => setSelectedRole(item)}
                                >
                                    <div className="group relative h-full min-h-[27rem] max-w-full overflow-hidden rounded-xl md:aspect-[5/4] lg:aspect-[16/9] shadow-md transition-shadow hover:shadow-xl">
                                        <img
                                            src={item.image}
                                            alt={item.title}
                                            className="absolute h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                                        />
                                        <div className="absolute inset-0 h-full bg-gradient-to-t from-gray-900/90 via-gray-900/40 to-transparent" />
                                        <div className="absolute inset-x-0 bottom-0 flex flex-col items-start p-6 text-white md:p-8">
                                            <div className="mb-2 pt-4 text-xl font-heading font-semibold md:mb-3 md:pt-4 lg:pt-4">
                                                {item.title}
                                            </div>
                                            <div className="mb-8 line-clamp-2 md:mb-12 lg:mb-9 text-gray-200 text-sm">
                                                {item.description}
                                            </div>
                                            <div className="flex items-center text-sm font-medium text-[var(--color-cyan)]">
                                                Explore Role{" "}
                                                <ArrowRight className="ml-2 size-5 transition-transform group-hover:translate-x-1" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                </Carousel>

                {/* Dots Navigation */}
                <div className="mt-8 flex justify-center gap-2">
                    {items.map((_, index) => (
                        <button
                            key={index}
                            className={`h-2 w-2 rounded-full transition-all duration-300 ${currentSlide === index ? "bg-[var(--primary)] w-8" : "bg-gray-300 hover:bg-gray-400"
                                }`}
                            onClick={() => carouselApi?.scrollTo(index)}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>
            </div>

            {/* Role Details Modal */}
            {selectedRole && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in" onClick={() => setSelectedRole(null)}>
                    <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto relative shadow-2xl animate-fade-in-up" onClick={(e) => e.stopPropagation()}>

                        {/* Modal Header Image */}
                        <div className="relative h-48 w-full">
                            <img src={selectedRole.image} className="w-full h-full object-cover" alt={selectedRole.title} />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                            <button
                                onClick={() => setSelectedRole(null)}
                                className="absolute top-4 right-4 bg-white/20 hover:bg-white/40 p-2 rounded-full text-white transition-colors"
                            >
                                <X size={20} />
                            </button>
                            <h3 className="absolute bottom-6 left-6 text-3xl font-heading font-bold text-white shadow-sm">
                                {selectedRole.title}
                            </h3>
                        </div>

                        {/* Modal Content */}
                        <div className="p-8 space-y-8">

                            <div>
                                <p className="text-lg text-gray-600 leading-relaxed font-medium">
                                    {selectedRole.description}
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
                                    <h4 className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-2">Estimated Salary</h4>
                                    <p className="text-xl font-bold text-gray-900">{selectedRole.details.salary}</p>
                                </div>
                                <div className="bg-green-50 p-6 rounded-2xl border border-green-100">
                                    <h4 className="text-xs font-bold uppercase tracking-widest text-green-600 mb-2">Growth Potential</h4>
                                    <p className="text-xl font-bold text-gray-900">{selectedRole.details.growth}</p>
                                </div>
                            </div>

                            <div>
                                <h4 className="text-lg font-bold text-gray-900 mb-4">Key Skills You'll Master</h4>
                                <div className="flex flex-wrap gap-2">
                                    {selectedRole.details.skills.map(skill => (
                                        <span key={skill} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium border border-gray-200">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <h4 className="text-lg font-bold text-gray-900 mb-4">A Day in the Life</h4>
                                <p className="text-gray-600 leading-relaxed">
                                    {selectedRole.details.dayInLife}
                                </p>
                            </div>

                            <div className="pt-6 border-t border-gray-100">
                                <a href="/apply" onClick={() => setSelectedRole(null)} className="w-full flex items-center justify-center gap-2 bg-black text-white font-bold h-14 rounded-xl hover:bg-gray-800 transition-all">
                                    Start Your Application <ArrowRight size={18} />
                                </a>
                            </div>

                        </div>

                    </div>
                </div>
            )}

        </section>
    );
};

export { Gallery4 };
