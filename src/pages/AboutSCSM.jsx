import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Award, Users, BookOpen, Target, CheckCircle, Monitor, Laptop, Calculator, Keyboard, ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import aboutImage from '../assets/about-image.png';

const AboutSCSM = () => {
    useEffect(() => {
        document.title = "About Us | SCSM - Sampuran Computer Saksharta Mission";
    }, []);

    return (
        <div className="min-h-screen bg-gray-50 font-['Outfit']">
            <Navbar />

            {/* Hero Section with Background Image */}
            <div className="relative py-24 overflow-hidden">
                {/* Background Image */}
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                    style={{
                        backgroundImage: `url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=80')`
                    }}
                >
                    {/* Dark Blue Overlay */}
                    <div className="absolute inset-0 bg-blue-950/90"></div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 left-0 w-96 h-96 bg-red-500 rounded-full blur-3xl animate-pulse"></div>
                    <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
                </div>

                <div className="container mx-auto px-4 relative z-10 text-center">
                    <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4">
                        About Us
                    </h1>
                    <p className="text-blue-100 text-lg">
                        <span className="hover:text-white transition-colors cursor-pointer">Home</span>
                        <span className="mx-2">»</span>
                        <span className="font-bold">About Us</span>
                    </p>
                </div>
            </div>

            {/* Main Content */}
            <div className="container mx-auto px-4 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                    {/* Left Side - Fluid Animated Image Section */}
                    <div className="relative lg:h-full flex items-center justify-center py-12 lg:py-0">
                        {/* Background Glowing Aura */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-linear-to-tr from-blue-600/20 via-red-500/10 to-blue-400/20 blur-[100px] animate-pulse"></div>

                        {/* Floating Container */}
                        <div className="relative w-full max-w-[550px] h-[500px] md:h-[600px] lg:h-[650px] flex items-center justify-center group animate-[float_6s_ease-in-out_infinite]">

                            {/* Layer 1: The Morphing Blob Background */}
                            <div className="absolute inset-0 bg-linear-to-br from-blue-900/10 via-red-600/5 to-blue-900/10 border border-white/20 shadow-2xl transition-all duration-700 group-hover:scale-105"
                                style={{
                                    borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%',
                                    backdropFilter: 'blur(8px)'
                                }}>
                            </div>

                            {/* Layer 2: Inner Rotating Border */}
                            <div className="absolute inset-4 border-2 border-dashed border-red-500/30 transition-all duration-1000 group-hover:rotate-45"
                                style={{ borderRadius: '40% 60% 70% 30% / 40% 50% 60% 50%' }}>
                            </div>

                            {/* Layer 3: Secondary Blob for Depth */}
                            <div className="absolute inset-8 bg-white/40 border border-white/50 shadow-inner group-hover:rotate-3 transition-transform duration-700"
                                style={{ borderRadius: '30% 70% 40% 60% / 50% 60% 30% 60%' }}>
                            </div>

                            {/* Main Image - Perfectly Centered and Contained */}
                            <div className="relative z-10 w-full h-full p-16 flex items-center justify-center">
                                <img
                                    src={aboutImage}
                                    alt="About SCSM"
                                    className="w-full h-full object-contain filter drop-shadow-[0_20px_50px_rgba(0,0,0,0.15)] transition-all duration-700 group-hover:scale-110 group-hover:rotate-2"
                                />

                                {/* Interactive Mini Badges */}
                                <div className="absolute top-[15%] right-[10%] w-14 h-14 bg-white/90 backdrop-blur rounded-3xl shadow-xl border border-blue-100 flex items-center justify-center hover:scale-125 transition-transform duration-300">
                                    <Monitor className="text-blue-600 animate-pulse" size={28} />
                                </div>
                                <div className="absolute bottom-[15%] left-[10%] w-14 h-14 bg-white/90 backdrop-blur rounded-3xl shadow-xl border border-red-100 flex items-center justify-center hover:scale-125 transition-transform duration-300">
                                    <Award className="text-red-600 animate-pulse" size={28} />
                                </div>

                                {/* Speed Line/Sparkle Decorations */}
                                <div className="absolute top-[20%] left-[15%] w-2 h-2 bg-blue-400 rounded-full animate-ping"></div>
                                <div className="absolute bottom-[25%] right-[20%] w-3 h-3 bg-red-400 rounded-full animate-ping transition-all" style={{ animationDelay: '1s' }}></div>
                            </div>

                            {/* Outer Spinning Particles (CSS only) */}
                            <div className="absolute -inset-10 border border-blue-500/10 rounded-full animate-[spin_15s_linear_infinite] pointer-events-none">
                                <div className="absolute top-0 left-1/2 w-2 h-2 bg-blue-500 rounded-full"></div>
                                <div className="absolute bottom-0 left-1/2 w-2 h-2 bg-red-500 rounded-full"></div>
                            </div>
                        </div>
                    </div>

                    {/* Right Side - Content */}
                    <div className="space-y-6">
                        <div className="flex items-center space-x-2 text-red-600 font-bold uppercase tracking-wider">
                            <Target size={20} />
                            <span>About Us</span>
                        </div>

                        <h2 className="text-3xl md:text-4xl font-extrabold text-blue-900">
                            About <span className="text-red-600">Sampuran Computer Saksharta Mission (SCSM)</span>
                        </h2>

                        <p className="text-gray-600 leading-relaxed text-justify">
                            <span className="font-bold text-blue-900">Sampuran Computer Saksharta Mission (SCSM)</span> is a premier ISO-certified computer training center dedicated to providing high-quality, affordable technical education. Registered under the <span className="font-bold text-red-600">Yuva Kushal Program (YKP)</span>, we empower students with the digital skills needed to excel in today's competitive job market.
                        </p>

                        <p className="text-gray-600 leading-relaxed text-justify">
                            Whether you're looking for advanced programs like <span className="text-blue-600 font-bold">ADCA</span> or foundational courses like <span className="text-green-600 font-bold">DCA</span>, our mission is to ensure every student gains hands-on practical experience. Our state-of-the-art labs and expert faculty provide the perfect environment for mastering <span className="font-bold">Tally Prime</span>, <span className="font-bold">Typing</span>, and <span className="font-bold">Graphic Design</span>.
                        </p>

                        <p className="text-gray-600 leading-relaxed text-justify">
                            With years of excellence in computer education across Bihar, SCSM continues to bridge the digital divide by offering career-oriented training, government-verified certifications, and comprehensive placement assistance.
                        </p>

                        {/* Feature Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
                            {/* Prominence Card */}
                            <div className="bg-linear-to-br from-blue-50 to-white p-6 rounded-xl border-2 border-blue-200 hover:border-blue-600 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg">
                                <div className="flex items-center space-x-3 mb-3">
                                    <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                                        <Award size={24} className="text-white" />
                                    </div>
                                    <h4 className="text-lg font-bold text-blue-900">Prominence</h4>
                                </div>
                                <p className="text-sm text-gray-600">
                                    Elite Certification, Empowering Futures, Excellence in Diverse Learning
                                </p>
                            </div>

                            {/* Skill Up Card */}
                            <div className="bg-linear-to-br from-red-50 to-white p-6 rounded-xl border-2 border-red-200 hover:border-red-600 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg">
                                <div className="flex items-center space-x-3 mb-3">
                                    <div className="w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center">
                                        <BookOpen size={24} className="text-white" />
                                    </div>
                                    <h4 className="text-lg font-bold text-red-900">Skill Up</h4>
                                </div>
                                <p className="text-sm text-gray-600">
                                    Innovative Courses, Expert Guidance, Your Gateway to Success Unleashed
                                </p>
                            </div>
                        </div>

                        {/* Check Points */}
                        <div className="space-y-3 pt-4">
                            <div className="flex items-start space-x-3">
                                <CheckCircle size={20} className="text-blue-600 mt-1 shrink-0" />
                                <p className="text-gray-700">
                                    Discover exceptional learning, making us the epitome of educational brilliance.
                                </p>
                            </div>
                            <div className="flex items-start space-x-3">
                                <CheckCircle size={20} className="text-red-600 mt-1 shrink-0" />
                                <p className="text-gray-700">
                                    Unlock success with us, where innovation meets proven educational excellence.
                                </p>
                            </div>
                        </div>

                        {/* Contact Button */}
                        <div className="pt-6">
                            <Link to="/contact" className="bg-linear-to-r from-red-600 to-blue-600 hover:from-red-700 hover:to-blue-700 text-white font-bold px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center space-x-2 w-fit">
                                <span>CONTACT US</span>
                                <span>→</span>
                            </Link>
                        </div>
                    </div>

                </div>
            </div>

            {/* What Do You Want to Study Section */}
            <div className="bg-linear-to-b from-gray-50 to-white py-20">
                <div className="container mx-auto px-4">
                    {/* Section Header */}
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4">
                            WHAT DO YOU WANT TO <span className="text-blue-600">STUDY?</span>
                        </h2>
                        <div className="w-24 h-1 bg-linear-to-r from-red-600 to-blue-600 mx-auto rounded-full"></div>
                    </div>

                    {/* Course Cards Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

                        {[
                            { title: 'ADCA', slug: 'adca', desc: 'Advance Diploma in Computer Application - 1 Year comprehensive program.', duration: '1 Year', icon: Monitor, color: 'blue' },
                            { title: 'DCA', slug: 'dca', desc: 'Diploma in Computer Application - Foundation course for IT professionals.', duration: '6 Months', icon: Laptop, color: 'red' },
                            { title: 'Tally Prime', slug: 'tally', desc: 'Professional accounting with GST and inventory management.', duration: '3 Months', icon: Calculator, color: 'blue' },
                            { title: 'Typing', slug: 'typing', desc: 'Hindi & English typing with speed and accuracy focus.', duration: '3 Months', icon: Keyboard, color: 'red' }
                        ].map((course, idx) => (
                            <div key={idx} className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden border border-gray-100 flex flex-col">
                                <div className="flex justify-center pt-8 pb-4">
                                    <div className="relative">
                                        <div className={`absolute inset-0 bg-${course.color}-600 rounded-full blur-xl opacity-20 group-hover:opacity-40 transition-opacity`}></div>
                                        <div className={`relative w-20 h-20 bg-linear-to-br from-${course.color}-600 to-${course.color}-700 rounded-full flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-500 text-white`}>
                                            <course.icon size={36} />
                                        </div>
                                    </div>
                                </div>

                                <div className="px-6 pb-8 text-center flex-1 flex flex-col">
                                    <h3 className={`text-xl font-bold text-gray-900 mb-3 group-hover:text-${course.color}-600 transition-colors`}>{course.title}</h3>
                                    <p className="text-sm text-gray-600 mb-4 leading-relaxed line-clamp-2">{course.desc}</p>

                                    <div className="mt-auto">
                                        <div className="inline-block mb-4">
                                            <span className={`bg-${course.color}-100 text-${course.color}-700 px-4 py-1 rounded-full text-xs font-bold`}>
                                                {course.duration}
                                            </span>
                                        </div>

                                        <Link to={`/course/${course.slug}`} className={`group/link inline-flex items-center space-x-2 text-${course.color}-600 font-bold text-sm hover:underline transition-colors`}>
                                            <span>READ MORE</span>
                                            <ArrowRight size={16} className="transform group-hover/link:translate-x-1 transition-transform" />
                                        </Link>
                                    </div>
                                </div>
                                <div className={`h-1 bg-linear-to-r from-${course.color}-600 to-${course.color}-400`}></div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
};


export default AboutSCSM;
