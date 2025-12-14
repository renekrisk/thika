"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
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
}

export interface Gallery4Props {
    title?: string;
    description?: string;
    items?: Gallery4Item[];
}

const data = [
    {
        id: "story-1",
        title: "Mercy K. - Junior Developer at Fintech Co.",
        description:
            "From zero coding knowledge to a full-time role in just 4 months. Mercy mastered React and Node.js through our intensive bootcamp.",
        href: "#",
        image:
            "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1080&auto=format&fit=crop",
    },
    {
        id: "story-2",
        title: "John O. - Cyber Defense Analyst",
        description:
            "John transitioned from a sales role to cybersecurity. He passed his CompTIA Security+ exam on the first try after our guided prep.",
        href: "#",
        image:
            "https://images.unsplash.com/photo-1556155092-490a1ba16284?q=80&w=1080&auto=format&fit=crop",
    },
    {
        id: "story-3",
        title: "Sarah W. - Network Administrator",
        description:
            "Managing enterprise networks for a logistics giant. Sarah credits her practical CCNA training labs for giving her the confidence to lead.",
        href: "#",
        image:
            "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1080&auto=format&fit=crop",
    },
    {
        id: "story-4",
        title: "David M. - Freelance Web Designer",
        description:
            "David built a thriving freelance business while studying. His portfolio now includes international clients from the UK and US.",
        href: "#",
        image:
            "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?q=80&w=1080&auto=format&fit=crop",
    },
    {
        id: "story-5",
        title: "Tech Upgrade - Small Business Support",
        description:
            "A case study on how our IT Support graduates helped local businesses modernize their POS systems and network infrastructure.",
        href: "#",
        image:
            "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1080&auto=format&fit=crop",
    },
];

const Gallery4 = ({
    title = "Student Success Stories",
    description = "Real people, real careers. See how THIKA IT Center has transformed lives through practical skills and industry-recognized certifications.",
    items = data,
}: Gallery4Props) => {
    const [carouselApi, setCarouselApi] = useState<CarouselApi>();
    const [canScrollPrev, setCanScrollPrev] = useState(false);
    const [canScrollNext, setCanScrollNext] = useState(false);
    const [currentSlide, setCurrentSlide] = useState(0);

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
        <section className="py-32 bg-gray-50">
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
                                <div className="group rounded-xl cursor-pointer">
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
                                                Read Story{" "}
                                                <ArrowRight className="ml-2 size-5 transition-transform group-hover:translate-x-1" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                </Carousel>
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
        </section>
    );
};

export { Gallery4 };
