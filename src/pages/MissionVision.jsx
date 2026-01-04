import React, { useEffect } from 'react';
import { Target, Eye, Rocket, Users, Award, Lightbulb, Heart, TrendingUp } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import MissionImage from '../assets/aboutMission.png'
import VisionImage from '../assets/aboutVisson.png'

const MissionVision = () => {
    useEffect(() => {
        document.title = "Mission & Vision | SCSM - Sampuran Computer Saksharta Mission";
    }, []);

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
                        Our Mission & Vision
                    </h1>
                    <p className="text-blue-100 text-lg">
                        <span className="hover:text-white transition-colors cursor-pointer">Home</span>
                        <span className="mx-2">»</span>
                        <span className="font-bold">Mission & Vision</span>
                    </p>
                </div>
            </div>

            {/* Mission Section */}
            <div className="container mx-auto px-4 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">

                    {/* Mission Content */}
                    <div className="space-y-6">
                        <div className="flex items-center space-x-2 text-red-600 font-bold uppercase tracking-wider">
                            <Target size={20} />
                            <span>Our Mission</span>
                        </div>

                        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
                            Empowering Through <span className="text-red-600">Education</span>
                        </h2>

                        <p className="text-gray-700 leading-relaxed text-lg">
                            At <span className="font-bold text-blue-900">Sampuran Computer Saksharta Mission</span>, our mission is to provide
                            accessible, high-quality education and training that empowers individuals to achieve their full potential
                            and succeed in an ever-evolving world.
                        </p>

                        <div className="space-y-4">
                            <div className="flex items-start space-x-3 bg-red-50 p-4 rounded-lg border-l-4 border-red-600">
                                <Rocket size={24} className="text-red-600 mt-1 shrink-0" />
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-1">Transform Lives</h4>
                                    <p className="text-gray-600 text-sm">
                                        Create a transformative learning environment where knowledge meets practical application.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-3 bg-red-50 p-4 rounded-lg border-l-4 border-red-600">
                                <Users size={24} className="text-red-600 mt-1 shrink-0" />
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-1">Inclusive Education</h4>
                                    <p className="text-gray-600 text-sm">
                                        Provide comprehensive and enriching educational experiences accessible to all.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-3 bg-red-50 p-4 rounded-lg border-l-4 border-red-600">
                                <Award size={24} className="text-red-600 mt-1 shrink-0" />
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-1">Excellence in Training</h4>
                                    <p className="text-gray-600 text-sm">
                                        Deliver certified courses that meet the highest standards of quality and relevance.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Mission Image */}
                    <div className="relative group">
                        <div className="absolute -inset-4 bg-gradient-to-r from-red-400 to-red-600 rounded-3xl opacity-20 group-hover:opacity-30 transition-opacity duration-300 blur-xl"></div>

                        <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden transform group-hover:scale-105 transition-transform duration-500">
                            <div className="relative h-32 bg-gradient-to-br from-red-600 via-red-700 to-red-900 flex items-center justify-center">
                                <div className="text-center">
                                    <Target size={48} className="text-white mx-auto mb-2" />
                                    <h3 className="text-2xl font-bold text-white">Our Mission</h3>
                                </div>
                            </div>

                            <div className="p-6">
                                <div className="rounded-2xl overflow-hidden shadow-xl">
                                    <img src={MissionImage} alt="" />
                                </div>
                            </div>

                            <div className="h-2 bg-gradient-to-r from-red-600 to-red-400"></div>
                        </div>
                    </div>

                </div>

                {/* Vision Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                    {/* Vision Image */}
                    <div className="relative group order-2 lg:order-1">
                        <div className="absolute -inset-4 bg-gradient-to-r from-blue-400 to-blue-600 rounded-3xl opacity-20 group-hover:opacity-30 transition-opacity duration-300 blur-xl"></div>

                        <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden transform group-hover:scale-105 transition-transform duration-500">
                            <div className="relative h-32 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 flex items-center justify-center">
                                <div className="text-center">
                                    <Eye size={48} className="text-white mx-auto mb-2" />
                                    <h3 className="text-2xl font-bold text-white">Our Vision</h3>
                                </div>
                            </div>

                            <div className="p-6">
                                <div className="rounded-2xl overflow-hidden shadow-xl">
                                    <img src={VisionImage} alt="" />
                                </div>
                            </div>

                            <div className="h-2 bg-gradient-to-r from-blue-600 to-blue-400"></div>
                        </div>
                    </div>

                    {/* Vision Content */}
                    <div className="space-y-6 order-1 lg:order-2">
                        <div className="flex items-center space-x-2 text-blue-600 font-bold uppercase tracking-wider">
                            <Eye size={20} />
                            <span>Our Vision</span>
                        </div>

                        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
                            Leading the Future of <span className="text-blue-600">Learning</span>
                        </h2>

                        <p className="text-gray-700 leading-relaxed text-lg">
                            Our vision is to be the leading educational institution recognized for innovation, excellence, and
                            our commitment to shaping the future through education. We aspire to create a world where learning
                            knows no boundaries.
                        </p>

                        <div className="space-y-4">
                            <div className="flex items-start space-x-3 bg-blue-50 p-4 rounded-lg border-l-4 border-blue-600">
                                <Lightbulb size={24} className="text-blue-600 mt-1 shrink-0" />
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-1">Innovation Leader</h4>
                                    <p className="text-gray-600 text-sm">
                                        Pioneer cutting-edge teaching methodologies and embrace technological advancement.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-3 bg-blue-50 p-4 rounded-lg border-l-4 border-blue-600">
                                <Heart size={24} className="text-blue-600 mt-1 shrink-0" />
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-1">Student-Centric Approach</h4>
                                    <p className="text-gray-600 text-sm">
                                        Place students at the heart of everything we do, nurturing their growth and success.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-3 bg-blue-50 p-4 rounded-lg border-l-4 border-blue-600">
                                <TrendingUp size={24} className="text-blue-600 mt-1 shrink-0" />
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-1">Global Impact</h4>
                                    <p className="text-gray-600 text-sm">
                                        Expand our reach to empower learners across Bihar and beyond with world-class education.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            {/* Core Values Section */}
            <div className="bg-gradient-to-b from-white to-gray-100 py-20">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4">
                            Our Core <span className="text-blue-600">Values</span>
                        </h2>
                        <div className="w-24 h-1 bg-gradient-to-r from-red-600 to-blue-600 mx-auto rounded-full"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

                        {/* Value 1 */}
                        <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-t-4 border-red-600">
                            <div className="flex items-center justify-center mb-4">
                                <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center">
                                    <Award size={32} className="text-white" />
                                </div>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 text-center mb-3">Excellence</h3>
                            <p className="text-sm text-gray-600 text-center">
                                Striving for the highest standards in everything we do.
                            </p>
                        </div>

                        {/* Value 2 */}
                        <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-t-4 border-blue-600">
                            <div className="flex items-center justify-center mb-4">
                                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
                                    <Heart size={32} className="text-white" />
                                </div>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 text-center mb-3">Integrity</h3>
                            <p className="text-sm text-gray-600 text-center">
                                Maintaining honesty and strong moral principles in all actions.
                            </p>
                        </div>

                        {/* Value 3 */}
                        <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-t-4 border-red-600">
                            <div className="flex items-center justify-center mb-4">
                                <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center">
                                    <Lightbulb size={32} className="text-white" />
                                </div>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 text-center mb-3">Innovation</h3>
                            <p className="text-sm text-gray-600 text-center">
                                Embracing new ideas and creative solutions for better learning.
                            </p>
                        </div>

                        {/* Value 4 */}
                        <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-t-4 border-blue-600">
                            <div className="flex items-center justify-center mb-4">
                                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
                                    <Users size={32} className="text-white" />
                                </div>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 text-center mb-3">Community</h3>
                            <p className="text-sm text-gray-600 text-center">
                                Building strong relationships and supporting each other's growth.
                            </p>
                        </div>

                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default MissionVision;
