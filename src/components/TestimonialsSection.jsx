import React from 'react';
import { Star, Quote, Lightbulb } from 'lucide-react';
import { FcGoogle } from 'react-icons/fc';
import image1 from '../assets/review/1.png'
import image2 from '../assets/review/2.png'
import image3 from '../assets/review/3.png'
import image4 from '../assets/review/4.png'
import image5 from '../assets/review/5.png'
import image6 from '../assets/review/6.png'
import image7 from '../assets/review/7.png'
import image8 from '../assets/review/8.png'

const testimonials = [
    {
        name: "Amit Kumar",
        location: "Arrah",
        rating: 5,
        text: "The practical focus and industry-centric approach of the courses contributed to my skill development.",
        image: image1
    },
    {
        name: "Nisha Singh",
        location: "Katihar",
        rating: 5,
        text: "The well-curated courses have been a turning point. It's an invaluable experience that I highly recommend.",
        image: image2
    },
    {
        name: "Rajat Verma",
        location: "Purnia",
        rating: 5,
        text: "Sampuran Computer Saksharta Mission's courses offer an in-depth learning experience. The expert guidance accelerated my growth.",
        image: image3
    },
    {
        name: "Priya Sharma",
        location: "Patna",
        rating: 5,
        text: "Best institute for web development! The mentorship provided here is top-notch and very supportive.",
        image: image4
    },
    {
        name: "Rahul Gupta",
        location: "Muzaffarpur",
        rating: 5,
        text: "I got placed in a top MNC after completing my course here. Highly recommended for serious learners.",
        image: image5
    },
    {
        name: "Sneha Patel",
        location: "Gaya",
        rating: 5,
        text: "The environment is very conducive to learning. Lab facilities are excellent with modern equipment.",
        image: image6
    },
    {
        name: "Vikram Singh",
        location: "Bhagalpur",
        rating: 5,
        text: "Great faculty and amazing curriculum. They teach everything from scratch which was perfect for me.",
        image: image7
    },
    {
        name: "Anjali Kumari",
        location: "Darbhanga",
        rating: 5,
        text: "Learning to code was never this easy. The hands-on projects helped me understand concepts clearly.",
        image: image8
    }
];

const TestimonialsSection = () => {
    return (
        <div className="w-full py-24 bg-blue-50/50 font-['Outfit'] relative overflow-hidden">

            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-red-100 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-100 rounded-full blur-3xl opacity-50 translate-y-1/2 -translate-x-1/2"></div>

            <div className="container mx-auto px-4 relative z-10">

                {/* Header */}
                <div className="text-center mb-16">
                    <div className="flex items-center justify-center space-x-2 text-green-600 font-bold uppercase tracking-widest mb-3">
                        <Lightbulb size={20} />
                        <span>Testimonials</span>
                    </div>
                    <h2 className="text-3xl md:text-5xl font-extrabold text-blue-900">
                        What Our Students <span className="text-red-600">Say</span>
                    </h2>
                    <div className="w-24 h-1.5 bg-red-600 mx-auto mt-5 rounded-full"></div>

                    {/* Trust Badge */}
                    <div className="mt-8 inline-flex items-center space-x-3 bg-white py-2 px-6 rounded-full shadow-md border border-gray-100 transform hover:scale-105 transition-transform duration-300">
                        <span className="font-bold text-gray-600">Excellent Ratings on</span>
                        <FcGoogle size={24} />
                        <div className="flex text-yellow-500">
                            {[1, 2, 3, 4, 5].map(i => <Star key={i} size={16} fill="currentColor" className="text-yellow-400" />)}
                        </div>
                    </div>
                </div>

                {/* Marquee Container */}
                <div className="relative w-full overflow-hidden">
                    {/* Fades for smooth edges */}
                    <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-blue-50/50 to-transparent z-20 pointer-events-none"></div>
                    <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-blue-50/50 to-transparent z-20 pointer-events-none"></div>

                    <div className="flex space-x-8 animate-horizontal-scroll py-8 w-max">
                        {/* Original Set */}
                        {testimonials.map((item, index) => (
                            <TestimonialCard key={`original-${index}`} item={item} />
                        ))}
                        {/* Duplicate Set for Loop */}
                        {testimonials.map((item, index) => (
                            <TestimonialCard key={`duplicate-${index}`} item={item} />
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
};

const TestimonialCard = ({ item }) => (
    <div className="w-[350px] bg-white rounded-3xl p-8 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.1)] hover:shadow-[0_20px_50px_-10px_rgba(0,0,0,0.2)] transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 relative group flex-shrink-0">

        {/* Top Accent */}
        <div className="absolute top-0 left-8 right-8 h-1.5 bg-gradient-to-r from-blue-600 to-red-600 rounded-b-lg"></div>

        {/* Quote Icon Background */}
        <div className="absolute top-8 right-8 text-gray-100 group-hover:text-red-50 transition-colors">
            <Quote size={64} fill="currentColor" />
        </div>

        {/* Header: Avatar + Info */}
        <div className="flex items-center space-x-4 mb-6 relative z-10">
            <div className="relative">
                <div className="w-16 h-16 rounded-full p-1 bg-white border-2 border-red-100 group-hover:border-red-500 transition-colors duration-300 shadow-sm">
                    <img src={item.image} alt={item.name} className="w-full h-full rounded-full object-cover" />
                </div>
                <div className="absolute -bottom-1 -right-1 bg-white p-1 rounded-full shadow border border-gray-100">
                    <FcGoogle size={14} />
                </div>
            </div>
            <div>
                <h4 className="font-bold text-lg text-blue-900 group-hover:text-red-600 transition-colors">{item.name}</h4>
                <div className="flex items-center space-x-2">
                    <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest">{item.location}</span>
                    <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => <Star key={i} size={10} fill="currentColor" />)}
                    </div>
                </div>
            </div>
        </div>

        {/* Text */}
        <p className="text-gray-600 text-sm leading-relaxed relative z-10">
            "{item.text}"
        </p>

        {/* Verified Badge */}
        <div className="mt-6 flex items-center space-x-2 opacity-60 group-hover:opacity-100 transition-opacity">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Verified Student</span>
        </div>
    </div>
);

export default TestimonialsSection;
