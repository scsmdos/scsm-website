import React from 'react';
import {
    Cpu,
    BookOpen,
    Monitor,
    ShieldCheck,
    Clock,
    GraduationCap,
    CheckCircle2
} from 'lucide-react';

const WhyChooseUs = () => {
    const features = [
        {
            title: "Govt. Recognized Program",
            description: "Participating in the Yuva Kushal Program to empower the youth with essential digital skills and vocational training for a better career.",
            icon: ShieldCheck,
            color: "blue"
        },
        {
            title: "Professional Course Modules",
            description: "Industry-standard curriculum for courses like ADCA, DCA, DTTP, ATTP, and professional Typing to make you industry-ready.",
            icon: Cpu,
            color: "red"
        },
        {
            title: "Modern Technical Lab",
            description: "High-end computer lab facilities with a 1:1 student-to-computer ratio, ensuring every student gets hands-on practical experience.",
            icon: Monitor,
            color: "green"
        },
        {
            title: "Expert Guidance",
            description: "Learn from highly qualified instructors who provide personalized attention and simplified learning methods for complex technical topics.",
            icon: GraduationCap,
            color: "purple"
        },
        {
            title: "Flexible Batch Timings",
            description: "Morning, afternoon, and evening batches available to accommodate students, housewives, and working professionals comfortably.",
            icon: Clock,
            color: "orange"
        },
        {
            title: "Career & Placement Help",
            description: "Comprehensive support for job search, interview preparation, and placement assistance in private and government sectors.",
            icon: BookOpen,
            color: "indigo"
        }
    ];

    return (
        <div className="w-full py-20 bg-gray-50 font-['Outfit'] overflow-hidden">
            <div className="container mx-auto px-4">

                {/* Single Line SEO Friendly Title */}
                <div className="text-center mb-16 px-4">
                    <h2 className="text-2xl md:text-5xl font-black text-[#0f172a] tracking-tight leading-tight">
                        Why Choose <span className="text-red-600">Sampuran Computer Saksharta Mission</span> for Your Career?
                    </h2>
                    <div className="flex items-center justify-center gap-2 mt-4">
                        <div className="w-12 h-1 bg-red-600 rounded-full"></div>
                        <p className="text-gray-500 font-medium uppercase tracking-widest text-xs md:text-sm">Premium Computer Training Center</p>
                        <div className="w-12 h-1 bg-red-600 rounded-full"></div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="group relative bg-white p-8 rounded-[2.5rem] shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 flex flex-col items-center text-center overflow-hidden"
                        >
                            {/* Background Pattern */}
                            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                                <feature.icon size={120} />
                            </div>

                            {/* Icon Wrapper */}
                            <div className={`mb-6 w-20 h-20 rounded-3xl flex items-center justify-center transition-all duration-500 transform group-hover:rotate-[15deg] group-hover:scale-110 shadow-lg ${feature.color === 'blue' ? 'bg-blue-600 shadow-blue-200' :
                                    feature.color === 'red' ? 'bg-red-600 shadow-red-200' :
                                        feature.color === 'green' ? 'bg-green-600 shadow-green-200' :
                                            feature.color === 'purple' ? 'bg-purple-600 shadow-purple-200' :
                                                feature.color === 'orange' ? 'bg-orange-600 shadow-orange-200' :
                                                    'bg-indigo-600 shadow-indigo-200'
                                }`}>
                                <feature.icon size={40} className="text-white" />
                            </div>

                            <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-red-600 transition-colors">
                                {feature.title}
                            </h3>

                            <p className="text-gray-600 text-[15px] leading-relaxed mb-6">
                                {feature.description}
                            </p>

                            <div className="mt-auto flex items-center text-sm font-bold text-blue-900 opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0">
                                <CheckCircle2 size={18} className="mr-2 text-green-500" /> Authorized Center
                            </div>
                        </div>
                    ))}
                </div>

                {/* Bottom Trust Section */}
                <div className="mt-20 bg-blue-900 rounded-[3rem] p-8 md:p-12 text-center text-white relative overflow-hidden shadow-2xl">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                    <div className="relative z-10 max-w-4xl mx-auto">
                        <h4 className="text-xl md:text-3xl font-bold mb-4">Empowering Youth Through Technical Excellence</h4>
                        <p className="text-blue-100 text-sm md:text-lg mb-8 opacity-80">
                            Our Mission is to provide high-quality computer education to every class of society. Under the <span className="text-red-400 font-bold">Yuva Kushal Program</span>, we focus on making students self-reliant and digitally expert.
                        </p>
                        <div className="flex flex-wrap justify-center gap-4 text-xs md:text-sm font-bold">
                            <span className="bg-white/10 px-4 py-2 rounded-full border border-white/20">Authorized ADCA Center</span>
                            <span className="bg-white/10 px-4 py-2 rounded-full border border-white/20">DCA Certification</span>
                            <span className="bg-white/10 px-4 py-2 rounded-full border border-white/20">DTTP Specialist</span>
                            <span className="bg-white/10 px-4 py-2 rounded-full border border-white/20">IT Training Hub</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WhyChooseUs;
