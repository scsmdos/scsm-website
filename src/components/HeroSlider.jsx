import React, { useState, useEffect } from 'react';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import hero1 from '../assets/hero1.png';
import hero2 from '../assets/hero2.png';
import hero3 from '../assets/hero3.png';
import hero4 from '../assets/hero4.png';

// Fallback if images aren't ready (though we copied them)
const slides = [
    {
        image: hero1,
        title: "Modern Computer Education Center",
        subtitle: "Computer Skills Training",
        description: "Advance your skills. Transform your future. Succeed in our innovative educational environment, led by expert guidance.",
        cta: "Join Now"
    },
    {
        image: hero2,
        title: "Skill Based Learning",
        subtitle: "Future Ready Education",
        description: "ADCA, DCA, FTTP, DDTP courses with complete practical training and career focused computer education",
        cta: "Join Now"
    },
    {
        image: hero3,
        title: "Learn Practical Computer Skills",
        subtitle: "Advanced Typing Courses",
        description: "Hindi English typing training for government private jobs with speed accuracy practice modules",
        cta: "Join Now"
    },
    {
        image: hero4,
        title: "Build Your Career",
        subtitle: "Global Opportunities",
        description: "Affordable fees certified computer courses with expert instructors and practical learning support",
        cta: "Contact Us"
    }
];

const HeroSlider = () => {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    const nextSlide = () => {
        setCurrent((prev) => (prev + 1) % slides.length);
    };

    const prevSlide = () => {
        setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
    };

    return (
        <div className="relative w-full h-[250px] md:h-[400px] lg:h-[500px] overflow-hidden font-['Outfit'] group">
            {/* Slides */}
            {slides.map((slide, index) => (
                <div
                    key={index}
                    className={`absolute top-0 left-0 w-full h-full transition-opacity duration-1000 ease-in-out ${index === current ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                >
                    {/* Background Image with Overlay */}
                    <div
                        className="w-full h-full bg-cover bg-center relative transform scale-100 hover:scale-105 transition-transform duration-[10s]"
                        style={{ backgroundImage: `url(${slide.image})` }}
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>
                    </div>

                    {/* Content */}
                    <div className="absolute inset-0 flex items-center z-20 container mx-auto px-6 md:px-12">
                        <div className="max-w-2xl text-white space-y-2 md:space-y-6 animate-fadeInUp">

                            {/* Top Label */}
                            <div className="flex items-center space-x-[2px] md:space-x-2 text-green-400 font-bold tracking-widest text-[9px] md:text-base border-b-2 border-green-500 pb-2 w-fit">
                                <span className="uppercase">{slide.title}</span>
                            </div>

                            {/* Main Headline */}
                            <h1 className="text-sm md:text-4xl lg:text-4xl font-extrabold leading-tight">
                                {slide.subtitle.split(' ').map((word, i) => (
                                    <span key={i} className={i === 1 ? 'text-gray-400' : 'text-white'}>
                                        {word}{' '}
                                    </span>
                                ))}
                            </h1>

                            {/* Description */}
                            <p className="text-gray-300 text-[10px] md:text-lg font-light leading-tight md:leading-relaxed max-w-[200px] md:max-w-[32rem] border-l-4 border-red-600 pl-4">
                                {slide.description}
                            </p>

                            {/* Buttons */}
                            <div className="flex items-center space-x-2 md:space-x-4 pt-2 md:pt-4">
                                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-1.5 md:px-8 md:py-3 rounded-full font-bold flex items-center space-x-2 transition-all shadow-lg shadow-blue-900/50 hover:shadow-blue-900/80 transform hover:-translate-y-1 text-[10px] md:text-base">
                                    <span>{slide.cta}</span>
                                    <ArrowRight size={14} className="md:w-[18px] md:h-[18px]" />
                                </button>

                                {/* Play Button Style (visual only) */}
                                <div className="w-8 h-8 md:w-12 md:h-12 rounded-full border border-white/30 flex items-center justify-center hover:bg-white/10 cursor-pointer transition-colors">
                                    <div className="w-0 h-0 border-t-[4px] md:border-t-[6px] border-t-transparent border-l-[7px] md:border-l-[10px] border-l-white border-b-[4px] md:border-b-[6px] border-b-transparent ml-1"></div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            ))}

            {/* Navigation Arrows */}
            <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-8 h-8 md:w-12 md:h-12 rounded-full border border-white/20 bg-black/30 hover:bg-red-600 text-white flex items-center justify-center backdrop-blur-sm transition-all duration-300 md:-translate-x-full md:group-hover:translate-x-0"
            >
                <ArrowLeft className="w-4 h-4 md:w-5 md:h-5" />
            </button>

            <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-30 w-8 h-8 md:w-12 md:h-12 rounded-full border border-white/20 bg-black/30 hover:bg-red-600 text-white flex items-center justify-center backdrop-blur-sm transition-all duration-300 md:translate-x-full md:group-hover:translate-x-0"
            >
                <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
            </button>

        </div>
    );
};

export default HeroSlider;
