import React, { useState, useEffect } from 'react';
import { Keyboard, Type, PenTool, CheckCircle2, ArrowRight, User, Monitor, Zap, Clock, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import EnrollModal from '../components/EnrollModal';
import EnglishTyping from '../assets/englishTyping.png'
import HindiTyping from '../assets/hindiTyping.png'

const typingCourses = [
    {
        id: "english-typing",
        title: "English Typing",
        fullName: "Mastery in English Keyboard & Speed",
        duration: "3-6 Months",
        image: EnglishTyping,
        color: "blue"
    },
    {
        id: "hindi-typing",
        title: "Hindi Typing",
        fullName: "Specialized Hindi Keyboard (Remington/Inscript)",
        duration: "3-6 Months",
        image: HindiTyping,
        color: "red"
    }
];

const TypingCenter = () => {
    useEffect(() => {
        document.title = "Typing Training | SCSM - Sampuran Computer Saksharta Mission";
    }, []);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedCourse, setSelectedCourse] = useState(null);

    const openEnroll = (courseId) => {
        setSelectedCourse(courseId);
        setIsModalOpen(true);
    };

    return (
        <div className="min-h-screen bg-gray-50 font-['Outfit']">
            <Navbar />

            {/* Hero Section */}
            <div className="relative py-28 overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-fixed bg-center bg-no-repeat"
                    style={{
                        backgroundImage: `url('https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=1920&q=80')`
                    }}
                >
                    <div className="absolute inset-0 bg-red-950/90 backdrop-blur-[2px]"></div>
                </div>

                <div className="container mx-auto px-4 relative z-10 text-center">
                    <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-red-100 text-sm mb-6 border border-white/20">
                        <Zap size={16} className="text-yellow-400" />
                        <span>Increase Your Speed & Accuracy</span>
                    </div>
                    <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 uppercase">
                        Computer <span className="text-blue-500">Typing</span> Training
                    </h1>
                    <p className="text-red-100 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
                        Become a master of speed and accuracy. Our specialized typing programs ensure you're ready for government and private sector typing exams.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <button
                            onClick={() => openEnroll('')}
                            className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-xl shadow-blue-900/20 hover:-translate-y-1"
                        >
                            Enroll Now
                        </button>
                        <button className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl transition-all backdrop-blur-md border border-white/20 hover:-translate-y-1">
                            Check Speed
                        </button>
                    </div>
                </div>
            </div>

            {/* Courses Grid */}
            <div className="container mx-auto px-4 py-20">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 uppercase">Specialized <span className="text-blue-600">Typing Courses</span></h2>
                    <div className="w-24 h-1.5 bg-linear-to-r from-red-600 to-blue-900 mx-auto rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {typingCourses.map((course, idx) => (
                        <div key={idx} className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 flex flex-col h-full border border-gray-100 hover:border-blue-400 transform hover:-translate-y-2">
                            {/* Course Image Header (Thumbnail) */}
                            <div className="relative aspect-video overflow-hidden group/img">
                                <img
                                    src={course.image}
                                    alt={course.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                {/* Floating Duration Bagde */}
                                <div className="absolute top-3 right-3 bg-red-600 px-2 py-1 rounded text-[10px] font-bold text-white shadow-lg uppercase tracking-wider">
                                    {course.duration}
                                </div>
                            </div>

                            {/* Card Body */}
                            <div className="p-6 flex flex-col grow">
                                <div className="flex justify-between items-start mb-6">
                                    <div>
                                        <h3 className="text-2xl font-black text-blue-950 mb-1 group-hover:text-red-600 transition-colors uppercase tracking-tight">{course.title}</h3>
                                        <div className="flex items-center space-x-2 text-gray-400">
                                            <Clock size={14} className="text-red-500" />
                                            <span className="text-xs font-bold uppercase tracking-widest">{course.duration}</span>
                                        </div>
                                    </div>
                                    <div className="flex flex-col items-center opacity-40 group-hover:opacity-100 transition-all duration-300">
                                        <ShieldCheck size={28} className="text-green-600" />
                                        <span className="text-[8px] font-black uppercase tracking-tighter text-gray-500 mt-1">Certified</span>
                                    </div>
                                </div>

                                {/* Action Button - Single & Improved */}
                                <div className="mt-auto">
                                    <Link
                                        to={`/course/${course.id}`}
                                        className={`w-full py-3.5 rounded-lg font-black text-center flex items-center justify-center space-x-2 transition-all shadow-lg active:scale-95 ${course.color === 'blue'
                                            ? 'bg-blue-950 text-white hover:bg-red-600 shadow-blue-900/20'
                                            : 'bg-red-600 text-white hover:bg-blue-950 shadow-red-600/20'
                                            }`}
                                    >
                                        <span className="uppercase tracking-widest text-sm">Inquiry Now</span>
                                        <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Speed Meter Section */}
            <div className="bg-gray-900 py-20 relative overflow-hidden">
                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-4xl mx-auto bg-linear-to-br from-gray-800 to-gray-900 rounded-[40px] p-8 md:p-12 border border-gray-700 shadow-2xl">
                        <div className="flex flex-col md:flex-row items-center gap-10">
                            <div className="shrink-0">
                                <div className="w-40 h-40 rounded-full border-8 border-blue-500/20 flex items-center justify-center relative">
                                    <div className="text-center">
                                        <span className="block text-4xl font-black text-white">45+</span>
                                        <span className="text-xs font-bold text-gray-400 uppercase">WPM Speed</span>
                                    </div>
                                    {/* Animated Pointer */}
                                    <div className="absolute inset-0 rounded-full border-t-8 border-blue-500 animate-[spin_3s_linear_infinite]"></div>
                                </div>
                            </div>
                            <div className="text-center md:text-left">
                                <h2 className="text-3xl font-extrabold text-white mb-4 uppercase">Why Typing Matters?</h2>
                                <p className="text-gray-400 mb-6 leading-relaxed">
                                    In today's digital world, speed is power. Whether it's for government exams like LDC, Steno, or private sector jobs,
                                    fast typing sets you apart. At SCSM, we guarantee results.
                                </p>
                                <div className="flex flex-wrap gap-4">
                                    <div className="flex items-center space-x-2 bg-white/5 px-4 py-2 rounded-lg border border-white/10">
                                        <Monitor size={16} className="text-blue-400" />
                                        <span className="text-white text-sm">Special Typing Software</span>
                                    </div>
                                    <div className="flex items-center space-x-2 bg-white/5 px-4 py-2 rounded-lg border border-white/10">
                                        <User size={16} className="text-red-400" />
                                        <span className="text-white text-sm">Personal Attention</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />

            {/* Enrollment Modal */}
            <EnrollModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                selectedCourse={selectedCourse}
            />
        </div>
    );
};

export default TypingCenter;
