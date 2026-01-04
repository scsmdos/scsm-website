import React from 'react';
import {
    Briefcase, Search, Users, Sparkles,
    ChevronRight, Mail, Bell, MessageSquare
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CarrerImage from '../assets/carreerImage.png'

const CareerOpenings = () => {
    return (
        <div className="min-h-screen bg-gray-50 font-['Outfit']">
            <Navbar />

            {/* Banner Section */}
            <div className="relative py-28 overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                    style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=2070&auto=format&fit=crop")' }}
                ></div>
                <div className="absolute inset-0 bg-[#0f172a]/85"></div>

                <div className="container mx-auto px-4 relative z-10 text-center">
                    <h1 className="text-4xl md:text-6xl font-black text-white mb-4 uppercase tracking-tight">
                        Join Our <span className="text-red-500">Team</span>
                    </h1>
                    <p className="text-blue-200 flex items-center justify-center space-x-2 font-medium">
                        <span>Career</span>
                        <ChevronRight size={16} />
                        <span className="text-white">Current Openings</span>
                    </p>
                </div>
            </div>

            {/* Main Content */}
            <div className="container mx-auto px-4 -mt-12 mb-20 relative z-20">
                <div className="max-w-6xl mx-auto">

                    {/* Header Title with Dark Background */}
                    <div className="text-center mb-16 space-y-2 bg-[#0f172a] py-12 rounded-[40px] shadow-2xl border-b-4 border-red-600 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/10 blur-3xl rounded-full"></div>
                        <h2 className="text-2xl md:text-5xl font-black text-white px-4 uppercase relative z-10">
                            Current Job <span className="text-red-500">Opportunities</span>
                        </h2>
                        <p className="text-blue-200 font-medium italic relative z-10">Build your future with SCSM Educational Society</p>
                    </div>

                    {/* Empty State / No Openings View */}
                    <div className="max-w-4xl mx-auto bg-white rounded-[50px] shadow-2xl overflow-hidden border border-blue-50 text-center p-10 md:p-20 relative">
                        {/* Background Decoration */}
                        <div className="absolute top-10 left-10 text-gray-50 opacity-10">
                            <Briefcase size={200} />
                        </div>

                        <div className="relative z-10">
                            <div className="inline-flex items-center justify-center w-24 h-24 bg-blue-50 text-blue-600 rounded-[30px] mb-8 animate-pulse">
                                <Search size={48} />
                            </div>

                            <h3 className="text-3xl md:text-4xl font-black text-gray-900 mb-6 uppercase tracking-tight">
                                No Active <span className="text-red-600">Openings</span> Right Now
                            </h3>

                            <p className="text-gray-500 text-lg mb-12 max-w-2xl mx-auto leading-relaxed">
                                We are currently not hiring for any specific positions. However, we are always looking for talented and passionate individuals to join our community.
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                                <FeatureCard
                                    icon={<Users className="text-blue-600" />}
                                    title="Future Talent"
                                    desc="Send us your CV for future roles"
                                />
                                <FeatureCard
                                    icon={<Bell className="text-red-600" />}
                                    title="Job Alerts"
                                    desc="Get notified when we hire"
                                />
                                <FeatureCard
                                    icon={<Sparkles className="text-yellow-600" />}
                                    title="Internships"
                                    desc="Coming soon for students"
                                />
                            </div>

                            <div className="bg-blue-50 rounded-[32px] p-8 border border-blue-100 mb-8 inline-block w-full max-w-2xl">
                                <h4 className="text-blue-900 font-black mb-4 uppercase flex items-center justify-center">
                                    <Mail className="mr-2" size={20} />
                                    Drop Your Resume
                                </h4>
                                <p className="text-blue-800/70 font-medium mb-6">
                                    Send your updated CV to <span className="font-bold text-blue-900 underline">hr@scsmindia.com</span> <br />
                                    We will contact you as soon as a suitable vacancy arises.
                                </p>
                                <a
                                    href="mailto:guddusharma81025@gmail.com"
                                    className="inline-flex items-center px-8 py-4 bg-[#0f172a] text-white font-black rounded-2xl hover:bg-red-600 transition-all duration-300 uppercase tracking-widest text-sm shadow-xl shadow-blue-900/20"
                                >
                                    <MessageSquare className="mr-2" size={18} />
                                    Contact Recruitment Team
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Why Work With Us */}
                    <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6">
                            <h4 className="text-3xl font-black text-gray-900 uppercase">
                                Why Build Your Career <br />
                                <span className="text-red-600">At SCSM?</span>
                            </h4>
                            <p className="text-gray-500 leading-relaxed">
                                At SCSM, we believe in nurturing talent and providing a growth-oriented environment. Even when we aren't actively hiring, we value professionals who can bring innovation to our educational landscape.
                            </p>
                            <ul className="space-y-4">
                                <li className="flex items-center text-gray-700 font-bold">
                                    <div className="w-6 h-6 bg-red-100 text-red-600 rounded-full flex items-center justify-center mr-3 shrink-0">✓</div>
                                    Dynamic Work Environment
                                </li>
                                <li className="flex items-center text-gray-700 font-bold">
                                    <div className="w-6 h-6 bg-red-100 text-red-600 rounded-full flex items-center justify-center mr-3 shrink-0">✓</div>
                                    Continuous Learning & Growth
                                </li>
                                <li className="flex items-center text-gray-700 font-bold">
                                    <div className="w-6 h-6 bg-red-100 text-red-600 rounded-full flex items-center justify-center mr-3 shrink-0">✓</div>
                                    Innovative Teaching Methodologies
                                </li>
                            </ul>
                        </div>
                        <div className="relative group overflow-hidden rounded-[40px] shadow-2xl">
                            <img src={CarrerImage} alt="" />
                            <div className="absolute"></div>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
};

const FeatureCard = ({ icon, title, desc }) => (
    <div className="p-6 bg-gray-50 rounded-[30px] border border-gray-100 hover:bg-white hover:shadow-xl transition-all duration-300">
        <div className="mb-4 flex justify-center">{icon}</div>
        <h5 className="font-black text-gray-800 text-sm uppercase mb-1">{title}</h5>
        <p className="text-[11px] text-gray-500 font-medium">{desc}</p>
    </div>
);

export default CareerOpenings;
