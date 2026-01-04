import React from 'react';
import { CheckCircle2, Trophy, Rocket, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import welcomePoster from '../assets/welcome_poster.png';

const WelcomeSection = () => {
    return (
        <div className="w-full py-16 bg-white font-['Outfit']">
            <div className="container mx-auto px-4">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

                    {/* Left Side - Image/Flyer */}
                    <div className="w-full lg:w-1/2 relative group">
                        <div className="absolute inset-0 bg-blue-600 rounded-2xl transform rotate-3 scale-[1.02] opacity-20 transition-transform duration-500 group-hover:rotate-6"></div>
                        <div className="absolute inset-0 bg-red-600 rounded-2xl transform -rotate-2 scale-[1.02] opacity-20 transition-transform duration-500 group-hover:-rotate-4"></div>
                        <img
                            src={welcomePoster}
                            alt="Welcome to Sampuran Computer Saksharta Mission"
                            className="relative z-10 w-full rounded-2xl shadow-2xl transform transition-transform duration-500 hover:scale-[1.01]"
                        />

                        {/* Floating Badge */}
                        <div className="absolute top-6 right-6 z-20 bg-yellow-400 text-blue-900 font-bold p-3 rounded-lg shadow-lg text-center leading-tight animate-bounce">
                            <span className="text-2xl block">100%</span>
                            <span className="text-xs uppercase">Certified</span>
                        </div>
                    </div>

                    {/* Right Side - Content */}
                    <div className="w-full lg:w-1/2 space-y-6">
                        <div className="space-y-2">
                            <h4 className="text-red-600 font-bold uppercase tracking-widest text-sm">Introduction</h4>
                            <h2 className="text-2xl lg:text-3xl font-extrabold text-[#0f172a] leading-tight">
                                Welcome To <br />
                                <span className="text-green-600">Sampuran Computer Saksharta Mission</span>
                            </h2>
                        </div>

                        <p className="text-gray-600 text-lg leading-relaxed text-justify">
                            Sampuran Computer Saksharta Mission is a professional computer training institute providing <span className="text-red-600 font-bold">ADCA</span>, <span className="text-green-600 font-bold">DCA</span>, <span className="text-blue-600 font-bold">DTTP</span>, <span className="text-purple-600 font-bold">ATTP</span> and <span className="text-orange-600 font-bold">typing courses</span> with practical learning. The institute operates under Government Youth Skill Development programs, empowering students with digital skills for employment, self-reliance, and a better future.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                            <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 hover:border-green-500 transition-colors group">
                                <Trophy className="text-green-600 mb-3 group-hover:scale-110 transition-transform" size={32} />
                                <h3 className="font-bold text-lg text-gray-800 mb-2">Prominence</h3>
                                <p className="text-sm text-gray-500">
                                    Elite Certification, Empowering Futures: Excellence in Diverse Learning.
                                </p>
                            </div>

                            <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 hover:border-green-500 transition-colors group">
                                <Rocket className="text-green-600 mb-3 group-hover:scale-110 transition-transform" size={32} />
                                <h3 className="font-bold text-lg text-gray-800 mb-2">Skill Up</h3>
                                <p className="text-sm text-gray-500">
                                    Innovative Courses, Expert Guidance: Your Gateway to Success Unleashed.
                                </p>
                            </div>
                        </div>

                        <div className="space-y-3 pt-4">
                            <div className="flex items-start space-x-3">
                                <CheckCircle2 className="text-green-600 flex-shrink-0 mt-1" size={20} />
                                <span className="text-gray-700 font-medium">Discover exceptional learning, making us the epitome of educational brilliance.</span>
                            </div>
                            <div className="flex items-start space-x-3">
                                <CheckCircle2 className="text-green-600 flex-shrink-0 mt-1" size={20} />
                                <span className="text-gray-700 font-medium">Unlock success with us, where innovation meets proven educational excellence.</span>
                            </div>
                        </div>

                        <div className="pt-6">
                            <Link to="/about-scsm" className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded flex items-center space-x-2 transition-all shadow-lg hover:shadow-green-600/40 w-fit">
                                <span>READ MORE</span>
                                <ArrowRight size={18} />
                            </Link>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default WelcomeSection;
