import React from 'react';
import { Users, FileText, Award, Lightbulb } from 'lucide-react';
import { Link } from 'react-router-dom';

const InfoCards = () => {
    const cards = [
        {
            icon: Users,
            title: "APPLY ONLINE",
            description: "Apply to our Courses through the online application for a seamless admission process.",
            bg: "bg-orange-500",
            path: "/admission",
            delay: "0"
        },
        {
            icon: FileText,
            title: "PROSPECTUS",
            description: "Download our Programme Prospectus to learn more about our curriculum and offerings.",
            bg: "bg-purple-700",
            path: "/about-scsm",
            delay: "100"
        },
        {
            icon: Award,
            title: "CERTIFICATION",
            description: "All Certificates can be downloaded from here after successful course completion.",
            bg: "bg-red-600",
            path: "/verification",
            delay: "200"
        },
        {
            icon: Lightbulb,
            title: "INSPIRING",
            description: "To be inspired is great, to inspire is incredible. Join us to start your journey.",
            bg: "bg-blue-900",
            path: "/about-scsm",
            delay: "300"
        }
    ];

    return (
        <div className="w-full font-['Outfit'] relative z-20 -mt-10 mb-16 lg:-mt-20 px-4">
            <div className="container mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {cards.map((card, index) => (
                        <Link
                            key={index}
                            to={card.path}
                            className={`${card.bg} text-white p-8 rounded-lg shadow-xl transform hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl flex flex-col items-center text-center group`}
                            style={{ animationDelay: `${card.delay}ms` }}
                        >
                            {/* Icon Circle */}
                            <div className="bg-white/20 p-4 rounded-full mb-4 group-hover:scale-110 transition-transform duration-300">
                                <card.icon size={32} className="text-white" />
                            </div>

                            <h3 className="text-xl font-bold mb-3 tracking-wide">{card.title}</h3>
                            <p className="text-sm font-light text-white/90 leading-relaxed">
                                {card.description}
                            </p>

                            {/* 'Learn More' indicator */}
                            <div className="mt-4 opacity-1 md:opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <span className="text-xs font-bold uppercase tracking-wider border-b border-white pb-1">Learn More</span>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default InfoCards;
