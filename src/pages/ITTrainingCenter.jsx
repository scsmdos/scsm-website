import React, { useState, useEffect } from 'react';
import { Monitor, Cpu, FileCode, Database, Calculator, Layout, Terminal, Server, CheckCircle2, ArrowRight, User, Clock, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import EnrollModal from '../components/EnrollModal';
import Adca from '../assets/adcaCourse.png';
import Dca from '../assets/dcaCourse.png';
import Tally from '../assets/tallyCourse.png';
import Dtp from '../assets/dtpCourse.png';
import Fttp from '../assets/fttpCourse.png';
import Dttp from '../assets/dttpCourse.png';


const courses = [
    {
        id: "adca",
        title: "ADCA",
        fullName: "Advanced Diploma in Computer Applications",
        duration: "12 Months",
        image: Adca,
        color: "blue"
    },
    {
        id: "dca",
        title: "DCA",
        fullName: "Diploma in Computer Applications",
        duration: "6 Months",
        image: Dca,
        color: "red"
    },
    {
        id: "tally",
        title: "Tally Prime",
        fullName: "Tally Prime with GST Training",
        duration: "3 Months",
        image: Tally,
        color: "blue"
    },
    {
        id: "dtp",
        title: "DTP",
        fullName: "Desktop Publishing",
        duration: "3 Months",
        image: Dtp,
        color: "red"
    },
    {
        id: "fttp",
        title: "Soft Skills",
        fullName: "Soft Skills Practice",
        duration: "2 Months",
        image: Fttp,
        color: "blue"
    },
    {
        id: "dttp",
        title: "Comm. Skills",
        fullName: "Communication Skills Practice",
        duration: "4 Months",
        image: Dttp,
        color: "red"
    }
];

const ITTrainingCenter = () => {
    useEffect(() => {
        document.title = "Computer & IT Training | SCSM - Sampuran Computer Saksharta Mission";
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
                        backgroundImage: `url('https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1920&q=80')`
                    }}
                >
                    <div className="absolute inset-0 bg-blue-950/90 backdrop-blur-[2px]"></div>
                </div>

                <div className="container mx-auto px-4 relative z-10 text-center">
                    <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-blue-100 text-sm mb-6 border border-white/20">
                        <Monitor size={16} />
                        <span>Empowering Bihar Through Excellence in IT</span>
                    </div>
                    <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6">
                        Computer & <span className="text-red-500">IT Training</span> Center
                    </h1>
                    <p className="text-blue-100 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
                        Master the skills of tomorrow today. Our industry-aligned courses under the Yuva Kushal Program (YKP) ensure you're job-ready from day one.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <button
                            onClick={() => openEnroll('General IT Enquiry')}
                            className="px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl transition-all shadow-xl shadow-red-900/20 hover:-translate-y-1"
                        >
                            Get Started Now
                        </button>
                    </div>
                </div>
            </div>

            {/* Courses Grid */}
            <div className="container mx-auto px-4 py-20">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-extrabold text-blue-900 mb-4 uppercase tracking-tight">Our Professional <span className="text-red-600">Courses</span></h2>
                    <p className="text-gray-500 max-w-xl mx-auto text-lg italic">"Unlock your potential with our meticulously designed certification programs"</p>
                    <div className="w-32 h-2 bg-linear-to-r from-blue-900 via-red-600 to-blue-900 mx-auto rounded-full mt-6 shadow-sm"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {courses.map((course, idx) => (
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
                            <div className="p-6 flex flex-col flex-grow">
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
                                        <span className="text-[8px] font-black uppercase tracking-tighter text-gray-500 mt-1">ISO Certified</span>
                                    </div>
                                </div>

                                {/* Action Button - Single & Improved */}
                                <div className="mt-auto">
                                    <Link
                                        to={`/course/${course.id}`}
                                        className={`w-full py-3.5 rounded-lg font-black text-center flex items-center justify-center space-x-2 transition-all shadow-lg active:scale-95 ${course.color === 'blue'
                                            ? 'bg-blue-900 text-white hover:bg-red-600 shadow-blue-900/20'
                                            : 'bg-red-600 text-white hover:bg-blue-900 shadow-red-600/20'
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

            {/* Info Section */}
            <div className="bg-blue-950 py-24 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/10 blur-[120px] rounded-full"></div>
                <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-600/20 blur-[120px] rounded-full"></div>

                <div className="container mx-auto px-4 relative z-10">
                    <div className="bg-white rounded-[3rem] p-8 md:p-16 shadow-2xl overflow-hidden border border-white/20">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                            <div>
                                <div className="inline-block px-4 py-1.5 bg-red-100 text-red-600 rounded-full text-xs font-black uppercase tracking-widest mb-4">Why Choose Us</div>
                                <h2 className="text-2xl md:text-4xl font-black text-blue-950 mb-6 leading-tight">Elite Infrastructure for <br /><span className="text-red-600 text-3xl md:text-5xl">Elite Learning.</span></h2>
                                <div className="space-y-8">
                                    {[
                                        { title: "Smart Digital Labs", desc: "Equipped with the latest high-end computers and 24/7 high-speed fiber internet.", icon: Monitor, color: "red" },
                                        { title: "Expert Professional Faculty", desc: "Learn from industry experts with years of teaching and technical experience.", icon: User, color: "blue" },
                                        { title: "ISO Quality Standards", desc: "Certified education delivery model focused on practical output and student success.", icon: CheckCircle2, color: "green" }
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-start space-x-5 group">
                                            <div className={`w-14 h-14 shrink-0 rounded-2xl flex items-center justify-center border-2 border-transparent group-hover:border-${item.color}-200 transition-all ${item.color === 'red' ? 'bg-red-50 text-red-600' :
                                                item.color === 'blue' ? 'bg-blue-50 text-blue-600' : 'bg-green-50 text-green-600'
                                                }`}>
                                                <item.icon size={28} />
                                            </div>
                                            <div>
                                                <h4 className="text-xl font-black text-blue-950 mb-1 group-hover:text-red-600 transition-colors uppercase tracking-tight">{item.title}</h4>
                                                <p className="text-gray-500 font-medium">{item.desc}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="relative">
                                <div className="rounded-[2.5rem] overflow-hidden border-[10px] border-gray-100/50 shadow-2xl rotate-2 transition-transform hover:rotate-0 duration-700">
                                    <img
                                        src="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&q=80"
                                        alt="Students Learning"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                {/* Stats Overlay */}
                                <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-[2rem] shadow-2xl border border-gray-100 flex items-center space-x-4 animate-bounce-slow">
                                    <div className="w-12 h-12 bg-green-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-green-200">
                                        <CheckCircle2 size={24} />
                                    </div>
                                    <div>
                                        <p className="text-xs font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Success Rate</p>
                                        <p className="text-xl font-black text-blue-950">100% Practical</p>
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

export default ITTrainingCenter;
