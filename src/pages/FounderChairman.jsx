import React from 'react';
import { Award, Target, Heart, Lightbulb } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const FounderChairman = () => {
    return (
        <div className="min-h-screen bg-gray-50 font-['Outfit']">
            <Navbar />

            {/* Hero Section with Background */}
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
                        Founder & Chairman
                    </h1>
                    <p className="text-blue-100 text-lg">
                        <span className="hover:text-white transition-colors cursor-pointer">Home</span>
                        <span className="mx-2">»</span>
                        <span className="font-bold">Founder & Chairman</span>
                    </p>
                </div>
            </div>

            {/* Main Content - Centered Message */}
            <div className="container mx-auto px-4 py-16 max-w-4xl">
                <div className="relative bg-white rounded-[3rem] shadow-2xl p-8 md:p-16 border border-gray-100 overflow-hidden">
                    {/* Decorative Background Accents */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full -mr-32 -mt-32 blur-3xl opacity-50"></div>
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-red-50 rounded-full -ml-32 -mb-32 blur-3xl opacity-50"></div>

                    {/* Content Wrapper */}
                    <div className="relative z-10 space-y-8">
                        <div className="flex flex-col items-center text-center space-y-4">
                            <div className="p-3 bg-red-50 rounded-2xl">
                                <Target size={32} className="text-red-600" />
                            </div>
                            <h2 className="text-3xl md:text-5xl font-extrabold text-blue-900 leading-tight">
                                Message From The <br />
                                <span className="text-red-600">Founder & Chairman</span>
                            </h2>
                            <div className="w-24 h-1.5 bg-linear-to-r from-red-600 to-blue-600 rounded-full"></div>
                        </div>

                        <div className="space-y-6 text-gray-700 leading-relaxed text-lg text-justify italic font-medium">
                            <p className="not-italic font-bold text-gray-900 text-xl text-center mb-8">
                                "Empowering Bihar through Digital Literacy & Skilled Education"
                            </p>

                            <p>
                                Dear Students and Parents,
                            </p>

                            <p>
                                It is with great pride and a deep sense of commitment that I welcome you to <span className="font-bold text-blue-900">Sampuran Computer Saksharta Mission (SCSM)</span>. Our journey began with a single vision: to bridge the digital divide and make high-quality computer education accessible and affordable for every youth in Bihar.
                            </p>

                            <p>
                                At SCSM, we don't just teach courses; we build careers. We understand that in today's fast-paced world, technical skills are the backbone of professional success. That is why we have designed our curriculum under the <span className="font-bold text-red-600">Yuva Kushal Program (YKP)</span> to be 100% practical, hands-on, and industry-oriented.
                            </p>

                            <p>
                                Our ISO-certified mission is dedicated to providing an environment where innovation meets excellence. Whether you are mastering <span className="font-bold">ADCA</span>, <span className="font-bold">Tally Prime</span>, or <span className="font-bold">Typing</span>, our goal remains the same—to ensure you leave our center with the confidence to excel in any professional challenge.
                            </p>

                            <p>
                                I personally invite you to be a part of this digital revolution. Let us work together to master the technologies of tomorrow and create a brighter, more successful future for ourselves and our state.
                            </p>

                            <p className="text-gray-600 pt-4 text-center">
                                With Best Regards,
                            </p>

                            {/* Sign-off */}
                            <div className="flex flex-col items-center pt-6">
                                <div className="mb-4">
                                    <span className="font-['Dancing_Script'] text-4xl text-blue-900 opacity-80 select-none" style={{ fontFamily: 'Brush Script MT, cursive' }}>
                                        Abhimanu Kumar Singh
                                    </span>
                                </div>
                                <div className="text-center group">
                                    <p className="font-black text-2xl text-gray-900 group-hover:text-red-600 transition-colors uppercase tracking-tight">Abhimanu Kumar Singh</p>
                                    <p className="text-blue-700 font-bold uppercase tracking-widest text-sm mt-1">Founder & Chairman</p>
                                    <p className="text-gray-400 text-xs font-bold mt-1">Sampuran Computer Saksharta Mission (SCSM)</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Decorative Bar */}
                    <div className="absolute bottom-0 left-0 right-0 h-2 bg-linear-to-r from-red-600 via-blue-900 to-red-600"></div>
                </div>
            </div>

            {/* Vision & Mission Cards */}
            <div className="container mx-auto px-4 pb-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">

                    {/* Excellence Card */}
                    <div className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-xl border-2 border-blue-200 hover:border-blue-600 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl">
                        <div className="flex items-center justify-center mb-4">
                            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
                                <Award size={32} className="text-white" />
                            </div>
                        </div>
                        <h3 className="text-xl font-bold text-blue-900 text-center mb-3">Excellence</h3>
                        <p className="text-sm text-gray-600 text-center">
                            Committed to delivering the highest quality education and training programs.
                        </p>
                    </div>

                    {/* Innovation Card */}
                    <div className="bg-gradient-to-br from-red-50 to-white p-6 rounded-xl border-2 border-red-200 hover:border-red-600 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl">
                        <div className="flex items-center justify-center mb-4">
                            <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center">
                                <Lightbulb size={32} className="text-white" />
                            </div>
                        </div>
                        <h3 className="text-xl font-bold text-red-900 text-center mb-3">Innovation</h3>
                        <p className="text-sm text-gray-600 text-center">
                            Embracing cutting-edge methodologies and modern teaching techniques.
                        </p>
                    </div>

                    {/* Empowerment Card */}
                    <div className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-xl border-2 border-blue-200 hover:border-blue-600 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl">
                        <div className="flex items-center justify-center mb-4">
                            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
                                <Heart size={32} className="text-white" />
                            </div>
                        </div>
                        <h3 className="text-xl font-bold text-blue-900 text-center mb-3">Empowerment</h3>
                        <p className="text-sm text-gray-600 text-center">
                            Enabling students with skills and knowledge for a successful future.
                        </p>
                    </div>

                    {/* Dedication Card */}
                    <div className="bg-gradient-to-br from-red-50 to-white p-6 rounded-xl border-2 border-red-200 hover:border-red-600 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl">
                        <div className="flex items-center justify-center mb-4">
                            <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center">
                                <Target size={32} className="text-white" />
                            </div>
                        </div>
                        <h3 className="text-xl font-bold text-red-900 text-center mb-3">Dedication</h3>
                        <p className="text-sm text-gray-600 text-center">
                            Supporting every student's journey with unwavering commitment.
                        </p>
                    </div>
                </div>
            </div>

            <Footer />
        </div >
    );
};

export default FounderChairman;
