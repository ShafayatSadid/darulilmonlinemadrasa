// components/home/HeroCarousel.jsx
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { IoChevronBack, IoChevronForward } from "react-icons/io5";
import { Button } from "@heroui/react";

const slides = [
  {
    image: "/images/slide-1.jpg",
    title: "খাঁটি ইসলামিক জ্ঞান অর্জন করুন ঘরে বসেই", 
    subtitle: "Islamic Studies কোর্সে কুরআন, হাদিস ও ফিকহের মৌলিক শিক্ষা",
    ctaText: "কোর্সটি সম্পর্কে জানুন",
    ctaHref: "/courses/islamic-studies",
  },
  {
    image: "/images/slides-2.webp",
    title: "হুফফাজ মুয়াল্লিমা হয়ে গড়ুন নিজেকে", 
    subtitle: "মহিলাদের জন্য বিশেষভাবে ডিজাইন করা কুরআন হিফজ ও শিক্ষাদান কোর্স",
    ctaText: "ভর্তি হওয়ার নিয়ম",
    ctaHref: "/courses/huffaz-muyallima",
  },
  {
    image: "/images/slides-3.jpg",
    title: "কুরআন তেলাওয়াতের সৌন্দর্য শিখুন (Maqamat)", 
    subtitle: "সঠিক সুর ও মাকামাতের মাধ্যমে কুরআন তেলাওয়াতের দক্ষতা বাড়ান",
    ctaText: "সিলেবাস দেখুন",
    ctaHref: "/courses/maqamat",
  },
];

export default function HeroCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true },
    [
      Autoplay({
        delay: 5000,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
      }),
    ]
  );

  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(
    () => emblaApi && emblaApi.scrollPrev(),
    [emblaApi]
  );
  const scrollNext = useCallback(
    () => emblaApi && emblaApi.scrollNext(),
    [emblaApi]
  );
  const scrollTo = useCallback(
    (i) => emblaApi && emblaApi.scrollTo(i),
    [emblaApi]
  );

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect();
    return () => emblaApi.off("select", onSelect);
  }, [emblaApi]);

  return (
    // mt-18 এর জায়গায় pt-20 (Navbar এর জন্য স্পেস) এবং h-screen এর জায়গায় min-h দেওয়া হয়েছে
    <section className="relative w-full h-[550px] md:h-screen overflow-hidden pt-3 md:pt-0">
      {/* Viewport */}
      <div ref={emblaRef} className="h-full overflow-hidden">
        <div className="flex h-full">
          {slides.map((slide, i) => (
            <div
              key={i}
              className="relative min-w-0 flex-[0_0_100%] h-full"
            >
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                priority={i === 0}
                className="object-cover"
              />

              {/* Gradient overlay - একটু মডিফাই করা হয়েছে যাতে টেক্সট স্পষ্ট দেখা যায় */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/30" />

              {/* Content */}
              <div className="absolute inset-0 flex items-center">
                <div className="w-full max-w-7xl mx-auto px-6 md:px-12 text-center md:text-left text-white">
                  <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-4 drop-shadow-lg">
                    {slide.title}
                  </h1>
                  <p className="text-base md:text-xl mb-6 md:mb-8 max-w-xl mx-auto md:mx-0 text-white/90 drop-shadow-md">
                    {slide.subtitle}
                  </p>
                  <Link href={slide.ctaHref}>
                    <Button className="bg-primary hover:bg-primary-hover text-white font-semibold px-6 py-3 rounded-full shadow-md transition-all duration-200 hover:scale-105 hover:shadow-primary/50">
                      {slide.ctaText}
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Arrows */}
      <button
        onClick={scrollPrev}
        aria-label="Previous slide"
        className="hidden md:flex absolute left-6 top-1/2 -translate-y-1/2 z-10 w-12 h-12 items-center justify-center rounded-full bg-black/20 hover:bg-black/50 backdrop-blur-sm text-white transition cursor-pointer"
      >
        <IoChevronBack className="w-6 h-6" />
      </button>
      <button
        onClick={scrollNext}
        aria-label="Next slide"
        className="hidden md:flex absolute right-6 top-1/2 -translate-y-1/2 z-10 w-12 h-12 items-center justify-center rounded-full bg-black/20 hover:bg-black/50 backdrop-blur-sm text-white transition cursor-pointer"
      >
        <IoChevronForward className="w-6 h-6" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => scrollTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`rounded-full transition-all duration-300 ${
              selectedIndex === i
                ? "w-10 h-3 bg-primary"
                : "w-3 h-3 bg-white/50 hover:bg-white/80"
            }`}
          />
        ))}
      </div>
    </section>
  );
}