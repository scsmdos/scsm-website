import React from 'react';
import { Phone, Bell, FileText, ArrowRight } from 'lucide-react';
// Re-using the hero image as background, but you can use any image
import bgImage from '../assets/hero1.png';

const ContactNoticeSection = () => {
    const notices = [
        { title: "Skill Development Course", date: "02-APR-2025", desc: "New batch starting for advanced web development." },
        { title: "Scholarship Exam", date: "15-MAY-2025", desc: "Apply now for the upcoming merit-based scholarship test." },
        { title: "Summer Internship", date: "01-JUN-2025", desc: "Registration open for summer coding internship program." },
        { title: "Guest Lecture", date: "20-MAR-2025", desc: "Industry expert talk on AI and Future Tech." }
    ];

    return (
        <div
            className="w-full py-10 relative bg-cover bg-fixed bg-center font-['Outfit']"
            style={{ backgroundImage: `url(${bgImage})` }}
        >
            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-slate-900/80"></div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="flex flex-col lg:flex-row gap-6 justify-center items-stretch">

                    {/* Left Card: Request a Quote (White & Red Theme) */}
                    <div className="w-full lg:w-1/2 bg-white rounded-xl overflow-hidden shadow-2xl border-t-4 border-red-600 transform hover:-translate-y-1 transition-transform duration-300 flex flex-col justify-center">
                        <div className="p-6 space-y-4">
                            <div className="flex items-center space-x-2 text-gray-500 text-xs font-bold tracking-widest uppercase">
                                <span className="w-6 h-[2px] bg-red-600"></span>
                                <span>Contact Us Now</span>
                            </div>

                            <h2 className="text-2xl font-extrabold text-blue-900 leading-tight">
                                Request a Quote Today
                            </h2>

                            <p className="text-sm text-gray-600 leading-relaxed">
                                Discover your potential. Enroll today and ignite your path to a brighter future!
                                Connect with us now to get detailed fee structures.
                            </p>

                            <a href="tel:+917360879262" className="bg-gray-50 rounded-lg p-3 flex items-center space-x-4 border border-gray-100 hover:border-red-200 transition-colors group cursor-pointer mt-2">
                                <div className="bg-red-600 p-3 rounded-full text-white shadow-lg group-hover:scale-110 transition-transform duration-300">
                                    <Phone size={18} />
                                </div>
                                <div>
                                    <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-0.5">Get Quote</span>
                                    <span className="block text-lg font-bold text-blue-900 group-hover:text-red-600 transition-colors">
                                        +91 73608 79262
                                    </span>
                                </div>
                            </a>
                        </div>
                    </div>

                    {/* Right Card: Notice Board (Blue & Red Theme) */}
                    <div className="w-full lg:w-1/2 bg-blue-900 rounded-xl overflow-hidden shadow-2xl border-2 border-white/10 flex flex-col relative">
                        {/* Border Accent */}
                        <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-red-600 to-blue-600"></div>

                        <div className="p-4 bg-blue-950/50 border-b border-white/10 flex items-center justify-between shrink-0">
                            <div className="flex items-center space-x-2">
                                <Bell className="text-red-500 animate-pulse" size={20} />
                                <h3 className="text-lg font-bold text-white tracking-wide">NOTICE BOARD</h3>
                            </div>
                            <span className="text-[10px] text-blue-200 bg-blue-800 px-2 py-0.5 rounded">Latest Updates</span>
                        </div>

                        {/* Scrolling Content - Height adjusted for ~2 items */}
                        <div className="overflow-hidden relative p-4 h-[180px]">
                            <div className="space-y-3 animate-vertical-scroll hover:[animation-play-state:paused] w-full">
                                {/* First Set of Notices */}
                                {notices.map((notice, idx) => (
                                    <div key={idx} className="bg-white/5 border-l-4 border-red-600 p-3 rounded hover:bg-white/10 transition-colors group cursor-pointer w-full">
                                        <div className="flex items-center space-x-2 mb-1">
                                            <FileText size={12} className="text-blue-300" />
                                            <span className="text-[10px] font-bold text-yellow-400 uppercase tracking-wider">{notice.date}</span>
                                        </div>
                                        <h4 className="text-sm font-bold text-white mb-0.5 group-hover:text-blue-300 transition-colors">{notice.title}</h4>
                                        <p className="text-xs text-gray-300 truncate">{notice.desc}</p>
                                    </div>
                                ))}

                                {/* Duplicate Set for Seamless Loop */}
                                {notices.map((notice, idx) => (
                                    <div key={`dup-${idx}`} className="bg-white/5 border-l-4 border-red-600 p-3 rounded hover:bg-white/10 transition-colors group cursor-pointer w-full">
                                        <div className="flex items-center space-x-2 mb-1">
                                            <FileText size={12} className="text-blue-300" />
                                            <span className="text-[10px] font-bold text-yellow-400 uppercase tracking-wider">{notice.date}</span>
                                        </div>
                                        <h4 className="text-sm font-bold text-white mb-0.5 group-hover:text-blue-300 transition-colors">{notice.title}</h4>
                                        <p className="text-xs text-gray-300 truncate">{notice.desc}</p>
                                    </div>
                                ))}
                            </div>

                            {/* Fade at top and bottom for smooth finish */}
                            <div className="absolute top-0 left-0 w-full h-6 bg-linear-to-b from-blue-900 to-transparent pointer-events-none z-10"></div>
                            <div className="absolute bottom-0 left-0 w-full h-6 bg-linear-to-t from-blue-900 to-transparent pointer-events-none z-10"></div>
                        </div>

                        <div className="p-3 bg-blue-950/30 border-t border-white/10 text-center shrink-0 mt-auto">
                            <button className="text-xs font-semibold text-white/80 hover:text-white flex items-center justify-center space-x-2 mx-auto group">
                                <span>View All Notices</span>
                                <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default ContactNoticeSection;
